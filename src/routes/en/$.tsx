import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy language-prefixed URLs: permanently redirect to the clean Arabic
// URL, preserving query params (utm_*, gclid) and hash.
export const Route = createFileRoute("/en/$")({
  beforeLoad: ({ location, params }) => {
    const splat = (params as { _splat?: string })._splat ?? "";
    throw redirect({
      href: "/" + splat + (location.searchStr ?? "") + (location.hash ? `#${location.hash}` : ""),
      statusCode: 308,
    });
  },
});
