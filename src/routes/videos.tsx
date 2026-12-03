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
          <img className="title-videos" src="/images/titles/videos.png?v=black" alt="Videos" />
        </h1>
        <div className="video-grid single">
          <figure>
            <img src="/images/video-still.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
