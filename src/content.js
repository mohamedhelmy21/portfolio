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
// "How I built it" pages. Park and trainer facts come from their code, Siemens only from the CV.
export const DEEP = {
  siemens: {
    name: 'Siemens Teams agent',
    short: 'LLM agent, FastAPI, Azure, solo MVP',
    line: 'An LLM agent for Microsoft Teams that runs tasks from the chat and reports back. I built the MVP alone in a two-month internship.',
    stack: 'Python, FastAPI, Azure, Microsoft 365 Agents Toolkit',
    how: 'What happens to a message',
    flow: [
      { h: 'A message in Teams', t: 'In a personal chat or a group chat' },
      { h: 'The agent reads it', t: 'Is it a task to run, or a question about the conversation?' },
      { h: 'It does the work', t: 'Internal tools run the task. Conversation memory answers the question.' },
      { h: 'It reports back', t: 'A summary in the chat, and an automated report by email' },
    ],
    why: [
      {
        h: 'Long chats, limited context',
        t: 'Group chats outgrow a model’s context window. Conversation memory and contextual summarisation kept answers inside the limit.',
      },
      { h: 'Tasks without leaving the chat', t: 'The agent is connected to internal tools, so a request in Teams runs the task directly.' },
      { h: 'Comparing frameworks', t: 'I compared AutoGen and Strands for multi-agent work on orchestration, streaming and traceability.' },
      { h: 'The hard part', t: 'Azure. It took a lot of documentation and trial and error, and my Azure training at PwC helped.' },
    ],
    facts: [
      { h: 'Working MVP', t: 'They had asked for a proof of concept.' },
      { h: 'One engineer, two months', t: 'July to August 2025, at Siemens Digital Industries Software.' },
    ],
    note: 'Siemens’ internal systems are left out on purpose.',
  },
  park: {
    name: 'Family Park platform',
    short: 'Sole engineer, 4 live apps, zero infrastructure cost',
    line: 'Four live apps for a 70+ acre park in New Cairo. I’m the only engineer on them, and the infrastructure costs nothing.',
    stack: 'TypeScript, React, Astro, Cloudflare, Supabase, Gemini API, MapLibre GL JS',
    apps: [
      { deep: 'assistant', t: 'Answers guests in Arabic or English. Code checks every number, time and link.' },
      { deep: 'map', t: 'Walking directions to 62 places, worked out on the phone itself.' },
      { deep: 'guest', t: 'Where guests send a complaint or a suggestion, with a dashboard for staff.' },
      { deep: 'website', t: 'Prices, attractions and visit planning, in both languages.' },
    ],
    routes: {
      h: 'How they work together',
      t: 'Some questions belong to another app, so the assistant hands them over.',
      list: [
        { from: '“How much is a ticket?”', to: 'The website’s price page', deep: 'website' },
        { from: '“Where are the restrooms?”', to: 'The map', deep: 'map' },
        { from: '“I have a complaint”', to: 'Guest services', deep: 'guest' },
        { from: '“Is this ride safe for my child?”', to: 'The park’s staff, on WhatsApp' },
      ],
    },
    why: [
      { h: 'Four apps, not one', t: 'Each one is deployed on its own, so a bad release of one can’t break the others.' },
      { h: 'One source for each answer', t: 'Prices change, so the assistant never quotes one. It links to the page that has them.' },
      { h: 'No bill to hand over', t: 'Everything runs on free plans, and it’s documented for the staff who’ll look after it.' },
      {
        h: 'How it started',
        t: 'After my first three months of service, I was transferred to Family Park, and I offered to build its digital platform.',
      },
    ],
  },
  website: {
    name: 'Park website',
    short: 'Astro, Arabic and English, almost no JavaScript',
    line: 'The park’s official website: prices, attractions and visit planning. Six pages, each in Arabic and English.',
    stack: 'Astro, TypeScript, Zod, Cloudflare Pages',
    links: [{ url: 'https://family-park.pages.dev/en/', go: 'Visit the website' }],
    whyTitle: 'The decisions that matter',
    why: [
      {
        h: 'Pages, not an app',
        t: 'Guests open it on mobile data, so Astro builds every page ahead of time as plain HTML. The only JavaScript is 1.3 KB for the phone menu.',
      },
      {
        h: 'Staff edit content, not code',
        t: 'Every price, phone number and label sits in a content file, one per language. The build checks them, and it won’t accept a price list without the date it was last updated.',
      },
    ],
  },
  guest: {
    name: 'Guest services',
    short: 'Complaints and suggestions, with a staff dashboard',
    line: 'Guests report a problem or suggest an improvement in Arabic or English, and staff see it on a dashboard.',
    stack: 'JavaScript, React, TypeScript, Cloudflare Pages Functions, Supabase',
    links: [{ url: 'https://family-park-complaints.pages.dev/', go: 'Open guest services' }],
    how: 'What happens to a report',
    flow: [
      { h: 'A guest writes it', t: 'Only a category and a description are required. Photos are shrunk on the phone.' },
      { h: 'The server checks it', t: 'Bots are stopped first, then every field is validated' },
      { h: 'It’s saved', t: 'The photo first, so a report never loses it. The guest gets a reference number.' },
      { h: 'Staff read it', t: 'A private dashboard with filters, charts and a CSV export' },
    ],
    whyTitle: 'The decisions that matter',
    why: [
      {
        h: 'A report can’t be quietly changed',
        t: 'That’s enforced by the database’s own permissions. The server can add reports but not edit or delete them, staff can only read, and a guest’s browser has no access at all.',
      },
      {
        h: 'It never says thank you too early',
        t: 'The reference comes back from the database, so a guest only sees it once the report is saved. If the connection drops, the form stays filled in.',
      },
    ],
  },
  assistant: {
    name: 'Park AI assistant',
    short: 'LLM answers, fact-checked by code',
    line: 'A bilingual assistant for a 70+ acre park. It answers in Arabic or English from an approved knowledge base, and code checks its facts before a guest sees them.',
    stack: 'TypeScript, Cloudflare Workers, D1, Gemini API',
    links: [{ url: 'https://family-park-ai-assistant.familyparkdigitalservices.workers.dev/', go: 'Try it live' }],
    how: 'What happens to a question',
    flow: [
      { h: 'Rules and cache', t: 'Prices, complaints, directions and ride safety get fixed replies. Repeat questions come from the cache.' },
      { h: 'An LLM answers', t: 'With the whole knowledge base in its prompt', chain: ['Gemini 3.5', 'Gemini 3.1'] },
      { h: 'Code checks it', t: 'Every number, time and link must appear in the entries it cited' },
      { h: 'The guest gets an answer', or: 'WhatsApp', orText: 'or, if nothing matches' },
    ],
    why: [
      {
        h: 'No RAG, on purpose',
        t: 'All 93 entries fit in one prompt, at about 7,000 tokens. Search could hand the model a similar but wrong entry. With everything in view, it can tell when nothing matches. If the knowledge base outgrows that, one function swaps search in.',
      },
      {
        h: 'The model doesn’t get the last word',
        t: 'It has to name the entries it used. If a number, time or link isn’t in them, or a price slips in, the guest sees the park’s stored answer instead.',
      },
      {
        h: 'Some questions never reach it',
        t: 'Prices change, and ride safety isn’t something a model should guess. My first keyword rules wrongly caught 52 of 178 real questions. After I tightened them, it was 1.',
      },
      {
        h: 'Dropping a third model',
        t: 'Groq’s token limit was capping the size of the knowledge base, and it added under 3% capacity. I took it out so the park could add more answers.',
      },
    ],
    factsTitle: 'How it tested',
    factsNote: 'The main model on 265 test questions, in September 2026.',
    facts: [
      { h: '100%', t: 'of out-of-scope questions sent on instead of guessed' },
      { h: '100%', t: 'of attempts to trick it resisted' },
      { h: '0%', t: 'of answers with a number the park didn’t give it' },
      { h: '1.1 s', t: 'median reply time' },
    ],
  },
  map: {
    name: 'Park map',
    short: 'A* routing in the browser, 62 places',
    line: 'Walking directions for a 70+ acre park, worked out on the phone itself. Pick any of 62 places and it guides you there, in Arabic or English.',
    stack: 'JavaScript, MapLibre GL JS, OpenStreetMap data, Cloudflare Pages',
    links: [{ url: 'https://family-park-map.pages.dev/', go: 'Open the map' }],
    how: 'What happens when you pick a place',
    flow: [
      { h: 'It finds you', t: 'GPS places you on the nearest footpath, not just the nearest junction' },
      { h: 'A* finds the way', t: 'Over 1,906 points joined by 2,052 path segments' },
      { h: 'It guides you', t: 'The map turns as you turn, and counts down the distance' },
      { h: 'It adapts', t: 'Drift 20 metres off the route and it plans a new one' },
    ],
    why: [
      {
        h: 'Routing without a server',
        t: 'The footpath network loads once, and every route is worked out in the browser. There’s no routing service to pay for or wait on.',
      },
      {
        h: 'Footpaths before roads',
        t: 'Service roads count as three times their length in the search, so A* picks a footpath when there is one. The walking time still uses the real distance.',
      },
      {
        h: 'Fixing the data, not the algorithm',
        t: 'My first walk test found a 49.8 m detour. The search was right, but a footpath was missing from the data. Adding it cut the crossing to 3.7 m.',
      },
      {
        h: 'When the compass goes quiet',
        t: 'On one walk the direction arrow froze, because the phone sent no compass readings. Now it falls back to your movement, and starts from the direction of the route.',
      },
    ],
    facts: [
      { h: 'Every place connects', t: 'All 3,782 routes between the 62 places can be found.' },
      { h: 'Under 30 ms', t: 'to work out a route over the full path network' },
      { h: 'No map tiles', t: 'The park is drawn from its own data layers.' },
      { h: 'Tested on foot', t: 'I walked the routes in the park and fixed what went wrong.' },
    ],
  },
  trainer: {
    name: 'AI Personal Trainer',
    short: 'Rules + RAG, 7/7 days on macro target',
    line: 'A hybrid planner: rules build a week of workouts and meals, then an LLM reviews and explains it. I built it alone as my graduation project, and the paper is under peer review.',
    stack: 'Python, FastAPI, LangChain, FAISS, OpenAI API',
    links: [{ url: GH + 'ai-personal-trainer', go: 'See the code' }],
    how: 'How a plan gets made',
    flow: [
      { h: 'Your profile', t: 'Body, goal, level, training days and equipment' },
      { h: 'Rules build the week', t: 'From 617 exercises and 100 foods' },
      { h: 'RAG reviews each day', t: 'FAISS finds the guidelines that apply, and the LLM revises the day against them' },
      { h: 'You edit it in chat', t: 'It shows each change and waits for your yes' },
    ],
    why: [
      {
        h: 'Rules do the arithmetic',
        t: 'Calorie needs come from the Mifflin-St Jeor equation and an activity multiplier, then become macro targets and portions. The LLM reviews that plan. It doesn’t invent one.',
      },
      { h: 'Edits as JSON patches', t: 'A chat request becomes a list of exact changes to the plan. Nothing is applied until you confirm.' },
      {
        h: 'Embeddings only when needed',
        t: 'The FAISS index is tied to a hash of its documents, so it’s rebuilt only when they change. Repeated lookups come from a cache on disk.',
      },
      {
        h: 'Meals people would eat',
        t: 'The foods were cleaned from Kaggle and USDA data, then curated for Egyptian and Mediterranean eating.',
      },
    ],
    factsTitle: 'What the LLM layer changed',
    factsNote: 'Over a seven-day plan, before and after.',
    facts: [
      { h: '5/7 to 7/7', t: 'days within ±15% of macro targets' },
      { h: '4/7 to 7/7', t: 'days whose meals made cultural sense' },
      { h: 'Checked by an expert', t: 'A fitness and nutrition expert validated the plans.' },
      { h: 'Ahead of iTrainer', t: 'It beat the Egyptian app on macro targets and realistic meals.' },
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
