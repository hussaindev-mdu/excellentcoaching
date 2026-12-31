import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { courses, coursePath } from "../content/courses";
import { academy } from "../content/site";

export const asset = (path: string) => import.meta.env.BASE_URL + path;
export const tel = (phone: string) => "tel:" + phone.replace(/\s/g, "");
export const demoPath = "/#demo";

const links = [["About", "/about/"], ["Faculty", "/faculty/"], ["Results", "/results/"], ["Contact", "/contact/"]] as const;

function Brand({ className = "brand" }: { className?: string }) {
  return <Link className={className} to="/" viewTransition>
    <img className="logo" src={asset("images/logo.webp")} alt="" width={52} height={52} fetchPriority="low" />
    <span className="brand-text">
      <span className="brand-name">Excellent</span>{" "}
      <span className="brand-sub">NEET &amp; IAS Academy</span>
    </span>
  </Link>;
}

function MenuIcon() {
  return <span className="menu-icon" aria-hidden="true"><i /><i /></span>;
}

export function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    {down ? <path d="m6 9 6 6 6-6" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
  </svg>;
}

const icons = {
  phone: "M6.6 3.5h2.8l1.4 4.2-2 1.4a11 11 0 0 0 6.1 6.1l1.4-2 4.2 1.4v2.8a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.6a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z",
  mail: "M3.5 6.5h17v11h-17v-11Zm0 .5 8.5 6.5L20.5 7",
} as const;

export function Icon({ name }: { name: keyof typeof icons }) {
  return <svg className="icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    <path d={icons[name]} />
  </svg>;
}

export function WhatsAppLogo({ size = 20 }: { size?: number }) {
  return <img className="whatsapp-logo" src={asset("images/whatsapp.svg")} alt="" width={size} height={size} />;
}

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const coursesMenu = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number>(0);
  const openedByHover = useRef(false);
  const { pathname, hash } = useLocation();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);

  useEffect(() => {
    if (menu.current?.open) menu.current.close();
    if (coursesMenu.current) coursesMenu.current.open = false;
  }, [pathname, hash]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 1024px)");
    const closeMobile = () => { if (desktop.matches && menu.current?.open) menu.current.close(); };
    desktop.addEventListener("change", closeMobile);
    return () => desktop.removeEventListener("change", closeMobile);
  }, []);

  const setCourses = (open: boolean, delay = 0) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      if (!coursesMenu.current || coursesMenu.current.open === open) return;
      openedByHover.current = open;
      coursesMenu.current.open = open;
    }, delay);
  };

  return <header className={home ? `site-header site-header-home${scrolled ? " is-scrolled" : ""}` : "site-header"}>
    <div className="header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="courses-nav"
          onPointerEnter={event => { if (event.pointerType === "mouse") setCourses(true, 60); }}
          onPointerLeave={event => { if (event.pointerType === "mouse") setCourses(false, 140); }}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget) && coursesMenu.current) coursesMenu.current.open = false;
          }} onKeyDown={event => {
            if (event.key === "Escape" && coursesMenu.current?.open) {
              coursesMenu.current.open = false;
              coursesMenu.current.querySelector("summary")?.focus();
            }
          }}>
          <details ref={coursesMenu}>
            <summary className={pathname.startsWith("/courses") ? "active" : undefined} onClick={event => {
              // A click after hover-opening keeps the panel open instead of toggling it shut.
              if (openedByHover.current && coursesMenu.current?.open) { event.preventDefault(); openedByHover.current = false; }
            }}>Courses <Arrow down /></summary>
            <div className="course-menu">
              <ul className="course-menu-list">
                {courses.map((course, index) => <li key={course.slug} style={{ "--i": index } as CSSProperties}>
                  <NavLink to={coursePath(course.slug)} viewTransition>
                    <span className="course-menu-name">{course.name}</span>
                    <span className="course-menu-kind" aria-hidden="true">{course.summary.split(" · ")[0]}</span>
                  </NavLink>
                </li>)}
              </ul>
              <aside className="course-menu-help" aria-label="Course advice">
                <p className="course-menu-help-title">Not sure which course?</p>
                <p>Talk to the admissions team and they’ll help you choose.</p>
                <a href={tel(academy.phones[0])}><Icon name="phone" />{academy.phones[0]}</a>
                <a href={academy.whatsapp}><WhatsAppLogo />WhatsApp the academy</a>
                <NavLink className="course-menu-all" to="/courses/" end viewTransition>All courses <Arrow /></NavLink>
              </aside>
            </div>
          </details>
        </div>
        {links.map(([name, path]) => <NavLink key={path} to={path} viewTransition>{name}</NavLink>)}
      </nav>
      <Link className="button gold header-demo" to={demoPath}>Book a free demo <Arrow /></Link>
      <button ref={menuButton} type="button" className="menu-button" aria-label="Menu" aria-haspopup="dialog" aria-expanded={menuOpen}
        onClick={() => { menu.current?.showModal(); setMenuOpen(true); }}><MenuIcon /></button>
    </div>
    <dialog ref={menu} className="mobile-menu" aria-label="Site menu" onClose={() => { setMenuOpen(false); menuButton.current?.focus(); }} onKeyDown={event => {
      // Keep Tab and Shift+Tab inside the open menu.
      if (event.key !== "Tab" || !menu.current) return;
      const items = [...menu.current.querySelectorAll<HTMLElement>("a[href], button")];
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }} onClick={event => {
      if ((event.target as HTMLElement).closest("a")) menu.current?.close();
    }}>
      <div className="mobile-menu-top">
        <Brand />
        <button type="button" className="menu-button is-open" aria-label="Close menu" onClick={() => menu.current?.close()}><MenuIcon /></button>
      </div>
      <nav aria-label="Mobile navigation">
        <NavLink to="/" end viewTransition>Home</NavLink>
        <NavLink to="/courses/" viewTransition>Courses</NavLink>
        {links.map(([name, path]) => <NavLink key={path} to={path} viewTransition>{name}</NavLink>)}
        <NavLink to="/admission/" viewTransition>Admission</NavLink>
        <Link className="button gold" to={demoPath}>Book a free demo <Arrow /></Link>
      </nav>
      <div className="mobile-menu-contact">
        <a href={tel(academy.phones[0])}><Icon name="phone" />Call</a>
        <a href={academy.whatsapp}><WhatsAppLogo />WhatsApp</a>
      </div>
    </dialog>
  </header>;
}

export function ContactDetails() {
  return <>
    <address>{academy.street}<br />{academy.district}<br />{academy.region}</address>
    <div className="contact-links">
      {academy.phones.map(phone => <a key={phone} href={tel(phone)}>{phone}</a>)}
      <a href={`mailto:${academy.email}`}>{academy.email}</a>
    </div>
  </>;
}

export function Footer() {
  return <footer className="site-footer" id="footer">
    <div className="wrap footer-grid">
      <div className="footer-brand"><Brand /><p>{academy.description}</p>
        <Link className="button gold" to={demoPath}>Book a free demo <Arrow /></Link>
      </div>
      <nav aria-label="Courses">
        <h2>Courses</h2>
        {courses.slice(0, 6).map(course => <Link key={course.slug} to={coursePath(course.slug)} viewTransition>{course.name}</Link>)}
        <Link to="/courses/" viewTransition>All courses</Link>
      </nav>
      <nav aria-label="Footer navigation">
        <h2>Academy</h2>
        {links.map(([name, path]) => <Link key={path} to={path} viewTransition>{name}</Link>)}
        <Link to="/admission/" viewTransition>Admission</Link>
        <Link to="/privacy/" viewTransition>Privacy</Link>
      </nav>
      <div className="footer-contact"><h2>Contact</h2><ContactDetails /></div>
      <div className="copyright">© 2026 {academy.name}</div>
    </div>
  </footer>;
}

export function WhatsAppFloat() {
  return <a className="whatsapp-float" href={academy.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with the academy on WhatsApp">
    <svg className="whatsapp-glyph" aria-hidden="true" viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
    <span className="whatsapp-float-label" aria-hidden="true">Chat on WhatsApp</span>
  </a>;
}

export function MobileActions() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".hero, #footer, form");
    const obstructing = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) obstructing.add(entry.target);
        else obstructing.delete(entry.target);
      }
      setVisible(obstructing.size === 0);
    }, { rootMargin: "0px 0px 60px 0px" });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return <nav className="mobile-actions" aria-label="Quick contact" hidden={!visible}>
    <a href={tel(academy.phones[0])}><Icon name="phone" />Call</a>
    <Link to="/contact/#enquiry"><Icon name="mail" />Enquire</Link>
  </nav>;
}
