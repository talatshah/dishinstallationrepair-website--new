import { createFileRoute } from "@tanstack/react-router";
import { CctvPage, cctvHead } from "../cctv-installation";

// Arabic version of /cctv-installation — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/cctv-installation")({
  head: () => cctvHead("ar"),
  component: CctvPage,
});
