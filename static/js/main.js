window.addEventListener("hashchange", () => {
  if (location.hash === "#main") return;
  route();
  window.scrollTo({ top: 0, behavior: "instant" });
  $("#main").focus({ preventScroll: true });
  preparePageMotion();
});
$("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  if (!motionPreference.matches) {
    root.classList.add("theme-changing");
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => root.classList.remove("theme-changing"), 300);
  }
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("manny-theme", root.dataset.theme);
  } catch (e) {}
});
try {
  const saved = localStorage.getItem("manny-theme");
  if (saved === "light" || saved === "dark")
    document.documentElement.dataset.theme = saved;
} catch (e) {}
route();
preparePageMotion();
