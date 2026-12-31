import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { EnquiryForm } from "../components/enquiry-form";
import { CourseList, EnquiryBand, PageIntro, Rows } from "../components/sections";
import { Arrow } from "../components/site-shell";
import { coursePath, courses } from "../content/courses";
import { examNotice } from "../content/site";
import NotFound from "./not-found";

const chapters = [["overview", "Overview"], ["programmes", "Programmes"], ["subjects", "Subjects"], ["teaching", "Teaching"], ["faq", "FAQ"], ["enquiry", "Enquire"]] as const;

/** Side menu whose brass marker follows the chapter being read. */
function ChapterNav({ base }: { base: string }) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string>(chapters[0][0]);

  useEffect(() => {
    const targets = chapters.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
      const first = chapters.find(([id]) => visible.get(id));
      if (first) setCurrent(first[0]);
    }, { rootMargin: "-30% 0px -55% 0px" });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [base]);

  useEffect(() => {
    const element = nav.current;
    const link = element?.querySelector<HTMLElement>(`[data-chapter="${current}"]`);
    if (!element || !link) return;
    element.style.setProperty("--marker-y", `${link.offsetTop}px`);
    element.style.setProperty("--marker-x", `${link.offsetLeft}px`);
    element.style.setProperty("--marker-w", `${link.offsetWidth}px`);
    // On phones the menu is a scrolling row: keep the current chapter in view.
    if (element.scrollWidth > element.clientWidth) element.scrollTo({ left: link.offsetLeft - 20, behavior: "smooth" });
  }, [current]);

  return <nav className="chapter-nav" aria-label="On this page" ref={nav}>
    <ul>{chapters.map(([id, label]) => <li key={id}><Link to={`${base}#${id}`} data-chapter={id} aria-current={id === current ? "true" : undefined}>{label}</Link></li>)}</ul>
    <span className="chapter-marker" aria-hidden="true" />
  </nav>;
}

export default function CoursePage() {
  const { slug } = useParams();
  const course = courses.find(item => item.slug === slug);
  if (!course) return <NotFound />;
  const related = courses.filter(item => item.slug !== slug && item.group === course.group);
  const more = related.length ? related : courses.filter(item => item.slug !== slug).slice(0, 3);
  const programmes = course.programmes.length;
  return <>
    <PageIntro parent title={course.name} description={course.intro}
      meta={`${programmes} ${programmes === 1 ? "programme" : "programmes"} · ${course.subjects.map(([name]) => name).join(", ")}`}>
      <div className="inline-actions page-actions">
        <Link className="button gold" to={`${coursePath(course.slug)}#enquiry`}>Enquire about this course <Arrow /></Link>
        <Link className="button outline" to="/#demo" viewTransition>Book a free demo</Link>
      </div>
    </PageIntro>
    <div className="course-layout">
      <div className="wrap course-grid">
        <ChapterNav base={coursePath(course.slug)} />
        <div className="course-body">
          <section id="overview" className="chapter" aria-labelledby="overview-title">
            <h2 id="overview-title">Overview</h2>
            <p className="chapter-lead">{course.intro}</p>
            {course.exam && <p className="exam-note">{examNotice}</p>}
          </section>
          <section id="programmes" className="chapter" aria-labelledby="programmes-title">
            <h2 id="programmes-title">Programmes offered</h2>
            {course.sections && <>
              <nav className="jump-links" aria-label="TNPSC groups">
                {course.sections.map(section => <Link key={section.id} to={`${coursePath(course.slug)}#${section.id}`}>{section.title}</Link>)}
              </nav>
              <ul className="rows group-rows">
                {course.sections.map(section => <li key={section.id} id={section.id} tabIndex={-1}><h3>{section.title}</h3><p>{section.text}</p></li>)}
              </ul>
            </>}
            <Rows entries={course.programmes} />
          </section>
          <section id="subjects" className="chapter" aria-labelledby="subjects-title">
            <h2 id="subjects-title">Subjects and topics</h2>
            <Rows entries={course.subjects} />
          </section>
          <section id="teaching" className="chapter" aria-labelledby="teaching-title">
            <h2 id="teaching-title">How we teach</h2>
            <p className="chapter-lead">{course.teaching}</p>
            <h3 className="chapter-sub">Study materials</h3>
            <p>{course.materials}</p>
          </section>
          <section id="faq" className="chapter" aria-labelledby="faq-title">
            <h2 id="faq-title">Frequently asked questions</h2>
            <div className="faq">{course.faq.map(([question, answer]) => <details key={question}>
              <summary>{question}<Arrow down /></summary><p>{answer}</p>
            </details>)}</div>
          </section>
        </div>
      </div>
    </div>
    <EnquiryBand title={`Enquire about ${course.name}`} text="Ask the academy about current batches and the programme that suits you.">
      <EnquiryForm key={course.slug} course={course.name} />
    </EnquiryBand>
    <section className="section section-white" aria-labelledby="more-title">
      <div className="wrap">
        <div className="section-head-row">
          <h2 id="more-title">{related.length ? "Related courses" : "Explore more courses"}</h2>
          <Link className="text-link" to="/courses/" viewTransition>Browse all courses <Arrow /></Link>
        </div>
        <CourseList items={more} />
      </div>
    </section>
  </>;
}
