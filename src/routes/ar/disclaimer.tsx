import { createFileRoute } from "@tanstack/react-router";
import { DisclaimerPage, disclaimerHead } from "../disclaimer";

// Arabic version of /disclaimer — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/disclaimer")({
  head: () => disclaimerHead("ar"),
  component: DisclaimerPage,
});
