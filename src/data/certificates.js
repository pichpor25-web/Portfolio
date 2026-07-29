import { Code } from "lucide-react";
import shopComputer from "../assets/shopComputer.png";
import food from "../assets/food.png";

export const certificates = [
  {
    name: "Certificate 1",
    issuer: "Issuer 1",
    date: "2022-01-01",
    detail: "This is a certificate.",
    tech: ["Tech 1", "Tech 2"],
    icon: Code,
    link: "https://example.com",
    image: shopComputer,
  },
  {
    name: "Certificate 2",
    issuer: "Issuer 2",
    date: "2022-02-01",
    detail: "This is another certificate.",
    tech: ["Tech 3", "Tech 4"],
    icon: Code,
    link: "https://example.com",
    image: food,
  },
];