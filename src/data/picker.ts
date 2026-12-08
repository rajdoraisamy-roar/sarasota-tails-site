/**
 * Interest picker MOCKUP (preview only, not linked from the live site).
 * Only facts already on the live site (src/data/markets/sarasota-manatee.ts,
 * checked Nov. 30, 2026; shelter and county numbers re-checked Dec. 8, 2026)
 * are used. Anything we have not verified says "Coming soon". No businesses
 * are invented or contacted.
 */
export type Link = { label: string; href: string; external?: boolean };
export type Item = { name: string; detail: string; phone?: string; url?: string };
export type Topic = {
  slug: string;
  title: string;
  tile: string;
  blurb: string;
  icon: "lost" | "adopt" | "vets" | "groomers" | "parks" | "places";
  intro: string;
  heading: string;
  items?: Item[];
  bullets?: string[];
  links?: Link[];
  comingSoon?: { title: string; body: string };
  note?: string;
  sponsor: string;
};

const shelters: Item[] = [
  { name: "Humane Society of Sarasota County", detail: "2331 15th Street, Sarasota", phone: "941-955-4131", url: "https://www.hssc.org/pets/pet-adoptions" },
  { name: "Cat Depot (cats only)", detail: "2542 17th Street, Sarasota", phone: "941-366-2404", url: "https://catdepot.org/visit/" },
  { name: "Sarasota County Animal Services", detail: "8451 Bee Ridge Road, Sarasota", phone: "941-861-9500", url: "https://www.sarasotasheriff.org/programs_and_amp_services/animal_services/" },
  { name: "Manatee County Animal Welfare (Bishop Animal Shelter and Cat Town)", detail: "5718 21st Avenue West, Bradenton", phone: "941-742-5933", url: "https://www.mymanatee.org/services-and-amenities/service-listing/service-details/adopt-a-pet" },
  { name: "Humane Society of Manatee County", detail: "Second Chance Adoption Center, 2515 14th Street W., Bradenton", phone: "941-747-8808", url: "https://humanemanatee.org/contact-2/" },
  { name: "Satchel's Last Resort", detail: "8101 Coash Road, Sarasota (viewing by appointment)", phone: "941-924-5070", url: "https://satchelslastresort.org/about-satchels-last-resort/contact-us/" },
];

export const topics: Topic[] = [
  {
    slug: "lost-pet",
    title: "Lost pet",
    tile: "Lost pet",
    blurb: "Missing someone? Start here.",
    icon: "lost",
    intro: "First, take a breath. Lost pets are often closer than you'd think, and neighbors really do help. Here's where to begin, and who to call.",
    heading: "Where to start",
    bullets: [
      "Look through the house and garage first. Cats are champion hiders.",
      "Walk the block calmly with a favorite treat, and knock on a few doors.",
      "Call Animal Services and nearby shelters, and post a clear photo in local lost-and-found groups.",
    ],
    items: [
      { name: "Sarasota County Animal Services", detail: "Lost-and-found voicemail 941-861-9501", phone: "941-861-9500", url: "https://www.sarasotasheriff.org/programs_and_amp_services/animal_services/" },
      { name: "Manatee County Animal Welfare (Bishop Animal Shelter)", detail: "Bradenton", phone: "941-742-5933", url: "https://www.mymanatee.org/departments/community-and-veterans-services-department/animal-welfare-division" },
    ],
    links: [
      { label: "The first sixty minutes (full guide)", href: "/lost/" },
      { label: "Found someone's pet?", href: "/found/" },
      { label: "Free printable lost pet checklist (PDF)", href: "/lost-pet-checklist.pdf" },
    ],
    note: "Hours change, so call before you head over. Numbers checked Dec 8, 2026.",
    sponsor: "Lost Pet Help brought to you by [Local vet – sponsor spot available]",
  },
  {
    slug: "adopt",
    title: "Adopt",
    tile: "Adopt",
    blurb: "Find a new best friend.",
    icon: "adopt",
    intro: "Bringing a pet home is a big, happy decision. These local shelters and rescues are a good place to say hello, and our five questions can help you find the right match.",
    heading: "Local shelters and rescues",
    items: shelters,
    links: [
      { label: "Five questions to ask before you adopt", href: "/adopt/" },
    ],
    note: "Every shelter does things its own way, so check its website or call before you visit. Details last checked Nov 30, 2026 (phone numbers rechecked Dec 8).",
    sponsor: "Adoption Corner brought to you by [Local pet store – sponsor spot available]",
  },
  {
    slug: "vets",
    title: "Vets",
    tile: "Vets",
    blurb: "Care for your pet.",
    icon: "vets",
    intro: "A good vet makes all the difference. We're still building our local list, and we only add places we've checked ourselves. In the meantime, here are two low-cost clinics we've already verified.",
    heading: "Low-cost clinics",
    items: [
      { name: "Animal Rescue Coalition (ARC)", detail: "6320 Tower Lane, Sarasota. Low-cost spay and neuter.", phone: "941-957-1955", url: "https://www.arcsrq.org/pricing" },
      { name: "Humane Society of Manatee County Veterinary Clinic", detail: "2415 14th Street W., Bradenton. Spay/neuter and vaccines by appointment.", phone: "941-747-8808", url: "https://humanemanatee.org/clinic/spay-neuter/" },
    ],
    comingSoon: { title: "Coming soon: local vets", body: "A neighbor-friendly directory of Sarasota and Manatee vets is on the way. We'll add it once we've verified each listing." },
    note: "Prices and hours change, so please check with the clinic.",
    sponsor: "Vet Corner brought to you by [Local vet – sponsor spot available]",
  },
  {
    slug: "groomers",
    title: "Groomers",
    tile: "Groomers",
    blurb: "Baths, trims and tidy tails.",
    icon: "groomers",
    intro: "Fresh haircut, happy pup. We're gathering local groomers, but we haven't verified any yet, so we'd rather say so than guess.",
    heading: "What's here so far",
    comingSoon: { title: "Coming soon: local groomers", body: "We'll add Sarasota and Manatee groomers once we've checked each one. Nothing is listed yet." },
    links: [{ label: "Tell us about a groomer you love", href: "mailto:sarasotatails@gmail.com?subject=A%20groomer%20we%20love", external: true }],
    sponsor: "Grooming Corner brought to you by [Local groomer – sponsor spot available]",
  },
  {
    slug: "dog-parks",
    title: "Dog parks",
    tile: "Dog parks",
    blurb: "Room to run and sniff.",
    icon: "parks",
    intro: "Every dog deserves a good romp. These are the official off-leash spots listed by the two counties. Each park has its own rules, so give the county page a quick look before you go.",
    heading: "Official off-leash spots",
    items: [
      { name: "Brohard Paw Park dog beach", detail: "1850 S. Harbor Drive, Venice. The only beach in Sarasota County where dogs are allowed.", url: "https://www.venicegov.com/things-to-do/parks-and-beaches/brohard-paw-park" },
      { name: "Lakeview Park", detail: "7255 Hand Road, Sarasota" },
      { name: "Woodmere Park", detail: "3951 Woodmere Park Blvd., Venice" },
      { name: "17th Street Park", detail: "4570 and 4730 17th St., Sarasota" },
      { name: "Bay Street Park", detail: "300 Bay St., Osprey" },
      { name: "Laurie Crawford Dog Park at G.T. Bray Park", detail: "2802 51st St. W., Bradenton. Separate large and small dog areas." },
      { name: "Christina Turley Dog Park at Blackstone Park", detail: "Palmetto" },
    ],
    links: [{ label: "More on dog-friendly rules", href: "/places/" }],
    comingSoon: { title: "Coming soon: our own park notes", body: "Neighbor tips and photos for each park, once we've visited and checked them." },
    note: "Names and addresses from the county directories, checked Nov 30, 2026. Hours and maintenance closures change, so check the county page before you go.",
    sponsor: "Dog Park Day brought to you by [Local business – sponsor spot available]",
  },
  {
    slug: "pet-friendly-places",
    title: "Pet-friendly places",
    tile: "Pet-friendly places",
    blurb: "Beaches, patios and more.",
    icon: "places",
    intro: "Out and about with your best friend? Here's what we know for sure about beaches and patios, and an honest note about what we're still checking.",
    heading: "What we know so far",
    bullets: [
      "Most beaches here don't allow dogs. Brohard Paw Park in Venice is the dog beach in Sarasota County. Manatee County beaches don't allow dogs, except service dogs.",
      "Patio dining depends on the restaurant, so always ask before you sit down. We're still confirming the Florida rules.",
      "On warm days, try the back-of-your-hand test on the pavement. If it's too hot for you, it's too hot for paws.",
    ],
    links: [{ label: "Dog-friendly rules in Sarasota and Manatee", href: "/places/" }],
    comingSoon: { title: "Coming soon: pet-friendly places", body: "A list of cafes, patios and shops that welcome pets, once we've checked each one. None are listed yet." },
    note: "Rules change. Confirm with the county or the venue before you go.",
    sponsor: "Out and About brought to you by [Local pet-friendly business – sponsor spot available]",
  },
];
