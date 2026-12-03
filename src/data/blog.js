// =====================================================================
// BLOG — complete starter articles written as general, practical advice
// (no personal anecdotes), so they are true no matter who publishes them.
// Add your own stories, edit freely, or delete posts you don't want.
// body blocks:  'paragraph' | { heading: '...' } | { list: ['...'] }
// readMinutes is calculated automatically from the word count.
// =====================================================================

const posts = [
  {
    slug: 'from-pm-to-data-engineer',
    title: 'Why Project Managers Should Learn How Data Pipelines Work',
    excerpt: 'You do not need to become an engineer, but understanding the pipeline behind a dashboard makes you a sharper planner.',
    date: '2026-06-02',
    tags: ['Career', 'Data Engineering'],
    body: [
      'Most project managers meet data through its output: a report, a dashboard, a number in a status meeting. When that number is late or wrong, the project slows down and nobody is sure why. Learning how data pipelines work removes much of that mystery.',
      { heading: 'What a pipeline actually is' },
      'A data pipeline moves data from where it is created to where it is used. The classic pattern is ETL: extract the data from a source system, transform it into a clean and consistent shape, and load it into a place where people can analyse it.',
      { list: [
        'Extract: pull data from apps, databases, spreadsheets or APIs.',
        'Transform: fix formats, remove duplicates, join sources, apply business rules.',
        'Load: store the result in a warehouse or database that reports read from.',
      ] },
      { heading: 'Why this matters for delivery' },
      'Pipeline work hides most of its effort in the transform step. Cleaning messy data is slow, and it is the part that stakeholders underestimate. A project manager who knows this asks better questions at planning time.',
      { list: [
        'Where does the data come from, and who owns that source?',
        'How clean is it today, and who decides what "correct" means?',
        'How often must it refresh, and what happens when a load fails?',
        'Who will notice if the numbers drift?',
      ] },
      { heading: 'Where to start' },
      'Begin with SQL, because almost every data team uses it. Then write a small Python script that reads a CSV file, cleans it, and saves the result. Finally, learn what a scheduler does, so you understand how a script becomes a pipeline that runs every day.',
      'The goal is not to replace your engineers. It is to speak their language, estimate their work more honestly, and spot risks before they become delays.',
    ],
  },
  {
    slug: 'raid-logs-that-actually-work',
    title: 'RAID Logs Nobody Reads: How to Fix Them',
    excerpt: 'A RAID log only helps if people act on it. Here is a simple way to keep yours short, current and useful.',
    date: '2026-04-14',
    tags: ['Project Management'],
    body: [
      'A RAID log tracks Risks, Assumptions, Issues and Dependencies. Many teams create one at kickoff and never open it again. A log that nobody reads gives a false sense of control, so it is worth making it earn its place.',
      { heading: 'Why logs get ignored' },
      { list: [
        'They grow too long, so the important items are buried.',
        'Items have no owner, so nobody feels responsible.',
        'Entries are vague, for example "integration might be late".',
        'They are updated rarely, so people stop trusting them.',
      ] },
      { heading: 'Make every entry actionable' },
      'Each item should say what could happen, how likely it is, how much it would hurt, who owns it, and what the next action is. If an item has no next action, it is a worry, not a managed risk.',
      { heading: 'A simple format' },
      { list: [
        'What: one clear sentence describing the risk, issue or dependency.',
        'Impact and likelihood: low, medium or high, so you can sort by priority.',
        'Owner and next action: a named person and a date.',
      ] },
      { heading: 'Review it where decisions happen' },
      'Spend five minutes on the top five items in your weekly team or steering meeting. Close items that are resolved and escalate the ones that need a decision. A short log that is reviewed every week beats a thorough one that is reviewed never.',
    ],
  },
  {
    slug: 'first-python-script-lessons',
    title: 'What Learning Python Teaches You About Data Work',
    excerpt: 'Writing even a short script shows why data tasks take longer than they look, and how to estimate them better.',
    date: '2026-02-08',
    tags: ['Python', 'Lessons'],
    body: [
      'If you manage projects that involve data, writing a small Python script is one of the fastest ways to understand your team. A script of a few dozen lines teaches lessons that no status report can.',
      { heading: 'Reading the data is the easy part' },
      'Loading a file takes one line. Everything after it takes the time: missing values, dates in three formats, names spelled differently across systems, columns that change without warning. This is why a task described as "just pull the data" is rarely quick.',
      { heading: 'Small bugs hide in assumptions' },
      'Scripts fail quietly when the data does not match what you expected. A duplicate row can double a total without any error message. This is why data teams spend time on checks and tests, and why that time is not waste.',
      { heading: 'Better questions when you scope work' },
      { list: [
        'How many sources are involved, and who owns each?',
        'What does bad data look like, and what should happen when we meet it?',
        'How will we know the output is correct?',
        'Does this run once, or must it run reliably every day?',
      ] },
      { heading: 'What to take away' },
      'You do not need to write production code to benefit. Spending a few weekends with Python and a messy spreadsheet will change how you size tickets, challenge deadlines and talk with engineers.',
    ],
  },
];

const wordCount = (blocks) =>
  blocks
    .map((b) => (typeof b === 'string' ? b : b.heading || (b.list || []).join(' ')))
    .join(' ')
    .split(/\s+/).length;

export const blogPosts = posts.map((p) => ({
  ...p,
  readMinutes: Math.max(1, Math.round(wordCount(p.body) / 200)),
}));