/** Research topics the matcher understands, with the phrases that signal each one in a CV. */
export interface Topic {
  id: string;
  label: string;
  phrases: string[];
}

export const TOPICS: Topic[] = [
  { id: "ml", label: "Machine learning", phrases: ["machine learning", "ml", "scikit-learn", "sklearn", "xgboost", "random forest", "supervised learning", "classification model"] },
  { id: "dl", label: "Deep learning", phrases: ["deep learning", "neural network", "neural networks", "pytorch", "tensorflow", "keras", "cnn", "transformer", "transformers"] },
  { id: "nlp", label: "Natural language processing", phrases: ["natural language processing", "nlp", "language model", "language models", "llm", "llms", "text classification", "sentiment analysis", "named entity", "rag", "retrieval-augmented", "hugging face", "huggingface", "chatbot"] },
  { id: "cv", label: "Computer vision", phrases: ["computer vision", "image classification", "object detection", "image segmentation", "opencv", "yolo", "medical imaging"] },
  { id: "rl", label: "Reinforcement learning", phrases: ["reinforcement learning", "q-learning", "policy gradient", "multi-agent"] },
  { id: "robotics", label: "Robotics", phrases: ["robotics", "robot", "robots", "ros", "slam", "motion planning", "autonomous vehicles", "drones"] },
  { id: "data", label: "Data science", phrases: ["data science", "data analysis", "pandas", "data visualization", "power bi", "tableau", "etl", "data pipeline", "data pipelines", "big data", "spark"] },
  { id: "stats", label: "Statistics", phrases: ["statistics", "statistical", "bayesian", "regression", "causal inference", "time series", "hypothesis testing"] },
  { id: "hci", label: "Human-computer interaction", phrases: ["human-computer interaction", "hci", "user study", "user studies", "usability", "ux research", "accessibility", "interaction design"] },
  { id: "security", label: "Cybersecurity", phrases: ["cybersecurity", "security", "penetration testing", "malware", "intrusion detection", "vulnerability", "network security"] },
  { id: "crypto", label: "Cryptography", phrases: ["cryptography", "encryption", "zero-knowledge", "homomorphic"] },
  { id: "networks", label: "Computer networks", phrases: ["computer networks", "networking", "5g", "wireless", "sdn", "tcp/ip", "network protocols"] },
  { id: "distributed", label: "Distributed & cloud systems", phrases: ["distributed systems", "cloud computing", "kubernetes", "docker", "microservices", "aws", "azure", "gcp", "serverless", "devops"] },
  { id: "db", label: "Databases", phrases: ["databases", "database", "sql", "postgresql", "mysql", "mongodb", "query optimization", "data management"] },
  { id: "se", label: "Software engineering", phrases: ["software engineering", "software testing", "unit testing", "ci/cd", "code review", "program analysis", "refactoring", "agile"] },
  { id: "pl", label: "Programming languages & compilers", phrases: ["programming languages", "compiler", "compilers", "type systems", "static analysis", "llvm", "assembly", "nasm"] },
  { id: "theory", label: "Algorithms & theory", phrases: ["algorithms", "algorithm design", "complexity theory", "graph theory", "combinatorics", "data structures"] },
  { id: "optim", label: "Optimization", phrases: ["optimization", "optimisation", "operations research", "linear programming", "scheduling", "metaheuristics"] },
  { id: "quantum", label: "Quantum computing", phrases: ["quantum computing", "quantum", "qiskit", "quantum algorithms"] },
  { id: "bio", label: "Bioinformatics", phrases: ["bioinformatics", "genomics", "protein", "computational biology", "sequencing"] },
  { id: "health", label: "AI for healthcare", phrases: ["healthcare", "clinical", "medical", "health informatics", "patient", "ehr"] },
  { id: "climate", label: "Climate & sustainability", phrases: ["climate", "sustainability", "sustainable", "carbon", "renewable", "environmental"] },
  { id: "energy", label: "Energy systems", phrases: ["energy systems", "smart grid", "power systems", "battery", "solar", "energy forecasting"] },
  { id: "iot", label: "Embedded systems & IoT", phrases: ["embedded systems", "embedded", "iot", "internet of things", "arduino", "raspberry pi", "microcontroller", "fpga", "sensor", "sensors"] },
  { id: "graphics", label: "Graphics, AR & VR", phrases: ["computer graphics", "rendering", "augmented reality", "virtual reality", "ar/vr", "unity", "unreal", "3d"] },
  { id: "edtech", label: "Educational technology", phrases: ["educational technology", "edtech", "e-learning", "learning analytics", "intelligent tutoring", "mooc"] },
  { id: "fintech", label: "FinTech", phrases: ["fintech", "finance", "financial", "trading", "credit risk", "fraud detection", "invoice", "invoices"] },
  { id: "blockchain", label: "Blockchain", phrases: ["blockchain", "smart contract", "smart contracts", "ethereum", "web3"] },
  { id: "signal", label: "Signal processing", phrases: ["signal processing", "audio processing", "speech recognition", "dsp", "speech"] },
  { id: "web", label: "Web & mobile development", phrases: ["web development", "react", "next.js", "node.js", "javascript", "typescript", "mobile app", "android", "ios", "flutter", "react native"] },
  { id: "agents", label: "AI agents & automation", phrases: ["ai agent", "ai agents", "agentic", "langchain", "langgraph", "automation", "workflow automation", "web scraping", "playwright"] },
];

export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]));

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// One regex per topic. Letters/digits on either side mean it's part of a bigger word ("ml" in "html").
const MATCHERS = TOPICS.map((t) => ({
  id: t.id,
  regex: new RegExp(`(?<![\\p{L}\\p{N}])(?:${t.phrases.map(escape).join("|")})(?![\\p{L}\\p{N}])`, "giu"),
}));

/** Counts how often each topic is mentioned in the text. */
export function extractTopics(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  const clean = text.replace(/\s+/g, " ");
  for (const { id, regex } of MATCHERS) {
    const hits = clean.match(regex)?.length ?? 0;
    if (hits) counts.set(id, hits);
  }
  return counts;
}
