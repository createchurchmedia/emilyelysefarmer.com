import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/store")({
  head: () => ({ meta: [{ title: "Store — Emily Elyse Farmer" }] }),
  component: StorePage,
});

function StorePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-signup">
        <h1 className="script-title rise">
          <img className="title-shop" src="/images/titles/shop.png?v=black" alt="Shop" />
        </h1>
        <p className="center-note">New items coming soon.</p>
        <div className="shop-grid">
          <figure>
            <img src="/images/cover.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
          <figure>
            <img src="/images/music.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
          <figure>
            <img src="/images/about-portrait.jpg" alt="" />
            <figcaption>Coming soon</figcaption>
          </figure>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
