/* ============================================================
   TEACHING: newest first. Copy a block to the TOP for a new course.
     code, title, term   (required)
     url          course page
     instructors  co-instructors (optional)
     image        thumbnail (optional)
     links        [{label,url}]  extra links (optional)
     extrasTitle + extras   expandable list, e.g. student presentations (optional)
   ============================================================ */
window.COURSES = [
  { code: "CS 78/278", title: "Deep Learning", term: "Winter 2026",
    url: "https://canvas.dartmouth.edu/courses/83911", image: "teaching/DL_courseimage.png" },

  { code: "CS 83/183", title: "Computer Vision", term: "Spring 2026",
    url: "https://canvas.dartmouth.edu/courses/78737", image: "teaching/CV_courseimage.jpg" },

  { code: "CS 89/189", title: "Visual Computing Seminar", term: "Fall 2025, Winter 2026, Spring 2026",
    instructors: "Wojciech Jarosz and Adithya Pediredla",
    url: "https://canvas.dartmouth.edu/courses/76434", image: "teaching/VCL.jpg" },

  { code: "CS 83/183", title: "Computer Vision", term: "Spring 2025",
    url: "https://canvas.dartmouth.edu/courses/71488", image: "teaching/CV_courseimage.jpg" },

  { code: "CS 89/189", title: "Multi-modalities Generative AI", term: "Fall 2024",
    url: "https://canvas.dartmouth.edu/courses/67449", image: "teaching/GenAI-SP24.png",
    extrasTitle: "5-minute student presentations",
    extras: [
      { label: "NLP", links: [
        { text: "InstructBLIP", url: "https://youtu.be/GMyS3SRgwxw" }, { text: "One Embedder", url: "https://youtu.be/9mJk4FOdslw" },
        { text: "Progress Measures", url: "https://youtu.be/ILZoAYgMWW0" } ] },
      { label: "Vision", links: [
        { text: "InstantMesh", url: "https://youtu.be/Vb1uNmaZA94" }, { text: "OctFusion", url: "https://youtu.be/44BGA-crFe0" },
        { text: "Point-E", url: "https://youtu.be/br-CTeCdTHI" }, { text: "Shap-E", url: "https://youtu.be/JIRvfMvZdlE" },
        { text: "HQ-SAM", url: "https://youtu.be/956pXKjj9Yc" }, { text: "SAM 2", url: "https://youtu.be/w29ObBtYUgQ" },
        { text: "Diffusion Transformer", url: "https://youtu.be/5Ap6XMxbrJQ" }, { text: "ModelScopeT2V", url: "https://youtu.be/ETrfs7pk968" },
        { text: "EmotionCLIP", url: "https://youtu.be/5h4j23DTbwI" } ] },
      { label: "Audio", links: [
        { text: "MambaFoley", url: "https://youtu.be/_-Z4jpW7QlU" }, { text: "Make-An-Audio", url: "https://youtu.be/XKrPfVcGggI" } ] },
      { label: "Architecture and PEFT", links: [
        { text: "Llama-Adapter", url: "https://youtu.be/go-oWBTi90M" }, { text: "Gemma2", url: "https://youtu.be/om3HgeD0iLw" },
        { text: "MiniLLM", url: "https://youtu.be/1X6z0eJ0Sjg" } ] }
    ] },

  { code: "CS 89/189", title: "Multi-modalities Generative AI", term: "Spring 2024",
    url: "https://canvas.dartmouth.edu/courses/65015", image: "teaching/GenAI-SP24.png",
    extrasTitle: "5-minute student presentations",
    extras: [
      { label: "NLP", links: [
        { text: "AutoCoT", url: "https://youtu.be/CQPsx3dot0g" }, { text: "ReAct", url: "https://youtu.be/idCa_65BJxw" },
        { text: "AlphaGeometry", url: "https://youtu.be/__X3-Lm-dAo" } ] },
      { label: "Vision", links: [
        { text: "Segment Anything Model", url: "https://youtu.be/WkqUN74hRVM" }, { text: "CodeFormer", url: "https://youtu.be/72XrFzZXkNc" },
        { text: "AnimateDiff", url: "https://youtu.be/qQ_2TMhmS_U" }, { text: "An Image is Worth One Word", url: "https://youtu.be/TGYgqdvA2iE" },
        { text: "Human Action Synthesis", url: "https://youtu.be/65_4SrQxcxQ" } ] },
      { label: "Audio", links: [ { text: "Whisper", url: "https://youtu.be/wRK0afIX9LU" } ] },
      { label: "Architecture and PEFT", links: [
        { text: "QLoRA", url: "https://youtu.be/kyxy74Y0H7Y" }, { text: "Mamba", url: "https://youtu.be/8cZ_opAEfuw" },
        { text: "Mamba (cont'd)", url: "https://youtu.be/tR2bpkOW2M0" } ] }
    ] },

  { code: "CS 77/277", title: "Computer Graphics", term: "Winter 2024",
    url: "https://canvas.dartmouth.edu/courses/62715", image: "teaching/CG-WI24.png",
    links: [ { label: "YouTube", url: "https://youtu.be/Q-418M72qHE" } ] }
];
