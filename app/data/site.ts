export const site = {
  name: "Boof",
  fullName: 'Elizabeth "Boof" Truchan',
  title: "Senior Software Engineer · Cave Rescue Coordinator",
  location: "Redwood City, CA",
  tagline:
    "I'm a software engineer who builds safety and communication systems at scale — high-throughput infrastructure where reliability matters for millions of users. I bring that same focus on high-stakes decision-making to search and rescue, serving in roles that reach people who need help above and below ground.",
  email: "boof.truchan@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/truchane",
  },
  heroPhotos: [
    {
      src: "/hero-portrait.jpg",
      alt: "Elizabeth Truchan in NCRC and BAMRU rescue gear",
      width: 768,
      height: 1024,
    },
    {
      src: "/hero-work.jpg",
      alt: "Software engineering at work",
      width: 728,
      height: 596,
    },
    {
      src: "/hero-cave.jpg",
      alt: "Caving in a narrow passage with headlamp",
      width: 768,
      height: 1024,
    },
    {
      src: "/hero-field.jpg",
      alt: "Cave rescue training briefing in the field",
      width: 771,
      height: 1024,
    },
    {
      src: "/hero-climbing.jpg",
      alt: "Technical climbing on a limestone cliff with rescue rope",
      width: 768,
      height: 1024,
    },
    {
      src: "/hero-drone.jpg",
      alt: "Operating a search drone on a BAMRU mountain rescue mission",
      width: 1024,
      height: 768,
    },
    {
      src: "/hero-canyoneering.jpg",
      alt: "Rappelling through a slot canyon",
      width: 768,
      height: 1024,
    },
  ],
  about: {
    paragraphs: [
      "I'm a senior software engineer and lead with hands-on expertise in distributed systems, platform safety, and full-stack development. I've spent years building real-time moderation and communication infrastructure at Roblox, mentoring engineers, and driving cross-functional alignment across Legal, Product, and Trust & Safety.",
      "I graduated from MIT with a B.S. in Electrical Engineering and Computer Science. Outside of software, I coordinate cave rescue operations across the Western U.S. and chair the National Speleological Society's Western Region.",
    ],
    skills: [
      "Golang",
      "React",
      "Python",
      "JavaScript",
      "gRPC",
      "Distributed Systems",
      "Microservices",
      "AWS",
      "Redis",
      "MongoDB",
      "Node.js",
      "ML Integration",
    ],
  },
  experience: [
    {
      company: "Roblox",
      location: "San Mateo, CA",
      roles: [
        {
          title: "Senior Software Engineer, User Communication & Safety",
          period: "Apr 2023 – May 2025",
          highlights: [
            {
              text: "Architected and deployed Nudge, a near real-time voice toxicity detection system processing concurrent voice streams, significantly reducing severe voice abuse reports platform-wide.",
              projectId: "nudge",
            },
            {
              text: "Delivered Proactive Voice Moderation — an ambiguous greenfield initiative to generate automated abuse reports and curb voice toxicity by capitalizing on the Trust and Safety team's existing pipelines.",
              projectId: "proactive-voice-moderation",
            },
            {
              text: "Engineered a zero-downtime, multi-terabyte data migration from Tecton to Frost, maintaining data integrity while drastically reducing cloud infrastructure overhead.",
            },
            {
              text: "Mentored senior and junior engineers, led seasonal high-traffic availability planning, and served as L2 On-Call Lead for mission-critical microservices.",
            },
          ],
        },
        {
          title: "Software Engineer, Communication Safety Team",
          period: "Aug 2020 – Apr 2023",
          highlights: [
            {
              text: "Designed and built Moderation by Proxy, the platform's foundational voice abuse detection system — a high-throughput Go microservice for real-time decisioning using proxy signals from user reports, mutes, blocks, and moderation history.",
              projectId: "moderation-by-proxy",
            },
            {
              text: "Developed a custom JavaScript review UI for human-in-the-loop moderation teams, optimizing workflow layout to reduce average review latency per report.",
              projectId: "voice-chat-moderator-ui",
            },
            {
              text: "Delivered full-stack age-verification workflows for Spatial Voice Chat using React and backend API integrations.",
              projectId: "spatial-voice-chat",
            },
            {
              text: "Refactored core platform service dependencies to roll out global Display Names, enabling real-time identity expression at massive scale.",
              projectId: "display-names",
            },
          ],
        },
      ],
    },
    {
      company: "MIT Space Systems Laboratory",
      location: "Cambridge, MA",
      roles: [
        {
          title: "Undergraduate Researcher",
          period: "Fall 2019",
          highlights: [
            {
              text: "Helped implement the software and electronics for a wafer satellite in conjunction with Lincoln Laboratory.",
            },
            {
              text: "Wrote MSP430 microcontroller code and built circuits for satellite subsystems.",
            },
            {
              text: "Tested and debugged MPPT (maximum power point tracking) algorithms for the satellite power system.",
            },
          ],
        },
      ],
    },
    {
      company: "JAXA (Japan Aerospace Exploration Agency)",
      location: "Tokyo, Japan",
      roles: [
        {
          title: "Robotics & Software Research Intern, Kubota Lab",
          period: "Summer 2019",
          highlights: [
            {
              text: "Engineered an experimental algorithm in Python using OpenCV to derive Digital Elevation Models from stereo imagery for autonomous planetary robotics research.",
            },
          ],
        },
      ],
    },
    {
      company: "General Dynamics Mission Systems",
      location: "Dedham, MA",
      roles: [
        {
          title: "Software Engineering Intern, Cyber & Electronic Warfare",
          period: "Summer 2018",
          highlights: [
            {
              text: "Built a Microsoft HoloLens augmented reality simulation using C#, Unity, and socket programming to model trust-metric evaluation in autonomous vehicles.",
            },
          ],
        },
      ],
    },
  ],
  projects: [
    {
      id: "nudge",
      title: "Nudge — Voice Toxicity Detection",
      description:
        "Near real-time voice toxicity detection system processing concurrent voice streams at scale, with automated ML-driven decision pipelines that measurably reduced toxic voice sessions and severe voice abuse reports.",
      tags: ["Golang", "ML", "Distributed Systems", "Roblox"],
      links: [
        {
          label: "Deploying ML for Voice Safety (Roblox)",
          href: "https://about.roblox.com/te/newsroom/2024/07/deploying-ml-for-voice-safety",
        },
        {
          label: "How Roblox Uses AI to Moderate at Scale (Roblox)",
          href: "https://about.roblox.com/newsroom/2025/07/roblox-ai-moderation-massive-scale",
        },
      ],
    },
    {
      id: "proactive-voice-moderation",
      title: "Proactive Voice Moderation",
      description:
        "Delivered an ambiguous greenfield initiative to generate automated abuse reports and curb voice toxicity — capitalizing on the Trust and Safety team's existing pipelines and automated decision-making infrastructure.",
      tags: ["Golang", "ML", "Trust & Safety", "Roblox"],
      links: [
        {
          label: "Solving for Safety in Immersive Voice (Roblox)",
          href: "https://about.roblox.com/newsroom/2024/01/inside-the-tech-solving-for-safety-in-immersive-voice-communication",
        },
      ],
    },
    {
      id: "moderation-by-proxy",
      title: "Moderation by Proxy",
      description:
        "The platform's foundational voice abuse detection system — a high-throughput Go microservice for real-time decisioning using proxy signals from user reports, mutes, blocks, and moderation history.",
      tags: ["Golang", "JavaScript", "Microservices", "Roblox"],
      links: [
        {
          label: "Moderation by Proxy patent (Google Patents)",
          href: "https://patents.google.com/patent/US12505495B2/en",
        },
      ],
    },
    {
      id: "voice-chat-moderator-ui",
      title: "Voice Chat Moderator UI",
      description:
        "Built a React review UI for human-in-the-loop moderation teams to listen to and evaluate user-generated voice abuse reports — optimizing data-fetching and workflow layout to reduce average review latency per report and expanding queues to support multiple languages.",
      tags: ["React", "JavaScript", "Human-in-the-Loop", "Roblox"],
      links: [
        {
          label: "Roblox Parental Controls and Safety Features Explained (games.gg)",
          href: "https://games.gg/news/roblox-parental-controls-and-safety-features-explained/",
        },
      ],
    },
    {
      id: "spatial-voice-chat",
      title: "Spatial Voice Chat",
      description:
        "Full-stack work supporting the launch of Spatial Voice Chat — proximity-based voice communication in 3D experiences, including age-verification workflows and backend integrations as the feature rolled out platform-wide.",
      tags: ["React", "JavaScript", "API Design", "Roblox"],
      links: [
        {
          label: "The Future of Communication in the Metaverse (Roblox)",
          href: "https://about.roblox.com/newsroom/2021/09/future-communication-metaverse",
        },
        {
          label: "RDC 2022: Vision for the Future of Roblox",
          href: "https://about.roblox.com/newsroom/2022/09/rdc-2022-vision-future-roblox",
        },
        {
          label: "Team Behind the Tech — User Group (Roblox)",
          href: "https://about.roblox.com/newsroom/2023/02/team-behind-tech-user-group",
        },
      ],
    },
    {
      id: "display-names",
      title: "Display Names",
      description:
        "Refactored core platform service dependencies to roll out global Display Names — letting users express identity with a public-facing name while keeping their unique username for login and account identification at massive scale.",
      tags: ["Full-Stack", "Platform", "Roblox"],
      links: [
        {
          label: "Say \"Hello\" to Display Names! (DevForum)",
          href: "https://devforum.roblox.com/t/say-hello-to-display-names/1036435",
        },
        {
          label: "How Names Are Evolving on Roblox (DevForum)",
          href: "https://devforum.roblox.com/t/how-names-are-evolving-on-roblox/2701346",
        },
        {
          label: "Player.DisplayName API (Roblox Creator Docs)",
          href: "https://create.roblox.com/docs/reference/engine/classes/Player/DisplayName",
        },
      ],
    },
    {
      id: "mit-caving-club-cave-database",
      title: "MIT Caving Club Cave Database",
      description:
        "Communal cave database built with Node.js, Express, and MongoDB — managing user permissions, data integrity, and collaborative information-lookup workflows.",
      tags: ["Node.js", "Express", "MongoDB"],
      links: [],
    },
    {
      id: "interactive-lighting-rest-api",
      title: "Interactive Lighting REST API",
      description:
        "Hosted REST API interfacing real-time data with interactive lighting hardware for messaging display.",
      tags: ["REST", "Node.js", "Hardware"],
      links: [],
    },
  ],
  leadership: [
    {
      title: "Western Region Coordinator & Instructor",
      organization: "National Cave Rescue Commission (NCRC)",
      period: "Jan 2025 – Present",
      description:
        "The NCRC is a volunteer organization chartered by the National Speleological Society in 1979 to coordinate cave rescue resources across the United States. It is not a rescue unit itself — rather, a communications and training network that connects agencies, rescue squads, and equipment when underground emergencies occur.",
      details: [
        "As Western Region Coordinator, I serve California, Nevada, and Hawaii — directing agency communication and relations, managing equipment cache logistics, and planning rapid-response operations across three states.",
        "I also instruct teams of emergency response personnel in high-stakes underground rescue operations and technical rigging techniques.",
      ],
      links: [
        {
          label: "About the NCRC",
          href: "https://caves.org/ncrc/about/",
        },
        {
          label: "NCRC Staff (Western Region)",
          href: "https://caves.org/ncrc/staff/",
        },
        {
          label: "Cave Rescue in the Western Region (NSS West)",
          href: "https://nsswest.org/connect/cave-rescue/",
        },
      ],
    },
    {
      title: "Chair, Western Region",
      organization: "National Speleological Society (NSS)",
      period: "Oct 2023 – Present",
      description:
        "The NSS Western Region represents cavers across California, Washington, Oregon, and Nevada — uniting independent grottos and member organizations to advance conservation, scientific research, and field expedition workflows.",
      details: [
        "I was elected Chair at the 2024 Western Region business meeting. I work with a board of regional officers to align multi-state conservation projects, support grotto activities, and drive collaborative resource sharing across the West Coast.",
        "I spearheaded the 2023 Western Regional conference and now head the annual conference, directing volunteer planning committees, logistical workflows, and event operations. I also rebuilt and managed the publication team to reinstate the regional newsletter, The Western Caver, after a multi-year executive hiatus.",
      ],
      links: [
        {
          label: "NSS Western Region — About",
          href: "https://nsswest.org/about/",
        },
        {
          label: "Western Region on caves.org",
          href: "https://caves.org/grotto/western-region/",
        },
      ],
    },
    {
      title: "Rescue Specialist",
      organization: "Bay Area Mountain Rescue Unit",
      period: "Sept 2023 – Present",
      description:
        "Deploy on Type 1 technical search and rescue missions across approximately 6+ emergency operations annually. Serve as primary Duty Officer for law enforcement escalations, managing incident intake, team mobilization, and resource allocation for high-priority rescue operations.",
      details: [
        "Lead field training initiatives for search and rescue personnel, designing and prioritizing technical rescue curriculums to maintain team operational readiness.",
      ],
      links: [
        {
          label: "Bay Area Mountain Rescue Unit",
          href: "https://www.bamru.org/",
        },
      ],
    },
    {
      title: "REX Chair",
      organization: "MIT East Campus",
      period: "2019",
      description:
        "Led freshman orientation programming for MIT East Campus — raising over $40,000 and organizing large-scale construction projects and events for Residence Exploration (REX).",
      details: [
        "The event drew campus-wide attention and press coverage, including sponsorship from Blue Origin for a themed REX ride.",
      ],
      links: [
        {
          label: "East Campus Blue Origin-themed REX ride (The Tech)",
          href: "https://thetech.com/2019/03/21/ec-rex-rides-sponsorship",
        },
        {
          label: "MIT Carnival REX coverage (Wonderland)",
          href: "https://gregcookland.com/wonderland/2019/08/30/mit-carnival/",
        },
      ],
    },
  ],
  education: {
    degree: "B.S. Electrical Engineering and Computer Science",
    school: "Massachusetts Institute of Technology (MIT)",
    year: "May 2020",
  },
  certifications: [
    "Ham Radio Technician License",
    "Red Cross CPR",
    "Wilderness First Responder",
    "Cave Rescue Instructor",
    "Open Water Diver",
  ],
  highlights: [
    {
      title: "How Roblox Uses AI to Moderate at Massive Scale",
      source: "Roblox Newsroom",
      description:
        "Roblox newsroom feature on AI-powered moderation at platform scale — including voice safety systems and real-time user feedback.",
      href: "https://about.roblox.com/newsroom/2025/07/roblox-ai-moderation-massive-scale",
    },
    {
      title: "NSS News - Spelean Spotlight",
      source: "National Speleological Society · January 2026",
      description:
        "Highlighted and interviewed in NSS News for work in cave rescue coordination, instruction, and regional leadership.",
      href: "https://caves.org/publications/nss-news-january-2026/",
    },
    {
      title: "What's it like to be a Software Engineer at Roblox?",
      source: "Roblox · YouTube",
      description:
        "Featured in Roblox's day-in-the-life series on building safety and communication systems on the Real-Time team.",
      href: "https://www.youtube.com/watch?v=tIQ5nGbwMrI",
    },
  ],
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
