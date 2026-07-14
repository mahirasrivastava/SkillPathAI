// Curated learning resources per topic. Links point at stable, well-known
// domains (official docs, freeCodeCamp, MDN, etc.) or a YouTube search query
// so nothing ever points at a dead/guessed video ID.

const youtubeSearch = (q) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const RESOURCE_LIBRARY = {
  "web development": {
    label: "Web Development",
    resources: [
      { type: "Docs", title: "MDN Web Docs — HTML, CSS & JS", url: "https://developer.mozilla.org/en-US/docs/Web" },
      { type: "Course", title: "freeCodeCamp — Responsive Web Design", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/" },
      { type: "Course", title: "The Odin Project — Full Stack Path", url: "https://www.theodinproject.com/" },
      { type: "YouTube", title: "Full web dev crash courses", url: youtubeSearch("web development full course") },
    ],
  },
  "frontend": {
    label: "Frontend / React",
    resources: [
      { type: "Docs", title: "React — Official Docs", url: "https://react.dev/learn" },
      { type: "Docs", title: "MDN — JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
      { type: "Course", title: "freeCodeCamp — Front End Libraries", url: "https://www.freecodecamp.org/learn/front-end-development-libraries/" },
      { type: "YouTube", title: "React crash course", url: youtubeSearch("react js crash course") },
    ],
  },
  "backend": {
    label: "Backend Development",
    resources: [
      { type: "Docs", title: "Node.js — Official Docs", url: "https://nodejs.org/en/docs" },
      { type: "Docs", title: "Express.js Guide", url: "https://expressjs.com/en/guide/routing.html" },
      { type: "Course", title: "freeCodeCamp — Back End Dev & APIs", url: "https://www.freecodecamp.org/learn/back-end-development-and-apis/" },
      { type: "YouTube", title: "Node.js + Express crash course", url: youtubeSearch("node js express crash course") },
    ],
  },
  "data science": {
    label: "Data Science",
    resources: [
      { type: "Course", title: "Kaggle Learn — Free Micro-Courses", url: "https://www.kaggle.com/learn" },
      { type: "Docs", title: "Pandas Documentation", url: "https://pandas.pydata.org/docs/" },
      { type: "Course", title: "freeCodeCamp — Data Analysis with Python", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/" },
      { type: "YouTube", title: "Data science full course", url: youtubeSearch("data science full course python") },
    ],
  },
  "machine learning": {
    label: "AI / Machine Learning",
    resources: [
      { type: "Course", title: "Google — Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
      { type: "Docs", title: "scikit-learn Documentation", url: "https://scikit-learn.org/stable/user_guide.html" },
      { type: "Course", title: "Kaggle Learn — Intro to ML", url: "https://www.kaggle.com/learn/intro-to-machine-learning" },
      { type: "YouTube", title: "Machine learning explained", url: youtubeSearch("machine learning course for beginners") },
    ],
  },
  "python": {
    label: "Python",
    resources: [
      { type: "Docs", title: "Python — Official Docs", url: "https://docs.python.org/3/tutorial/" },
      { type: "Course", title: "freeCodeCamp — Scientific Computing with Python", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/" },
      { type: "YouTube", title: "Python full course", url: youtubeSearch("python full course for beginners") },
    ],
  },
  "ui/ux": {
    label: "UI / UX Design",
    resources: [
      { type: "Docs", title: "Material Design Guidelines", url: "https://m3.material.io/" },
      { type: "Course", title: "Google UX Design (Coursera preview)", url: "https://www.coursera.org/professional-certificates/google-ux-design" },
      { type: "YouTube", title: "UI/UX design fundamentals", url: youtubeSearch("ui ux design course for beginners") },
    ],
  },
  "devops": {
    label: "DevOps / Cloud",
    resources: [
      { type: "Docs", title: "Docker — Get Started", url: "https://docs.docker.com/get-started/" },
      { type: "Docs", title: "Kubernetes Documentation", url: "https://kubernetes.io/docs/home/" },
      { type: "YouTube", title: "DevOps roadmap explained", url: youtubeSearch("devops roadmap for beginners") },
    ],
  },
  "mobile": {
    label: "Mobile Development",
    resources: [
      { type: "Docs", title: "React Native — Official Docs", url: "https://reactnative.dev/docs/getting-started" },
      { type: "Docs", title: "Flutter Documentation", url: "https://docs.flutter.dev/" },
      { type: "YouTube", title: "Mobile app dev crash course", url: youtubeSearch("mobile app development crash course") },
    ],
  },
  "general": {
    label: "Getting Started",
    resources: [
      { type: "Docs", title: "roadmap.sh — Developer Roadmaps", url: "https://roadmap.sh/" },
      { type: "Course", title: "freeCodeCamp — All Courses", url: "https://www.freecodecamp.org/learn" },
      { type: "Docs", title: "CS50 — Harvard's Intro to CS (free)", url: "https://cs50.harvard.edu/x/" },
      { type: "YouTube", title: "How to learn any tech skill fast", url: youtubeSearch("how to learn programming fast") },
    ],
  },
};

const TOPIC_KEYWORDS = [
  { key: "frontend", words: ["frontend", "front-end", "react", "vue", "angular", "ui developer"] },
  { key: "backend", words: ["backend", "back-end", "node", "api developer", "server"] },
  { key: "web development", words: ["web dev", "full stack", "fullstack", "web developer"] },
  { key: "data science", words: ["data scien", "data analy", "data engineer"] },
  { key: "machine learning", words: ["machine learning", "ml engineer", "ai ", " ai", "deep learning", "artificial intelligence"] },
  { key: "python", words: ["python"] },
  { key: "ui/ux", words: ["ui/ux", "ux design", "ui design", "product design"] },
  { key: "devops", words: ["devops", "cloud", "kubernetes", "docker", "sre"] },
  { key: "mobile", words: ["mobile", "android", "ios developer", "flutter", "react native"] },
];

export function getResourcesForGoal(goal) {
  const normalized = (goal || "").toLowerCase();
  const match = TOPIC_KEYWORDS.find(({ words }) =>
    words.some((w) => normalized.includes(w))
  );
  const topic = match ? RESOURCE_LIBRARY[match.key] : RESOURCE_LIBRARY.general;
  return topic || RESOURCE_LIBRARY.general;
}
