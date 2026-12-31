import { CourseList, PageIntro } from "../components/sections";

export default function Courses() {
  return <>
    <PageIntro title="Courses" description="Explore entrance exam coaching, recruitment exam preparation and Spoken English in Tirupattur, Tamil Nadu." />
    <section className="section" aria-label="All courses"><div className="wrap"><CourseList /></div></section>
  </>;
}
