/* CONTENT: edit this file to change images, boarding features, kitten profiles, standards and FAQs.
   Kitten profiles are fictional sample content. Bracketed text is a placeholder to confirm before launch.
   Images are Unsplash stand-ins; swap for art-directed photography (assets/images/*.webp). */
const U=(id,w=1600)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
export const IMG={
 suite:U("1513360371669-4adf3dd7dff8"),perch:U("1526336024174-e58f5cdd8e13"),play:U("1543852786-1cf6624b9987"),
 feed:U("1574158622682-e40e69881006"),notes:U("1511044568932-338cba0ad803"),
 soren:U("1592194996308-7b43878e84a6",1200),clara:U("1561948955-570b270e7c36",1100),milo:U("1606214174585-fe31582dc6ee",1000)
};
/* focal point per image (CSS object-position, "x% y%"): keeps faces in frame when a photo is cropped.
   Unlisted images use the stylesheet default. Tune these when the final photography arrives. */
export const FOCUS={play:"50% 8%",clara:"50% 22%"};
const PH=t=>`<span class="ph-text">[${t}]</span>`;

export const PILLARS=[
 {t:"Thoughtfully Designed Suites",i:"suite",d:"Full-height private rooms crafted with natural wood finishes, concealed ventilation, and zero visual stress from neighbouring guests.",cap:"Private timber-lined suites designed for acoustic calm and visual privacy."},
 {t:"Elevated Resting &amp; Sunlit Perches",i:"perch",d:"Multi-level architectural platforms, organic linen bedding, and secluded hideaways honouring a cat’s instinct to observe from height or retreat in quiet.",cap:"Elevated window perches welcoming natural morning and afternoon sunbeams."},
 {t:"Unhurried Play &amp; Enrichment",i:"play",d:"Dedicated individual time outside the suite in our calm garden-view atrium, featuring natural sisal textures, scent exploration, and gentle interactive play.",cap:"Gentle, one-on-one play and sensory enrichment paced to each cat’s mood."},
 {t:"Bespoke Feeding &amp; Wellness Routines",i:"feed",d:"Strict adherence to your cat’s home diet, meal timing, and gentle coat brushing—served in sanitised stoneware bowls with filtered water fountains.",cap:"Exact home feeding schedules, fresh ceramicware, and attentive daily logs."},
 {t:"Personal Dispatches for Owners",i:"notes",d:"Thoughtful daily notes and natural-light photographs sharing how your companion has eaten, rested, and settled—offering genuine reassurance while you are away.",cap:"Quiet afternoon dispatches keeping you connected wherever you travel."}
];

export const KITTENS=[
 {n:"Soren",breed:"British Shorthair",label:"Sample Profile 01",age:"14 Weeks • Male",i:"soren",alt:"Portrait of a plush grey kitten in natural daylight",d:"Observant, poised, and quietly affectionate. Soren prefers to survey a room from a sunlit timber ledge before settling beside you for unhurried evening company. Best suited to a calm, appreciative household."},
 {n:"Clara",breed:"Ragdoll",label:"Sample Profile 02",age:"16 Weeks • Female",i:"clara",alt:"Portrait of a gentle blue-eyed kitten looking softly toward the window",d:"Soft-mannered and deeply trusting. Clara greets familiar footsteps with a quiet chirp and relaxes effortlessly when held. Thrives in homes where human companionship is part of the daily rhythm."},
 {n:"Milo",breed:"Siberian",label:"Sample 03",age:"15 Wks • Male",i:"milo",alt:"Curious tabby kitten resting on warm neutral linen",d:"Spirited yet remarkably gentle. Milo brings bright curiosity to interactive play before curling into a warm, purring stillness. Wonderful for attentive owners who enjoy active engagement."}
];

export const STANDARDS=[
 {k:"I. Care Standards",t:"Low-Density Guest Capacity",d:"Strictly limited suite capacity ensures every guest receives calm, unhurried daily attention rather than assembly-line care."},
 {k:"II. Hygiene &amp; Air Quality",t:"Feline-Safe Sanitisation",d:"Non-toxic, fragrance-free veterinary-grade cleaning protocols paired with dedicated suite air filtration and fresh linen rotation."},
 {k:"III. Veterinary Arrangements",t:"On-Call Clinical Support",d:`Direct protocols with ${PH("Partner Veterinary Clinic — To Be Confirmed")} alongside your cat’s own registered veterinarian.`},
 {k:"IV. Kitten Socialisation",t:"Ethical, Transparent Beginnings",d:`Gradual sensory enrichment, documented health records via ${PH("Attending Veterinarian — Placeholder")}, and lifetime guidance.`}
];

export const FAQ=[
 {q:"How do you help shy or first-time boarding cats settle in?",a:"Every stay begins at the cat’s own pace. We encourage bringing a familiar blanket or scent item from home, keep suite transitions quiet, and allow newcomers to explore their enclosed hideaway and elevated perches without forced handling until they initiate contact."},
 {q:"What are the entry requirements for boarding stays?",a:`To protect every guest in our care, all boarding cats will require up-to-date core vaccinations, parasite prevention, and a brief pre-stay health and temperament consultation. Final clinical checklist details will be published at ${PH("Boarding Policy Documentation — Placeholder")}.`},
 {q:"How does the kitten enquiry and introduction process work?",a:"We begin with a personal conversation about your household rhythm, existing pets, and what kind of companionship you are hoping for. From there, we arrange a private, unhurried visit so you can meet the kitten in a calm setting and ask every question openly before making any commitment."},
 {q:"Can I tour the residence prior to booking a stay?",a:"Yes. Private viewings are warmly welcomed by appointment during designated quiet hours so as never to disturb current feline residents. Use the enquiry drawer to request a private walkthrough."}
];
