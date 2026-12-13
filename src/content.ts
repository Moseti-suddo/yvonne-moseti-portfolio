export type ProjectCategory = 'Lab' | 'Project'
export type ProjectStatus = 'In progress' | 'Complete'
export type ProjectFocusLabel =
  | 'Current focus'
  | 'Learning focus'
  | 'Project overview'
  | 'Completed work'

export type Project = {
  title: string
  category: ProjectCategory
  status: ProjectStatus
  focusLabel: ProjectFocusLabel
  track?: string
  tags?: string[]
  artifacts: {
    label: string
    href: string
  }[]
  problem: string
  work: string
  tools: string
  outcome: string
  screenshot?: {
    src: string
    alt: string
  }
}

type PortfolioContent = {
  name: string
  brand: string
  heroEyebrow: string
  positioning: string
  lastUpdated: string
  roleTitles: string[]
  terminal: {
    username: string
    identity: string
    focus: string
  }
  about: string
  skills: {
    title: string
    items: string[]
  }[]
  projects: Project[]
  writeups: {
    title: string
    summary: string
    topics: string[]
  }[]
  certifications: {
    name: string
    provider: string
    status: string
  }[]
  education: {
    program: string
    institution: string
    period: string
    details: string
  }[]
  contactLinks: {
    label: string
    value: string
    href?: string
  }[]
  cv: {
    path: string
    fileAvailable: boolean
    downloadName: string
  }
}

export const portfolioContent: PortfolioContent = {
  name: 'Yvonne Moseti',
  brand: 'YM',
  heroEyebrow: 'PORTFOLIO',
  positioning:
    'Final-year Computer Science student focused on penetration testing, web and AI security, building practical tools for safer and more accessible technology.',
  lastUpdated: 'December 2026',
  roleTitles: ['Penetration Tester', 'Web Security', 'AI Security', 'CTF Player'],
  terminal: {
    username: 'yvonne',
    identity: 'Computer science student',
    focus: 'Web security · AI security · pentesting',
  },
  about:
    'I’m a final-year Computer Science student specializing in cybersecurity, working toward a career in penetration testing and AI security. I’m especially interested in securing AI systems integrated into applications and learning how to assess them responsibly. I’m building my foundation in web and AI security through ongoing study and practical labs. My goal is to help teams identify risks and build safer applications.',
  skills: [
    {
      title: 'Tools',
      items: ['Kali Linux', 'Metasploit', 'Burp Suite', 'Nmap'],
    },
    {
      title: 'Platforms',
      items: ['TryHackMe', 'Hack The Box', 'PortSwigger'],
    },
    {
      title: 'Concepts',
      items: ['Web Security', 'AI Security'],
    },
  ],
  projects: [
    {
      title: 'PortSwigger Web Security Academy — SQL Injection',
      category: 'Lab',
      status: 'In progress',
      focusLabel: 'Current focus',
      track: 'Web Security',
      tags: ['Labs'],
      artifacts: [
        {
          label: 'SQL injection learning path',
          href: 'https://portswigger.net/web-security/sql-injection',
        },
      ],
      problem: 'Explore how SQL injection can affect queries across different database systems.',
      work: 'Completed related authorized labs covering database behavior and UNION-based challenges.',
      tools: 'PortSwigger Web Security Academy',
      outcome: '[Add the number of labs completed and one key lesson you learned.]',
    },
    {
      title: 'Kazi Salama',
      category: 'Project',
      status: 'In progress',
      focusLabel: 'Project overview',
      tags: ['Career technology', 'Django'],
      artifacts: [
        {
          label: 'GitHub repository',
          href: 'https://github.com/Moseti-suddo/Kazi-salama',
        },
      ],
      problem:
        'Job seekers need a way to organize career information and assess job adverts without losing control of their applications.',
      work:
        'Building a Django application with career profiles, job-ad risk screening, skills matching, and application tracking.',
      tools: 'Python · Django · PostgreSQL',
      outcome:
        'An active MVP with a documented flow for screening adverts and matching confirmed profile skills.',
    },
    {
      title: 'ONA — Scene Describer',
      category: 'Project',
      status: 'In progress',
      focusLabel: 'Project overview',
      tags: ['Accessibility', 'Web app'],
      artifacts: [
        {
          label: 'Live demo',
          href: 'https://scene-describer.vercel.app',
        },
        {
          label: 'GitHub repository',
          href: 'https://github.com/Moseti-suddo/scene-describer',
        },
      ],
      problem:
        'People with visual impairments can benefit from accessible ways to understand their surroundings and navigate daily.',
      work:
        'Developing an assistive web app with spoken scene assistance, text recognition, voice interaction, and navigation features.',
      tools: 'Web app · camera · voice interaction',
      outcome:
        'A public prototype is available.',
    },
    {
      title: 'HospAIs',
      category: 'Project',
      status: 'In progress',
      focusLabel: 'Project overview',
      tags: ['Healthcare AI', 'Decision support'],
      artifacts: [
        {
          label: 'GitHub repository',
          href: 'https://github.com/Moseti-suddo/HOSPAIS_SYSTEM',
        },
      ],
      problem:
        'Explore how AI-supported workflows could help organize information for hospital decision support.',
      work:
        'Developing a prototype repository with a web interface, Python components, and SQL database materials.',
      tools: 'Python · PHP · SQL · HTML',
      outcome:
        'An early-stage project artifact. It is a prototype, not a clinically validated system.',
    },
    {
      title: 'NgaoAlert — USSD Phone Security',
      category: 'Project',
      status: 'In progress',
      focusLabel: 'Project overview',
      tags: ['USSD', 'Flask'],
      artifacts: [
        {
          label: 'GitHub repository',
          href: 'https://github.com/Moseti-suddo/NgaoAlert',
        },
      ],
      problem:
        'Demonstrate a phone-security flow that can be accessed through a USSD interface.',
      work:
        'Building Flask-backed USSD flows for registration, PIN-based lock and unlock actions, status checks, and notification hooks.',
      tools: 'Python · Flask · USSD · SMS integration',
      outcome:
        'A working prototype of a USSD and dashboard flow; it is not presented as a production device-security service.',
    },
    {
      title: 'Phishing Detector',
      category: 'Project',
      status: 'In progress',
      focusLabel: 'Project overview',
      tags: ['Python', 'Security'],
      artifacts: [
        {
          label: 'GitHub repository',
          href: 'https://github.com/Moseti-suddo/phishing-detector',
        },
      ],
      problem:
        'Common phishing signals can be difficult to spot when messages create urgency or promise unrealistic rewards.',
      work:
        'Creating a Python rule-based detector that flags urgency language, unrealistic rewards, and requests for sensitive information.',
      tools: 'Python · rule-based message analysis',
      outcome:
        'An initial rules-based prototype. Contextual AI analysis remains a future roadmap item.',
    },
  ],
  writeups: [
    {
      title: '[Write-up title]',
      summary: 'No Write-ups yet',
      topics: ['Topic', 'Key technique'],
    },
  ],
  certifications: [
    {
      name: 'Career Essentials in Cybersecurity',
      provider: 'Microsoft and LinkedIn',
      status: 'Completed',
    },
        {
      name: 'Digital Forensics Basics',
      provider: 'Cybrary',
      status: 'Completed',
    },
    //     {
    //   name: '[Certification name]',
    //   provider: '[Issuing organization]',
    //   status: '[In Progress or Completed]',
    // },
    //     {
    //   name: '[Certification name]',
    //   provider: '[Issuing organization]',
    //   status: '[In Progress or Completed]',
    // },
  ],
  education: [
    {
      program: 'Bsc. Computer Science',
      institution: 'Mount Kenya University',
      period: '11/09/2024 - 10/12/2027',
      details: 'Relevant courses: Digital forensics, AI, Advanced Cryptography, Computer security and networking, Information Systems Audit',
    },
    //  {
    //   program: '[Degree or programme]',
    //   institution: '[Institution]',
    //   period: '[Dates attended]',
    //   details: '[Relevant courses, focus areas, or achievements]',
    // },
  ],
  contactLinks: [
    { label: 'Email', value: 'yvonnemoseti71@gmail.com' },
    {
      label: 'LinkedIn',
      value: 'Yvonne Moseti',
      href: 'https://www.linkedin.com/in/yvonne-moseti-1614a0344/',
    },
    {
      label: 'GitHub',
      value: 'Moseti-Suddo',
      href: 'https://github.com/Moseti-Suddo',
    },
    {
      label: 'TryHackMe',
      value: 'YvonneMoseti',
      href: 'https://tryhackme.com/p/YvonneMoseti?',
    },
    { label: 'Hack The Box', value: 'Username' },
  ],
  cv: {
    path: '/cv.pdf',
    fileAvailable: false,
    downloadName: 'Yvonne-Moseti-CV.pdf',
  },
}
