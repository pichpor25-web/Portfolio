import { Code } from "lucide-react";
import frontend from "../assets/frontend.jpg";
import backend from "../assets/backend.jpg";
import iternfrontend from "../assets/iternfrontend.jpg";
import computeroffice from "../assets/compuoffice.jpg";
import upper from "../assets/UpperMediate.jpg";
import pre from "../assets/preIntermediate.jpg";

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
  {
    name: "Computer Office Course",
    issuer: "CITO Computer Center",
    date: "2024-06-04",
    detail:
      "Successfully completed the Computer training course covering Microsoft Office 2021 (Word, Excel, PowerPoint, and Internet). Approved on behalf of the Director of Phnom Penh Municipal Department of Education Youth and Sport.",
    tech: ["Word", "Excel", "PowerPoint", "Internet"],
    icon: Code,
    link: "#",
    image: computeroffice,
  },
  {
    name: "Upper-Intermediate English Program",
    issuer: "International Standard School",
    date: "2025-07-10",
    detail:
      "Successfully completed the Upper-Intermediate level Part-time English Program and awarded Grade C.",
    tech: ["English Communication", "Grammar", "Writing"],
    icon: Code,
    link: "#",
    image: upper, // Replace with your image import variable
  },
  {
    name: "Pre-Intermediate English Program",
    issuer: "International Standard School",
    date: "2023-12-27",
    detail:
      "Successfully completed the Pre-Intermediate level Part-time English Program and awarded Grade B.",
    tech: ["English Communication", "Grammar", "Writing"],
    icon: Code,
    link: "#",
    image: pre, // Replace with your image import variable
  },
];