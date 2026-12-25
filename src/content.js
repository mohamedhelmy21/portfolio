// All the words on the site. The story text is approved wording.
export const CH = [
  { title: 'Home', stop: 300, sheet: 5 },
  {
    title: 'High school',
    ar: 'المدرسة',
    stop: 1120,
    from: 560,
    sheet: 0,
    action: 'Answer a quiz question',
    more: 'school',
    lead: 'I was teaching maths while I was still taking it.',
    text: 'I took AS and A2 maths in the same session, and I was already an AS teaching assistant while sitting in the A2 classes.',
  },
  {
    title: 'University',
    ar: 'الجامعة',
    stop: 1640,
    from: 1370,
    sheet: 6,
    action: 'Read the first years',
    lead: 'Good grades were never going to be the whole plan.',
    text: 'I’d always loved inventing things, and I was sure AI was the future. This was one of the few universities in Egypt with an AI programme, and it came with a UK degree.',
  },
  {
    title: 'Senior year',
    ar: 'آخر سنة',
    stop: 2400,
    from: 2070,
    sheet: 1,
    action: 'Read the whole year',
    lead: 'One week in May: finals, an audit, a thesis and an Azure exam.',
    text: 'It’s one of the hardest weeks I’ve ever faced.',
  },
  {
    title: 'Siemens',
    ar: 'الشغل',
    stop: 3270,
    from: 3130,
    sheet: 4,
    action: 'Open the Teams agent',
    lead: 'They asked for a proof of concept. I delivered a working MVP.',
    text: 'I finished university in June and started at Siemens in July. I built an AI agent for Microsoft Teams by myself.',
  },
  {
    title: 'Graduation',
    ar: 'التخرج',
    stop: 3840,
    from: 3530,
    sheet: 2,
    action: 'Throw the caps',
    lead: 'First in my cohort, 4.5 out of 4.5.',
    text: 'The ceremony was in September, after Siemens.',
  },
  {
    title: 'Service',
    ar: 'الجيش',
    stop: 4450,
    from: 4170,
    sheet: 3,
    action: 'Open Family Park',
    more: 'service',
    lead: 'Nobody assigned me this. I offered.',
    text: 'After my first three months of service, I was transferred to Family Park, and I offered to build its digital platform.',
  },
  {
    title: 'Next level',
    ar: 'اللي جاي',
    stop: 5090,
    from: 4820,
    sheet: 5,
    action: 'Open AI Personal Trainer',
    lead: 'I may not know the answer yet, but I know how to get to it.',
    text: 'I’m an AI engineer who works hard, learns fast and digs until I find the answer. I’m organised, I like taking the first step, and I think about the business as well as the code. I’m open to what comes next.',
  },
];
export const GH = 'https://github.com/mohamedhelmy21/';
export const PROJ = {
  siemens: {
    name: 'Siemens agent',
    short: 'An AI agent for Microsoft Teams, built by myself.',
    line: 'They asked for a proof of concept. I delivered a working MVP.',
    parts: [
      {
        h: 'What I built',
        t: 'I finished university in June and started at Siemens in July. I built an AI agent for Microsoft Teams by myself. You could message it in a chat, ask it to run a task, and get back the result and a report, which it could also email to the right people. In a group chat, it could summarise the recent conversation and answer questions about it.',
      },
      {
        h: 'How it went',
        t: 'It took a lot of documentation, and a lot of trial and error. Azure was the hard part, and what I’d learned at PwC helped.',
      },
      { h: 'Tools', t: 'Python, FastAPI, Azure and the Microsoft 365 Agents Toolkit.' },
    ],
  },
  park: {
    name: 'Family Park',
    short: 'The digital platform for a park of 70+ acres. Four live apps.',
    line: 'After my first three months of service, I was transferred to Family Park, and I offered to build its digital platform. I’m the only engineer on it. All four apps are live.',
    parts: [
      {
        h: 'The website',
        t: 'Prices, attractions and visit planning, in Arabic and English.',
        url: 'https://family-park.pages.dev/en/',
        go: 'Visit the website',
      },
      {
        h: 'A map that walks you there',
        t: 'It covers 62 points of interest and plans your walking route on the phone itself.',
        url: 'https://family-park-map.pages.dev/',
        go: 'Open the map',
      },
      {
        h: 'An AI assistant',
        t: 'It answers in both languages from what the park knows. If one AI provider fails, two more stand behind it, and questions it can’t answer go to WhatsApp.',
        url: 'https://family-park-ai-assistant.familyparkdigitalservices.workers.dev/',
        go: 'Ask the assistant',
      },
      {
        h: 'A guest services app',
        t: 'Complaints and suggestions, with a dashboard for staff.',
        url: 'https://family-park-complaints.pages.dev/',
        go: 'Open guest services',
      },
    ],
  },
  trainer: {
    name: 'AI Personal Trainer',
    short: 'My graduation project: weekly workout and meal plans.',
    line: 'I love the gym and nutrition. The personal trainers I’d tried didn’t satisfy me, and the apps were too generic. I’d had the idea since second year, so I built it as my graduation project, on my own. The paper is under peer review.',
    parts: [
      {
        h: 'How it works',
        t: 'Rules build weekly workout and meal plans from 617 exercises and about 100 foods. GPT-4o then checks the plan, explains it and lets you edit it in a chat.',
      },
      {
        h: 'What the AI layer added',
        t: 'Days within 15% of the nutrition targets went from 5 out of 7 to 7 out of 7. Days whose meals made cultural sense went from 4 to 7.',
      },
      {
        h: 'How it was tested',
        t: 'A fitness and nutrition expert validated the plans, and they beat Egypt’s iTrainer app on nutrition targets and realistic meals.',
      },
      { h: 'Tools', t: 'Python, LangChain, FAISS and FastAPI.', url: GH + 'ai-personal-trainer', go: 'See the code' },
    ],
  },
  school: {
    name: 'High school',
    line: 'I was teaching maths while I was still taking it.',
    parts: [
      {
        h: 'Teaching assistant',
        t: 'I took AS and A2 maths in the same session, and I was already an AS teaching assistant while sitting in the A2 classes. I ran some tutorials on my own, marked quizzes and mocks, and answered questions after class. Explaining it to other people is how I really learned it. When I finished A Level, I became a TA for that too.',
      },
      { h: 'Computer science', t: 'The IGCSE computer science course is where I found out this was my thing.' },
      {
        h: 'العباقرة',
        t: 'I was on the core team for two seasons. The first was filmed in late 2020 and took us to the round of 16. The second was at the start of 2021, and we reached the quarter finals. There was one quick maths question where I hit the buzzer and blurted out the answer. The host played with my nerves and told me I’d rushed. Then he said I got it right.',
      },
    ],
  },
  uni: {
    name: 'First years at university',
    line: 'Good grades were never going to be the whole plan.',
    parts: [
      {
        h: 'Paradigm Shift Academy',
        t: 'As a teenager I took a self-development course at Paradigm Shift Academy. It taught me to understand myself, and that soft skills and initiative matter. So I arrived knowing I had to do more than study. I’m still with the academy as Tech Advisor, looking after things like ticketing and online forms, and I volunteer at its charity events.',
      },
      {
        h: 'Enactus',
        t: 'I didn’t know what Enactus was. I applied anyway. In my first semester an email came round looking for a founding board. I thought: why not, what would I lose?',
      },
      {
        h: 'Project Management Manager, first two years',
        t: 'We were the founding board, so the work was recruiting, organising the team and learning how Enactus Egypt runs.',
      },
      {
        h: 'Vice President, third year',
        t: 'The responsibility felt like it quadrupled, and I loved it. Our project, Spudly, dried potato peels into flour, and turned potato waste and invasive water hyacinth into fertiliser and animal feed. It took us to the national finals, and I was on the presenting team. Hearing that we’d passed the audit and made the finals was the “we did this” moment.',
      },
    ],
  },
  senior: {
    name: 'Senior year',
    line: 'In mid-May I had finals, the Enactus audit coming up, assignments due and my graduation project and thesis to work on. PwC also had a deadline for the Azure certification, so I studied for that exam and took it the same week. It’s one of the hardest weeks I’ve ever faced.',
    parts: [
      {
        h: 'President of Enactus',
        t: 'I led 120+ members. Farmers had grown so many tomatoes that crops were spoiling or selling at a big loss. We worked on sun dryers to turn the surplus into something that lasts longer and sells for more. The community loved the idea, but funding problems meant we ran out of time to finish it.',
      },
      {
        h: 'PwC',
        t: 'For six months, a senior cloud engineer mentored us with weekly lectures and tutorials. We learned Azure through how it’s used in real production projects.',
      },
      {
        h: 'AI Personal Trainer',
        t: 'I love the gym and nutrition. The personal trainers I’d tried didn’t satisfy me, and the apps were too generic. I’d had the idea since second year, so I built it as my graduation project, on my own. The paper is under peer review.',
      },
    ],
  },
  azure: {
    name: 'Azure certification',
    line: 'Microsoft Certified: Azure Administrator Associate (AZ-104)',
    parts: [
      { h: 'Earned', t: 'May 2025, during my PwC internship and in the same week as my finals.' },
      {
        h: 'Credential ID',
        t: 'B1760E7CBC754EE3',
        url: 'https://learn.microsoft.com/api/credentials/share/en-us/MohamedHossam-7443/B1760E7CBC754EE3?sharingId=2A5E6AAB55BC0A68',
        go: 'Verify on Microsoft Learn',
      },
    ],
  },
  service: {
    name: 'Military service',
    line: 'Nobody assigned me this. I offered.',
    parts: [
      {
        h: 'Family Park',
        t: 'After my first three months of service, I was transferred to Family Park, and I offered to build its digital platform. I’m the only engineer on it: the website, a map that walks you there, an AI assistant and a guest services app. All four are live.',
      },
      {
        h: 'What it changed',
        t: 'Service made me more patient and better at reading people. It taught me to keep working however tired I am, and I can now talk to anyone from any background.',
      },
    ],
  },
};
// University projects under The work
export const UNI = [
  { h: 'Multi-agent Q-learning', t: 'Do four agents learn faster if they share what they know?', url: GH + 'multi-agent-q-learning' },
  { h: 'Asthma classification', t: 'Why 95% accuracy can be misleading.', url: GH + 'asthma-disease-classification' },
  {
    h: 'Conference management system',
    t: 'The one that took the most effort: complete software, not only a model.',
    url: GH + 'Conference-Management-System-',
  },
];
export const EMAIL = 'mohamedhossam211003@gmail.com';
export const NOTES = {
  sending: 'Sending…',
  yes: 'Sent. It’s in my inbox, and I’ll reply to the email you gave me.',
  no: 'That didn’t send. Your message is still here, so you can try again or email me at ' + EMAIL + '.',
  app: 'This opens your email app with the message filled in. If nothing opens, write to me at ' + EMAIL + '.',
};
// "Ask me": written answers, all taken from the approved story
export const QA = [
  {
    q: 'What did you build at Siemens?',
    a: 'An AI agent for Microsoft Teams, by myself. You could message it in a chat, ask it to run a task, and get back the result and a report.',
  },
  {
    q: 'What are you doing now?',
    a: 'My military service. I’m the only engineer on Family Park’s digital platform: the website, a map, an AI assistant and a guest services app.',
  },
  { q: 'What was your graduation project?', a: PROJ.trainer.line },
  { q: 'What kind of engineer are you?', a: CH[7].text },
];
