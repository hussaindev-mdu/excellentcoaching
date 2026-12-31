import { Link } from "react-router";
import { PageIntro } from "../components/sections";
import { Arrow } from "../components/site-shell";

export default function NotFound() {
  return <PageIntro title="Page not found" description="The page you’re looking for may have moved. Browse our courses or ask the academy for help.">
    <div className="inline-actions">
      <Link className="button gold" to="/courses/">See courses <Arrow /></Link>
      <Link className="button outline" to="/contact/">Contact us</Link>
    </div>
  </PageIntro>;
}
