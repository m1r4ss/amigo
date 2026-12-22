import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stats } from "@/components/Stats";
import { Ticker } from "@/components/Ticker";
import { Help } from "@/components/Help";
import { Donate } from "@/components/Donate";
import { Pets } from "@/components/Pets";
import { Story } from "@/components/Story";
import { Report } from "@/components/Report";
import { Box } from "@/components/Box";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Stats />
        <Ticker tone="dark" />
        <Help />
        <Donate />
        <Pets />
        <Story />
        <Report />
        <Box />
        <Faq />
      </main>
      <Ticker tone="yellow" />
      <Footer />
    </>
  );
}
