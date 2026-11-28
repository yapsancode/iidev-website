interface PackageCopy {
  title: string;
  description: string;
  social?: string;
  type: string;
  schema?: string;
  intro: string;
  outcomes: string[];
  fit: string;
  invite: string;
  cta: string;
  price: string;
  benefitTitle?: string;
  benefit?: string;
}

export type PackageSlug = "website-audit" | "web-presence" | "search-ready" | "growth-retainer";

interface WebsitePackage {
  name: string;
  startingPrice: string;
  en: PackageCopy;
  ms: PackageCopy;
}

export const packages: Record<PackageSlug, WebsitePackage> = {
  "website-audit": {
    name: "Website Audit",
    startingPrice: "500",
    en: {
      title: "Website Audit — A Straight Diagnosis Before You Rebuild (RM 500)",
      description: "A clear, honest review of your website and Google presence, with a prioritised fix list in plain language. RM 500 — credited back in full if you start a project with us within 30 days.",
      social: "A clear, honest review of your website and Google presence, with a prioritised fix list in plain language. RM 500, credited back if you hire us within 30 days.",
      type: "Website and SEO audit",
      schema: "A paid review of your website and Google presence with a prioritised, plain-language fix list. Credited back in full if you start a project within 30 days.",
      intro: "You know your website isn't pulling its weight — but not exactly why. Before you spend on a rebuild, get a clear, honest read on what's actually wrong. We audit your site and your Google presence, then hand you a prioritised list of fixes in plain language. No pitch, no jargon — just where you stand and what to do about it.",
      outcomes: [
        "A full review of your current site — speed, mobile experience, and how it actually looks to a customer",
        "The friction points costing you enquiries — where visitors leave instead of calling or booking",
        "How findable you are on Google — and the specific gaps holding you back",
        "A prioritised, plain-language fix list — what to fix first, what can wait, and why",
        "A short walkthrough so you understand the findings, not just receive a PDF"
      ],
      fit: "You've got a website but it's not bringing in calls or bookings, and you want a straight diagnosis before committing to a bigger project. You'd rather know exactly what's wrong — and what it's worth fixing — than keep guessing.",
      invite: "Send us your website and what you wish it did better. We'll take it from there and get your report back to you.",
      cta: "Get Your Audit",
      price: "Start here · RM 500",
      benefitTitle: "Credited back if you go ahead",
      benefit: "The audit is RM 500. If you start a project with us within 30 days, we credit the full RM 500 back — so if you're serious about fixing things, it effectively costs you nothing. You either walk away with a clear plan, or you put it straight toward the work."
    },
    ms: {
      title: "Audit website anda sebelum buat baru (RM500)",
      description: "Kami check website dan profil Google anda, kemudian susun apa yang patut dibaiki dulu. RM500 dikreditkan penuh kalau mula projek dengan kami dalam 30 hari.",
      type: "Audit website dan SEO",
      intro: "Website dah ada, tapi kenapa orang masih tak call atau booking? Sebelum keluar bajet buat website baru, kami check apa yang customer nampak, kat mana mereka tersangkut dan macam mana bisnes anda muncul dekat Google.",
      outcomes: [
        "Kami check kelajuan website dan cuba sendiri setiap langkah dari telefon dan komputer.",
        "Kami cari bahagian yang buat customer berhenti sebelum sempat mesej atau booking.",
        "Kami check carian Google yang boleh jumpa bisnes anda dan cari apa yang masih kurang.",
        "Anda dapat senarai ikut keutamaan, siap dengan sebab kenapa ada benda patut dibaiki dulu.",
        "Kita tengok hasil audit sama-sama supaya anda tahu apa nak buat lepas tu."
      ],
      benefitTitle: "Kalau teruskan projek, kami tolak RM500",
      benefit: "Audit ni RM500. Kalau mula projek dengan kami dalam 30 hari, kami tolak penuh RM500 daripada harga projek. Kalau nak buat sendiri pun boleh, senarai tadi memang untuk anda simpan.",
      fit: "Website dah live tapi jarang dapat call atau booking, dan anda nak tahu apa yang berbaloi dibaiki sebelum keluarkan bajet lebih besar.",
      invite: "Hantar link website dan cerita sikit apa yang anda nak customer buat dekat situ. Kami akan check dan terangkan hasil audit.",
      cta: "Book audit website",
      price: "RM500 sekali bayar"
    }
  },
  "web-presence": {
    name: "Web Presence",
    startingPrice: "1000",
    en: {
      title: "Web Presence — Get Your Business Online Properly (RM 1k–3k)",
      description: "A fast, credible website for Malaysian businesses getting online for the first time. Mobile-optimised, SEO-ready, and fully owned by you — no builder lock-in. From RM 1,000.",
      social: "A fast, credible website for Malaysian businesses getting online for the first time. Mobile-optimised, SEO-ready, fully owned by you.",
      type: "Website design and development",
      schema: "A fast, credible website for Malaysian businesses getting online for the first time. Mobile-optimised, SEO-ready, and fully owned by you.",
      intro: "You don't have a website yet — or the one you have makes you look like you closed two years ago. This gets you online properly, so customers stop second-guessing whether your business is real.",
      outcomes: [
        "A site that loads fast and looks credible on any device — phone or desktop",
        "Google can find and index you from day one, so you're not invisible by default",
        "Clear contact points — WhatsApp, inquiry form, directions — so customers can actually reach you",
        "Built on a proper tech stack, not a drag-and-drop builder that breaks when you need it most",
        "You own everything: domain, hosting, code — no lock-in, no monthly ransom"
      ],
      fit: "You're a new business, a clinic, a restaurant, or a service provider who needs a professional online home — something you can confidently send customers to. You're not chasing page-one Google rankings yet. You just need to exist online, properly.",
      invite: "15 minutes. No pitch. Just clarity on whether this is the right move for you.",
      cta: "Book a Free Call",
      price: "One-time · RM 1,000 – 3,000"
    },
    ms: {
      title: "Web Presence — website pertama untuk bisnes anda (RM1,000–3,000)",
      description: "Website pantas untuk bisnes Malaysia yang baru nak mula online. Senang guna kat telefon, siap dengan asas SEO dan milik anda sepenuhnya.",
      type: "Reka bentuk dan pembangunan website",
      intro: "Customer minta link website, tapi yang ada cuma Instagram? Atau website lama buat orang tertanya-tanya kedai masih buka ke? Kami bina satu tempat untuk mereka tengok servis, cari lokasi dan terus hubungi anda.",
      outcomes: [
        "Website yang cepat load dan nampak kemas dekat telefon atau komputer.",
        "Asas SEO siap dari awal supaya Google boleh jumpa dan index website anda.",
        "Butang WhatsApp, borang dan arah ke kedai yang senang dijumpai.",
        "Kod website yang boleh dikembangkan bila bisnes perlukan fungsi baru.",
        "Domain, hosting dan kod semuanya milik anda."
      ],
      fit: "Sesuai untuk kedai, klinik, restoran atau bisnes servis yang baru nak ada website sendiri. Bila customer tanya, anda ada satu link yang boleh terus bagi.",
      invite: "Dalam call 15 minit, kita boleh tengok apa yang website pertama anda perlukan.",
      cta: "Book call percuma",
      price: "Sekali bayar · RM1,000–3,000"
    }
  },
  "search-ready": {
    name: "Search-Ready Website",
    startingPrice: "3000",
    en: {
      title: "Search-Ready Website — Get Found on Google (RM 3k–6k)",
      description: "A website built to rank, not just to look good. Keyword research, on-page SEO, and Google Business Profile setup so Malaysian customers find you instead of your competitors. From RM 3,000.",
      social: "A website built to rank, not just to look good. Keyword research, on-page SEO, and Google Business Profile setup so customers find you first.",
      type: "SEO website design and development",
      schema: "A website built to rank, not just to look good. Keyword research, on-page SEO, and Google Business Profile setup so customers find you first.",
      intro: "You have a website — or you're building one — but it's not bringing in customers. People search for exactly what you sell and find your competitors instead. This is the fix: a site built to be found, not just built to look good.",
      outcomes: [
        "Keyword research into what your actual customers type into Google — not guesswork",
        "Your website built around those searches, so every page has a reason to exist",
        "Google Business Profile set up and optimised so you show up in local map results",
        "On-page SEO done properly from the start — titles, structure, speed, mobile",
        "A site that earns trust from both Google and the humans who land on it"
      ],
      fit: "You're a service business — a clinic, a law firm, a contractor, a tuition centre — where customers search before they decide. You want to show up when they do, not rely on word-of-mouth alone. You understand that a website without visibility is just an expensive brochure.",
      invite: "15 minutes. We'll look at your market together and tell you exactly what's possible.",
      cta: "Book a Free Call",
      price: "One-time · RM 3,000 – 6,000"
    },
    ms: {
      title: "Search-Ready Website — bantu customer jumpa anda dekat Google (RM3,000–6,000)",
      description: "Website dengan keyword research, SEO pada setiap halaman dan setup Google Business Profile untuk bantu customer tempatan jumpa bisnes anda.",
      type: "Website dengan SEO",
      intro: "Bila customer cari servis yang anda buat, website siapa yang keluar? Kami tengok apa yang orang taip dekat Google, kemudian bina halaman yang jawab carian tu dan mudahkan mereka hubungi anda.",
      outcomes: [
        "Kami cari keyword yang customer memang guna untuk cari servis anda.",
        "Isi dan susunan setiap halaman ikut apa yang orang nak tahu.",
        "Kami setup dan kemaskan Google Business Profile untuk carian tempatan dekat Maps.",
        "Tajuk, struktur, kelajuan dan paparan telefon diurus dari awal.",
        "Customer boleh check maklumat bisnes dengan jelas sebelum mereka buat keputusan."
      ],
      fit: "Kalau anda urus klinik, firma guaman, servis kontraktor atau pusat tuisyen, ramai customer akan Google dulu. Pakej ni sesuai bila anda nak orang boleh jumpa anda melalui carian juga.",
      invite: "Dalam 15 minit, kita boleh tengok kawasan yang anda cover dan macam mana customer cari servis anda.",
      cta: "Book call percuma",
      price: "Sekali bayar · RM3,000–6,000"
    }
  },
  "growth-retainer": {
    name: "Growth Retainer",
    startingPrice: "1000",
    en: {
      title: "Growth Retainer — Monthly SEO That Compounds (RM 1k–2k/mo)",
      description: "Ongoing SEO for Malaysian businesses ready to grow consistently. Monthly content, technical fixes, rank tracking, and a plain-language report — with direct access to the person doing the work. From RM 1,000/month.",
      social: "Ongoing SEO for Malaysian businesses ready to grow consistently. Monthly content, technical fixes, rank tracking, and clear reporting.",
      type: "Monthly SEO and content retainer",
      schema: "Ongoing SEO for Malaysian businesses ready to grow consistently. Monthly content, technical fixes, rank tracking, and clear reporting.",
      intro: "You're already online and getting some traction. Now you want to compound it. SEO isn't a one-time setup — it's a direction you commit to. This retainer means someone is actively working on your growth every month, not just once and forgetting you exist.",
      outcomes: [
        "Monthly SEO work — new content, technical fixes, and improvements that compound over time",
        "Rank tracking so you see actual movement, not just effort and invoices",
        "A plain-language performance report every month — what changed, what's next, no fluff",
        "Content that keeps working after it's published — not one-off posts that disappear",
        "Direct access to the person doing the work, not a project manager relaying messages"
      ],
      fit: "You have a working website and you understand that growth online is a process, not a project. You're ready to invest consistently instead of hoping a one-time fix will carry you forever. You want to see your rankings move, your traffic grow, and know exactly why.",
      invite: "We'll audit your current situation and map out what consistent growth actually looks like for your business.",
      cta: "Book a Free Call",
      price: "Monthly · RM 1,000 – 2,000 / month"
    },
    ms: {
      title: "Growth Retainer — SEO bulanan untuk bisnes anda (RM1,000–2,000)",
      description: "Kerja SEO bulanan, update content, pembaikan teknikal, semakan ranking dan report yang jelas. Dari RM1,000 sebulan.",
      type: "Servis SEO dan content bulanan",
      intro: "Website dah ada dan orang dah mula jumpa anda melalui Google. Kami terus jaga bahagian tu setiap bulan, dari tambah content sampai baiki isu yang buat orang susah jumpa website anda.",
      outcomes: [
        "Content baru, update pada halaman sedia ada dan pembaikan teknikal setiap bulan.",
        "Kami track ranking supaya anda boleh tengok apa yang berubah.",
        "Report bulanan yang terangkan hasil dan apa yang nak buat lepas ni.",
        "Content yang customer boleh terus jumpa melalui carian walaupun dah lama dipublish.",
        "Anda boleh sembang terus dengan orang yang buat kerja tu."
      ],
      fit: "Website anda dah berjalan dan anda nak bina trafik carian secara konsisten. Anda nak tahu halaman mana yang membawa customer dan apa yang patut diberi perhatian setiap bulan.",
      invite: "Cerita sikit pasal website anda. Kita tengok apa yang dah berjalan dan apa yang berbaloi diusahakan setiap bulan.",
      cta: "Book call percuma",
      price: "RM1,000–2,000 sebulan"
    }
  }
};
