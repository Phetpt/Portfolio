import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.tsx";
import { redirectLegacyProject } from "./utils/projectUrl";

if (!redirectLegacyProject()) {
  const root = createRoot(document.getElementById("root")!);
  // Mount section anchors before the browser restores scroll or follows a fragment.
  flushSync(() => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
}
