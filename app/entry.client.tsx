import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

// Static hosts also serve directory indexes by their literal filename.
const { pathname, search, hash } = window.location;
if (pathname.endsWith("/index.html")) {
  window.history.replaceState(window.history.state, "", pathname.slice(0, -"index.html".length) + search + hash);
}

startTransition(() => {
  hydrateRoot(document, <StrictMode><HydratedRouter /></StrictMode>);
});
