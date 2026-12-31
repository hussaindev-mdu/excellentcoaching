import { Link } from "react-router";
import { PageIntro, Preparation } from "../components/sections";
import { Arrow } from "../components/site-shell";
import { departments, teachers, type Teacher } from "../content/site";

function FacultyCard({ teacher }: { teacher: Teacher }) {
  if (!teacher.name.trim()) return null;
  return <article><h3>{teacher.name}</h3><p>{teacher.department}</p><p>{teacher.bio}</p></article>;
}

export default function Faculty() {
  const named = teachers.filter(teacher => teacher.name.trim());
  return <>
    <PageIntro title="Faculty" description="Our teaching departments build strong fundamentals through classroom instruction, regular practice, assessments and revision." />
    <section className="section" aria-labelledby="departments-title">
      <div className="wrap reading-grid">
        <h2 id="departments-title">Teaching departments</h2>
        <div>
          <ul className="rows department-rows">{departments.map(([name, subjects, approach]) => <li key={name}>
            <h3>{name}</h3><div><p className="department-subjects">{subjects}</p><p>{approach}</p></div>
          </li>)}</ul>
          {named.length > 0 && <section><h2>Meet the faculty</h2>{named.map(teacher => <FacultyCard key={teacher.name} teacher={teacher} />)}</section>}
          <Link className="text-link" to="/contact/#enquiry" viewTransition>Talk to the academy <Arrow /></Link>
        </div>
      </div>
    </section>
    <Preparation title="How we teach" />
  </>;
}
