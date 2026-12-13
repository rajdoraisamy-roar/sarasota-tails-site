/**
 * St. Pete Holiday Pet Supply Drive (Dec 9–20, 2026).
 * Hosted by Pistil House and Rooftop Collective; benefits Mercyful Project.
 * Facts verified from public pages (see growth/st-pete-supply-drive.md).
 * Every website link carries UTM tags so Rooftop Collective and Pistil House
 * can see traffic that came from Sarasota Tails.
 */
const utm = (url: string, medium = "website") =>
  `${url}?utm_source=sarasotatails&utm_medium=${medium}&utm_campaign=st-pete-pet-supply-drive`;

export const supplyDrive = {
  eyebrow: "St. Pete · Dec 9–20",
  heading: "Holiday Pet Supply Drive with Rooftop Collective",
  intro:
    "Our friends at Rooftop Collective and Pistil House in St. Pete are collecting pet supplies for Mercyful Project, a Tampa Bay animal rescue. Drop yours off at Pistil House between December 9 and 20.",
  where: "Pistil House · 2533 1st Ave S, St. Petersburg, FL",
  dates: "December 9–20, 2026",
  ask: "Please like, follow and share Rooftop Collective (@rooftopcollective) and Pistil House (@pistilhouse). It helps this drive reach more neighbors.",
  note: "We're not running this drive. We're cheering it on. Check Pistil House or Rooftop Collective on Instagram for what to bring.",
  rooftop: {
    name: "Rooftop Collective",
    handle: "@rooftopcollective",
    blurb: "A St. Pete creator sharing what to do and where to go around town.",
    instagram: "https://www.instagram.com/rooftopcollective/",
    site: utm("https://rooftop-collective.com/"),
  },
  pistil: {
    name: "Pistil House",
    handle: "@pistilhouse",
    blurb: "A flower, coffee and wine bar in a converted bungalow on 1st Ave S.",
    instagram: "https://www.instagram.com/pistilhouse/",
    site: utm("https://pistilhouse.com/"),
  },
  beneficiary: {
    name: "Mercyful Project",
    site: utm("https://mercyfullprojects.org/"),
  },
};
