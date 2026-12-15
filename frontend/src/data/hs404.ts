export const services = [
 {name:'Website Development', desc:'Responsive business websites, landing pages and portfolios.', base:4000, icon:'globe'},
 {name:'App Development', desc:'Purpose-built mobile and web applications.', base:10000, icon:'smartphone'},
 {name:'AI & Automation', desc:'Python tools, intelligent assistants and workflow automation.', base:6000, icon:'brain'},
 {name:'UI/UX Design', desc:'Thoughtful interfaces, wireframes and prototypes.', base:3000, icon:'design'},
 {name:'Custom Software', desc:'Practical tools and integrations for your business.', base:8000, icon:'code'},
 {name:'Data Analytics', desc:'Dashboards and clear visualizations for your data.', base:5000, icon:'chart'},
 {name:'Project Guidance', desc:'Technical mentoring, debugging and prototype support.', base:2000, icon:'study'},
] as const;
export const technologies = ['Next.js','React','TypeScript','Python','Tailwind CSS','Motion','Clerk','Supabase','GitHub'];
export const projects = [
 {name:'Launchpad',category:'Web',description:'A landing page concept for a growing business.',type:'web',stack:'Next.js / Tailwind CSS'},
 {name:'Pulse',category:'Data',description:'A dashboard concept for tracking business metrics.',type:'data',stack:'React / Data visualization'},
 {name:'Flow Engine',category:'AI',description:'A concept for automating a repetitive workflow.',type:'ai',stack:'Python / API integration'},
] as const;
export const faqs = [
 ['How much does a project cost?','Costs depend on scope, complexity and integrations. Use the estimator as a starting point; we will confirm a written quotation before work begins.'],
 ['Can I start with a small budget?','Yes. We can discuss a focused first version and prioritize essential features.'],
 ['How long will my project take?','We agree on a timeline after reviewing requirements and dependencies.'],
 ['Do you offer support after delivery?','We can include a support period in the quotation, with any additional maintenance agreed separately.'],
 ['Will I receive the source code?','Source-code handover and ownership terms are defined in the project agreement.'],
 ['Can I contact you without an account?','Yes. The project enquiry form is public. An account is only needed for protected client features.'],
] as const;
export const money = (n:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
