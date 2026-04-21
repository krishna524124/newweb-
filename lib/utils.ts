import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const projects = [
  {
    id: 1,
    title: "Neural Stock Predictor",
    description:
      "LSTM-based deep learning model that forecasts stock price movements using technical indicators and sentiment analysis from financial news feeds.",
    category: "ai",
    icon: "🧠",
    iconBg: "rgba(59,130,246,0.12)",
    iconColor: "#60a5fa",
    stack: ["Python", "TensorFlow", "LSTM", "Pandas", "NLP"],
    demo: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Algorithmic Trading Engine",
    description:
      "Backtested algorithmic trading system implementing mean-reversion and momentum strategies with risk management and portfolio optimization modules.",
    category: "quant",
    icon: "📊",
    iconBg: "rgba(201,168,76,0.12)",
    iconColor: "#c9a84c",
    stack: ["Python", "Backtrader", "NumPy", "Matplotlib"],
    demo: "#",
    github: "#",
  },
  {
    id: 3,
    title: "ESP32 Smart Weather Station",
    description:
      "IoT weather monitoring system using ESP32 with multiple environmental sensors. Real-time data pushed to cloud dashboard with ML anomaly detection.",
    category: "hardware",
    icon: "🔧",
    iconBg: "rgba(34,197,94,0.12)",
    iconColor: "#4ade80",
    stack: ["ESP32", "C++", "MQTT", "Python", "InfluxDB"],
    demo: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Physics Equation Solver AI",
    description:
      "Fine-tuned language model specialized in solving physics problems step-by-step. Trained on curated physics textbooks and problem sets using LoRA adaptation.",
    category: "ai",
    icon: "⚛️",
    iconBg: "rgba(168,85,247,0.12)",
    iconColor: "#c084fc",
    stack: ["PyTorch", "LoRA", "Transformers", "LaTeX"],
    demo: "#",
    github: "#",
  },
  {
    id: 5,
    title: "Raspberry Pi Vision System",
    description:
      "Computer vision pipeline on Raspberry Pi 4 for real-time object detection using TensorFlow Lite. Deployed for agricultural crop monitoring.",
    category: "hardware",
    icon: "🍓",
    iconBg: "rgba(239,68,68,0.12)",
    iconColor: "#f87171",
    stack: ["Raspberry Pi", "TF Lite", "OpenCV", "Python"],
    demo: "#",
    github: "#",
  },
  {
    id: 6,
    title: "ML in Quantitative Finance",
    description:
      "Comprehensive research report analyzing the application of supervised and reinforcement learning methods in portfolio management and risk modelling.",
    category: "research",
    icon: "📄",
    iconBg: "rgba(20,184,166,0.12)",
    iconColor: "#2dd4bf",
    stack: ["LaTeX", "Python", "R", "Statistics"],
    demo: "#",
    github: "#",
  },
  {
    id: 7,
    title: "ML Model Dashboard",
    description:
      "Interactive web dashboard for monitoring ML model performance metrics, drift detection, and real-time inference visualization built with React + FastAPI.",
    category: "web",
    icon: "🌐",
    iconBg: "rgba(59,130,246,0.12)",
    iconColor: "#60a5fa",
    stack: ["React", "FastAPI", "TypeScript", "Plotly"],
    demo: "#",
    github: "#",
  },
  {
    id: 8,
    title: "Options Pricing Engine",
    description:
      "Monte Carlo and Black-Scholes options pricing implementation with Greeks calculation, volatility surface modelling, and risk scenario analysis.",
    category: "quant",
    icon: "💹",
    iconBg: "rgba(201,168,76,0.12)",
    iconColor: "#c9a84c",
    stack: ["Python", "NumPy", "SciPy", "Monte Carlo"],
    demo: "#",
    github: "#",
  },
  {
    id: 9,
    title: "Arduino Robotic Arm",
    description:
      "6-DOF robotic arm controlled via Arduino Mega with servo motors, inverse kinematics solver implemented in Python, and web-based control interface.",
    category: "hardware",
    icon: "🦾",
    iconBg: "rgba(34,197,94,0.12)",
    iconColor: "#4ade80",
    stack: ["Arduino", "Python", "Servo", "Kinematics", "Flask"],
    demo: "#",
    github: "#",
  },
];

export const skills = {
  programming: [
    { name: "Python", level: 95 },
    { name: "JavaScript / TypeScript", level: 78 },
    { name: "SQL", level: 82 },
    { name: "C++ (Arduino/Embedded)", level: 70 },
    { name: "LaTeX", level: 88 },
    { name: "R", level: 72 },
  ],
  aiData: [
    { name: "Machine Learning", level: 90 },
    { name: "Deep Learning / PyTorch", level: 85 },
    { name: "Data Analysis / Pandas", level: 93 },
    { name: "Data Visualization", level: 87 },
    { name: "NLP / LLMs", level: 80 },
    { name: "Computer Vision", level: 75 },
  ],
  hardware: [
    { name: "Arduino", level: 88 },
    { name: "ESP32", level: 82 },
    { name: "Raspberry Pi", level: 79 },
    { name: "Sensor Integration", level: 85 },
    { name: "IoT Protocols (MQTT)", level: 75 },
    { name: "PCB Basics", level: 60 },
  ],
  quant: [
    { name: "Time Series Analysis", level: 87 },
    { name: "Statistical Modelling", level: 90 },
    { name: "Algorithmic Trading", level: 76 },
    { name: "Risk Modelling", level: 81 },
    { name: "Options Pricing", level: 74 },
    { name: "Portfolio Optimization", level: 78 },
  ],
};

export const timeline = [
  {
    year: "2019",
    title: "Physics Begins",
    description:
      "Enrolled in Physics undergraduate program. Fell in love with mathematical modeling, complex systems theory, and the elegance of first-principles thinking.",
  },
  {
    year: "2021",
    title: "First Steps in Python & Data",
    description:
      "Discovered Python during lockdown. Built first data analysis projects — immediately saw the parallel with physics simulations and numerical methods.",
  },
  {
    year: "2022",
    title: "Machine Learning Deep Dive",
    description:
      "Completed multiple ML courses. Built first neural network models. Started applying ML to physics datasets and financial time series analysis.",
  },
  {
    year: "2023",
    title: "Hardware & IoT Exploration",
    description:
      "Started building with Arduino and ESP32. Developed smart sensor systems. Bridged embedded systems with cloud ML pipelines for real-world applications.",
  },
  {
    year: "2024",
    title: "Physics Graduation + AI Focus",
    description:
      "Graduated with BSc Physics. Fully pivoted to AI/Data Science career. Published research reports on ML applications in quantitative finance.",
  },
  {
    year: "2025→",
    title: "Building Toward Founding",
    description:
      "Actively building portfolio of AI, quant, and hardware projects. Laying groundwork for a deep-tech startup. Seeking frontier roles in AI & finance.",
  },
];
