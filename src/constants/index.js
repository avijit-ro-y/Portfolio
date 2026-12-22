const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "Sep 2, 2025",
    title:
      "TypeScript Explained: What It Is, Why It Matters, and How to Master It",
    image: "/images/blog1.png",
    link: "https://jsmastery.com/blog/typescript-explained-what-it-is-why-it-matters-and-how-to-master-it",
  },
  {
    id: 2,
    date: "Aug 28, 2025",
    title: "The Ultimate Guide to Mastering Three.js for 3D Development",
    image: "/images/blog2.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-three-js-for-3d-development",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title: "The Ultimate Guide to Mastering GSAP Animations",
    image: "/images/blog3.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations",
  },
];

const techStack = [
  {
    category: "Languages",
    items: ["Python","C++","Java","SQL"],
  },
  {
    category: "Frontend",
    items: ["React.js","JavaScript"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS","CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js","django","Restapi"],
  },
  {
    category: "Database",
    items: ["MongoDB","PostgreSQL","ChromaDB"],
  },
  {
    category: "AI & ML",
    items: ["NumPy","Pandas","TensorFlow","Scikit-Learn",],
  },
  {
    category: "Gen AI & RAG",
    items: ["LangChain","RAG","NLTK",],
  },
  {
    category: "Computer Vision",
    items: ["CNN","OpenCV",],
  },
  {
    category: "Data Science",
    items: ["Feature Engineering","Data Preprocessing"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/avijit-ro-y",
  },
  {
    id: 2,
    text: "Gmail",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "avijitroy926avijit@gmail.com",
  },
  {
    id: 3,
    text: "Instagram",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://www.instagram.com/avijit__.roy/",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/avijitroy01/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/Avijit-5.jpg",
  },
  {
    id: 2,
    img: "/images/Avijit-8.jpg",
  },
  {
    id: 3,
    img: "/images/Avijit-6.jpg",
  },
  {
    id: 4,
    img: "/images/Avijit-7.jpg",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "RAG",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Retrieval-Augmented Generation",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Built an end-to-end Retrieval-Augmented Generation (RAG) system using Python and Large Language Models.",
            "Implemented document ingestion, preprocessing, chunking, vector embedding generation and semantic search.",
            "Integrated vector database retrieval with Gemini/OpenAI models to generate context-aware responses.",
            "Added evaluation metrics including Faithfulness, Context Precision, Context Recall and Answer Relevancy.",
            "Designed modular architecture with separate ingestion, retrieval and generation pipelines."
          ],
        },
        {
          id: 2,
          name: "GitHub Link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/avijit-ro-y/RAG",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "RAG Gallery",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          images: [
              "/images/RAG-1.png",
              "/images/RAG-2.png",
              "/images/RAG-3.png",
              "/images/RAG-4.png",
              "/images/RAG-5.png",
              "/images/RAG-6.png",
              "/images/RAG-7.png",
              "/images/RAG-8.png",
              "/images/RAG-9.png",
              "/images/RAG-10.png",
          ]
        },
        {
          id: 5,
          name: "Live Link",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "AI Resume Analyzer",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "AI Resume Analyzer Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "AI Resume Analyzer is a smart tool that helps you perfect your resume with instant feedback.",
            "Instead of guessing what recruiters want, you get AI-powered insights on keywords, formatting, and overall impact.",
            "Think of it like having a career coach—pointing out strengths, fixing weaknesses, and boosting your chances of landing interviews.",
            "It's built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
          ],
        },
        {
          id: 2,
          name: "ai-resume-analyzer.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://youtu.be/iYOz165wGkQ?si=R1hs8Legl200m0Cl",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "ai-resume-analyzer.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/project-2.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "MalariaVision",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "MalariaVision.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
          "Developed an AI-powered malaria cell classification system using Deep Learning and Computer Vision.",
          "Used 6,000 microscopic cell images across four classes: RINGS, SCHIZONT, TROPHOZITES, and UNINFECTED1.",
          "Designed a CNN architecture integrated with CBAM (Convolutional Block Attention Module) to capture important features through channel and spatial attention.",
          "Applied Batch Normalization and a Dense layer with 256 features for deep feature extraction.",
          "Experimented with traditional machine learning classifiers, including SVM and Random Forest, using extracted CNN features.",
          "Built a desktop application to classify malaria cell images.",
          ],
        },
        {
          id: 2,
          name: "GitHub Link",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/avijit-ro-y/MalariaVision",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "MalariaVision Gallery",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          images: [
          "/images/MalariaVision1.png",
          "/images/MalariaVision2.png",
          "/images/MalariaVision3.png",
          "/images/MalariaVision4.png",
          "/images/MalariaVision5.png",
          "/images/MalariaVision6.png",
          "/images/MalariaVision7.png",
          "/images/MalariaVision8.png",
          "/images/MalariaVision9.png",
        ],
        },
        {
          id: 5,
          name: "Live Link",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/Avijit.jpg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/Avijit-2.jpg",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/Avijit-3.jpg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/Avijit-4.jpg",
      description: [
        "Hey! This is Avijit👋, a AI enthusiast with hands-on experience in Machine Learning, RAG systems, Data Science, and Full-Stack Development",
        "I specialize in tools and technologies such as Python, C++, React, Node.js, OpenCV, LangChain, XGBoost, TensorFlow, MySQL, Git..",
        "Built impactful projects including an AI-powered RAG Evaluation System, Intellectual Office Assistant (smart attendance and payroll system using facial recognition), Quora Question Pair Duplicate Detection using XGBoost, and Restaurant Management Systems.",
        "I Enjoy solving real-world problems through intelligent and scalable solutions while continuously exploring new technologies and improving my skills 😅",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };