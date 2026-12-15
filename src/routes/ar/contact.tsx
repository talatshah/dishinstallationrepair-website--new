import { createFileRoute } from "@tanstack/react-router";
import { ContactPage, contactHead } from "../contact";

// Arabic version of /contact — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/contact")({
  head: () => contactHead("ar"),
  component: ContactPage,
});
