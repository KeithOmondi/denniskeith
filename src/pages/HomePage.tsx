// src/pages/HomePage.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks"; // Import your Redux state hook

import About from "../components/Layout/About";
import Contact from "../components/Layout/Contact";
import Header from "../components/Layout/Header";
import Hero from "../components/Layout/Hero";
import Projects from "../components/Layout/Projects";
import Skills from "../components/Layout/Skills";

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  // Guard: If logged in, intercept the mount and bypass the portfolio landing view
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div>
      <Header />
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </div>
  );
};

export default HomePage;