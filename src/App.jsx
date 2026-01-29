import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";

import { lazy, Suspense } from "react";

const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Education = lazy(() => import("./components/Education"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />

      <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </Suspense>

      <Footer />
    </>
  );
}

export default App;
