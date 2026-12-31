import { coursePath, courses } from "./courses.ts";

export const pages = {
  "/": ["Home", "Entrance exam coaching, government recruitment preparation and communication training in Tirupattur, Tamil Nadu."],
  "/about/": ["About the Academy", "Meet the academy’s CEO and learn about its teaching approach, mission and NEET 2026 batch in Tirupattur, Tamil Nadu."],
  "/courses/": ["Courses", "Explore NEET, JEE, UPSC, TNPSC and more at Excellent NEET & IAS Academy in Tirupattur, Tamil Nadu."],
  "/faculty/": ["Faculty", "Explore the academy’s teaching departments and subjects in Tirupattur, Tamil Nadu."],
  "/results/": ["Results", "See the NEET 2026 batch and learn how the academy tracks student progress in Tirupattur, Tamil Nadu."],
  "/admission/": ["Admission", "Ask about programmes, counselling and batches at Excellent NEET & IAS Academy in Tirupattur, Tamil Nadu."],
  "/contact/": ["Contact", "Find the academy in Tirupattur, Tamil Nadu 635601 and ask about courses or admission."],
  "/privacy/": ["Privacy", "How enquiries and external services work on the Excellent NEET & IAS Academy website."],
  "/404/": ["Page not found", "Find courses or contact Excellent NEET & IAS Academy in Tirupattur, Tamil Nadu."],
} as const;

export const prerenderPaths = [...Object.keys(pages), ...courses.map(course => coursePath(course.slug))];
