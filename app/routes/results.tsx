import { Link } from "react-router";
import { BatchPhoto, PageIntro, Rows } from "../components/sections";
import { Arrow } from "../components/site-shell";
import { progress, results, testimonials, type Result, type StudentQuote } from "../content/site";

function ResultCard({ result }: { result: Result }) {
  return <article><h3>{result.name}</h3><p>{result.exam}</p><p>{result.achievement}</p></article>;
}
function Testimonial({ testimonial }: { testimonial: StudentQuote }) {
  return <figure><blockquote>{testimonial.quote}</blockquote><figcaption>{testimonial.name}, {testimonial.programme}</figcaption></figure>;
}

export default function Results() {
  return <>
    <PageIntro title="Results" description="See the NEET 2026 batch and how the academy tracks progress during exam preparation." />
    <BatchPhoto alternate />
    <section className="section" aria-labelledby="progress-title">
      <div className="wrap reading-grid">
        <h2 id="progress-title">How we track progress</h2>
        <div>
          <Rows entries={progress} />
          <Link className="button brass rows-action" to="/contact/#enquiry" viewTransition>Enquire about coaching <Arrow /></Link>
        </div>
      </div>
    </section>
    {results.length > 0 && <section className="section"><div className="wrap"><h2>Student results</h2>
      {results.map(result => <ResultCard key={result.name + result.exam} result={result} />)}
    </div></section>}
    {testimonials.length > 0 && <section className="section"><div className="wrap"><h2>Student testimonials</h2>
      {testimonials.map(testimonial => <Testimonial key={testimonial.name + testimonial.programme} testimonial={testimonial} />)}
    </div></section>}
  </>;
}
