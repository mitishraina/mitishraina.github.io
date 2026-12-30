/* EXPERIENCE, EDUCATION and ACHIEVEMENTS. Copy a { ... }, block to add one.
   end: "present" for something current. note: an optional small line under the company. An empty list hides its section.
   summary shows on the home page, points on the Experience page.
   logo: an image in files/logos/. Left as "", it shows the first letter. */

const experience = [
  {
    title: "ML Research Intern",
    where: "[FastCode AI](https://www.fastcode.ai/)",
    note: "Research advised by [Dr. Arjun Jain](https://www.arjunjain.co.in/)",
    logo: "files/logos/fastcode.svg",
    start: "2026-07",
    end: "present",
    summary: "Led research on self-improving autonomous AI Agents for long-horizon reasoning for PPA closure as a combinatorial search where each evaluation runs NP-hard placement and routing on chip designs, focusing on how memory-driven LLM agents can reason, adapt, and improve over extended design cycles. Developed a hierarchical multi-agent framework for RTL-to-GDSII optimization, bringing together specialized agents for timing, area, and routability to achieve 90% sign-off closure. To make this process more efficient and reliable, introduced multi-fidelity exploration and trajectory-based evaluation, expanding the search space by 35× while reducing time-to-closure by 23%. Beyond chip design, contributed to research on world models for autonomous driving, exploring JEPA-based representations and predictive rollouts to improve closed-loop performance by 12%. Also contributed 25+ merged pull requests, advancing model implementations and benchmarking across diverse driving scenarios.",
    points: [
      "Led research on self-improving, memory-driven LLM agents for long-horizon autonomous PPA closure, modeling RTL-to-GDSII flow tuning in OpenROAD as a combinatorial search over flow parameters from synthesis to sign-off stage where each evaluation runs NP-hard placement and routing.",
      "Architected a hierarchical multi-agent system with an orchestrator coordinating specialized timing, area, and routability agents, achieving 90% sign-off closure; built an evaluation and regression framework with 15+ trajectory-level metrics across 30+ trajectories, gating agent changes and improving reasoning faithfulness by 19%.",
      "Proposed a multi-fidelity search that screens candidates in the cheaper synthesis-to-global-routing stage, exploring 35x more configurations for the same compute, with a probability-of-closure model pruning unlikely candidates to cut time-to-closure by 23%.",
      "Extended research into world models for autonomous driving, implementing JEPA-based representations and future rollouts, training novel architectural variants, and improving closed-loop benchmark scores by 12%.",
      "Contributed 25+ merged pull requests within a month, extending and benchmarking world models across HiP-AD, SimLingo, KITScenes Longtail, and WOD Longtail, with systematic evaluation of model performance and failure cases.",
    ],
  },
  {
    title: "Software Engineering Intern",
    where: "Spleen AI (acquired by [Info Edge](https://www.infoedge.in/) (parent of naukri.com))",
    logo: "files/logos/spleen.png",
    start: "2025-06",
    end: "2025-08",
    summary: "Built and scaled core product experiences using React and TypeScript, supporting 40K+ organic installs and 9.4K+ monthly active users. Designed an enterprise workflow builder for intelligent task automation, reducing manual setup by 30–40%, and spearheaded key hiring workflows that helped scale the company from pre-revenue to nearly $500K in ARR within three months.",
    points: [
      "Engineered SPA architecture using ReactJS and TypeScript, driving 40K+ organic installs and 9.4K+ monthly active users, while building a state management layer to enable low-latency interactions, minimized re-renders, and maintain high Lighthouse scores.",
      "Designed and shipped an enterprise workflow builder with automation logic, enabling agent-like task orchestration cutting manual setup by 30–40% and accelerating enterprise automation rollouts.",
      "Spearheaded end-to-end development of core hiring workflows, streamlining recruitment operations and enabling the company to scale from pre-revenue to nearly q$500K in ARR within three months.",
    ],
  },
  {
    title: "Software Engineering Intern",
    where: "[Park It Up](https://www.parkitup.co.in/)",
    logo: "files/logos/parkitup.png",
    start: "2025-05",
    end: "2025-06",
    summary: "Collaborated with a team of interns to revamp Park-it-Up's frontend, improving page load speeds by 15% and refining cross-device experiences. Worked closely with the UX team to improve key user journeys, integrated secure payment workflows, and resolved interface and data-rendering issues to strengthen overall product reliability.",
    points: [
      "Collaborated with 3 interns and re-engineered front-end components for Park-it-Up, resulting in a 15% faster loading speed and enhanced user experience.",
      "Integrated secure payment gateways with authentication and compliance best practices, and fixed data rendering issues to improve system reliability and user experience.",
      "Initiated a successful collaboration with the UX team to refine user engagement on key applications, boosting user satisfaction by 10%.",
      "Detected and fixed pixel-level UI inconsistencies, ensuring design fidelity across devices and viewports.",
      "Engaged in continuous learning initiatives to keep up with industry trends and apply insights to drive increased user engagement.",
      "Skills & Tools: TypeScript, Next.js, React.js, Node.js, Express.js, Tailwind CSS, Git, GitHub",
    ],
  },
];

const education = [
  {
    title: "B.Tech in Artificial Intelligence and Data Science",
    where: "Vivekananda Institute of Professional Studies - TC",
    start: "",
    end: "",
    text: "Expected graduation by 2027.",
  },
];

const achievements = [
  { title: "Hackvortex Hackathon", where: "Winner" },
  { title: "6th Technovation Hackathon", where: "Winner" },
  { title: "Cybercup 4.0", where: "Runner-up" },
  { title: "CodeNakshatra Hackathon", where: "Runner-up" },
  { title: "Vihaan 007 and Vihaan 8", where: "Finalist" },
  { title: "Code-Kshetra 2.0", where: "Finalist" },
  { title: "HackVsit 6.0", where: "Finalist" },
];
