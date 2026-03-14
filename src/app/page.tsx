import {
  IntroSplash,
  Header,
  Hero,
  RangeQualitys,
  Packages,
  About,
  Testimonials,
  Footer
} from '@/components';

export default function Home() {
  return (
    <>
      <IntroSplash />
      <Header />
      <main>
        <Hero />
        <RangeQualitys />
        <Packages />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
