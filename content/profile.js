/* PROFILE: your name, bio, links and the menu. Used on every page.
   Links inside the bio are written [words](https://example.com), and ==words== get the yellow highlight. */

const profile = {
  draft: false,  // true shows a "sample content" notice on every page

  name: "Mitish Raina",   // written the same way in paper author lists, it is set in bold
  role: "Student/ML Researcher",
  place: ["Artificial Intelligence and Data Science", "Vivekananda Institute of Professional Studies - TC"],   // each item gets its own line
  photo: "files/photo.jpg",   // shown in black and white, in a circle; "" shows your initials instead

  // The small picture in the top left corner. "" shows the M drawing.
  // To use your own image, save it in files/ and write its path, for example "files/logo.png".
  logo: "",

  bio: [
    "==The interesting part of machine learning or artificial intelligence isn't always the model. Sometimes, it's everything around it.== Hi! I'm Mitish Raina, an ML Researcher at FastCode AI who happens to be a student. These days I've been researching an NP-hard problem studying algorithmic approaches and empirical methods to understand how we can tackle problems that are computationally difficult at scale.",
    "Beyond research, I've built and competed extensively through hackathons, with 4 wins across national-level hackathons. For me, they're another way of taking an idea from a blank page to something that actually works under constraints.",
    "I learn primarily by building, from research experiments and open source projects to hackathons and the occasional idea that probably should have stayed on a whiteboard. And when I'm not doing any of that, you'll probably find me out on a 5K run, playing chess, or on a football pitch.",
  ],

  interests: ["AI Agents", "LLMs", "Model Evals and Benchmarking", "Reinforcement learning", "World models", "Mechanistic interpretability"],

  links: {
    "Email": "mailto:mitishraina.dev@gmail.com",
    "Google Scholar": "https://scholar.google.com/citations?user=z2Y5RwcAAAAJ&hl=en",
    "GitHub": "https://github.com/mitishraina",
    "LinkedIn": "https://www.linkedin.com/in/mitishraina",
    "X": "https://x.com/mitishraina",
    "CV": "files/mitishraina.pdf",   // opens in a new tab. To update it, replace that file. Empty links are hidden.
  },

  // Private visitor stats, seen only in your own Umami dashboard (cloud.umami.is). "" turns them off.
  // To leave your own visits out, open https://mitishraina.github.io/?me once in each browser you use.
  analytics: "937d2848-18c2-48be-a94c-f799e3bf3948",

  // The menu. To add a page, copy a folder (for example projects/) and add a line here.
  nav: {
    "Publications": "publications/",
    "Experience": "experience/",
    "Projects": "projects/",
    "Blogs": "blogs/",
    "CV": "files/mitishraina.pdf",
  },
};
