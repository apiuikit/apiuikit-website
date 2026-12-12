import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/site/JsonLd";
import Hero from "@/components/landing/Hero";
import ExplodedView from "@/components/landing/ExplodedView";
import ParadigmShift from "@/components/landing/ParadigmShift";
import ComponentGallery from "@/components/landing/ComponentGallery";
import Workflow from "@/components/landing/Workflow";
import ThemeEngine from "@/components/landing/ThemeEngine";
import Compatibility from "@/components/landing/Compatibility";
import Extensibility from "@/components/landing/Extensibility";
import FullReference from "@/components/landing/FullReference";
import FinalCta from "@/components/landing/FinalCta";
import { SITE_URL, SITE_DESCRIPTION } from "@/lib/seo";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "apiuikit",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  codeRepository: "https://github.com/AceTheCreator/apiuikit",
  license: "https://github.com/AceTheCreator/apiuikit/blob/master/LICENSE",
  programmingLanguage: "TypeScript",
  sameAs: ["https://x.com/apiuikit"],
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-chrome-bg">
      <JsonLd data={JSON_LD} />
      <Header />
      <main className="flex-1">
        <Hero />
        <ExplodedView />
        <ParadigmShift />
        <ComponentGallery />
        <Workflow />
        <ThemeEngine />
        <Compatibility />
        <Extensibility />
        <FullReference />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
