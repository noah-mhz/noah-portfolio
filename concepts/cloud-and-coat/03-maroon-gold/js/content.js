/* CONTENT: edit this file to change images, boarding features, kitten profiles, standards and FAQs.
   Kitten profiles are fictional sample content. Bracketed text is a placeholder to confirm before launch.
   Images are Unsplash stand-ins; swap for art-directed photography (assets/images/*.webp). */
const U=(id,w=1600)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
export const IMG={
 suite:U("1513360371669-4adf3dd7dff8"),rest:U("1526336024174-e58f5cdd8e13"),play:U("1543852786-1cf6624b9987"),
 care:U("1548247416-ec66f4900b2e"),feed:U("1574158622682-e40e69881006"),updates:U("1518791841217-8f162f1e1131"),
 alistair:U("1592194996308-7b43878e84a6",1200),margot:U("1561948955-570b270e7c36",1100),julian:U("1606214174585-fe31582dc6ee",1000)
};
/* focal point per image (CSS object-position, "x% y%"): keeps faces in frame when a photo is cropped.
   Unlisted images use the stylesheet default. Tune these when the final photography arrives. */
export const FOCUS={play:"50% 8%",care:"50% 16%",margot:"50% 22%"};
const PH=t=>`<span class="ph-text">[${t}]</span>`;

export const PILLARS=[
 {t:"Private Suites",i:"suite",d:"Individual walk-in suites finished in warm natural wood and breathable fabrics—ensuring zero stressful eye contact or proximity with unfamiliar cats.",cap:"I. Private Suites — Full-height timber rooms offering complete acoustic and visual calm."},
 {t:"Resting Environments",i:"rest",d:"Multi-tier architectural ledges positioned for morning sunlight, paired with soft burgundy wool throws and enclosed timber retreats for deep rest.",cap:"II. Resting Environments — Sunlit elevated perches and secluded woven hideaways."},
 {t:"Play &amp; Enrichment",i:"play",d:"Dedicated individual exploration periods featuring natural sisal climbing posts, tactile curiosity objects, and gentle interactive play tailored to energy levels.",cap:"III. Play & Enrichment — Unhurried solo sessions in a serene, sunlit atrium."},
 {t:"Personal Care",i:"care",d:"Attentive, consent-led grooming, wellness observation, and quiet companionship from dedicated hosts trained in subtle feline body language.",cap:"IV. Personal Care — Gentle daily coat brushing and calm human companionship."},
 {t:"Feeding Routines",i:"feed",d:"Faithful adherence to your cat’s familiar meals, portions, and timing—presented in sanitised ceramic bowls alongside fresh, continuously filtered water.",cap:"V. Feeding Routines — Exact home dietary schedules served in stoneware vessels."},
 {t:"Owner Updates",i:"updates",d:"Composed daily dispatches detailing appetite, rest patterns, and quiet moments—accompanied by natural-light photographs so you feel effortlessly connected.",cap:"VI. Owner Updates — Thoughtful daily notes and portraits sent while you travel."}
];

export const KITTENS=[
 {n:"Alistair",breed:"British Shorthair",label:"Illustrative Profile 01",age:"Sample Age: 14 Weeks",i:"alistair",alt:"Portrait of a silver-grey kitten in soft directional window light",cta:"Arrange a Personal Introduction",d:"Composed, observant, and quietly devoted. Alistair enjoys surveying sunlit rooms from an elevated cushion before seeking gentle evening company. Well suited to a serene, attentive home."},
 {n:"Margot",breed:"Ragdoll",label:"Illustrative Profile 02",age:"Sample Age: 16 Weeks",i:"margot",alt:"Portrait of a gentle blue-eyed kitten looking toward the light",cta:"Arrange a Personal Introduction",d:"Soft-spoken and deeply affectionate. Margot greets familiar voices with a quiet trill and relaxes effortlessly when held. Flourishes in households with unhurried daily companionship."},
 {n:"Julian",breed:"Siberian",label:"Sample 03",age:"15 Weeks",i:"julian",alt:"Curious tabby kitten resting on warm neutral linen",d:"Inquisitive yet remarkably poised. Julian brings bright curiosity to interactive play before curling into a warm, purring stillness. Ideal for attentive owners seeking an engaging companion."}
];

export const STANDARDS=[
 {k:"I. Care &amp; Hygiene",t:"Feline-Safe Sanctuaries",d:"Fragrance-free, veterinary-grade sanitisation between stays, dedicated suite air filtration, and fresh laundered natural linens."},
 {k:"II. Boarding Procedures",t:"Unhurried Arrival Protocol",d:"Staggered check-in appointments, pre-stay routine consultations, and verified vaccination records prior to admission."},
 {k:"III. Veterinary Arrangements",t:"Clinical Preparedness",d:`Direct on-call protocols with ${PH("Insert Local Veterinary Partner")} alongside immediate contact with your cat’s primary clinic.`},
 {k:"IV. Kitten Socialisation",t:"Responsible Upbringing",d:`Gentle domestic socialisation, age-appropriate wellness checks via ${PH("Insert Attending Veterinarian")}, and lifetime owner support.`},
 {k:"V. Owner Communication",t:"Transparent Daily Dispatches",wide:true,d:"Consistent daily updates covering meals, rest, and mood—plus direct concierge availability throughout your cat’s stay or your kitten introduction journey."}
];

export const FAQ=[
 {q:"How do you help reserved or first-time boarding cats settle?",a:"Every transition is guided by the cat’s comfort level. We invite owners to bring a familiar blanket or toy from home, keep suite arrivals quiet, and allow guests to explore their private hideaway and elevated ledges without forced handling until they initiate affection."},
 {q:"What health and vaccination requirements apply to boarding guests?",a:`To safeguard every feline resident, current core vaccinations and parasite prevention are required prior to arrival. Complete entry guidelines and operating hours will be confirmed at ${PH("Insert Facility Address / Hours")}.`},
 {q:"How does a personal kitten enquiry and introduction work?",a:"We begin with an unhurried conversation about your home lifestyle, existing pets, and the temperament you are hoping to welcome. Following that discussion, we arrange a private, one-on-one visit so you can meet the kitten in a calm environment before making any decision."},
 {q:"May prospective boarding clients arrange a private tour?",a:"Certainly. Private viewings are arranged by appointment during designated quiet hours so as never to disturb current guests. Simply select “Enquire” to request a viewing time."}
];
