export const profile = {
  name: "Alvin Thomas",
  email: "alvinhomas206@gmail.com",
  github: "https://github.com/alvinthomas206",
  instagram: "https://www.instagram.com/alvinthomas206/",
  location: "Kerala, India",
  portrait: "/media/alvin-thomas.png",
  resume: "",
  socials: [] as { label: string; url: string }[],
};

export const navigation = [
  ["home", "Home"], ["projects", "Projects"], ["about", "About"], ["skills", "Skills"],
  ["achievements", "Achievements"], ["photography", "Photography"], ["contact", "Contact"],
] as const;

export const skills = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend & database", items: ["Firebase", "Firestore", "Supabase"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] },
  { title: "Other", items: ["AI API Integration", "Automation", "UI/UX Design", "Problem Solving"] },
];

type Project = {
  title: string;
  type: string;
  status?: string;
  tagline?: string;
  description: string;
  tech?: string[];
  categories?: string[];
  roadmap?: { features: string[]; vision: string };
  live?: string;
  code?: string;
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    title: "NearStock",
    type: "Inventory & commerce",
    status: "Deployed",
    description: "A merchant-client platform that makes local stock easier to find and gives merchants tools to manage inventory, billing, and customer interactions.",
    tech: ["React", "Next.js", "Firebase", "Firestore"],
    live: "https://nearstockapp.vercel.app",
    code: "https://github.com/alvinthomas206/NearStock",
    image: { src: "/media/nearstock.jpg", alt: "NearStock merchant dashboard preview showing inventory and pickup bookings" },
  },
  {
    title: "Edathara Kudumbayogam",
    type: "Community platform",
    description: "A digital home for a family community to share family information, activities, and upcoming events.",
    tech: ["Next.js", "Tailwind CSS", "Firebase"],
    live: "https://www.edatharakudumbayogam.com/",
    image: { src: "/media/edathara.jpg", alt: "Edathara Kudumbayogam homepage with a Kerala backwaters backdrop" },
  },
  {
    title: "GoLocal",
    type: "Travel technology / Transportation",
    status: "In Development",
    tagline: "Your Journey. Every Route. One Place.",
    description: "A smart multi-modal travel planner that brings public transportation options together, helping users discover routes, compare fares and plan journeys efficiently.",
    tech: ["Next.js", "React", "Supabase"],
    categories: ["Travel Tech", "Transportation", "Route Planning", "Full-Stack Development"],
    live: "https://golocalbustrainnew.vercel.app/",
    image: { src: "/media/golocal.jpg", alt: "GoLocal home screen with options for train and Kerala bus journeys" },
    roadmap: {
      features: [
        "Plan journeys across trains, buses and other public transport modes.",
        "Discover train and bus routes, compare fares and get smart route suggestions with up to three transfers.",
        "Search by flexible travel dates using integrated public transport data.",
        "Open authorized booking platforms to reserve tickets.",
        "Search as a guest, with optional accounts for additional features.",
      ],
      vision: "Make public transportation easier to use by helping people find and understand their travel options.",
    },
  },
];

export const achievements = [
  { name: "AINSC 2026", distinction: "Individual Bronze Medal", detail: "Represented the Kerala & Lakshadweep Directorate at All India Nau Sainik Camp, INS Shivaji, Lonavala, and earned bronze in Service Subject." },
  { name: "ODYSSEY Hackathon", distinction: "First Runner-Up", detail: "Team Cypher placed first runner-up in a 32-hour hackathon organized with KSUM, Google for Developers, IEDC Bootcamp CEC, and μLearn CHN." },
  { name: "NCC Naval Cadet", distinction: "POCDT", detail: "3(K) Naval Unit Kollam, Kerala & Lakshadweep Directorate." },
  { name: "Special Yachting Training Camp", distinction: "Naval sailing", detail: "Represented the Kerala & Lakshadweep Directorate at naval sailing training in Bhopal." },
];

export const photographs = [
  { src: "/media/instagram-sailing.jpg", alt: "A tall ship under sail on a grey-blue sea", title: "Under sail", source: profile.instagram + "p/DRzl_QjE-z3/" },
  { src: "/media/instagram-cat.jpg", alt: "A fluffy ginger cat watching something out of frame", title: "Ginger gaze", source: profile.instagram + "p/Cno9eq5py7r/" },
  { src: "/media/instagram-lonavala.jpg", alt: "Mist drifts over the green hills of Lonavala", title: "Lonavala in the mist", source: profile.instagram + "p/Da2C4wsj6HM/" },
];
