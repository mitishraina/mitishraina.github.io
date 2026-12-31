/* BLOGS: blog posts and articles. To publish an article here as well as on X:
     1. Copy blogs/example-post.html to blogs/my-post.html
     2. Set its title and date, and paste the article text where it says to
     3. Copy a { ... }, block below with  url: "blogs/my-post.html"
     4. Commit and push
   Dates are year-month-day, such as "2026-12-31". The newest comes first.
   For something hosted only elsewhere, use  url: "https://..." */

const blogs = [
  {
    title: "Why Predicting Less Might Teach Machines More?",
    short: "World models",
    where: "Article",
    date: "2026-12-31",
    url: "blogs/predicting-less.html",
    topics: ["World models", "Evals and benchmarks"],
    links: { "View on X ↗": "https://x.com/mitishraina/status/2138334108745122291?P7=faFAfBTMHUZTPb3k26s"}
  },
  {
    title: "Where Agent Memory Breaks: a failure study of Supermemory on LongMemEval",
    short: "Memory study",
    where: "Research article",
    date: "2026-12-11",
    url: "https://mitishraina.github.io/memorybench/",
    topics: ["AI agents", "Evals and benchmarks", "LLMs"],
  },
  {
    title: "The Best Way to Measure Intelligence is to Manufacture Stupidity",
    short: "Evals",
    where: "Article",
    date: "2026-11-17",
    url: "blogs/measure-intelligence.html",
    topics: ["AI agents", "Evals and benchmarks"],
    links: { "View on X ↗": "https://x.com/mitishraina/status/2135390128441114896" },
  },
  {
    title: "Is Self-Improving AI agents on Long-Horizon Runs a Real Thing?",
    short: "Self-improving AI",
    where: "Article",
    date: "2026-10-08",
    url: "blogs/self-improving-agents.html",
    topics: ["AI agents", "Evals and benchmarks", "LLMs"],
    links: { "View on X ↗": "https://x.com/mitishraina/status/2133817168655798559" },
  },
];
