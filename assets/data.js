/* =====================================================================
   IXE // SITE DATA
   Edit this file to change the header, footer, project list and resume.
   Every page reads from it. Text is typed normally; the design
   uppercases labels for you.
   ===================================================================== */

window.SITE = {
  name: "Isaac X. Emmons",
  logo: "IXE /",
  tagline: ["Information scientist", "Boulder, CO"],
  email: "isaacemmons225@proton.me",

  // Header navigation. "key" is matched against each page's data-nav value.
  nav: [
    { key: "home",     num: "01", label: "Home",     href: "index.html" },
    { key: "projects", num: "02", label: "Projects", href: "projects.html" },
    { key: "resume",   num: "03", label: "Resume",   href: "resume.html" },
  ],

  // How many projects the home page shows under "Selected recordings".
  featured: 4,

  footer: {
    end: "End of transmission",
    lines: ["Isaac X. Emmons", "Copyright Emmons Corp 2030"],
    year: "2030",
  },
};

/* One entry per project. Order here is the order on the site.
   slug        -> the project's page is <slug>.html
   title       -> shown on cards and rows
   titleLines  -> how the big title breaks on the project's own page
   cardKind    -> small label on the home page card
   kind        -> small label on the projects page
   skills      -> shown as tags and as "demonstrated skills"
   letter      -> big letter on the projects page, and "Side A / B" on the project page
   problem     -> "The problem" card (text, or a list of paragraphs)
   did         -> "What I did" card
   learned     -> "What I learned" card: a list becomes bullets, a string stays a paragraph
   visuals     -> images for "04 / Visual". Leave empty to show "Visual to be added".
                  Example: { src: "assets/aquarium-home.png", alt: "Home screen of the prototype" }
   To add a project, copy one entry, change the slug, and copy
   aquarium-habit-tracker.html to <slug>.html (set data-slug to match). */
window.PROJECTS = [
  {
    slug: "aquarium-habit-tracker",
    title: "Aquarium Habit Tracker",
    titleLines: ["Aquarium", "Habit Tracker"],
    cardKind: "Interaction & Development",
    kind: "Design / Software",
    skills: ["Interaction design", "Programming", "UX research"],
    letter: "A",
    problem: "Traditional habit tracking makes it hard to find external motivation, leading to the early habit building phase being the most challenging. Habit tracker apps can help, but most amount to a monthly subscription to a productivity graph. How can we make a habit tracker feel fun and rewarding to encourage healthy habit building?",
    did: "I led user research, synthesized findings into actionable insights, and crafted a working prototype using usability findings from my research.",
    learned: ["User research", "Wireframing", "Design signifiers", "Prototyping"],
    visuals: [],
  },
  {
    slug: "anxiety-shredder",
    title: "Anxiety Shredder",
    titleLines: ["Anxiety", "Shredder"],
    cardKind: "Research & Development",
    kind: "Research / Software",
    skills: ["Programming", "Communication", "Research"],
    letter: "B",
    problem: "School counselors can be assigned to several dozen kids in large schools, spreading counselors thin and making effective care difficult. How can we develop a software that helps students practice exposure therapy for school-related anxiety while centering counselor and parent involvement?",
    did: "I synthesized research on exposure therapy in school-aged children to gain actionable insights on how to develop the software. Furthermore, I programmed large-scale additions to the codebase, maintaining detailed documentation and communications with my fellow researchers.",
    learned: "To be determined. I am in the middle of this project. I included it because it is the largest and most professional project I have worked on (that I am allowed to put on a portfolio that is).",
    visuals: [],
  },
];

/* The resume page.
   side.pdf  -> paste the address of your resume PDF here and the
                "Download PDF" button becomes a real link.
   Each section is a heading plus entries. An entry can have:
   head (bold lines), meta (small dated line), lines (plain lines),
   bullets (list), text (paragraph). Use any mix. */
window.RESUME = {
  kicker: "03 // The experience",
  title: "Resume",
  side: {
    name: "Isaac X. Emmons",
    place: "Boulder, Colorado",
    phone: "(720)967-9370",
    pdf: "",
    pdfNote: "PDF download link pending.",
    tags: ["Information Science", "Computational Biology"],
  },
  sections: [
    {
      title: "Education",
      entries: [
        {
          head: ["University of Colorado, Boulder / Boulder, CO"],
          lines: [
            "May 2028 — Bachelor of Science in Information Science",
            "Minor: Computational Biology",
            "May 2029 — Master of Science in Information Science",
            "GPA: 3.45",
          ],
          text: "Relevant Courses: Intermediate Programming, Statistics, Quantitative Reasoning, Designing User Interactions, General Biology I, Biology II, Information and Data Retrieval Systems, Written Communication in the Sciences",
        },
      ],
    },
    {
      title: "Work experience",
      entries: [
        {
          head: ["Data Analyst / Office of Advancement", "CU Boulder College of Arts and Sciences / Boulder, CO"],
          meta: "November 2025 - present",
          bullets: [
            "Applying advanced data analysis techniques using Excel to extract valuable insights and trends from complex datasets",
            "Proficient in utilizing Microsoft Office Suite, particularly Excel, to create spreadsheets, analyze data, and generate reports",
            "Managing both individual and team projects",
            "Collaborating effectively with team members to achieve common goals, contributing ideas and expertise to enhance project outcome",
            "Assisting with the organization and execution of donor and administrative events",
          ],
        },
        {
          head: ["Tutor / Code Ninjas / Broomfield, CO"],
          meta: "July 2024 - December 2025",
          bullets: [
            "Teaching clients of ages ranging from 6-22 in multiple coding languages including JavaScript, C, Python, Impact, and Scratch",
            "Helping students debug, break up problems, and build independent problem solving skills",
            "Assisting in general business operations such as purchasing new technology, advertising, and scheduling",
            "Leading seasonal camps in 3D printing, video editing, robotics, Minecraft modding, Minecraft Redstone, and Roblox Studio",
          ],
        },
      ],
    },
    {
      title: "Research experience",
      entries: [
        {
          head: ["Too Much Information Research Lab", "CU Boulder / Boulder, CO"],
          meta: "October 2026 - present / Advisor: Stephen Voida",
          bullets: [
            "Investigating, in collaboration with counselors, more effective ways of managing anxiety in school aged children",
            "Wireframing, designing, and coding new features for Anxiety Shredder — a software for assisting school counselors and children with overcoming anxiety through exposure therapy — along with fixing existing bugs in code",
            "Maintaining an accurate and detailed record of my work, including code documentation",
            "Attending weekly meetings to communicate findings and reevaluate strategies",
          ],
        },
      ],
    },
    {
      title: "Volunteer experience",
      entries: [
        {
          head: ["Tutoring Peers / 2021 - Present"],
          text: "Tutoring students by helping with their understanding of material and test preparation in a variety of courses including Chemistry, Math (Trigonometry, PreCalculus, Calculus 1-3, Statistics), Spanish, Physics, and Programming.",
        },
      ],
    },
    {
      title: "Extracurricular activities",
      entries: [
        {
          head: ["Track and Cross Country Captain", "Stargate Charter School / 2023 - 2025"],
          text: "Led practice 5 days a week during fall and spring season",
        },
        {
          head: ["Meditation Club Founder and President", "Stargate Charter School / 2023 - 2025"],
          text: "Organized weekly meditations for students",
        },
      ],
    },
    {
      title: "Honors & awards",
      entries: [
        {
          head: ["CU Esteemed Scholar Hale Award / 2025, 2026"],
          text: "Highly selective merit-based financial award for undergraduate students",
        },
        {
          head: ["Hemingway Scholarship / 2025, 2026"],
          text: "Prestigious merit-based award honoring students with exceptional academic achievement in the college of information",
        },
        {
          head: ["AP Scholar Award / 2024"],
          text: "Granted to students who receive a score of 3 or higher on 5 or more advanced placement exams",
        },
        {
          head: ["National Honor Society / 2023 - 2025"],
          text: "Recognizes outstanding students for their demonstrated scholarship, character, leadership, and service",
        },
      ],
    },
    {
      title: "Skills",
      entries: [
        {
          head: ["Technical Skills"],
          lines: [
            "Programming: JavaScript, C, Python, Scratch",
            "Data and office tools: Excel, Microsoft Office Suite",
            "Design and research: User research, Wireframing, Prototyping, Research synthesis",
            "Making: 3D printing, video editing, robotics, Minecraft modding, Roblox Studio",
          ],
        },
      ],
    },
  ],
};
