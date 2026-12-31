import { PageIntro } from "../components/sections";
import { academy, privacy } from "../content/site";

export default function Privacy() {
  return <>
    <PageIntro title="Privacy" description="How we handle course and admission enquiries." />
    <section className="section"><div className="wrap reading">
      {privacy.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p>For privacy questions, email <a href={`mailto:${academy.email}`}>{academy.email}</a>.</p>
    </div></section>
  </>;
}
