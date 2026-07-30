import { Code } from "lucide-react";
import frontend from "../assets/frontend.jpg";
import backend from "../assets/backend.jpg";
import iternfrontend from "../assets/iternfrontend.jpg";

export const certificates = [
  {
    name: "Frontend Development Training",
    issuer: "ETEC Center (Engineering of Technology and Electronic Center)",
    date: "2026-01-15",
    detail:
      "Completed all requirements for the Computer Training Courses covering HTML, CSS, Bootstrap, JavaScript, ReactJS, and a hands-on project course.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "ReactJS"],
    icon: Code,
    link: "#",
    image: frontend,
  },
  {
    name: "Backend Development Training",
    issuer: "ETEC Center (Engineering of Technology and Electronic Center)",
    date: "2026-06-15",
    detail:
      "Completed all requirements for the I.T Training Courses covering Basic/Advanced PHP, OOP, MySQL, Laravel, and a hands-on project course.",
    tech: ["PHP", "OOP", "MySQL", "Laravel"],
    icon: Code,
    link: "#",
    image: backend,
  },
  {
    name: "Frontend Development Internship",
    issuer: "KRU IT Solution",
    date: "2026-07-15",
    detail:
      "Successfully completed an internship in Frontend Development at KRU IT Solution, demonstrating dedication, teamwork, and commitment to professional growth.",
    tech: ["Frontend Development"],
    icon: Code,
    link: "#",
    image: iternfrontend,
  },
];