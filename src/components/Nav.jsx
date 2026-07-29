// import React, { useEffect, useState } from "react";
// import { HiMenu, HiX } from "react-icons/hi";

// const Nav = () => {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeSection, setActiveSection] = useState("home");

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
      
//       // Update active section based on scroll position
//       const sections = ['home', 'about', 'experience', 'resume'];
//       const current = sections.find(section => {
//         // const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
//       if (current) setActiveSection(current);
//     };
    
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Function to handle smooth scrolling
//   const handleScrollToSection = (id) => {
//     const element = document.getElementById(id);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//     setOpen(false);
//     setActiveSection(id);
//   };

//   const navLinks = [
//     { id: "home", label: "Home" },
//     { id: "about", label: "About" },
//     { id: "experience", label: "Experience" },
//     { id: "resume", label: "Resume" },
//   ];

//   const linkClass = (id) => 
//     `relative transition-all duration-500 text-white font-semibold after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-400 after:via-purple-500 after:to-pink-400 after:transition-all after:duration-500 hover:after:w-full ${
//       activeSection === id ? "text-blue-400 after:w-full" : ""
//     }`;

//   const ContactButton = ({ isMobile = false }) => (
//     <a
//       href="https://t.me/pechpor"
//       target="_blank"
//       rel="noopener noreferrer"
//       className={`
//         inline-block ${isMobile ? 'px-4' : 'px-6'} py-2 rounded-full 
//         border border-blue-400 text-blue-400 
//         transition-all duration-300 transform 
//         bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 
//         bg-[length:200%_200%] 
//         shadow-[0_0_15px_rgba(59,130,246,0.5),0_0_25px_rgba(139,92,246,0.3),0_0_35px_rgba(236,72,153,0.2)]
//         hover:scale-110 hover:text-white 
//         hover:shadow-[0_0_25px_rgba(59,130,246,0.7),0_0_35px_rgba(139,92,246,0.5),0_0_45px_rgba(236,72,153,0.4)]
//         animate-gradient
//       `}
//     >
//       Contact
//     </a>
//   );

//   return (
//     <>
//       {/* Main Navbar */}
//       <nav
//         className={`
//           fixed left-1/2 -translate-x-1/2 z-50 
//           transition-all duration-700 ease-in-out
//           ${scrolled 
//             ? "top-4 w-[90%] max-w-5xl h-[60px] bg-[#081b29]/95 shadow-2xl rounded-full backdrop-blur-md transition " 
//             : "top-0 w-full h-[75px] bg-[#081b29]/80 backdrop-blur-lg transition"
//           }
//         `}
//       >
//         <div className="h-full flex items-center justify-between px-6 lg:px-16">
//           {/* Logo */}
//           <div className="flex-1">
//             <button 
//               onClick={() => {
//                 window.scrollTo({ top: 0, behavior: 'smooth' });
//                 setOpen(false);
//                 setActiveSection('home');
//               }}
//               className="text-2xl font-bold text-white transition-transform duration-300 hover:scale-110 hover:text-blue-400 hover:drop-shadow-lg"
//             >
//               Pech<span className="text-blue-400">Por</span>
//             </button>
//           </div>

//           {/* Desktop Navigation */}
//           <ul className="hidden lg:flex gap-10 text-[17px]">
//             {navLinks.map(({ id, label }) => (
//               <li key={id}>
//                 <button
//                   onClick={() => handleScrollToSection(id)}
//                   className={linkClass(id)}
//                 >
//                   {label}
//                 </button>
//               </li>
//             ))}
//           </ul>

//           {/* Desktop Contact Button */}
//           <div className="hidden lg:block ml-8">
//             <ContactButton />
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setOpen(true)}
//             className="lg:hidden text-white text-3xl hover:text-blue-400 transition-colors duration-300"
//             aria-label="Open menu"
//           >
//             <HiMenu />
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Drawer */}
//       <div
//         className={`
//           fixed top-0 right-0 h-full w-[280px] bg-[#0f2a42] z-50 
//           transform transition-transform duration-700 ease-out
//           ${open ? "translate-x-0" : "translate-x-full"}
//         `}
//       >
//         <div className="flex justify-end p-6">
//           <button
//             onClick={() => setOpen(false)}
//             className="text-white text-3xl hover:text-blue-400 transition-colors duration-300"
//             aria-label="Close menu"
//           >
//             <HiX />
//           </button>
//         </div>

//         <ul className="flex flex-col gap-8 px-8 text-lg font-semibold text-white">
//           {navLinks.map(({ id, label }) => (
//             <li key={id}>
//               <button
//                 onClick={() => handleScrollToSection(id)}
//                 className={`block py-2 hover:text-blue-400 transition-colors duration-300 text-left w-full ${
//                   activeSection === id ? "text-blue-400" : ""
//                 }`}
//               >
//                 {label}
//               </button>
//             </li>
//           ))}
//           <li className="pt-4">
//             <ContactButton isMobile={true} />
//           </li>
//         </ul>
//       </div>

//       {/* Overlay */}
//       <div
//         className={`
//           fixed inset-0 bg-black/50 z-40 
//           transition-opacity duration-500 
//           ${open ? "opacity-100" : "opacity-0 pointer-events-none"}
//         `}
//         onClick={() => setOpen(false)}
//       />

//       {/* Animations CSS */}
//       <style jsx>{`
//         @keyframes gradient {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//         .animate-gradient {
//           animation: gradient 6s ease infinite;
//           background-size: 200% 200%;
//         }
//       `}</style>
//     </>
//   );
// };

// export default Nav;