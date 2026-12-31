import { useEffect, useId, useState, type FormEvent } from "react";
import { courses } from "../content/courses";
import { academy, batchOptions, modeOptions, qualificationOptions } from "../content/site";
import { WhatsAppLogo } from "./site-shell";

type Inputs = Record<string, string>;
type FormKind = "demo" | "contact" | "admission";
type Field = {
  key: string;
  label: string;
  type?: string;
  optional?: boolean;
  options?: readonly string[];
  autoComplete?: string;
};

const fields: Record<FormKind, Field[]> = {
  demo: [],
  contact: [{ key: "email", label: "Email", type: "email", optional: true, autoComplete: "email" }, { key: "message", label: "Message", type: "textarea" }],
  admission: [
    { key: "parent", label: "Parent or guardian name" },
    { key: "qualification", label: "Current qualification", options: qualificationOptions },
    { key: "batch", label: "Preferred batch", options: batchOptions },
    { key: "mode", label: "Learning mode", options: modeOptions },
    { key: "message", label: "Message", type: "textarea", optional: true },
  ],
};
const basicFields: Field[] = [
  { key: "name", label: "Student name", autoComplete: "name" },
  { key: "mobile", label: "Mobile number", type: "tel", autoComplete: "tel" },
  { key: "course", label: "Course", options: [...courses.map(course => course.name), "Help me choose a course"] },
];
const titles = { demo: "Free demo enquiry", contact: "Course enquiry", admission: "Admission enquiry" };

export function EnquiryForm({ kind = "demo", course }: { kind?: FormKind; course?: string }) {
  const id = useId();
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<Inputs>({});
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const allFields = [...basicFields, ...fields[kind]];

  useEffect(() => { setReady(true); }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]));
    const nextErrors: Inputs = {};
    for (const field of allFields) {
      if (!field.optional && !values[field.key]) {
        nextErrors[field.key] = field.options ? "Choose an option." : `Enter your ${field.label.toLowerCase()}.`;
      }
    }
    const mobile = values.mobile.replace(/[\s()-]/g, "").replace(/^\+91/, "");
    if (values.mobile && !/^[6-9]\d{9}$/.test(mobile)) nextErrors.mobile = "Enter a valid 10-digit Indian mobile number, with or without +91.";
    if (values.email && (form.elements.namedItem("email") as HTMLInputElement).validity.typeMismatch) {
      nextErrors.email = "Enter a valid email address.";
    }
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setWhatsappUrl("");
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }

    values.mobile = `+91 ${mobile}`;
    const message = [titles[kind], ...allFields.filter(field => values[field.key]).map(field => `${field.label}: ${values[field.key]}`)].join("\n");
    const url = `${academy.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  }

  return <form className="enquiry-form" noValidate onSubmit={submit}>
    <p className="form-intro">This form opens a draft in WhatsApp. Press Send there to contact the academy. Required fields are marked with an asterisk.</p>
    <fieldset className="fields" disabled={!ready} aria-label={titles[kind]}>
      {allFields.map(field => {
        const inputId = `${id}-${field.key}`;
        const errorId = `${inputId}-error`;
        const attributes = {
          id: inputId, name: field.key, required: !field.optional,
          "aria-invalid": Boolean(errors[field.key]),
          "aria-describedby": errors[field.key] ? errorId : undefined,
        };
        return <div className={field.type === "textarea" || field.key === "course" ? "field full" : "field"} key={field.key}>
          <label htmlFor={inputId}>{field.label} {field.optional ? "(optional)" : "*"}</label>
          {field.options ? <select {...attributes} defaultValue={field.key === "course" ? course ?? "" : ""}>
            <option value="">Choose {field.label.toLowerCase()}</option>
            {field.options.map(option => <option key={option}>{option}</option>)}
          </select> : field.type === "textarea" ? <textarea {...attributes} rows={4} maxLength={600} /> :
            <input {...attributes} type={field.type ?? "text"} autoComplete={field.autoComplete} maxLength={field.type === "tel" ? 25 : 120} />}
          {errors[field.key] && <span id={errorId} className="field-error" role="alert">{errors[field.key]}</span>}
        </div>;
      })}
      <button className="button primary form-submit" type="submit"><WhatsAppLogo />Continue to WhatsApp</button>
    </fieldset>
    <div className="form-status" role="status">{whatsappUrl && <>
      <p>WhatsApp is opening. Press send there to finish your enquiry.</p>
      <a href={whatsappUrl} target="_blank" rel="noreferrer">Open the draft if WhatsApp didn’t open</a>
    </>}</div>
    <noscript><p>Call the academy to enquire, or <a href={academy.whatsapp}>open WhatsApp</a>.</p></noscript>
  </form>;
}
