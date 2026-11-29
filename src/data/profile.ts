// Content for the home page. Edit here; the page lays it out.

export const profile = {
  name: 'Liad Or',
  location: 'Ness-Ziona, Israel',
  email: 'liad101112@gmail.com',
  phone: '058-4999161',
  phoneHref: 'tel:+972584999161',
};

// "About Me" section at the top of the home page.
export const about = [
  "My name is Liad Or, an Electrical Engineering & Physics undergraduate on the Quantum Engineering track at Bar-Ilan University. Based in Ness-Ziona, Israel. My first academic year earned me a place on the Dean's List with a 96.64 average, and I completed two summers in the university's Summer Research Program, followed by a year-long research internship in Prof. Patrick Sebbah's Wave-Physics Lab. Today, as a part of my scholarship, I participate as an Experimental Systems Engineer in Dr. Yossef Panfil's Quantum Sensing Lab, building and automating the measurement systems behind experiments. Before university I served three years in the IDF, and I've been programming for more than five years, from C/C++ and Java to the Python and MATLAB I now use every day in the lab. Along the way I've worked in an international, English-speaking research environment, and I enjoy explaining what I build as much as building it.",
  "I'm most at home where physics meets engineering. In the lab, that means building optical setups for quantum sensing, connecting hardware to the software that controls it, and simulating how waves behave in engineered materials. Outside the lab, I write software for the same reason: to turn an idea into something I can test, watch and improve. This site collects both sides of that work: the research I've taken part in, the projects and physics simulations you can run right here in the browser, and the tools I rely on to get from a sketch on paper to a working system.",
];

// "What You'll Find Here": one entry per part of the site. `href` is an internal path.
export const siteGuide = [
  {
    label: 'Research & Laboratory Experience',
    href: '/#research',
    text: "my current work as an Experimental Systems Engineer in Dr. Yossef Panfil's Quantum Sensing Lab, where I work on ODMR, single-photon counting (TCSPC), 4f confocal optics and automated data acquisition. Also my research internship in Prof. Patrick Sebbah's Wave-Physics Lab, where I synchronized lab hardware, cut scanning time by 25%, and used COMSOL to design a metamaterial plate that showed Anderson localization.",
  },
  {
    label: 'Technical Skills',
    href: '/#skills',
    text: 'Python, MATLAB, C/C++, Java and Bash; lab systems including Swabian Instruments hardware and COMSOL Multiphysics; databases; and AI-assisted workflows for automation and fast testing.',
  },
  {
    label: 'Software Projects',
    href: '/projects',
    text: "simulations, algorithms and games I've built, each runnable in the browser.",
  },
  {
    label: 'Physics Simulations',
    href: '/simulations',
    text: 'interactive physics models where you control every parameter.',
  },
  {
    label: 'Letters & Awards',
    href: '/letters',
    text: 'letters of recommendation and academic honors.',
  },
  {
    label: 'Contact',
    href: '/#contact',
    text: 'a way to reach me about research, collaboration or engineering roles.',
  },
];

export const stats = [
  { value: '96.64', label: "Dean's List average" },
  { value: 'Honors', label: 'Research Program graduate' },
  { value: '5+', label: 'Years programming' },
];

export interface Role {
  title: string;
  org: string;
  where: string;
  period: string;
  points: string[];
  tags: string[];
}

export const experience: Role[] = [
  {
    title: 'Junior Experimental Systems Engineer & Lab Automation',
    org: 'Quantum Sensing Lab (Dr. Yossef Panfil)',
    where: 'Bar-Ilan University',
    period: '2026 – Present',
    points: [
      'Designed optical measurement setups and synchronized laboratory devices using Python and Swabian Instruments Time Tagger hardware.',
      'Implemented ODMR for spin manipulation, Time-Correlated Single Photon Counting (TCSPC), and a 4f Confocal System for optical beam steering.',
      'Automated data acquisition, analysis, and processing using Python and MATLAB.',
    ],
    tags: ['ODMR', 'TCSPC', '4f confocal', 'Swabian Time Tagger', 'Python', 'MATLAB'],
  },
  {
    title: 'Research Intern',
    org: 'Wave-Physics Lab (Prof. Patrick Sebbah)',
    where: 'Honors Research Program',
    period: '2025 – 2026',
    points: [
      'Synchronized external hardware for two experimental systems, reducing scanning duration by 25%.',
      'Simulated systems using COMSOL Multiphysics; engineered a metamaterial plate bending waves around a diamond aperture and observed Anderson Localization.',
      'Processed and visualized datasets via Python and MATLAB in an international, English-speaking environment.',
    ],
    tags: ['COMSOL', 'Metamaterials', 'Anderson localization', 'Hardware sync', 'Python', 'MATLAB'],
  },
  {
    title: 'Electrical Control Panel Builder',
    org: 'Solar energy systems',
    where: '',
    period: '2024',
    points: ['Interpreted and assembled electrical circuit schematics for solar panel energy systems.'],
    tags: ['Schematics', 'Electrical assembly'],
  },
];

export const skills = [
  { group: 'Languages & Scripting', items: ['Python', 'MATLAB', 'C/C++', 'Java', 'Bash'] },
  {
    group: 'Hardware & Lab Systems',
    items: ['TCSPC', 'ODMR', '4f Optical Systems', 'Swabian Instruments', 'COMSOL Multiphysics', 'Hardware Synchronization'],
  },
  { group: 'Databases & Systems', items: ['MySQL', 'MongoDB', 'Redis', 'Linux', 'Windows'] },
  {
    group: 'Workflows & AI Tooling',
    items: ['Git', 'GitHub', 'GitLab', 'Gemini', 'Claude', 'ChatGPT'],
    note: 'Prompt-driven automation & rapid testing',
  },
];

export const education = [
  {
    title: 'B.Sc. in Electrical Engineering & Physics',
    detail: 'Quantum Engineering Track',
    where: 'Bar-Ilan University',
    period: '2024 – Present',
    points: ["First-Year Dean's List (96.64)", 'Honors Research Program'],
  },
  {
    title: 'Military Service',
    detail: 'Home Front Command',
    where: 'Israel Defense Forces',
    period: '2021 – 2024',
    points: [],
  },
];

export const languages = [
  { name: 'Hebrew', level: 'Native' },
  { name: 'English', level: 'Fluent' },
];
