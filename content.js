/* =====================================================================
   SYHAM SALAM — ওয়েবসাইটের সব লেখা, ছবি আর ভিডিও এই একটা ফাইলে।
   ---------------------------------------------------------------------
   নিয়ম খুব সহজ:
   • শুধু উদ্ধৃতি চিহ্নের ( "  " ) ভেতরের লেখা বদলাবেন।
   • নতুন কিছু যোগ করতে: পুরো একটা { ... }, ব্লক কপি করে ঠিক নিচে পেস্ট করুন,
     তারপর ভেতরের লেখা বদলান। প্রতিটা ব্লকের শেষে কমা ( , ) রাখবেন।
   • কোনো অংশ খালি রাখলে ( [] ) ওয়েবসাইটে সেই সেকশন আর মেনু অটোমেটিক লুকিয়ে যাবে।
   • ছবি: images ফোল্ডারে রাখুন, তারপর এখানে "images/ছবির-নাম.jpg" লিখুন।
   • সেভ করে index.html ব্রাউজারে খুলে (বা রিফ্রেশ করে) দেখুন।
   ===================================================================== */

window.SITE = {

  /* ---------- ১. মূল তথ্য ---------- */
  name: "Syham Salam",
  role: "Actor · Theatre Artist",
  location: "Based in Dhaka, Bangladesh",
  tagline: "Telling human stories on stage and screen.",          // এক লাইনের ট্যাগলাইন
  summary: "Trained actor with a Master of Arts in Acting and a Bachelor of Arts in Dramatics from the University of Chittagong.",

  /* ---------- ২. হেডারের ছবি ---------- */
  profilePhoto: "images/profile.jpg",
  heroPhotos: [                       // ডানে ছোট দুটো ছবি (২টা পর্যন্ত)
    "images/work3.jpg",
    "images/work2.jpg"
  ],
  colorPhotos: false,                 // true লিখলে সব ছবি রঙিন দেখাবে, false = সাদা-কালো

  /* ---------- ৩. About ---------- */
  aboutTitle: "From the classroom stage to the screen",
  about: [
    "I'm Syham Salam, an actor based in Dhaka. I trained at the University of Chittagong, earning a BA in Dramatics and an MA in Acting, and I've carried that training onto stage and screen, including the film Kaberi. I'm at my best when I'm building a character from the inside: finding the voice, the rhythm and the small details that make a person feel real. Now I'm looking for roles in film, television and theatre, and for directors who like to dig deep."
  ],
  skills: ["Stage Acting", "Screen Acting", "Voice & Speech", "Movement", "Improvisation", "Script Analysis"],

  /* ---------- ৪. সংখ্যায় পরিচয় (খালি রাখতে চাইলে [] ) ---------- */
  stats: [
    { number: "10+", label: "Brand Videos & OVCs", note: "Ads & campaigns" },
    { number: "01", label: "Feature film",  note: "Kaberi — as Jafar" },
    { number: "MA", label: "In Acting",     note: "University of Chittagong" },
    { number: "3",  label: "Languages",     note: "Bangla · English · Hindi" },
    // { number: "10+", label: "Stage productions", note: "University & group theatre" },
    // { number: "3",   label: "Films",             note: "Short & feature" },
  ],

  /* ---------- ৫. ভিডিও / শোরিল ----------
     প্রতিটা ভিডিওর জন্য একটা লাইন। category দিয়ে ঠিক হয় ভিডিওটা কোন ভাগে দেখাবে।
     category: নিচের videoCategories-এর যেকোনো একটা নাম হুবহু লিখুন।
     link: তিন রকম লিংক দেওয়া যায় —
        • Facebook ভিডিও লিংক (ভিডিওটা Public হতে হবে)
        • YouTube লিংক
        • নিজের ভিডিও ফাইল: videos ফোল্ডারে রেখে লিখুন "videos/ফাইলের-নাম.mp4"
     thumb: কভার ছবি (ভিডিওর স্ক্রিনশট), images ফোল্ডারে রাখুন। না থাকলে "" রাখুন। */
  videoCategories: ["Film", "Drama / Theatre", "Ad / Commercial", "Social Media Content", "Others"],
  videos: [
    { category: "Film", title: "Kaberi — Feature Film", role: "Jafar — Villain", year: "", link: "https://www.facebook.com/share/v/1QXXQtLHML/", thumb: "images/film1.jpg" },
    { category: "Ad / Commercial", title: "Grameenphone OVC", role: "Artist", year: "", link: "https://www.facebook.com/share/v/1Ea58Ejwsv/", thumb: "images/video1.jpg" },
    { category: "Ad / Commercial", title: "GPH Ispat OVC", role: "Artist", year: "", link: "https://www.facebook.com/share/v/1KaFo6vQRZ/", thumb: "images/video2.jpg" },
    { category: "Ad / Commercial", title: "FSCD CAP — Non-profit Campaign", role: "Artist", year: "", link: "https://www.facebook.com/share/v/1A6vfdHXXJ/", thumb: "images/video3.jpg" },
    { category: "Ad / Commercial", title: "Nexus Interior & Consultancy", role: "Artist — Lead Role", year: "", link: "https://www.facebook.com/share/v/1EgSF3Y4QX/", thumb: "images/video4.jpg" },
    { category: "Social Media Content", title: "Facebook Original Content", role: "Creator & Artist", year: "", link: "https://www.facebook.com/share/v/1ChaFn9oFB/", thumb: "images/video5.jpg" },
    // { category: "Film",            title: "Film name",  role: "Character", year: "2024", link: "https://youtu.be/xxxx",           thumb: "images/film2.jpg" },
    // { category: "Ad / Commercial", title: "Brand name", role: "Lead",      year: "2023", link: "videos/brand-ad.mp4",            thumb: "images/ad1.jpg" },
  ],

  /* ---------- ৬. কাজের তালিকা ----------
     type: "Film", "Theatre", "TV", "Web", "Short Film", "Ad" — যেটা প্রযোজ্য   */
  works: [
    { year: "", title: "Kaberi", type: "Film", character: "Jafar", role: "Villain", by: "", link: "https://www.facebook.com/share/v/1QXXQtLHML/", poster: "images/work1.jpg" },
    // { year: "2023", title: "Play name", type: "Theatre", role: "Character", by: "Theatre group / Director", poster: "" },
  ],

  /* ---------- ৭. ফটো গ্যালারি ---------- */
  gallery: [
    // { photo: "images/gallery1.jpg", caption: "On stage — Play name, 2023" },
  ],

  /* ---------- ৮. পড়াশোনা ---------- */
  education: [
    { years: "2020 – 2021", degree: "Master of Arts in Acting",       school: "University of Chittagong",       result: "CGPA 3.25 / 4.00" },
    { years: "2016 – 2019", degree: "Bachelor of Arts in Dramatics",  school: "University of Chittagong",       result: "CGPA 3.28 / 4.00" },
    { years: "2013 – 2015", degree: "Higher Secondary Certificate",   school: "Kushtia Government College",     result: "GPA 4.88 / 5.00" },
    { years: "2006 – 2013", degree: "Secondary School Certificate",   school: "Kushtia Zilla School, Kushtia",  result: "GPA 5.00 / 5.00" },
  ],

  /* ---------- ৯. ট্রেনিং ও ওয়ার্কশপ ---------- */
  training: [
    // { year: "2022", title: "Workshop name", by: "Organizer / Trainer" },
  ],

  /* ---------- ১০. পুরস্কার ---------- */
  awards: [
    // { year: "2023", title: "Award name", by: "Festival / Organization" },
  ],

  /* ---------- ১১. পত্রিকা / মিডিয়া ---------- */
  press: [
    // { title: "Article headline", outlet: "Newspaper name", link: "https://..." },
  ],

  /* ---------- ১২. কাস্টিং তথ্য (ডিরেক্টরদের জন্য) ---------- */
  casting: [
    // { label: "Height", value: "5'10\"" },
    // { label: "Playing age", value: "25–32" },
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Available for", value: "Film · TV · Theatre · Ads" },
    { label: "Training", value: "BA Dramatics · MA Acting" },
    { label: "Languages", value: "Bangla, English, Hindi" },
    // { label: "Special skills", value: "Singing, dance, martial arts" },
  ],

  /* ---------- ১২খ. নিজের ব্যবসা — Choturvuz ----------
     ওয়েবসাইট তৈরি হলে link-এ লিংকটা বসিয়ে দিন, যেমন "https://choturvuz.com"
     link খালি ("") থাকলে বাটনে "Website coming soon" দেখাবে।               */
  business: {
    name: "Choturvuz",
    desc: "Custom jerseys, pants and tour gear for teams, groups and organizations.",
    since: "Since 2018",
    link: "",
  },

  /* ---------- ১৩. যোগাযোগ ---------- */
  email: "syhamsalam@gmail.com",
  phone: "+880 1719-851355",
  phone2: "",       // দ্বিতীয় নম্বর (না লাগলে "" রাখুন)
  address: "Road 1, Kallyanpur, Dhaka, Bangladesh",
  socials: [
    { name: "Facebook",  link: "https://www.facebook.com/share/1fHGWgmDwS/" },
    // { name: "Instagram", link: "https://instagram.com/..." },
    // { name: "YouTube",   link: "https://youtube.com/..." },
  ],
  facebookVideos: "https://www.facebook.com/share/1fHGWgmDwS/",   // Facebook profile/page link — "More videos on Facebook" বাটনে যাবে
  cvFile: "files/Syham_Salam_CV.pdf",   // CV-র PDF "files" ফোল্ডারে রাখুন। নতুন CV দিলে একই নামে ফাইলটা বদলে দিন
};
