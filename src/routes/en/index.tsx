import { createFileRoute } from "@tanstack/react-router";
import { IndexPage, homeHead } from "../index";

// English homepage. The root "/" redirects to the Arabic homepage "/ar/";
// this route keeps English reachable and is the toggle counterpart of /ar/.
export const Route = createFileRoute("/en/")({
  head: () => homeHead("en"),
  component: IndexPage,
});
