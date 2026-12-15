import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy language-prefixed URL: permanently redirect to the clean Arabic
// URL, preserving query params (utm_*, gclid) and hash.
export const Route = createFileRoute("/ar/disclaimer")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: "/disclaimer" + (location.searchStr ?? "") + (location.hash ? `#${location.hash}` : ""),
      statusCode: 308,
    });
  },
});
