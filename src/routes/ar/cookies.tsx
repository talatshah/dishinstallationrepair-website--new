import { createFileRoute } from "@tanstack/react-router";
import { CookiesPage, cookiesHead } from "../cookies";

// Arabic version of /cookies — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/cookies")({
  head: () => cookiesHead("ar"),
  component: CookiesPage,
});
