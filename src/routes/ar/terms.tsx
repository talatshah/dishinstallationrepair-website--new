import { createFileRoute } from "@tanstack/react-router";
import { TermsPage, termsHead } from "../terms";

// Arabic version of /terms — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/terms")({
  head: () => termsHead("ar"),
  component: TermsPage,
});
