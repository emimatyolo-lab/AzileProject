export const contact = {
  email: 'azilemhlomphe@gmail.com',
  whatsappNumber: '27634742759',
  whatsappDisplay: '+27 63 474 2759',
  whatsappMessage: 'Hi, I would like to find out more about the School of Legal Mastery.',
  socials: [],
}

export const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`

export const founder = {
  name: 'Azile Mhlophe',
  title: 'School of Legal Mastery',
  bio: [
    'Azile Mhlophe\'s School of Legal Mastery is a legal education and academic support platform dedicated to empowering law students to excel in their legal studies.',
    'We provide structured, accessible, student-centred and comprehensive law tutorials designed to simplify complex legal concepts, strengthen legal understanding and equip students with the academic skills necessary to succeed in their LLB and postgraduate legal journeys.',
    'We are committed to turning legal confusion into clarity, knowledge into confidence and academic potential into excellence.',
  ],
  vision: 'To become a leading student-centred legal tutoring and academic support platform that inspires, develops and empowers law students to achieve academic excellence and build strong foundations for their future legal careers.',
  mission: 'To provide high-quality, simplified, comprehensive and practical legal tutorials that assist law students at different stages of their academic journeys.',
}

export const services = [
  { title: 'LLB Law Tutorials', text: 'Structured undergraduate tutorials from first to fourth year, covering difficult concepts, prescribed material, legislation, case law and practical application.' },
  { title: 'Postgraduate Academic Support', text: 'Selected LLM coursework and research guidance, including topic development, research questions, methodologies, academic writing and referencing.' },
  { title: 'Examination Preparation', text: 'Topic-by-topic revision, practice questions, model-answer discussions, mark-allocation guidance and legal problem-solving techniques.' },
  { title: 'Assignment Guidance', text: 'Support for understanding questions, identifying issues, applying authority, structuring answers and developing independent legal analysis.' },
  { title: 'Comprehensive Study Resources', text: 'Tutorial notes, principle summaries, case-law discussions, legislation breakdowns, revision questions and practical exercises.' },
  { title: 'Legal Research Guidance', text: 'Support with research projects, critical analysis, legal argumentation, academic writing and referencing.' },
]

export const modules = [
  { area: 'Public Law', items: ['Constitutional Law and Fundamental Rights', 'Administrative Law', 'Customary Law'] },
  { area: 'Private Law', items: ['Contract Law', 'Property Law', 'Law of Succession', 'Law of Persons', 'Family Law', 'Delict', 'Unjustified Enrichment'] },
  { area: 'Workplace & Commercial Law', items: ['Labour Law', 'Entrepreneurial and Commercial Law'] },
  { area: 'Procedure & Drafting', items: ['Civil Procedure and Legal Drafting'] },
  { area: 'Research & Writing', items: ['Legal Research and Academic Writing'] },
]

export const tutorialOptions = [
  { name: 'LLB Tutorial Programme', description: 'Module-focused support for first- to fourth-year LLB students.' },
  { name: 'Examination Preparation', description: 'Revision, practice questions and guidance on structured legal answers.' },
  { name: 'Assignment Guidance', description: 'Support with issue identification, legal authority, structure and academic analysis.' },
  { name: 'Postgraduate and Research Support', description: 'Selected coursework and research guidance for postgraduate law students.' },
]

export const pricingOptions = [
  { name: 'Assignment Guidance', price: 'R300 – R400', unit: 'per assignment', description: 'Guidance is provided for each assignment, subject to the scope of the assignment.' },
  { name: 'Tutoring', price: 'R150', unit: 'per hour', description: 'Personalised academic support for your module and study needs.' },
  { name: 'Monthly Tutoring Subscription', price: 'From R550', unit: 'per month', description: 'Flexible monthly tutorial support. Prices are negotiable where affordability is a concern.' },
  { name: 'Postgraduate Research Guidance', price: 'From R1 200', unit: 'depending on scope', description: 'Flexible support for postgraduate research projects and academic development.' },
]

export const values = [
  { title: 'Simplified Understanding', text: 'Clear, structured explanations make complex legal principles manageable.' },
  { title: 'Practical Application', text: 'We help students identify issues and apply legal principles to factual scenarios.' },
  { title: 'Academic Integrity', text: 'We encourage independent learning, responsible research and ownership of academic development.' },
]

export const testimonials = [
  {
    image: '/testimonials/testimonial-1.jpg',
    quote: 'Passed with a distinction and grateful for the support throughout.',
  },
  {
    image: '/testimonials/testimonial-2.jpg',
    quote: 'Support that brings clarity, confidence and relief during demanding modules.',
  },
  {
    image: '/testimonials/testimonial-3.jpg',
    quote: 'A successful examination result shared by a proud student.',
  },
  {
    image: '/testimonials/testimonial-4.jpg',
    quote: 'Looking forward to another year of teamwork and outstanding results.',
  },
]
