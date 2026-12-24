/* ============================================================
   PEOPLE: one block per person.
     name   (required)
     role   "phd" | "ms" | "undergrad" | "postdoc" | "visitor"
     years  e.g. "Fall 2025 to now"
     url    personal page (optional)
     photo  optional. By default the site looks for images/people/firstname-lastname.jpg
            (e.g. images/people/junwei-zhou.jpg). Use this field only for a different file name.
            If no photo is found, the person's initials are shown.
     note   one short line (optional)
     thesis { title, url, honors }  (optional)

   When someone leaves, add   alumni: true   and   now: "Where they are now".
   They move to the Alumni list automatically.
   ============================================================ */
window.PEOPLE = [
  // ---- Current ----
  { name: "Junwei Zhou", role: "phd", years: "Fall 2025 to now", url: "https://colezwhy.github.io/" },
  { name: "Ziyang Mai",  role: "phd", years: "Fall 2025 to now", url: "https://ziyang1106.github.io/" },
  { name: "Yuyao Zhang", role: "phd", years: "Fall 2024 to now", url: "https://peteryyzhang.github.io/peterweb.github.io/" },

  { name: "Lihan Li",    role: "ms", years: "Fall 2026 to now" },
  { name: "Benson Wang", role: "ms", years: "Fall 2026 to now" },
  { name: "Wanning He",  role: "ms", years: "Winter 2026 to now" },
  { name: "Yu Shi",      role: "ms", years: "Winter 2026 to now" },

  { name: "Dung D. Tran", role: "undergrad", years: "Spring 2026 to now" },

  // ---- Alumni: recent students ----
  { name: "Xinyi Wang", role: "ms", years: "Fall 2026", alumni: true },
  { name: "Yiwen Yan", role: "ms", years: "Fall 2025 to Summer 2026", alumni: true },
  { name: "Youran Qu", role: "ms", years: "Winter 2026 to Spring 2026", alumni: true },
  { name: "Yuening Cai", role: "ms", years: "Fall 2025 to Spring 2026", alumni: true },
  { name: "Jake Jump", role: "undergrad", years: "Winter 2026 to Spring 2026", alumni: true,
    thesis: { title: "Reliability-Aware Mixture-of-Agents for Robust AI-Generated Image Detection", honors: "High Honors",
              url: "https://digitalcommons.dartmouth.edu/cs_senior_theses/67/" } },
  { name: "Andy Xu", role: "undergrad", years: "Winter 2026 to Spring 2026", alumni: true,
    thesis: { title: "Meta-Agent: From Task Descriptions to Verified Multi-Agent Systems", honors: "High Honors",
              url: "https://arxiv.org/abs/2605.25233" } },
  { name: "Alexandar Huang-Menders", url: "https://www.linkedin.com/in/alexanderhuangmenders/", years: "Undergraduate 2024 to 2025, M.S. 2025 to 2026", alumni: true,
    now: "Engineer at Palantir, New York City",
    thesis: { title: "SmartAvatar: Text- and Image-Guided Human Avatar Generation with VLM AI Agents", honors: "High Honors",
              url: "https://www.arxiv.org/abs/2506.04606" } },
  { name: "Sonia Bendre", url: "https://www.linkedin.com/in/soniabendre/", role: "undergrad", years: "Fall 2024 to Spring 2025", alumni: true,
    now: "Associate Product Manager at Databricks, San Francisco",
    thesis: { title: "Scalable Linear Attention for Video Diffusion with Positional Encoding Interpolation", honors: "Honors",
              url: "https://digitalcommons.dartmouth.edu/cs_senior_theses/78/" } },
  { name: "Thang Nguyen", role: "ms", years: "Summer 2024 to Summer 2025", alumni: true,
    note: "Co-supervised with Peter Chin, Thayer School of Engineering" },

  // ---- Alumni: former advisees ----
  { name: "Xinhang Liu", url: "https://xinhangliu.com/", alumni: true, now: "Research Engineer at Light Robotics, Shenzhen" },
  { name: "Lei Ke", url: "https://www.kelei.site/", alumni: true, now: "Senior Research Scientist at Tencent AI, Seattle Lab" },
  { name: "Qi Fan", url: "https://fanq15.github.io/", alumni: true, now: "Assistant Professor at Nanjing University, China" },
  { name: "Yanan Sun", url: "https://scholar.google.com/citations?user=6TA1oPkAAAAJ&hl=zh-CN", alumni: true, now: "Researcher at Shanghai AI Lab, China" },
  { name: "Ho Kei (Rex) Cheng", url: "https://hkchengrex.com/", alumni: true, now: "Research Scientist at Luma AI" },
  { name: "Shangzhe Wu", url: "https://elliottwu.com/", alumni: true, now: "Assistant Professor at University of Cambridge" },
  { name: "Hao-Shu Fang", url: "https://fang-haoshu.github.io/", alumni: true, now: "Assistant Professor at University of Maryland, College Park" },
  { name: "Hyeokhyen Kwon", url: "https://kwonvitallab.github.io/members/hyeok-kwon.html", alumni: true, now: "Assistant Professor at Emory University" },
  { name: "Gayoung Lee", url: "https://sites.google.com/site/gylee1103", alumni: true, now: "Researcher at NAVER AI Lab, South Korea" },
  { name: "Jinsun Park", url: "https://zzangjinsun.github.io/", alumni: true, now: "Assistant Professor at Pusan National University, South Korea" },
  { name: "Donghyeon Cho", url: "https://sites.google.com/view/hyu-cv", alumni: true, now: "Associate Professor at Hanyang University, South Korea" },
  { name: "Tae-Hyun Oh", url: "https://ami.kaist.ac.kr/", alumni: true, now: "Associate Professor at KAIST, South Korea" },
  { name: "Jaesik Park", url: "https://jaesik.info/", alumni: true, now: "Associate Professor at Seoul National University, South Korea" }
];
