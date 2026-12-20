import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { resolveRoute } from "./routing.js";

export function useHashRoute(mainRef) {
  const [route, setRoute] = useState(() => resolveRoute(window.location.hash));
  const firstRender = useRef(true);
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === "#main") return;
      setRoute(resolveRoute(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  useLayoutEffect(() => {
    document.title = route.title + " | Emmanuel Asante";
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  }, [route.key, route.title, mainRef]);
  return route;
}
