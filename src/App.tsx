/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import HorizontalParallaxGallery from "@/components/ui/horizontal-parallax-gallery";
import AboutParallaxStory from "@/components/ui/about-parallax-story";
import CapabilitiesCurtainShowcase from "@/components/ui/capabilities-curtain-showcase";
import ClosingEditorialFooter from "@/components/ui/closing-editorial-footer";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Archive", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
];

export default function App() {
  React.useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 600);
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    fonts?.ready?.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <main id="top" style={{ width: "100%", backgroundColor: "#f2140c" }}>
      <HelixRibbonHero
        autoPlay
        links={NAV_LINKS}
      />
      <HorizontalParallaxGallery showFooter={false} />
      <AboutParallaxStory />
      <CapabilitiesCurtainShowcase />
      <ClosingEditorialFooter />
    </main>
  );
}
