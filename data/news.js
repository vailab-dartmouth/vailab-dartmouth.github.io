/* ============================================================
   NEWS: newest first. To add an item, copy one block to the TOP.
     tag:   Paper | Award | Internship | Alumni | Talk | Event | Service | News
            (any other short word also works; it just gets the plain style)
     text:  one line (supports [links](url), **bold**, *italic*)
     items: optional list underneath (e.g. paper titles, names)
     date:  optional, shown under the tag, e.g. "Dec 2026"

   Copy-and-edit templates:
     { tag: "Award", date: "Dec 2026", text: "**Name** received the *Award Name* for ..." },
     { tag: "Internship", text: "**Name** will intern at *Company* this summer." },
     { tag: "Alumni", text: "**Name** (M.S. 2026) joined *Company* as *Role*." },
     { tag: "Talk", text: "Yu-Wing gave an invited talk at *Venue* on *topic*." },
     { tag: "Event", text: "Lab dinner / workshop / visit: ..." },
   ============================================================ */
window.NEWS = [
  { tag: "Paper", text: "2 papers accepted to ICLR 2027", items: [
      "AssemblyVerse: Towards Multimodal 3D Assembly Reasoning & Planning",
      "Mind the Evidence: LLM-Aligned Visual Token Compression for VLMs" ] },
  { tag: "Paper", text: "1 paper accepted to AAAI 2027", items: [
      "Idempotent Generative Image Compression via Source-Anchored Stabilization" ] },
  { tag: "Service", text: "Senior Area Chair, ICCV 2027" },
  { tag: "Service", text: "Senior Program Committee, IJCAI 2027. Area Chair, ICML 2027." },
  { tag: "Paper", text: "3 papers accepted to NeurIPS 2026", items: [
      "AtlasVid: Efficient Ultra-High-Resolution Long Video Generation via Decoupled Global-Local Modeling",
      "Perceive-then-Plan: Layout-as-Policy for Monocular 3D Scene Layout Estimation",
      "When Latents Forget Pixels: Restoring Fidelity in Diffusion Transformer Super-Resolution" ] },
  { tag: "Service", text: "Area Chair, CVPR 2027, ICLR 2027, and AAAI 2027" },
  { tag: "Award", text: "Two senior theses with **High Honors** Class 2026", items: [
      "Jake Jump: [Reliability-Aware Mixture-of-Agents for Robust AI-Generated Image Detection](https://digitalcommons.dartmouth.edu/cs_senior_theses/67/)",
      "Andy Xu: [Meta-Agent: From Task Descriptions to Verified Multi-Agent Systems](https://arxiv.org/abs/2605.25233)" ] },
  { tag: "Internship", text: "Ziyang Mai will intern at Adobe this summer 2026." },
  { tag: "Internship", text: "Junwei Zhou will intern at MERL this summer 2026." },
  { tag: "Paper", text: "2 papers accepted to ECCV 2026", items: [
      "GENA3D: Generative Amodal 3D Modeling by Bridging 2D Priors and 3D Coherence",
      "UltraImageGen: Efficient Ultra-High-Resolution Image Generation with Hierarchical Local Attention" ] },
  { tag: "Service", text: "Area Chair, WACV 2027 and NeurIPS 2026" },
  { tag: "Paper", text: "2 papers accepted to CVPR 2026", items: [
      "Point4Cast: Streaming Dynamic Scene Reconstruction and Forecasting",
      "HierEdit: Region-Aware Hierarchical Diffusion for Efficient High-Resolution Editing" ] },
  { tag: "Paper", text: "2 papers accepted to ICLR 2026", items: [
      "Trace Anything: Representing Any Video in 4D via Trajectory Fields",
      "CoT-RVS: Zero-Shot Chain-of-Thought Reasoning Segmentation for Videos" ] },
  { tag: "Alumni", text: "Alexandar Huang-Menders, who worked with us as an undergraduate and M.S. student, is now an engineer at Palantir in New York City." },
  { tag: "Service", text: "Lead Area Chair, ECCV 2026. Area Chair, ICML 2026. Senior Program Committee, IJCAI 2026." },
  { tag: "Paper", text: "1 paper (**oral**) accepted to AAAI 2026", items: [
      "RealRep: Generalized SDR-to-HDR Conversion via Attribute-Disentangled Representation Learning" ] },
  { tag: "Paper", text: "1 paper accepted to NeurIPS 2025", items: [
      "LayerCraft: Enhancing Text-to-Image Generation with CoT Reasoning and Layered Object Integration" ] },
  { tag: "Service", text: "Area Chair, NeurIPS 2025, WACV 2026, and AAAI 2026. Associate Editor, IJCV." },
  { tag: "Award", text: "Senior theses with honors Class 2025", items: [
      "Alexandar Huang-Menders (**High Honors**): [SmartAvatar: Text- and Image-Guided Human Avatar Generation with VLM AI Agents](https://www.arxiv.org/abs/2506.04606)",
      "Sonia Bendre (**Honors**): [Scalable Linear Attention for Video Diffusion with Positional Encoding Interpolation](https://digitalcommons.dartmouth.edu/cs_senior_theses/78/)" ] },
  { tag: "Alumni", text: "Sonia Bendre is now an Associate Product Manager at Databricks in San Francisco." },
  { tag: "Paper", text: "2 papers accepted to ICLR 2025", items: [
      "Motion-Agent: A Conversational Framework for Human Motion Generation with LLMs",
      "Stable Segment Anything Model" ] },
  { tag: "Service", text: "Area Chair, ICML 2025, ICCV 2025, IJCAI 2025, and AAAI 2025" },
  { tag: "Paper", text: "1 paper accepted to NeurIPS 2024", items: [
      "ChatCam: Empowering Camera Control through Conversational AI" ] },
  { tag: "Paper", text: "3 papers accepted to ECCV 2024", items: [
      "Deceptive-NeRF/3DGS: Diffusion-Generated Pseudo-Observations for High-Quality Sparse-View Reconstruction",
      "Distill Gold from Massive Ores: Bi-level Data Pruning towards Efficient Dataset Distillation",
      "DragVideo: Interactive Drag-style Video Editing" ] },
  { tag: "Paper", text: "3 papers accepted to CVPR 2024", items: [
      "Gear-NeRF: Free-Viewpoint Rendering and Tracking with Motion-aware Spatio-Temporal Sampling",
      "SANeRF-HQ: Segment Anything for NeRF in High Quality",
      "C3Net: Compound Conditioned ControlNet for Multimodal Content Generation" ] }
];
