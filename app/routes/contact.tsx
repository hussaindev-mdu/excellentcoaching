import { EnquiryForm } from "../components/enquiry-form";
import { EnquiryBand, Location, PageIntro } from "../components/sections";

export default function Contact() {
  return <>
    <PageIntro title="Contact" description="Get in touch for course details, batch availability and admissions in Tirupattur, Tamil Nadu." />
    <Location />
    <EnquiryBand title={"Send an enquiry"} text="Tell the academy which programme interests you and what you’d like to know.">
      <EnquiryForm kind="contact" />
    </EnquiryBand>
  </>;
}
