import { NextResponse } from 'next/server';

type RawInstagramMedia = {
    id: string;
    caption?: string;
    media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
    media_url?: string;
    thumbnail_url?: string;
    permalink?: string;
    username?: string;
};

type RawInstagramResponse = {
    data?: RawInstagramMedia[];
};

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 12;
const REVALIDATE_SECONDS = 1800;

const getLimitFromRequest = (request: Request) => {
    const url = new URL(request.url);
    const rawLimit = Number(url.searchParams.get('limit'));

    if (!Number.isFinite(rawLimit)) {
        return DEFAULT_LIMIT;
    }

    return Math.min(Math.max(Math.floor(rawLimit), 1), MAX_LIMIT);
};

const buildInstagramApiUrl = (limit: number, accessToken: string, userId?: string) => {
    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,username';

    if (userId) {
        const encodedUserId = encodeURIComponent(userId);
        const encodedFields = encodeURIComponent(fields);
        const encodedToken = encodeURIComponent(accessToken);

        return `https://graph.facebook.com/v20.0/${encodedUserId}/media?fields=${encodedFields}&limit=${limit}&access_token=${encodedToken}`;
    }

    const encodedFields = encodeURIComponent(fields);
    const encodedToken = encodeURIComponent(accessToken);

    return `https://graph.instagram.com/me/media?fields=${encodedFields}&limit=${limit}&access_token=${encodedToken}`;
};

const normalizePost = (item: RawInstagramMedia) => {
    const mediaUrl = item.media_type === 'VIDEO'
        ? item.thumbnail_url ?? item.media_url
        : item.media_url ?? item.thumbnail_url;

    if (!item.id || !mediaUrl) {
        return null;
    }

    return {
        id: item.id,
        mediaUrl,
        caption: item.caption ?? null,
        permalink: item.permalink ?? null,
        username: item.username ?? null,
        mediaType: item.media_type ?? null,
    };
};

export async function GET(request: Request) {
    const limit = getLimitFromRequest(request);
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const userId = process.env.INSTAGRAM_USER_ID;

    if (!accessToken) {
        return NextResponse.json(
            {
                posts: [],
                username: null,
                source: 'fallback',
                reason: 'missing_instagram_token',
            },
            {
                status: 200,
                headers: {
                    'Cache-Control': 'no-store',
                },
            },
        );
    }

    try {
        const instagramApiUrl = buildInstagramApiUrl(limit, accessToken, userId);

        const response = await fetch(instagramApiUrl, {
            headers: {
                Accept: 'application/json',
            },
            next: {
                revalidate: REVALIDATE_SECONDS,
            },
        });

        if (!response.ok) {
            return NextResponse.json(
                {
                    posts: [],
                    username: null,
                    source: 'fallback',
                    reason: 'instagram_api_error',
                },
                {
                    status: 200,
                    headers: {
                        'Cache-Control': 'no-store',
                    },
                },
            );
        }

        const payload = (await response.json()) as RawInstagramResponse;

        const posts = (payload.data ?? [])
            .map((item) => normalizePost(item))
            .filter((item): item is NonNullable<ReturnType<typeof normalizePost>> => Boolean(item))
            .slice(0, limit);

        return NextResponse.json(
            {
                posts,
                username: posts[0]?.username ?? null,
                source: 'instagram',
            },
            {
                status: 200,
                headers: {
                    'Cache-Control': 's-maxage=1800, stale-while-revalidate=86400',
                },
            },
        );
    } catch {
        return NextResponse.json(
            {
                posts: [],
                username: null,
                source: 'fallback',
                reason: 'unexpected_error',
            },
            {
                status: 200,
                headers: {
                    'Cache-Control': 'no-store',
                },
            },
        );
    }
}
