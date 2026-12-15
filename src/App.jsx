import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

const pageOrder = ["home", "about", "experience", "projects", "skills", "education", "contact"];

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [transition, setTransition] = useState("from-right");
  const wheelLocked = useRef(false);
  const unlockTimer = useRef(null);

  const changePage = useCallback((pageName) => {
    if (!pageName || !pageOrder.includes(pageName) || pageName === currentPage) return;

    const currentIndex = pageOrder.indexOf(currentPage);
    const nextIndex = pageOrder.indexOf(pageName);
    setTransition(nextIndex > currentIndex ? "from-right" : "from-left");
    setCurrentPage(pageName);

    requestAnimationFrame(() => {
      const page = document.getElementById(pageName);
      if (page) page.scrollTop = 0;
    });
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const currentIndex = pageOrder.indexOf(currentPage);

      if (["ArrowDown", "ArrowRight"].includes(event.key) && currentIndex < pageOrder.length - 1) {
        event.preventDefault();
        changePage(pageOrder[currentIndex + 1]);
      } else if (["ArrowUp", "ArrowLeft"].includes(event.key) && currentIndex > 0) {
        event.preventDefault();
        changePage(pageOrder[currentIndex - 1]);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, changePage]);

  useEffect(() => () => {
    if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
  }, []);

  const handleWheel = (event) => {
    // Let a section scroll internally before switching to another section.
    const activePage = document.getElementById(currentPage);
    if (!activePage) return;

    const canScrollDown = activePage.scrollTop + activePage.clientHeight < activePage.scrollHeight - 5;
    const canScrollUp = activePage.scrollTop > 5;

    if ((event.deltaY > 0 && canScrollDown) || (event.deltaY < 0 && canScrollUp)) return;
    if (Math.abs(event.deltaY) < 10 || wheelLocked.current) return;

    const currentIndex = pageOrder.indexOf(currentPage);
    const nextIndex = event.deltaY > 0 ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0 || nextIndex >= pageOrder.length) return;

    wheelLocked.current = true;
    changePage(pageOrder[nextIndex]);

    if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      wheelLocked.current = false;
    }, 750);
  };

  const sectionProps = { currentPage, transition };

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} changePage={changePage} />
      <main className="main" onWheel={handleWheel}>
        <Home {...sectionProps} changePage={changePage} />
        <About {...sectionProps} />
        <Experience {...sectionProps} />
        <Projects {...sectionProps} />
        <Skills {...sectionProps} />
        <Education {...sectionProps} />
        <Contact {...sectionProps} />
      </main>
    </div>
  );
}
