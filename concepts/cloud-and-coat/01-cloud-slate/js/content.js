/* CONTENT: edit this file to change images, boarding features, kitten profiles, standards and FAQs.
   Contact details, vet arrangements and hours are example copy: confirm with the client before launch.
   Images are Unsplash stand-ins; swap for art-directed photography (assets/images/*.webp). */
const U=(id,w=1600)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
export const IMG={
 rooms:U("1511044568932-338cba0ad803"),rest:U("1519052537078-e6302a4968d4"),play:U("1543852786-1cf6624b9987"),
 feed:U("1574158622682-e40e69881006"),care:U("1548247416-ec66f4900b2e"),updates:U("1518791841217-8f162f1e1131"),
 astrid:U("1592194996308-7b43878e84a6",1400),casper:U("1561948955-570b270e7c36",1400),freja:U("1606214174585-fe31582dc6ee",1400),theo:U("1595433707802-6b2626ef1c91",1400),
 sunny:U("1526336024174-e58f5cdd8e13",1200),quiet:U("1573865526739-10659fec78a5",1200)
};
/* focal point per image (CSS object-position, "x% y%"): keeps faces in frame when a photo is cropped.
   Unlisted images use the stylesheet default. Tune these when the final photography arrives. */
export const FOCUS={play:"50% 8%",care:"50% 16%",casper:"50% 22%"};

export const PILLARS=[
 {t:"Comfortable Accommodation",i:"rooms",d:"Individual walk-in suites designed for acoustic calm, generous natural light, and complete privacy between feline guests.",cap:"Comfortable Accommodation — Private, sunlit suites crafted with natural timber and soft textiles."},
 {t:"Dedicated Resting Areas",i:"rest",d:"Thoughtfully layered heights—from sunlit observation ledges to secluded wool-lined nooks for deep, undisturbed sleep.",cap:"Dedicated Resting Areas — Elevated window perches and quiet, enclosed timber hideaways."},
 {t:"Play &amp; Enrichment",i:"play",d:"Individual curiosity and play sessions paced to each cat’s temperament, featuring natural sisal textures and tactile enrichment.",cap:"Play & Enrichment — Unhurried solo exploration and gentle interactive sessions."},
 {t:"Feeding Routines",i:"feed",d:"Careful adherence to your cat’s exact meals, portion preferences, and timing—served in sanitised ceramic bowls with fresh filtered water.",cap:"Feeding Routines — Familiar home dietary schedules served in stoneware vessels."},
 {t:"Attentive Care",i:"care",d:"Daily wellness observation, gentle coat care, and calm companionship led entirely by your cat’s comfort signals.",cap:"Attentive Care — Gentle coat brushing and consent-led human companionship."},
 {t:"Owner Updates",i:"updates",d:"Composed daily messages sharing appetite, rest patterns, and quiet moments—paired with natural photographs of your companion.",cap:"Owner Updates — Thoughtful daily notes and natural-light portraits while you travel."}
];

export const KITTENS=[
 {n:"Astrid",breed:"British Shorthair",label:"",age:"14 weeks",i:"astrid",alt:"Silver-grey kitten looking softly toward natural daylight",cta:"Enquire About Astrid",d:"Poised, observant, and quietly affectionate. Astrid enjoys sunlit morning windows and soft vocal greetings, settling happily beside calm company in the evening."},
 {n:"Casper",breed:"Ragdoll",label:"",age:"15 weeks",i:"casper",alt:"Blue-eyed kitten resting on soft neutral fabric",cta:"Enquire About Casper",d:"Velvet-coated and deeply trusting. Casper relaxes effortlessly when held and follows familiar footsteps from room to room with gentle curiosity."},
 {n:"Freja",breed:"Siberian",label:"",age:"13 weeks",i:"freja",alt:"Tabby kitten nestled in warm linen",cta:"Enquire About Freja",d:"Bright-spirited yet composed. Freja delights in interactive feather play before curling into a warm, purring stillness on knitted throws."},
 {n:"Theo",breed:"Scottish Straight",label:"",age:"16 weeks",i:"theo",alt:"Warm cream and ginger kitten resting peacefully",cta:"Enquire About Theo",d:"Gentle, attentive, and wonderfully adaptable. Theo thrives in peaceful indoor homes where patience, soft routines, and companionship are cherished."}
];

export const STANDARDS=[
 {k:"Hygiene &amp; Cleanliness",t:"Feline-Safe Environments",d:"Unscented, veterinary-grade sanitisation between every stay, dedicated suite ventilation, and freshly laundered natural linens."},
 {k:"Boarding Procedures",t:"Calm Arrival Protocol",d:"Staggered check-in appointments, pre-stay routine reviews, and verified vaccination records prior to admission."},
 {k:"Veterinary Arrangements",t:"Clinical Readiness",d:`Established escalation protocols with our partner veterinary clinic nearby, alongside close coordination with your cat’s regular vet.`},
 {k:"Kitten Upbringing",t:"Socialisation &amp; Welfare",d:`Gentle domestic socialisation, age-appropriate wellness checks with our attending veterinarian, and ongoing owner guidance.`},
 {k:"Communication &amp; Responsible Ownership",t:"Open Dialogue Before &amp; After",wide:true,d:"Consistent daily updates during boarding stays, transparent lifestyle matching for prospective kitten owners, and lifelong support whenever questions arise."}
];

export const FAQ=[
 {q:"How do you help reserved or first-time boarding cats feel settled?",a:"We encourage bringing a familiar blanket or toy carrying the scent of home. Suites are arranged with secluded hideaways as well as elevated ledges, allowing shy guests to observe quietly and initiate interaction at their own pace."},
 {q:"What health requirements apply before a boarding stay?",a:`To protect every guest in residence, current core vaccinations and parasite prevention are required prior to arrival. Full admission guidelines are shared when you book, and we are happy to talk them through by phone.`},
 {q:"How does the kitten enquiry and personal introduction process work?",a:"Every kitten journey starts with a personal conversation about your home environment, daily schedule, and what kind of temperament suits you best. From there, we arrange a private, unhurried visit so you can meet in person before making any commitment."},
 {q:"Can owners visit the boarding accommodation prior to booking?",a:"Yes. Private viewings are welcomed by appointment during calm afternoon hours so current feline guests remain undisturbed. Use the Enquire button to request a private tour."}
];

/* THE CLOUD & COAT ALBUM: pages, in reading order (two per spread on desktop, one at a time on mobile).
   type: "title" | "photo" | "end". Photos use IMG keys; captions are the brand's "little moments". */
export const ALBUM=[
 {type:"title"},
 {type:"photo",i:"play",cap:"A curious little paw",note:"Afternoon, the sisal post"},
 {type:"photo",i:"sunny",cap:"A favourite sunny spot",note:"Morning light, window ledge"},
 {type:"photo",i:"freja",cap:"A playful afternoon",note:"Feather, chased and caught"},
 {type:"photo",i:"rest",cap:"A peaceful nap",note:"Wool throw, mid-afternoon"},
 {type:"photo",i:"casper",cap:"The beginning of a lifelong friendship",note:"First visit"},
 {type:"photo",i:"quiet",cap:"Quiet afternoons",note:"Just watching the world"},
 {type:"end"}
];
