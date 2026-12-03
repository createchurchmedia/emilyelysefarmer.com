import { createFileRoute } from "@tanstack/react-router";
import { LyricNote } from "@/components/lyric-note";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/music")({
  head: () => ({ meta: [{ title: "Music — Emily Elyse Farmer" }] }),
  component: MusicPage,
});

function MusicPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="page-music">
          <img className="album-cover" src="/images/cover.jpg" alt="Pink anemones" />
          <div className="album-copy">
            <h1 className="script-title rise">
              <img className="title-music" src="/images/titles/music.png?v=black" alt="Music" />
            </h1>
            <p className="eyebrow">New EP coming soon</p>
            <a className="btn" href="/signup">
              Get updates
            </a>
          </div>
        </section>
        <LyricNote />
      </main>
      <SiteFooter />
    </>
  );
}
