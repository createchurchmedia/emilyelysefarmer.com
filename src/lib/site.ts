/** Flip to false when Music, Tour, Videos, and Store should appear. */
export const launch = true;

export const site = {
  name: "Emily Elyse Farmer",
  url: "https://emilyelysefarmer.com",
  email: "emily@emilyelysemusic.com",
  tagline: "Worship pastor · Songwriter · Musician",
  description:
    "Emily Elyse Farmer is a worship pastor, songwriter, and musician. New music is on the way. Join the list to hear it first.",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/emilyelysemusic" },
    { label: "Instagram", href: "https://www.instagram.com/emilyelysemusic/" },
    { label: "X", href: "X_LINK_NEEDED" },
    { label: "YouTube", href: "https://www.youtube.com/@EmilyElyseMusic" },
    { label: "Spotify", href: "SPOTIFY_LINK_NEEDED" },
    { label: "Apple Music", href: "APPLE_MUSIC_LINK_NEEDED" },
    { label: "TikTok", href: "https://www.tiktok.com/@emilyelysemusic" },
  ],
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emily Elyse Farmer",
  jobTitle: "Worship pastor, songwriter, and musician",
  email: site.email,
  url: site.url,
  sameAs: site.socials.map((s) => s.href),
};
