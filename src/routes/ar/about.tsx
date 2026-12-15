import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, aboutHead } from "../about";

// Arabic version of /about — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/about")({
  head: () => aboutHead("ar"),
  component: AboutPage,
});
