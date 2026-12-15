import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage, privacyHead } from "../privacy";

// Arabic version of /privacy — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/privacy")({
  head: () => privacyHead("ar"),
  component: PrivacyPage,
});
