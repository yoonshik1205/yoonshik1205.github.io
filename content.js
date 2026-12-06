// Edit this file to fill in the site. Relative paths also work in GitHub Pages project sites.
const site = {
  name: "Yoonshik Kim",
  // Add other forms used in your author lists, such as "Y. Name".
  authorNames: [],
  photo: "assets/photo.png", // Example: "assets/portrait.jpg". Leave empty to hide the photo.
  photoAlt: "Personal portrait",
  contact: [
    { label: "Email", text: "yoonshik [at] snu.ac.kr" },
    { label: "Google Scholar", text: "Profile", url: "https://scholar.google.com/citations?user=v18-YaEAAAAJ" },
  ],
  about: [
    "Hi! I'm Yoonshik Kim, an undergraduate student in Computer Science and Engineering at Seoul National University. I previously worked for two years as an AI scientist at Maum.AI, where I conducted research on vision-language-action models for real-world mobile robots.",
    "My primary research interests lie in robot learning, particularly in how learned robotic systems can operate reliably under uncertain and changing real-world conditions. More broadly, I am interested in developing robotic capabilities that enrich human life and enable people to accomplish things that would otherwise be difficult or impossible.",
  ],
  pages: [
    { label: "Home", url: "index.html" },
    // Later: add { label: "Projects", url: "projects.html" } and create projects.html.
  ],
  experience: [
    {
      position: "AI Scientist",
      workplace: "Maum.AI",
      location: "Seongnam, Korea",
      duration: "Sep 2024 - Aug 2026",
    },
    {
      position: "Intern",
      workplace: "DeepMetrics",
      location: "Seoul, Korea",
      duration: "Jun 2024 - Aug 2024",
    },
  ],
  publications: [
    {
      title: "CostNav: A Navigation Benchmark for Real-World Economic-Cost Evaluation of Physical AI Agents",
      authors: "Haebin Seong*, Sungmin Kim*, Yongjun Cho*, Myunchul Joe, Geunwoo Kim, Yubeen Park, Sunhoo Kim, Samwoo Seong, Yoonshik Kim, Suhwan Choi, Jaeyoon Jung, Jiyong Youn, Jinmyung Kwak, Sunghee Ahn, Jaemin Lee, Younggil Do, Seungyeop Yi, Woojin Cheong, Minhyeok Oh, Minchan Kim, Seongjae Kang, Youngjae Yu, Yunsung Lee",
      venue: "CoRL 2026",
      links: [
        {label: "arXiv", url: "https://arxiv.org/abs/2511.20216"},
        {label: "GitHub", url: "https://github.com/worv-ai/CostNav"},
      ],
      media: { type: "image", src: "assets/costnav.gif", alt: "CostNav demonstration gif" },
    },
    {
      title: "D2E: Scaling Vision-Action Pretraining on Desktop Data for Transfer to Embodied AI",
      authors: "Suhwan Choi*, Jaeyoon Jung*, Haebin Seong*, Minchan Kim, Minyeong Kim, Yongjun Cho, Yoonshik Kim, Yubeen Park, Youngjae Yu, Yunsung Lee",
      venue: "ICLR 2026",
      links: [
        {label: "arXiv", url: "https://arxiv.org/abs/2510.05684"},
        {label: "Website", url: "https://worv-ai.github.io/d2e/"},
        {label: "GitHub", url: "https://github.com/worv-ai/D2E"},
      ],
      media: { type: "image", src: "assets/d2e.png", alt: "D2E paper main figure" },
    },
    {
      title: "KOFFVQA: An Objectively Evaluated Free-form VQA Benchmark for Large Vision-Language Models in the Korean Language",
      authors: "Yoonshik Kim*, Jaeyoon Jung*",
      venue: "CVPR Workshop 2025",
      links: [
        {label: "arXiv", url: "https://arxiv.org/abs/2503.23730"},
        {label: "GitHub", url: "https://github.com/maum-ai/KOFFVQA"},
      ],
      media: { type: "image", src: "assets/koffvqa.png", alt: "KOFFVQA paper main figure" },
    },
    {
      title: "Development and validation of VentPilot: an AI-based recommendation system for mechanical ventilation",
      authors: "Hong Yeul Lee*, Gaon An*, Yeonwoo Jeong, Edward J. Schenck, Ho Geol Ryu, Brian W. Pickering, Vitaly Herasevich, Daniel A. Diedrich, Seungyong Moon, Hyun-Lim Yang, Hyung-Chul Lee, Wun Hur, Jaewon Choi, Seokjun Lee, Jeongjae Lee, Won-Seok Hur, Sebin Kim, Yoonshik Kim, Rajesh Ranganath, Kyunghyun Cho, Sang-Min Lee, Hyun Oh Song ",
      venue: "Journal of Intensive Care, Oct 2026",
      links: [],
    },
  ],
};
