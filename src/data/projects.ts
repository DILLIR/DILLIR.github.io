import type { WorkSlug } from './work';

export type ProjectSection = {
  title: string;
  technologies: string;
  paragraphs: string[];
  resource?: { label: string; href: string };
};

export type ProjectDetails = {
  intro?: string;
  bullets?: string[];
  image?: { file: string; alt: string };
  sections: ProjectSection[];
};

export const projectDetails = {
  'ai-agents': {
    bullets: [
      'I build MCP servers, context pipelines and autonomous Ralph loops. I compare agent harnesses for speed and accuracy when writing and testing code.',
      'My personal agent runs on a private server with persistent memory and tool integrations.',
    ],
    sections: [
      {
        title: 'Dungeons & Dragons assistant',
        technologies: 'Amazon Bedrock  ·  Strands Agents  ·  RAG  ·  MCP  ·  AWS',
        paragraphs: [
          'I built and deployed a game assistant on AWS. It retrieves relevant material with RAG and calls tools through MCP to answer questions during play.',
        ],
      },
      {
        title: 'Project planning agent',
        technologies: 'Custom RAG pipeline  ·  Context engineering  ·  Agent tools',
        paragraphs: [
          'I built an agent that reads uploaded project files and specifications. It compares alternatives against my criteria and recommends a plan.',
        ],
      },
      {
        title: 'Personal AI agent',
        technologies: 'Persistent memory  ·  Private integrations  ·  Tailscale',
        paragraphs: [
          'I can pick up where I left off across sessions. The agent connects to my tools over a private network, and its dedicated server has no direct public access.',
        ],
      },
    ],
  },
  'aws-deployment': {
    bullets: [
      'Currently, I’m preparing for the AWS Certified Developer – Associate exam by deploying, monitoring and tracing my own applications on AWS.',
      'I package services with Docker, deploy them to AWS and manage them with Kubernetes.',
    ],
    sections: [
      {
        title: 'AWS Certified Developer – Associate',
        technologies: 'Exam preparation  ·  Hands-on AWS deployments',
        paragraphs: [
          'I use my own applications as practice for the exam. When a request is slow, I follow its trace to see which service took the most time.',
        ],
        resource: {
          label: 'AWS certification details',
          href: 'https://aws.amazon.com/certification/certified-developer-associate/',
        },
      },
      {
        title: 'Application monitoring at Everlution',
        technologies: 'AWS Regions  ·  Application monitoring  ·  Distributed tracing',
        paragraphs: [
          'At Everlution Software, I monitored applications running on AWS. I used traces to investigate individual requests and configured AWS Regions for the applications.',
        ],
      },
    ],
  },
  cybersecurity: {
    sections: [
      {
        title: 'Cybersecurity course',
        technologies: 'Threat analysis  ·  Penetration testing  ·  Security governance',
        paragraphs: [
          'I took a university course with Milan Pikula, director of SK-CERT. We covered security threats, penetration testing, exploits and security governance.',
        ],
      },
      {
        title: 'CyberGame Slovakia',
        technologies: 'Capture the flag  ·  Cybersecurity challenges',
        paragraphs: [
          'I finished 23rd, placing in Slovakia’s top 3%. Each spring, CyberGame brings players together to solve cybersecurity challenges and capture flags.',
        ],
        resource: {
          label: 'Visit CyberGame',
          href: 'https://www.cybergame.sk/',
        },
      },
    ],
  },
  'web-applications': {
    intro:
      'I use React and TypeScript for the frontend. On the backend, I build APIs with Python or Node.js and work with GraphQL.',
    image: {
      file: 'card-reader.svg',
      alt: 'Pixel illustration of a contactless ISIC card reader',
    },
    sections: [
      {
        title: 'ISIC Attendance',
        technologies: 'ISIC card reader  ·  MQTT  ·  HTTP  ·  Web dashboard',
        paragraphs: [
          'My team built a class attendance system around a physical ISIC card reader. I was responsible for both the frontend and the backend.',
          'The reader sends scans over MQTT to a server, which passes them to the backend over HTTP. I built the dashboard and student import tools.',
        ],
      },
    ],
  },
  'personal-server': {
    image: {
      file: 'raspberry-pi.svg',
      alt: 'Pixel illustration of a Raspberry Pi single-board computer',
    },
    sections: [
      {
        title: 'Raspberry Pi 5 home server',
        technologies: 'Raspberry Pi 5  ·  Coolify  ·  Docker  ·  Cloudflare  ·  Tailscale',
        paragraphs: [
          'I host my projects and AI agents on a Raspberry Pi 5 at home. Coolify manages my Docker deployments, keeping the setup simple.',
          'I use Cloudflare to protect public services and Tailscale to reach private ones. Running the server gives me hands-on practice with deployments and administration.',
        ],
      },
    ],
  },
  'iot-devices': {
    sections: [
      {
        title: 'Interactive museum game',
        technologies: 'Raspberry Pi 3  ·  Touchpad  ·  MQTT  ·  Data visualization',
        paragraphs: [
          'I built a museum game that illustrates the Gaussian distribution. Players tap targets as they light up, then see an ellipse showing how their taps cluster.',
        ],
      },
      {
        title: 'Air quality monitor',
        technologies: 'Raspberry Pi Pico  ·  Air quality and temperature sensors',
        paragraphs: [
          'I programmed a Raspberry Pi Pico to measure air quality and temperature so I could compare the readings as conditions changed.',
        ],
      },
    ],
  },
  android: {
    image: {
      file: 'trivia-console.svg',
      alt: 'Pixel illustration of a trivia game console',
    },
    sections: [
      {
        title: 'Quiz Odyssey',
        technologies: 'Kotlin  ·  Jetpack Compose  ·  Android  ·  Trivia API',
        paragraphs: [
          'I built a native Android trivia app with ten-question rounds and an endless mode. It loads questions from an API and supports push notifications.',
          'I designed Quiz Odyssey for privacy. Progress and streaks are stored only on the player’s device. I don’t collect player data.',
        ],
      },
    ],
  },
  'quantum-computing': {
    image: {
      file: 'quantum-circuit.svg',
      alt: 'Pixel illustration of a quantum circuit',
    },
    sections: [
      {
        title: 'Quantum hardware experiments',
        technologies: 'Quantum algorithms  ·  Quantum hardware  ·  Measurement',
        paragraphs: [
          'In a university course, I ran quantum algorithms on real quantum computers and compared the results with my predictions.',
          'I’m excited to see which problems we’ll be able to tackle as quantum processors become more capable and reliable.',
        ],
      },
    ],
  },
} satisfies Record<WorkSlug, ProjectDetails>;
