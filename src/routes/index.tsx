import { createFileRoute } from "@tanstack/react-router";
import { LyricNote } from "@/components/lyric-note";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <SiteHeader overlay />
      <main id="main">
        <section className="hero" id="top">
          <img
            src="/images/hero.jpg?v=still"
            alt="A field of pink and burgundy cosmos under a blue sky"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <img
              className="hero-script-img"
              src="/images/new-music-script.png?v=black"
              alt="New music coming soon"
            />
            <a className="btn ghost" href="/signup">
              Follow along
            </a>
          </div>
        </section>
        <p className="hero-bar">New EP coming soon</p>
        <LyricNote />
      </main>
      <SiteFooter />
    </>
  );
}
