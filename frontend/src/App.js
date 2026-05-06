import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import "@/App.css";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Pillars from "@/components/Pillars";
import Stats from "@/components/Stats";
import Coaches from "@/components/Coaches";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import JoinForm from "@/components/JoinForm";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="App grain">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Pillars />
        <Stats />
        <Coaches />
        <Pricing />
        <Testimonials />
        <JoinForm />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 1,
        syncTouch: false,
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ReactLenis>
  );
}

export default App;
