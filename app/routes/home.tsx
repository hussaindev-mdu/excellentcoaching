import { Hero } from "../components/hero";
import { BatchFeature, CeoMessage, CourseFinder, DemoSection, Location, PrepareJourney } from "../components/sections";

export default function Home() {
  return <>
    {/* Pinned sections sit in React-owned hosts, so GSAP's pin wrapper never breaks React's unmount. */}
    <div className="pin-host pin-host-hero"><Hero /></div>
    <section className="section finder-section" aria-labelledby="finder-heading">
      <div className="wrap">
        <div className="finder-head">
          <h2 id="finder-heading">Find your course</h2>
          <p>Explore coaching by exam or skill. Choose a programme to see what you’ll study.</p>
        </div>
        <CourseFinder />
      </div>
    </section>
    <div className="pin-host"><PrepareJourney /></div>
    <BatchFeature />
    <CeoMessage />
    <DemoSection />
    <Location home />
  </>;
}
