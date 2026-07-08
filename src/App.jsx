import { useRef, useEffect } from "react";
import { useScroll } from "framer-motion";
import Scene from "./components/Scene";
import Nav from "./components/Nav";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";
import ActLabel from "./components/ActLabel";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import "./styles.css";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scrollProgress = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const burstRef = useRef(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      scrollProgress.current = v;
    });

    let moveTimer;
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseRef.current.active = true;
      clearTimeout(moveTimer);
      moveTimer = setTimeout(() => (mouseRef.current.active = false), 120);
    };
    const onClick = () => {
      burstRef.current = 1;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);
    return () => {
      unsub();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, [scrollYProgress]);

  return (
    <>
      <Loader />
      <Cursor />
      <Scene scrollProgress={scrollProgress} mouseRef={mouseRef} burstRef={burstRef} />
      <div className="grain" />
      <Nav />
      <ScrollProgress progress={scrollYProgress} />
      <ActLabel progress={scrollYProgress} />
      <main className="content">
        <Hero />
        <About />
        <Services />
        <Work />
        <Contact />
      </main>
    </>
  );
}
