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
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
