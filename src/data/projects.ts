export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  images: string[];
}

export const projects: Project[] = [
  {
    id: "arcade-atlas",
    title: "Harmonia",
    description:
      "Harmonia is a digital health platform that integrates telehealth, wellness data, and community care into a unified experience. It enables patients, practitioners, and organizations to securely share biometric data, track holistic progress, and coordinate care through one interface. Designed for accessibility and trust, Harmonia connects modern healthcare with human-centered design.",
    tags: ["Node.JS", "React", "Typescript", "PostgreSQL"],
    githubUrl: "https://github.com/jxeer/Harmonia",
    images: ["@assets/harmonia-screenshot.png"],
  },
  {
    id: "weather-track",
    title: "Mattereum",
    description:
      "Mattereum is a blockchain-based platform that connects physical assets to digital legal identities, enabling secure ownership, transfer, and provenance verification on-chain. It provides smart contracts that embed real-world legal enforceability into digital transactions. By bridging law and technology, Mattereum helps create a trusted infrastructure for trade in both physical and digital economies.",
    tags: ["Typescript", "GitLab CI/CD", "Solidity", "MySQL", "Node.JS"],
    githubUrl: "https://github.com/mattereum",
    images: ["project-desktop-1", "project-desktop-2"],
  },
  {
    id: "chat",
    title: "Coral8",
    description:
      "Coral8 is a system that records and verifies real-world cultural work, like teaching, art, or community care. It collects proof of this work and sends it to the blockchain so people can earn Cowrie Coins for their contributions. In short, Coral8 connects human effort to digital value, making sure respect and cultural labor are recognized and rewarded fairly.",
    tags: ["Node.JS", "React", "Tailwind CSS", "Typescript"],
    githubUrl: "https://github.com/jxeer/Coral8",
    images: ["project-desktop-3", "project-desktop-4"],
  },
  {
    id: "capitalops",
    title: "CapitalOps",
    description:
      "CapitalOps is an all-in-one project management platform for commercial real estate projects. It brings developers, investors, contractors, and managers into one shared workspace to handle fundraising, track project progress, and streamline communication—replacing messy spreadsheets and endless email chains with real-time dashboards and secure file sharing.",
    tags: ["React", "TypeScript", "Vite", "Flask", "PostgreSQL"],
    githubUrl: "https://github.com/jxeer/capitalOps-API",
    images: [],
  },
  {
    id: "ia-systems",
    title: "IA Systems",
    description:
      "IA Systems is a promotional website built for an aerospace and intelligence company serving government and infrastructure clients. Designed with a sleek, tactical dark-mode look, it uses smooth scroll animations and interactive visuals to showcase the company's capabilities across defense, disaster response, and critical infrastructure.",
    tags: ["React", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/jxeer/ia-systems",
    images: [],
  },
  {
    id: "briefline",
    title: "Briefline",
    description:
      "Briefline is a productivity app that turns messy meeting notes into clear, assigned action items—without needing an awkward AI bot to join your calls. Users can quickly review tasks, assign them to teammates from a saved directory, and send personalized summaries straight to Slack or email.",
    tags: ["React", "TypeScript", "Node.JS", "Slack API"],
    githubUrl: "https://github.com/jxeer/briefline",
    images: ["@assets/briefline.png"],
  },
  {
    id: "somnara",
    title: "Somnara",
    description:
      "Somnara is a dark, glassmorphic sleep quality journal and pattern-analysis web app. Users can log nightly sleep timing, subjective quality, morning readiness, onset latency, awakenings, notes, and eight pre-sleep habits. From those logs, Somnara computes weekly summaries that isolate how specific habits affect sleep quality.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Data Visualization"],
    githubUrl: "https://github.com/jxeer/somnara.git",
    images: ["@assets/somnara.png"],
  },
  {
    id: "adelana",
    title: "Adelana Gallery",
    description:
      "Adelana is an immersive online gallery for a mixed-media artist, designed to feel less like a storefront and more like stepping into the studio. Visitors browse a curated collection of pieces while ambient background music sets a calm, reflective tone. A built-in virtual concierge chatbot invites guests into conversation with each work—discussing symbolism, technique, materials, and the artist's process and intentions—turning the gallery into a quiet, personal dialogue between viewer, art, and maker.",
    tags: ["React", "TypeScript", "AI Chatbot", "Audio"],
    githubUrl: "https://github.com/jxeer/adelana-art",
    images: ["@assets/adelana.png"],
  },
];
