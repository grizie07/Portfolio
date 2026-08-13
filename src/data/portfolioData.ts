export interface CaseStudySection {
  title: string;
  content: string;
  bullets?: string[];
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  badge?: string;
  isFlagship: boolean;
  shortDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  architectureNodes?: string[];
  workflowVisual?: string;
  keyFeatures: string[];
  sections: CaseStudySection[];
}

export const PORTFOLIO_DATA = {
  hero: {
    name: "BRASEN GRIZELDA A",
    chip: "SOFTWARE · AI · DATA",
    headline: "I build software, AI systems, and data-driven products.",
    subtext:
      "Final-year B.Tech student in Artificial Intelligence & Data Analytics, focused on software engineering, artificial intelligence, machine learning, and data systems.",
    ctaPrimary: "View My Work",
    ctaSecondary: "Resume",
    quickStats: [
      { label: "Systems Built", value: "07 Projects" },
      { label: "Core Focus", value: "Full Stack & RAG" },
      { label: "Degree Focus", value: "AI & Analytics B.Tech" },
      { label: "Engineering Style", value: "Architecture First" },
    ],
  },
  
  projects: [
    {
      id: "rover",
      number: "01",
      title: "ROVER — Ride · Relocate · Earn",
      category: "Software Engineering · Full Stack · Real-time Systems",
      isFlagship: true,
      shortDescription:
        "A peer-to-peer bike relocation platform with a biker community, connecting bike owners with verified riders for intercity transport.",
      techStack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Socket.IO",
        "Razorpay Escrow",
        "REST API",
        "JWT Auth",
      ],
      githubUrl: "https://github.com/grizie07/Rover",
      liveUrl: undefined,
      architectureNodes: [
        "Mobile App",
        "Backend API Gateway",
        "MongoDB Database",
        "Socket.IO Real-time Service",
        "Payments / AI / Cloud",
        "Admin Dashboard",
      ],
      keyFeatures: [
        "KYC verification system for rider authenticity",
        "Rider discovery engine with proximity filtering",
        "Trust-based profiles with transparent ratings",
        "Razorpay escrow payment holding & disbursement",
        "Live GPS tracking with 10-second heartbeat updates",
        "SOS emergency dispatch notification system",
        "Real-time Socket.IO status updates across clients",
        "AI rider matching based on route & trust score",
        "Fraud-risk detection signals on transactional anomalies",
        "Admin KYC review dashboard & transaction analytics",
      ],
      sections: [
        {
          title: "01 — Overview",
          content:
            "ROVER is an end-to-end peer-to-peer bike relocation ecosystem designed to solve intercity vehicle transit bottleneck. Instead of paying high freight rates, bike owners can list relocation requests and connect with verified, trusted riders traveling along the same route.",
        },
        {
          title: "02 — Problem",
          content:
            "Transporting personal motorcycles across cities in India often involves cumbersome logistics, high costs, and zero real-time visibility. Existing courier services lack trust verification, instant tracking, and secure financial protection for vehicle owners.",
        },
        {
          title: "03 — My Role",
          content:
            "Full Stack Lead Architect — Responsible for designing the core state machine, WebSocket server integration for 10-second GPS telemetry updates, Razorpay escrow webhook pipeline, and the admin verification suite.",
        },
        {
          title: "04 — System Architecture",
          content:
            "ROVER relies on a decoupled event-driven architecture. The client issues WebSocket handshake events to the Socket.IO cluster while standard CRUD operations flow through REST controllers into MongoDB. Payment security is guaranteed via webhook-validated escrow locks.",
          codeSnippet: {
            language: "typescript",
            filename: "rover-telemetry-socket.ts",
            code: `// Live Telemetry Socket Listener with 10s Throttle
io.on("connection", (socket) => {
  socket.on("telemetry:ping", async (payload: TelemetryData) => {
    const verified = await verifyRiderSession(payload.token);
    if (!verified) return socket.emit("error", "Unauthorized telemetry ping");

    // Broadcast location to matched bike owner room
    io.to(\`trip:\${payload.tripId}\`).emit("telemetry:update", {
      latitude: payload.lat,
      longitude: payload.lng,
      timestamp: Date.now(),
      speedKmh: payload.speed
    });
  });
});`,
          },
        },
        {
          title: "05 — Key Features",
          content:
            "Built with security and operational resilience at its core:",
          bullets: [
            "Identity Verification: Aadhaar & Driving License OCR validation pipeline.",
            "Escrow Mechanism: Funds held safely until destination delivery code is matched.",
            "Emergency SOS: Direct triggers broadcasting coordinates to emergency contacts.",
          ],
        },
        {
          title: "06 — Engineering Challenges",
          content:
            "Handling intermittent network coverage during intercity rides was a critical challenge. Implemented client-side offline telemetry buffering with IndexedDB that flushes ordered GPS coordinates when network connectivity resumes.",
        },
        {
          title: "07 — Deployment",
          content:
            "Containerized using Docker, deployed Node.js REST services behind an NGINX reverse proxy with SSL termination, and hosted MongoDB on AWS DocumentDB cluster with auto-scaling replicas.",
        },
        {
          title: "08 — Results",
          content:
            "Achieved real-time synchronization with under 120ms latency for live tracking events and processed automated KYC approval workflows with sub-minute automated checks.",
        },
        {
          title: "09 — What I Learned",
          content:
            "Deepened practical mastery over WebSocket state management, distributed payment webhooks, database transaction isolation levels, and failure-tolerant mobile app communication patterns.",
        },
        {
          title: "10 — GitHub",
          content:
            "Source repository is available on GitHub: https://github.com/grizie07/Rover",
        },
      ],
    },
    {
      id: "rad-pal-qol",
      number: "02",
      title: "RAD-PAL-QOL Study Data System",
      category: "Clinical Data Engineering · Full Stack",
      badge: "FREELANCE PROJECT",
      isFlagship: true,
      shortDescription:
        "A real-world clinical data collection system for palliative care research, digitizing structured medical assessments and exporting research-ready datasets.",
      techStack: [
        "React",
        "Express",
        "MongoDB",
        "JWT Auth",
        "ExcelJS",
        "Tailwind CSS",
        "REST API",
      ],
      githubUrl: undefined,
      liveUrl: undefined,
      architectureNodes: [
        "Patient Intake Wizard",
        "Clinical Form Suite",
        "QLQ-C30 + ESAS Engine",
        "Radiology Inputs",
        "Structured MongoDB Storage",
        "ExcelJS Export Engine",
        "Research Dataset (.xlsx)",
      ],
      workflowVisual:
        "Patient Intake → Clinical Forms → QLQ-C30 + ESAS → Radiology Inputs → Structured Storage → Excel Export → Research Dataset",
      keyFeatures: [
        "Multi-step clinical assessment wizard for rapid bedside data entry",
        "Standardized QLQ-C30 and ESAS palliative score calculators",
        "Interactive body map symptom location & severity logger",
        "Multilingual input UI (English, Hindi, transliteration options)",
        "Automated ExcelJS export producing multi-tab clinical research workbooks",
        "Strict medical data validation & schema enforcement",
        "Audit trail for longitudinal patient follow-up entries",
      ],
      sections: [
        {
          title: "Real-world Problem",
          content:
            "Clinical palliative care research at medical institutes previously suffered from paper-based assessment records, missing longitudinal scores (QLQ-C30 / ESAS), and manual data entry errors into statistical tools.",
        },
        {
          title: "System Design",
          content:
            "Designed a web-based clinical data entry portal tailored for medical staff on tablets and laptops. The architecture prioritizes data validation at form submission and structured document storage in MongoDB.",
        },
        {
          title: "Clinical Workflow Digitization",
          content:
            "Digitized complex standard scales including EORTC QLQ-C30 (Quality of Life) and ESAS (Edmonton Symptom Assessment System) with automatic score aggregation algorithms.",
        },
        {
          title: "Multilingual Data Handling",
          content:
            "Implemented localized UI prompt support allowing clinicians to interview non-English speaking patients directly while standardizing outputs into English research codes.",
        },
        {
          title: "Dataset Engineering & Export Pipeline",
          content:
            "Created an ExcelJS export engine that formats raw database records directly into peer-review compliant, multi-tab Excel sheets with predefined column metadata ready for SPSS and R statistics software.",
          codeSnippet: {
            language: "typescript",
            filename: "exceljs-exporter.ts",
            code: `// Clinical Research Dataset Formatting Engine
export async function generateClinicalDataset(studyId: string) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Patient Assessments");
  
  // Format Header styling for SPSS compatibility
  sheet.columns = [
    { header: "PATIENT_ID", key: "patientId", width: 15 },
    { header: "ESAS_PAIN_SCORE", key: "esasPain", width: 18 },
    { header: "QLQ_GLOBAL_HEALTH", key: "qlqGlobalHealth", width: 22 },
    { header: "RADIOLOGY_CODE", key: "radCode", width: 20 },
  ];

  const records = await Assessment.find({ studyId }).populate("patient");
  records.forEach(r => sheet.addRow(transformForResearch(r)));
  
  return workbook.xlsx.writeBuffer();
}`,
          },
        },
        {
          title: "Challenges",
          content:
            "Ensuring non-technical healthcare workers could navigate dense medical forms with minimal clicks. Solved by implementing dynamic step wizards, pre-filled default values, and touch-friendly visual body maps.",
        },
        {
          title: "Learnings",
          content:
            "Understood the rigorous data accuracy demands of clinical data systems, privacy constraints, audit logging requirement, and the importance of domain-specific data representation.",
        },
        {
          title: "Live Link",
          content: "[DETAIL TO BE ADDED — Internal Institutional Research Network]",
        },
      ],
    },
    {
      id: "elora-ai",
      number: "03",
      title: "AI Study Assistant (Elora-AI)",
      category: "AI Engineering · RAG Systems · Full Stack",
      isFlagship: true,
      shortDescription:
        "An AI system that allows students to upload documents and interact with them using Retrieval-Augmented Generation.",
      techStack: [
        "React",
        "Express",
        "MongoDB",
        "FastAPI",
        "Python",
        "LangChain",
        "Vector Embeddings",
        "RAG Pipeline",
      ],
      githubUrl: "https://github.com/grizie07/Elora-AI",
      liveUrl: undefined,
      architectureNodes: [
        "React Client",
        "Express Backend",
        "MongoDB Database",
        "FastAPI AI Microservice",
        "Embeddings + Vector Store",
        "RAG Query Pipeline",
      ],
      workflowVisual:
        "Upload Document → Chunking → Embeddings → Vector Store → Query → Retrieval → LLM Response",
      keyFeatures: [
        "Multi-format document ingestion (PDF, DOCX, TXT)",
        "Semantic document chunking with configurable overlap",
        "High-dimensional vector embedding store for fast search",
        "Context-aware Retrieval-Augmented Generation Q&A engine",
        "Automated study flashcard generation from document context",
        "Citation mapping referencing exact source page numbers",
        "Secure user authentication and workspace document isolation",
      ],
      sections: [
        {
          title: "Problem",
          content:
            "Students waste hours scanning long academic PDFs and textbooks to find key formulas, answers, and study notes. Generic LLM tools hallucinate details without precise source document context.",
        },
        {
          title: "System Architecture",
          content:
            "Elora-AI uses a dual-service architecture: a Node.js/Express API handling auth, history, and metadata, paired with a high-performance Python FastAPI service managing vector embeddings, chunking, and LLM inference.",
        },
        {
          title: "Document Processing & Chunking",
          content:
            "Uploaded PDF documents are parsed and divided using recursive character text splitters into optimal 500-token chunks with 50-token overlaps to maintain structural semantic continuity.",
        },
        {
          title: "Embeddings & Vector Store",
          content:
            "Chunks are vectorized using OpenAI/HuggingFace embeddings models and indexed in a vector store for low-latency cosine similarity retrieval during user queries.",
          codeSnippet: {
            language: "python",
            filename: "rag_engine.py",
            code: `def query_rag_pipeline(query: str, doc_id: str, top_k: int = 4):
    # Perform vector similarity search with document filter
    relevant_chunks = vector_store.similarity_search(
        query, k=top_k, filter={"doc_id": doc_id}
    )
    context_str = "\\n\\n".join([c.page_content for c in relevant_chunks])
    
    prompt = f"""Use the following retrieved context to answer the student's question accurately.
Context:
{context_str}

Question: {query}
Answer:"""
    return llm.generate(prompt)`,
          },
        },
        {
          title: "RAG Pipeline & Flashcard Generation",
          content:
            "The system constructs context-rich prompt templates fed directly to the LLM, enabling instant context-grounded Q&A as well as automated flashcard summary decks.",
        },
        {
          title: "Security & Isolation",
          content:
            "Vector queries are strictly scoped with metadata filters to ensure users can only retrieve contexts from their own uploaded study documents.",
        },
        {
          title: "Challenges",
          content:
            "Managing large document upload parsing timeouts and eliminating hallucination in technical formulas. Resolved by tuning chunk size parameters and enforcing strict context grounding system prompts.",
        },
        {
          title: "Learnings",
          content:
            "Acquired hands-on expertise in RAG architecture design, vector database indexing, embedding space tuning, and Python microservice integration.",
        },
        {
          title: "GitHub",
          content: "Source repository: https://github.com/grizie07/Elora-AI",
        },
      ],
    },
    {
      id: "skill-chef",
      number: "04",
      title: "Skill Chef",
      category: "Full Stack · AI · Social Platform",
      isFlagship: false,
      shortDescription:
        "A gamified cooking + AI assistant platform featuring XP rewards, recipe generation, reels, community chat, and meal planning.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "AI Recipe API", "Tailwind CSS"],
      githubUrl: undefined,
      liveUrl: undefined,
      keyFeatures: [
        "Gamified XP progression & cooking achievement system",
        "AI-assisted recipe generation based on available pantry ingredients",
        "Short-form cooking reel videos feed & community sharing",
        "Real-time community chat channels for recipe tips",
        "Subscription models & automated weekly meal planning",
      ],
      sections: [
        {
          title: "Overview",
          content:
            "Skill Chef transforms everyday cooking into an engaging, gamified social experience. Users upload what ingredients they have, receive custom AI recipe instructions, earn XP for completing meals, and share short cooking reels.",
        },
        {
          title: "Key Features",
          content: "Includes AI Chef assistant, pantry ingredient matching algorithm, XP reward mechanics, and responsive social reels feed.",
        },
      ],
    },
    {
      id: "credit-card-prediction",
      number: "05",
      title: "Credit Card Approval Prediction",
      category: "Machine Learning · Data",
      isFlagship: false,
      shortDescription:
        "Classification machine learning pipeline evaluating applicant financial metrics to predict credit card approval probability.",
      techStack: ["Python", "Pandas", "Scikit-Learn", "Logistic Regression", "EDA", "Matplotlib"],
      githubUrl: undefined,
      liveUrl: undefined,
      keyFeatures: [
        "Comprehensive Exploratory Data Analysis (EDA) on demographic & financial data",
        "Feature engineering & missing value imputation pipeline",
        "Logistic Regression & decision tree classifier comparison",
        "Evaluation using ROC-AUC, Precision, Recall, and Confusion Matrix metrics",
      ],
      sections: [
        {
          title: "Overview",
          content:
            "Built a supervised machine learning classification pipeline to predict credit card approval risks based on historical financial metrics. Emphasizes clean data preprocessing and rigorous evaluation.",
        },
      ],
    },
    {
      id: "cricket-shot-classification",
      number: "06",
      title: "Cricket Shot Classification",
      category: "Computer Vision · ML",
      isFlagship: false,
      shortDescription:
        "Computer vision pose estimation pipeline analyzing batsman body geometry to classify cricket shot techniques.",
      techStack: ["Python", "OpenCV", "MediaPipe", "Scikit-Learn", "Computer Vision"],
      githubUrl: undefined,
      liveUrl: undefined,
      keyFeatures: [
        "Real-time human pose estimation using MediaPipe landmark extraction",
        "Joint angle calculation & feature extraction from video frames",
        "Computer vision classification pipeline (Cover Drive, Pull Shot, Straight Drive)",
        "Frame-by-frame visual overlay rendering",
      ],
      sections: [
        {
          title: "Overview",
          content:
            "Utilized OpenCV and MediaPipe Pose to track 33 body landmarks, extracting key knee, hip, and elbow angle metrics to classify cricket shots from video streams.",
        },
        {
          title: "Details",
          content: "[DETAIL TO BE ADDED — Code cleanup and sample video dataset processing in progress]",
        },
      ],
    },
    {
      id: "grocery-ecommerce",
      number: "07",
      title: "Grocery eCommerce Platform",
      category: "Full Stack · AI Commerce",
      isFlagship: false,
      shortDescription:
        "Full-stack e-commerce application with separate buyer and seller portals, recurring grocery subscriptions, and OpenAI recommendation assistant.",
      techStack: ["React", "Node.js", "MongoDB", "Express", "OpenAI API", "Stripe"],
      githubUrl: undefined,
      liveUrl: undefined,
      keyFeatures: [
        "Dual user portals: Interactive buyer store & seller management dashboard",
        "AI grocery assistant suggesting recipes and missing basket items",
        "Recurring automated order subscriptions for household essentials",
        "Real-time order tracking & seller analytics dashboard",
      ],
      sections: [
        {
          title: "Overview",
          content:
            "A feature-complete full-stack grocery platform combining AI-driven cart completion recommendations with multi-tenant seller inventory management.",
        },
      ],
    },
  ] as Project[],

  experience: [
    {
      period: "2024 — PRESENT",
      role: "Clinical Data Systems Developer",
      company: "Freelance / Palliative Research Project",
      location: "India",
      type: "Freelance Contract",
      description:
        "Designed and implemented the RAD-PAL-QOL clinical data collection system. Digitized QLQ-C30 & ESAS patient assessment workflows, created custom ExcelJS export pipelines, and delivered structured datasets for medical research.",
      tech: ["React", "Express", "MongoDB", "ExcelJS", "JWT Auth", "Data Pipelines"],
    },
    {
      period: "2023 — 2024",
      role: "AI & Full Stack Systems Developer",
      company: "Academic & Independent Engineering",
      location: "India",
      type: "Project Lead",
      description:
        "Architected and deployed ROVER (P2P real-time bike relocation platform with Socket.IO & Razorpay Escrow) and Elora-AI (FastAPI + LangChain RAG study document service).",
      tech: ["Next.js", "Python", "FastAPI", "RAG", "Vector DB", "Socket.IO", "Docker"],
    },
    {
      period: "2022 — PRESENT",
      role: "B.Tech Student — AI & Data Analytics",
      company: "Undergraduate Degree Program",
      location: "Final Year Student",
      type: "Education",
      description:
        "Specializing in Artificial Intelligence, Machine Learning, Data Structures, Software Engineering, and Database Management Systems.",
      tech: ["Data Structures", "AI/ML", "DBMS", "Statistics", "System Design", "Python/C++"],
    },
  ],

  skills: [
    {
      category: "Software Engineering",
      icon: "Code2",
      description: "Full-stack development, API design, and system architecture",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Node.js",
        "Express",
        "REST APIs",
        "WebSockets (Socket.IO)",
        "System Architecture",
      ],
    },
    {
      category: "AI / ML Engineering",
      icon: "BrainCircuit",
      description: "RAG systems, computer vision, and model integration",
      items: [
        "RAG Architecture",
        "Python",
        "FastAPI",
        "LangChain",
        "Vector Embeddings",
        "OpenCV",
        "MediaPipe",
        "Scikit-Learn",
        "OpenAI API Integration",
      ],
    },
    {
      category: "Data & Databases",
      icon: "Database",
      description: "Data modeling, schema design, and dataset engineering",
      items: [
        "MongoDB",
        "PostgreSQL",
        "Feature Engineering",
        "Exploratory Data Analysis (EDA)",
        "ExcelJS Dataset Exporters",
        "Data Validation Schemas",
        "Data Pipelines",
      ],
    },
    {
      category: "Infrastructure & Tools",
      icon: "Wrench",
      description: "Deployment, authentication, version control, and dev tools",
      items: [
        "Git / GitHub",
        "Docker",
        "Vercel",
        "Postman",
        "JWT Authentication",
        "Razorpay Escrow Integration",
        "Linux CLI",
      ],
    },
  ],

  about: {
    title: "Editorial Bio",
    subtitle: "Calm engineering precision meets intelligent system architecture.",
    paragraphs: [
      "I am Brasen Grizelda A, a final-year B.Tech student specializing in Artificial Intelligence & Data Analytics. My engineering philosophy revolves around building clean, production-grade software, AI pipelines, and data systems that solve real-world operational bottlenecks.",
      "From engineering ROVER — a real-time peer-to-peer vehicle relocation engine with GPS telemetry and escrow payments — to building RAD-PAL-QOL for clinical research and Elora-AI for vector-assisted document retrieval, I prioritize clean architectural boundaries, robust data schemas, and calm UI clarity.",
      "I thrive in Software Engineering (SDE), AI/ML System Development, and Data Engineering roles where technical rigor and end-to-end execution are paramount.",
    ],
  },

  socialLinks: {
    github: "https://github.com/grizie07",
    linkedin: "https://linkedin.com/in/brasen-grizelda",
    email: "brasen.grizelda@gmail.com",
  },
};
