import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/tour")({
  head: () => ({ meta: [{ title: "Tour — Emily Elyse Farmer" }] }),
  component: TourPage,
});

function TourPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-signup">
        <h1 className="script-title rise">
          <img src="/images/titles/tour.png?v=black" alt="Tour" />
        </h1>
        <p className="center-note">No current tour dates available.</p>
        <p className="center-note">
          <a className="text-link" href="/signup">
            Sign up
          </a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
