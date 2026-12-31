import { courses } from "./courses";

export const mobileHeroQuery = "(max-width: 767px)";

export const academy = {
  name: "EXCELLENT NEET & IAS ACADEMY",
  locality: "Tirupattur, Tamil Nadu",
  description: "Coaching for entrance exams, government recruitment and communication skills in Tirupattur, Tamil Nadu.",
  headline: ["Build Your Future.", "Achieve Your Dream."],
  notice: "Admissions Open 2026-27",
  heroDescription: "Prepare for NEET, JEE, Civil Services and other competitive exams in Tirupattur, Tamil Nadu.",
  ceo: { name: "Dr. L. ARUMUGAM Ph.D.", title: "Chief Executive Officer" },
  phones: ["+91 9940700701", "+91 8778388215"],
  whatsapp: "https://wa.me/919940700701",
  email: "info@execellentcoaching.com",
  street: "Govt. Hospital Back Side, Railway Station Road",
  district: "Tirupattur (TK & DT) - 635601",
  region: "Tamil Nadu, India",
  map: "https://www.google.com/maps?q=Government+Hospital+Railway+Station+Road+Tirupattur+Tamil+Nadu+635601&output=embed",
  directions: "https://www.google.com/maps?q=Government+Hospital+Railway+Station+Road+Tirupattur+Tamil+Nadu+635601",
} as const;

type Stat = { value: string; label: string; confirmed: boolean };
export const stats: Stat[] = [
  { value: String(courses.length), label: "Courses", confirmed: true },
  { value: "25+", label: "Faculty members", confirmed: true },
  { value: "1000+", label: "Students", confirmed: true },
];

export const preparation = [
  ["Learn", "Build strong fundamentals in class and clear up difficult concepts."],
  ["Practise", "Work through topic questions and past papers, with guidance when you get stuck."],
  ["Test", "Use chapter tests and timed mock exams to check your preparation."],
  ["Improve", "Review your results, revise weak topics and plan your next round of practice."],
] as const;

export const progress = [
  ["Topic and subject tests", "Use regular tests to see which concepts need more practice."],
  ["Timed mock exams", "Build familiarity with exam conditions and check speed and accuracy."],
  ["Review and revision", "Use test analysis, past questions and targeted revision to work on weak areas."],
] as const;

export const examNotice = "Check the latest official notification for exam patterns, eligibility and application requirements.";

export const about = {
  introduction: "The academy prepares students for NEET, JEE, UPSC, TNPSC and other competitive examinations. Classroom teaching, study materials, revision, mock exams and career guidance help students build knowledge and confidence.",
  message: "Competitive examinations require more than memorising lessons. Students need strong concepts, regular practice, time management, examination strategies and confidence.",
  messageDetail: "Our teaching helps students understand subjects clearly, identify strengths and weaknesses, and improve through regular assessments. We welcome students from different academic backgrounds and encourage them to prepare with dedication and discipline.",
  purpose: [
    ["Mission", "Provide quality education and guidance so students can strengthen their knowledge, improve exam performance and work towards their goals."],
    ["Vision", "Build a trusted place to learn, known for disciplined preparation, quality teaching and student development."],
    ["Values", "Discipline, dedication, integrity, continuous learning and student support."],
  ],
} as const;

export const admissionSteps = [
  ["Send an enquiry", "Tell the admissions team which programme you’re interested in."],
  ["Discuss your goals", "Ask for counselling on your academic and career options."],
  ["Choose a programme", "Discuss the course, learning mode and batch that suit you."],
  ["Start preparing", "Begin your classes and follow a structured study plan."],
] as const;

export const departments = [
  ["NEET", "Physics, Chemistry and Biology", "Concept-based classes, regular practice and assessment."],
  ["JEE", "Physics, Chemistry and Mathematics", "Concepts, numerical problem-solving and exam technique."],
  ["UPSC", "General Studies and Current Affairs", "Current affairs, revision, answer writing and test practice."],
  ["TNPSC", "General Studies, Tamil and Aptitude", "Structured practice for Tamil Nadu public service examinations."],
  ["TET / TRB", "Child Development, Pedagogy and subject preparation", "Subject practice and mock tests for teacher eligibility and recruitment."],
  ["SSC / RRB / Banking", "Aptitude, Reasoning and General Awareness", "Timed practice and review for recruitment examinations."],
] as const;

export type Teacher = { name: string; department: string; bio: string };
export type Result = { name: string; exam: string; achievement: string };
export type StudentQuote = { name: string; programme: string; quote: string };
export const teachers: Teacher[] = [];
export const results: Result[] = [];
export const testimonials: StudentQuote[] = [];

export const privacy = [
  "The enquiry forms open WhatsApp with the information you enter. The website does not store those details or send them to the academy automatically. The academy receives your enquiry when you press send in WhatsApp.",
  "Use the forms for course and admission enquiries. Keep sensitive information such as identity documents and marks out of your message.",
  "WhatsApp and the embedded Google map are provided by external services and are subject to their own privacy policies.",
];

export const qualificationOptions = ["10th Standard", "12th Standard", "Undergraduate", "Postgraduate", "Working Professional", "Other"];
export const batchOptions = ["Morning", "Afternoon", "Evening", "Weekend", "Online"];
export const modeOptions = ["Classroom", "Online", "Hybrid"];
