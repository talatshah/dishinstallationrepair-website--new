import { createFileRoute } from "@tanstack/react-router";
import { IndexPage, homeHead } from "../index";

// Arabic version of / — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/")({
  head: () => homeHead("ar"),
  component: IndexPage,
});
