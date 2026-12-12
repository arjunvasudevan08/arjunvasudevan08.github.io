export const profile = {
  name: "Arjun Vasudevan",
  role: "ECE student · Embedded systems explorer",
  location: "Chennai, Tamil Nadu, India",
  institution: "Chennai Institute of Technology (Autonomous)",
  department: "Electronics and Communication Engineering",
  links: {
    github: "https://github.com/arjunvasudevan08",
    linkedin: "https://www.linkedin.com/in/v--arjun-vasudevan",
    email: "arjunvasudev08@gmail.com",
    resume: null,
  },
};

export const projects = [
  {
    number: "01",
    category: "AEROSPACE · HARDWARE",
    title: "Dual-System Active Debris Mitigation",
    subtitle: "1U CubeSat demonstrator",
    description:
      "A bench-scale demonstrator exploring electrodynamic tether (EDT) and micro-ionic thrust concepts for active debris mitigation.",
    status: "BENCH DEMONSTRATOR",
    accent: "ice",
    icon: "orbit",
    highlights: [
      "10 × 10 × 10 cm printed chassis with NEMA 17 stepper and A4988 driver",
      "AWG 36 tether and safe lab Lorentz-drag simulation",
      "Isolated high-voltage boost stage using PC817 optocoupler",
      "ESP32 Wi-Fi telemetry with HX711 load-cell readings",
    ],
    stack: ["ESP32", "NEMA 17", "A4988", "HX711", "PC817"],
  },
  {
    number: "02",
    category: "DRONE · TELEMETRY",
    title: "Drone Telemetry Encryption & Spoof-Detection Node",
    subtitle: "Dual-node ESP32 concept",
    description:
      "A proposed layered defense concept for drone telemetry using position plausibility, authenticated encryption, and replay resistance.",
    status: "PROTOTYPE · FEATURES IN DEVELOPMENT",
    accent: "ember",
    icon: "radar",
    highlights: [
      "Dual ESP32 DevKit V1 nodes with NRF24L01+ PA/LNA radio",
      "NEO-6M GPS module and SSD1306 OLED for telemetry display",
      "Haversine-based coordinate plausibility checks are proposed",
      "AES-128-GCM and monotonic-counter replay protection are planned, not implemented",
    ],
    caveat:
      "Displayed coordinates are simulated. Live GPS and radio packet reception remain under testing; spoof detection, AES-GCM, and replay protection are proposed capabilities, not implemented features.",
    stack: ["ESP32", "NRF24L01+", "NEO-6M", "SSD1306"],
  },
];

export const skillGroups = [
  {
    title: "Hardware & embedded",
    code: "01 / BUILD",
    skills: ["ESP32", "Arduino", "Sensors & instrumentation", "Circuit prototyping", "High-voltage isolation"],
  },
  {
    title: "Protocols & RF",
    code: "02 / CONNECT",
    skills: ["UART", "I²C", "SPI", "Wi-Fi", "2.4 GHz RF systems"],
  },
  {
    title: "Programming & simulation",
    code: "03 / MODEL",
    skills: ["C", "MATLAB", "Embedded C", "Circuit analysis", "System simulation"],
  },
  {
    title: "AI & engineering tools",
    code: "04 / EXPLORE",
    skills: ["Prompt engineering", "GitHub Copilot", "Design thinking", "Technical documentation"],
  },
];

export const certifications = [
  {
    name: "MATLAB Onramp",
    issuer: "MathWorks",
    date: "05 Dec 2026",
    id: null,
    mark: "MW",
    tone: "ice",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco",
    date: "04 Jul 2026",
    id: "b7d4281a-4e5b-44cf-ae57-0030f2dacfcf",
    mark: "C",
    tone: "blue",
  },
  {
    name: "Master in C Programming",
    issuer: "Cogtis / CodeGalatta",
    date: "30 Jun 2026",
    id: "002428",
    mark: "C",
    tone: "ember",
  },
  {
    name: "Intro to Prompt Engineering with GitHub Copilot",
    issuer: "Microsoft / Simplilearn",
    date: "29 Jun 2026",
    id: "10407020",
    mark: "GH",
    tone: "purple",
  },
  {
    name: "Free Embedded Systems Course",
    issuer: "Simplilearn",
    date: "28 Jun 2026",
    id: "10404046",
    mark: "SL",
    tone: "pink",
  },
  {
    name: "AI Appreciate and AI Aware",
    issuer: "Intel & CBSE / Digital India",
    date: "16 Jun 2026",
    id: null,
    mark: "AI",
    tone: "green",
  },
];
