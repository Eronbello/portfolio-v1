// Site content. Every figure here comes from a measurement in the project it names; see each `note`.

export const navbarData = {
  homeTitle: 'Eron Bello',
}

export const profile = {
  name: 'Eron Bello',
  headline: 'I build AI products end to end, and I measure what every step costs.',
  intro:
    'Senior full-stack engineer, eight years on teams in the UK, Germany, the US and Brazil. I have hired and led teams at Wiley and TUI. By day I build the backend of a New York telehealth startup. After hours I ship my own AI products, from the database to the GPU.',
  manifesto:
    'Most AI demos stop at the demo. I take them all the way: the queue, the retries, the payments and the bill. Every product below was designed and built by me, and every number on this page was measured, not estimated.',
  now: 'Senior Software Engineer at bmiMD, New York (remote). Based in Curitiba, Brazil.',
  email: 'eron.bello@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eronbello/',
  github: 'https://github.com/Eronbello',
}

export interface Station { name: string; tool: string }
export interface Pipeline {
  id: string
  tab: string
  input: string
  kind: 'photo' | 'wave' | 'chat' | 'issue'
  stations: Station[]
  figure: string
  result: string
  note: string
}

export const pipelines: Pipeline[] = [
  {
    id: 'kamly',
    tab: 'Photo to video ad',
    input: 'Product link',
    kind: 'photo',
    stations: [
      { name: 'Script', tool: 'LLM writes 5 shots' },
      { name: 'Voice', tool: 'ElevenLabs, timed per letter' },
      { name: 'Shots', tool: 'Image to video on GPU' },
      { name: 'Render', tool: 'Remotion + ffmpeg' },
    ],
    figure: 'US$ 0.155',
    result: 'A 13-second vertical ad in 59 seconds',
    note: 'Kamly, measured on a real product, Nov 2026',
  },
  {
    id: 'clipa',
    tab: 'Podcast to clips',
    input: '30-min episode',
    kind: 'wave',
    stations: [
      { name: 'Transcribe', tool: 'Speakers separated' },
      { name: 'Pick moments', tool: 'LLM plans the cuts' },
      { name: 'Frame', tool: 'YOLO + Light-ASD follow the speaker' },
      { name: 'Encode', tool: 'NVENC on a serverless RTX 5090' },
    ],
    figure: '52.8 s',
    result: 'Average GPU encode per vertical clip',
    note: 'Clipa, average of 84 renders',
  },
  {
    id: 'socio',
    tab: 'Question to answer',
    input: '"Do you open Sunday?"',
    kind: 'chat',
    stations: [
      { name: 'Rules', tool: 'Opening hours, prices, address' },
      { name: 'Cache', tool: 'Answers already given' },
      { name: 'Retrieve', tool: 'Full-text + embeddings, fused' },
      { name: 'Ground', tool: 'Model returns intent and facts only' },
    ],
    figure: '94.8%',
    result: 'Answers right, at US$ 0.047 per 1,000 messages',
    note: 'Meu Sócio support bot, synthetic set of 192 messages',
  },
  {
    id: 'agents',
    tab: 'Issue to deploy',
    input: 'GitHub issue',
    kind: 'issue',
    stations: [
      { name: 'Triage', tool: 'Agent checks the spec' },
      { name: 'Build', tool: 'Executor agent writes the change' },
      { name: 'Verify', tool: '1,000+ tests, 27 browser specs' },
      { name: 'Review', tool: 'Reviewer agent approves or sends back' },
      { name: 'Ship', tool: 'Merge and deploy' },
    ],
    figure: '3× cheaper',
    result: 'Opus orchestrating Haiku, against Opus alone',
    note: 'Agent queue, same hidden tests passed, small experiment',
  },
]

export interface Work {
  slug: string
  name: string
  line: string
  built: string[]
  figure: string
  figureLabel: string
  status: string
  stack: string
  kind: Pipeline['kind']
  url?: string
}

export const work: Work[] = [
  {
    slug: 'meu-socio',
    kind: 'chat',
    name: 'Meu Sócio',
    line: 'An AI partner for small businesses that runs the day over WhatsApp, the web and a mobile app.',
    built: [
      'Rust backend of 30 crates and three services: API, worker and a WhatsApp gateway, with about 1,000 tests.',
      'A support bot whose model only returns intent and facts. The reply is assembled in code, so it never invents a price.',
      'Vue owner panel, Expo app, Pix payments, team commissions, loyalty and quotes for 20 kinds of business.',
    ],
    figure: '94.8%',
    figureLabel: 'answers right on a synthetic test set, up from 41.7%, at a quarter of the cost',
    status: 'In production, private pilot',
    stack: 'Rust, Axum, Postgres, Vue, Expo, OpenAI',
  },
  {
    slug: 'kamly',
    kind: 'photo',
    name: 'Kamly',
    line: 'Paste a product link and get a vertical video ad with script, voice and avatar.',
    built: [
      'A pipeline that writes the script, voices it with per-letter timing and generates each shot on GPU.',
      'Remotion composition with captions that land on the syllable.',
      'Cost logged per step, so every engine choice is a measured trade-off.',
    ],
    figure: 'US$ 0.155',
    figureLabel: 'GPU cost of a five-shot ad, 59 seconds end to end',
    status: 'Live at kamly.app',
    stack: 'Rust, Remotion, ElevenLabs, Runpod',
    url: 'https://kamly.app',
  },
  {
    slug: 'clipa',
    kind: 'wave',
    name: 'Clipa',
    line: 'Long videos and podcasts become vertical clips that keep whoever is talking in frame.',
    built: [
      'Durable job pipeline with idempotent billing that resumes without resubmitting.',
      'Speaker tracking with YOLO and Light-ASD, encoded with NVENC on serverless GPUs.',
      'Cost audit across 607 events, 27 videos and 92 renders.',
    ],
    figure: '52.8 s',
    figureLabel: 'average GPU encode per clip, over 84 renders',
    status: 'Deployed, not yet open to the public',
    stack: 'NestJS, MongoDB, BullMQ, Vue, Remotion, Runpod',
  },
  {
    slug: 'agent-queue',
    kind: 'issue',
    name: 'Agent queue',
    line: 'Coding agents take a GitHub issue all the way to a deployed change, behind tests and a reviewer.',
    built: [
      'Orchestrator that runs triage, executor, reviewer and delivery agents, up to eight at once.',
      'Every change passes the repo\'s own checks and browser specs before a reviewer agent sees it.',
      'Usage cap, kill switch and hourly batched releases.',
    ],
    figure: '3×',
    figureLabel: 'cheaper with Opus orchestrating Haiku than Opus alone, same hidden tests',
    status: 'Running on my own products',
    stack: 'Python, GitHub, Claude Code',
  },
]

export interface Bar { label: string; value: number; text: string; mine?: boolean }
export interface Experiment { name: string; text: string; chart?: { title: string; bars: Bar[] } }

export const lab: Experiment[] = [
  {
    name: 'Whisper against AssemblyAI on serverless GPU',
    text: '31 minutes of Portuguese audio transcribed in 50 s, with 95–97% of the text matching between the two.',
    chart: {
      title: 'Cost per hour of audio',
      bars: [
        { label: 'Whisper turbo on serverless GPU', value: 0.035, text: 'US$ 0.035', mine: true },
        { label: 'AssemblyAI', value: 0.23, text: 'US$ 0.23' },
      ],
    },
  },
  {
    name: 'Five retrievers for WhatsApp support',
    text: 'Postgres full-text, trigram, OpenAI embeddings, a local e5 model on ONNX and a hybrid with reciprocal rank fusion. The hybrid found the right fact in the top six 99.3% of the time.',
    chart: {
      title: 'Answers right, synthetic set of 192 messages',
      bars: [
        { label: 'Starting point', value: 41.7, text: '41.7%' },
        { label: 'Rules, cache and hybrid retrieval', value: 94.8, text: '94.8%', mine: true },
      ],
    },
  },
  {
    name: 'Muque',
    text: 'A gym app that reads the machine from a photo, builds the workout and animates every exercise. Rust and Expo, with AI cost logged per call.',
  },
  {
    name: 'Short films in Blender',
    text: 'Scenes written in Python and rendered in Cycles, narrated by a TTS model and cut on Whisper word timestamps.',
  },
]

export interface Job {
  years: string
  company: string
  role: string
  place: string
  text: string
}

export const experience: Job[] = [
  {
    years: '2026',
    company: 'bmiMD',
    role: 'Senior Software Engineer',
    place: 'New York, remote',
    text: 'Backend of the platform that replaced a telehealth WooCommerce store: card authorization and capture, refunds, invoices, dispute evidence, the migration of live subscribers and clinical-provider integrations. Team of eight senior engineers.',
  },
  {
    years: '2025',
    company: 'Wellhub',
    role: 'Senior Software Engineer',
    place: 'São Paulo, remote',
    text: 'Moved the Link API into a NestJS service on AWS and built the automations Professional Services runs for enterprise clients, with integrations for companies such as FedEx, Blizzard and Morgan Stanley.',
  },
  {
    years: '2023',
    company: 'Wiley',
    role: 'Senior Full-stack Developer',
    place: 'Remote',
    text: 'First engineer on a new team. I hired all seven people, the tech lead included, owned the whole front end and named the team Sunny, after the ship in One Piece. Split legacy Spring Boot services and launched a React platform with 30% fewer production incidents.',
  },
  {
    years: '2021',
    company: 'TUI Group',
    role: 'Senior UI Engineer',
    place: 'Hannover and London',
    text: 'Micro front-ends across five products, with page loads cut from 4 s to under 1 s on Nuxt. Hired and managed engineers, built the front-end quality gate and spent three months working from London.',
  },
  {
    years: '2020',
    company: 'HeroSpark',
    role: 'Front-end Developer',
    place: 'Curitiba',
    text: 'Rebuilt the flagship product\'s architecture and moved CI to GitHub Actions, cutting release time by 60%.',
  },
  {
    years: '2020',
    company: 'Orange Trade',
    role: 'Full-stack Developer',
    place: 'São Paulo',
    text: 'Built a smart payment terminal from scratch: Node, Vue and Go, on Postgres and Kubernetes in AWS.',
  },
  {
    years: '2019',
    company: 'B2Beauty Group',
    role: 'Full-stack Developer',
    place: 'Curitiba',
    text: 'Led the move from Azure to AWS and cut cloud costs by 30%.',
  },
  {
    years: '2018',
    company: 'Vidya',
    role: 'Front-end intern',
    place: 'Curitiba',
    text: 'Interfaces for software that predicts corrosion on oil platforms and ships.',
  },
]

// Measured figures for the scroll-driven strip on the home page.
export const proof = ['US$ 0.155 per 13-second ad', '52.8 s per vertical clip', '94.8% answers right', '3× cheaper agent runs', '1st place, NASA Space Apps']

// Where the teams I worked with sat, seen from home in Curitiba. Coordinates are [longitude, latitude].
export const places: { city: string; at: [number, number]; home?: boolean }[] = [
  { city: 'Curitiba', at: [-49.27, -25.43], home: true },
  { city: 'São Paulo', at: [-46.63, -23.55] },
  { city: 'New York', at: [-74.01, 40.71] },
  { city: 'London', at: [-0.13, 51.51] },
  { city: 'Hannover', at: [9.73, 52.37] },
]

export const award = {
  place: '1st',
  badge: '1st place, NASA Space Apps 2019',
  title: 'First place at the NASA Space Apps Challenge',
  text: 'NASA\'s hackathon runs over one weekend in cities around the world. In 2019 I took first place in the data analysis category.',
}

export const extras = [
  'Systems analysis and development, Universidade Positivo. Two years of physics at UFPR.',
  'English at full professional level.',
]

export const seoData = {
  description:
    'Eron Bello, senior full-stack engineer who builds AI products end to end: LLM apps, agents, GPU video pipelines, Rust and TypeScript.',
  ogTitle: 'Eron Bello: AI products, end to end',
  twitterDescription:
    'Senior full-stack engineer building AI products: WhatsApp assistants, video generation, clipping pipelines and coding agents.',
  image: 'https://eron.vercel.app/eron.jpeg',
  mySite: 'https://eron.vercel.app',
  twitterHandle: '@eronbello',
  mailAddress: 'eron.bello@gmail.com',
}

export const blogsPage = {
  title: 'Writing',
  description: 'Notes on Vue, Nuxt, Rust and building AI products.',
}

export const categoryPage = {
  title: 'Categories',
  description: 'Posts by topic.',
}

export const siteMetaData = [
  { name: 'description', content: seoData.description },
  { property: 'og:site_name', content: seoData.mySite },
  { property: 'og:type', content: 'website' },
  { property: 'og:url', content: seoData.mySite },
  { property: 'og:title', content: seoData.ogTitle },
  { property: 'og:description', content: seoData.description },
  { property: 'og:image', content: seoData.image },
  { name: 'twitter:site', content: seoData.twitterHandle },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:url', content: seoData.mySite },
  { name: 'twitter:title', content: seoData.ogTitle },
  { name: 'twitter:description', content: seoData.twitterDescription },
  { name: 'twitter:image', content: seoData.image },
]
