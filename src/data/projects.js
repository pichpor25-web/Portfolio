import { ShoppingBag, UtensilsCrossed, BedDouble, Soup } from "lucide-react";
import shopComputer from "../assets/shopComputer.png";
import food from "../assets/food.png";

export const projects = [
  {
    name: "Computer Shop",
    image: shopComputer,
    tagline: "E-commerce storefront",
    detail:
      "Customer-facing storefront for browsing and buying tech products, built with a responsive product grid and clean checkout flow.",
    tech: ["React", "Tailwind"],
    icon: ShoppingBag,
    live: "https://computer-shop-murex.vercel.app/",
    github: "",
  },
  {
    name: "MPOS",
    image: food,
    tagline: "Restaurant point-of-sale system",
    detail:
      "Group project covering table management, product listing, and order history, plus a companion admin dashboard for the kitchen side.",
    tech: ["Vue.js", "Tailwind", "Render"],
    icon: UtensilsCrossed,
    live: "https://mpos-seven.vercel.app",
    github: "",
  },
];

export const timeline = [
  {
    period: "Apr 2026 — Present",
    title: "Frontend Developer, Intern",
    org: "Etec Center",
    detail:
      "Building responsive web applications with React, Vue.js, and Tailwind CSS. Collaborating with backend developers to wire up UI to live services, with a focus on clean layouts, reusable components, and mobile-first design.",
  },
  {
    period: "2024 — Present",
    title: "B.Sc. Computer Science",
    org: "The Royal University of Phnom Penh",
    detail:
      "Faculty of Computer Science. Shipping full-stack coursework projects alongside independent builds — React and Laravel on the web side, C/C++/Python for data-structure and management-system assignments.",
  },
  {
    period: "Apr 2022 — Jan 2023",
    title: "Computer Office Certificate",
    org: "Samdech Hun Sen Phnom Penh Thmey High School × Young Life Cambodia",
    detail:
      "10-month course covering MS Word, Excel, PowerPoint, Internet & Email. Certified after a final exam.",
  },
  {
    period: "2019 — 2024",
    title: "High School Diploma",
    org: "Samdech Hun Sen Phnom Penh Thmey High School",
    detail: "",
  },
];

export const stack = {
  "frontend/": ["Tailwind CSS", "React", "Vue.js", "React Router", "Vue Router"],
  "backend/": ["Laravel", "PHP", "PostgreSQL", "MySQL"],
  "tools/": ["Axios", "Git", "jQuery", "Bootstrap"],
};

export const contact = {
  email: "porpech14@gmail.com",
  phone: "+885 16 257 290",
  github: "https://github.com/pichpor25-web",
  location: "Phnom Penh, Cambodia",
};
