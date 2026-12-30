export const workTopics = [
  {
    slug: 'ai-agents',
    title: 'AI agents',
    summary: [
      'I build AI agents and MCP servers. I use harnesses to help',
      'agents write and test code more accurately.',
    ],
  },
  {
    slug: 'aws-deployment',
    title: 'AWS deployment',
    summary: [
      'I deploy and monitor applications on AWS. Currently, I’m preparing for',
      'the AWS Certified Developer – Associate exam.',
    ],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    summary: [
      'Security knowledge helps me protect myself and build',
      'secure software and AI agents from the start.',
    ],
  },
  {
    slug: 'web-applications',
    title: 'Web applications',
    summary: [
      'I build modern web applications mainly in TypeScript.',
      'I choose the backend language to suit each project.',
    ],
  },
  {
    slug: 'personal-server',
    title: 'Personal server',
    summary: [
      'I enjoy setting up and running my own server.',
      'It’s where I host my projects and try out new applications.',
    ],
  },
  {
    slug: 'iot-devices',
    title: 'IoT devices',
    summary: [
      'I’ve worked on both IoT architecture and hardware.',
      'I can design a system and program the devices it runs on.',
    ],
  },
  {
    slug: 'android',
    title: 'Android',
    summary: [
      'I build native Android apps with modern tools.',
      'I work on both the interface and the logic behind it.',
    ],
  },
  {
    slug: 'quantum-computing',
    title: 'Quantum computing',
    summary: [
      'I’m excited about the future of quantum computing.',
      'I’m especially interested in what it means for cybersecurity.',
    ],
  },
] as const;

export type WorkTopic = (typeof workTopics)[number];
export type WorkSlug = WorkTopic['slug'];
