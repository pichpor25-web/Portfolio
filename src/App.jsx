import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Home from "./components/Home";
import Nav from "./components/Nav";
import FloatingIcons from "./assets/animation/FloatingIcon";

const App = () => {
  return (
    <Router>
      <div className="absolute inset-0 bg-black/30">
      <FloatingIcons/>
       
        <Nav />
        <Home />
      </div>
    </Router>
  );
};

export default App;