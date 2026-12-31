import { BatchPhoto, CeoMessage, PageIntro, Rows } from "../components/sections";
import { about } from "../content/site";

export default function About() {
  return <>
    <PageIntro title="About the academy" description={about.introduction} />
    <CeoMessage full />
    <BatchPhoto alternate />
    <section className="section" aria-labelledby="purpose-title">
      <div className="wrap reading-grid">
        <h2 id="purpose-title">Mission, vision and values</h2>
        <Rows entries={about.purpose} as="dt" />
      </div>
    </section>
  </>;
}
