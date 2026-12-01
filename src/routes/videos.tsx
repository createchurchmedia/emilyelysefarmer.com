import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/videos")({
  head: () => ({ meta: [{ title: "Videos — Emily Elyse Farmer" }] }),
  component: VideosPage,
});

function VideosPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-signup">
        <h1 className="script-title rise">
          <img src="/images/titles/videos.png?v=black" alt="Videos" />
        </h1>
        <div className="video-grid">
          <figure>
            <img src="/images/video-still.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
          <figure>
            <img src="/images/about-portrait.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
          <figure>
            <img src="/images/cover.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
