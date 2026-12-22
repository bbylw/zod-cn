import Nav from "./components/Nav";
import Landing from "./pages/Landing";
import Docs from "./pages/Docs";
import { useRoute } from "./lib/router";

export default function App() {
  const route = useRoute();

  return (
    <div id="top" className="relative min-h-dvh">
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById("main");
          if (!el) return;
          el.focus({ preventScroll: true });
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        跳到主要内容
      </a>
      <Nav route={route} />
      {route.view === "landing" ? <Landing /> : <Docs route={route} />}
    </div>
  );
}
