/**
 * Interest picker data: the home page tiles and the /topics/ pages.
 * Every listing below was checked on Dec. 8, 2026 against the business's own website
 * (or the county, state or city page for parks). Nothing here is an endorsement.
 * Hours are NOT listed, except where the place's own site states them.
 * Dropped as unverifiable or closed: see /workspace/roar-pets/growth/picker-dropped.md
 */
export type Entry = { name: string; address?: string; phone?: string; url?: string; note?: string };
export type Section = { heading: string; intro?: string; flag?: string; entries: Entry[] };
export type Link = { label: string; href: string };
export type Topic = {
  slug: string; title: string; tile: string; blurb: string;
  icon: "lost" | "adopt" | "vets" | "groomers" | "parks" | "places";
  intro: string; bullets?: string[]; sections: Section[]; links?: Link[]; note?: string; listings: boolean;
};

const COUNTY_PARKS = "https://www.sarasotacountyparks.com/parks-and-facilities/discover-a-park/type-of-park/dog-parks-and-dog-friendly-parks";

export const topics: Topic[] = [
  {
    slug: "lost-pet", title: "Lost pet", tile: "Lost pet", blurb: "Missing someone? Start here.", icon: "lost", listings: true,
    intro: "First, take a breath. Lost pets are often closer than you'd think, and neighbors really do help. Here's where to begin, and who to call.",
    bullets: [
      "Look through the house, garage and yard first. Cats are champion hiders.",
      "Walk the block calmly with a favorite treat, call in your normal voice, and knock on a few doors. Ask neighbors to peek in garages, sheds and screened lanais.",
      "Call Animal Services and nearby shelters, and visit in person if you can. A clear photo helps staff recognize your pet.",
      "Post a clear photo in local lost-and-found groups with the cross-streets and when you last saw your pet. Leave out the pet's name, so a finder calls you instead.",
      "Call your microchip company to report your pet missing and make sure your phone number is current.",
      "Then make a simple poster: a big photo, a few words and your phone number, at nearby corners.",
    ],
    sections: [
      { heading: "Who to call", entries: [
        { name: "Sarasota County Animal Services (Sheriff's Office)", address: "8451 Bee Ridge Road, Sarasota, FL 34241", phone: "941-861-9500", url: "https://www.sarasotasheriff.org/programs_and_amp_services/animal_services/", note: "Lost-and-found voicemail 941-861-9501. Email lostandfound@sarasotasheriff.org." },
        { name: "Manatee County Animal Welfare (Bishop Animal Shelter)", address: "5718 21st Avenue West, Bradenton, FL 34209", phone: "941-742-5933", url: "https://www.mymanatee.org/departments/community-and-veterans-services-department/animal-welfare-division", note: "Intake and lost-and-found are at Bishop." },
        { name: "Humane Society of Sarasota County", address: "2331 15th Street, Sarasota, FL 34237", phone: "941-955-4131", url: "https://www.hssc.org/" },
        { name: "Humane Society of Manatee County", address: "2515 14th Street W., Bradenton, FL 34205", phone: "941-747-8808", url: "https://humanemanatee.org/contact-2/" },
        { name: "Cat Depot (cats)", address: "2542 17th Street, Sarasota, FL 34234", phone: "941-366-2404", url: "https://catdepot.org/visit/" },
        { name: "Suncoast Humane Society (Englewood, for the south end of Sarasota County)", address: "2620 Worth Ave, Englewood, FL 34224", phone: "941-474-7884", url: "https://humane.org/adoptions/" },
      ]},
    ],
    links: [
      { label: "The first sixty minutes (full guide)", href: "/lost/" },
      { label: "Found someone's pet?", href: "/found/" },
      { label: "Free printable lost pet checklist (PDF)", href: "/lost-pet-checklist.pdf" },
    ],
    note: "Hours change, so call before you head over.",
  },
  {
    slug: "adopt", title: "Adopt", tile: "Adopt", blurb: "Find a new best friend.", icon: "adopt", listings: true,
    intro: "Bringing a pet home is a big, happy decision. These local shelters and rescues are a good place to say hello, and our five questions can help you find the right match.",
    sections: [
      { heading: "Shelters and adoption centers", entries: [
        { name: "Humane Society of Sarasota County", address: "2331 15th Street, Sarasota, FL 34237", phone: "941-955-4131", url: "https://www.hssc.org/pets/pet-adoptions" },
        { name: "Cat Depot (cats only)", address: "2542 17th Street, Sarasota, FL 34234", phone: "941-366-2404", url: "https://catdepot.org/visit/" },
        { name: "Sarasota County Animal Services", address: "8451 Bee Ridge Road, Sarasota, FL 34241", phone: "941-861-9500", url: "https://www.sarasotasheriff.org/programs_and_amp_services/animal_services/" },
        { name: "Manatee County Animal Welfare (Bishop Animal Shelter for dogs, Cat Town for cats)", address: "5718 21st Avenue West, Bradenton, FL 34209", phone: "941-742-5933", url: "https://www.mymanatee.org/services-and-amenities/service-listing/service-details/adopt-a-pet" },
        { name: "Humane Society of Manatee County (Second Chance Adoption Center)", address: "2515 14th Street W., Bradenton, FL 34205", phone: "941-747-8808", url: "https://humanemanatee.org/contact-2/" },
        { name: "Satchel's Last Resort", address: "8101 Coash Road, Sarasota, FL 34241", phone: "941-924-5070", url: "https://satchelslastresort.org/about-satchels-last-resort/contact-us/", note: "Viewing by appointment." },
        { name: "Suncoast Humane Society", address: "2620 Worth Ave, Englewood, FL 34224", phone: "941-474-7884", url: "https://humane.org/adoptions/" },
        { name: "Englewood Animal Rescue Sanctuary (EARS)", address: "500 N. Indiana Avenue, Englewood, FL 34223", phone: "941-681-3877", url: "https://earsanimalrescue.com/adopt" },
      ]},
      { heading: "Rescue groups", entries: [
        { name: "Be The Change Cat Rescue (Sarasota)", phone: "941-923-1293", url: "https://bethechangecatrescue.org/" },
        { name: "True & Faithful Pet Rescue Mission (senior dogs, Venice)", url: "https://www.trueandfaithfulpetrescuemission.org/available-dogs" },
        { name: "Friends of Manatee County Animal Welfare (supports the county shelter)", url: "https://fomcaw.org/" },
      ]},
    ],
    links: [{ label: "Five questions to ask before you adopt", href: "/adopt/" }],
    note: "Every shelter does things its own way, so check its website or call before you visit.",
  },
  {
    slug: "vets", title: "Vets", tile: "Vets", blurb: "Care for your pet.", icon: "vets", listings: true,
    intro: "A good vet makes all the difference. Here are local practices from Venice to Lakewood Ranch, plus emergency hospitals for the scary nights. Browse, call and pick the one that feels right for you.",
    sections: [
      { heading: "Emergency and after-hours vets", flag: "If your pet is in trouble right now, call ahead and go. Hours below are as stated on each hospital's own website.", entries: [
        { name: "BluePearl Pet Hospital Sarasota", address: "7414 S. Tamiami Trail, Sarasota, FL 34231", phone: "941-923-7260", url: "https://bluepearlvet.com/hospital/sarasota-fl/", note: "Emergency care: 24/7." },
        { name: "Animal ER of University Park", address: "8440 Cooper Creek Blvd, Bradenton, FL 34201", phone: "941-355-2884", url: "https://www.animalerofuniversitypark.com/", note: "Open 24 hours, 7 days a week." },
        { name: "Veterinary Medical Center at Lakewood Ranch", address: "15205 Garnet Trail, Bradenton, FL 34211", phone: "941-739-1800", url: "https://www.lakewoodranchvet.com/", note: "24/7 emergency care." },
        { name: "Veterinary Emergency Clinic Sarasota", address: "4937 S. Tamiami Trail, Sarasota, FL 34231", phone: "941-929-1818", url: "https://vecsarasota.com/", note: "Open overnight every night. Open around the clock Friday through Monday; Tuesday to Thursday 5 p.m. to 7 a.m., per its website." },
        { name: "Bradenton Veterinary Emergency", address: "2910 Manatee Ave W, Bradenton, FL 34205", phone: "941-748-0202", url: "https://www.bradentonervet.com/", note: "After-hours emergency care, not 24 hours every day. Check its website for current hours." },
      ]},
      { heading: "Venice and Nokomis", entries: [
        { name: "Venice Animal Clinic", address: "1267 U.S. 41 Bypass S., Venice, FL 34285", phone: "941-485-9605", url: "https://veniceanimalclinic.com/" },
        { name: "Island Animal Hospital of Venice", address: "145 Miami Ave E, Venice, FL 34285", phone: "941-484-9908", url: "https://www.islandanimalhospitalofvenice.com/" },
        { name: "Bright Cross Animal Clinic", address: "4165 S. Tamiami Trail, Venice, FL 34293", phone: "941-408-9696", url: "https://www.brightcross.com/" },
        { name: "Garner Veterinary Services", address: "725 Shamrock Blvd, Venice, FL 34293", phone: "941-497-1676", url: "https://garnervs.com/" },
        { name: "Veterinary Care of Venice", address: "1080 E. Venice Ave, Venice, FL", phone: "941-488-4247", url: "http://www.vetcarevenice.com/" },
        { name: "Brandt Veterinary Clinic (Nokomis)", address: "720 N. Tamiami Trail, Nokomis, FL 34275", phone: "941-485-1555", url: "https://www.brandtvetclinic.com/" },
        { name: "Laurel Road Veterinary Clinic (Nokomis)", address: "3479 Precision Drive, Suite 112, Nokomis, FL 34275", phone: "941-480-9707", url: "https://laurelrdvetclinic.com/" },
      ]},
      { heading: "Sarasota", entries: [
        { name: "Sarasota Animal Hospital", address: "4535 Bee Ridge Road, Sarasota, FL 34233", phone: "941-371-5951", url: "https://sarasotaah.com/" },
        { name: "Sarasota Veterinary Center", address: "4019 Cattlemen Rd, Sarasota, FL 34233", phone: "941-377-3031", url: "https://www.sarasotaveterinarycenter.com/" },
        { name: "Dr. Nina's Animal Hospital Sarasota", address: "2959 Fruitville Rd, Sarasota, FL 34237", phone: "941-366-1222", url: "https://www.drnina.com/sarasota/" },
      ]},
      { heading: "North Port", entries: [
        { name: "North Port Animal Hospital", address: "14487 Tamiami Trail, North Port, FL 34287", phone: "941-426-0661", url: "https://northportanimal.com/" },
        { name: "Heron Creek Animal Hospital", address: "1319 N. Sumter Blvd, North Port, FL 34286", phone: "941-423-3503", url: "https://www.heroncreekanimalhospital.com/" },
        { name: "Toledo Blade Animal Clinic", address: "2001 Bobcat Village Center Rd, North Port, FL 34288", phone: "941-426-9502", url: "https://www.toledobladeanimalclinic.com/" },
      ]},
      { heading: "Lakewood Ranch and Bradenton", entries: [
        { name: "Animal Hospital at Lakewood Ranch", address: "9115 58th Dr E, Bradenton, FL 34202", phone: "941-751-0101", url: "https://lakewoodranchah.com/" },
        { name: "Ranch Animal Hospital", address: "11105 Corridor Place, Bradenton, FL 34211", phone: "941-745-5666", url: "https://ranchanimalhospital.com/" },
        { name: "Bayshore Animal Hospital", address: "5942 34th Street West, Bradenton, FL 34210", phone: "941-756-5544", url: "https://www.bayshoreveterinarygroup.com/" },
        { name: "DeSoto Animal Clinic", address: "2910 Manatee Ave W, Bradenton, FL 34205", phone: "941-748-2637", url: "https://desotoanimalclinic.com/" },
      ]},
      { heading: "Low-cost clinics", entries: [
        { name: "Animal Rescue Coalition (ARC)", address: "6320 Tower Lane, Sarasota, FL 34240", phone: "941-957-1955", url: "https://www.arcsrq.org/pricing", note: "Low-cost spay and neuter." },
        { name: "Humane Society of Manatee County Veterinary Clinic", address: "2415 14th Street W., Bradenton, FL 34205", phone: "941-747-8808", url: "https://humanemanatee.org/clinic/spay-neuter/", note: "Spay/neuter and vaccines by appointment." },
      ]},
    ],
    note: "Prices and hours change, so please check with the clinic.",
  },
  {
    slug: "groomers", title: "Groomers", tile: "Groomers", blurb: "Baths, trims and tidy tails.", icon: "groomers", listings: true,
    intro: "Fresh haircut, happy pup. Here are local groomers from Venice to Bradenton. Give one a call and ask about your pet's coat, size and temperament.",
    sections: [
      { heading: "Venice", entries: [
        { name: "Dogs of Venice Grooming", address: "741 Shamrock Blvd, Venice, FL 34293", phone: "941-786-7877", url: "https://dogsofvenice.com/" },
        { name: "Doggie Divine Dog Spa and Grooming", address: "2139 Tamiami Trail S., Venice, FL 34293", phone: "941-451-8116", url: "https://www.doggiedivinesalon.com/" },
      ]},
      { heading: "Nokomis and Osprey", entries: [
        { name: "Groovy Groomer Pet Spa (Nokomis)", address: "2500 N. Tamiami Trail, Nokomis, FL 34275", phone: "941-565-8567", url: "https://groovygroomerpetspa.com/" },
        { name: "Bayside Pet Resort, Osprey (boarding, daycare and grooming)", address: "718 S. Tamiami Trail, Osprey, FL 34229", phone: "941-244-4930", url: "https://baysidepetresort.com/locations/osprey-location/" },
      ]},
      { heading: "Sarasota", entries: [
        { name: "Doggo Den", address: "7326 N. Tamiami Trail, Sarasota, FL 34243", phone: "941-358-5335", url: "https://www.doggodengrooming.com/" },
        { name: "Plush Pup Sarasota", address: "2819 Bee Ridge Rd, Suite C, Sarasota, FL 34239", phone: "941-921-1843", url: "https://www.doggroomingsarasota.com/" },
        { name: "Poochie's Pampered Pups", address: "7311 Proctor Road, Sarasota, FL 34241", phone: "941-312-4969", url: "https://poochiespamperedpups.com/" },
        { name: "DOGPerfect The Landings", address: "4820 S. Tamiami Trail, Sarasota, FL 34231", phone: "941-564-0094", url: "https://dogperfect.com/universitypark/" },
        { name: "Woof Gang Bakery & Grooming Sarasota", address: "1129 S. Tamiami Trail, Sarasota, FL 34236", phone: "941-203-8334", url: "https://woofganggroomingsarasota.com/" },
      ]},
      { heading: "North Port", entries: [
        { name: "Atomic Dog Pet Salon", address: "2580 Commerce Parkway, Unit C, North Port, FL 34289", phone: "941-257-8108", url: "https://atomicdogpetsalon.com/" },
        { name: "The VIP Groomer", address: "13035 Tamiami Trail, Suite E, North Port, FL 34287", phone: "941-661-7500", url: "http://thevipgroomer.com/" },
      ]},
      { heading: "Lakewood Ranch and Bradenton", entries: [
        { name: "The Hound Lounge (Lakewood Ranch)", address: "8722 State Road 70 E, Bradenton, FL 34202", phone: "941-751-1750", url: "https://thehoundloungefl.com/lakewood-ranch" },
        { name: "Woof Gang Bakery & Grooming Lakewood Ranch", address: "8341 Market Street, Lakewood Ranch, FL 34202", phone: "941-907-9111", url: "https://woofgangbakery.com/pages/locations/lakewood-ranch" },
        { name: "Charlie's Luxury Dog Spa", address: "5234 Coral Reef Way, Bradenton, FL 34211", phone: "941-479-1021", url: "https://www.charliesluxurydogspa.com/" },
        { name: "DOGPerfect University Park", address: "5419 University Parkway, Bradenton, FL 34201", phone: "941-803-4464", url: "https://dogperfect.com/universitypark/page/grooming" },
        { name: "Pup in a Tub Pet Grooming", address: "8108 Cortez Road West, Bradenton, FL 34210", phone: "941-761-9663", url: "https://pupinatubpetgrooming.com/" },
        { name: "Groombar Bradenton", address: "7236 55th Ave E, Bradenton, FL 34203", phone: "941-241-4847", url: "https://groombar.com/bradenton" },
        { name: "Woof Gang Bakery & Grooming West Bradenton", address: "6404 Cortez Road West, Bradenton, FL 34210", phone: "941-444-6044", url: "https://woofgangbakery.com/pages/locations/west-bradenton" },
        { name: "Barking Bella Pet Grooming", address: "6600 Manatee Ave. West, Suite E, Bradenton, FL", phone: "941-243-3883", url: "https://barking-bella-pet-grooming.com/" },
      ]},
    ],
    note: "We don't list hours or prices. Call to ask.",
  },
  {
    slug: "dog-parks", title: "Dog parks", tile: "Dog parks", blurb: "Room to run and sniff.", icon: "parks", listings: true,
    intro: "Every dog deserves a good romp. These are the official off-leash spots listed by the two counties. Each park has its own rules and closures, so give the county page a quick look before you go.",
    sections: [
      { heading: "Sarasota County (Venice, Osprey and Sarasota)", entries: [
        { name: "Brohard Paw Park (off-leash dog beach)", address: "1850 S. Harbor Drive, Venice, FL 34285", url: "https://www.venicegov.com/things-to-do/parks-and-beaches/brohard-paw-park", note: "The only beach in Sarasota County where dogs are allowed. Stay inside the posted signs." },
        { name: "Woodmere Park", address: "3951 Woodmere Park Blvd., Venice, FL 34293", url: COUNTY_PARKS },
        { name: "Bay Street Park (Osprey)", address: "300 Bay St., Osprey, FL 34229", url: COUNTY_PARKS },
        { name: "Lakeview Park", address: "7255 Hand Road, Sarasota, FL 34241", url: COUNTY_PARKS, note: "Park hours 6 a.m. to sunset, per the county." },
        { name: "17th Street Park", address: "4570 and 4730 17th St., Sarasota, FL 34235", url: COUNTY_PARKS },
      ]},
      { heading: "Manatee County (Bradenton and Palmetto)", entries: [
        { name: "Laurie Crawford Dog Park at G.T. Bray Park", address: "2802 51st St. W., Bradenton, FL 34209", note: "Separate large and small dog areas. Sunrise to sunset unless posted. Weekday morning maintenance closures and a last-Friday pesticide closure." },
        { name: "Christina Turley Dog Park at Blackstone Park", address: "Palmetto, FL", note: "Sunrise to sunset unless posted. Same kind of weekday and last-Friday closures." },
      ]},
    ],
    links: [{ label: "Sarasota Dog-Friendly Map", href: "/dog-friendly-map/" }, { label: "Leashed parks and trails for walks", href: "/topics/pet-friendly-places/" }, { label: "More on dog-friendly rules", href: "/places/" }],
    note: "Names and addresses from the county directories, checked Nov 30, 2026 (Brohard re-checked Dec 8). Dogs aren't allowed in playgrounds or athletic fields.",
  },
  {
    slug: "pet-friendly-places", title: "Pet-friendly places", tile: "Pet-friendly places", blurb: "Beaches, patios, shops and trails.", icon: "places", listings: true,
    intro: "Out and about with your best friend? Here's where dogs are welcome around Sarasota, Venice and Bradenton: a dog beach, patios, shops and leashed trails. Always bring water, a leash and a bag.",
    bullets: [
      "Most beaches here don't allow dogs. Brohard Paw Park in Venice is the dog beach in Sarasota County, and Manatee County beaches don't allow dogs (service dogs excepted).",
      "Patio rules are up to each restaurant, so ask before you sit down, and keep your dog leashed beside you.",
      "Try the back-of-your-hand test on the pavement. If it's too hot for you, it's too hot for paws.",
      "Good to know: Manatee County's Perico Preserve asks visitors to leave dogs at home (service dogs excepted).",
    ],
    sections: [
      { heading: "Dog beach", entries: [
        { name: "Brohard Paw Park", address: "1850 S. Harbor Drive, Venice, FL 34285", url: "https://www.venicegov.com/things-to-do/parks-and-beaches/brohard-paw-park", note: "An off-leash dog beach. South Brohard Park next door is for people only." },
      ]},
      { heading: "Restaurants and patios", intro: "Each of these says on its own website that dogs are welcome outside.", entries: [
        { name: "Dockside Waterfront Grill (Venice)", address: "509 N. Tamiami Trail, Venice, FL 34285", phone: "941-218-6418", url: "https://docksidewaterfrontgrill.com/location-hours/", note: "Dogs on leashes are allowed on the patio." },
        { name: "BrewBurgers Back Porch (Venice)", address: "545 S. Tamiami Trail, Venice, FL 34285", phone: "941-477-0006", url: "https://brewburgers.com/back-porch/", note: "Pet-friendly patio." },
        { name: "Tamiami Tap (Sarasota)", address: "711 S. Osprey Avenue, Sarasota, FL 34236", phone: "941-500-3182", url: "https://tamiamitap.com/", note: "Says it's dog friendly." },
        { name: "Calusa Brewing (Sarasota)", address: "5701 Derek Rd, Sarasota, FL 34233", phone: "941-552-8846", url: "https://www.calusabrewing.com/faq", note: "Well-behaved dogs are welcome on the covered outdoor patio, not inside." },
        { name: "Flamingo Bay Brewing Company (Bradenton)", address: "1910 14th Street West, Bradenton, FL 34205", url: "https://www.flamingobaybrewingco.com/", note: "Dog-friendly beer garden." },
      ]},
      { heading: "Pet stores", entries: [
        { name: "DOGPerfect University Park", address: "5419 University Parkway, Bradenton, FL 34201", phone: "941-803-4464", url: "https://dogperfect.com/universitypark/", note: "Invites you to bring your dog to shop in store." },
        { name: "DOGPerfect The Landings", address: "4820 S. Tamiami Trail, Sarasota, FL 34231", phone: "941-564-0094", url: "https://dogperfect.com/universitypark/" },
        { name: "Woof Gang Bakery & Grooming Sarasota", address: "1129 S. Tamiami Trail, Sarasota, FL 34236", phone: "941-203-8334", url: "https://woofganggroomingsarasota.com/" },
        { name: "Woof Gang Bakery & Grooming Lakewood Ranch", address: "8341 Market Street, Lakewood Ranch, FL 34202", phone: "941-907-9111", url: "https://woofgangbakery.com/pages/locations/lakewood-ranch" },
        { name: "Woof Gang Bakery & Grooming West Bradenton", address: "6404 Cortez Road West, Bradenton, FL 34210", phone: "941-444-6044", url: "https://woofgangbakery.com/pages/locations/west-bradenton" },
        { name: "Petco Sarasota", address: "3800 S. Tamiami Trail, Sarasota, FL 34239", phone: "941-366-6784", url: "https://stores.petco.com/fl/sarasota/pet-supplies-sarasota-fl-2710.html" },
      ]},
      { heading: "Parks and trails (leash required)", intro: "From Sarasota County's official list of dog-friendly parks. Dogs must be on a hand-held leash of 6 feet or less, and aren't allowed in playgrounds or athletic fields.", entries: [
        { name: "The Legacy Trail", address: "Fruitville Road to the Venice Train Depot", url: COUNTY_PARKS, note: "Paved. The trail, parking areas and trailheads are dog-friendly. Open 6 a.m. to sunset." },
        { name: "Venetian Waterway Park (East)", address: "Venice Train Depot to Shamrock Park, Venice, FL 34285", url: COUNTY_PARKS, note: "Paved trail." },
        { name: "Alligator Creek Conservation and Recreation Area", address: "702 Venice East Blvd., Venice, FL 34293", url: COUNTY_PARKS },
        { name: "Shamrock Park and Nature Center", address: "3900 Shamrock Drive, Venice, FL 34293", url: COUNTY_PARKS },
        { name: "Maxine Barritt Park", address: "1800 Harbor Drive S., Venice, FL 34285", url: COUNTY_PARKS },
        { name: "Deer Prairie Creek Preserve (South Entrance)", address: "10201 S. Tamiami Trail, Venice, FL 34293", url: COUNTY_PARKS },
        { name: "Nokomis Community Park", address: "234 Nippino Trail E., Nokomis, FL 34275", url: COUNTY_PARKS },
        { name: "Blackburn Point Park (Osprey)", address: "800 and 421 Blackburn Point Road, Osprey, FL 34229", url: COUNTY_PARKS },
        { name: "Oscar Scherer State Park (Osprey)", address: "1843 S. Tamiami Trail, Osprey, FL 34229", phone: "941-483-5956", url: "https://www.floridastateparks.org/parks-and-trails/oscar-scherer-state-park/experiences-amenities", note: "Pets are welcome in the campground and visitor areas on a 6-foot leash. Not on the swimming beach or in the lake." },
        { name: "Celery Fields", address: "6893 Palmer Blvd., Sarasota, FL 34240", url: COUNTY_PARKS },
        { name: "Phillippi Estate Park", address: "5500 S. Tamiami Trail, Sarasota, FL 34231", url: COUNTY_PARKS },
        { name: "Red Bug Slough Preserve", address: "5200 Beneva Road, Sarasota, FL 34231", url: COUNTY_PARKS },
        { name: "Culverhouse Nature Park", address: "7301 McIntosh Road, Sarasota, FL 34238", url: COUNTY_PARKS },
        { name: "Lemon Bay Park and Environmental Center (Englewood)", address: "570 Bay Park Blvd., Englewood, FL 34223", url: "https://www.scgov.net/Home/Components/FacilityDirectory/FacilityDirectory/570/" },
      ]},
    ],
    links: [{ label: "Dog-friendly rules in Sarasota and Manatee", href: "/places/" }],
    note: "Rules change. Confirm with the county or the venue before you go.",
  },
];
