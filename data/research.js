/* ============================================================
   RESEARCH: newest first. Copy a block to the TOP to add a paper.
     title, venue, year, authors, summary   (required)
     image    thumbnail, e.g. "research/foo.jpg" (4:3 works best)
     teaser   short looping mp4 instead of an image (optional)
     paper    link to arXiv / PDF
     project  link to project page
     code     GitHub "owner/repo"  (becomes a Code link automatically)
     video    link to a YouTube video
     extra    [{label,url}] any other links (e.g. benchmark, dataset)
     banner   false to keep it out of the home-page video banner (optional)
     NOTE: every paper with a YouTube link in "video" can play in the home-page banner.
   ============================================================ */
window.RESEARCH = [
  { title: "AtlasVid: Efficient Ultra-High-Resolution Long Video Generation via Decoupled Global-Local Modeling",
    venue: "NeurIPS", year: 2026,
    authors: "Ziyang Mai*, Yuyao Zhang*, Yu-Wing Tai (* equal contribution)",
    summary: "60x faster 4K video generation on 2 GPUs, up to 161 frames, with models trained only at 720p and scaled to 4K and beyond.",
    image: "research/AltasVid.jpg", paper: "https://arxiv.org/abs/2605.16649", project: "https://ziyang1106.github.io/AtlasVid/",
    code: "ziyang1106/AtlasVid", video: "https://youtu.be/D_3u87mc6FY" },

  { title: "Perceive-then-Plan: Layout-as-Policy for Monocular 3D Scene Layout Estimation",
    venue: "NeurIPS", year: 2026,
    authors: "Junwei Zhou, Yu-Wing Tai",
    summary: "Two VLMs, a Perceiver and a Layout-as-Policy Planner, estimate 3D layouts from one image with both visual alignment and scene coherence.",
    teaser: "research/ptp.mp4", paper: "https://arxiv.org/abs/2605.25326", project: "https://colezwhy.github.io/perceivethenplan/",
    code: "Colezwhy/Perceive-then-Plan", video: "https://youtu.be/gIgtELdkLxs" },

  { title: "When Latents Forget Pixels: Restoring Fidelity in Diffusion Transformer Super-Resolution",
    venue: "NeurIPS", year: 2026,
    authors: "Yu Shi, Yuyao Zhang, Yu-Wing Tai",
    summary: "PGSR injects multi-scale low-resolution pixel evidence into both the latent restoration process and the VAE decoder, preserving detail and reducing hallucination.",
    image: "research/PGSR-teaser.jpg", paper: "https://arxiv.org/abs/2608.09133", project: "https://rain-sy.github.io/projects/PGSR/",
    code: "Rain-sy/PGSR", video: "https://youtu.be/nASxVZOz_0o" },

  { title: "GENA3D: Generative Amodal 3D Modeling by Bridging 2D Priors and 3D Coherence",
    venue: "ECCV", year: 2026,
    authors: "Junwei Zhou, Yu-Wing Tai",
    summary: "Combines 2D generative priors with 3D reasoning to imagine complete, coherent 3D objects from sparse partial views.",
    image: "research/Gena3D.jpg", paper: "https://arxiv.org/abs/2511.21945", project: "https://colezwhy.github.io/gena3d/",
    code: "Colezwhy/GENAmodal3D", video: "https://www.youtube.com/watch?v=wo7Ro9n0gJw" },

  { title: "UltraImageGen: Efficient Ultra-High-Resolution Image Generation with Hierarchical Local Attention",
    venue: "ECCV", year: 2026,
    authors: "Yuyao Zhang, Yu-Wing Tai",
    summary: "More than 10x faster inference and much lower memory than FLUX baselines for 8K image generation.",
    image: "research/UltraImgGen.jpeg", paper: "https://arxiv.org/abs/2510.16325",
    code: "PeterYYZhang/UltraImageGen", video: "https://www.youtube.com/watch?v=rkBnV0H385g" },

  { title: "HierEdit: Region-Aware Hierarchical Diffusion for Efficient High-Resolution Editing",
    venue: "CVPR", year: 2026,
    authors: "Yuyao Zhang, Alexander Huang-Menders, Yu-Wing Tai",
    summary: "Up to 5x faster 4K image editing by processing only the modified regions.",
    image: "research/HierEdit.jpg", paper: "https://arxiv.org/abs/2605.17294", project: "https://peteryyzhang.github.io/HierEdit/",
    code: "peteryyzhang/HierEdit", video: "https://www.youtube.com/watch?v=9DBBfWX5XE4" },

  { title: "CoT-RVS: Zero-Shot Chain-of-Thought Reasoning Segmentation for Videos",
    venue: "ICLR", year: 2026,
    authors: "Shiu-hong Kao, Yu-Wing Tai, Chi-Keung Tang",
    summary: "A training-free framework that uses zero-shot chain-of-thought reasoning in multimodal LLMs for temporally aware, semantically grounded video object segmentation.",
    image: "research/COTRVS.png", paper: "https://arxiv.org/abs/2505.18561", project: "https://danielshkao.github.io/cot-rvs.html",
    code: "DanielSHKao/CoT-RVS", extra: [ { label: "Benchmark", url: "https://github.com/DanielSHKao/CoT-RVS/tree/main/T-ReasonVOS" } ] },

  { title: "Trace Anything: Representing Any Video in 4D via Trajectory Fields",
    venue: "ICLR", year: 2026,
    authors: "Xinhang Liu, Yuxi Xiao, Donny Y. Chen, Jiashi Feng, Yu-Wing Tai, Chi-Keung Tang, Bingyi Kang",
    summary: "A 4D trajectory field maps pixels to continuous 3D trajectories, estimated in a single forward pass from videos or images.",
    teaser: "research/ta_teaser.mp4", paper: "https://arxiv.org/abs/2510.13802", project: "https://trace-anything.github.io/",
    code: "ByteDance-Seed/TraceAnything", video: "https://www.youtube.com/watch?v=J6y5l2E6qjA" },

  { title: "LayerCraft: Enhancing Text-to-Image Generation with CoT Reasoning and Layered Object Integration",
    venue: "NeurIPS", year: 2025,
    authors: "Yuyao Zhang, Jinghao Li, Yu-Wing Tai",
    summary: "A modular LLM-agent framework for controllable text-to-image generation and editing.",
    image: "research/layercraft.jpg", paper: "https://arxiv.org/abs/2504.00010", code: "PeterYYZhang/LayerCraft" },

  { title: "Motion-Agent: A Conversational Framework for Human Motion Generation with LLMs",
    venue: "ICLR", year: 2025,
    authors: "Qi Wu*, Yubo Zhao*, Yifan Wang, Xinhang Liu, Yu-Wing Tai, Chi-Keung Tang (* equal contribution)",
    summary: "Generates and edits human motion through conversation.",
    image: "research/motion-agent.jpg", paper: "https://arxiv.org/abs/2405.17013", code: "szqwu/Motion-Agent", video: "https://youtu.be/7fObcfrdUO0" },

  { title: "ChatCam: Empowering Camera Control through Conversational AI",
    venue: "NeurIPS", year: 2024,
    authors: "Xinhang Liu, Yu-Wing Tai, Chi-Keung Tang",
    summary: "An AI agent that controls camera movements, enabling precise cinematographic workflows through natural language.",
    image: "research/chatcam.png", paper: "https://arxiv.org/abs/2409.17331", code: "DarlingHang/ChatCam" },

  { title: "Deceptive-NeRF/3DGS: Diffusion-Generated Pseudo-Observations for High-Quality Sparse-View Reconstruction",
    venue: "ECCV", year: 2024,
    authors: "Xinhang Liu, Jiaben Chen, Shiu-hong Kao, Yu-Wing Tai, Chi-Keung Tang",
    summary: "Very high-quality 3D reconstruction from sparse inputs.",
    image: "research/deceptive_eccv24.jpg", paper: "https://arxiv.org/abs/2305.15171", code: "DarlingHang/deceptive-nerf" },

  { title: "DragVideo: Interactive Drag-style Video Editing",
    venue: "ECCV", year: 2024,
    authors: "Yufan Deng*, Ruida Wang*, Yuhao Zhang*, Yu-Wing Tai, Chi-Keung Tang (* equal contribution)",
    summary: "One of the first drag-style editing methods for precise and consistent video editing.",
    image: "research/dragvideo-eccv24.gif", paper: "https://arxiv.org/abs/2312.02216", code: "RickySkywalker/DragVideo-Official" },

  { title: "Distill Gold from Massive Ores: Efficient Dataset Distillation via Critical Samples Selection",
    venue: "ECCV", year: 2024,
    authors: "Yue Xu, Yong-Lu Li, Kaitong Cui, Ziyu Wang, Cewu Lu, Yu-Wing Tai, Chi-Keung Tang",
    summary: "Efficient dataset distillation for very large datasets.",
    image: "research/GoldDistillation.png", paper: "https://arxiv.org/abs/2305.18381", code: "silicx/GoldFromOres-BiLP" },

  { title: "Gear-NeRF: Free-Viewpoint Rendering and Tracking with Motion-aware Spatio-Temporal Sampling",
    venue: "CVPR", year: 2024,
    authors: "Xinhang Liu, Yu-Wing Tai, Chi-Keung Tang, Pedro Miraldo, Suhas Lohit, Moitreya Chatterjee",
    summary: "CVPR Highlight (top 2.8% of 11,532 submissions).",
    image: "research/gearnerf-cvpr24.jpeg", paper: "https://arxiv.org/abs/2406.03723", code: "merlresearch/Gear-NeRF", video: "https://youtu.be/3Pg92mfENds" },

  { title: "SANeRF-HQ: Segment Anything for NeRF in High Quality",
    venue: "CVPR", year: 2024,
    authors: "Yichen Liu, Benran Hu, Chi-Keung Tang, Yu-Wing Tai",
    summary: "High-quality segment-anything in NeRF.",
    image: "research/SANeRF-HQ.png", paper: "https://arxiv.org/abs/2312.01531", code: "lyclyc52/SANeRF-HQ", video: "https://youtu.be/f4HmH0OsIuY" },

  { title: "C3Net: Compound Conditioned ControlNet for Multimodal Content Generation",
    venue: "CVPR", year: 2024,
    authors: "Juntao Zhang, Yuehuai Liu, Yu-Wing Tai, Chi-Keung Tang",
    summary: "Text, image, and audio content generation from multimodal compound conditioned input.",
    image: "research/C3Net_cvpr24.png", paper: "https://arxiv.org/abs/2311.17951", code: "JordanZh/C3Net" },

  { title: "Segment Anything in High Quality",
    venue: "NeurIPS", year: 2023,
    authors: "Lei Ke*, Mingqiao Ye*, Martin Danelljan, Yifan Liu, Yu-Wing Tai, Chi-Keung Tang, Fisher Yu (* equal contribution)",
    summary: "HQ-SAM earned 2,000+ GitHub stars in its first month.",
    image: "research/hq-sam.gif", paper: "https://arxiv.org/abs/2306.01567", code: "SysCV/sam-hq" },

  { title: "FaceDNeRF: Semantics-Driven Face Reconstruction, Prompt Editing and Relighting with Diffusion Models",
    venue: "NeurIPS", year: 2023,
    authors: "Hao Zhang*, Tianyuan Dai*, Yanbo Xu*, Yu-Wing Tai, Chi-Keung Tang (* equal contribution)",
    summary: "3D faces from a single image, with prompt editing and relighting.",
    image: "research/FaceDNeRF_NeurIPS2023.png", paper: "https://arxiv.org/abs/2306.00783", code: "BillyXYB/FaceDNeRF", video: "https://youtu.be/paxqlzW7z1Q" },

  { title: "BiMatting: Efficient Video Matting via Binarization",
    venue: "NeurIPS", year: 2023,
    authors: "Haotong Qin*, Lei Ke*, Xudong Ma, Martin Danelljan, Yu-Wing Tai, Chi-Keung Tang, Xianglong Liu, Fisher Yu (* equal contribution)",
    summary: "An accurate and efficient video matting model using binarization.",
    image: "research/bimatting_neurips23.png", paper: "https://openreview.net/pdf?id=YbYQ0JEQ80", code: "htqin/BiMatting" },

  { title: "Instance Neural Radiance Field",
    venue: "ICCV", year: 2023,
    authors: "Yichen Liu*, Benran Hu*, Junkai Huang*, Yu-Wing Tai, Chi-Keung Tang (* equal contribution)",
    summary: "The first instance segmentation framework for NeRF.",
    image: "research/InstanceNeRF.png", paper: "https://arxiv.org/abs/2304.04395", code: "lyclyc52/Instance_NeRF", video: "https://youtu.be/wW9Bme73coI" },

  { title: "Cascade-DETR: Delving into High-Quality Universal Object Detection",
    venue: "ICCV", year: 2023,
    authors: "Mingqiao Ye*, Lei Ke*, Siyuan Li, Yu-Wing Tai, Chi-Keung Tang, Martin Danelljan, Fisher Yu (* equal contribution)",
    summary: "Improves DETR detection accuracy across universal domains via cascade attention.",
    image: "research/iccv23_cascade_detr.png", paper: "https://arxiv.org/abs/2307.11035", code: "SysCV/cascade-detr" },

  { title: "EgoPCA: A New Framework for Egocentric Hand-Object Interaction Understanding",
    venue: "ICCV", year: 2023,
    authors: "Yue Xu, Yong-Lu Li, Zhemin Huang, Michael Xu Liu, Cewu Lu, Yu-Wing Tai, Chi-Keung Tang",
    summary: "Comprehensive pre-training sets, balanced test sets, and a new baseline for egocentric hand-object interaction.",
    image: "research/egohoi_iccv23.jpeg", paper: "https://arxiv.org/abs/2309.02423", code: "silicx/EgoPCA" },

  { title: "NeRF-RPN: A General Framework for Object Detection in NeRFs",
    venue: "CVPR", year: 2023,
    authors: "Benran Hu*, Junkai Huang*, Yichen Liu*, Yu-Wing Tai, Chi-Keung Tang (* equal contribution)",
    summary: "The first object detection framework for NeRF.",
    image: "research/nerf-rpn.gif", paper: "https://arxiv.org/abs/2211.11646", code: "lyclyc52/NeRF_RPN", video: "https://youtu.be/M8_4Ih1CJjE" },

  { title: "Mask-Free Video Instance Segmentation",
    venue: "CVPR", year: 2023,
    authors: "Lei Ke, Martin Danelljan, Henghui Ding, Yu-Wing Tai, Chi-Keung Tang, Fisher Yu",
    summary: "Removes the need for video and image mask annotation while keeping video instance segmentation highly accurate.",
    image: "research/cvpr23_mfvis.png",
    paper: "https://openaccess.thecvf.com/content/CVPR2023/papers/Ke_Mask-Free_Video_Instance_Segmentation_CVPR_2023_paper.pdf",
    code: "SysCV/maskfreevis" }
];
