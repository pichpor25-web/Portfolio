// import React from "react";
// import { motion } from "framer-motion";
// import { FiDownload } from "react-icons/fi";
// import { MdAddIcCall, MdEmail } from "react-icons/md";
// import {
//   FaFacebook,
//   FaTelegram,
//   FaFacebookMessenger,
//   FaTwitter,
//   FaReact,
//   FaLaptopCode,
//   FaRocket,
// } from "react-icons/fa";

// // Components & Assets
// import { skills } from "./Objskill";
// import heroPic from "../assets/pic.jpg";
// import aboutPic from "../assets/picabout.jpg";

// // Animation Variants
// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.2,
//     },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// // Experience Data
// const experiences = [
//   {
//     title: "Project in school",
//     period: "2024 - Present",
//     description: [
//       "Built a lot of projects in school.",
//       "Built management systems such as student and employee management applications",
//       "Developed a library management system with book borrowing and return tracking",
//       "Created a hospital appointment booking system with doctor and patient records",
//       "Built a hotel booking system with room reservation and billing features",
//     ],
//     tech: "C, C++, Python",
//     icon: <FaLaptopCode className="text-[#64ffda] text-2xl lg:text-3xl mb-4" />,
//   },
//   {
//     title: "Internship / Frontend Developer",
//     period: "April 2026 - Present",
//     description: [
//       "Built a full-featured restaurant website at Etec School.",
//       "Implemented responsive layouts and interactive UI components using Vue and Tailwind CSS",
//       "Integrated REST API for menu data, search/filter functionality, and order management",
//       "Collaborated with backend developers to build and connect the UI with backend services",
//     ],
//     tech: "Vue, Tailwind CSS, HTML, CSS, JavaScript",
//     icon: <FaReact className="text-[#64ffda] text-2xl lg:text-3xl mb-4" />,
//   },
//   {
//     title: "Personal Projects / Frontend Developer",
//     period: "2025 – Present",
//     description: [
//       "Designed and developed a responsive e-commerce website using React and Tailwind CSS",
//       "Built reusable components and clean UI layouts.",
//       "Built a personal portfolio website to showcase projects and skills",
//     ],
//     tech: "React, Tailwind CSS, JavaScript",
//     icon: <FaRocket className="text-[#64ffda] text-2xl lg:text-3xl mb-4" />,
//   },
// ];

// // Social Links
// const socialLinks = [
//   {
//     Icon: FaFacebook,
//     link: "https://web.facebook.com/?_rdc=1&_rdr#",
//     color: "text-blue-400",
//     hover: "hover:bg-blue-500",
//     label: "Facebook",
//   },
//   {
//     Icon: FaFacebookMessenger,
//     link: "https://www.messenger.com/t/24242525865351434/",
//     color: "text-indigo-400",
//     hover: "hover:bg-indigo-500",
//     label: "Messenger",
//   },
//   {
//     Icon: FaTelegram,
//     link: "https://t.me/pechpor",
//     color: "text-sky-400",
//     hover: "hover:bg-sky-400",
//     label: "Telegram",
//   },
//   {
//     Icon: FaTwitter,
//     link: "https://twitter.com/yourprofile",
//     color: "text-cyan-400",
//     hover: "hover:bg-cyan-400",
//     label: "Twitter",
//   },
// ];

// // Footer Links
// const footerLinks = ["Home", "About", "Experience", "Resume", "Contact"];

// // Floating Contact Button Component
// const FloatingContactButton = () => {
//   const [isVisible, setIsVisible] = React.useState(false);
//   const [isHovered, setIsHovered] = React.useState(false);

//   React.useEffect(() => {
//     const handleScroll = () => {
//       setIsVisible(window.scrollY > 500);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleClick = () => {
//     window.open("https://t.me/pechpor", "_blank");
//   };

//   return (
//     <motion.div
//       className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
//       initial={{ scale: 0, opacity: 0 }}
//       animate={{
//         scale: isVisible ? 1 : 0,
//         opacity: isVisible ? 1 : 0,
//         y: isHovered ? -5 : 0,
//       }}
//       transition={{
//         type: "spring",
//         stiffness: 200,
//         damping: 15,
//       }}
//     >
//       <motion.button
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//         onClick={handleClick}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//         className="relative group"
//       >
//         {/* Pulsing ring effect */}
//         <motion.div
//           className="absolute inset-0 bg-[#64ffda] rounded-full"
//           animate={{
//             scale: [1, 1.2, 1],
//             opacity: [0.7, 0, 0.7],
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />

//         {/* Main button */}
//         <div className="relative flex items-center justify-center gap-2 bg-[#64ffda] text-[#0a192f] font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-full shadow-2xl hover:shadow-[#64ffda]/50 transition-shadow duration-300">
//           <FaTelegram className="text-lg sm:text-xl" />
//           <span className="hidden sm:inline">Contact Me</span>
//           <motion.span
//             animate={{ x: [0, 3, 0] }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               repeatDelay: 1,
//             }}
//             className="ml-1"
//           >
//             👋
//           </motion.span>
//         </div>

//         {/* Tooltip */}
//         <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
//           <div className="bg-[#0a192f] text-white text-xs sm:text-sm py-1 px-2 sm:py-2 sm:px-3 rounded-lg whitespace-nowrap border border-[#64ffda]/20">
//             Chat on Telegram!
//           </div>
//           <div className="w-2 h-2 sm:w-3 sm:h-3 bg-[#0a192f] rotate-45 absolute -bottom-1 right-3 sm:right-4 border-r border-b border-[#64ffda]/20" />
//         </div>
//       </motion.button>
//     </motion.div>
//   );
// };

// // Animated Talk Button Component
// const AnimatedTalkButton = ({ href = "https://t.me/pechpor" }) => {
//   const [ripple, setRipple] = React.useState(false);
//   const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

//   const handleMouseEnter = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     setMousePosition({
//       x: e.clientX - rect.left,
//       y: e.clientY - rect.top,
//     });
//     setRipple(true);
//     setTimeout(() => setRipple(false), 600);
//   };

//   return (
//     <a
//       href={href}
//       target="_blank"
//       rel="noopener noreferrer"
//       onMouseEnter={handleMouseEnter}
//       className="relative overflow-hidden border-2 border-[#64ffda] text-[#64ffda] py-2 px-6 sm:py-3 sm:px-8 rounded-3xl font-semibold hover:text-[#0a192f] transition-colors duration-300 group text-sm sm:text-base"
//     >
//       <span className="relative z-10 flex items-center gap-2">
//         <FaTelegram className="text-base sm:text-lg group-hover:animate-bounce" />
//         Let's Talk
//       </span>

//       {/* Animated background */}
//       <div className="absolute inset-0 bg-[#64ffda] transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

//       {/* Ripple effect */}
//       {ripple && (
//         <motion.div
//           className="absolute bg-white rounded-full"
//           initial={{
//             scale: 0,
//             opacity: 0.5,
//             x: mousePosition.x,
//             y: mousePosition.y,
//           }}
//           animate={{
//             scale: 2,
//             opacity: 0,
//           }}
//           transition={{ duration: 0.6 }}
//           style={{
//             width: "100px",
//             height: "100px",
//             transform: "translate(-50%, -50%)",
//           }}
//         />
//       )}
//     </a>
//   );
// };

// const Home = () => {
//   // Typing Animation
//   const fullText = "Welcome, ";
//   const nameText = "I'm Pech Por.";
//   const restText = " Web Developer";

//   const [typedText, setTypedText] = React.useState("");
//   const [isDeleting, setIsDeleting] = React.useState(false);
//   const [loopNum, setLoopNum] = React.useState(0);
//   const [isTypingComplete, setIsTypingComplete] = React.useState(false);

//   React.useEffect(() => {
//     const combinedText = fullText + nameText + restText;
//     const handleTyping = () => {
//       const currentLength = typedText.length;

//       if (!isDeleting) {
//         if (currentLength < combinedText.length) {
//           setTypedText(combinedText.substring(0, currentLength + 1));
//         } else {
//           setIsTypingComplete(true);
//           setTimeout(() => setIsDeleting(true), 2000);
//         }
//       } else {
//         if (currentLength > 0) {
//           setTypedText(combinedText.substring(0, currentLength - 1));
//         } else {
//           setIsDeleting(false);
//           setIsTypingComplete(false);
//           setLoopNum(loopNum + 1);
//         }
//       }
//     };

//     const timer = setTimeout(handleTyping, isDeleting ? 50 : 100);
//     return () => clearTimeout(timer);
//   }, [typedText, isDeleting, loopNum]);

//   const downloadCV = () => {
//     const link = document.createElement("a");
//     link.href = "/Portfolio/cv/Pech-Por-CV-resume.pdf";
//     link.download = "Pech-Por-CV-resume.pdf";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="font-sans overflow-x-hidden bg-[#0a192f]">
//       {/* Hero Section */}
//       <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 md:px-8 lg:px-10 pt-20 lg:pt-0 pb-16 lg:pb-[7.5rem] bg-[#0a192f]">
//         <div
//           id="home"
//           className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-20 w-full lg:w-4/5"
//         >
//           {/* Text Content */}
//           <div className="text-center lg:text-left max-w-lg order-2 lg:order-1 mt-8 lg:mt-0">
//             <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#ccd6f6] leading-tight">
//               {typedText}
//               {!isTypingComplete && (
//                 <span className="inline-block w-[3px] h-8 bg-[#64ffda] ml-1 animate-pulse" />
//               )}
//             </h1>

//             <h2 className="mt-3 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#64ffda]">
//               Frontend Developer
//             </h2>

//             <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-[#8892b0] max-w-md mx-auto lg:mx-0 leading-relaxed">
//               I specialize in building modern, responsive web applications using
//               React, TailwindCSS, and modern UI/UX principles.
//             </p>

//             {/* Action Buttons */}
//             <div className="mt-6 flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
//               <motion.button
//                 onClick={downloadCV}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-[#64ffda] text-[#0a192f] font-semibold rounded-full shadow-lg text-sm sm:text-base hover:shadow-[#64ffda]/30 transition-all duration-300"
//               >
//                 <FiDownload />
//                 Download CV
//               </motion.button>
//               <AnimatedTalkButton href="https://t.me/pechpor" />
//             </div>

//             {/* Social Links */}
//             <div className="mt-8 flex justify-center lg:justify-start gap-3 sm:gap-4 md:gap-6">
//               {socialLinks.map(({ Icon, link, color, hover, label }, idx) => (
//                 <a
//                   key={idx}
//                   href={link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={label}
//                   className={`p-2.5 sm:p-3 md:p-4 rounded-full bg-[#112240] ${color} ${hover} hover:text-white duration-300 transform shadow-lg hover:scale-110 transition-all hover:-translate-y-1`}
//                 >
//                   <Icon className="text-lg sm:text-xl md:text-2xl" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Hero Image */}
//           <div className="relative group w-40 xs:w-48 sm:w-56 md:w-64 lg:w-72 order-1 lg:order-2">
//             <div className="absolute -inset-2 bg-gradient-to-r from-[#64ffda] via-[#64ffda]/50 to-[#64ffda] rounded-3xl opacity-20 blur-xl animate-pulse" />
//             <div className="absolute inset-0 rounded-3xl overflow-hidden">
//               <div className="w-full h-full bg-gradient-to-r from-white/10 via-white/30 to-white/10 opacity-60" />
//             </div>
//             <img
//               src={heroPic}
//               alt="Pech Por"
//               className="relative w-full h-auto rounded-3xl shadow-2xl border-2 border-[#64ffda]/30 object-cover transform transition-transform duration-1000 hover:scale-105 hover:-translate-y-2"
//             />
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section
//         id="about"
//         className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-10 py-12 sm:py-16 bg-[#0a192f]"
//       >
//         <motion.div
//           initial={{ opacity: 0, y: 80 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="w-full max-w-5xl bg-[#112240] border border-[#233554] rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-10"
//         >
//           <motion.h1
//             initial={{ opacity: 0, y: -30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#ccd6f6] mb-6 sm:mb-8 md:mb-10"
//           >
//             About <span className="text-[#64ffda]">Me</span>
//           </motion.h1>

//           <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-16">
//             <motion.div
//               initial={{ opacity: 0, x: -80 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//               className="lg:w-1/2 flex justify-center"
//             >
//               <motion.div
//                 animate={{ y: [0, -15, 0] }}
//                 transition={{ duration: 4, repeat: Infinity }}
//                 className="relative"
//               >
//                 <div className="absolute inset-0 bg-[#64ffda] rounded-2xl blur-2xl opacity-20" />
//                 <img
//                   src={aboutPic}
//                   alt="About Pech Por"
//                   className="relative w-40 sm:w-48 md:w-56 lg:w-64 xl:w-72 rounded-2xl object-cover shadow-2xl border-4 border-[#64ffda]/20"
//                 />
//               </motion.div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 80 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//               className="lg:w-1/2 text-[#ccd6f6] text-sm sm:text-base md:text-lg leading-relaxed text-center lg:text-left mt-6 lg:mt-0"
//             >
//               <p className="mb-3 sm:mb-4 md:mb-6">
//                 Hello! I'm a passionate frontend developer who loves building
//                 modern, responsive, and user-friendly web applications.
//               </p>

//               <p className="mb-3 sm:mb-4 md:mb-6 text-[#8892b0]">
//                 I specialize in React and Tailwind CSS, focusing on clean UI,
//                 smooth animations, and performance.
//               </p>

//               <p className="mb-4 sm:mb-6 md:mb-8 text-[#8892b0]">
//                 I'm always learning new technologies and improving my skills to
//                 build impactful products.
//               </p>

//               <div className="flex flex-wrap justify-center lg:justify-start gap-2">
//                 {["React", "Tailwind CSS", "JavaScript", "UI/UX"].map((skill) => (
//                   <span
//                     key={skill}
//                     className="px-3 py-1 bg-[#64ffda]/10 text-[#64ffda] rounded-full text-xs sm:text-sm"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Skills Section */}
//       <section className="w-full py-12 sm:py-16 bg-[#0a192f]">
//         <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#ccd6f6]">
//             My <span className="text-[#64ffda]">Skills</span>
//           </h1>

//           <p className="mt-3 sm:mt-4 text-center text-[#8892b0] text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto">
//             Here are my main skills and how proficient I am in using them to
//             build amazing projects.
//           </p>

//           <motion.div
//             className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//           >
//             {skills.map((skill) => (
//               <motion.div
//                 key={skill.id}
//                 className="relative bg-[#112240] border border-[#233554] rounded-3xl shadow-2xl p-4 sm:p-6 flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-[#64ffda]/20 hover:border-[#64ffda]/50"
//                 variants={cardVariants}
//               >
//                 <div className="w-[80px] sm:w-[100px] md:w-[120px] h-[80px] sm:h-[100px] md:h-[120px] flex items-center justify-center mb-3 sm:mb-4">
//                   <img
//                     src={skill.image}
//                     alt={skill.title}
//                     className="h-[60px] sm:h-[80px] md:h-[100px] object-contain transition-transform duration-300 hover:scale-110"
//                   />
//                 </div>

//                 <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#ccd6f6] mb-2 sm:mb-3">
//                   {skill.title}
//                 </h2>

//                 <div className="w-full bg-[#233554] rounded-full h-2 sm:h-3 overflow-hidden">
//                   <div
//                     className="bg-gradient-to-r from-[#64ffda] to-[#64ffda]/70 h-2 sm:h-3 rounded-full transition-all duration-500"
//                     style={{ width: skill.percent }}
//                   />
//                 </div>

//                 <span className="mt-1 sm:mt-2 text-[#64ffda] font-semibold text-sm sm:text-base">
//                   {skill.percent}
//                 </span>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section
//         id="experience"
//         className="w-full py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#0a192f]"
//       >
//         <div className="max-w-6xl mx-auto">
//           <motion.h2
//             initial={{ opacity: 0, y: -30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#ccd6f6] text-center"
//           >
//             My <span className="text-[#64ffda]">Experience</span>
//           </motion.h2>

//           <motion.p
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-[#8892b0] text-center mt-2 sm:mt-3 md:mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
//           >
//             My experience and projects that shaped my journey as a frontend
//             developer.
//           </motion.p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mt-10 sm:mt-16 md:mt-20">
//             {experiences.map((exp, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 60 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.2, duration: 0.6 }}
//                 viewport={{ once: true }}
//                 className="relative bg-[#112240] border border-[#233554] rounded-3xl p-5 sm:p-6 md:p-7 shadow-2xl hover:scale-105 hover:shadow-[#64ffda]/20 hover:border-[#64ffda]/50 transition-all duration-300"
//               >
//                 <div className="mb-3 md:mb-4">{exp.icon}</div>

//                 <h3 className="font-semibold text-xl sm:text-2xl text-[#ccd6f6]">
//                   {exp.title}
//                 </h3>

//                 <p className="text-[#64ffda] text-xs sm:text-sm mt-1">
//                   {exp.period}
//                 </p>

//                 <ul className="mt-4 sm:mt-5 space-y-1.5 sm:space-y-2 text-[#ccd6f6] text-xs sm:text-sm md:text-base leading-relaxed">
//                   {exp.description.map((item, idx) => (
//                     <li key={idx} className="flex gap-2">
//                       <span className="text-[#64ffda] mt-1 flex-shrink-0">
//                         ▹
//                       </span>
//                       <span className="text-[#8892b0]">{item}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="mt-4 sm:mt-5 md:mt-6">
//                   <span className="text-xs sm:text-sm text-[#8892b0]">
//                     Tech Stack
//                   </span>
//                   <p className="mt-1 inline-block bg-[#64ffda]/10 text-[#64ffda] text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full">
//                     {exp.tech}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Resume Section */}
//       <section
//         id="resume"
//         className="w-full py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#0a192f]"
//       >
//         <div className="max-w-6xl mx-auto bg-[#112240] border border-[#233554] rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 shadow-2xl">
//           <motion.h2
//             initial={{ opacity: 0, y: -30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#ccd6f6] text-center mb-6 md:mb-8"
//           >
//             My <span className="text-[#64ffda]">Resume</span>
//           </motion.h2>

//           <motion.p
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-[#8892b0] text-center mb-6 sm:mb-8 md:mb-10 text-sm sm:text-base md:text-lg max-w-3xl mx-auto"
//           >
//             A comprehensive overview of my education, skills, and professional
//             experience
//           </motion.p>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
//             {/* Education */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="bg-[#0a192f]/50 p-4 sm:p-5 md:p-6 rounded-2xl"
//             >
//               <h3 className="text-xl sm:text-2xl font-bold text-[#ccd6f6] mb-4 sm:mb-6 flex items-center gap-2">
//                 <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-[#64ffda] text-[#0a192f] rounded-full flex items-center justify-center text-sm">
//                   🎓
//                 </span>
//                 Education
//               </h3>

//               <div className="space-y-4 sm:space-y-6">
//                 <div className="border-l-2 border-[#64ffda] pl-3 sm:pl-4">
//                   <h4 className="text-lg sm:text-xl font-semibold text-[#ccd6f6]">
//                     High School Diploma
//                   </h4>
//                   <p className="text-[#64ffda] text-sm sm:text-base">
//                     Somdach Hun Sen Phnom Penh Tmey High School
//                   </p>
//                   <p className="text-[#8892b0] text-xs sm:text-sm">
//                     2019 - 2024
//                   </p>
//                   <p className="text-[#8892b0] mt-1 sm:mt-2 text-xs sm:text-sm">
//                     Graduated with Grade C
//                   </p>
//                 </div>

//                 <div className="border-l-2 border-[#64ffda] pl-3 sm:pl-4">
//                   <h4 className="text-lg sm:text-xl font-semibold text-[#ccd6f6]">
//                     English Studies
//                   </h4>
//                   <p className="text-[#64ffda] text-sm sm:text-base">
//                     English School International Standard school.
//                   </p>
//                   <p className="text-[#8892b0] text-xs sm:text-sm">
//                     English level: Advanced
//                   </p>
//                   <p className="text-[#8892b0] text-xs sm:text-sm">
//                     Chinese level: Basic
//                   </p>
//                   <p className="text-[#8892b0] mt-1 sm:mt-2 text-xs sm:text-sm">
//                     Ongoing English language education
//                   </p>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Skills Summary */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="bg-[#0a192f]/50 p-4 sm:p-5 md:p-6 rounded-2xl"
//             >
//               <h3 className="text-xl sm:text-2xl font-bold text-[#ccd6f6] mb-4 sm:mb-6 flex items-center gap-2">
//                 <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-[#64ffda] text-[#0a192f] rounded-full flex items-center justify-center text-sm">
//                   ⚡
//                 </span>
//                 Technical Skills
//               </h3>

//               <div className="space-y-3 sm:space-y-4">
//                 {skills.slice(0, 5).map((skill) => (
//                   <div key={skill.id} className="space-y-1.5 sm:space-y-2">
//                     <div className="flex justify-between">
//                       <span className="text-[#ccd6f6] font-medium text-sm sm:text-base">
//                         {skill.title}
//                       </span>
//                       <span className="text-[#64ffda] text-sm sm:text-base">
//                         {skill.percent}
//                       </span>
//                     </div>
//                     <div className="w-full bg-[#233554] rounded-full h-1.5 sm:h-2">
//                       <div
//                         className="bg-[#64ffda] h-1.5 sm:h-2 rounded-full transition-all duration-500"
//                         style={{ width: skill.percent }}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-6 sm:mt-8">
//                 <h4 className="text-lg sm:text-xl font-semibold text-[#ccd6f6] mb-3 sm:mb-4">
//                   Languages
//                 </h4>
//                 <div className="flex flex-wrap gap-1.5 sm:gap-2">
//                   {[
//                     "Khmer (Native)",
//                     "English (Advanced)",
//                     "Chinese (Basic)",
//                   ].map((lang, idx) => (
//                     <span
//                       key={idx}
//                       className="px-2 sm:px-3 py-1 sm:py-1.5 bg-[#64ffda]/10 text-[#64ffda] rounded-full text-xs sm:text-sm"
//                     >
//                       {lang}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* Download Button */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4, duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mt-8 sm:mt-10 md:mt-12"
//           >
//             <motion.button
//               onClick={downloadCV}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-[#64ffda] text-[#0a192f] font-bold rounded-full shadow-2xl hover:shadow-[#64ffda]/30 transition-all duration-300 text-sm sm:text-base"
//             >
//               <FiDownload className="text-lg sm:text-xl" />
//               Download Complete Resume (PDF)
//             </motion.button>
//           </motion.div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="w-full bg-[#0a192f] border-t border-[#233554] text-[#ccd6f6] px-4 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 md:py-12">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
//           {/* Stay Connected */}
//           <div>
//             <h2 className="text-base sm:text-lg md:text-xl font-semibold">
//               Stay Connected
//             </h2>
//             <div className="w-8 h-1 sm:w-10 sm:h-1 bg-[#64ffda] my-1.5 sm:my-2 md:my-3 rounded-full" />
//             <p className="text-[#8892b0] text-xs sm:text-sm md:text-base">
//               Open to opportunities and collaborations. Feel free to reach out!
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h2 className="text-base sm:text-lg md:text-xl font-semibold">
//               Quick Links
//             </h2>
//             <div className="w-8 h-1 sm:w-10 sm:h-1 bg-[#64ffda] my-1.5 sm:my-2 md:my-3 rounded-full" />
//             <ul className="space-y-1 sm:space-y-2 text-[#8892b0] text-xs sm:text-sm md:text-base">
//               {footerLinks.map((item) => (
//                 <li key={item}>
//                   <button
//                     onClick={() => {
//                       const id = item.toLowerCase();
//                       const element = document.getElementById(id);
//                       if (element) {
//                         element.scrollIntoView({ behavior: "smooth" });
//                       }
//                     }}
//                     className="hover:text-[#64ffda] transition text-left w-full text-start"
//                   >
//                     {item}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h2 className="text-base sm:text-lg md:text-xl font-semibold">
//               Contact
//             </h2>
//             <div className="w-8 h-1 sm:w-10 sm:h-1 bg-[#64ffda] my-1.5 sm:my-2 md:my-3 rounded-full" />
//             <div className="text-[#8892b0] text-xs sm:text-sm md:text-base space-y-1.5 sm:space-y-2">
//               <p>Phnom Penh, Cambodia</p>
//               <div className="flex items-center gap-1.5 sm:gap-2">
//                 <MdAddIcCall className="text-[#64ffda] text-sm sm:text-base" />
//                 <span>(+855) 16 257 290</span>
//               </div>
//               <div className="flex items-center gap-1.5 sm:gap-2">
//                 <MdEmail className="text-[#64ffda] text-sm sm:text-base" />
//                 <span>porpech14@gmail.com</span>
//               </div>
//             </div>
//           </div>

//           {/* Social */}
//           <div>
//             <h2 className="text-base sm:text-lg md:text-xl font-semibold">
//               Social
//             </h2>
//             <div className="w-8 h-1 sm:w-10 sm:h-1 bg-[#64ffda] my-1.5 sm:my-2 md:my-3 rounded-full" />
//             <div className="flex gap-2 sm:gap-3 md:gap-4 text-base sm:text-lg md:text-xl">
//               {[FaFacebook, FaTelegram, FaFacebookMessenger, FaTwitter].map(
//                 (Icon, i) => (
//                   <a
//                     key={i}
//                     href={socialLinks[i].link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="p-1.5 sm:p-2 md:p-3 rounded-full bg-[#112240] hover:bg-[#64ffda] hover:text-[#0a192f] transition cursor-pointer hover:scale-110 transform duration-200"
//                     aria-label={socialLinks[i].label}
//                   >
//                     <Icon className="text-sm sm:text-base" />
//                   </a>
//                 ),
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="border-t border-[#233554] mt-6 sm:mt-8 md:mt-10 py-3 sm:py-4 text-center text-[#8892b0] text-xs sm:text-sm">
//           © {new Date().getFullYear()}{" "}
//           <span className="text-[#64ffda]">Pech Por</span>. All Rights Reserved.
//         </div>
//       </footer>

//       {/* Floating Contact Button */}
//       <FloatingContactButton />
//     </div>
//   );
// };

// export default Home;