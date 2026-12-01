import type { Market } from "../types";

/**
 * Sarasota & Manatee County market, published as Sarasota Tails.
 * The name is town-anchored; coverage is both counties (including Venice
 * and Bradenton). Other markets in this family should be "[Town] Tails".
 * Editorial structure and voice follow the earlier Gulf Coast Pets page
 * (content/site.json, reviewed 30 Nov 2026). American spelling is used
 * for a Florida audience. Named agencies already published on the live
 * site are kept; phone numbers, hours, hold periods, park names, group
 * names, and statutes are not invented. See CONTENT_NOTES.md.
 */
const market: Market = {
  id: "sarasota-manatee",
  brand: "Sarasota Tails",
  brandTown: "Sarasota",
  brandSuffix: "Tails",
  handle: "sarasotatails",
  regionName: "Sarasota & Manatee",
  state: "Florida",
  stateAbbr: "FL",
  tagline: "Sarasota & Manatee · lost, found, adopted, walked",
  geographyCaption: "Sarasota and Manatee, from the bay to the Myakka.",
  counties: ["Sarasota County", "Manatee County"],
  seo: {
    pageTitle:
      "Sarasota Tails — lost and found, adoption, and dog-friendly Sarasota and Manatee",
    metaDescription:
      "The practical pet page for Sarasota and Manatee County — including Venice, Bradenton, and the rest of the two counties. What to do in the first hour a pet goes missing, how to help a found animal, and the local rules that catch people out.",
    ogTitle: "Sarasota Tails",
    ogDescription:
      "Lost and found, adoption, and dog-friendly places across Sarasota and Manatee County.",
  },
  contactEmail: "sarasotatails@gmail.com",
  social: [
    { label: "Facebook", handle: "sarasotatails", url: "https://www.facebook.com/profile.php?id=61597250663897" },
    { label: "Instagram", handle: "sarasotatails", url: "https://www.instagram.com/sarasotatails/" },
    { label: "YouTube", handle: "sarasotatails", url: "https://www.youtube.com/@sarasotatails" },
    { label: "X", handle: "sarasotatails", url: "https://x.com/sarasotatails" },
    // TikTok exists but the public handle is not final — do not link it yet.
    { label: "TikTok", url: "" },
    { label: "Pinterest", handle: "sarasotatails", url: "" },
  ],
  hero: {
    eyebrow: "Sarasota & Manatee County",
    headingBefore: "The first hour",
    headingEmphasis: "decides",
    headingAfter: "whether a lost dog comes home.",
    lede1:
      "A lost pet is often still close to home. The ones that never come home are usually the ones where nobody knocked on the right door in the first sixty minutes.",
    lede2:
      "This page is the checklist we wish every owner had before they needed it. Free, no signup, no app.",
    ctaPrimaryLabel: "My pet is missing",
    ctaPrimaryHref: "/lost/",
    ctaSecondaryLabel: "I found a pet",
    ctaSecondaryHref: "/found/",
    image: "/images/hero-beach-dog.jpg",
    imageAlt:
      "A reddish-brown dog running through shallow surf at sunset. Stock photograph, not a local animal.",
  },
  triage: {
    eyebrow: "01 — If your pet is missing",
    heading: "The first sixty minutes",
    kicker:
      "Do these in order. Don't stop to make a poster first — the poster is step six, not step one.",
    steps: [
      {
        title: "Search your own house first",
        body: "Twenty minutes, every room, every closet, inside the sofa, the dryer, the garage rafters, under the bed. Cats especially hide in places you would swear they cannot reach. A surprising share of “missing” pets are still inside the house.",
      },
      {
        title: "Walk the block, calling calmly",
        body: "Take the pet's favorite treat and shake the container. Call in a normal voice, not a panicked one — animals read panic and hide from it. Walk slowly in widening circles, out to about half a mile.",
      },
      {
        title: "Tell your neighbors, in person",
        body: "Knock on doors within four houses in every direction. Ask them to check garages, sheds, and screen enclosures. A dog or cat that slips into a neighbor's garage is a very common recovery — and the neighbor often does not know it is there.",
      },
      {
        title: "Post to the county groups, with the right details",
        body: "Post the species, color, size, sex, collar, the exact cross-streets, and the time. Do not post the pet's name — some people will call the name and the animal will come to them, and you want the finder to call you instead. Include one clear photo. (The specific group names for this area are being verified and will be listed in the directory below.)",
      },
      {
        title: "Call the shelters and Animal Services",
        body: "Call Sarasota County Animal Services at 941-861-9500 (lost-and-found voicemail 941-861-9501). Lost-and-found hours, checked Nov. 30, 2026, are Monday–Friday 9 a.m.–4:30 p.m., Saturday 10 a.m.–4:30 p.m., and Sunday noon–3 p.m. In Manatee County, call Animal Welfare at 941-742-5933 (Bishop Animal Shelter). Intake and lost-and-found hours at Bishop are Monday–Saturday 10 a.m.–5 p.m. and Sunday 1 p.m.–4 p.m. Ask what the hold period is — a hold period was not published on the official pages checked that day. Also call nearby rescues; verified local organizations are listed in the directory below.",
      },
      {
        title: "Then make the poster",
        body: "Big photo, big phone number, five words maximum. For example: “LOST DOG — BLACK LAB — your number.” Put it at eye level at the intersections within half a mile. Not on the door of your own house — nobody reads that.",
      },
    ],
    note: "A microchip and a tag are the two things that most reliably bring animals home. If your pet is not chipped, that is the first thing to fix when this is over.",
  },
  found: {
    eyebrow: "02 — If you found a pet",
    heading: "You found someone's animal",
    kicker:
      "Three things, in this order. Many found pets go home within a couple of days without ever going to a shelter.",
    steps: [
      {
        title: "Check for a chip before anything else",
        body: "Vet clinics and county animal services typically scan for a chip. Ask whether they will do it without an appointment, and whether there is a fee, before you go. It is usually the fastest path home. Do not skip this because the animal looks unowned.",
      },
      {
        title: "Post it, but withhold one detail",
        body: "Post the species, color, general area, and the time found. Hold back one identifying detail — a distinctive marking, a collar color, a scar. That detail is how you confirm the person claiming the animal is actually the owner.",
      },
      {
        title: "Report it to the county, even if you plan to foster",
        body: "Florida may require found animals to be reported to the county — we are confirming the current statute and each county's procedure before stating that as a rule. Reporting also creates the record that lets the owner find you. Ask the county whether you can foster the animal yourself while the report is active, rather than assuming you must surrender it.",
      },
    ],
    note: "Never hand an animal to someone who cannot describe the detail you withheld. That is the whole reason you withheld it.",
  },
  adopt: {
    eyebrow: "03 — Before you adopt",
    heading: "Five questions that save a surrender",
    kicker:
      "Animals are often returned for reasons that were knowable before adoption. Ask these first.",
    questions: [
      {
        title: "What is this animal's energy level at home, not at the shelter?",
        body: "Shelters are stressful and animals behave differently there. A dog that seems calm in a kennel may be a dog that needs two hours of running a day. Ask a volunteer who has fostered it, not just the person at the front desk.",
      },
      {
        title: "How long has it been here, and how many homes has it had?",
        body: "Long-stay animals are not bad animals, but they are often poorly matched ones. A pet on its third home needs a specific answer about why the first two did not work.",
      },
      {
        title: "What medical history do you actually have?",
        body: "Heartworm status, dental, prior surgeries, and whether the animal is already on prevention. Ask for the record, not the summary. Heartworm treatment is expensive and slow, and in Florida it is a cost worth asking about before you sign.",
      },
      {
        title: "What happens if it does not work out?",
        body: "A rescue that will take the animal back is a rescue that will not add to the shelter population. Ask explicitly. Get it in writing if you can.",
      },
      {
        title: "What does this animal need that I have not thought about?",
        body: "Fenced yard, no stairs, no cats, no small children, a quieter street. The answer to this question is often the reason an adoption fails, and it is almost always knowable in advance.",
      },
    ],
    note: "Adopting opens a kennel space and is usually less expensive than buying. We are confirming current shelter capacity in Sarasota and Manatee before repeating any claim about animals without homes, or about animals being killed.",
  },
  places: {
    eyebrow: "04 — Where you can actually take a dog",
    heading: "Off-leash, on-leash, and the rules nobody tells you",
    kicker:
      "Rules vary by beach, by park, and by season. The beach and park details below were checked against official county and city pages on Nov. 30, 2026. Confirm before you go — hours and closures change.",
    cards: [
      {
        tag: "Beaches",
        title: "Most beaches here do not allow dogs",
        body: "Manatee County does not allow dogs on county beaches, boardwalks, or adjacent walking paths, except service dogs (county 311, updated Sept. 15, 2026). In Sarasota County, the City of Venice describes Brohard Paw Park at 1850 S. Harbor Drive, Venice, as the only beach area in the county where dogs are allowed. Stay inside the posted signs that mark where the dog beach ends; South Brohard Park, just to the south, is for people only. The city lists Brohard hours as 7 a.m.–dusk; the county lists park hours as 6 a.m.–10 p.m. Follow posted signs, or call 311 or 941-861-5000, before you go.",
        verification: "Checked Nov. 30, 2026. Brohard hours conflict between city and county pages — do not treat either time as settled.",
      },
      {
        tag: "Parks",
        title: "Official off-leash parks in both counties",
        body: "Sarasota County’s official directory lists off-leash dog parks at 17th Street Park (4570 and 4730 17th St., Sarasota), Bay Street Park (300 Bay St., Osprey), Lakeview Park (7255 Hand Road, Sarasota; park hours 6 a.m. to sunset), and Woodmere Park (3951 Woodmere Park Blvd., Venice), plus the Brohard Paw Park dog beach in Venice. Dogs are not allowed in playgrounds, athletic fields, or other areas not designated for dogs. “Dog-friendly” parks on the same list still require a hand-held leash of 6 feet or less. Manatee County’s official off-leash parks are Laurie Crawford Dog Park at G.T. Bray Park (2802 51st St. W., Bradenton; sunrise to sunset unless posted, with separate large- and small-dog areas) and Christina Turley Dog Park at Blackstone Park in Palmetto (sunrise to sunset unless posted). Both Manatee parks have weekday morning maintenance closures and a last-Friday pesticide closure — check the county pages before you go.",
        verification: "Names and addresses checked Nov. 30, 2026. Woodmere’s posted 9 a.m.–5 p.m. hours appear to be the indoor facility, not clearly the dog park. Individual hours for 17th Street and Bay Street were not fetched from park-detail pages.",
      },
      {
        tag: "Dining",
        title: "Dogs at outdoor tables depend on state law and the restaurant",
        body: "Florida has a statute governing dogs in outdoor dining areas. The usual conditions people cite are that it is at the restaurant's discretion, the dog is on a leash, and the area is not enclosed — we are confirming the current statute before treating that as settled. Always ask the restaurant before you sit. We do not claim that most local patios allow dogs until that is checked.",
        verification: "Pending confirmation of the Florida statute.",
      },
      {
        tag: "Heat",
        title: "The pavement rule that matters as much as any leash law",
        body: "A widely used field test: if you cannot hold the back of your hand on the pavement for five seconds, it is too hot for paws. In Sarasota, from late spring through early fall, that often means walking early in the morning or after the pavement has cooled in the evening. Paw burns are a common, preventable injury in hot climates. Adjust the hours to the day you are actually out.",
        verification: "Practical advice, not a cited local injury statistic.",
      },
    ],
    note: "Rules change. Confirm with the county or the venue before you go. We update this page, but we are not the authority.",
  },
  newsletter: {
    eyebrow: "05 — The weekly email",
    heading: "One email a week. Lost pets, found pets, and what needs a home.",
    body: "Every Thursday from Sarasota Tails: the animals reported missing in Sarasota and Manatee that week, the ones found and still unclaimed, and the ones at capacity risk. No advertising, no fundraising appeals, no politics. Unsubscribe in one click.",
    ctaLabel: "Get the Thursday email",
    cadence: "Thursday",
    note: "If a pet is missing right now, do not wait for the email. Use the checklist.",
  },
  about: {
    eyebrow: "About",
    heading: "Why this exists",
    paragraphs: [
      "Sarasota Tails is a free, local page for the practical side of having an animal in Sarasota and Manatee County. The name is anchored in Sarasota; the coverage includes both counties — Venice, Bradenton, and the rest of the area. Not product reviews, not cute videos — the information that decides whether a lost pet comes home and whether an adoption holds.",
      "We are not a rescue, a shelter, or a veterinary practice. We do not take in animals and we cannot give medical advice. When we point you to a rescue or a county service, it is because they are the right people to call, not because we are paid to.",
      "Local details are checked against the county, the state, or the rescue itself before they are published as confirmed. Names, phone numbers, hours, fees, and park rules in the directory were checked against official pages on Nov. 30, 2026; remaining gaps and conflicts are marked. If you find something wrong, tell us and we will fix it.",
    ],
  },
  directory: {
    heading: "Local numbers and places",
    intro:
      "These entries were checked against official county and organization pages on Nov. 30, 2026, and are marked verified when the name, phone, or address was stated clearly. Hours change, and a few official pages disagree with each other — those conflicts are noted. Lost-and-found social groups are still being confirmed. If you need to act today and something here might be stale, use the official website or call the number listed.",
    entries: [
      {
        category: "County animal services",
        name: "Sarasota County Animal Services (Sarasota County Sheriff’s Office)",
        phone: "941-861-9500",
        url: "https://www.sarasotasheriff.org/programs_and_amp_services/animal_services/",
        hours: "Lost and found: Mon–Fri 9 a.m.–4:30 p.m.; Sat 10 a.m.–4:30 p.m.; Sun noon–3 p.m. Admin office: Mon–Fri 8 a.m.–4:30 p.m., closed weekends.",
        notes:
          "8451 Bee Ridge Road, Sarasota, FL 34241. Lost-and-found voicemail: 941-861-9501. Adoption hours are Mon–Fri 9 a.m.–4:30 p.m.; Sat 10 a.m.–4:30 p.m.; Sun noon–3 p.m. Adoption fees checked Nov. 30, 2026: cats and kittens $60; dogs and puppies $70, including spay/neuter, rabies vaccination and county license (or a prepaid voucher), and a microchip. A stray hold period was not published on the pages checked.",
        verified: true,
        placeholder: false,
      },
      {
        category: "County animal services",
        name: "Manatee County Animal Welfare Division (Bishop Animal Shelter)",
        phone: "941-742-5933",
        url: "https://www.mymanatee.org/departments/community-and-veterans-services-department/animal-welfare-division",
        hours: "Intake / lost and found at Bishop: Mon–Sat 10 a.m.–5 p.m.; Sun 1 p.m.–4 p.m.",
        notes:
          "Bishop Animal Shelter, 5718 21st Avenue West, Bradenton, FL 34209. Cat Town (cats): 216 6th Avenue East, Bradenton. Adoption fees checked Nov. 30, 2026: dogs and puppies $50; adult cats $25; kittens $50. Every Tuesday is Half Price Tuesday. Manatee County residents still pay a $20 annual license — the same official page says both that the adoption fee includes a county license and that the license is extra, so treat the $20 as due until the county clarifies. Official adoption-hour pages disagree on whether weekday dog adoption ends at 5 p.m. or 6 p.m. — call or use mymanatee.org/adopt before you go. One Blackstone Park page also prints 941-747-5933; the number on Animal Welfare adoption and license pages is 941-742-5933, which is the one listed here.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Rescues and shelters",
        name: "Humane Society of Sarasota County",
        phone: "941-955-4131",
        url: "https://www.hssc.org/pets/pet-adoptions",
        hours: "Mon–Fri 10 a.m.–6 p.m.; Sat 10 a.m.–4 p.m.; Sun closed.",
        notes: "2331 15th Street, Sarasota, FL 34237. Look for the Adoption Center sign. No appointment required for most visits. Fees checked Nov. 30, 2026: puppies and small adult dogs (25 lbs or less) $300; medium and large adult dogs $85; kittens 5 months and younger $100; adult cats $50; seniors 7 and older fee-waived under Chloe’s Promise; a $13 Sarasota County rabies license and tag may still apply.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Rescues and shelters",
        name: "Cat Depot (cats only)",
        phone: "941-366-2404",
        url: "https://catdepot.org/visit/",
        hours: "Open daily 10 a.m.–6 p.m.",
        notes: "2542 17th Street, Sarasota, FL 34234. Walk-in visitors welcome. The visit page says time with cats is limited to potential adopters who have completed an application. Typical adoption fees on the FAQs page, checked Nov. 30, 2026: kittens under 1 year $100; adult cats 1–8 years $75; senior cats adopted to senior citizens $25; specialty breeds may cost more. Fees “vary based on age and other facts.”",
        verified: true,
        placeholder: false,
      },
      {
        category: "Rescues and shelters",
        name: "Satchel’s Last Resort",
        phone: "941-924-5070",
        url: "https://satchelslastresort.org/about-satchels-last-resort/contact-us/",
        hours: "Listed as 10 a.m.–6 p.m.; the contact page does not say which days of the week.",
        notes: "8101 Coash Road, Sarasota, FL 34241 (off Clark Road, east of I-75 at exit 205). Official name is Satchel’s Last Resort, not “Last Chance.” Viewing is by appointment; walk-ins may be accommodated if staff is available. Dog fees checked Nov. 30, 2026: adults 1–7 years $175; puppies up to 1 year $225; seniors 8+ $135; senior dog to a senior adopter $75. Cat fees: adults 1–10 years $75; kittens up to 1 year $100; seniors 11+ $35.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Rescues and shelters",
        name: "Humane Society of Manatee County",
        phone: "941-747-8808",
        url: "https://humanemanatee.org/contact-2/",
        hours: "Adoption center: Tue–Sat 10 a.m.–4 p.m., closed 12–1 p.m. for lunch; closed Sun and Mon.",
        notes: "Second Chance Adoption Center, 2515 14th Street W., Bradenton, FL 34205 (adoptions, ext. 313). Separate from county Animal Welfare. One fees-page sentence also says 10 a.m.–5 p.m.; the contact page, footer, and hours box all say 10 a.m.–4 p.m. with the lunch break, which is what is listed here. Confirm before you go. Cat fees checked Nov. 30, 2026: kittens 2–6 months $95; cats 6 months–6 years $75; over 6 years $45 (those figures include the adoption fee and rabies tag). Dog and puppy fees are listed on their adoption-fees page and vary by age and weight.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Low-cost clinics",
        name: "Animal Rescue Coalition (ARC)",
        phone: "941-957-1955",
        url: "https://www.arcsrq.org/pricing",
        hours: "Mon–Fri 8 a.m.–5 p.m.; closed Saturday and Sunday.",
        notes:
          "6320 Tower Lane, Sarasota, FL 34240. Text 941-321-1600. A $50 deposit is required to book surgery and is applied to the price. Dogs over 100 pounds are not accepted. Income-based cat spay prices checked Nov. 30, 2026: $110 if household income is under $75,000, or $130 at $75,000 and above; dog prices scale by weight on the pricing page. For qualifying residents (proof of Food Stamps, WIC, or Medicaid — and in Sarasota, also SSI, SSDI, or Free School Lunch) the county-funded rate is $25 in Sarasota County and free in Manatee County. Do not read that as free for every Manatee resident. Confirm when you book.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Low-cost clinics",
        name: "Humane Society of Manatee County Veterinary Clinic",
        phone: "941-747-8808",
        url: "https://humanemanatee.org/clinic/spay-neuter/",
        hours: "Spay/neuter Mon–Fri by appointment; check-in 8 a.m.; pickup by 4 p.m. Clinic vaccines listed as six days a week by appointment.",
        notes:
          "2415 14th Street W., Bradenton, FL 34205 (Option 1 on the phone menu). Separate from the Second Chance Adoption Center next door. Cat neuter $60 and cat spay $70, checked Nov. 30, 2026. Dog spay/neuter prices vary by age and weight and are posted with increases effective Jan. 1, 2027. The same spay/neuter page conflicts on whether a cat-surgery deposit is $25 or is not required; confirm when booking. Individual vaccine prices were not listed on the vaccine page checked that day.",
        verified: true,
        placeholder: false,
      },
      {
        category: "Lost-and-found groups",
        name: "",
        notes:
          "Specific Facebook or community group names for Sarasota and Manatee will appear here once they are verified as current and official or widely used. No group names were confirmed in the Nov. 30, 2026 fact check.",
        verified: false,
        placeholder: true,
      },
    ],
  },

  photos: [
    {
      file: "/images/hero-beach-dog.jpg",
      alt: "A reddish-brown dog running through shallow surf at sunset.",
      photographer: "Justin Aikin",
      source: "unsplash",
      pageUrl: "https://unsplash.com/photos/N04FIfHhv_k",
      note: "Stock photo, not a Sarasota or Manatee animal. Photographer credit should be rechecked against the Unsplash page if reused in print.",
    },
    {
      file: "/images/dogs-running.jpg",
      alt: "A corgi and a small terrier running toward the camera on a dirt path in warm evening light.",
      source: "unsplash",
      pageUrl: "https://unsplash.com/photos/photo-1548199973-03cce0bbc87b",
      note: "Photograph from Unsplash (photo-1548199973-03cce0bbc87b). Photographer name was not independently confirmed at build time; prefer the official Unsplash photo page for the byline.",
    },
    {
      file: "/images/cat-portrait.jpg",
      alt: "A black-and-white cat with green eyes resting its paws over a bamboo rail.",
      photographer: "Manja Vitolic",
      source: "unsplash",
      pageUrl: "https://unsplash.com/photos/gKXKBY-C-Dk",
      note: "Stock photo, not a local animal.",
    },
    {
      file: "/images/dog-leaning.jpg",
      alt: "A brown-and-white dog standing on a sandy shore with the water behind it.",
      source: "unsplash",
      pageUrl: "https://unsplash.com/photos/photo-1587300003388-59208cc962cb",
      note: "Photograph from Unsplash (photo-1587300003388-59208cc962cb). Photographer name was not independently confirmed at build time. Not a local beach.",
    },
    {
      file: "/images/walk-dogs.jpg",
      alt: "A dog and a cat lying together in green leaves.",
      source: "unsplash",
      pageUrl: "https://unsplash.com/photos/photo-1450778869180-41d0601e046e",
      note: "Photograph from Unsplash (photo-1450778869180-41d0601e046e). Photographer name was not independently confirmed at build time.",
    },
  ],
  footerLine: "Sarasota Tails · Sarasota and Manatee County, Florida",
};

export default market;
