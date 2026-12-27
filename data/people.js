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
     topics ["Topic one", "Topic two"]   optional: shows a "Research topics" link that expands
     bio    "A few sentences about you."  optional: shows a "Bio" link that expands
            (use a list of strings for several paragraphs)
            If you leave topics/bio out, no link is shown.

   When someone leaves, add   alumni: true   and   now: "Where they are now".
   They move to the Alumni list automatically.
   ============================================================ */
window.PEOPLE = [
  // ---- Current ----
  { name: "Yuyao Zhang", role: "phd", years: "Fall 2024 to now", url: "https://peteryyzhang.github.io/peterweb.github.io/", topics: ["Long Video & World Models", "Efficient Diffusion Models", "Representation Learning", "Multimodal Agentic Systems"], bio: "I'm currently a third-year PhD student at Dartmouth College, advised by Prof. Yu-Wing Tai. My current research interests lie in long video generation and world models, efficient diffusion models, representation learning, and multimodal agentic systems. I received my B.S. in Data Science and Technology from the Hong Kong University of Science and Technology. During my undergraduate studies, I was fortunate to work with Prof. Xiaomeng Li, Prof. Yu-Wing Tai, and Prof. Chi Keung Tang, and I also had the chance to be an exchange student at EPFL.", services: ["Reviewer: CVPR 2026/2027, ECCV 2024/2026, NeurIPS 2026, IJCV, TPAMI"]},
  { name: "Junwei Zhou", role: "phd", years: "Fall 2025 to now", url: "https://colezwhy.github.io/", topics: ["Interactive world models", "Agents", "Long Video Generation", "3D/4D Generation"], bio: "I'm a Ph.D. student at Dartmouth College, advised by Prof. Yu-Wing Tai. Previously, I have worked with Prof. Ming-Hsuan Yang, Prof. Lu Qi, Dr. Xueting Li at UC Merced, and Prof. Xinggang Wang at HUST. I received my B.E. from Huazhong University of Science and Technology in 2025.", services: ["Reviewer: CVPR 2026/2027, NeurIPS 2026, ICLR 2027, IJCV, TPAMI, TMM"]},
  { name: "Ziyang Mai",  role: "phd", years: "Fall 2025 to now", url: "https://ziyang1106.github.io/", topics: ["Video Generation"], bio: "I am a second-year Ph.D. student at Dartmouth College under the supervision of Prof. Yu-Wing Tai. I had a wonderful time as a research intern with Dr. Yijun Li at Adobe Research in Seattle. I received my M.Phil. degree from HKUST(GZ) in 2025, advised by Prof. Ying-Cong Chen. Before that, I completed my Honors Bachelor's degree in Computer Science from SZU in 2023, where I worked with Prof. Hui Huang and Prof. Xu Wang.", services: ["Reviewer: CVPR 2026/2027, NeurIPS 2026, IJCV, TPAMI"]},
  
  { name: "Yu Shi",      role: "ms", years: "Winter 2026 to now" },
  { name: "Wanning He",  role: "ms", years: "Winter 2026 to now" },
  { name: "Lihan Li",    role: "ms", years: "Fall 2026 to now" },
  { name: "Benson Wang", role: "ms", years: "Fall 2026 to now" },
  
  { name: "Dung D. Tran", role: "undergrad", years: "Spring 2026 to now" },

  // ---- Alumni: recent students ----
  { name: "Xinyi Wang", role: "ms", years: "Fall 2026", alumni: true },
  { name: "Yiwen Yan", role: "ms", years: "Fall 2025 to Summer 2026", alumni: true },
  { name: "Youran Qu", role: "ms", years: "Winter 2026 to Spring 2026", alumni: true },
  { name: "Yuening Cai", role: "ms", years: "Fall 2025 to Spring 2026", alumni: true },
  { name: "Jake Jump", url: "https://www.linkedin.com/in/jake-jump-219150201/", role: "undergrad", years: "Winter 2026 to Spring 2026", alumni: true,
    thesis: { title: "Reliability-Aware Mixture-of-Agents for Robust AI-Generated Image Detection", honors: "High Honors",
              url: "https://digitalcommons.dartmouth.edu/cs_senior_theses/67/" } },
  { name: "Andy Xu", url: "https://www.linkedin.com/in/andyxu/", role: "undergrad", years: "Winter 2026 to Spring 2026", alumni: true,
    now: "Software Engineer at Databricks, New York City", thesis: { title: "Meta-Agent: From Task Descriptions to Verified Multi-Agent Systems", honors: "High Honors",
              url: "https://arxiv.org/abs/2605.25233" } },
  { name: "Alexandar Huang-Menders", url: "https://www.linkedin.com/in/alexanderhuangmenders/", years: "Undergraduate 2024 to 2025, M.S. 2025 to 2026", alumni: true,
    now: "Software Engineer at Palantir, New York City",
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
