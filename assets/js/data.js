/* =====================================================================
   PIOUSIOS PRODUCTION — SITE CONTENT
   Everything the website shows lives in this one file.
   Edit it here, or use admin.html and then "Export data.js" to replace it.
   Entries with  sample: true  show a small "Sample" tag on the live site
   until they are replaced with real content.
   ===================================================================== */
window.PP_DATA = {
  config: {
    brand: "Piousios Production",
    sector: "Fashion, Modelling & Talent Management Agency",
    tagline: "Rich in Talent. Rich in Style.",
    meaning: "",
    bio: "A Fashion, Modelling & Talent Management Agency based in Delhi — creating genuine opportunities for models, fresh faces, designers and creative talent.",
    phone: "+91 85869 41749",
    whatsapp: "918586941749",      // digits only, with country code
    email: "piousiosproduction@gmail.com",
    address: "",                   // full street address
    mapsLink: "https://share.google/aZ80MJKJ1SnWRJQu1", // Google Business / Maps listing
    city: "Delhi",                      // e.g. "New Delhi" — used in SEO text
    officeHours: "Mon – Sat, 10:00 am – 7:00 pm",
    instagram: "https://www.instagram.com/piousiosproduction/", // full link, e.g. https://www.instagram.com/yourhandle
    instagramHandle: "@piousiosproduction",
    youtube: "",
    facebook: "",
    founderName: "",               // e.g. "Riya Sharma"
    founderTitle: "Founder & Creative Director",
    founderPhoto: "",              // path or URL to the founder's photo
    founderQuote: "Talent is everywhere. What young models and designers often lack is the right platform, honest guidance and genuine opportunities — that is exactly what we built Piousios Production to give them.",
    founderQuoteSample: true,
    creditName: "Alfa Solution",
    creditUrl: "#",                // Alfa Solution website or Instagram link
    siteUrl: "https://www.piousiosproduction.com",
    heroVideo: "",                 // optional: path to an .mp4 runway clip (e.g. assets/video/hero.mp4)
    imageMode: "pexels",           // "pexels" (hotlinked) or "local" (after running tools/fetch-images.sh)
    formEndpoint: "",              // e.g. https://api.web3forms.com/submit  (sends every form to email)
    formAccessKey: "",             // Web3Forms access key (free) — see README
    razorpayKey: "",               // rzp_live_xxx — enables online entry-pass payments
    adminPasscode: "piousios2026",
    showSampleTags: true
  },

  services: [
    { id:"talent", title:"Model & Talent Management", img:35542188, intro:"From your first registration to regular assignments — we build, promote and manage your modelling career.",
      items:["Fresh face model registrations","Professional model management","Model profile promotion","Modelling assignments and project referrals"], cta:"Register as a model", link:"join.html" },
    { id:"portfolio", title:"Portfolio & Photoshoots", img:3779072, intro:"Portfolios and shoots produced with professional photographers, stylists and makeup artists.",
      items:["Professional modelling portfolios","Fashion and editorial shoots","Brand and advertising shoots","Music album and promotional shoots"], cta:"Book a shoot", link:"production.html#book" },
    { id:"shows", title:"Fashion Shows & Events", img:13057832, intro:"Real ramp experience in front of designers, brands and audiences.",
      items:["Fashion show participation","Runway and ramp walk opportunities","Showstopper opportunities","Designer showcases and fashion events"], cta:"See upcoming shows", link:"events.html" },
    { id:"collabs", title:"Brand & Designer Collaborations", img:9853308, intro:"We connect designers, brands and boutiques with the right faces for their collections and campaigns.",
      items:["Designer collaborations","Brand campaigns and promotional shoots","Boutique and fashion store promotions","Model and designer collaborations"], cta:"Collaborate with us", link:"collaborations.html#enquire" },
    { id:"music", title:"Music Videos & Entertainment", img:7780109, intro:"Opportunities beyond fashion — music videos, artist projects and acting.",
      items:["Music video opportunities","Artist and production collaborations","Acting and entertainment project referrals"], cta:"Get considered", link:"join.html" },
    { id:"grooming", title:"Grooming & Industry Guidance", img:11388583, intro:"Learn the craft — and learn to spot the fakes — before you step into the industry.",
      items:["Online grooming classes","Ramp walk training and guidance","Model profile development","Industry awareness and scam prevention guidance"], cta:"Ask about grooming classes", link:"wa:Hello Piousios Production! I would like to know about your online grooming classes." }
  ],

  stats: [
    { n: 25,  label: "Shows" },
    { n: 300, label: "Models" },
    { n: 500, label: "Shoots" },
    { n: 40,  label: "Designers" }
  ],
  statsSample: true,

  heroSlides: [13057832, 19376370, 26903326, 12850125],

  models: [
    { id:"aanya-mehra", name:"Aanya Mehra", gender:"female", tags:["female"], age:23, height:"5'8\" · 173 cm", measure:"Bust 32 · Waist 25 · Hips 35", eyes:"Dark brown", hair:"Black", city:"New Delhi", exp:"4 years · bridal campaigns, runway", look:"Indian ethnic · Bridal", cover:19376431, gallery:[19376431,19376370,12769898,33101418,36489477], video:"", compCard:"", sample:true },
    { id:"arjun-malhotra", name:"Arjun Malhotra", gender:"male", tags:["male"], age:26, height:"6'1\" · 185 cm", measure:"Chest 40 · Waist 32", eyes:"Brown", hair:"Black", city:"New Delhi", exp:"5 years · menswear, ethnic campaigns", look:"Indian ethnic · Sherwani", cover:35542188, gallery:[35542188,35542181,37163985,40341347], video:"", compCard:"", sample:true },
    { id:"ishita-rao", name:"Ishita Rao", gender:"female", tags:["female","new-faces"], age:20, height:"5'7\" · 170 cm", measure:"Bust 32 · Waist 24 · Hips 34", eyes:"Brown", hair:"Black", city:"Hyderabad", exp:"New face · 1 year, print & lookbooks", look:"Indian ethnic · Saree", cover:32244572, gallery:[32244572,17611651,13650900,5922731], video:"", compCard:"", sample:true },
    { id:"vihaan-shekhawat", name:"Vihaan Shekhawat", gender:"male", tags:["male"], age:28, height:"6'0\" · 183 cm", measure:"Chest 41 · Waist 33", eyes:"Dark brown", hair:"Black", city:"Jaipur", exp:"6 years · couture menswear, weddings", look:"Indian ethnic · Bandhgala", cover:6687182, gallery:[6687182,6687174,7897576,5724384], video:"", compCard:"", sample:true },
    { id:"zoya-qureshi", name:"Zoya Qureshi", gender:"female", tags:["female"], age:24, height:"5'6\" · 168 cm", measure:"Bust 33 · Waist 26 · Hips 36", eyes:"Hazel", hair:"Dark brown", city:"Lucknow", exp:"3 years · ethnic couture, editorials", look:"Indian ethnic · Anarkali", cover:19292774, gallery:[19292774,19281491,19248255,5721528], video:"", compCard:"", sample:true },
    { id:"rehan-mirza", name:"Rehan Mirza", gender:"male", tags:["male"], age:25, height:"5'11\" · 180 cm", measure:"Chest 39 · Waist 31", eyes:"Brown", hair:"Black", city:"Hyderabad", exp:"3 years · festive wear, runway", look:"Indian ethnic · Kurta", cover:13624147, gallery:[13624147,13624145,38141587,13191609], video:"", compCard:"", sample:true },
    { id:"meher-kapoor", name:"Meher Kapoor", gender:"female", tags:["female"], age:25, height:"5'9\" · 175 cm", measure:"Bust 33 · Waist 25 · Hips 35", eyes:"Brown", hair:"Auburn", city:"Mumbai", exp:"5 years · gowns, cocktail, editorial", look:"Western · Evening gowns", cover:18457831, gallery:[18457831,32263992,15928134,20014140], video:"", compCard:"", sample:true },
    { id:"neil-dsouza", name:"Neil D'Souza", gender:"male", tags:["male","new-faces"], age:21, height:"6'0\" · 183 cm", measure:"Chest 38 · Waist 30", eyes:"Brown", hair:"Bleached blond", city:"Mumbai", exp:"New face · editorial & tailoring", look:"Western · Editorial suits", cover:26903326, gallery:[26903326,26903327,26903319,26803959], video:"", compCard:"", sample:true },
    { id:"tara-fernandes", name:"Tara Fernandes", gender:"female", tags:["female"], age:22, height:"5'10\" · 178 cm", measure:"Bust 32 · Waist 24 · Hips 34", eyes:"Brown", hair:"Black", city:"Goa", exp:"4 years · runway, designer showcases", look:"Western · Runway", cover:19921434, gallery:[19921434,15464886,20817617,13057841,13057832], video:"", compCard:"", sample:true },
    { id:"aarav-menon", name:"Aarav Menon", gender:"male", tags:["male"], age:27, height:"6'0\" · 183 cm", measure:"Chest 40 · Waist 32", eyes:"Dark brown", hair:"Black", city:"Kochi", exp:"5 years · suits, catalogue, ad films", look:"Western · Tailoring", cover:16499796, gallery:[16499796,30324873,19357654,17866100], video:"", compCard:"", sample:true },
    { id:"riya-sen", name:"Riya Sen", gender:"female", tags:["female","new-faces"], age:19, height:"5'8\" · 173 cm", measure:"Bust 31 · Waist 24 · Hips 34", eyes:"Brown", hair:"Black", city:"Kolkata", exp:"New face · 2 seasons of runway", look:"Indian ethnic · Runway", cover:13162252, gallery:[13162252,12850125,12850123,17503286], video:"", compCard:"", sample:true },
    { id:"ishaan-bose", name:"Ishaan Bose", gender:"male", tags:["male","new-faces"], age:20, height:"5'11\" · 180 cm", measure:"Chest 38 · Waist 30", eyes:"Brown", hair:"Black", city:"Kolkata", exp:"New face · streetwear & reels", look:"Western · Casuals", cover:36969625, gallery:[36969625,1902329,8042422,39576217], video:"", compCard:"", sample:true },
    { id:"kavya-iyer", name:"Kavya Iyer", gender:"female", tags:["female"], age:26, height:"5'7\" · 170 cm", measure:"Bust 33 · Waist 26 · Hips 36", eyes:"Dark brown", hair:"Black", city:"Bengaluru", exp:"6 years · bridal, pre-wedding, jewellery", look:"Indian ethnic · Lehenga", cover:27813749, gallery:[27813749,27813751,8881954,36489477], video:"", compCard:"", sample:true },
    { id:"daniel-okafor", name:"Daniel Okafor", gender:"male", tags:["male"], age:27, height:"6'2\" · 188 cm", measure:"Chest 41 · Waist 32", eyes:"Dark brown", hair:"Black", city:"Mumbai", exp:"7 years · international editorial", look:"Western · Editorial", cover:35220235, gallery:[35220235,14124056,19357654,26803959], video:"", compCard:"", sample:true },
    { id:"naina-rathore", name:"Naina Rathore", gender:"female", tags:["female"], age:24, height:"5'6\" · 168 cm", measure:"Bust 32 · Waist 25 · Hips 35", eyes:"Brown", hair:"Black", city:"Jaipur", exp:"4 years · bridal, festive, runway", look:"Indian ethnic · Bridal red", cover:38103706, gallery:[38103706,35327129,20736202,13192083], video:"", compCard:"", sample:true },
    { id:"samar-khanna", name:"Samar Khanna", gender:"male", tags:["male"], age:24, height:"5'11\" · 180 cm", measure:"Chest 39 · Waist 31", eyes:"Brown", hair:"Black", city:"Pune", exp:"3 years · casuals, lifestyle, reels", look:"Western · Smart casual", cover:8042422, gallery:[8042422,17866100,1902329,30324873], video:"", compCard:"", sample:true }
  ],

  designers: [
    { id:"rangreza-couture", name:"Saanvi Arora", label:"Rangreza Couture", side:"women", city:"New Delhi", speciality:"Bridal lehengas & heirloom embroidery", styles:["indian","bridal","festive"], photo:9853308,
      bio:"Hand-embroidered bridal lehengas built over months in a small zardozi atelier — deep reds, antique gold and veils made to be passed down.",
      collection:[19376431,27813749,38103706,33101418,35327129,19376370], runway:[13162252,17503286], sample:true },
    { id:"kesar-kora", name:"Tanvi Desai", label:"Kesar & Kora", side:"women", city:"Ahmedabad", speciality:"Sarees, anarkalis & sharara sets", styles:["indian","festive"], photo:3984886,
      bio:"Handloom sarees and flowing anarkalis in quiet ivories and saffron, cut for women who want tradition that moves.",
      collection:[32244572,17611651,19281491,19248255,5922731,13650900], runway:[12850125,12850123], sample:true },
    { id:"maison-elara", name:"Ritika Bhalla", label:"Maison Elara", side:"women", city:"Mumbai", speciality:"Evening gowns & cocktail dresses", styles:["western","partywear"], photo:36731353,
      bio:"Liquid satins, sculpted bodices and slit hemlines — red-carpet eveningwear designed and finished in Mumbai.",
      collection:[18457831,32263992,15928134,20014140], runway:[19921434,13057841], sample:true },
    { id:"studio-nuvo", name:"Ananya Gill", label:"Studio Nuvo", side:"women", city:"Bengaluru", speciality:"Co-ords, partywear & resort", styles:["western","partywear"], photo:7147614,
      bio:"Sharp co-ord sets and statement partywear in bold colour, made in small runs for the after-dark crowd.",
      collection:[15464886,20817617,13057841,13057832], runway:[19921434,15464886], sample:true },
    { id:"house-of-rajwada", name:"Aditya Shekhawat", label:"House of Rajwada", side:"men", city:"Jaipur", speciality:"Sherwanis, bandhgalas & Jodhpuri suits", styles:["indian","bridal","festive"], photo:6687182,
      bio:"Royal Rajasthani tailoring for grooms and their brothers — structured bandhgalas, brocade sherwanis and safa styling.",
      collection:[6687182,6687174,7897576,5724384,37163985], runway:[13191609], sample:true },
    { id:"neelgagan", name:"Kunal Bedi", label:"Neelgagan Menswear", side:"men", city:"Lucknow", speciality:"Kurta sets, Nehru jackets & Indo-western", styles:["indian","festive"], photo:35542188,
      bio:"Chikankari kurtas, Nehru jackets and relaxed Indo-western layers for festive days that run late.",
      collection:[35542188,35542181,13624147,13624145,40341347,38141587], runway:[13191609], sample:true },
    { id:"sartoria-vardhan", name:"Vardhan Kohli", label:"Sartoria Vardhan", side:"men", city:"Mumbai", speciality:"Tuxedos, suits & blazers", styles:["western","partywear"], photo:26903326,
      bio:"Made-to-measure tuxedos and two-piece suits with a sharp Italian shoulder, cut for receptions and red carpets.",
      collection:[26903326,19357654,16499796,30324873,26803959,26903319], runway:[35220235], sample:true },
    { id:"off-duty-club", name:"Mihir Shah", label:"Off-Duty Club", side:"men", city:"Pune", speciality:"Luxury casuals & resort shirts", styles:["western"], photo:36969625,
      bio:"Elevated weekend wear — linen shirts, relaxed denim and easy layers in quiet, expensive tones.",
      collection:[36969625,1902329,8042422,17866100], runway:[39576217], sample:true }
  ],

  events: [
    { id:"piousios-fashion-week-s1", title:"Piousios Fashion Week — Season 1", type:"Fashion show", date:"2027-02-20T18:00:00+05:30", venue:"Venue to be announced", city:"", poster:13057832, price:999, upcoming:true,
      blurb:"Two nights, twelve designers, eighty models. Indian couture on night one, Western eveningwear on night two.", sample:true },
    { id:"mr-miss-mrs-piousios-2027", title:"Mr, Miss & Mrs Piousios 2027", type:"Beauty pageant", date:"2027-04-11T17:00:00+05:30", venue:"Venue to be announced", city:"", poster:19921434, price:499, upcoming:true,
      blurb:"Auditions, three weeks of grooming and runway training, and a grand finale judged by industry names.", sample:true },
    { id:"winter-couture-nights", title:"Winter Couture Nights", type:"Designer showcase", date:"2026-11-15T18:00:00+05:30", venue:"", city:"", poster:12850125, upcoming:false,
      gallery:[12850125,12850123,17503286,13162252,13192083,2263435], blurb:"Bridal and festive collections from emerging Indian labels.", sample:true },
    { id:"runway-reloaded", title:"Runway Reloaded", type:"Fashion show", date:"2026-08-30T18:00:00+05:30", venue:"", city:"", poster:13057841, upcoming:false,
      gallery:[13057841,13057832,19921434,15464886,20817617,14373427], blurb:"A Western-wear night: gowns, co-ords and menswear tailoring.", sample:true },
    { id:"campus-style-fest", title:"Campus Style Fest", type:"College fest", date:"2026-03-14T16:00:00+05:30", venue:"", city:"", poster:22669860, upcoming:false,
      gallery:[22669860,7780109,13169914,39351603], blurb:"Inter-college fashion competition with first-time models and student designers.", sample:true }
  ],

  jobs: [
    { role:"Female & male models — Fashion Week S1", city:"", type:"Per-show", pay:"₹5,000 – ₹15,000 per show", deadline:"2027-01-25", sample:true },
    { role:"Makeup artist", city:"", type:"Freelance", pay:"Per assignment", deadline:"2027-01-31", sample:true },
    { role:"Hair stylist", city:"", type:"Freelance", pay:"Per assignment", deadline:"2027-01-31", sample:true },
    { role:"Fashion photographer", city:"", type:"Freelance", pay:"Per shoot", deadline:"2027-02-05", sample:true },
    { role:"Videographer & reels editor", city:"", type:"Full-time", pay:"₹25,000 – ₹40,000 / month", deadline:"2027-01-20", sample:true },
    { role:"Runway choreographer", city:"", type:"Per-show", pay:"", deadline:"2027-01-28", sample:true },
    { role:"Event coordinator", city:"", type:"Full-time", pay:"₹30,000 – ₹45,000 / month", deadline:"2027-01-15", sample:true },
    { role:"Fashion designers — showcase slots", city:"", type:"Per-show", pay:"", deadline:"2027-01-30", sample:true },
    { role:"Fashion & events intern", city:"", type:"Internship", pay:"Stipend", deadline:"2027-02-10", sample:true }
  ],

  castings: [
    { date:"2027-01-10", title:"Open casting — Fashion Week S1 (women)", place:"Piousios studio", sample:true },
    { date:"2027-01-11", title:"Open casting — Fashion Week S1 (men)", place:"Piousios studio", sample:true },
    { date:"2027-01-24", title:"Kids & teens portfolio day", place:"Piousios studio", sample:true },
    { date:"2027-02-07", title:"Mr, Miss & Mrs Piousios auditions", place:"To be announced", sample:true }
  ],

  gallery: [
    { img:13057832, cat:"shows" }, { img:19376431, cat:"models" }, { img:3779072, cat:"bts" }, { img:26903326, cat:"models" },
    { img:12850125, cat:"shows" }, { img:9853308, cat:"designers" }, { img:2263435, cat:"events" }, { img:32244572, cat:"shoots" },
    { img:11388583, cat:"bts" }, { img:6687182, cat:"shoots" }, { img:19921434, cat:"shows" }, { img:9850072, cat:"designers" },
    { img:22669860, cat:"events" }, { img:18457831, cat:"shoots" }, { img:12333043, cat:"bts" }, { img:35542188, cat:"models" },
    { img:13162252, cat:"shows" }, { img:27813749, cat:"shoots" }, { img:7780109, cat:"events" }, { img:3984878, cat:"designers" },
    { img:8117820, cat:"bts" }, { img:36969625, cat:"models" }, { img:20014140, cat:"shows" }, { img:30697991, cat:"bts" }
  ],
  videos: [
    { title:"Fashion Week S1 — teaser", url:"", poster:13057832 },
    { title:"Behind the scenes — bridal lookbook", url:"", poster:3779072 },
    { title:"Runway Reloaded — highlights", url:"", poster:19921434 }
  ],

  testimonials: [
    /* Add real reviews only. Leave quote empty to show a "review coming soon" card. */
    { name:"", role:"Model", quote:"", video:"" },
    { name:"", role:"Designer", quote:"", video:"" },
    { name:"", role:"Client", quote:"", video:"" },
    { name:"", role:"Sponsor", quote:"", video:"" }
  ],

  /* Instagram posts shown on the website — paste any post or reel link (Instagram → ⋯ → Copy link) */
  instagram: [
    { url:"https://www.instagram.com/p/Dga0_nak-tc/", by:"@piousiosproduction" },
    { url:"https://www.instagram.com/p/Dgayx8hk2ZL/", by:"@piousiosproduction" },
    { url:"https://www.instagram.com/p/DaXavh_GvSF/", by:"@piousiosproduction" },
    { url:"https://www.instagram.com/p/DYmQNm8Exhe/", by:"@shivay.7" }
  ],

  partners: [], /* e.g. { name:"Brand", logo:"assets/img/partners/brand.svg", url:"https://..." } */

  timeline: [
    { year:"2022", text:"Piousios Production founded with a single studio and a roster of twelve new faces.", sample:true },
    { year:"2023", text:"First independent runway show and our first designer showcase.", sample:true },
    { year:"2024", text:"Expanded into ad films, e-commerce shoots and college fest productions.", sample:true },
    { year:"2025", text:"Launched the Mr, Miss & Mrs Piousios pageant.", sample:true },
    { year:"2026", text:"Two seasons of runway nights and a growing roster across India.", sample:true }
  ],

  posts: [
    { id:"fashion-week-s1-casting-call", title:"Casting call: Piousios Fashion Week — Season 1", cat:"Castings", date:"2026-12-08", img:13057832, sample:true,
      excerpt:"We are casting women and men, 5'5\" and above, for two nights of Indian couture and Western eveningwear.",
      body:"<p>Registrations are open for Season 1 of Piousios Fashion Week. We are looking for women and men who are confident, coachable and comfortable on a runway — previous experience helps, but new faces are welcome.</p><p><strong>What to send:</strong> a clear headshot, a full-length photo and a side profile, all in natural light with minimal makeup. Add your height, city and Instagram link.</p><p>Shortlisted applicants are invited to an in-person audition and a runway workshop. There is no fee to apply or to audition.</p>" },
    { id:"portfolio-checklist", title:"Your first modeling portfolio: a 10-shot checklist", cat:"Modeling tips", date:"2026-11-20", img:3779072,
      excerpt:"What casting directors actually look for, and the ten frames every new face should have.",
      body:"<p>A portfolio is a sales tool, not an album. Casting directors flip through in seconds, so every frame needs a reason to be there.</p><ul><li><strong>Clean headshot</strong> — natural light, little makeup, hair off the face.</li><li><strong>Full-length polaroid</strong> — fitted plain clothes so your proportions read clearly.</li><li><strong>Side profile</strong> — head and full body.</li><li><strong>Smile and no-smile</strong> — show range.</li><li><strong>One Indian ethnic look</strong> — saree, lehenga or sherwani.</li><li><strong>One Western formal look</strong> — gown or suit.</li><li><strong>One casual lifestyle frame.</strong></li><li><strong>One movement shot</strong> — walking or turning.</li><li><strong>One editorial frame</strong> — stronger light and styling.</li><li><strong>A short video</strong> — a 15-second walk and turn.</li></ul><p>Update it every six months, and keep your measurements current — they matter more than you think.</p>" },
    { id:"wedding-season-trends", title:"Wedding season trends: pastels are out, heirloom red is back", cat:"Fashion trends", date:"2026-11-02", img:38103706,
      excerpt:"Deep reds, antique gold and sherwanis with sharper shoulders lead this year's bridal edits.",
      body:"<p>After several seasons of blush and mint, brides are returning to deep, heirloom red with antique-gold zardozi. Veils are longer and lighter; jewellery is fewer pieces, larger scale.</p><p>For grooms, sherwanis are cut closer with sharper shoulders, and bandhgalas in black and ivory are back for receptions. Western receptions lean towards velvet tuxedo jackets in emerald and midnight.</p>" },
    { id:"winter-couture-nights-recap", title:"Recap: Winter Couture Nights", cat:"Event recaps", date:"2026-11-18", img:12850125, sample:true,
      excerpt:"Bridal and festive collections from emerging labels, and a few new faces to watch.",
      body:"<p>Our winter designer showcase brought together emerging bridal and festive labels for one evening on the ramp. Add your real recap, photos and credits here.</p>" }
  ],

  faqs: [
    { q:"How do I become a model with Piousios?", a:"Fill in the Become a Model form on the Models page with three clear photos — headshot, full-length and side profile. Our casting team reviews every application and contacts shortlisted applicants on WhatsApp for an audition." },
    { q:"Is there any fee to apply?", a:"No. We never charge for applications, auditions or job listings. Portfolio shoots, runway training and grooming are separate optional services, and you are never required to buy them to be considered." },
    { q:"What is the minimum age?", a:"Kids can register from age 3 with a parent or guardian. Applicants under 18 need written guardian consent, and a guardian must be present at every shoot and show." },
    { q:"How do I book a shoot?", a:"Use the booking form on the Photoshoots page or message us on WhatsApp with your date, city and the kind of shoot you need. We reply with a quote and a shoot plan." },
    { q:"How can designers participate in shows?", a:"Send your collection through the Showcase Your Collection form on the Designers page. We review lookbooks for every upcoming show and share participation details with selected designers." },
    { q:"How do I know a message or offer is really from Piousios Production?", a:"Our only official Instagram is @piousiosproduction, our number is +91 85869 41749 and our email is piousiosproduction@gmail.com. If anyone contacts you in our name from another account or number, verify with us on WhatsApp before you pay, share photos or travel anywhere." },
    { q:"Do you offer grooming and ramp walk training?", a:"Yes. We run online grooming classes and ramp walk guidance, along with profile development and industry-awareness sessions. Message us on WhatsApp for the next batch." },
    { q:"Do you organise events outside your city?", a:"Yes. We produce fashion shows, pageants, launches and college fests across India. Share your event details through the enquiry form and we will plan logistics with you." }
  ],

  /* Hindi strings for the language toggle (English is the default). */
  hi: {
    "Home":"होम","About":"हमारे बारे में","Models":"मॉडल्स","Shows & Events":"शो और इवेंट्स","Photoshoots":"फ़ोटोशूट","Designers":"डिज़ाइनर्स","Careers":"करियर","Gallery":"गैलरी","Testimonials":"प्रशंसापत्र","Blog":"ब्लॉग","Contact":"संपर्क","FAQ":"सवाल-जवाब",
    "Book Now":"अभी बुक करें","Services":"सेवाएँ","Our Services":"हमारी सेवाएँ","Join Us":"हमसे जुड़ें","Register as a model":"मॉडल रजिस्ट्रेशन करें","Collaborations":"सहयोग","Castings & Jobs":"कास्टिंग और नौकरियाँ","Book a Shoot":"शूट बुक करें","Join Us as Model / Designer":"मॉडल / डिज़ाइनर के रूप में जुड़ें",
    "Where Talent Meets the Spotlight":"जहाँ प्रतिभा मिलती है रोशनी से","Rich in Talent. Rich in Style.":"प्रतिभा में समृद्ध। अंदाज़ में समृद्ध।",
    "Ready to walk the ramp?":"रैंप पर चलने के लिए तैयार?","Apply now":"अभी आवेदन करें","Send enquiry":"पूछताछ भेजें","Submit application":"आवेदन भेजें",
    "Female Models":"महिला मॉडल्स","Male Models":"पुरुष मॉडल्स","Upcoming event":"आगामी इवेंट","Latest work":"हमारा ताज़ा काम",
    "We never charge for job applications.":"हम नौकरी के आवेदन के लिए कभी शुल्क नहीं लेते।","Call":"कॉल","View profile":"प्रोफ़ाइल देखें","View Collection":"कलेक्शन देखें"
  }
};
