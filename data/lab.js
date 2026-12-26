/* ============================================================
   LAB SETTINGS: name, tagline, contact, and the "Join" page text.
   Text fields accept simple formatting:
     [link text](https://example.com)   **bold**   *italic*
   ============================================================ */
window.LAB = {
  name: "Visual AI Lab",
  affiliation: "Department of Computer Science, Dartmouth College",
  tagline: "AI that sees, generates, and reasons about the visual world.",

  intro: "We are a research group at Dartmouth College working on computer vision and multimodal generative AI.",

  // Shown on the home page under the intro. Keep to 3 or 4.
  focus: [
    { title: "Generate and edit",
      text: "Efficient diffusion models for ultra-high-resolution images, long videos, and precise editing." },
    { title: "Reconstruct and understand 3D",
      text: "From sparse views to complete objects, scenes, and 4D motion, with segmentation and detection in 3D." },
    { title: "Reason about what we see",
      text: "Multimodal LLMs and agents that plan, segment, and generate from what they see." }
  ],

  emails: ["yu-wing.tai@dartmouth.edu", "yuwing@gmail.com"],   // shown on the Join page only
  office: "ECSC 208, Dartmouth College, Hanover, NH",
  scholar: "https://scholar.google.com/citations?user=nFhLmFkAAAAJ&hl=en",

  // Lab director (shown at the top of the People page)
  pi: {
    name: "Yu-Wing Tai",
    title: "Associate Professor, Department of Computer Science, Dartmouth College",
    photo: "images/people/yuwingtai.jpg",
    url: "https://yuwingtai.github.io/",   // makes the name a link, like the students

    topics: ["Computer vision", "Image and video generation and editing", "Multimodal generative AI", "Segmentation and matting",
             "3D reconstruction", "Human pose estimation", "Object detection and recognition", "Deep learning"],
    // Shown only when the visitor clicks "Bio":
    bio: [
      "Yu-Wing joined Dartmouth in 2023. Before that he was Senior Research Director, Video Technology, at Kuaishou Technology (2020–2023); Research Director at Tencent Youtu Lab (2017–2020), where he led image and video understanding for WeChat and the visual perception team for autonomous driving; Principal Research Scientist at SenseTime (2015–2016); and faculty at KAIST (2009–2015), rising from Assistant to Associate Professor. He was also an adjunct professor at HKUST (2017–2023).",
      "He received his Ph.D. from the National University of Singapore (2009), and his M.Phil. and B.Eng. (First Class Honors) from HKUST.",
      "He is an Associate Editor of IEEE TPAMI and IJCV, regularly serves as an Area Chair for CVPR, ICCV, ECCV, NeurIPS, ICML, ICLR, AAAI, and IJCAI, and is an IEEE Senior Member."
    ],
    // Shown only when the visitor clicks "Academic services". Each group has a title and a list of lines.
    services: [
      { title: "Associate Editor", items: [
          "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), Dec 2021 to now",
          "International Journal of Computer Vision (IJCV), May 2025 to now" ] },
      { title: "Area Chair / Senior Program Committee", items: [
          "CVPR: 2021, 2023, 2027",
          "ICCV: 2011, 2015, 2017, 2019, 2025, 2027 (Senior Area Chair)",
          "ECCV: 2020, 2024, 2026 (Lead Area Chair)",
          "NeurIPS: 2023, 2024, 2025, 2026",
          "ICML: 2020, 2025, 2026, 2027",
          "ICLR: 2027",
          "AAAI: 2021, 2022, 2024, 2025, 2026, 2027",
          "IJCAI: 2019, 2020, 2021, 2022, 2024, 2025, 2026, 2027",
          "WACV: 2016, 2025, 2026, 2027",
          "3DV: 2015, 2016, 2017, 2020" ] },
      { title: "Conference organization", items: [
          "Corporate Relationship Chair, CVPR 2018" ] },
      { title: "Reviewer", items: [
          "Conferences: CVPR, ICCV, ECCV, ICML, NeurIPS, BMVC, ACCV, WACV, SIGGRAPH, SIGGRAPH Asia, Eurographics",
          "Journals: TPAMI, IJCV, TIP, TOG, TVCG" ] },
      { title: "Memberships", items: [ "IEEE Senior Member", "ACM Member" ] }
    ],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=nFhLmFkAAAAJ&hl=en" },
    ]
  },

  // Paragraphs on the Join page
  join: [
    "**Prospective Ph.D. students:** please apply through the [Dartmouth Computer Science Ph.D. program](https://web.cs.dartmouth.edu/graduate/applying/phd-computer-science) and mention our lab in your application.",
    "**Dartmouth students:** if you are already at Dartmouth and interested in our work, email us with a short note about what you would like to work on."
  ]
};
