import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { coursePath, courses } from "../content/courses";
import { academy, about, preparation, stats } from "../content/site";
import { Arrow, asset, Icon, tel } from "./site-shell";
import { EnquiryForm } from "./enquiry-form";

type Course = typeof courses[number];
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

/* ---------- Home: course finder ---------- */

function CourseDetail({ course, hidden = false, showName = true }: { course: Course; hidden?: boolean; showName?: boolean }) {
  return <div className="course-detail" inert={hidden} aria-hidden={hidden || undefined} data-shown={hidden ? undefined : ""}>
    {showName && <h3 className="course-detail-name"><span>{course.name}</span></h3>}
    <p className="course-detail-count">{course.programmes.length} {course.programmes.length === 1 ? "programme" : "programmes"} · {course.subjects.length} {course.subjects.length === 1 ? "subject" : "subjects"}</p>
    <p className="course-detail-summary">{firstSentence(course.intro)}</p>
    <div className="course-detail-lists">
      <div>
        <h4>Programmes offered</h4>
        <ul>{course.programmes.map(([name]) => <li key={name}>{name}</li>)}</ul>
      </div>
      <div>
        <h4>Subjects</h4>
        <ul>{course.subjects.map(([name]) => <li key={name}>{name}</li>)}</ul>
      </div>
    </div>
    <div className="course-detail-actions">
      <Link className="button brass" to={coursePath(course.slug)}>View course <Arrow /></Link>
      <Link className="text-link" to={`${coursePath(course.slug)}#enquiry`}>Enquire <Arrow /></Link>
    </div>
  </div>;
}

export function CourseFinder() {
  // Selection changes only on click or keyboard focus. Hover never changes it, so moving the
  // pointer towards the details can't switch to another course on the way.
  const [selected, setSelected] = useState(courses[0].slug);
  const active = selected;
  const list = useRef<HTMLUListElement>(null);
  const [marker, setMarker] = useState<{ y: number; h: number } | null>(null);

  // The brass marker slides to the active row (transform only).
  useLayoutEffect(() => {
    const row = list.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (row) setMarker({ y: row.offsetTop, h: row.offsetHeight });
  }, [active]);

  function choose(event: MouseEvent, slug: string) {
    // A click on another course selects it; a click on the selected course, or Enter, opens its page.
    if (event.detail > 0 && slug !== selected) {
      event.preventDefault();
      setSelected(slug);
    }
  }

  return <div className="finder">
    <ul className="finder-list" ref={list}>
      {marker && <li className="finder-marker" aria-hidden="true" style={{ transform: `translateY(${marker.y + marker.h - 2}px)` }} />}
      {courses.map(course => <li key={course.slug} data-slug={course.slug}>
        <Link className="finder-link" to={coursePath(course.slug)} data-active={course.slug === active || undefined}
          onFocus={event => {
            // Keyboard focus selects; pointer focus waits for the click, so the first click selects and the next one opens.
            if (event.currentTarget.matches(":focus-visible")) setSelected(course.slug);
          }}
          onClick={event => choose(event, course.slug)}>
          <span>{course.name}</span><Arrow />
        </Link>
        <span className="finder-rule" aria-hidden="true" />
      </li>)}
    </ul>
    <div className="finder-detail" aria-label="Selected course">
      {courses.map(course => <CourseDetail key={course.slug} course={course} hidden={course.slug !== active} />)}
    </div>
    <div className="finder-accordion">
      {courses.map((course, index) => <details key={course.slug} name="course-finder" open={index === 0}>
        <summary><span>{course.name}</span><Arrow down /></summary>
        <CourseDetail course={course} showName={false} />
      </details>)}
    </div>
  </div>;
}

/* ---------- Home: how students prepare ---------- */

export function PrepareJourney() {
  return <section className="section section-white" aria-labelledby="prepare-heading">
    <div className="wrap">
      <h2 id="prepare-heading" className="section-title">How students prepare</h2>
      <ol className="journey" data-motion="journey">
        {preparation.map(([name, description], index) => <li key={name} style={{ "--i": index } as CSSProperties}>
          <span className="journey-number" aria-hidden="true">{index + 1}</span>
          <h3>{name}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}

/* ---------- Batch photo and facts ---------- */

function BatchFigure() {
  return <figure className="batch-figure">
    <div className="batch-frame">
    <img src={asset("images/batch-1412.webp")} srcSet={`${asset("images/batch-800.webp")} 800w, ${asset("images/batch-1412.webp")} 1412w`}
      sizes="100vw" alt="NEET 2026 batch students standing with their teacher in an academy classroom" width={1412} height={579} loading="lazy" decoding="async" />
    </div>
    <figcaption className="wrap">NEET 2026 batch, Tirupattur</figcaption>
  </figure>;
}

export function BatchFeature() {
  return <section className="section section-white batch-section" aria-labelledby="batch-heading">
    <h2 id="batch-heading" className="visually-hidden">NEET 2026 batch</h2>
    <BatchFigure />
    <dl className="wrap facts" aria-label="Academy at a glance">
      {stats.filter(stat => stat.confirmed).map(stat => <div key={stat.label}><dd><span className="fact-mask"><span>{stat.value}</span></span></dd><dt>{stat.label}</dt></div>)}
    </dl>
  </section>;
}

export function BatchPhoto({ alternate = false }: { alternate?: boolean }) {
  return <section className={alternate ? "section batch-section section-white" : "section batch-section"} aria-labelledby="batch-photo-heading">
    <div className="wrap"><h2 id="batch-photo-heading" className="section-title">NEET 2026 batch</h2></div>
    <BatchFigure />
  </section>;
}

/* ---------- CEO ---------- */

export function CeoMessage({ full = false }: { full?: boolean }) {
  const quote = firstSentence(about.message);
  const rest = about.message.slice(quote.length).trim();
  return <section className="section ceo-section" aria-labelledby="ceo-heading">
    <div className="wrap ceo">
      <img className="ceo-portrait" src={asset("images/ceo-612.webp")} srcSet={`${asset("images/ceo-400.webp")} 400w, ${asset("images/ceo-612.webp")} 612w`}
        sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, calc(100vw - 48px)" alt={`Portrait of ${academy.ceo.name}`} width={612} height={765} loading="lazy" decoding="async" />
      <div className="ceo-text">
        <h2 id="ceo-heading" className="visually-hidden">A message from our CEO</h2>
        <blockquote>
          <p className="ceo-quote">{quote}</p>
          <p>{rest}</p>
          {full && <p>{about.messageDetail}</p>}
        </blockquote>
        <p className="signature"><strong>{academy.ceo.name}</strong><span>{academy.ceo.title}</span></p>
        {!full && <Link className="text-link" to="/about/">About the academy <Arrow /></Link>}
      </div>
    </div>
  </section>;
}

/* ---------- Enquiry band (navy) ---------- */

export function EnquiryBand({ id = "enquiry", title, text, children }: { id?: string; title: ReactNode; text: string; children: ReactNode }) {
  return <section className="section enquiry-band" id={id}>
    <div className="wrap enquiry-layout">
      <div className="enquiry-copy">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {children}
      <dl className="contact-rows">
          <div><dt>Phone</dt><dd>{academy.phones.map(phone => <a key={phone} href={tel(phone)}>{phone}</a>)}</dd></div>
          <div><dt>WhatsApp</dt><dd><a href={academy.whatsapp}>Message {academy.phones[0]}</a></dd></div>
          <div><dt>Address</dt><dd>{academy.street}, {academy.district}</dd></div>
      </dl>
    </div>
  </section>;
}

export function DemoSection() {
  return <EnquiryBand id="demo" title="Book a free demo" text={`Ask the admissions team to arrange a free demo class in ${academy.locality}.`}>
    <EnquiryForm />
  </EnquiryBand>;
}

/* ---------- Visit (no map embed) ---------- */

export function Location({ home = false }: { home?: boolean }) {
  return <section className="section section-white visit" aria-labelledby="visit-heading">
    <div className="wrap visit-grid">
      <div>
        <h2 id="visit-heading">{home ? "Visit us in Tirupattur" : "Visit the academy"}</h2>
        <address className="visit-address">{academy.street}<br />{academy.district}<br />{academy.region}</address>
        <a className="button brass" href={academy.directions} target="_blank" rel="noreferrer"><Icon name="pin" />Get directions</a>
      </div>
      <dl className="visit-contacts">
        <div><dt>Phone</dt><dd>{academy.phones.map(phone => <a key={phone} href={tel(phone)}>{phone}</a>)}</dd></div>
        <div><dt>WhatsApp</dt><dd><a href={academy.whatsapp}>Message the academy</a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${academy.email}`}>{academy.email}</a></dd></div>
      </dl>
    </div>
  </section>;
}

/* ---------- Inner pages ---------- */

/** The plain course list used on /courses/: name, one short line, arrow. */
export function CourseList({ items = courses }: { items?: readonly Course[] }) {
  return <ul className="course-list">
    {items.map(course => <li key={course.slug}>
      <Link to={coursePath(course.slug)} viewTransition>
        <span className="course-list-name">{course.name}</span>
        <span className="course-list-line">{course.summary.replace(" · ", " — ")}</span>
        <Arrow />
      </Link>
    </li>)}
  </ul>;
}

export function PageIntro({ title, description, parent, children, meta }: {
  title: string;
  description?: string;
  parent?: boolean;
  children?: ReactNode;
  meta?: string;
}) {
  return <section className="page-hero">
    <div className="page-hero-media" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet={asset("media/hero-mobile-poster.webp")} width={1080} height={1920} />
        <img src={asset("media/hero-desktop-poster.webp")} alt="" width={1920} height={1080} decoding="async" fetchPriority="high" />
      </picture>
    </div>
    <div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/" viewTransition>Home</Link><span aria-hidden="true">/</span>
        {parent && <><Link to="/courses/" viewTransition>Courses</Link><span aria-hidden="true">/</span></>}
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="page-title"><span>{title}</span></h1>
      {description && <p className="page-lead">{firstSentence(description)}</p>}
      {meta && <p className="page-meta">{meta}</p>}
      {children}
    </div>
  </section>;
}

/** Spacious two-column rows: a serif title and its text, divided by thin rules. */
export function Rows({ entries, as: Title = "h3" }: { entries: readonly (readonly [string, string])[]; as?: "h3" | "dt" }) {
  if (Title === "dt") return <dl className="rows">
    {entries.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
  </dl>;
  return <ul className="rows">
    {entries.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
  </ul>;
}

export function Steps({ steps }: { steps: readonly (readonly [string, string])[] }) {
  return <ol className="journey" data-motion="journey">
    {steps.map(([name, description], index) => <li key={name} style={{ "--i": index } as CSSProperties}>
      <span className="journey-number" aria-hidden="true">{index + 1}</span>
      <h3>{name}</h3>
      <p>{description}</p>
    </li>)}
  </ol>;
}

export function Preparation({ title = "How students prepare" }: { title?: ReactNode }) {
  return <section className="section section-white">
    <div className="wrap">
      <h2 className="section-title">{title}</h2>
      <Steps steps={preparation} />
    </div>
  </section>;
}

