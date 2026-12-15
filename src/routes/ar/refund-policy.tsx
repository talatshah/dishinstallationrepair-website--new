import { createFileRoute } from "@tanstack/react-router";
import { RefundPage, refundHead } from "../refund-policy";

// Arabic version of /refund-policy — same component and design,
// Arabic copy and meta come from the language in the URL.
export const Route = createFileRoute("/ar/refund-policy")({
  head: () => refundHead("ar"),
  component: RefundPage,
});
