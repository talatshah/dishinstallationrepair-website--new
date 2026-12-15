import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage, servicesHead } from "../services";

// Arabic version of /services — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/services")({
  head: () => servicesHead("ar"),
  component: ServicesPage,
});
