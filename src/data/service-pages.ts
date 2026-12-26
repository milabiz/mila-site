/**
 * One entry per service page at /services/<slug>/. The page, the cards on
 * the home and services pages, and the structured data all read from here,
 * so what visitors see and what search engines are told cannot drift apart.
 */
export const serviceArea = 'Greater Philadelphia, on-site and remote';

export interface ServicePage {
  slug: string;
  name: string;
  /** Browser title and search result heading. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** One sentence for cards and the services list. */
  card: string;
  forYou: string[];
  get: string[];
  steps: { title: string; text: string }[];
  price: string;
  priceNote: string;
  limits: string;
  faq: { q: string; a: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'ai-training',
    name: 'AI training',
    title: 'AI Training for Small Businesses in Greater Philadelphia',
    description:
      'Hands-on training in ChatGPT, Claude, Gemini and Copilot for small business teams. Your own work, plain language, on-site in Greater Philadelphia or remote.',
    h1: 'AI training for small business teams',
    lead: 'Your team learns to use ChatGPT, Claude, Gemini or Copilot on the work they already do, and leaves with something they can use the next morning.',
    card: 'Hands-on sessions in ChatGPT, Claude, Gemini or Copilot, using your own everyday work.',
    forYou: [
      'A few people have tried AI, and everyone else is unsure where to start',
      'You pay for an AI tool that hardly anyone opens',
      'You worry about staff pasting private information into a chatbot',
      'You want to know which jobs AI is good at before spending more',
    ],
    get: [
      'A short call first, to pick three or four real tasks from your week',
      'A live session where everyone works on those tasks, not a slideshow',
      'Reusable instructions your team can copy for the tasks you practiced',
      'A one-page set of rules: what is safe to share, what is not, and what a person must check',
    ],
    steps: [
      { title: 'Pick the tasks', text: 'We ask what your team writes, sorts, looks up or retypes every week.' },
      { title: 'Practice together', text: 'Everyone tries the tools on those tasks, including what to do when an answer is wrong.' },
      { title: 'Follow up', text: 'We check in after a couple of weeks to fix what did not stick.' },
    ],
    price: 'From $600',
    priceNote: 'for a two-hour session with up to 10 people. AI subscriptions are separate and stay in your name.',
    limits: 'We do not promise AI will replace a job. If a task is better done by hand or with a simple form, we will tell you.',
    faq: [
      { q: 'Do we need to know anything about AI first?', a: 'No. If your team can use email and a web browser, they can follow along.' },
      { q: 'Which AI tool should we use?', a: 'It depends on what you already pay for and how private your information is. We go over the choices on the first call, and we are not paid by any of the AI companies.' },
      { q: 'Is it safe to put our business information into ChatGPT?', a: 'It depends on the plan and its settings. We review both with you, and your team gets written rules for what should never be pasted in.' },
      { q: 'Can you come to our office?', a: 'Yes, in Greater Philadelphia. We also run sessions over video.' },
    ],
  },
  {
    slug: 'custom-software',
    name: 'Custom software and changes',
    title: 'Custom Software and Software Changes for Small Businesses',
    description:
      'Custom business software, changes to software you already use, reports and system connections for small businesses. Greater Philadelphia and remote.',
    h1: 'Custom software, and changes to what you have',
    lead: 'We build small, useful business software, and we fix, extend or connect the systems you already depend on.',
    card: 'New business tools, plus fixes, reports and connections for the software you already run.',
    forYou: [
      'An important process lives in a spreadsheet only one person understands',
      'Your software almost does what you need',
      'The same information gets typed into two or three systems',
      'The person who built your system is gone, and nobody wants to touch it',
    ],
    get: [
      'A written description of what will be built, before any work starts',
      'A working version early, so you can try it while changes are still cheap',
      'Testing on a copy of your information wherever the system allows it',
      'Instructions and handover, so you are not stuck if you stop working with us',
    ],
    steps: [
      { title: 'See the work', text: 'You show us how the job gets done today, including the awkward parts.' },
      { title: 'Build the smallest version', text: 'We start with the one piece that saves the most trouble.' },
      { title: 'Improve or hand over', text: 'Add to it later, keep us on for upkeep, or run it yourself.' },
    ],
    price: 'From $1,500',
    priceNote: 'for a small, fixed-scope project. You get a written price before we begin.',
    limits: 'Some software does not allow outside changes. We check that first, and if an off-the-shelf product would cost you less, we will say so.',
    faq: [
      { q: 'Can you change software someone else built?', a: 'Often, yes. It depends on whether you have the code, access to the database, or a supported way to connect. We check before quoting.' },
      { q: 'Who owns the software when it is finished?', a: 'We put ownership in the written agreement before work starts, so there are no surprises.' },
      { q: 'What kinds of software do you build?', a: 'Internal tools, dashboards, reports, customer and job tracking, document processing, and connections between systems.' },
      { q: 'Do you use AI to build software?', a: 'Yes, it helps us work faster. A person still decides how it should work and tests it before you rely on it.' },
    ],
  },
  {
    slug: 'websites',
    name: 'Websites',
    title: 'Small Business Websites in Greater Philadelphia',
    description:
      'Fast, clear small business websites, website repairs and contact forms that work. Built to be read by customers, Google and AI assistants.',
    h1: 'Small business websites that bring in calls',
    lead: 'A clear, fast site that says what you do, where you do it and how to reach you, written so customers, Google and AI assistants can all understand it.',
    card: 'Clear, fast sites and repairs, including contact forms that actually reach you.',
    forYou: [
      'You have no website, or one you are embarrassed to share',
      'Your site is slow, out of date or hard to read on a phone',
      'You are not sure the contact form still reaches anyone',
      'Nobody knows who controls your domain name or hosting',
    ],
    get: [
      'Pages for each service you want to be hired for',
      'A design that works on phones first',
      'A contact form tested from start to finish',
      'Search basics: page titles, a site map and business details that search engines can read',
      'Your domain and accounts in your own name',
    ],
    steps: [
      { title: 'Plan the pages', text: 'We agree who the site is for and what you want them to do.' },
      { title: 'Review a preview', text: 'You see the real site on your own phone before the public does.' },
      { title: 'Launch and check', text: 'We test the form, the links and the domain after it goes live.' },
    ],
    price: 'From $1,500',
    priceNote: 'for a small business site. Repairs to an existing site are quoted separately, and hosting and domain fees are yours to keep and control.',
    limits: 'Nobody can guarantee a top spot on Google or in an AI answer. We build the site so it can be found and tell you what else helps, such as reviews and business listings.',
    faq: [
      { q: 'Can you fix my current website instead of replacing it?', a: 'Often, yes. We look at the site first and tell you whether a repair or a fresh start makes more sense.' },
      { q: 'Can I update the site myself?', a: 'If you want to, tell us at the start and we will build it with that in mind. Otherwise, we can make changes for you.' },
      { q: 'Will my business show up in ChatGPT or Google?', a: 'We make sure they can read and understand your site. Whether they recommend you also depends on reviews, listings and competition, so we do not promise a ranking.' },
      { q: 'Do you write the words too?', a: 'Yes. You answer some questions about your business, we write a draft, and you approve it.' },
    ],
  },
  {
    slug: 'it-setup',
    name: 'IT setup and infrastructure',
    title: 'Small Business IT Setup and Infrastructure, Greater Philadelphia',
    description:
      'Office IT setup for small businesses: Wi-Fi, computers, email, backups, cloud and security basics. New offices, moves and cleanups in Greater Philadelphia.',
    h1: 'IT setup for new, moving and growing offices',
    lead: 'Internet, Wi-Fi, computers, email, backups and security, planned together and ready when your team walks in.',
    card: 'Wi-Fi, computers, email, backups and security for new offices, moves and cleanups.',
    forYou: [
      'You are opening or moving an office',
      'Your setup grew one piece at a time and nobody has the full picture',
      'You are not sure your backups would work if you needed them',
      'You want servers or files moved to the cloud, or a straight answer on whether to bother',
    ],
    get: [
      'A plain list of what you have, what you need and what can wait',
      'Setup of Wi-Fi, computers, printers, email and shared files',
      'Security basics: two-step sign-in, updates, and separate accounts for each person',
      'Backups, plus a test that files can actually be restored',
      'A written record of your equipment, accounts and who to call',
    ],
    steps: [
      { title: 'Walk through', text: 'We look at the space, the equipment and the date you need to be running.' },
      { title: 'Set up and test', text: 'We coordinate with your internet provider and test before people arrive.' },
      { title: 'Hand over', text: 'You get the written record, and a scheduled check-up if you want one.' },
    ],
    price: 'From $1,000',
    priceNote: 'for a small office project. Equipment, internet service and subscriptions are separate.',
    limits: 'We are not a round-the-clock help desk. Cabling or electrical work that needs a licensed contractor goes to one, and we coordinate with them.',
    faq: [
      { q: 'How early should we call before an office move?', a: 'As soon as you have an address. Internet installation is often the slowest part, and it is outside anyone\'s control but the provider\'s.' },
      { q: 'Do you support both Windows and Mac?', a: 'Tell us what you have when you get in touch. Most small offices are a mix, and we will confirm what we can support before you commit.' },
      { q: 'Do you offer ongoing support?', a: 'Yes, as scheduled check-ups and planned work. If you need someone on call day and night, we will help you choose a support company.' },
      { q: 'Can you make us completely secure?', a: 'No one can. We close the common gaps, set up backups and explain what risk is left.' },
    ],
  },
  {
    slug: 'technology-problem-solving',
    name: 'Technology problem solving',
    title: 'Technology Problem Solving for Small Businesses',
    description:
      'Something slow, broken or confusing, and nobody owns it? We find the cause, explain it in plain English and fix it or point you to who can.',
    h1: 'A technology problem nobody can seem to fix',
    lead: 'When the software company blames the network and the network company blames the software, we find the actual cause and explain it in plain English.',
    card: 'Slow, broken or confusing systems, tracked to the cause and explained in plain English.',
    forYou: [
      'The same problem keeps coming back after it was "fixed"',
      'Two vendors are blaming each other',
      'A report is wrong, and nobody knows why',
      'You are about to buy something expensive and want a second opinion first',
    ],
    get: [
      'Someone who owns the problem until the cause is clear',
      'A written explanation of what is wrong and what we checked',
      'Your options, with the cost and risk of each, including doing nothing',
      'The fix, if it is something we should do, or the right question to send your vendor',
    ],
    steps: [
      { title: 'Describe it', text: 'Tell us what happens, when it started and what has been tried.' },
      { title: 'Find the cause', text: 'We reproduce the problem or gather evidence before changing anything.' },
      { title: 'Decide and fix', text: 'You choose from the options, and we check that the fix holds.' },
    ],
    price: 'From $300',
    priceNote: 'for a first look with written findings. If it needs more than that, you get a price before we continue.',
    limits: 'Some problems can only be fixed by the company that makes the product. When that is the case, you get the evidence to hold them to it.',
    faq: [
      { q: 'What kinds of problems do you look at?', a: 'Slow systems, wrong reports, failed connections, Wi-Fi trouble, broken automations, email and website issues, and software choices.' },
      { q: 'What if you cannot find the cause?', a: 'You still get a written record of what we checked and ruled out, so the next person does not start over.' },
      { q: 'Can you work with our current IT company?', a: 'Yes. We can work alongside them or give you an independent second opinion.' },
      { q: 'Can you help remotely?', a: 'Often, yes. Network and equipment problems may need a visit, which we do in Greater Philadelphia.' },
    ],
  },
];
