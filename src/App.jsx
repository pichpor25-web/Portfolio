// import React from "react";
// import { BrowserRouter as Router } from "react-router-dom";
// import Home from "./components/Home";
// import Nav from "./components/Nav";
// // import FloatingIcons from "./assets/animation/FloatingIcon";

// const App = () => {
//   return (
//     <Router>
//       <div>
//       {/* <FloatingIcons/> */}
//         <Nav />
//         <Home />
//       </div>
//     </Router>
//   );
// };

// export default App;

import { useLayoutEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Certificates from "./sections/Certificates.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for the current page when storage is unavailable.
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-slate-200 font-sans antialiased">
        <Navbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((currentTheme) =>
              currentTheme === "dark" ? "light" : "dark",
            )
          }
        />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}
