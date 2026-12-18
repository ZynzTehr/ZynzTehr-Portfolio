import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import "./styles/global.css";
import "./styles/mission.css";
import App from "./App.tsx";
import FaultBoundary from "./components/FaultBoundary.tsx";

// Vercel answers a path that is not a file with 404.html (this same app, with
// HTTP 404). The router lives in the hash, so /nope becomes the route /#/nope.
const { pathname, search } = window.location;
if (pathname !== "/" && pathname !== "/index.html") {
  window.history.replaceState(null, "", `/#${pathname}${search}`);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FaultBoundary>
      <App />
    </FaultBoundary>
  </StrictMode>,
);
