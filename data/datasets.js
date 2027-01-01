/* ============================================================
   DATASET & BENCHMARK: newest first. Copy a block to the TOP to add one.
   Required:  title, venue, year, authors, summary
   Optional:  image (thumbnail), stats, paper, project, code ("owner/repo"), extra [{label,url}],
              sections (expandable, each shown only if present; see the IDEAL-Bench block below).
   Section types:  { label, list: ["...", "..."] }
                   { label, tables: [{ caption, columns: [...], rows: [[...], ...] }] }
                   { label, figures: [{ image, caption }] }
                   { label, bibtex: "..." }
   Text supports [links](url), **bold**, *italic*.
   ============================================================ */
window.DATASETS = [
  { title: "IDEAL-Bench: Indoor Dataset and Evaluation suite for Analyzing 3D Layout reasoning",
    venue: "arXiv preprint", year: 2026,
    authors: "Yuening Cai, Junwei Zhou, Youran Qu, Yu-Wing Tai",
    summary: "A benchmark that asks vision-language models to recover a complete 3D layout from a single indoor image: the room type and size, and the category, position, size and orientation of every visible object. Predictions are scored with numerical metrics and by re-rendering the scene from the predicted layout. It is built on IDEAL-Scenes, a dataset of 1,000 re-renderable Blender scenes with exact ground truth.",
    image: "datasets/ideal-bench/thumb.jpg",
    stats: [
      { value: "1,000", label: "indoor scenes" },
      { value: "10", label: "room types" },
      { value: "15", label: "VLMs evaluated" },
      { value: "11", label: "metrics, 5 dimensions" },
      { value: "62.1", label: "best overall score (of 100)" }
    ],
    paper: "https://arxiv.org/pdf/2607.03614",   // PDF
    project: "https://ideal3d.github.io/",
    code: "IDEAL3D/IDEAL-Bench",
    extra: [
      { label: "Dataset (Hugging Face)", url: "https://huggingface.co/datasets/IDEAL-Benchmark/IDEAL-Scenes" }
    ],
    sections: [
      { label: "What is inside", list: [
          "**Task.** From one RGB image, a list of candidate object categories and candidate room types, the model outputs structured JSON: room type, room dimensions, and for each object its category, 3D centre, bounding-box size and yaw rotation. No depth, camera parameters or masks are given.",
          "**IDEAL-Scenes.** 1,000 synthetic indoor scenes, 100 for each of 10 room types: bedroom, home studio, living room, kitchen, bathroom, dining room, office, meeting room, classroom and library.",
          "**Each scene is a bundle:** a rendered RGB image, exact ground-truth annotations (GT.json), the native Blender file (scene.blend), an instance segmentation map and scene metadata.",
          "**Generation.** A modified [InfiniGen](https://github.com/princeton-vl/infinigen) pipeline with a single rectangular room, standardized lighting and placement constraints for physical plausibility. Scenes with no visible furniture or with interpenetrating meshes are filtered out.",
          "**Numerical evaluation.** Five dimensions (scene validity, physical plausibility, geometric accuracy, object recognition, grid layout) with 11 metrics, averaged into an overall score out of 100.",
          "**Perceptual evaluation.** Predicted poses replace the ground truth in the Blender scene, which is re-rendered from the original camera, with hallucinated objects shown as red spheres. A Judge VLM (Claude Opus 4.7) scores the result against the reference image." ] },
      { label: "Key findings", list: [
          "**The task is far from solved.** The best model, Gemini 2.5 Pro, scores only 62.1 out of 100.",
          "**Models recognise objects but cannot measure them.** Recognition rate is 70% or higher for every model except the smallest, yet position accuracy within 0.3 m is at most 11.5%, and the leader reaches only 25.5% precision at IoU 0.15.",
          "**Scale is a weak predictor.** Gemma-4-31B-IT ranks third, ahead of much larger open models, and GPT-4o outranks the newer GPT-5.4 numerically.",
          "**Grid scenes expose a blind spot.** Models draw regular rows of desks and chairs but misplace them in the room; grid coverage stays below 30% even for the strongest proprietary models.",
          "**Rankings differ from QA benchmarks.** The top of the ranking agrees with existing spatial benchmarks, but mid-tier models shift. Only 3 to 4 models overlap per benchmark, so this is suggestive.",
          "**The perceptual judge agrees with people.** Judge-VLM scores correlate with human ratings at Spearman ρ = 0.79.",
          "**Two models failed the task.** InternVL3.5-30B-A3B and Janus-Pro-7B did not produce valid, parseable output." ] },
      { label: "Leaderboard", tables: [
          { caption: "Numerical score, top 5 of 13 models that completed the task (all values out of 100; Geo. is the mean of the geometry and grid metrics; PA is position accuracy within 0.3 m)",
            columns: ["Rank", "Model", "Overall", "Geo.", "Recognition", "PA@0.3m"],
            rows: [ ["1", "Gemini 2.5 Pro", "62.1", "40.1", "89.9", "10.8"],
                    ["2", "GPT-4o", "60.4", "35.9", "72.8", "11.5"],
                    ["3", "Gemma-4-31B-IT", "59.7", "35.7", "81.8", "9.8"],
                    ["4", "Claude Sonnet 4.6", "59.2", "34.7", "85.4", "4.9"],
                    ["5", "GPT-5.4", "56.7", "28.4", "82.2", "8.5"] ] },
          { caption: "Perceptual score from the Judge VLM, six top models on 200 scenes (1 to 5 scale)",
            columns: ["Model", "Mean score", "Mean rank", "Top-1 (%)"],
            rows: [ ["Gemini 2.5 Pro", "3.56", "2.40", "41.2"],
                    ["GPT-5.4", "3.49", "2.45", "23.5"],
                    ["Gemma-4-31B-IT", "3.22", "3.26", "11.8"],
                    ["Claude Sonnet 4.6", "3.06", "3.39", "17.6"],
                    ["GPT-4o", "2.78", "4.15", "2.9"],
                    ["Qwen2.5-VL-72B-Instruct", "1.92", "5.39", "2.9"] ] } ] },
      { label: "BibTeX", bibtex: "@misc{cai2026idealbenchindoordatasetevaluation,\n      title={IDEAL-Bench: Indoor Dataset and Evaluation suite for Analyzing 3D Layout reasoning},\n      author={Yuening Cai and Junwei Zhou and Youran Qu and Yu-Wing Tai},\n      year={2026},\n      eprint={2607.03614},\n      archivePrefix={arXiv},\n      primaryClass={cs.CV},\n      url={https://arxiv.org/abs/2607.03614},\n}" }
    ]
  }
];
