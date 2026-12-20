import { useRef, useState } from "react";
import { Header, Footer } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Experience from "./pages/Experience.jsx";
import Projects from "./pages/Projects.jsx";
import Writing from "./pages/Writing.jsx";
import About from "./pages/About.jsx";
import Detail from "./pages/Detail.jsx";
import { useHashRoute } from "./hooks/useHashRoute.js";
import { usePageMotion } from "./hooks/usePageMotion.js";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  const mainRef = useRef(null);
  const route = useHashRoute(mainRef);
  const [filter, setFilter] = useState("All");
  const toggleTheme = useTheme();
  usePageMotion(mainRef, route.key, route.view === "diary" ? filter : null);

  const pages = {
    home: <Home />,
    work: <Experience />,
    projects: <Projects />,
    diary: <Writing filter={filter} onFilter={setFilter} />,
    about: <About />,
  };
  return (
    <>
      <Header section={route.section} onToggleTheme={toggleTheme} />
      <main ref={mainRef} id="main" tabIndex={-1}>
        {route.view === "detail" ? (
          <Detail key={route.key} item={route.item} kind={route.kind} />
        ) : (
          pages[route.view]
        )}
      </main>
      <Footer />
    </>
  );
}
