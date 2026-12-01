import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader, SocialRow } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Emily Elyse Farmer" },
      {
        name: "description",
        content:
          "Emily Elyse Farmer grew up singing in church in Westfield, Indiana. She is a worship pastor, songwriter, and musician.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-about">
        <h1 className="script-title rise">
          <img src="/images/titles/about.png?v=black" alt="About" />
        </h1>
        <SocialRow />
        <img
          className="bio-portrait"
          src="/images/about-portrait.jpg"
          alt="Pink cosmos flowers"
        />
        <div className="bio-copy">
          <p>
            Emily Elyse Farmer grew up in Westfield, Indiana. Some of her earliest memories of
            music are in church, singing with her mom when she was little. On Father’s
            Day, she, her mom, and her sister would sing together, mostly Point of Grace
            songs, because it was something her dad loved. That is where she learned to
            harmonize.
          </p>
          <p>
            She loved worship songs for what they could do that nothing else quite did:
            draw a person closer to God.
          </p>
          <p>
            She studied classical music, opera, and voice. What stayed with her was the
            foundation, how to sing well, and how many kinds of music that foundation can
            hold.
          </p>
          <p>
            At Christ for the Nations she studied worship leading and the theology of
            worship in Scripture: why the church sings, who it is for, and what praise
            actually means. She learned that the one English word “praise” covers several
            Hebrew words, each with its own heart posture and physical expression. The
            first song she led on that stage was “All Who Are Thirsty.” In that moment
            she knew this was what she was supposed to do, to use the gift for worshiping
            God and for leading other people into it. Everything else felt empty beside
            it.
          </p>
          <p>
            Since then she has led worship in New York, served as creative arts director
            at a church in Hawaii, and now serves as a worship pastor at a church in
            Westfield.
          </p>
          <p>
            The writers she returns to, Kari Jobe, Brian and Jenn Johnson, Rita Springer,
            Corey Asbury, Cody Carnes, Benjamin William Hastings, and, outside worship,
            Sara Bareilles, shape what she wants her own songs to be. Deep, rich, and
            poetic. Not another surface line she has already heard, but a real emotion
            said in a way that helps someone else say it to the Lord.
          </p>
          <p>
            She hopes that after someone hears her music, or reads her story, they can
            see God in their own life and find words for what they feel.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
