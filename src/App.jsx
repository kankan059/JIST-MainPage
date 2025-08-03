import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "../src/components/Dashboard/Header";
import Home from '../src/pages/Home';
import About from '../src/pages/About'
import Projects from '../src/pages/Projects';
import Team from '../src/pages/Team';
import Events from '../src/pages/Events';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />       {/* Sahi path */}
        <Route path="/projects" element={<Projects />} /> {/* Sahi path */}
        <Route path="/team" element={<Team />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;