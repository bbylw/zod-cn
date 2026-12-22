import Nav from "./components/Nav";
import Landing from "./pages/Landing";
import Docs from "./pages/Docs";
import { useRoute } from "./lib/router";

export default function App() {
  const route = useRoute();

  return (
    <div id="top" className="relative min-h-dvh">
      <Nav route={route} />
      {route.view === "landing" ? <Landing /> : <Docs route={route} />}
    </div>
  );
}
