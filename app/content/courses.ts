export const groups = [
  ["medical", "Medical & Engineering"],
  ["civil", "Civil Services & State"],
  ["central", "Central Government & Banking"],
  ["uniformed", "Uniformed Services"],
  ["communication", "Communication"],
] as const;

type Entry = readonly [title: string, text: string];
type Course = {
  slug: string;
  name: string;
  group: typeof groups[number][0];
  exam: boolean;
  summary: string;
  intro: string;
  programmes: Entry[];
  subjects: Entry[];
  teaching: string;
  materials: string;
  faq: Entry[];
  sections?: { id: string; title: string; text: string }[];
};

export const courses: Course[] = [
  {
    slug: "neet", name: "NEET", group: "medical", exam: true,
    summary: "Medical entrance · Foundation, Long-Term, Repeater, Crash Course and Test Series",
    intro: "Prepare for medical entrance with NCERT-focused lessons, numerical problem-solving and regular revision across Physics, Chemistry and Biology.",
    programmes: [
      ["NEET Foundation", "Build core concepts and problem-solving skills early."],
      ["NEET Long-Term", "Work through the syllabus with regular assessment and revision."],
      ["NEET Repeater", "Review weak areas and practise with full mock tests."],
      ["NEET Crash Course", "Revise important topics and practise exam strategy."],
      ["NEET Test Series", "Use chapter, subject and full-length tests to track progress."],
      ["Personal Mentoring", "Get support with study planning, doubts and exam preparation."],
    ],
    subjects: [["Physics", "Mechanics, thermodynamics, electrodynamics, optics and modern physics."], ["Chemistry", "Physical, organic and inorganic chemistry, with reactions and numerical practice."], ["Biology", "Botany, zoology, human physiology, genetics and ecology."]],
    teaching: "Start with concepts, then practise chapter questions and previous papers. Timed tests and doubt-clearing sessions guide revision.",
    materials: "Class notes, PDF materials, question banks, previous-year questions and revision resources.",
    faq: [["Which subjects are covered?", "Physics, Chemistry and Biology."], ["What kinds of mock tests are available?", "Preparation can include chapter-wise, subject-wise and full-length tests."]],
  },
  {
    slug: "jee", name: "JEE", group: "medical", exam: true,
    summary: "Engineering entrance · JEE Main, JEE Advanced and Foundation",
    intro: "Build analytical thinking and numerical problem-solving for engineering entrance exams through systematic instruction, assignments and revision.",
    programmes: [["JEE Foundation", "Develop fundamentals in mathematics and science."], ["JEE Main", "Study the syllabus with chapter tests, past questions and mock exams."], ["JEE Advanced", "Practise problems that draw on multiple concepts."], ["JEE Repeater", "Review concepts and work through weak areas."], ["JEE Crash Course", "Focus on important topics, practice tests and exam strategy."], ["JEE Test Series", "Track speed and accuracy with chapter, subject and full-length tests."]],
    subjects: [["Physics", "Mechanics, thermodynamics, waves, electrodynamics, optics and modern physics."], ["Chemistry", "Physical, organic and inorganic chemistry, including bonding, equilibrium and reaction mechanisms."], ["Mathematics", "Algebra, calculus, coordinate geometry, trigonometry, vectors and probability."]],
    teaching: "Work through concepts and JEE-oriented assignments, attempt timed mock exams and review your results.",
    materials: "Class notes, PDF materials, question banks and previous-year questions.",
    faq: [["Is JEE Advanced preparation available?", "The academy offers a separate Advanced programme focused on intensive problem-solving."], ["What tests are available?", "Preparation can include chapter tests, subject tests and full-length mock exams."]],
  },
  {
    slug: "upsc", name: "UPSC", group: "civil", exam: true,
    summary: "Civil Services · Prelims, Mains, CSAT and interview guidance",
    intro: "Prepare for the Civil Services Examination with General Studies, current affairs, CSAT, answer writing and regular practice.",
    programmes: [["UPSC Foundation", "Build General Studies fundamentals and start following current affairs."], ["UPSC Prelims", "Prepare for General Studies and CSAT with previous questions and mock tests."], ["UPSC Mains", "Practise General Studies answers and essays."], ["Current Affairs", "Study national and international developments and revisit important issues."], ["UPSC Test Series", "Practise with topic tests, Prelims tests and Mains tests."], ["Personal Mentoring", "Get support with planning, revision and progress tracking."]],
    subjects: [["History and culture", "Ancient, medieval and modern India, Indian culture and world history."], ["Polity and governance", "The Constitution, rights, Parliament, judiciary and governance."], ["Geography", "Physical, Indian and world geography, resources and map-based practice."], ["Economy", "Basic economics, banking, budgets, inflation and development."], ["Environment", "Ecology, biodiversity, climate change and conservation."], ["Science and technology", "General science and developments in space, computing and biotechnology."]],
    teaching: "Review previous-year questions, practise writing answers, take timed tests and use the results to plan revision.",
    materials: "Structured notes, current affairs material, past questions, revision resources and mock tests.",
    faq: [["Can beginners join?", "Foundation preparation introduces the syllabus and the study process."], ["Does coaching include current affairs?", "Current affairs can be studied through regular notes, issue discussion and revision."]],
  },
  {
    slug: "tnpsc", name: "TNPSC", group: "civil", exam: true,
    summary: "Tamil Nadu public services · Group I, Group II / IIA and Group IV",
    intro: "Prepare for Tamil Nadu Public Service Commission exams. Group I coaching includes General Studies, Tamil Nadu topics, Aptitude and Mental Ability, current affairs and revision.",
    sections: [
      { id: "group-i", title: "Group I", text: "Preparation covers Prelims practice, Mains answer writing and guidance for the interview or oral test." },
      { id: "group-ii-iia", title: "Group II / IIA", text: "Ask the academy about Group II / IIA preparation and current batch availability." },
      { id: "group-iv", title: "Group IV", text: "Ask the academy about Group IV preparation and current batch availability." },
    ],
    programmes: [["Group I Foundation", "Build concepts in General Studies, aptitude and current affairs."], ["Group I Prelims", "Practise General Studies and Aptitude & Mental Ability questions."], ["Group I Mains", "Work on descriptive answers, essays and revision."], ["Current Affairs", "Review developments in Tamil Nadu, India and abroad."], ["Group I Test Series", "Build exam practice with topic, subject and full mock tests."], ["Personal Mentoring", "Get guidance on study planning, doubts and progress."]],
    subjects: [["History, culture and geography", "Indian history and culture, Indian geography and Tamil Nadu topics."], ["Polity and economy", "Constitution, governance, administration, economic trends and development."], ["Science and environment", "Science and technology, ecology, biodiversity and disaster management."], ["Aptitude and Mental Ability", "Problem-solving practice and revision for the preliminary stage."]],
    teaching: "Study through structured lessons, previous questions, mock exams and performance review. Mains practice emphasises descriptive writing.",
    materials: "Notes, PDF materials, question banks, previous questions, current affairs and mock tests.",
    faq: [["What does Group I Prelims preparation cover?", "General Studies and Aptitude & Mental Ability. Confirm the current scheme in the official notification."], ["Can new aspirants join?", "The foundation programme introduces the syllabus and preparation process."]],
  },
  {
    slug: "tet-trb", name: "TET / TRB", group: "civil", exam: true,
    summary: "Teacher eligibility and recruitment · TNTET Papers I and II, TRB",
    intro: "Prepare for the Tamil Nadu Teacher Eligibility Test and relevant teacher recruitment examinations conducted by the Teachers Recruitment Board.",
    programmes: [["TNTET Paper I", "Study primary-level teaching and learning concepts for Classes I to V."], ["TNTET Paper II", "Study upper-primary pedagogy for Classes VI to VIII, with Mathematics and Science or Social Science."], ["TRB Recruitment", "Prepare for the subject and post named in the current recruitment notice."], ["Foundation, Test Series and Revision", "Build fundamentals, practise sectional and full mock tests, and revisit important questions."]],
    subjects: [["Child Development and Pedagogy", "Educational psychology, learning and teaching approaches."], ["Language I and English", "Language knowledge, comprehension and pedagogy."], ["Mathematics and Environmental Studies", "Maths concepts and problem-solving, and EVS for Paper I."], ["Science or Social Science", "Paper II preparation for the candidate’s chosen subject area."]],
    teaching: "Study syllabus concepts and teaching methods, then practise multiple-choice questions and review test performance.",
    materials: "Subject notes, previous questions, pedagogy exercises, practice questions, mock papers and revision materials.",
    faq: [["What is TNTET?", "The Tamil Nadu Teacher Eligibility Test has two papers covering primary and upper-primary teaching."], ["Does passing TNTET guarantee appointment?", "Appointment depends on the recruitment notification, qualifications, vacancies and selection process."]],
  },
  {
    slug: "ssc", name: "SSC", group: "central", exam: true,
    summary: "Central government recruitment · CGL, CHSL, MTS and GD",
    intro: "Prepare for Staff Selection Commission recruitment exams with aptitude, reasoning, English and general awareness practice.",
    programmes: [["SSC CGL and CHSL", "Preparation for Combined Graduate Level and Combined Higher Secondary Level exams."], ["SSC MTS and GD", "Preparation for Multi-Tasking Staff and the GD Constable written exam."], ["Foundation and regular coaching", "Build fundamentals and develop them through structured classes and revision."], ["SSC Test Series", "Practise timed exams and review your performance."]],
    subjects: [["Quantitative Aptitude", "Number systems, percentages, ratio, interest, time and work, algebra, geometry and data interpretation."], ["General Intelligence and Reasoning", "Series, analogies, coding and decoding, classification, directions and logic."], ["English", "Grammar, vocabulary, error detection, cloze tests and reading comprehension."], ["General Awareness", "History, geography, polity, economy, science and current affairs."]],
    teaching: "Use topic-wise exercises, timed mocks and review to improve accuracy, calculation speed and question selection.",
    materials: "Topic notes, practice questions, previous-exam-style exercises and revision materials.",
    faq: [["Which SSC exams can I prepare for?", "Coaching can cover CGL, CHSL, MTS and GD, depending on the notification and batch."], ["Are mock tests included?", "Mock tests can be used to practise speed, accuracy and time management."]],
  },
  {
    slug: "rrb", name: "RRB", group: "central", exam: true,
    summary: "Railway recruitment · NTPC, Group D and ALP",
    intro: "Prepare for Railway Recruitment Board examinations with classes, study materials, regular practice and revision.",
    programmes: [["RRB NTPC", "Mathematics, reasoning and general awareness for Non-Technical Popular Categories."], ["RRB Group D", "Foundation and exam practice, including general science."], ["RRB ALP", "Mathematics, reasoning, science and technical preparation for Assistant Loco Pilot."], ["Foundation, Intensive and Test Series", "Build fundamentals or focus on practice tests, revision and speed."], ["Online coaching", "Ask about online learning and digital study support for your batch."]],
    subjects: [["Mathematics", "Arithmetic, problem-solving and calculation speed."], ["Reasoning", "Logical reasoning and timed exercises."], ["General Science and Awareness", "Science, general knowledge and current affairs."], ["Technical subjects", "Technical topics applicable to the selected recruitment notification."]],
    teaching: "Build concepts, practise timed questions and use mock-test analysis to correct mistakes.",
    materials: "Topic notes, practice questions, past-question practice and revision resources.",
    faq: [["Which railway exams are covered?", "The programme can cover NTPC, Group D and ALP depending on the notification. The home page also lists Technician. Ask the academy about the current batch."], ["Are online classes available?", "Online and classroom options depend on the programme and batch."]],
  },
  {
    slug: "banking", name: "Banking", group: "central", exam: true,
    summary: "Bank recruitment · IBPS PO and Clerk, SBI PO and Clerk, IBPS RRB",
    intro: "Develop numerical ability, English, reasoning and banking knowledge for competitive bank recruitment examinations.",
    programmes: [["IBPS PO and Clerk", "Preparation for Probationary Officer and clerical recruitment through IBPS."], ["SBI PO and Clerk", "Preparation for State Bank of India officer and clerical exams."], ["IBPS RRB", "Preparation for eligible Regional Rural Bank recruitment."], ["Bank Test Series", "Use practice tests to develop speed, accuracy and confidence."]],
    subjects: [["Quantitative Aptitude", "Number systems, ratio, interest, time and work, and data interpretation."], ["Reasoning", "Puzzles, seating arrangements, coding and decoding, and syllogisms."], ["English", "Grammar, vocabulary, error detection and reading comprehension."], ["Banking and Current Affairs", "Banking terms, RBI basics, digital banking, financial awareness and news."], ["Computer Awareness", "Hardware, software, operating systems, office tools and internet basics."]],
    teaching: "Strengthen concepts in class, practise topic questions and review timed mock tests.",
    materials: "Topic-wise study materials, practice questions, current affairs and revision support.",
    faq: [["Which exams can coaching cover?", "IBPS PO and Clerk, SBI PO and Clerk, and eligible IBPS RRB exams, depending on the batch and notification."], ["Do you provide timed practice?", "Mock tests and speed training support time management and accuracy."]],
  },
  {
    slug: "tnusrb", name: "TNUSRB", group: "uniformed", exam: true,
    summary: "Tamil Nadu uniformed services · Police Constable and Sub-Inspector",
    intro: "Prepare for Tamil Nadu Uniformed Services Recruitment Board exams, including the written exam and guidance on applicable recruitment stages.",
    programmes: [["Police Constable", "Written exam preparation, practice tests and revision."], ["Sub-Inspector", "Written exam preparation for applicable SI recruitment notices."], ["Uniformed services", "Preparation for eligible posts covered by the current TNUSRB notification."]],
    subjects: [["Tamil", "Grammar, vocabulary, literature and comprehension."], ["General Knowledge and Current Affairs", "Tamil Nadu and Indian history, geography, polity, science and current events."], ["Psychology and Reasoning", "Logical and numerical analysis, mental ability, series and coding."], ["Numerical Ability", "Number systems, percentages, ratio, averages and basic arithmetic."]],
    teaching: "Work through each subject with classroom lessons, practice questions and timed mock exams. Ask about physical-stage and document guidance for your post.",
    materials: "Topic-wise notes, written exam practice, mock tests and revision materials.",
    faq: [["Which posts can I prepare for?", "Police Constable, Sub-Inspector and other eligible posts listed in the applicable notifications."], ["Is guidance available for physical tests?", "Ask the academy about guidance for the physical measurement and endurance stages applicable to your post."]],
  },
  {
    slug: "army-defence", name: "Army / Defence", group: "uniformed", exam: true,
    summary: "Defence recruitment · Written exam preparation and physical-stage guidance",
    intro: "Prepare for eligible Army and Defence recruitment examinations with academic coaching, regular practice and guidance on applicable recruitment stages.",
    programmes: [["Indian Army preparation", "Written examination coaching for eligible Army recruitment opportunities."], ["Defence exam preparation", "Foundation preparation in Mathematics, English, Reasoning, General Knowledge and General Science."], ["Physical test guidance", "Ask about fitness preparation guidance when a recruitment process includes physical tests."]],
    subjects: [["Mathematics", "Number systems, percentages, profit and loss, work, speed and basic algebra."], ["General Knowledge and Current Affairs", "History, geography, polity, economy, sports and important events."], ["General Science", "Basic physics, chemistry, biology, the human body and the environment."], ["English and Reasoning", "Grammar, vocabulary, comprehension, analogies, series and logic."]],
    teaching: "Start with concepts and topic exercises, then work through timed mocks and review your results.",
    materials: "Subject notes, practice questions, current affairs material and revision support.",
    faq: [["Which recruitment routes are listed?", "The academy’s overview lists NDA and Agniveer. Ask the admissions team about current coaching for the route you are considering."], ["Are mock tests included?", "Mock tests can help you practise time management and question accuracy."]],
  },
  {
    slug: "spoken-english", name: "Spoken English", group: "communication", exam: false,
    summary: "Speaking, grammar, pronunciation and interviews",
    intro: "Practise everyday and professional English for study, work and interviews. The programme is open to students, job seekers, exam aspirants and working professionals.",
    programmes: [["Basic English", "Build simple sentences, everyday vocabulary and the confidence to introduce yourself."], ["Intermediate English", "Practise tenses, questions, conversation, reading and listening."], ["Advanced Communication", "Work on presentations, interviews, group discussions and professional communication."]],
    subjects: [["Speaking and pronunciation", "Everyday conversations, introductions, telephone English and public speaking."], ["Grammar and vocabulary", "Parts of speech, tenses, modal verbs, question forms and sentence structure."], ["Listening, reading and writing", "Comprehension, messages, emails and workplace communication."], ["Interview preparation", "Common interview questions, group discussion and mock interviews."]],
    teaching: "Listen, speak, read and write in classroom exercises. Practise with everyday and workplace scenarios.",
    materials: "Classroom practice includes sentence-building, listening and reading exercises, conversation prompts and interview questions.",
    faq: [["Can beginners join?", "The Basic English level covers everyday words, sentences, grammar and conversation."], ["Is interview preparation included?", "The advanced level includes introductions, group discussion and interview practice."]],
  },
];

export const coursePath = (slug: string) => `/courses/${slug}/`;
