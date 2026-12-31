import { coursePath, courses } from "../content/courses";
import { pages } from "../content/paths";
import { academy } from "../content/site";

const siteUrl = import.meta.env.SITE_URL as string;
const pageUrl = (path: string) => siteUrl + path;

export function pageInfo(pathname: string) {
  const path = pathname.replace(/\/?$/, "/");
  const course = courses.find(item => coursePath(item.slug) === path);
  const key = Object.hasOwn(pages, path) ? path as keyof typeof pages : "/404/";
  const [label, description] = pages[key];
  return {
    path: course ? path : key,
    label: course?.name ?? label,
    description: course ? `${course.intro} Coaching in ${academy.locality}.` : description,
    course,
  };
}

export function Seo({ pathname }: { pathname: string }) {
  const { path, label, description, course } = pageInfo(pathname);
  const title = path === "/" ? "Excellent NEET & IAS Academy | Tirupattur, Tamil Nadu" : `${label} | Excellent NEET & IAS Academy`;
  const url = pageUrl(path);
  const image = pageUrl("/media/share.jpg");
  const organisation = {
    "@type": "EducationalOrganization",
    "@id": pageUrl("/#academy"),
    name: academy.name,
    url: pageUrl("/"),
    telephone: academy.phones,
    email: academy.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: academy.street,
      addressLocality: "Tirupattur",
      addressRegion: "Tamil Nadu",
      postalCode: "635601",
      addressCountry: "IN",
    },
  };
  const crumbs = [
    { name: "Home", item: pageUrl("/") },
    ...(course ? [{ name: "Courses", item: pageUrl("/courses/") }] : []),
    { name: label, item: url },
  ];
  const graph = [
    organisation,
    ...(path !== "/" && path !== "/404/" ? [{
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
    }] : []),
    ...(course ? [{ "@type": "Course", name: course.name, description: course.intro, url, provider: { "@id": organisation["@id"] } }] : []),
  ];

  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    {(new URL(siteUrl).hostname.endsWith(".github.io") || path === "/404/") && <meta name="robots" content="noindex" />}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={academy.name} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Books, a graduation cap, a stethoscope and a diploma floating against a navy background" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
  </>;
}
