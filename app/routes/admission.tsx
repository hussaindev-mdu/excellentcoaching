import { EnquiryForm } from "../components/enquiry-form";
import { EnquiryBand, PageIntro, Steps } from "../components/sections";
import { admissionSteps } from "../content/site";

export default function Admission() {
  return <>
    <PageIntro title="Admission" description="Ask the admissions team for help choosing a competitive exam programme or Spoken English course." />
    <section className="section section-white"><div className="wrap">
      <h2 className="section-title">Admission steps</h2>
      <Steps steps={admissionSteps} />
    </div></section>
    <EnquiryBand title={"Admission enquiry"} text="Tell the academy what you’d like to study and which batch and learning mode you prefer.">
      <EnquiryForm kind="admission" />
    </EnquiryBand>
  </>;
}
