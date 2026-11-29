import type { Supervisor } from "./types";

/**
 * Sample directory. Every person, university and email address here is fictional.
 * Replace this list with real, public faculty data for your target universities.
 */
export const SUPERVISORS: Supervisor[] = [
  {
    id: "s01", name: "Dr. Amara Okafor", title: "Associate Professor", university: "Northbridge University",
    department: "Computer Science", city: "Northbridge", country: "United Kingdom", email: "a.okafor@northbridge.example",
    topics: ["nlp", "dl", "health"], bio: "Builds language models that read clinical notes and flag risks earlier.",
    recentWork: { title: "Small language models for discharge-summary triage", year: 2026 }, openings: ["PhD", "Master's thesis"],
  },
  {
    id: "s02", name: "Prof. Lukas Brandt", title: "Professor", university: "Technical University of Rheinfeld",
    department: "Informatics", city: "Rheinfeld", country: "Germany", email: "brandt@tu-rheinfeld.example",
    topics: ["robotics", "rl", "cv"], bio: "Teaches robots to pick up unfamiliar objects with as few demonstrations as possible.",
    recentWork: { title: "Few-shot grasping with simulated curricula", year: 2025 }, openings: ["PhD", "Research assistant"],
  },
  {
    id: "s03", name: "Dr. Mei Lin Tan", title: "Assistant Professor", university: "Lakeside Institute of Technology",
    department: "Data Science", city: "Lakeside", country: "Singapore", email: "meilin.tan@lit.example",
    topics: ["data", "stats", "climate"], bio: "Uses satellite and sensor data to model urban heat and flood risk.",
    recentWork: { title: "Street-level heat maps from open sensor networks", year: 2026 }, openings: ["Master's thesis", "Internship"],
  },
  {
    id: "s04", name: "Dr. Rafael Duarte", title: "Senior Lecturer", university: "University of Costa Verde",
    department: "Software Engineering", city: "Porto Alto", country: "Portugal", email: "rduarte@ucv.example",
    topics: ["se", "agents", "pl"], bio: "Studies how AI coding assistants change testing and code review in real teams.",
    recentWork: { title: "What reviewers miss in AI-written pull requests", year: 2026 }, openings: ["PhD", "Master's thesis", "Research assistant"],
  },
  {
    id: "s05", name: "Prof. Ingrid Solberg", title: "Professor", university: "Fjordhavn University",
    department: "Electrical Engineering", city: "Fjordhavn", country: "Norway", email: "ingrid.solberg@fjordhavn.example",
    topics: ["energy", "optim", "ml"], bio: "Forecasts and schedules renewable energy on regional grids.",
    recentWork: { title: "Probabilistic wind forecasts for day-ahead dispatch", year: 2025 }, openings: ["PhD"],
  },
  {
    id: "s06", name: "Dr. Kwame Mensah", title: "Associate Professor", university: "Northbridge University",
    department: "Cyber Security", city: "Northbridge", country: "United Kingdom", email: "k.mensah@northbridge.example",
    topics: ["security", "ml", "networks"], bio: "Detects intrusions in enterprise networks using graph learning.",
    recentWork: { title: "Graph neural networks for lateral-movement detection", year: 2026 }, openings: ["PhD", "Research assistant"],
  },
  {
    id: "s07", name: "Dr. Sofia Marchetti", title: "Assistant Professor", university: "Politecnico di Valmonte",
    department: "Interaction Design", city: "Valmonte", country: "Italy", email: "s.marchetti@polivalmonte.example",
    topics: ["hci", "graphics", "edtech"], bio: "Designs AR tools that help students learn anatomy and engineering hands-on.",
    recentWork: { title: "Mixed-reality labs for first-year engineering", year: 2025 }, openings: ["Master's thesis", "Internship"],
  },
  {
    id: "s08", name: "Prof. Hiroshi Nakamura", title: "Professor", university: "Kansai Institute of Science",
    department: "Information Science", city: "Kobe", country: "Japan", email: "nakamura@kis.example",
    topics: ["quantum", "theory", "optim"], bio: "Designs quantum algorithms for scheduling and routing problems.",
    recentWork: { title: "QAOA variants for vehicle routing on noisy hardware", year: 2026 }, openings: ["PhD"],
  },
  {
    id: "s09", name: "Dr. Elena Petrova", title: "Lecturer", university: "Baltic Technical University",
    department: "Computer Engineering", city: "Klaipeda", country: "Lithuania", email: "e.petrova@btu.example",
    topics: ["iot", "signal", "dl"], bio: "Runs neural networks on tiny microcontrollers for predictive maintenance.",
    recentWork: { title: "TinyML vibration models for factory motors", year: 2025 }, openings: ["Master's thesis", "Research assistant", "Internship"],
  },
  {
    id: "s10", name: "Dr. Omar Haddad", title: "Associate Professor", university: "Gulf Coast University",
    department: "Finance & Computing", city: "Doha", country: "Qatar", email: "ohaddad@gcu.example",
    topics: ["fintech", "nlp", "agents"], bio: "Automates finance back-office work with document AI and LLM agents.",
    recentWork: { title: "Auditable LLM pipelines for invoice reconciliation", year: 2026 }, openings: ["PhD", "Research assistant"],
  },
  {
    id: "s11", name: "Prof. Claire Dubois", title: "Professor", university: "Université de Montclair",
    department: "Bioinformatics", city: "Montclair", country: "France", email: "claire.dubois@umontclair.example",
    topics: ["bio", "dl", "stats"], bio: "Predicts protein function from sequence with deep learning.",
    recentWork: { title: "Protein language models for rare-disease variants", year: 2025 }, openings: ["PhD", "Master's thesis"],
  },
  {
    id: "s12", name: "Dr. Daniel Weiss", title: "Assistant Professor", university: "Technical University of Rheinfeld",
    department: "Distributed Systems", city: "Rheinfeld", country: "Germany", email: "weiss@tu-rheinfeld.example",
    topics: ["distributed", "db", "se"], bio: "Makes cloud databases cheaper and faster to operate at scale.",
    recentWork: { title: "Cost-aware autoscaling for serverless databases", year: 2026 }, openings: ["PhD", "Master's thesis", "Internship"],
  },
  {
    id: "s13", name: "Dr. Priya Raman", title: "Associate Professor", university: "Lakeside Institute of Technology",
    department: "Artificial Intelligence", city: "Lakeside", country: "Singapore", email: "priya.raman@lit.example",
    topics: ["nlp", "agents", "edtech"], bio: "Builds AI tutors that explain their reasoning to students.",
    recentWork: { title: "Retrieval-grounded tutoring agents for programming courses", year: 2026 }, openings: ["PhD", "Research assistant"],
  },
  {
    id: "s14", name: "Prof. Mateo Álvarez", title: "Professor", university: "Universidad del Sol",
    department: "Computer Vision", city: "Sevilla Nueva", country: "Spain", email: "malvarez@udelsol.example",
    topics: ["cv", "health", "dl"], bio: "Analyses medical images to support radiologists in under-staffed hospitals.",
    recentWork: { title: "Label-efficient chest X-ray screening", year: 2025 }, openings: ["PhD", "Master's thesis"],
  },
  {
    id: "s15", name: "Dr. Hannah Kowalski", title: "Lecturer", university: "Vistula University of Technology",
    department: "Cryptography", city: "Vistula", country: "Poland", email: "h.kowalski@vut.example",
    topics: ["crypto", "blockchain", "security"], bio: "Works on privacy-preserving payments and zero-knowledge proofs.",
    recentWork: { title: "Practical zero-knowledge proofs for payroll audits", year: 2026 }, openings: ["PhD", "Internship"],
  },
  {
    id: "s16", name: "Dr. Samuel Adeyemi", title: "Assistant Professor", university: "Fjordhavn University",
    department: "Computer Science", city: "Fjordhavn", country: "Norway", email: "samuel.adeyemi@fjordhavn.example",
    topics: ["web", "hci", "distributed"], bio: "Builds accessible, offline-first web and mobile apps for low-bandwidth regions.",
    recentWork: { title: "Sync protocols for offline-first mobile health apps", year: 2025 }, openings: ["Master's thesis", "Research assistant", "Internship"],
  },
  {
    id: "s17", name: "Prof. Yara Haddad-Lopez", title: "Professor", university: "Gulf Coast University",
    department: "Signal Processing", city: "Doha", country: "Qatar", email: "yhlopez@gcu.example",
    topics: ["signal", "nlp", "dl"], bio: "Speech recognition for low-resource languages and dialects.",
    recentWork: { title: "Dialect-robust speech recognition with self-supervision", year: 2026 }, openings: ["PhD", "Research assistant"],
  },
  {
    id: "s18", name: "Dr. Tobias Lindqvist", title: "Associate Professor", university: "Baltic Technical University",
    department: "Algorithms", city: "Klaipeda", country: "Lithuania", email: "t.lindqvist@btu.example",
    topics: ["theory", "optim", "pl"], bio: "Fast exact algorithms for scheduling and puzzles, from SAT solvers to hand-tuned assembly.",
    recentWork: { title: "Constraint propagation at the speed of SIMD", year: 2025 }, openings: ["PhD", "Master's thesis"],
  },
];
