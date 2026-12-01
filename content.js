/*
  ADAPTIVECRUISECTRL: SITE CONTENT
  ======================================
  This is the only file you edit. index.html reads it and draws the site.

  Rules that keep it working:
  - Text goes inside "double quotes". If your text contains a double quote, write \" instead.
  - Every item in a list ends with a comma, except it's fine to leave one after the last item too.
  - Dates are written "YYYY-MM-DD", for example "2026-10-19".
  - If something is wrong, the site shows a yellow box at the top telling you what and where.

  Bold and italics work anywhere in your text:
    **two stars** makes bold, *one star* makes italics.

  Story "body" and "take" blocks, in any order:
    "A plain string is a paragraph."
    { h: "A section heading" }
    { list: ["First point", "Second point"] }
    { quote: "Words someone said.", by: "Name, Role" }

  Story fields:
    status:   "draft" keeps it hidden from visitors (add ?preview to the address to see drafts).
              Change it to "published" when it's ready.
    stickers: the bumper stickers on the story, by id from the stickers list below. Readers tap
              a sticker to see every story that has it. Use 1 to 3.
    bluf:     (news) 2 to 4 short bullets, the whole story at a glance. Start each with a bold label
              like **What happened:**. Readers can open "Read the full summary" for the body below.
    summary:  the short blurb on the feed. Also shown in bigger text at the top of the story.
    body:     for news, the neutral summary: what happened, who said it, what isn't known.
              For a personal post (Daily Driver, Gadget Garage), just write it.
    take:     your commentary. Shows in its own "My take" box. Leave it out on personal posts.
    reported: (news only) the outlet you're commenting on. Shows "The report" box with a link:
              reported: { outlet: "Travel Weekly", title: "Their headline", url: "https://...", date: "2026-03-06" },
    photo:    the photo at the top. Save the file in the photos folder and use src: "photos/name.jpg".
              Credit lines are built from these fields:
                credit (who), creditUrl (link to them), via (where it came from, like "Wikimedia Commons"
                or "press kit"), viaUrl, license (like "CC BY-SA 4.0"), licenseUrl, title (the photo's title).
              For a Wikimedia Commons photo fill in ALL of: title, credit (the photographer), creditUrl,
              via: "Wikimedia Commons", viaUrl (the file's page), license, licenseUrl. That meets the
              attribution rules those licenses require. Leave via and license out and the site says "on Unsplash".
    updated:  (optional) the date of your latest update, like "2026-10-20". The story shows "Updated" in its byline.
    updates:  (optional) a dated log shown in a box near the top, newest first, under a line saying the
              original post below is unchanged. Add one per check-in:
              updates: [ { date: "2026-10-20", text: "What changed. Footnotes like [^cg] work here too." } ],
    sources:  the notes behind a story. Give each an id, like id: "mj". Then write [^mj] in the text where
              it applies. The site numbers the notes in the order they appear, makes each number a link
              down to the note, and adds a back-arrow from the note to the sentence. Sources you never
              cite with [^id] are listed under "Also read". Don't use [^id] in "summary" (the feed blurb).
    gallery:  (optional) more photos shown below the story text, same fields as photo plus caption.
    Example (Unsplash photos are free to use; credit is polite):
              photo: { src: "https://images.unsplash.com/photo-...?auto=format&fit=crop&w=1200&q=70",
                       alt: "What's in the picture", credit: "Photographer", creditUrl: "https://unsplash.com/photos/..." },
    video:    (optional) the id of a video below, to link the story to that review.
  Video photo (optional): photo: { src: "photos/your-car.jpg", alt: "What's in it", credit: "Who took it", via: "press photo" }
  Video fields: "brand" and "year" (the model year). The Videos page lists newest model year first.
  Video "status": "planned", "filming", "editing" or "published".
*/

window.ACC_CONTENT = {
  site: {
    name: "adaptivecruisectrl",
    url: "https://adaptivecruisectrl.com",   // your web address, no slash at the end. Used for story links, sharing and search.
    shortName: "ACC",
    tagline: "EV and driving-tech news from a disabled driver's seat.",
    intro:
      "News, deep dives and video reviews on electric vehicles, driver assistance and autonomous rides, from a disabled driver's seat.",
    // Your business email, split at the @ so scrapers can't grep it. Format: ["name", "domain.com"]. Leave it [] to hide it.
    contactEmail: ["Ischemy22", "gmail.com"],
    social: [
      { icon: "youtube", label: "YouTube: @adaptivecruisectrl-official", url: "https://www.youtube.com/@adaptivecruisectrl-official" },
      { icon: "instagram", label: "Instagram: @adaptivecruisectrl", url: "https://www.instagram.com/adaptivecruisectrl" },
    ],
    // Visit counts, powered by GoatCounter (free, no cookies). Paste your GoatCounter code here,
    // for example "adaptivecruisectrl" if your address is adaptivecruisectrl.goatcounter.com. The README has the steps.
    analytics: { goatcounter: "adaptivecruisectrl" },
    // Reader discussion under each story, powered by giscus (free, runs on GitHub Discussions).
    // Fill these in after the site is on GitHub. The README shows where to get each value.
    // While they're blank, stories show "The horn works once the site launches."
    discussion: {
      repo: "ischemy22/adaptivecruisectrl",
      repoId: "R_kgDOVSgTRA",
      category: "Story Discussion",
      categoryId: "DIC_kwDOVSgTRM4DJRWI",
    },
  },

  // Bumper stickers: the playful labels on each story. The sidebar shows them all, bigger the more
  // they're used. Colors: orange, green, blue, purple, red, teal, yellow, gray, indigo.
  stickers: [
    { id: "one-pedal-club", label: "One-Pedal Club", color: "orange", about: "One-pedal driving, regen and the tech that does the braking for you." },
    { id: "plug-life", label: "Plug Life", color: "green", about: "Charging: the good, the bad and the out of reach." },
    { id: "robot-chauffeurs", label: "Robot Chauffeurs", color: "blue", about: "Robotaxis and rides with nobody in the driver's seat." },
    { id: "road-trip-gremlins", label: "Road Trip Gremlins", color: "purple", about: "Rentals, airports and everything that goes sideways on the way." },
    { id: "red-tape", label: "Red Tape", color: "red", about: "Laws, rules and the folks writing them." },
    { id: "fresh-off-the-lot", label: "Fresh Off the Lot", color: "teal", about: "New cars and big updates to old ones." },
    { id: "gadget-garage", label: "Gadget Garage", color: "yellow", about: "Products and gadgets that make the day a little easier." },
    { id: "daily-driver", label: "Daily Driver", color: "gray", about: "Day-to-day stuff from my life behind the wheel." },
    { id: "nerd-corner", label: "Nerd Corner", color: "indigo", about: "Tech deep dives, for the curious." },
    { id: "joy-ride", label: "Joy Ride", color: "purple", about: "Just my own thoughts and hot takes on a random car topic. No news hook, just a ride." },
  ],

  // The "Who's Driving?" page.
  about: {
    title: "Who's driving?",
    body: [
      { h: "My story" },
      "In January 2022, I was 35 years old, married to my lovely wife of 8 years, a father to a 2-year-old, newly promoted at my job, and coming off wins in two fantasy football leagues. I was having an amazingly fruitful start to my year. I started dreaming up plans to buy fast cars I was nowhere near affording. As a more realistic way to scratch the itch, I bought myself a simracing rig and spent hours practicing, trying to get faster and faster.",
      "Later that month, *cue dramatic sound effect*, an ischemic stroke forced me to go slower and slower.",
      { img: "photos/about-walking-hallway.jpg", alt: "A man seen from behind walking down a hospital hallway with a quad cane and a leg brace, a woman in scrubs beside him with a hand on his back", caption: "*...slower and slower... balder and balder :(*" },
      "As I worked to adjust to my new limitations, I realized that getting back behind the wheel wasn't going to be something I could just practice my way into. I was fortunate enough to find my way into an EV, and found that the combination of one-pedal driving, an emphasis on tech-led safety features, and continued software improvement was the way to go. After putting myself into 3 cars in 4 years and spending countless hours on research and test drives, the search for Goldilocks continues. This site and my videos are where I share what I find.",
      { h: "Why adaptivecruisectrl" },
      "I'm not a writer. I'm a driver who has had to work around a car instead of with it, and I was shocked at how hard it was to find one with the tools I need to drive.",
      "Part of why I started this: on a trip to CA, my wife, our young daughter and I arrived late one night and had to jump through far more hoops than anyone should to get a car I could safely drive (including potentially lying to get onto a hotel shuttle near the lot where Turo parking was allowed). I promised my wife I would try to help change that, and this site is how I'm keeping that promise. Here I follow the news on vehicles, usually electric (BEV) or plug-in hybrids (PHEV), and driving technology and talk about what it means for drivers and riders like me, hoping to push inclusivity in car features forward.",
      "The stories are for everyone who drives or rides with an adaptation. My own stroke shapes what I notice and what I ask, so expect that angle.",
      "One-pedal driving gets a lot of us a teeny bit closer to a normal we know we'll never get back. Driving, and the freedom that comes with it, is empowering. I don\u2019t think the people who build these cars always know how much it means.",
      "So here\u2019s my ask for anyone who builds them. Bring one-pedal driving to every EV and plug-in hybrid. Let it bring the car to a full stop, work in reverse, and hold it on a hill. Make it easy to find and easy to keep on.",
      { h: "How this site works" },
      "I'm not a first-on-the-ground reporter. I read the news other outlets break, link to the original report at the top of every story, and then say what I THINK it might mean for drivers like me.",
    ],
  },

  // The "Team Up" page.
  collaborate: {
    title: "Let's team up",
    intro: "Got a car story, a gadget that made life easier, or a question you want answered? **I want to hear it.** No pitch deck needed. A few lines in an email is plenty.",
    cards: [
      { h: "Share your ride", text: "Tell me what works in your car and what drives you nuts. Every body is different, so the more of us chime in on the same car, the more useful this gets." },
      { h: "Point me at a product", text: "A grab bar, an app, a key fob trick, a seat cushion. If it made your day easier, it might make someone else's easier too." },
      { h: "Work with me", text: "Driving instructors, OTs, advocates, other creators and carmakers: if you want real-world feedback or want to make something together, let's talk." },
    ],
    note: "I read everything. I'll always ask before I share your name or your story.",
  },

  stories: [
    {
      slug: "neurologist-self-driving-cars-assistive-device",
      title: "A neurologist says self-driving cars are the assistive device nobody markets",
      date: "2026-12-01",
      status: "published",
      stickers: ["robot-chauffeurs", "nerd-corner"],
      photo: {
        src: "photos/tesla-cybercab-street.jpg",
        alt: "A gold two-seat Tesla Cybercab parked at a curb in front of a brick building, with both upward-opening doors raised",
        caption: "Tesla Cybercab.",
        credit: "Courtesy of Tesla, Inc.", via: "Tesla media gallery", viaUrl: "https://www.tesla.com/",
      },
      gallery: [
        {
          src: "photos/tesla-cybercab-interior.jpg",
          alt: "The two-seat bench cabin of the Tesla Cybercab seen through the open door",
          caption: "Tesla Cybercab.",
          credit: "Courtesy of Tesla, Inc.", via: "Tesla media gallery", viaUrl: "https://www.tesla.com/",
        },
      ],
      reported: {
        outlet: "KevinMD",
        title: "Self-driving cars are the assistive device nobody markets",
        url: "https://kevinmd.com/2026/11/self-driving-cars-are-the-assistive-device-nobody-markets.html",
        date: "2026-11-02",
      },
      bluf: ["**What happened:** On November 2, KevinMD ran an essay by neurologist Osama Jamil arguing that self-driving cars are assistive technology that nobody is selling as assistive technology.[^kv]", "**His case:** Losing the ability to drive can end independent life, especially in rural areas. Missed follow-up appointments lead to worse outcomes, so he calls transportation a clinical issue.[^kv]", "**The pitch:** He calls it \"the most significant assistive technology I have seen in my career\" and says \"it is not being sold as one.\"[^kv]", "**The catch:** The essay ends on \"Which is where things get complicated.\"[^kv]"],
      summary: "A neurologist says self-driving cars are the assistive device nobody markets. I read his book too, and three excerpts from it are in my take.",
      body: ["Osama Jamil, MD, is a neurologist. KevinMD published his essay on November 2, 2026, credited as an excerpt from his book.[^kv]", {"h": "What he argues"}, "Dr. Jamil starts with stroke survivors going back to driving, and with how much driving asks of the brain and body: perception, thinking and movement all at once. He lists other conditions that can end driving, including ALS, Parkinson's, epilepsy, MS, neuropathy, macular degeneration and age-related decline. Losing the car, he writes, can end independent life, especially in rural areas. He adds that missed follow-up appointments lead to worse outcomes, which is why he treats transportation as a clinical issue.[^kv]", {"h": "The best assistive device nobody is marketing"}, "Under that heading he calls self-driving cars \"the most significant assistive technology I have seen in my career,\" and says \"it is not being sold as one.\" He compares the aids that exist today on cost, access and convenience. Hand controls, for example, cost thousands and need a working upper body. Then he describes the Cybercab as \"a car that has been redesigned around the assumption that the occupant is not going to do anything,\" and says that isn't because the designers were thinking about stroke patients. The essay also links a video of a blind man using the technology.[^kv]", {"h": "Where it stops"}, "The essay ends on \"Which is where things get complicated.\" It doesn't go further than that.[^kv]"],
      take: ["I hope you all had a good and restful Thanksgiving. I bought Dr. Jamil's book and read it. The essay above is an excerpt from it, but a few other parts stuck with me, particularly these. I feel very seen, and I'm glad others see it, especially someone with experience who is a medical professional. I've always thought Tesla and other companies looking to make their mark in the space could market HEAVILY to that disabled/adaptive audience, but I realize it's not the sexiest pitch. I'm sure there are liability implications, but the opportunity is there, it's needed, and it's an underserved niche if they wanted it.", {"quote": "Getting into a normal car requires a small, precise piece of choreography: duck, twist, lower, swing the legs. It’s nothing when you’re forty. It’s a project when you’re eighty, or when one side of your body doesn’t do what you tell it. A door that opens up and out and lets you sit down without folding yourself is the kind of thing that only matters if you’ve helped someone into a car who couldn’t do it alone. I have, many times.", "by": "Dr. Osama Jamil, Nobody's Driving"}, "Easy entry is the first thing I notice in a car. With right-sided weakness, how a car lets me in and out is part of whether it works for me, which is why it will be a column in my Feature Check, coming soon. Dr. Jamil has helped people into cars they couldn't get into alone, and you can tell.", {"quote": "The numbers vary by study, but somewhere between a third and two-thirds of stroke survivors are back behind the wheel within a year. Driving is one of the most demanding things an ordinary brain does: it requires cognition, perception, emotional control, and motor control, all at once, and a stroke can take a piece out of any of them. So a good many of the people who resume driving are doing it with deficits they can’t perceive: a slice of visual field that’s simply gone, a reaction time that’s slowed by a few hundred milliseconds that they’d swear is normal.", "by": "Dr. Osama Jamil, Nobody's Driving"}, "The part that gets me is the deficits you can't perceive. A missing slice of visual field or a reaction time a few hundred milliseconds slow is the kind of thing you can't catch from the driver's seat. Cameras and sensors can, and the alerts a car gives you, on screen or by sound, can tell you.", {"quote": "Ask any neurologist who runs a follow-up clinic how many appointments are missed each year because the patient couldn’t get there. It is not a small number. Missed follow-ups turn into missed medication adjustments, which turn into second strokes, which turn into nursing homes. Transportation is not a soft variable in stroke care. It’s a hard one. It shows up in outcomes.", "by": "Dr. Osama Jamil, Nobody's Driving"}, "This is the one that made it click for me. Transportation shows up in outcomes, and a car that does the driving, whether that's assisted or fully self-driving, is one way to make sure someone gets there.", "How did we get here? Cars got built for a body that can duck, twist and swing its legs in without thinking, and for a driver who can watch, listen and react the whole time. Everyone else got add-ons, and the essay points out hand controls cost thousands and need a working upper body.[^kv] What should we do? Measure getting in. Door opening angle, sill height and seat height are numbers a car maker already has, so put them on the spec sheet next to range. And ask robotaxi companies who helps you in when nobody is driving. A door that opens up and out is a start, but I still want to know the answer."],
      sources: [
        {
          "id": "kv",
          "title": "Self-driving cars are the assistive device nobody markets",
          "publisher": "KevinMD, Osama Jamil, MD",
          "date": "2026-11-02",
          "url": "https://kevinmd.com/2026/11/self-driving-cars-are-the-assistive-device-nobody-markets.html"
        }
      ],
    },
    {
      slug: "honda-acura-power-steering-recall",
      title: "Honda and Acura recall 635,808 vehicles because power steering assist can shut off",
      date: "2026-11-16",
      status: "published",
      stickers: ["daily-driver", "red-tape"],
      photo: {
        src: "photos/honda-pilot-2025.jpg",
        alt: "A white 2025 Honda Pilot parked on a rocky trail with mountains and evergreen trees behind it at sunset",
        caption: "2025 Honda Pilot. The 2023 to 2025 Pilot is part of the recall.",
        credit: "American Honda Motor Co.", creditUrl: "https://hondanews.com/en-US/honda-automobiles/releases/rugged-2025-honda-pilot-adds-black-edition-with-more-aggressive-look-and-upscale-cabin",
        via: "HondaNews", viaUrl: "https://hondanews.com/en-US/honda-automobiles/releases/rugged-2025-honda-pilot-adds-black-edition-with-more-aggressive-look-and-upscale-cabin",
      },
      reported: {
        outlet: "NHTSA",
        title: "Part 573 Safety Recall Report 26V721 (Honda)",
        url: "https://static.nhtsa.gov/odi/rcl/2026/RCLRPT-26V721-7592.pdf",
        date: "2026-10-29",
      },
      bluf: [
        "**What happened:** Honda is recalling 635,808 vehicles in the U.S. because a software problem can make the electric power steering shut off its assist while driving.[^nh][^ae]",
        "**Which cars:** 2023 to 2025 Honda Pilot (383,110), 2022 to 2024 Acura MDX (177,100) and 2021 to 2025 Acura TLX (75,598).[^nh]",
        "**What happens:** The wheel still turns, but it takes much more effort, and the EPS warning lights come on in the instrument cluster.[^nh]",
        "**The fix:** Dealers will reprogram the power steering control unit for free. Owner letters are planned for December 14, 2026.[^nh]",
      ],
      summary:
        "Honda is recalling 635,808 Pilot, MDX and TLX vehicles because a software problem can shut off power steering assist while driving. The fix is a free software update at the dealer.",
      body: [
        { h: "What's wrong" },
        "According to Honda's recall report to NHTSA, an improper software setting can put the electric power steering (EPS) system into a failsafe mode that turns off power assist. The steering stays mechanically connected, but steering effort goes up, which Honda says may reduce control of the vehicle and increase the risk of a crash or injury. The EPS warning lights come on when this happens.[^nh]",
        "autoevolution reports that the error is in a calculation tied to the Driver Attention Monitor, where the software can try to divide by zero under specific conditions. Bosch developed the steering software.[^ae]",
        { h: "How long it took to find" },
        "Honda says it got its first report on November 29, 2021. The supplier identified the failure in August 2025, Honda recreated it in December 2025, and in February 2026 Honda confirmed it happens under certain conditions when driving straight. Honda decided on October 22, 2026 that it was a safety defect and that it would recall the vehicles.[^nh] autoevolution reports that error codes on returned parts had been deleted, which made the cause harder to find.[^ae]",
        { h: "Claims and injuries" },
        "As of October 22, Honda counted 146 warranty claims, one injury report and no deaths. The report lists no crashes.[^nh]",
        { h: "What owners can do" },
        "Dealers were notified on October 30, and owner letters are planned for December 14. The repair is free.[^nh] Owners can check their VIN at nhtsa.gov/recalls, recalls.honda.com or recalls.acura.com.",
        { h: "What isn't known" },
        {
          list: [
            "How many of the 146 claims happened at speed versus at low speed or while parking.",
            "Whether drivers get any warning before the assist drops, beyond the warning lights that come on when it happens.",
            "Whether the update can be done over the air. The report says dealers will reprogram the control unit.",
          ],
        },
      ],
      take: [
        "I'm posting this one because steering that gets heavy all at once is a bigger problem when you don't have full strength on one side. If you or someone you know drives a 2023 to 2025 Pilot, 2022 to 2024 MDX or 2021 to 2025 TLX, run the VIN at nhtsa.gov/recalls and book the free update. Pass it along to anyone who drives one.",
      ],
      sources: [
        { id: "nh", title: "Part 573 Safety Recall Report 26V721", publisher: "NHTSA (filed by American Honda Motor Co.)", date: "2026-10-29", url: "https://static.nhtsa.gov/odi/rcl/2026/RCLRPT-26V721-7592.pdf" },
        { id: "ae", title: "Honda and Acura brands announce 635,808-vehicle recall to address software issue", publisher: "autoevolution", date: "2026-11-12", url: "https://www.autoevolution.com/news/honda-and-acura-brands-announce-635808-vehicle-recall-to-address-software-issue-278346.html" },
        { id: "ag", title: "Honda Recalls Over 635,000 Vehicles Over Power Steering Failures", publisher: "AutoGuide", url: "https://www.autoguide.com/auto/car-recalls/honda-recalls-over-635-000-vehicles-over-power-steering-failures-44642053" },
      ],
    },
    {
      slug: "bmw-city-driver-assistance-2027",
      title: "BMW says city driver assistance is coming in 2027, Germany first",
      date: "2026-11-16",
      status: "published",
      stickers: ["fresh-off-the-lot"],
      photo: {
        src: "photos/bmw-city-assist-driver.jpg",
        alt: "A driver with both hands on the steering wheel of a BMW in Munich city traffic, with a car and a statue ahead and a 3D navigation map of a roundabout on the center screen",
        caption: "BMW Maps with Driver Assistance in city traffic, from BMW's September 14 release.",
        credit: "BMW Group", creditUrl: "https://newsroom.bmwgroup.com/global/bmw-maps-displays-navigation-and-driver-assistance-information-in-a-single-3d-view",
        via: "BMW Group newsroom", viaUrl: "https://newsroom.bmwgroup.com/global/bmw-maps-displays-navigation-and-driver-assistance-information-in-a-single-3d-view",
      },
      reported: {
        outlet: "BMW Group",
        title: "BMW to expand urban driver assistance functions from 2027",
        url: "https://newsroom.bmwgroup.com/global/bmw-to-expand-urban-driver-assistance-functions-from-2027/",
        date: "2026-11-02",
      },
      bluf: [
        "**What happened:** On November 2, BMW announced navigation-guided driver assistance for city driving, starting in Germany in 2027.[^bm][^el]",
        "**What it is:** SAE Level 2. The driver stays responsible and must monitor traffic, and the functions only work while the system detects an attentive driver.[^bm]",
        "**Which cars:** The hardware is standard on the new iX3 and iX4 and all variants of the X5, 3 Series and 7 Series. Functions are delivered over the air and can be activated after purchase.[^bm]",
        "**Not covered:** Price, a U.S. timeline, and whether hands-on or hands-off applies. BMW's release doesn't say.[^bm]",
      ],
      summary:
        "BMW plans a Level 2 system that handles turns, lane changes and roundabouts in cities, starting in Germany in 2027. The driver stays responsible.",
      body: [
        { h: "What BMW announced" },
        "BMW says its navigation-guided driving assistance will work in cities starting in Germany in 2027. With active route guidance from BMW Maps, it helps with turns, urban lane changes, right-of-way situations and roundabouts. Combined with BMW's Motorway and City Assistant, the idea is one system from motorway to countryside to city. Stopping and starting at traffic lights is already available with City Assistant.[^bm] Other countries will follow \"gradually,\" with no dates given, and availability will vary by country.[^bm]",
        { h: "What it still asks of the driver" },
        "BMW describes these as SAE Level 2 functions. The driver remains responsible, has to monitor traffic and be ready to intervene. The functions are only available while the system detects that the driver stays attentive, and BMW says it checks this continuously.[^bm] Electrive adds that this relies on an in-cabin camera.[^el]",
        { h: "Symbiotic Drive" },
        "BMW calls Symbiotic Drive a cooperative approach in which the driver can still accelerate, steer and brake while the assistance is on, and the system adapts to the driver's style.[^bm]",
        { h: "Approval and rollout" },
        "The system is planned for approval under the updated UN Regulation 171 (DCAS Series 2). An independent technical service has completed real-world tests, and approval is \"subject to official confirmation in early 2027.\"[^bm] BMW has not disclosed pricing. For comparison, electrive cites existing Level 2 packages at roughly 1,000 to 5,000 euros, or a subscription of about 1,500 euros for four years.[^el]",
        { h: "What isn't known" },
        {
          list: [
            "Whether the system is hands-on or hands-off. BMW's release doesn't say.",
            "When or whether it reaches the U.S.",
            "What it will cost.",
            "How it hands control back when the driver can't respond right away.",
          ],
        },
      ],
      take: [
        "Okay BMW, I see you. A car that helps with turns and roundabouts in the city sounds great to me, and it's a step in the right direction for a \"legacy\" manufacturer. It shows they still believe there's a real need for this kind of assistance, especially where it matters, like busy city streets. I'm cautiously optimistic given how few details there are, because Level 2 means I'm still the one on the hook. Being on the hook isn't the part that concerns me. I have right-sided weakness, and not knowing when a system will hand the car back to me, how much warning I'll get, or what it expects me to do in that moment are details I hope BMW gives very serious consideration. That matters to me just as much as what the car can do on its own.",
        "What I like is that the hardware is already going into new cars and the software turns on later. That's another thing to be cautiously optimistic about, since we've seen trust-me-bro hardware that promises things the software doesn't deliver (I'm looking at you, Volvo EX90 and Tesla). Hopefully that gives BMW time to collaborate with disabled drivers and ask how the takeover prompts should work before any of this hits the road. I still want to know if it's hands-on or hands-off and if it's coming to the U.S. at all, and I'll update this when I find out.",
      ],
      sources: [
        { id: "bm", title: "BMW to expand urban driver assistance functions from 2027", publisher: "BMW Group", date: "2026-11-02", url: "https://newsroom.bmwgroup.com/global/bmw-to-expand-urban-driver-assistance-functions-from-2027/" },
        { id: "el", title: "Level 2 autonomy in urban areas: BMW announces driver assistant upgrade", publisher: "electrive, Victoria Zippmann", date: "2026-11-02", url: "https://www.electrive.com/2026/11/02/level-2-autonomy-in-urban-areas-bmw-announces-driver-assistant-upgrade/" },
      ],
    },
    {
      slug: "dc-robotaxi-bill-wheelchair-accessible-vehicles",
      title: "DC's rewritten robotaxi bill sets dates for wheelchair-accessible vehicles",
      date: "2026-11-12",
      status: "published",
      stickers: ["robot-chauffeurs", "red-tape"],
      reported: {
        outlet: "Hill Rag",
        title: "Allen Makes the Case for Driverless Cars on District Terms",
        url: "https://www.hillrag.com/2026/11/10/allen-makes-the-case-for-driverless-cars-on-district-terms/",
        date: "2026-11-10",
      },
      bluf: [
        "**What happened:** On November 10, DC Councilmember Charles Allen released a rewritten robotaxi bill that adds wheelchair-accessible vehicle requirements.[^hr][^cc]",
        "**What it requires:** Operators would start adding wheelchair-accessible autonomous vehicles by January 1, 2032, or 18 months after one enters commercial service elsewhere in the U.S., whichever comes first. At least 20 percent of each fleet would need to be accessible by 2034.[^hr]",
        "**The money:** A share of the fund's revenue would go to accessibility, 25 percent for the first three years and half after that.[^hr]",
        "**Where it stands:** As of November 10, three of the five committee members had signaled opposition and no vote was set. The bill lapses if it isn't passed by the Council's December 15 meeting.[^hr]"
      ],
      summary:
        "A rewritten DC robotaxi bill would require wheelchair-accessible autonomous vehicles on a timetable, up from a first version whose only disability provision was an app. It may not get the committee votes.",
      body: [
        { h: "What changed" },
        "The first version of the bill, B26-0684, never used the word \"wheelchair.\" The Weekly Driver reported in July that its only disability provision was an app-based way to request rides.[^wk]",
        "The rewrite, released November 10, adds a timetable. The Department of For-Hire Vehicles would set service standards for wheelchair-accessible rides. Operators would have to start adding accessible vehicles by January 1, 2032, or within 18 months of the District being notified that an accessible autonomous vehicle has entered commercial service elsewhere in the U.S., whichever comes first. By 2034, at least 20 percent of each operator's fleet would need to be wheelchair-accessible.[^hr][^wj] Per Hill Rag, 25 percent of the fund's revenue would support accessibility in the first three years, and half after that.[^hr]",
        "Allen said the revisions reflect three hearings and years of work.[^hr] City Cast DC reports the rewrite was meant to address union, accessibility and fee concerns.[^cc]",
        { h: "Where it stands" },
        "Allen chairs the transportation committee and needs three votes there. Hill Rag reports three of the five members had indicated opposition as of November 10, and no vote date was set.[^hr] City Cast names Councilmembers Zachary Parker and Elissa Silverman as opposed, plus Mayor-elect Janeese Lewis George, who isn't on the committee and wants to wait until next year. Parker cited public safety, including emergency vehicles. Lewis George cited job losses.[^cc]",
        "If the committee approves it, the bill still needs a Committee of the Whole vote and two Council votes, then the mayor and congressional review. The Council's last legislative meeting this period is December 15, and the bill lapses if it hasn't passed by then.[^hr]",
        { h: "What isn't known" },
        {
          list: [
            "Whether the committee votes this month, and how.",
            "Whether any operator has a wheelchair-accessible driverless vehicle that could meet the standard. Waymo told the council in July it hadn't found a fully wheelchair-accessible platform.[^wk]",
            "How a rider in a wheelchair would be secured with no human aboard. The bill summaries I read don't say.",
            "I haven't read the bill text itself. The dates and percentages come from Hill Rag and WJLA, which match."
          ],
        },
      ],
      take: [
        "This is the third robotaxi story I've posted in a few weeks. The others were Tesla's wheelchair-accessible robotaxi and Waymo in Las Vegas, and DC keeps coming back in all of them. I'll take that as a sign that there is a positive, forward-moving conversation around this topic.",
        "The first version of Allen's bill had one disability provision, an app for requesting rides.[^wk] The rewrite sets a start date for wheelchair-accessible vehicles, requires 20 percent of each fleet to be accessible by 2034, and sets aside a share of the fund's revenue for accessibility.[^hr] That is a big step up in scope. It went from one line about an app to a plan with dates and percentages and money attached. Allen says the changes reflect three hearings,[^hr] which fits with how much changed between versions. Even if this doesn't solve everything, and the 2032 date is going to get argued about, each version shows somebody putting real thought into what the last one missed. A number on paper is a lot easier to hold someone to than a sentence about an app.",
        "What I like most is the timing. Pickup spots, curb rules and who pays for what are still being decided, in DC, in Toronto, in Las Vegas. Putting accessibility in now should be cheaper than bolting it on later, and \"later\" has not historically been anyone's favorite word. I'd love to see more cities and states do the same thing while the technology is this early.",
        "The deadline is tied to an accessible driverless vehicle showing up somewhere else in the U.S. first,[^hr] and Waymo told the council it hasn't found a platform that works.[^wk] And the bill might not pass this year. Three of the five committee members have signaled opposition, and the reasons I've seen are jobs and emergency vehicles, not accessibility.[^hr][^cc] So the accessibility language could get stuck in a fight about something else."
      ],
      sources: [
        { id: "hr", title: "Allen Makes the Case for Driverless Cars on District Terms", publisher: "Hill Rag, Elizabeth O'Gorek", date: "2026-11-10", url: "https://www.hillrag.com/2026/11/10/allen-makes-the-case-for-driverless-cars-on-district-terms/" },
        { id: "cc", title: "Waymo Bill May Not Make It Down The Road", publisher: "City Cast DC", date: "2026-11-10", url: "https://dc.citycast.fm/dc-politics/waymo-av-bill-opposition" },
        { id: "wj", title: "Charles Allen releases revised bill to regulate driverless rides in DC", publisher: "WJLA, Alan Henney", date: "2026-11-10", url: "https://wjla.com/news/local/washington-dc-council-charles-allen-autonomous-vehicles-driverless-rideshare-robotaxi-fleet-cap-mileage-tax-labor-rights-collective-bargaining-wheelchair-accessibility-crash-reporting-public-transit-robotaxis-waymo", note: "Confirms the dates and percentage that Hill Rag also reports." },
        { id: "wk", title: "DC's Robotaxi Bill Never Says the Word \"Wheelchair\"", publisher: "The Weekly Driver, Michael Kahn", date: "2026-07-17", url: "https://theweeklydriver.com/2026/07/robotaxi-wheelchair-accessibility-dc-bill/" }
      ],
    },
    {
      slug: "aapd-autonomous-vehicle-summit",
      title: "Disability group holds its first autonomous vehicle summit",
      date: "2026-11-09",
      status: "published",
      stickers: ["robot-chauffeurs", "red-tape"],
      bluf: [
        "**What happened:** AAPD, with its We Will Ride initiative, held its first Autonomous Vehicle Summit, per a press release dated November 5.[^aa]",
        "**Who:** Disability rights advocates, accessible technology experts, AV companies, government officials and tech industry leaders. The release names no companies or officials.[^aa]",
        "**On the agenda:** Safety, local and state policy, SecureRide and innovation, community engagement, and staffing for accessibility.[^aa]",
        "**Not covered:** The release lists no policy asks or standards, and it doesn't name a venue.[^aa]"
      ],
      summary:
        "The American Association of People with Disabilities held its first summit on autonomous vehicles, with advocates, AV companies and government officials. The release lists topics, not demands.",
      body: [
        {
          "h": "What AAPD announced"
        },
        "On November 5, the American Association of People with Disabilities (AAPD) put out a release about its first Autonomous Vehicle Summit, run with its We Will Ride initiative. The release is datelined Washington, D.C. and doesn't name a venue.[^aa]",
        "The program is a mix of panels and workshops on the history of AVs and where things stand now, resources for improving accessibility, and what a fully accessible AV industry would require. Breakout discussions cover safety, local and state policy, SecureRide and innovation, community engagement, and staffing and workforce development for accessibility. The release doesn't say what SecureRide is.[^aa]",
        {
          "h": "What AAPD said"
        },
        "Maria Town, AAPD's president and CEO, said, \"Accessible transportation is at the heart of community living,\" and that AVs could increase independence for disabled people. She also said growing AV use \"poses safety challenges specific to disabled users that must be addressed collaboratively.\"[^aa]",
        "Maitreya Shah, AAPD's director of technology policy, said, \"Disabled users will not be left behind,\" and described the summit as a way to make disabled people's lived experiences part of industry priorities.[^aa]",
        {
          "h": "What isn't known"
        },
        {
          "list": [
            "Which AV companies and government officials took part.",
            "Whether the summit produced a list of asks or commitments.",
            "What SecureRide refers to."
          ]
        }
      ],
      sources: [
        {
          "id": "aa",
          "title": "AAPD Hosts 2026 Autonomous Vehicle Summit",
          "publisher": "AAPD (press release)",
          "date": "2026-11-05",
          "url": "https://www.aapd.com/aapd-hosts-2026-autonomous-vehicle-summit/",
          "note": "Primary source: the organization's own release."
        }
      ],
    },
    {
      slug: "waymo-las-vegas-wheelchair-petition",
      title: "Can a power wheelchair get a Waymo in Las Vegas?",
      date: "2026-11-05",
      status: "published",
      stickers: ["robot-chauffeurs", "red-tape"],
      photo: {
        src: "photos/waymo-las-vegas.jpg",
        alt: "Waymo promotional graphic reading \"Now serving Las Vegas\" over the Las Vegas skyline at dusk, with a phone showing the Waymo app, two people walking beside a light blue Waymo van, and a white Waymo SUV.",
        caption: "Source: Waymo.",
        credit: "Waymo", via: "Waymo blog", viaUrl: "https://waymo.com/blog/2026/09/ride-in-las-vegas/",
      },
      reported: {
        outlet: "Streetsblog USA",
        title: "Waymo's Nevada Rollout Violates Accessibility Law, Disability Activist Claims",
        url: "https://usa.streetsblog.org/2026/09/10/waymos-nevada-rollout-violates-accessibility-law-disability-activist-claims",
        date: "2026-09-10",
      },
      bluf: [
        "**What happened:** Kelsey Maurine Brickl, an advocate who uses a power wheelchair, asked Nevada regulators on August 26 to stop Waymo's Las Vegas rollout until it explains how wheelchair users will be served.[^sb][^nc]",
        "**What Waymo said:** \"We will comply with applicable Nevada accessibility requirements.\" It did not answer questions about its plan.[^sb][^nc] Its help page tells Las Vegas riders to call three local cab companies for a wheelchair-accessible vehicle.[^wh]",
        "**What the state said:** The Nevada Transportation Authority told Streetsblog it doesn't have to respond to petitions after a decision. It told Nevada Current that outside challenges go through a judicial petition.[^sb][^nc]",
        "**Why it matters:** Waymo told a D.C. Council committee in July it hasn't found a fully wheelchair-accessible electric platform it can retrofit. Brickl was quoted $373 each way for an accessible ride, or $254 one way from a company with a 300 lb limit. Her chair weighs 388 lbs.[^nc]"
      ],
      summary:
        "A wheelchair user asked Nevada to pause Waymo's Las Vegas rollout over wheelchair access. Waymo says it will follow state rules and didn't answer questions about its plan.",
      body: [
        {
          "h": "What was asked"
        },
        "Kelsey Maurine Brickl, a disability rights advocate who uses a power wheelchair, asked Nevada regulators to pause Waymo's Las Vegas rollout until the company explains how wheelchair users will be served.[^sb][^nc] The Nevada Transportation Authority (NTA) had approved Waymo in August to run up to 1,000 fully autonomous vehicles for one year.[^nc] Brickl filed her petition on August 26.[^sb] Brickl told Streetsblog, \"If the rollout of Waymo is going to take those existing civil rights away, then it needs to be halted.\" She also said, \"Disabled people already have civil rights, we just need them enforced.\"[^sb]",
        {
          "h": "The law"
        },
        "Nevada Current quotes the statute, NRS 706B.180. A company that cannot provide an accessible vehicle \"must direct the passenger to an alternative provider or means of transportation that is wheelchair accessible, if available.\"[^nc] Streetsblog describes the rule more broadly, as a requirement to provide wheelchair-accessible vehicles on request, which most companies meet by contracting with human-driven taxi firms such as Uber and Lyft. Streetsblog reports Waymo had no such contract in Nevada as of its September 10 story.[^sb]",
        {
          "h": "What Waymo and the NTA said"
        },
        "Waymo spokesperson Ethan Teicher said, \"We will comply with applicable Nevada accessibility requirements.\"[^sb] Waymo also said it is \"actively assessing\" how to offer more accessible service in Las Vegas, and did not directly answer questions about its plan.[^nc] Waymo's help page lists three local providers, Nellis Cab, Deluxe Cab and Western Cab Company, for riders to call to request a wheelchair-accessible vehicle in Las Vegas.[^wh] The page does not say whether Waymo has an agreement with them, and it carries no date. Per Nevada Current, Waymo told a D.C. Council committee in July that it has not found an electric vehicle platform that is fully wheelchair-accessible and can be retrofitted with its technology.[^nc]",
        "The NTA told Streetsblog it is not required to respond to petitions after a decision. Streetsblog notes state law allows petitions within 15 days and says the NTA did not explain its position.[^sb] An NTA spokesperson told Nevada Current that a non-party must go through a judicial petition, and that accessibility is a compliance item to be handled before the final permit.[^nc] Brickl says she cannot realistically pursue emergency litigation given her disabilities.[^nc]",
        {
          "h": "Other operators and costs"
        },
        "Tesla and Uber's Aviari were also permitted in Nevada. Streetsblog says it is unclear whether either offers wheelchair-accessible rides. Tesla has said it is developing a wheelchair-accessible vehicle, with no specifics or timeline.[^sb][^nc] Brickl was quoted $373 each way by one private company for an accessible ride, and $254 one way by another that carries chairs only up to 300 lbs. Her chair weighs 388 lbs.[^nc]",
        "For more of Brickl's own words and a fuller list of her complaints, see Nevada Current's report: As Waymo expands fleet, some wheelchair users will be left at curb, says advocate",
        {
          "h": "What isn't known"
        },
        {
          "list": [
            "What Waymo's accessibility plan is beyond the cab referrals on its help page.",
            "Whether Waymo has an agreement with those companies, and when its help page listed them.",
            "Whether any Las Vegas service, including the three cab companies on Waymo's help page, can carry a complex power wheelchair.",
            "What the NTA's compliance item requires, and when.",
            "Whether the NTA will reconsider the approval.",
            "Whether Aviari or Tesla will serve power wheelchair users, and when."
          ]
        }
      ],
      take: [
        "I hadn't considered how hard this is for people who use power wheelchairs. Brickl's chair weighs 388 lbs. One company quoted her $373 each way for a ride that could carry it, and another quoted $254 but caps chairs at 300 lbs.[^nc] Streetsblog reports that EV floor batteries get in the way of loading ramps, which affects several brands.[^sb] Waymo told a D.C. Council committee in July that it hasn't found an electric platform that is fully wheelchair-accessible and can take its technology.[^nc] All in, a wheelchair user doesn't have the usual pool of rides to pick from. Waymo's help page does point Las Vegas riders to three local cab companies,[^wh] but I haven't seen anyone say whether those can carry a chair like hers.",
        "Back in 2022 a Waymo product manager told New Mobility, \"We are a technology company focused on building a driver, not a vehicle. We work with [manufacturers] to bring our technology to their vehicle platform.\"[^nm] The New Mobility writer read that as Waymo leaving accessible vehicles to the manufacturers.[^nm] I think that's too reductive. Read in the most generous, literal way, sure, they aren't a car company. But a driver with no vehicle to ride in doesn't do much for Brickl. Google's self-driving project started in 2009, Waymo became its own company in 2016,[^wa] and Autnmy AI's June robotaxi index ranked it first.[^ax] A company with that much pull could use some of it to push its partners toward vehicles more people can ride in. Las Vegas looks to me like a race to be first, since the NTA approved Tesla and Aviari too, and right now disabled riders are the ones waiting on the vehicles to catch up.[^nc][^sb]",
        "Brickl says Waymo's approach endangers \"existing access\" for people with Group 3 power wheelchairs and threatens an already \"very fragile\" accessible transportation system.[^nc] With prices and weight limits like the ones she was quoted, that worry looks earned to me. It also lines up with my earlier story on Tesla's wheelchair-accessible robotaxi, where Tesla said it's building one and gave no date and frankly, no other real details. Nevada is the same question one step later: permits are out, and it's unclear whether Tesla or Aviari will offer a ride a power-chair user can book.[^sb] I'll be watching to see who shows up first with a vehicle that fits a power chair."
      ],
      sources: [
        {
          "id": "sb",
          "title": "Waymo's Nevada Rollout Violates Accessibility Law, Disability Activist Claims",
          "publisher": "Streetsblog USA, Ren Zaro Fitzgerald",
          "date": "2026-09-10",
          "url": "https://usa.streetsblog.org/2026/09/10/waymos-nevada-rollout-violates-accessibility-law-disability-activist-claims"
        },
        {
          "id": "nc",
          "title": "As Waymo expands fleet, some wheelchair users will be left at curb, says advocate",
          "publisher": "Nevada Current, April Corbin Girnus",
          "date": "2026-09-01",
          "url": "https://nevadacurrent.com/2026/09/01/as-waymo-expands-fleet-some-wheelchair-users-will-be-left-at-curb-says-advocate/"
        },
        {
          "id": "nm",
          "title": "Six Things Wheelchair Users Should Know About Autonomous Vehicles",
          "publisher": "New Mobility, Jenny Smith",
          "date": "2022-07-14",
          "url": "https://newmobility.com/six-things-wheelchair-users-should-know-about-autonomous-vehicles/"
        },
        {
          "id": "ax",
          "title": "Robotaxi rankings show Waymo lead, China's rise",
          "publisher": "Axios, Joann Muller",
          "date": "2026-06-17",
          "url": "https://www.axios.com/2026/06/17/robotaxi-rankings-waymo-china"
        },
        {
          "id": "wa",
          "title": "About Waymo",
          "publisher": "Waymo",
          "url": "https://waymo.com/about/"
        },
        {
          "id": "wh",
          "title": "Wheelchair-accessible vehicles (Las Vegas section, undated)",
          "publisher": "Waymo",
          "url": "https://support.google.com/waymo/answer/10656347?hl=en",
          "note": "Las Vegas section. The page carries no date."
        }
      ],
    },
    {
      slug: "iphone-duo-comfort-vs-access",
      title: "The iPhone Duo is a comfort question for reviewers and an access question for one-handed users",
      date: "2026-11-02",
      status: "published",
      stickers: ["gadget-garage", "nerd-corner"],
      photo: {
        src: "photos/iphone-duo-apple.jpg",
        alt: "Apple promotional image of three iPhone Duo views: the back with dual cameras and a yellow calendar on the outer screen, the open inner screen showing a 9:41 lock screen over desert dunes, and a side view with a camera screen.",
        caption: "Apple promotional image of the iPhone Duo.",
        credit: "Apple", via: "press image", viaUrl: "https://apple.com/newsroom/2026/09/apple-unveils-iphone-duo/",
      },
      reported: {
        outlet: "9to5Mac",
        title: "iPhone Duo review: The future is foldable",
        url: "https://9to5mac.com/2026/10/21/iphone-duo-review/",
        date: "2026-10-21",
      },
      bluf: [
        "**What happened:** Apple's first foldable iPhone, the iPhone Duo, went on sale October 23 starting at $1,999. Reviewers have since said it is easier to use with the right hand than the left.[^ap][^nt][^df]",
        "**What reviewers say:** 9to5Mac says \"for a right-handed person, the iPhone Duo is a delight to use one-handed,\" and that left-handed use is \"definitely not as comfortable.\" Daring Fireball's John Gruber says \"the Duo is not comfortable left-handed\" and calls it a two-handed device even when folded.[^nt][^df]",
        "**What Apple says:** \"Closed, iPhone Duo is comfortable to use one-handed and fits easily in a pocket.\" Its announcement doesn't mention left-handed use or a mirrored layout.[^ap]",
        "**Why it matters:** The reviews I read treat this as a question of comfort in a non-preferred hand. None of them discusses people who can only use one hand.[^nt][^df][^cq][^gt]"
      ],
      summary:
        "The iPhone Duo is a comfort question for reviewers and an access question for one-handed users. For some of us it's a bigger problem than comfort.",
      body: [
        {
          "h": "What Apple built"
        },
        "Apple announced the iPhone Duo on September 9, 2026, with availability starting October 23. It starts at $1,999 for 256GB.[^ap] It has a 7.6-inch inner display and a 5.4-inch outer display. Touch ID is built into the side button and works open or closed, and users can also unlock with an Apple Watch. There is also a Camera Control button.[^ap] It has no Face ID. 9to5Mac calls Touch ID in its place \"perhaps the biggest trade-off,\" says the switch has been \"the hardest thing to get used to,\" and adds that turning on Apple Watch unlock \"does make the experience significantly better.\"[^nt] 9to5Mac measures it at 117.8mm tall, 84.1mm wide and 11.3mm thick when folded, weighing 254 grams, with no Action button.[^nt] Consequence reports that with the phone closed, the Touch ID sensor and Camera Control sit on the right edge.[^cq] Gotechtor says the hinge is on the left edge when closed.[^gt] Apple's announcement doesn't say where Camera Control sits.[^ap]",
        {
          "h": "What reviewers found"
        },
        "9to5Mac's Chance Miller wrote, \"For a right-handed person, the iPhone Duo is a delight to use one-handed,\" and about the left hand, \"It's definitely not as comfortable as using it with my right hand.\" He also notes that left-handed users have raised concerns about right-aligned software controls, which can make the top-right corner hard to reach for something like pulling down Control Center.[^nt] Gruber writes that he is right-handed but often uses his iPhone left-handed, and concludes, \"The Duo is not comfortable left-handed.\" He says the Touch ID button wasn't the main problem, since he enrolled left-hand fingers, and points instead to the frame's sharp bottom-left corner: \"In your left, it's a crisp sharp corner, and it doesn't feel good.\"[^df] He also writes that it is \"so wide that it's a two-handed device even when being used folded,\" and that opening it takes two hands and a fingernail in the gap, more like prying than flipping.[^df]",
        {
          "h": "What the earlier coverage said"
        },
        "Before the phone shipped, Consequence relayed comments from a MacRumors writer, who said that even a display-flip option wouldn't fix the Touch ID ergonomics, and from a forum user who called the inner screen's layout \"heavily right handed.\" Its piece frames the issue mainly as ergonomics.[^cq] Gotechtor, on September 28, reports that Apple offers no mode that reverses the physical layout, and that left-handed users have to stretch their thumb farther to reach the controls.[^gt]",
        {
          "h": "What Apple said"
        },
        "I found no Apple statement about left-handed or one-handed use. The announcement says the Lock Screen controls, Dock and app navigation \"now appear on the side,\" and that content \"reorients when turned to the side.\"[^ap]",
        {
          "h": "What isn't known"
        },
        {
          "list": [
            "Whether any iOS setting, such as AssistiveTouch, Reachability or Back Tap, helps with the reach and opening problems. Apple's announcement doesn't mention them.[^ap]",
            "Whether Apple plans a mirrored layout or any change for left-handed or one-handed users. Whether Face ID comes to a later model is also open. VietNamNet reports that Bloomberg's Mark Gurman said on his podcast that Apple is testing an under-display Face ID for a second-generation Duo, with no final decision made.[^fi]",
            "Whether the problems reviewers describe are the same ones someone who can only use one hand would run into."
          ]
        }
      ],
      take: [
        "Reviewers are asking a fair question: is the iPhone Duo comfortable in your other hand? Gruber says no. 9to5Mac says not as comfortable.[^df][^nt] Both are starting from a hand they can choose, where the left is the second pick. On Saturday, during trick or treat, I tried a family member's iPhone Duo. I literally would not be able to use it, and I stopped when I realized the drop risk was too much. The dock sat on the right side of the screen, too far for me to reach, and it wasn't clear or intuitive whether there was a Reachability option or any way to move the dock to the left. Neither the owner of the phone nor the reviews I've seen and watched mention a way to switch it. I did eventually get the phone open with enough practice, but only by laying it down somewhere I was sure I wouldn't drop it. I also didn't have the dexterity to use the keyboard with both hands, even though I know the keyboard can split to make each half easier to reach. For someone using one hand because they have to, the left hand isn't the second choice. Short of a smaller phone or a different aspect ratio, which would defeat the point of a big unfolding screen, I don't see a way to use it the way it's built. That's disappointing, and I imagine plenty of people are in the same spot.",
        "You might ask why I wouldn't just stick with a regular iPhone. I've always wanted a foldable. It would give me a smaller, more hand-friendly phone to carry and a bigger screen when I need the room, and I think that's exactly why everyone would want a foldable iPhone. So I'm not looking for a reason to dislike this one. I want it to work. Face ID is a must before people like me could easily consider it. Unlocking with my face means one less thing to aim at with a hand that's accurate to within the nearest \"oops.\" The Duo has Touch ID instead, in a side button that sits on the right edge when it's folded,[^cq] and 9to5Mac's reviewer found that switch the hardest thing to get used to.[^nt] It seems Touch ID can be reachable with the left hand if your hand is large enough, and Gruber says it wasn't his main problem once he enrolled left-hand fingers,[^df] but that leaves out anyone with a smaller hand or less reach. Apple Watch unlock helps if you own and wear one.[^nt] Bloomberg's Mark Gurman has reportedly said Apple is testing Face ID for the second-generation Duo, but nothing is decided.[^fi]",
        "Here's how I think we got here. A foldable asks for a lot of two-handed moves. Gruber says opening it takes two hands and a fingernail, and that it's two-handed even folded.[^df] Apple calls the closed phone \"comfortable to use one-handed.\"[^ap] Both can be true for a reviewer who picks a hand and has two working ones. Consequence even cites a handedness statistic, which is a number about preference, not about people who can't use a hand.[^cq] I don't think anyone did this on purpose. The people testing it were answering a different question than mine.",
        "Reviewers say it's well built and a delight in the right hand,[^df][^nt] which is why I'd rather see it improved than written off. The software side is something Apple is already good at. Its announcement says content reorients as the phone moves and controls shift to the side.[^ap] So here's what I'd ask. First, make it easy to find. If a left-side dock or a one-handed mode exists, name it and explain it during setup, and if it doesn't, add one. Second, if Face ID is coming, make it a priority, and if it isn't, tell us what the hands-free unlock plan is. Third, put people who have no choice but to use one hand into the design testing for the next model, before the hinge and buttons are locked, and test opening, closing and unlocking, not just holding. Fourth, make trying it first work for us. Apple's stores reportedly have a lot of demo units out for launch,[^dm] and I'm glad, but a unit on a display in a busy store doesn't tell me what I need to know: can I open it, hold it and type on it without risking a $1,999 phone? Offer a hands-on session by request, with a seat, a table and a staff member who isn't rushing. For people who can't get to a store, state assistive technology programs already lend devices to try, and if Apple put demo units in them, a disabled buyer could find out for free, and Apple would hear about it before the reviews do."
      ],
      sources: [
        {
          "id": "ap",
          "title": "Apple unveils iPhone Duo",
          "publisher": "Apple Newsroom",
          "date": "2026-09-09",
          "url": "https://apple.com/newsroom/2026/09/apple-unveils-iphone-duo/"
        },
        {
          "id": "nt",
          "title": "iPhone Duo review: The future is foldable",
          "publisher": "9to5Mac, Chance Miller",
          "date": "2026-10-21",
          "url": "https://9to5mac.com/2026/10/21/iphone-duo-review/"
        },
        {
          "id": "df",
          "title": "The iPhone Duo",
          "publisher": "Daring Fireball, John Gruber",
          "date": "2026-10-21",
          "url": "https://daringfireball.net/2026/10/the_iphone_duo"
        },
        {
          "id": "cq",
          "title": "Apple iPhone Duo: Why Foldable Design May Pose Left-Handed Issues",
          "publisher": "Consequence",
          "date": "2026-09-10",
          "url": "https://consequence.net/2026/09/iphone-duo-design-left-handed-accessibility-issues/"
        },
        {
          "id": "gt",
          "title": "Apple's $1,999 Foldable iPhone Has a Problem You'd Never Think About Unless You're Left-Handed, and There's No Setting to Fix It",
          "publisher": "Gotechtor, Herby Jasmin",
          "date": "2026-09-28",
          "url": "https://www.gotechtor.com/iphone-duo-left-handed-use-controls-ergonomics/"
        },
        {
          "id": "dm",
          "title": "Apple planning huge iPhone Duo demo experiences at select retail stores",
          "publisher": "9to5Mac, Michael Burkhardt",
          "date": "2026-10-11",
          "url": "https://9to5mac.com/2026/10/11/apple-planning-huge-iphone-duo-demo-experiences-at-select-retail-stores-report/",
          "note": "Pre-launch report citing Bloomberg's Mark Gurman."
        },
        {
          "id": "fi",
          "title": "Apple tests Face ID for iPhone Duo 2 after criticism of $2,000 foldable",
          "publisher": "VietNamNet Global",
          "date": "2026-10-26",
          "url": "https://vietnamnet.vn/en/apple-tests-face-id-for-iphone-duo-2-after-criticism-of-2-000-foldable-2567820.html",
          "note": "Unconfirmed report citing Bloomberg's Mark Gurman on his Power On podcast."
        }
      ],
    },
    {
      slug: "va-study-stroke-driving-simulator",
      title: "VA Study: About One in Five Stroke Survivors Failed a Driving Simulator",
      date: "2026-10-31",
      status: "published",
      stickers: ["daily-driver", "one-pedal-club"],
      photo: {
        src: "photos/stock-simulator-driver.jpg",
        alt: "Stock photo of a person seen from behind, wearing a cap, with both hands on the steering wheel of a racing simulator in front of a wide screen showing a track. Illustration only.",
        caption: "Stock photo of a person at a racing simulator, shown for illustration only. It is not from the study and does not show a stroke survivor.",
        title: "Man Driving Vehicle on Race Track",
        credit: "Erik Mclean", creditUrl: "https://www.pexels.com/@introspectivedsgn/",
        via: "Pexels", viaUrl: "https://www.pexels.com/photo/man-driving-vehicle-on-race-track-13251223/",
        license: "Pexels License", licenseUrl: "https://www.pexels.com/license/",
      },
      reported: {
        outlet: "Frontiers in Stroke",
        title: "Impact of left vs. right hemisphere stroke on driving: lateralized attention deficits and executive dysfunction linked to impaired driving",
        url: "https://www.frontiersin.org/journals/stroke/articles/10.3389/fstro.2026.1679668/full",
        date: "2026-03-18",
      },
      bluf: [
        "**What happened:** VA researchers put 71 veterans in a driving simulator. About 21 to 22 percent of the stroke survivors failed, compared with 5 percent of the drivers with no stroke.[^fr]",
        "**What predicted trouble:** Attention on the side opposite the stroke. Reaction time, age and time since stroke were not reliable predictors.[^fr]",
        "**What the authors suggest:** Add a measure of attention on the affected side to driving assessments.[^fr]",
        "**Not covered:** Driver-assistance features, adaptive equipment and car controls. It was a simulator study with small groups.[^fr]",
      ],
      summary:
        "A VA simulator study found roughly one in five stroke survivors failed, and the best predictor was attention on the side the stroke affected, not reaction time. It didn't test any driver-assistance features.",
      body: [
        { h: "What the researchers did" },
        "Researchers at the VA Northern California Health Care System put 71 US veterans in a driving simulator: 28 with a left-hemisphere stroke, 23 with a right-hemisphere stroke, and 20 with no stroke. The stroke group had a single stroke at least three months earlier, and about 78% were still driving.[^fr]",
        "Everyone drove roughly 15 minutes of simulated traffic with pedestrians, merges and a construction zone. Errors were added into one score.[^fr]",
        { h: "What they found" },
        "About 21 to 22 percent of the stroke survivors failed, compared with 5 percent of the group with no stroke.[^fr]",
        "The strongest predictor of how someone did was attention on the side opposite the stroke. Reaction time, age and time since stroke were not reliable predictors. After a right-hemisphere stroke, drivers drifted left more often. After a left-hemisphere stroke, they leaned toward drifting right.[^fr]",
        { h: "What the authors recommend" },
        "The authors recommend adding a measure of attention on the affected side to driving assessments, and say a simulator-training trial is underway at their center. The study has limits: it was a simulator rather than the road, the groups were small, and the participants were mostly older men. It did not look at driver-assistance technology.[^fr]",
      ],
      take: [
        "A VA study had stroke survivors drive a simulator, and roughly one in five failed, compared with one in twenty for drivers who hadn't had a stroke. What predicted trouble wasn't how fast people reacted. It was how well they could pay attention on the side the stroke affected.[^fr]",
        "My experience differs, but like we always hear, every stroke is different. For me, it was spasticity kicking in when someone cut me off or braked unexpectedly, and I'd miss the brake pedal or stomp it too hard. AFOs and other devices didn't help, because they restricted my ability to modulate the pedals smoothly. It was too much throttle, too much brake, or a worn-out leg from moving my whole leg instead of my foot.",
        "My biggest takeaway from the study is that you should be assessed by a medical professional who specializes in driver rehabilitation. Please do that before you get back behind the wheel.",
        "It also got me thinking about what a car could do to meet the driver partway. The study didn't test any driver-assistance features, so I'm not claiming it proves anything about them. But based on what I've experienced and what the study found, my hunch is that some of it could have helped. One-pedal driving makes speeding up and slowing down smoother and more predictable. Front collision avoidance is a boon for the surprise-brake moments. For the attention problem on the affected side, maybe lane keeping and hands-free steering could ease some of the burden. Those systems still need you watching the road, so that's a good question to bring to your rehab specialist.",
        "The catch is that the better versions tend to show up first in the more expensive EVs, which is a rough place to start for a community that usually pays extra for everything already.",
        "Here's an idea that I'd guess costs the least. A lot of EV steering wheels have a couple of spare buttons, wheels or toggles, and the manufacturer decides what each one does. Different drivers can reach and trust different things. So let us assign them: pick a function from a menu and be done.",
        "Owners are already doing this on their own. Add-ons like Enhance Auto's S3XY Buttons for Tesla let you remap a button to a function and put it where you want it.[^eh] It was the most helpful add-on I used in the short time I had one, and I haven't found anything like it for other manufacturers. I'll save that for its own piece.",
        "Volvo's EX90 looks like it could get there. Its steering wheel has touch-sensitive buttons, and two of them sit unused. Volvo's support page says they \"currently have no use\" and calls them \"buttons for a potential future function.\"[^v90] To me that reads like Volvo plans something for them, but I have no idea what. So here's my pitch: skip the guessing game and let the driver assign them. Volvo already does a small version of this on the EX30, which has one customizable steering wheel button that can be set to switch screen views or adjust One Pedal Drive,[^v30] so let's open that up to more functions and let drivers make it work for them. I'm hoping software customizability is cheaper for manufacturers to build than new hardware, though I don't know how Volvo has this wired up.",
        "The EX90 buttons also show you what they do when you slide a finger across them, before you press.[^v90] A button whose job lives in software instead of a printed icon seems built for this.",
        "The wild version is a Stream Deck for your steering wheel, every control remappable. Yeah, that's a stretch. Nobody wants to run macros at 70 mph. Two buttons and a dropdown menu is a much smaller ask.",
        "So what would you put on those two buttons?",
      ],
      sources: [
        { id: "fr", title: "Impact of left vs. right hemisphere stroke on driving: lateralized attention deficits and executive dysfunction linked to impaired driving", publisher: "Frontiers in Stroke, Schendel et al.", date: "2026-03-18", url: "https://www.frontiersin.org/journals/stroke/articles/10.3389/fstro.2026.1679668/full" },
        { id: "v90", title: "EX90 Steering wheel controls", publisher: "Volvo Cars support", url: "https://www.volvocars.com/en-ca/support/car/ex90/article/47d2c97fd33effd3c0a8cc3718c999b7-9c595dbece8a442cc0a8b04a1bb07ff7-8664b2fa77a7e089c0a8296870d1a409/" },
        { id: "v30", title: "EX30: Assigning an action to the customizable button", publisher: "Volvo Cars support", url: "https://volvocars.com/en-ca/support/car/ex30/article/780d35c0b798a041c0a8b05d36cba188-0fef26e8b798700ec0a8b05d40b77f49-8664b2fa77a7e089c0a8296870d1a409" },
        { id: "eh", title: "S3XY Buttons: supported functions", publisher: "Enhance Auto", url: "https://www.enhauto.com/pages/buttons-functions" },
      ],
    },
    {
      slug: "physical-buttons-vs-screens",
      title: "A touchy subject: infotainment is the one thing getting worse in new cars",
      date: "2026-10-27",
      status: "published",
      stickers: ["red-tape", "daily-driver"],
      photo: {
        src: "photos/touchscreen-in-car.jpg",
        alt: "A driver's hand pointing at the controls screen of a Tesla Model S touchscreen",
        title: "Touchscreen in Car",
        credit: "Vladimir Srajber", creditUrl: "https://www.pexels.com/@vladimirsrajber/",
        via: "Pexels", viaUrl: "https://www.pexels.com/photo/touchscreen-in-car-17345648/",
        license: "Pexels License", licenseUrl: "https://www.pexels.com/license/",
      },
      reported: { outlet: "J.D. Power", title: "Connectivity Problems Hamper Major Improvements in New Vehicle Quality, J.D. Power Finds", url: "https://www.businesswire.com/news/home/20260625915730/en/Connectivity-Problems-Hamper-Major-Improvements-in-New-Vehicle-Quality-JD-Power-Finds", date: "2026-06-25" },
      bluf: [
  "**What happened:** J.D. Power's 2026 U.S. Initial Quality Study found infotainment was the only problem category that got worse this year, mainly because of Apple CarPlay and Android Auto connection trouble, according to AutoGuide.[^jd][^ag] Among owners who reported a distraction-related problem, 46% pointed to the infotainment system or touchscreen.[^jd]",
  "**The rules:** The only federal touchscreen guidance I found is voluntary: NHTSA's 2013 recommendation of no more than two seconds per glance and 12 seconds total.[^nh] A House bill, H.R. 3360, would order a federal study of how driver technology, including touchscreens, affects pedestrian injuries and deaths.[^hr]",
  "**Hybrid wins:** In a global survey of 8,023 owners, 48% preferred a touchscreen combined with physical buttons or knobs.[^mg]",
  "**Not covered:** I found no recent U.S. survey that asks drivers to choose between buttons and screens, and none that tests whether saved driver profiles cut distraction. Nothing I read looks at drivers with limited use of one hand."
],
      summary: "J.D. Power's 2026 quality study says infotainment is the one category where new-car problems rose, and 46% of owners who reported a distraction problem blamed it. Federal guidance is still voluntary.",
      body: [
  {
    "h": "What J.D. Power found"
  },
  "J.D. Power released its 2026 U.S. Initial Quality Study on June 25. It surveyed 78,514 buyers and lessees of 2026 model-year vehicles after 90 days of ownership, with data collected from June 2025 through May 2026.[^jd] Overall problems fell to 175 per 100 vehicles from 192 a year earlier.[^jd]",
  "Infotainment was the one category where reported problems rose, and AutoGuide says that was mainly Apple CarPlay and Android Auto connection problems.[^ag] Infotainment averaged 44.4 problems per 100 vehicles for mass-market brands and 38.3 for premium brands, and phone-connection problems alone added 1.4.[^jd] Among owners who reported a distraction-related problem, 46% cited the infotainment system or touchscreen and 18% cited driver assistance alerts.[^jd] That is 46% of owners who reported a distraction problem, not 46% of all owners. Frank Hanley, J.D. Power's senior director of auto benchmarking, said: \"As more technology is introduced into vehicles, keeping the experience simple matters more than ever.\"[^jd][^ag]",
  {
    "h": "What the rules say"
  },
  "NHTSA issued voluntary guidelines in April 2013 asking automakers to keep any single task to no more than two seconds of eyes-off-road time and the total to no more than 12 seconds.[^nh] Motor1 reported that neither NHTSA nor IIHS has a touchscreen safety measure, and that NHTSA's 2022 proposal to add distraction to its New Car Assessment program had not been made official three years later.[^m1] Europe has gone further: Euro NCAP's 2026 protocols reward physical controls for five basic functions, and I found no U.S. rating program with an equivalent.[^en]",
  "Rep. Kevin Mullin (D-Calif.) introduced the Driver Technology and Pedestrian Safety Act, H.R. 3360, on May 13, 2025. A bill tracker reports that a House Energy and Commerce subcommittee forwarded an amended version to the full committee by voice vote, and lists no cosponsors.[^lb] Mullin's bill page says it would require a Department of Transportation study, with the National Academies, of how driver technology, including touch screens and interface design, affects pedestrian injuries and deaths.[^hr] His February 3, 2026 release describes it as a study of whether touchscreens contribute to crashes, and says he is not proposing that the screens be removed.[^mu]",
  {
    "h": "What other research says"
  },
  {
    "list": [
      "A 2017 University of Utah study for the AAA Foundation had 120 drivers do tasks in 30 new vehicles. Programming navigation took an average of 40 seconds, and 12 of the 30 systems rated \"very high\" demand.[^aa] It is old, and AAA's summary does not compare touchscreens with buttons.[^aa]",
      "A University of Washington and Toyota Research Institute study presented in 2025 put 16 drivers in a simulator. Driving cut how quickly and accurately they could tap targets on a touchscreen by 58%, and the researchers report that lane drift rose 41.9% when they used the screen. Bigger buttons did not help significantly.[^uw] It did not test physical buttons, and Toyota's research arm co-wrote it.[^uw]",
      "Mobility Global's 2025 survey of 8,023 owners in eight countries found 48% prefer touchscreens combined with physical buttons or knobs.[^mg] It is not limited to the U.S., and the page gives no U.S.-only figure."
    ]
  },
  {
    "h": "What isn't known"
  },
  {
    "list": [
      "Whether H.R. 3360 will get a full committee or House vote, and what the amended version says.[^lb]",
      "Whether drivers in the U.S. would pick buttons over a screen if asked directly. I found no recent U.S. survey that asks that.",
      "Whether saved driver profiles reduce the time drivers spend adjusting things. No source I read tests it.",
      "Whether physical buttons or screens work better for drivers with limited use of one hand. None of the sources I read look at it."
    ]
  }
],
      take: [
  "I understand the case for buttons on the things you need in a split second, like wipers, turn signals and hazard lights. But I don't want every setting on a knob. Lukewarm take incoming: if you share a car with someone who sits at a very different height or likes everything set differently, you end up losing your own settings, and fixed buttons can't fix that.",
  "I'm 6 feet tall (totally not 5'10¾\"), and my wife is barely scratching 5 feet. In cars with physical vents, like my old Volvo EX90 and her BMW iX, she throws the vents in every direction away from her as soon as she gets in to drive, and once she's changed them, I can never get them back to the way I like them or had them before. I'm always hot (A/C in the winter) and she's always cold. My Rivian R1S has no physical vent controls. The vent settings live on the screen, and we set them up once and they save to our profiles. You set your seat, mirrors and the rest once, save them, and recall them any time. There's less friction over which car to take, knowing there's less fiddling to get it right.",
  "Phone keys that use ultra-wideband (UWB) can make this easier. Rivian added UWB keys for second-generation R1S and R1T models in late 2025, and BMW announced them for the iX in 2021.[^rv][^bm] My R1S is a second-generation, and we both use iPhones, which is the only setup I can speak to. In our cars, the car works out which phone is at the driver's door and loads that person's profile, so you're ready to go.",
  "It isn't perfect. We run into issues quite a bit, like the car getting confused and loading the wrong user, especially if the passenger walks past the driver door first. The convenience still outweighs the downside for us. When things are that easy, though, we sometimes lose our muscle memory. My relatively tech-savvy wife was in her car this weekend and it loaded my profile for some reason. The car has been mostly bug-free since we got it, so she'd forgotten how to switch profiles, and because she was in a rush, it caused a level of frustration that something like a physical profile button could have solved. For what it's worth, Tesla's manual describes how profiles work: touch Controls, then Profiles, choose the driver, and the car moves to that profile's saved settings, including seat, steering wheel and mirror positions on the models it covers. It also says that if positions don't restore as expected, you may need to run a calibration.[^ts]",
  "This is also where muscle memory matters for a disabled driver. A physical button becomes muscle memory. A touchscreen doesn't, at least not as quickly. If I need to make a change and can't use my right side to do it on the touchscreen, I have to pull over. If it's absolutely urgent, I put the car in hands-free driver assist so I can make the adjustment. I'm not recommending that because driver assist still needs your attention and any distracted driving is no bueno. Neither is ideal. That's my case for real buttons on anything I might need to change while moving, and for letting the screen handle the set-it-once settings.",
  "I don't envy the automotive engineers and designers who have to balance physical against digital and decide which functions need to be immediately accessible. I'd argue these things should be intuitive and demand far less attention than they do now. J.D. Power's numbers say infotainment is the one category where new-car problems are rising, though AutoGuide says that was mainly phone connection trouble.[^jd][^ag] To me that argues for screens that work better, not for taking them out. Keep the controls you use without looking as buttons and let the screen remember everything else for each driver.",
  "Here's my ask. Regulators: Europe's Euro NCAP now rewards physical controls for five basic functions,[^en] and the only federal guidance I found in the U.S. is a 2013 recommendation nobody has to follow.[^nh] I'd like to see more time, effort and money go into real research on how people actually use these systems, including drivers with limited use of one hand, because none of the research I read looks at drivers like me. Then put that research to work and reward the manufacturers who get it right, with ratings and incentives, instead of leaving it to each company's best guess. Carmakers: anything I might need while moving gets a physical control I can find without looking, the screen handles everything I set once, and give me one physical button to say whose profile this is.",
  "Your turn. If you share a car, what does it forget about you every time? And what's the one control you'd never give up a button for? Email me, and I'll share what I hear, and I'll always ask before sharing your name."
],
      sources: [
  {
    "id": "jd",
    "title": "Connectivity Problems Hamper Major Improvements in New Vehicle Quality, J.D. Power Finds",
    "publisher": "J.D. Power via Business Wire",
    "url": "https://www.businesswire.com/news/home/20260625915730/en/Connectivity-Problems-Hamper-Major-Improvements-in-New-Vehicle-Quality-JD-Power-Finds",
    "date": "2026-06-25"
    },
  {
    "id": "hr",
    "title": "Driver Technology and Pedestrian Safety Act",
    "publisher": "Rep. Kevin Mullin",
    "url": "https://kevinmullin.house.gov/about/votes-and-legislation/driver-technology-and-pedestrian-safety-act"
    },
  {
    "id": "mu",
    "title": "Vehicle touchscreen frustration and safety concerns",
    "publisher": "Rep. Kevin Mullin",
    "url": "https://kevinmullin.house.gov/2026/02/03/vehicle-touchscreen-frustration-safety-concerns/",
    "date": "2026-02-03"
  },
  {
    "id": "nh",
    "title": "NHTSA issues new distracted driving guidelines",
    "publisher": "Kelley Blue Book on NHTSA's guidelines",
    "url": "https://www.kbb.com/car-news/nhtsa-issues-new-distracted-driving-guidelines"
  },
  {
    "id": "aa",
    "title": "Vehicle infotainment systems create more distractions for drivers",
    "publisher": "AAA Foundation / University of Utah, via AAA Oregon/Idaho",
    "url": "https://info.oregon.aaa.com/aaa-vehicle-infotainment-systems-create-more-distractions-for-drivers",
    "date": "2017-10-05"
  },
  {
    "id": "mg",
    "title": "What consumers value in human-machine interface technologies",
    "publisher": "Mobility Global, 2025 HMI Consumer Study",
    "url": "https://www.mobilityglobal.com/en-us/automotive-insights/blog/what-consumers-value-in-human-machine-interface-technologies"
    },
  {
    "id": "m1",
    "title": "Buttons Are Back, Baby",
    "publisher": "Motor1",
    "url": "https://www.motor1.com/features/758347/buttons-back-in-cars-touchscreens/"
    },
  {
    "id": "ts",
    "title": "Driver Profiles",
    "publisher": "Tesla Model 3 owner's manual",
    "url": "https://www.tesla.com/ownersmanual/2017_2023_model3/en_us/GUID-A2D0403E-3DAC-4695-A4E6-DC875F4DEDC3.html"
  },
  {
    "id": "en",
    "title": "Buttons are back for basic functions, Euro NCAP confirms in testing",
    "publisher": "Euro NCAP",
    "url": "https://www.euroncap.com/en/press-media/buttons-are-back-for-basic-functions-euro-ncap-confirms-in-testing/",
    "date": "2026-10-12"
  },
  {
    "id": "uw",
    "title": "Touchscreens in Motion: Quantifying the Impact of Cognitive Load on Distracted Drivers",
    "publisher": "Shen, Wobbrock et al., University of Washington and Toyota Research Institute, UIST",
    "url": "https://faculty.washington.edu/wobbrock/pubs/uist-25.02.pdf"
    },
  {
    "id": "ag",
    "title": "New Car Quality Sees Major Gains in 2026, But Infotainment Still Lags",
    "publisher": "AutoGuide",
    "url": "https://www.autoguide.com/auto/auto-news/new-car-quality-sees-major-gains-in-2026-but-infotainment-still-lags-44634571",
    "date": "2026-06-25"
  },
  {
    "id": "lb",
    "title": "H.R. 3360, 119th Congress",
    "publisher": "The Lobby News bill tracker",
    "url": "https://thelobbynews.com/congress/bills/119/house-bill/3360"
    },
  {
    "id": "rv",
    "title": "Rivian finally adds full Apple Wallet Digital Key support with new OTA update",
    "publisher": "Digital Trends",
    "url": "https://www.digitaltrends.com/cars/rivian-finally-adds-full-apple-wallet-digital-key-support-with-new-ota-update/",
    "date": "2025-12-06"
  },
  {
    "id": "bm",
    "title": "BMW announces BMW Digital Key Plus with Ultra-Wideband technology coming to the BMW iX",
    "publisher": "BMW Group press release",
    "url": "https://www.press.bmwgroup.com/south-africa/article/detail/T0324168EN/bmw-announces-bmw-digital-key-plus-with-ultra-wideband-technology-coming-to-the-bmw-ix",
    "date": "2021-01-13"
  }
],
    },

    {
      slug: "id-buzz-one-pedal-driving",
      title: "ID. Buzz returns in 2027 as a 2028 model, and one-pedal driving is reportedly coming",
      date: "2026-10-21",
      status: "published",
      stickers: ["one-pedal-club", "fresh-off-the-lot"],
      photo: {
        src: "photos/id-buzz-rear.jpg",
        alt: "Close-up of the back of the ID. Buzz showing the VW logo and ID. Buzz lettering",
        credit: "Volkswagen of America", creditUrl: "https://media.vw.com/press-kits/2025-id-buzz-press-kit", via: "press kit",
      },
      gallery: [
        {
          src: "photos/id-buzz-main.jpg",
          alt: "An orange and white Volkswagen ID. Buzz parked on a coastal overlook with the ocean behind it",
          caption: "Front three-quarter view.",
          credit: "Volkswagen of America", creditUrl: "https://media.vw.com/press-kits/2025-id-buzz-press-kit", via: "press kit",
        },
        {
          src: "photos/id-buzz-interior.jpg",
          alt: "The ID. Buzz cabin seen from the back seat, with a white steering wheel, a center touchscreen and a wide windshield facing the ocean",
          caption: "Front cabin.",
          credit: "Volkswagen of America", creditUrl: "https://media.vw.com/press-kits/2025-id-buzz-press-kit", via: "press kit",
        },
        {
          src: "photos/id-buzz-side.jpg",
          alt: "A lime green and white ID. Buzz with its sliding side door open, showing brown leather seats",
          caption: "Sliding side door open.",
          credit: "Volkswagen of America", creditUrl: "https://media.vw.com/press-kits/2025-id-buzz-press-kit", via: "press kit",
        },
      ],



      reported: {
        outlet: "electrive",
        title: "VW postpones US return of the ID. Buzz to 2028",
        url: "https://www.electrive.com/2026/09/25/vw-postpones-us-return-of-the-id-buzz-to-2028/",
        date: "2026-09-25",
      },
      bluf: [
        "**When:** Volkswagen told U.S. dealers on September 24 that the ID. Buzz will skip the 2027 model year. It now returns in the first half of 2027 as a 2028 model.[^cs]",
        "**One-pedal driving:** VW's May announcement says regenerative braking can bring the van to a full stop without the friction brake.[^kbb] The September delay stories mostly don't repeat it, so it's reported, not confirmed.",
        "**Europe already has it:** the updated European van no longer creeps, and lifting off the accelerator can bring it to a stop.[^au][^ep]",
        "**Not known:** whether it works in reverse, whether the van holds itself on a hill, whether the strength can be changed, and whether the U.S. version matches Europe's.",
      ],
      summary:
        "Volkswagen told dealers the ID. Buzz returns in the first half of 2027 as a 2028 model. Reports say it will add one-pedal driving that stops the van without the brake pedal. Whether it works in reverse or holds on a hill isn't known.",
      body: [
        "On September 24, Volkswagen told U.S. dealers that the ID. Buzz will skip the 2027 model year. CarScoops and electrive report it now arrives in the first half of 2027 as a 2028 model. Autoevolution reports the first quarter.[^cs][^el][^ae] Electrek didn't give a quarter.[^ek] In May, VW had pointed to an August on-sale date for a 2027 model.[^kbb]",
        "VW's statement, as CarScoops quotes it: \"The 2028 ID Buzz brings together meaningful customer-focused enhancements in a single launch.\"[^cs] Volkswagen sold 6,140 ID. Buzz vans in the U.S. in 2025.[^ek] Electrek reports 432 in the third quarter of 2026, down 82.5% from a year earlier.[^e13]",
        { h: "What's planned" },
        "CarScoops lists a camping-focused Tourer trim, two-tone paint, physical buttons on the steering wheel and NACS charging. VW also promises updated software, vehicle-to-load power and a digital key.[^cs] The physical buttons replace touch controls on the steering wheel.[^au]",
        "VW has not published a price for the 2028 van. The 2025 model started at $60,000 before destination charges, and Electrek lists a range of up to 234 miles.[^kbb][^e13]",
        { h: "One-pedal driving: what's reported" },
        "KBB quotes VW's May announcement this way: regen braking \"can bring it to a full stop without the driver touching the friction brake.\"[^kbb] InsideEVs says the same and calls the missing feature on the 2025 van \"a big miss.\"[^ie]",
        "Electrek's and CarScoops' September delay stories don't mention one-pedal driving at all, and The Autopian's list of planned changes leaves it out too.[^ek][^cs][^ap]",
        "On the updated European van, Autoevolution says the one-pedal setup \"doesn't creep at low speeds.\"[^au] EV Powered says it lets the van \"be brought to a complete stop by releasing the accelerator,\" replacing a creep of about 3 mph.[^ep] EV Powered adds that with the upgraded Connected Travel Assist, the van can stop at a red light. That's a European report, and nothing I read confirms it for the U.S.[^ep]",
        { h: "What the current van does" },
        "The 2025 ID. Buzz has a B setting that increases regenerative braking. Autoweb says it slows the van as soon as you lift off the accelerator. It also says B *\"doesn't give true one-pedal driving, isn't adjustable, and won't bring the van to a complete stop.\"*[^aw] CarExpert says you \"still have to hit the brake pedal to come to a complete stop,\" and also that B mode was the reviewer's preferred way to drive.[^ce]",
        { h: "Why the delay" },
        "Volkswagen hasn't given a specific reason. Automotive News, as quoted by The Autopian, reports that VW's statement says the van \"has faced multiple hurdles.\" The Autopian lists high U.S. import tariffs since spring 2025, two recalls and the end of the $7,500 federal EV tax credit.[^ap] Autoevolution suggests software, noting that the planned features \"require a great deal of new software.\"[^ae]",
        { h: "What isn't known yet" },
        "None of the sources I read answer these:",
        {
          list: [
            "Price for the 2028 van, and whether the range changes.",
            "Whether one-pedal driving works in reverse.",
            "Whether the van holds itself still on a hill once it stops.",
            "Whether the strength of one-pedal driving can be adjusted, or whether it's a separate mode.",
            "Whether the U.S. van matches the European one.",
          ],
        },
      ],
      take: [
        "BIG, if true. One-pedal driving down to a stop and hold matters a lot to me. The Buzz was on the short list of contenders when I was looking for a car. I'm not a minivan guy, but the undeniable charm, low floor deck and general quality of life functions made it something that I thought would work great for my small family. Price and range were big factors, but the lack of one pedal eliminated it as an option completely. I know that many companies cite increased efficiency and range from coasting as the reason for the omission, but having the option matters. Moving your foot between two pedals sounds easy until it isn't. Lift off the gas, have the van slow down and stop on its own, and you've taken a step out of every drive.",
        "So goodonya' to Volkswagen for putting it in. I'd have liked it sooner, but I'd rather they get it right than rush it. There's also no indication as to why they're bringing it to the new models, but I'm going to pretend that it's because they heard feedback from the disabled community and wanted to do right by us... YAY!",
        "When it shows up I want to know three things. Does it hold on a hill, does it work in reverse, and can you change how strong it is? Europe getting it first at least means somebody will be able to say how it behaves. Though I realize that the version in Europe doesn't translate directly to the version we get here in the states.",
        "Say it with me, one pedal ornah! One pedal opens up the usability of a car for a large portion of the population. About 24.6 million U.S. adults have a disability that makes it hard to travel outside the home, and 60.4% of people with such disabilities drive.[^bts] Even if it's buried deep in the settings so it doesn't accidentally get toggled, it's a huge win for drivers like me.",
      ],
      sources: [
        {
          id: "cs",
          title: "Volkswagen's ID. Buzz Comeback Slips To 2028",
          publisher: "CarScoops, Stephen Rivers",
          date: "2026-09-24",
          url: "https://www.carscoops.com/2026/09/volkswagens-id-buzz-comeback-slips-to-2028/",
        },
        {
          id: "el",
          title: "VW postpones US return of the ID. Buzz to 2028",
          publisher: "electrive",
          date: "2026-09-25",
          url: "https://www.electrive.com/2026/09/25/vw-postpones-us-return-of-the-id-buzz-to-2028/",
        },
        {
          id: "ek",
          title: "Volkswagen delays its electric minibus for the US, again",
          publisher: "Electrek, Peter Johnson",
          date: "2026-09-24",
          url: "https://electrek.co/2026/09/24/volkswagen-delays-electric-minibus-us-again/",
        },
        {
          id: "ae",
          title: "The Volkswagen ID. Buzz's 2027 Return Has Been Pushed Back to the 2028 Model Year",
          publisher: "autoevolution",
          date: "2026-09-25",
          url: "https://www.autoevolution.com/news/the-volkswagen-id-buzz-s-2027-return-has-been-pushed-back-to-the-2028-model-year-276123.html",
        },
        {
          id: "e13",
          title: "VW's new ID. Buzz will be more affordable with lots of secret sauce",
          publisher: "Electrek, Peter Johnson",
          date: "2026-10-13",
          url: "https://electrek.co/2026/10/13/vws-new-id-buzz-more-affordable-lots-of-secret-sauce/",
          note: "Source for the Q3 2026 U.S. sales figure and 234-mile range. About the current van; the redesigned next-generation Buzz has no U.S. date.",
        },
        {
          id: "kbb",
          title: "2027 Volkswagen ID. Buzz Returns with New Tourer Camp Trim",
          publisher: "Kelley Blue Book",
          date: "2026-05-14",
          url: "https://www.kbb.com/car-news/2027-volkswagen-id-buzz-returns-with-new-tourer-camp-trim/",
          note: "Reports VW's May announcement, made before the delay.",
        },
        {
          id: "ie",
          title: "The Volkswagen ID. Buzz Returns For 2027 With New Trims And One Big Fix Owners Wanted",
          publisher: "InsideEVs, Suvrat Kothari",
          date: "2026-05-14",
          url: "https://insideevs.com/news/795883/2027-volkswagen-id-buzz-returns-to-the-us/",
        },
        {
          id: "au",
          title: "Volkswagen ID. Buzz Welcomes Summer 2026 Updates, Physical Buttons on the Steering Wheel Included",
          publisher: "autoevolution",
          date: "2026-04-23",
          url: "https://www.autoevolution.com/news/volkswagen-id-buzz-welcomes-summer-2026-updates-physical-buttons-on-the-steering-wheel-included-268998.html",
          note: "About the updated European van.",
        },
        {
          id: "ep",
          title: "ID Buzz gets new charging tech, one-pedal driving and proper buttons",
          publisher: "EV Powered",
          date: "2026-04-27",
          url: "https://evpowered.co.uk/news/2026-id-buzz-updates-v2l-one-pedal-buttons/",
          note: "UK site. Doesn't say whether the changes apply to the U.S.",
        },
        {
          id: "ap",
          title: "VW Is Delaying The ID.Buzz Return To The US Until 2028 But I'm Not Sure It Can Change Enough",
          publisher: "The Autopian, Jason Torchinsky",
          date: "2026-09-25",
          url: "https://www.theautopian.com/vw-is-delaying-the-id-buzz-return-to-the-us-until-2028-but-im-not-sure-it-can-change-enough/",
        },
        {
          id: "aw",
          title: "2025 Volkswagen ID.Buzz Road Test and Review",
          publisher: "Autoweb",
          url: "https://www.autoweb.com/2025-volkswagen-id-buzz-road-test-and-review",
        },
        {
          id: "ce",
          title: "2025 Volkswagen ID. Buzz review",
          publisher: "CarExpert",
          url: "https://www.carexpert.com.au/car-reviews/2025-volkswagen-id-buzz-review-2",
        },
        {
          id: "bts",
          title: "Travel Patterns of American Adults with Disabilities",
          publisher: "U.S. Bureau of Transportation Statistics",
          date: "2018-09-06",
          url: "https://www.bts.gov/sites/bts.dot.gov/files/docs/explore-topics-and-geography/topics/passenger-travel/222466/travel-patterns-american-adults-disabilities-11-26-19.pdf",
          note: "2017 National Household Travel Survey data: 13.4 million adults ages 18 to 64 and 11.2 million ages 65 and older have a disability that makes travel outside the home difficult. 60.4% of people with disabilities drive, versus 91.7% of people without.",
        },
      ],
    },
          {
      slug: "ev-chargers-out-of-reach",
      title: "Bill would set a deadline for EV charger accessibility guidance",
      date: "2026-10-21",
      status: "published",
      stickers: ["plug-life", "red-tape"],
      photo: {
        src: "photos/ev-chargers-electrify-america.jpg",
        alt: "A row of Electrify America fast chargers in a parking lot with palm trees and mountains behind",
        credit: "Electrify America", creditUrl: "https://www.electrifyamerica.com", via: "Electrify America website",
      },
      gallery: [
        {
          src: "photos/ev-chargers-ionna.jpg",
          alt: "An IONNA charging station with an orange canopy, two charger units and a mural on the building",
          caption: "An IONNA charging station.",
          credit: "IONNA", creditUrl: "https://www.ionna.com", via: "IONNA website",
        },
      ],
      reported: {
        outlet: "Office of Rep. Lauren Underwood",
        title: "Underwood Introduces Legislation to Expand Electric Vehicle Charging Access for Seniors and People with Disabilities",
        url: "https://underwood.house.gov/media/press-releases/underwood-introduces-legislation-expand-electric-vehicle-charging-access",
        date: "2026-05-18",
      },
      bluf: [
        "**What happened:** a bill introduced in May would give the U.S. Access Board 18 months to finalize accessibility guidance for EV chargers.",
        "**Context:** the U.S. now has more than 14,000 fast-charging stations.[^fl]",
        "**Status:** referred to two House committees on May 13. Congress.gov lists no further action as of October 20.[^cg]",
        "**Data gap:** I couldn't find a U.S. count of accessible chargers.[^mj] The UK did measure its motorway bays: 28.6% met the width standard.[^te]",
      ],
      summary:
        "A bill introduced in May would give the U.S. Access Board 18 months to finalize accessibility guidance for EV chargers. The U.S. now has more than 14,000 fast-charging stations.",
      body: [
        "Foley & Lardner's October 14 industry update estimates the U.S. had more than 14,000 fast-charging stations and 80,000 ports across all providers as of the third quarter of 2026. The update links that estimate to a Paren report. It doesn't mention the bill.[^fl]",
        "Rep. Lauren Underwood introduced the EV Charging Accessibility Act (H.R. 8778) on May 13, according to Congress.gov. Her office announced it on May 18. Reps. Mark Takano and Chuy García are co-leading it. It would require the U.S. Access Board, the federal agency that writes accessibility guidelines, to finalize guidance for EV chargers **within 18 months**. According to the announcement, that guidance has been delayed for nearly two years.[^uw]",
        "The Access Board published a proposed rule on September 3, 2024, and took comments until November 4. It received 142. The proposal would limit how high controls can sit to 48 inches and limit the force needed to operate them to 5 pounds. It would also require a cable-management system for cables over 5 pounds.[^fr] I haven't found a final rule.",
        "As of October 20, Congress.gov shows the bill was referred on May 13 to the House Transportation and Infrastructure Committee and, in addition, the Judiciary Committee. No hearing, markup or vote is listed, and the bill has 2 cosponsors.[^cg]",
        "The announcement says the goal is to make charging usable by seniors and people with disabilities, who can be left out when equipment is too tall or too heavy to operate. The American Association of People with Disabilities and the National Disability Institute endorsed the bill.",
      ],
      take: [
        "Charging sounds simple, and for the most part, it is mechanically. Lift the cable, line it up, push until it clicks, then work a screen and pay. How high the screen is, how difficult it is to clip and unclip an adapter, how heavy the cable is and how much room you have next to the car all change how hard that gets, disability or not.",
        "I don't believe this legislation seeks to force building any infrastructure. It would just tell the companies building chargers what \"accessible\" means while the network is still growing. That's the time to be asking.",
        "I went looking for a U.S. number. How many chargers can someone in a wheelchair actually use? I couldn't find one. A 2024 Mother Jones piece said the count \"isn't easy to pin down.\"[^mj] That stuck with me because if nobody is counting, nobody can say whether it's getting better.",
        "The UK did count. Motability Operations assessed 1,166 charging bays at motorway service stations and found 28.6% met the width standard of 360 cm (about 142 inches). Eleven service stations had no accessible bay at all.[^te] That's the UK, and the bays were measured in November 2024, so it's an older snapshot, but it's something and still shows what it looks like when someone measures.",
        "A few things worth keeping in mind as more get built:",
        {
          list: [
            "Screens and payment you can reach from a seated position.",
            "Cables that are easy to handle. Many are hard to twist or articulate and are generally pretty heavy.",
            "Room beside the car with no curb in the way.",
            "Payment that doesn't need fine finger control.",
          ],
        },
      ],
      sources: [
        {
          id: "uw",
          title: "Underwood Introduces Legislation to Expand Electric Vehicle Charging Access for Seniors and People with Disabilities",
          publisher: "Office of Rep. Lauren Underwood",
          date: "2026-05-18",
          url: "https://underwood.house.gov/media/press-releases/underwood-introduces-legislation-expand-electric-vehicle-charging-access",
        },
        {
          id: "cg",
          title: "H.R.8778 - EV Charging Accessibility Act, 119th Congress",
          publisher: "Congress.gov",
          date: "2026-10-20",
          url: "https://www.congress.gov/bill/119th-congress/house-bill/8778",
          note: "Bill status as checked October 20, 2026.",
        },
        {
          id: "fl",
          title: "Automotive Industry Update for October 14, 2026 (source for the charger count only; it doesn't mention the bill)",
          publisher: "Foley & Lardner, via The National Law Review",
          date: "2026-10-14",
          url: "https://natlawreview.com/article/foley-automotive-update-october-14-2026",
        },
        {
          id: "fr",
          title: "Americans With Disabilities Act and Architectural Barriers Act Accessibility Guidelines; EV Charging Stations (proposed rule, 89 FR 71215)",
          publisher: "Federal Register, U.S. Access Board",
          date: "2024-09-03",
          url: "https://www.federalregister.gov/documents/2024/09/03/2024-18820/americans-with-disabilities-act-and-architectural-barriers-act-accessibility-guidelines-ev-charging",
        },
        {
          id: "mj",
          title: "Disabled Drivers Can't Use Many Electric Car Chargers. It Doesn't Have to Be This Way.",
          publisher: "Mother Jones, Julia M\u00e9traux",
          date: "2024-04-01",
          url: "https://www.motherjones.com/environment/2024/04/disabled-drivers-ev-chargers-accessible-electric-cars/",
          note: "Says the number of accessible U.S. chargers \"isn't easy to pin down.\" The article is from 2024.",
        },
        {
          id: "te",
          title: "Majority of public feels like it is being excluded from EV transition",
          publisher: "Transport + Energy, James Evison",
          date: "2026-10-01",
          url: "https://transportandenergy.com/2026/10/01/majority-of-public-feels-like-it-is-being-excluded-from-ev-transition/",
          note: "Reports Motability Operations' bay analysis, done in November 2024, and its EV Transition Tracker survey. UK data.",
        },
      ],
    },
    {
      slug: "tesla-wheelchair-accessible-robotaxi",
      title: "Tesla says a wheelchair-accessible robotaxi is in development, but gives no timeline",
      date: "2026-10-21",
      status: "published",
      stickers: ["robot-chauffeurs", "red-tape"],
      photo: {
        src: "photos/tesla-cybercab-street.jpg",
        alt: "A gold two-seat Tesla Cybercab parked at a curb in front of a brick building, with both upward-opening doors raised",
        caption: "Tesla Cybercab. This is not the wheelchair-accessible vehicle Tesla described at the hearing.",
        credit: "Courtesy of Tesla, Inc.", via: "Tesla media gallery", viaUrl: "https://www.tesla.com/",
      },
      gallery: [
        {
          src: "photos/tesla-cybercab-interior.jpg",
          alt: "The two-seat bench cabin of the Tesla Cybercab seen through the open door",
          caption: "Tesla Cybercab. This is not the wheelchair-accessible vehicle Tesla described at the hearing.",
          credit: "Courtesy of Tesla, Inc.", via: "Tesla media gallery", viaUrl: "https://www.tesla.com/",
        },
      ],
      reported: {
        outlet: "WIRED",
        title: "Tesla says it's building a wheelchair-accessible robotaxi",
        url: "https://www.wired.com/story/tesla-says-its-building-a-wheelchair-accessible-robotaxi/",
        date: "2026-07-13",
      },
      bluf: [
        "**What happened:** At a July 13 hearing, a Tesla policy advisor told the DC Council the company is \"in development for a purpose-built, wheelchair-accessible autonomous vehicle.\"[^wi][^el]",
        "**What's missing:** Tesla gave no timeline, design or platform, and didn't respond to WIRED's request for comment.[^el]",
        "**Why it came up:** A DC bill proposed in late April would allow robotaxi service no earlier than 2028. Its one disability provision is an app for requesting rides.[^wk]",
        "**Today:** Tesla's Cybercab seats two and can't carry a seated wheelchair user. Waymo says it hasn't found a fully wheelchair-accessible platform.[^wk][^el]",
      ],
      summary:
        "Tesla told the DC Council it is developing a wheelchair-accessible autonomous vehicle. It didn't say when, or what the vehicle is.",
      body: [
        { h: "What Tesla said" },
        "Tesla senior policy advisor India Herdman spoke at a hearing on a DC bill that could allow robotaxi service in the District. She said: \"We are in development for a purpose-built, wheelchair-accessible autonomous vehicle.\" She added: \"We know that paratransit can be very difficult, and people who are confined to wheelchairs permanently should still be able to move around freely.\" Electrek says she described it as an active product being built in Texas.[^el]",
        "WIRED first reported the comments. Per WIRED, Tesla gave no timeline or platform, and Tesla didn't respond to a request for comment.[^wk]",
        { h: "What isn't known" },
        {
          list: [
            "Whether the vehicle is new or the Robovan under a new name.",
            "Any date, price or city for it.",
            "How a rider in a wheelchair would be secured with no human aboard.",
            "Whether the DC bill will add wheelchair or ADA language.",
          ],
        },
        "Electrek suspects the Robovan, a bus-sized vehicle Tesla showed in October 2024, is the likeliest platform. Tesla hasn't said so.[^el]",
        { h: "The DC bill" },
        "The Autonomous Vehicle Deployment Authorization Amendment Act of 2026 was proposed by Councilmember Charles Allen in late April.[^gg][^wk] As introduced, it would not allow commercial robotaxi service before January 1, 2028.[^gg] The Weekly Driver reports that its only disability provision is an app-based way for people with disabilities to request rides, and that the bill never uses the words \"wheelchair,\" \"ADA\" or \"paratransit.\"[^wk]",
        "The July 13 hearing ran more than seven hours with more than 80 witnesses. Heidi Case, a wheelchair user, told the council lawsuits were needed to win the District's current paratransit service.[^wk]",
        { h: "Where others stand" },
        {
          list: [
            "Tesla: its Robotaxi app added an accessibility tab in fall 2025 saying accessible rides are in the works. It points riders to third-party providers for now.[^dt][^el] Tesla's Cybercab seats two and can't carry a seated wheelchair user.[^wk]",
            "Waymo: Matt Walsh told the council Waymo has \"not been able to identify a platform that is fully wheelchair-accessible.\" Its help page says its wheelchair-accessible vans are \"driven manually.\"[^wk]",
            "Other: in February, Sen. Tammy Duckworth's office said Tesla \"offers no wheelchair accessible model\" and Waymo's accessible models lack an automated securement system. May Mobility has run an ADA-compliant Toyota Sienna since 2022, but keeps a human operator aboard to deploy the ramp and secure the chair.[^wk]",
          ],
        },
      ],
      take: [
        "A wheelchair-accessible robotaxi from Tesla would be incredible, incredible news. Saying it and building it are two different things, though, and right now there's only the saying.[^el] The engineering that goes into all of the Tesla products is nothing short of amazing, but I do wonder how high on the priority list this would be with everything else that they have flying on.",
        "The part I keep coming back to is how the chair gets secured. A driverless van has nobody to strap it down. Waymo's accessible vans are driven manually, and May Mobility keeps an operator aboard to run the ramp and secure the chair.[^wk] Whoever solves that with no person on board is solving the hard part.",
        "Then there's DC. The bill's one disability provision is an app for requesting rides.[^wk] An app is fine, but a ride request only matters if a vehicle that fits you shows up. It's worth asking what that vehicle has to be before 2028 gets here.",
        "Tesla put its answer on the record. I'll be watching for the next one, a date or a vehicle, and I'll update this story when it comes.",
      ],
      sources: [
        {
          id: "wi",
          title: "Tesla says it's building a wheelchair-accessible robotaxi",
          publisher: "WIRED",
          url: "https://www.wired.com/story/tesla-says-its-building-a-wheelchair-accessible-robotaxi/",
        },
        {
          id: "el",
          title: "Tesla is building a wheelchair-accessible robotaxi",
          publisher: "Electrek, Fred Lambert",
          date: "2026-07-13",
          url: "https://electrek.co/2026/07/13/tesla-wheelchair-accessible-robotaxi/",
        },
        {
          id: "wk",
          title: "Robotaxi wheelchair accessibility and the DC bill",
          publisher: "The Weekly Driver, Michael Kahn",
          date: "2026-07-17",
          url: "https://theweeklydriver.com/2026/07/robotaxi-wheelchair-accessibility-dc-bill/",
        },
        {
          id: "gg",
          title: "Plans for autonomous vehicles stall in the Washington region",
          publisher: "Greater Greater Washington",
          date: "2026-06-15",
          url: "https://ggwash.org/view/103757/plans-for-autonomous-vehicles-stalled-in-the-washington-region",
        },
        {
          id: "dt",
          title: "Tesla working on accessibility rides as part of Robotaxi expansion",
          publisher: "Drive Tesla Canada, Matt Wilson",
          date: "2025-09-19",
          url: "https://driveteslacanada.ca/news/tesla-accessibility-rides-robotaxi-expansion/",
        },
      ],
    },
    {
      slug: "lexus-es-no-one-pedal-driving",
      title: "Lexus says no to one-pedal driving on the new ES, on purpose",
      date: "2026-10-23",
      status: "published",
      stickers: ["one-pedal-club", "fresh-off-the-lot"],
      reported: {
        outlet: "StarNews Korea",
        title: "Lexus ES launch coverage (Korean)",
        url: "https://www.starnewskorea.com/business-life/2026/10/17/2026101700132231129",
        date: "2026-10-17",
      },
      bluf: [
        "**Who:** At a Lexus ES event in Korea around the October 13 launch, Lexus International engineer Chiashi Kohei told Korean press that Lexus leaves one-pedal driving out as a rule.[^sn]",
        "**Why:** In his words, stopping belongs to the brake pedal and the accelerator should keep driving smooth. The reporter adds that he called safety the deciding factor, which is a paraphrase, not a direct quote.[^sn]",
        "**What reviewers found:** Even at the strongest regen setting, the reporter needed the brake pedal for the final part of the stop. US reviews of the ES 350e and 500e agree: Jalopnik says neither EV is capable of one-pedal driving, and Engadget calls the missing mode a disappointment.[^sn][^ja][^en]",
        "**Not new:** In 2023 the RZ's chief engineer said the accelerator and brake \"each play an individual role.\"[^td]",
      ],
      summary:
        "A Lexus engineer told Korean press the brand leaves one-pedal driving out of its EVs as a rule, and reviews of the new ES say the brake pedal still finishes every stop.",
      body: [
        { h: "What the engineer said" },
        "At a Lexus ES event in Korea around the October 13 launch, Lexus International engineer Chiashi Kohei told Korean press that Lexus leaves one-pedal driving out as a rule. His reasoning, as reported: stopping belongs to the brake pedal, and the accelerator should keep driving smooth. The reporter adds that he called safety the deciding factor.[^sn][^snt] By the Korean article's account, he said developing a new car means clearly separating what must absolutely not be changed from what must be boldly changed, and that safety is the most important absolute standard, which is why one-pedal driving was ruled out. That is the reporter's relay of his words, not a verbatim quote.[^sn]",
        { h: "What reviewers found" },
        "The 8th-generation ES EV has four regen levels, per the StarNews Korean article, but even the strongest one needs the brake pedal for the last part of a stop.[^sn] US reviews of the ES 350e and 500e agree. Jalopnik says neither EV is capable of one-pedal driving, Engadget calls the missing mode a disappointment, and AutoGuide says regen fades near 6 mph, so the friction brakes finish the stop.[^ja][^en][^ag1]",
        { h: "Not new for Lexus" },
        "In 2023 the RZ's chief engineer, Takashi Watanabe, said the accelerator and brake \"each play an individual role.\"[^td]",
      ],
      take: [
        "Lexus, bb no, what are you doing? This feels like one of those times where manufacturers rely on such ingrained driving dogma that they may not be able to see an underrepresented population who would love to buy their cars. I'm one of those people. I have right-sided weakness, and one-pedal driving that stops the car completely means fewer pedal swaps and less to manage while I drive. An all-electric GX 550 with one-pedal driving (or, relatedly, an electric 4Runner/Tacoma!!!) would be a dream. I’m sure they have their own real-world data on pedal mix-ups, and I'd like Lexus to share it, including how often mix-ups happen in conventional cars versus cars with one-pedal driving. I would infer that Lexus ties those mix-ups to moments of stress, when a person may stomp on the throttle instead of the brake pedal. Leaving one-pedal driving out of their vehicles doesn't fix that. For the sake of argument, I think it may be even more natural for someone to come off the pedal in a stressful situation, and if they had one-pedal driving available to them, it would potentially minimize a collision.",
        "The line I keep coming back to is the one about separating what must absolutely not be changed from what must be boldly changed. Safety goes in the first bucket, fine. But this is an all-new ES, the moment to be bold, and what they chose to leave out is something Engadget already called a disappointment.[^en] That is disappointing, and honestly a little tone deaf. The ES is about as mainstream as it gets: the outgoing one sold 39,926 units in the US in 2025.[^cb] A car that many people drive is exactly where an accessibility option does the most good, but I guess legacy manufacturers gonna legacy.",
        "The question I'd pose to Lexus is whether an opt-in mode, off by default, could serve both groups. My solution is and always will be that you bury the one-pedal toggle deep in the settings and include an option for it to persist after each start and stop. I'd call burying it a compromise, since I'd rather it be easy to find, but it answers their safety concern. I'd also want to know what the brake hold does at a stop, because for drivers who can't hold the brake pedal for long, whether the car holds itself matters as much as one-pedal does. There are likely details here that may be lost in translation, but I think their stance on excluding one-pedal driving as a matter of course is crystal clear. I'm all for the soul of the drive, that delicate balance of throttle and brake to really feel what the car is doing when you want. I would only ask that a manufacturer as large as Toyota/Lexus seek to be a leader in providing inclusivity options. If not now, when? If not you, who?",
      ],
      sources: [
        { id: "sn", title: "Lexus ES launch coverage, Korean original", publisher: "StarNews Korea, Kim Kyung-soo", date: "2026-10-17", url: "https://www.starnewskorea.com/business-life/2026/10/17/2026101700132231129" },
        { id: "sne", title: "Lexus ES launch coverage, English edition", publisher: "StarNews Korea", date: "2026-10-17", url: "https://www.starnewskorea.com/en/business-life/2026/10/17/2026101700132231129" },
        { id: "snt", title: "Lexus ES test-drive review", publisher: "StarNews Korea", date: "2026-10-17", url: "https://www.starnewskorea.com/business-life/2026/10/17/2026101623014392066" },
        { id: "om", title: "Lexus ES coverage", publisher: "OhmyNews, Kim Jong-cheol", date: "2026-10-19", url: "https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003276395" },
        { id: "sj", title: "Lexus ES500e test drive", publisher: "Sisa Journal-e, Park Seong-su", date: "2026-10-17", url: "https://www.sisajournal-e.com/news/articleView.html?idxno=424310" },
        { id: "mo", title: "Lexus ES coverage", publisher: "Motoya, Park Byung-ha", date: "2026-06-12", url: "https://www.motoya.co.kr/news/articleView.html?idxno=46578" },
        { id: "he", title: "Lexus ES Experience Day", publisher: "Herald Business, Jung Kyung-su", date: "2026-10-07", url: "https://biz.heraldcorp.com/article/10895299" },
        { id: "av", title: "Lexus ES launch", publisher: "Autoview", date: "2026-10-07", url: "https://www.autoview.co.kr/ko-kr/articles/101993" },
        { id: "nc", title: "Lexus ES launch", publisher: "CBS Nocut News, Park Hee-won", date: "2026-10-13", url: "https://www.nocutnews.co.kr/news/6590484" },
        { id: "ja", title: "2026 Lexus ES hybrid and EV sedan first drive review", publisher: "Jalopnik, Logan K. Carter", date: "2026-05-27", url: "https://www.jalopnik.com/2181753/2026-lexus-es-hybrid-ev-sedan-first-drive-review/" },
        { id: "ag1", title: "3 Things Purists Might Not Like About the 2026 Lexus ES", publisher: "AutoGuide", date: "2026-07-09", url: "https://www.autoguide.com/auto/manufacturers/lexus/3-things-purists-might-not-like-about-the-2026-lexus-es-44635075" },
        { id: "ag2", title: "2026 Lexus ES first drive review: comfort two ways", publisher: "AutoGuide, Kyle Patrick", date: "2026-05-27", url: "https://www.autoguide.com/auto/manufacturers/lexus/2026-lexus-es-first-drive-review-comfort-two-ways-44633476" },
        { id: "en", title: "2026 Lexus ES 500e first drive", publisher: "Engadget, Tim Stevens", date: "2026-08-04", url: "https://engadget.com/2229886/2026-lexus-es-500e-first-drive" },
        { id: "ed", title: "2026 Lexus ES 500e electric first drive review", publisher: "Edmunds, Jodi Tourkow", date: "2026-05-27", url: "https://www.edmunds.com/car-news/2026-lexus-es-500e-electric-first-drive-review.html" },
        { id: "cc", title: "2026 Lexus ES is the most significant Lexus of the decade", publisher: "Cars.com, Conner Golden", date: "2026-05-27", url: "https://cars.com/articles/hybrid-all-electric-2026-lexus-es-is-the-most-significant-lexus-of-the-decade-review-525144/" },
        { id: "cb", title: "Sales of the Lexus ES eclipsed those of BMW's 3 Series in 2025", publisher: "CarBuzz, Nigel Evans (via AOL)", url: "https://www.aol.com/articles/sales-lexus-es-eclipsed-those-001911236.html" },
        { id: "td", title: "Lexus RZ EV skips one-pedal driving for familiarity's sake", publisher: "The Drive, Peter Nelson", date: "2023-03-13", url: "https://www.thedrive.com/news/2023-lexus-rz-ev-skips-one-pedal-driving-for-familiaritys-sake" },
      ],
    },
  ],

  videos: [
    {
      id: "rivian-r1s-2027",
      title: "2027 Rivian R1S",
      brand: "Rivian",
      year: 2027,
      status: "filming",
      youtubeId: "",
      disclosure: "",
    },
    {
      id: "bmw-ix-2024",
      title: "2024 BMW iX",
      brand: "BMW",
      year: 2024,
      status: "filming",
      // When it's live, paste the YouTube video id (the part after watch?v=) here:
      youtubeId: "",
      // Optional. Required by the FTC if a carmaker lent you the car or you use affiliate links.
      disclosure: "",
    },
    {
      id: "volvo-ex90-2025",
      title: "2025 Volvo EX90",
      brand: "Volvo",
      year: 2025,
      status: "filming",
      youtubeId: "",
      disclosure: "",
    },
  ],

  // Groups and people you work with. Add a url when you have one.
  // Paused for now. Remove the // marks to bring this section back on the Collaborate page.
  // community: [
  //   { name: "Adaptive Fitness Legion", url: "" },
  //   { name: "United Adaptive Boxing Council", url: "" },
  // ],
};
