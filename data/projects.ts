export interface Project {
  title: string;
  description: string;
  src: string;
  link: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    title: "s4mra E-commerce",
    description: "A full-stack e-commerce application featuring product browsing, filtering, shopping cart, and authentication. Built for scalability and modern UX.",
    src: "/home.png",
    link: "https://s4mra.vercel.app/en",
    technologies: ["Next.js", "CSS", "Tailwind", "Redux", "React Query", "Framer Motion", "Node.js", "MongoDB"],
  },
  {
    title: "Law Office",
    description: "A Law Firm Management System built with Node.js and React.js that manages and organizes cases, clients, and employees, with automated notifications.",
    src: "/law.png",
    link: "https://office-youssef-saoor.vercel.app",
    technologies: ["React.js", "CSS", "Tailwind", "Redux", "React-hook-dom", "Node.js", "MongoDB"],
  },
  {
    title: "Airbnb Clone",
    description: "A clone of Airbnb with dynamic property listings, booking filters, and user authentication. Designed to simulate a real rental platform.",
    src: "/airbnb.png",
    link: "https://airbnb-reactproject.vercel.app/",
    technologies: ["React.js", "CSS", "Bootstrap", "Redux", "Node.js", "MongoDB"],
  },
  {
    title: "Admin Dashboard",
    description: "A responsive admin panel with charts, CRUD features, and user management. Built to manage business data effectively.",
    src: "/ReactDashbord.png",
    link: "https://github.com/AbdelrahmanMohamed-sa3oor/ReactDashbord.git",
    technologies: ["React.js", "CSS", "Tailwind", "Zustand", "React Query", "Node.js", "MongoDB"],
  },
  {
    title: "Furni App",
    description: "A furniture e-commerce app with modern UI, smooth animations, and responsive design using React and MUI.",
    src: "/furni.png",
    link: "https://github.com/AbdelrahmanMohamed-sa3oor/Furni.git",
    technologies: ["React.js", "MUI", "Framer Motion"],
  },
  {
    title: "Udemy Clone",
    description: "An educational platform inspired by Udemy, with course listings, categories, and responsive UI for learning content.",
    src: "/udemy.png",
    link: "https://github.com/AbdelrahmanMohamed-sa3oor/ProjectUdemy.git",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "upwork Clone",
    description: "A web application with a responsive design, featuring job listings, user profiles, and a dashboard for managing projects.",
    src: "/upworks.png",
    link: "https://dev-upworknew.pantheonsite.io/",
    technologies: ["WordPress"],
  },
  {
    title: "hisn-aladalah",
    description: "A responsive law firm website with service pages, lawyer profiles, and contact forms, built for a client on Nafezly.",
    src: "/hisn.png",
    link: "https://hisn-aladalah.com/",
    technologies: ["WordPress"],
  },
];
