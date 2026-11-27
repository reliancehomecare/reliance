import { createFileRoute, redirect } from "@tanstack/react-router";

// The old /pricing page. Prices are no longer published (enquiry and assessment
// first), so this URL now permanently redirects to the care packages section.
export const Route = createFileRoute("/pricing")({
  beforeLoad: () => {
    throw redirect({ to: "/services", hash: "packages", statusCode: 301 });
  },
});
