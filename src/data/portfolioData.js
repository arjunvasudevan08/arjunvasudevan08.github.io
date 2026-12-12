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
    status: "BENCH PROTOTYPE · DEVELOPMENT",
    accent: "ice",
    icon: "orbit",
    highlights: [
      "10 × 10 × 10 cm printed chassis with NEMA 17 stepper and A4988 driver",
      "AWG 36 tether and safe lab Lorentz-drag simulation",
      "Isolated high-voltage boost stage using PC817 optocoupler",
      "ESP32 Wi-Fi telemetry with HX711 load-cell readings",
    ],
    detailSections: [
      {
        title: "Problem and design goal",
        items: [
          "A student-scale response to the growing population of inactive satellites and spent rocket stages in low Earth orbit.",
          "Explores propellantless electrodynamic-tether (EDT) drag alongside a micro-ionic-thruster concept in a compact 1U ground demonstrator.",
          "The aim is to investigate deployment mechanics, sensing, control, and telemetry on a lab bench before any flight integration.",
        ],
      },
      {
        title: "1U system architecture",
        items: [
          "A 3D-printed 10 × 10 × 10 cm frame packages the ESP32, deployment mechanism, power electronics, sensing, and thruster mock-up.",
          "A NEMA 17 stepper motor and A4988 driver operate a spool carrying fine AWG 36 enameled-copper wire.",
          "The EDT study uses the Lorentz-force relationship F = I × L × B as its physical basis; the bench setup is a ground simulation, not an orbital test.",
          "The concept includes a micro-ionic thruster mock-up to explore how an active propulsion element could complement the tether system.",
        ],
      },
      {
        title: "Control, sensing, and telemetry",
        items: [
          "An ESP32 is intended to coordinate stepper control, sensor readout, and wireless commands from a Wi-Fi dashboard.",
          "A load cell and HX711 amplifier provide a way to observe small force changes during bench experiments.",
          "A PC817 optocoupler separates control signals from the high-voltage boost stage to reduce electrical-noise coupling into the controller.",
          "The proposed supply options include a 7.4 V 2S battery or a current-limited laboratory supply; supply sag is one of the recorded design concerns.",
        ],
      },
      {
        title: "Validation approach and engineering lessons",
        items: [
          "The design-thinking work prioritizes controlled spool deployment and retraction, then checks sensing and ESP32 telemetry as separate test steps.",
          "Bench-trial notes identify AWG 36 wire snapping or jamming, high-voltage noise resetting the ESP32, and battery-voltage sag as practical issues encountered.",
          "The force signal is expected to be small in a laboratory setup, so load-cell sensitivity and repeatable measurements are key validation challenges.",
          "The 1U volume limit requires careful placement of the motor spool, controller, driver, isolation stage, and thruster mock-up.",
        ],
      },
      {
        title: "Scope and current status",
        items: [
          "This is a ground-based educational demonstrator for exploring mechanisms and instrumentation; it has not demonstrated debris removal or propulsion in orbit.",
          "The reviewed references include the TSS-1R tether experiment, E.T.PACK, and the DESCENT CubeSat mission; their orbital results are background research, not results from this prototype.",
          "Reliable full-length deployment, repeatable force measurements, and end-to-end EMI-safe operation should be treated as validation goals, not assumed outcomes.",
        ],
      },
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
      "Displayed coordinates are simulated, and live GPS/radio reception remain under testing. Haversine spoof detection, AES-128-GCM, and replay protection are proposed only; none is implemented in this prototype.",
    detailSections: [
      {
        title: "Project goal and topology",
        items: [
          "Two ESP32 DevKit V1 boards form separate telemetry transmit and receive nodes, linked with NRF24L01+ PA/LNA radio modules.",
          "The receiver-side prototype combines a NEO-6M GPS module with an SSD1306 128 × 64 OLED to display position information.",
          "The project explores how a future drone telemetry link could identify suspicious position updates and protect messages from tampering or replay.",
        ],
      },
      {
        title: "Wiring and interfaces",
        items: [
          "NEO-6M GPS connects to ESP32 UART2 at 9600 baud: GPS TX to GPIO 16 and GPS RX to GPIO 17.",
          "NRF24L01+ uses SPI: CE GPIO 4, CSN GPIO 5, SCK GPIO 18, MISO GPIO 19, and MOSI GPIO 23.",
          "The OLED uses I²C with SDA GPIO 21, SCL GPIO 22, and the report's 0x3C device address.",
          "These details follow the report's tested sketch wiring. Earlier presentation material lists a different CE pin and a button input; do not combine that alternate pin map with this one.",
        ],
      },
      {
        title: "Radio link configuration",
        items: [
          "The documented NRF24L01+ link uses the 2.4 GHz band, channel 76, and a 250 kbps data rate.",
          "The sketch configuration specifies the five-byte address DRONE, 16-bit CRC, automatic acknowledgements/retries, and the radio's 32-byte maximum payload.",
          "PA/LNA modules need a stable, regulated 3.3 V supply; the report recommends placing a 10–100 µF capacitor close to the radio module.",
        ],
      },
      {
        title: "Current prototype and test status",
        items: [
          "The OLED display is working and the NRF24L01+ modules initialize in the current prototype.",
          "Coordinates currently shown are simulated as small offsets near Chennai Institute of Technology in Kundrathur, approximately once per second; they are not GPS fixes.",
          "Live NEO-6M reception and end-to-end NRF24L01+ packet reception remain under testing, so live telemetry delivery has not been demonstrated.",
        ],
      },
      {
        title: "Planned protection layers",
        items: [
          "A Haversine-based plausibility check is proposed to flag implausible position changes; this spoof-detection logic is not implemented.",
          "AES-128-GCM authenticated encryption and monotonic-counter replay protection are planned work, not capabilities of the current demo.",
          "The report does not establish a measured radio range, delivery rate, latency, or security-test result.",
        ],
      },
      {
        title: "Integration notes and limits",
        items: [
          "The radio's 32-byte payload limit constrains how telemetry messages can be framed.",
          "Separate power and signal-integrity checks matter: the PA/LNA radio needs a stable 3.3 V rail and local decoupling.",
          "This is an educational prototype, not a certified or production-ready drone security system; planned protections require implementation and testing before any security claims.",
        ],
      },
    ],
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
    images: [
      { src: "/assets/certificates/matlab-onramp.jpg", label: "MATLAB Onramp certificate" },
    ],
  },
  {
    name: "Networking Basics",
    issuer: "Cisco",
    date: "04 Jul 2026",
    id: "b7d4281a-4e5b-44cf-ae57-0030f2dacfcf",
    mark: "C",
    tone: "blue",
    images: [
      { src: "/assets/certificates/networking-basics.jpg", label: "Cisco Networking Basics certificate" },
    ],
  },
  {
    name: "Master in C Programming",
    issuer: "Cogtis / CodeGalatta",
    date: "30 Jun 2026",
    id: "002428",
    mark: "C",
    tone: "ember",
    images: [
      { src: "/assets/certificates/master-c-programming.png", label: "Master in C Programming certificate" },
    ],
  },
  {
    name: "Intro to Prompt Engineering with GitHub Copilot",
    issuer: "Microsoft / Simplilearn",
    date: "29 Jun 2026",
    id: "10407020",
    mark: "GH",
    tone: "purple",
    images: [
      { src: "/assets/certificates/prompt-engineering.jpg", label: "Introduction to Prompt Engineering with GitHub Copilot certificate" },
    ],
  },
  {
    name: "Embedded Systems Course",
    issuer: "Simplilearn",
    date: "28 Jun 2026",
    id: "10404046",
    mark: "SL",
    tone: "pink",
    images: [
      { src: "/assets/certificates/embedded-systems.jpg", label: "Embedded Systems Course certificate" },
    ],
  },
  {
    name: "AI Appreciate and AI Aware",
    issuer: "Intel & CBSE / Digital India",
    date: "16 Jun 2026",
    id: null,
    mark: "AI",
    tone: "green",
    images: [
      { src: "/assets/certificates/ai-appreciate.png", label: "AI Appreciate certificate" },
      { src: "/assets/certificates/ai-aware.png", label: "AI Aware certificate" },
    ],
  },
];
