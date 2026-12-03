// =====================================================================
// CASE STUDIES — the deeper story behind a piece of work.
// Fields: slug, title, client, role, duration, teamSize, tools,
// stages {raw, insight, impact}, approach (steps), metrics, lessons.
// =====================================================================

export const caseStudies = [
  {
    slug: 'nettoon-platform-delivery',
    title: 'Coordinating 20+ People to Build a Global Animation Platform',
    client: 'Nettoon',
    role: 'Program Manager / COO',
    duration: '1 year 3 months',
    teamSize: '20+ members',
    tools: ['Jira', 'Microsoft Teams', 'Microsoft Project', 'Scrum'],
    stages: {
      raw: 'A new animation and entertainment platform needed to bring creators and audiences together, with more than twenty contributors across development, testing, deployment and creator onboarding.',
      insight:
        'Run the programme in Scrum sprints, track milestones and dependencies against a schedule, and keep backend, testing and deployment work moving in step instead of one after another.',
      impact:
        'Backend development is nearing completion, and cloud deployment, internal testing and creator onboarding are moving forward together.',
    },
    approach: [
      { title: 'Sprint rhythm', text: 'Planned, ran and reviewed sprints in Jira so the whole team worked to the same cadence.' },
      { title: 'Schedule and dependencies', text: 'Used Microsoft Project to track deliverables, milestones and the dependencies between teams.' },
      { title: 'Delivery and deployment', text: 'Coordinated backend development, testing and deployment activities so they progressed together.' },
      { title: 'Creators and risks', text: 'Supported creator onboarding and platform growth, and identified project risks early and coordinated their resolution.' },
      { title: 'Communication', text: 'Kept the different teams talking through Microsoft Teams and regular reviews.' },
    ],
    metrics: [
      { label: 'Team members', value: '20+' },
      { label: 'Duration', value: '1 yr 3 mo' },
      { label: 'Status', value: 'In progress' },
    ],
    lessons: [
      'A steady sprint rhythm matters more than a perfect plan when many teams depend on each other.',
      'Tracking dependencies early prevents most of the surprises later.',
    ],
  },
  {
    slug: 'afrikespace-project-initiation',
    title: 'Turning a Big Open-Source Idea Into a Plan the Team Can Build From',
    client: 'Afrikespace',
    role: 'Project Manager',
    duration: 'Planning stage',
    teamSize: 'Open-source team',
    tools: ['Project charter', 'Work Breakdown Structure', 'Risk register'],
    stages: {
      raw: 'An ambitious African-built platform idea spanning video streaming, live streaming, communities, chat, a marketplace and short-form videos, and it needed structure before anything could be built.',
      insight:
        'Start with proper project initiation: a charter, a Work Breakdown Structure, a management plan, and a risk plan with a register, then plan quality alongside them.',
      impact:
        'About half of the project documentation is complete, giving the team a clear base for scope, risk and quality.',
    },
    approach: [
      { title: 'Charter', text: 'Developed the project charter to define purpose, scope and goals.' },
      { title: 'Breaking down the work', text: 'Created the Work Breakdown Structure to turn the platform idea into manageable pieces.' },
      { title: 'Management plan', text: 'Developed the project management plan and coordinated requirements and deliverables.' },
      { title: 'Risk and quality', text: 'Prepared the risk management plan and risk register, and supported quality assurance planning.' },
      { title: 'Documentation', text: 'Organised team discussions and kept the project documentation together.' },
    ],
    metrics: [
      { label: 'Documentation complete', value: '~80%' },
      { label: 'Platform feature areas', value: '7' },
      { label: 'Role', value: 'Project Manager' },
    ],
    lessons: [
      'In an open-source project, good documentation is what lets new contributors join without a long handover.',
    ],
  },
  {
    slug: 'magna-coders-roadmap',
    title: 'Building a Phased Roadmap for a Developer Community',
    client: 'Magna Coders',
    role: 'Project planning and coordination',
    duration: 'Ongoing',
    teamSize: 'Open-source community',
    tools: ['GitHub', 'Supabase', 'Vercel', 'GitHub Actions'],
    stages: {
      raw: 'Developers wanted a place to showcase their skills, find collaborators and build together, but an open-source community needs a roadmap that people can follow.',
      insight:
        'Define four phases (Foundation, MVP, Expansion and Ecosystem Growth), prioritise the features, and organise the GitHub repository so contributors can get started.',
      impact:
        'A phased roadmap with planned features (developer profiles, skill directories and collaboration hubs) and work under way to organise the repository and onboard contributors.',
    },
    approach: [
      { title: 'Roadmap', text: 'Developed the project roadmap and defined the four phases.' },
      { title: 'Requirements and priorities', text: 'Coordinated project requirements and decided which features come first.' },
      { title: 'Contributors', text: 'Supported GitHub repository organisation and contributor onboarding.' },
      { title: 'Feature planning', text: 'Planned developer profiles, skill directories and collaboration hubs.' },
    ],
    metrics: [
      { label: 'Roadmap phases', value: '4' },
      { label: 'Planned features', value: '3' },
      { label: 'Type', value: 'Open source' },
    ],
    lessons: ['A clear phased roadmap makes it easier for volunteers to see where they can help.'],
  },
  {
    slug: 'oyu-creatives-programme',
    title: 'Building the Programme Behind a New Kenyan Creative House',
    client: 'Oyu Creatives',
    role: 'Project Manager',
    duration: '2026 – present',
    teamSize: 'Actors, dancers and organisation members',
    tools: ['Programme charter', 'Meeting cadence', 'Target tracking'],
    stages: {
      raw: 'A new creative house with a strong vision and a small, mostly student team, but no written plan for how to grow from one stage drama into a steady production pipeline.',
      insight:
        'Write one long-horizon charter for the whole build and plan each phase in detail only when it arrives. Back it with simple, measurable targets and a regular meeting rhythm.',
      impact:
        'The first live production was delivered, and the team now works to shared targets: 10+ productions a month, 80% core attendance and 70% talent retention.',
    },
    approach: [
      { title: 'Vision and charter', text: 'Captured the long-term vision and wrote a charter that covers the whole programme in a positive, professional tone.' },
      { title: 'Structure and targets', text: 'Defined roles, and set targets for production volume, attendance and talent retention.' },
      { title: 'Rhythm', text: 'Set up bi-weekly meetings so decisions and progress are reviewed regularly.' },
      { title: 'First production', text: 'Wrote the script and helped deliver the first live faith-based stage drama, and work directly with the dancers.' },
    ],
    metrics: [
      { label: 'Productions per month (target)', value: '10+' },
      { label: 'Core attendance (target)', value: '80%' },
      { label: 'Talent retention (target)', value: '70%' },
    ],
    lessons: [
      'A charter for the long horizon keeps early decisions flexible.',
      'Targets that everyone can see make a volunteer-heavy team easier to lead.',
    ],
  },
  {
    slug: 'ai-assistant-build',
    title: 'Building a Voice-Ready Personal AI Assistant From a Skeleton Up',
    client: 'Personal project',
    role: 'Solo builder',
    duration: 'Ongoing',
    teamSize: 'Just me',
    tools: ['Python', 'Dashboard UI'],
    stages: {
      raw: 'Daily tools were scattered across many windows, and I wanted one assistant I could talk to, on a normal laptop with limited memory.',
      insight:
        'Start with a clean skeleton: a Python backend wired to a dashboard whose sections are separate files, so each feature can be added or changed without breaking the rest.',
      impact:
        'A working dashboard skeleton with 190+ built-in quick-launch links and a command bar that searches apps, with voice, a to-do list and more being added step by step.',
    },
    approach: [
      { title: 'Skeleton first', text: 'Built the UI shell and backend wiring before any feature logic.' },
      { title: 'One feature at a time', text: 'Added the quick launcher and command bar first, with voice, the to-do list and other features planned next.' },
      { title: 'Plan for the laptop', text: 'Kept the design light enough for a 16GB laptop, and left heavier features such as 3D for later.' },
    ],
    metrics: [
      { label: 'Quick-launch links', value: '190+' },
      { label: 'Backend', value: 'Python' },
      { label: 'Status', value: 'In progress' },
    ],
    lessons: ['Splitting the interface into separate files makes every later change easier.'],
  },
];