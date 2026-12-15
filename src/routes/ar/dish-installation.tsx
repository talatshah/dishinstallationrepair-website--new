import { createFileRoute } from "@tanstack/react-router";
import { DishPage, dishHead } from "../dish-installation";

// Arabic version of /dish-installation — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/dish-installation")({
  head: () => dishHead("ar"),
  component: DishPage,
});
