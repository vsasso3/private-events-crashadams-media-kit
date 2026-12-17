// @ts-nocheck
"use client"

import { useEffect, useMemo, useState } from "react"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, Tooltip } from "recharts"
import { FaYoutube, FaTiktok, FaInstagram, FaSnapchatGhost, FaFacebook } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import BookingForm from "./components/BookingForm"

// =====================
// Dashboard Shell
// =====================
const MEDIA_KIT_PREVIEW_STYLE = `
.mk-shell {--paper:#f5f3ed;--ink:#191916;--hero:#1b1b17;--hero-text:#fff9e9;--sub:#d6d2c6;--accent:#f5d561;--action-text:#191916;--line:#dedbd1;background:var(--paper);color:var(--ink);min-height:100vh;}
.mk-shell[data-look="editorial"] {--paper:#f7f0e5;--ink:#34221d;--hero:#fff6e8;--hero-text:#37231e;--sub:#62473e;--accent:#a92c24;--action-text:#fff8ef;--line:#e2d2c4;}
.mk-shell[data-look="marquee"] {--paper:#eaf0f8;--ink:#14233b;--hero:#101c39;--hero-text:#f5f8ff;--sub:#d5e3ff;--accent:#b9e8ff;--action-text:#101b35;--line:#d3ddeb;}
.mk-chrome {border-bottom:1px solid var(--line);background:var(--paper);}
.mk-top {max-width:1312px;margin:auto;padding:15px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;}
.mk-wordmark {font-size:13px;font-weight:900;letter-spacing:.12em;white-space:nowrap;}.mk-wordmark span {font-weight:550;opacity:.63;}
.mk-looks {display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:3px;border:1px solid var(--line);border-radius:99px;}.mk-looks button {font-size:12px;font-weight:750;padding:7px 12px;border-radius:99px;cursor:pointer;}.mk-looks button[aria-pressed="true"] {background:var(--ink);color:var(--paper);}.mk-loading {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);}
.mk-main {padding:24px clamp(14px,3vw,40px) 72px;color:var(--ink);}.mk-stack {max-width:1264px;margin:auto;display:grid;gap:22px;}.mk-stack > .shadow-md {background:#fffdf8!important;border-color:var(--line)!important;box-shadow:none!important;border-radius:18px;}.mk-stack > .shadow-md > div {padding:clamp(18px,3vw,36px);}.mk-stack h2 {letter-spacing:-.025em;}.mk-stack p {max-width:76ch;}
.mk-hero {position:relative;isolation:isolate;display:grid;grid-template-columns:1.2fr 1fr;background:var(--hero);color:var(--hero-text);min-height:460px;border:1px solid var(--line);border-radius:22px;overflow:hidden;}.mk-intro {position:relative;z-index:1;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:clamp(26px,5.6vw,76px);min-width:0;}.mk-kicker {font-size:11px;text-transform:uppercase;letter-spacing:.23em;font-weight:850;margin:0 0 20px;}.mk-kicker:before {content:"";display:inline-block;background:var(--accent);width:20px;height:2px;vertical-align:middle;margin-right:9px;}.mk-title {font-family:Impact,Haettenschweiler,"Arial Narrow Bold",system-ui,sans-serif;font-size:clamp(48px,8.2vw,112px);font-weight:900;letter-spacing:-.04em;line-height:.91;margin:0;}.mk-title span {display:block;}.mk-intro p {max-width:36ch;font-size:clamp(15px,1.5vw,19px);line-height:1.5;margin:22px 0 25px;color:var(--sub);}.mk-actions {display:flex;flex-wrap:wrap;gap:9px;}.mk-actions button {font-size:14px;font-weight:800;min-height:44px;padding:10px 16px;border-radius:6px;cursor:pointer;}.mk-primary {background:var(--accent);color:var(--action-text);}.mk-secondary {border:1px solid currentColor;color:var(--hero-text);}.mk-actions button:focus-visible,.mk-looks button:focus-visible,.mk-rail a:focus-visible {outline:2px solid #3298f5;outline-offset:3px;}.mk-photo {min-width:0;position:relative;min-height:280px;background:#c29352;}.mk-photo img {width:100%;height:100%;object-fit:cover;object-position:center 45%;position:absolute;inset:0;}.mk-photo:after {content:"";position:absolute;inset:0;box-shadow:inset 0 -36px 55px rgba(0,0,0,.12);pointer-events:none;}
[data-look="editorial"] .mk-hero {grid-template-columns:1fr 1.2fr;border-radius:3px;}.mk-shell[data-look="editorial"] .mk-photo {order:-1;margin:20px 0 20px 20px;border-radius:1px;overflow:hidden;}.mk-shell[data-look="editorial"] .mk-title {font-family:Georgia,serif;font-weight:700;letter-spacing:-.07em;color:var(--accent);font-size:clamp(46px,7vw,96px);}.mk-shell[data-look="editorial"] .mk-primary {border-radius:0;}.mk-shell[data-look="editorial"] .mk-stack > .shadow-md {border-radius:3px;}
.mk-shell[data-look="marquee"] .mk-hero {grid-template-columns:1fr;min-height:500px;border-radius:24px;}.mk-shell[data-look="marquee"] .mk-photo {position:absolute;inset:0;}.mk-shell[data-look="marquee"] .mk-photo:after {background:linear-gradient(90deg,rgba(6,18,46,.94) 0%,rgba(8,23,56,.73) 46%,rgba(9,26,56,.18) 100%);}.mk-shell[data-look="marquee"] .mk-photo img {object-position:center 38%;}.mk-shell[data-look="marquee"] .mk-title {font-family:system-ui,sans-serif;font-weight:950;letter-spacing:-.095em;}.mk-shell[data-look="marquee"] .mk-primary {border-radius:99px;}
.mk-rail {background:#fffdf8;border:1px solid var(--line);border-radius:14px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px 28px;align-items:center;padding:16px clamp(16px,3vw,30px);}.mk-stats {display:flex;gap:22px;}.mk-stat span {display:block;font-variant-numeric:tabular-nums;font-size:clamp(23px,3vw,34px);letter-spacing:-.05em;font-weight:900;line-height:1;}.mk-stat small {font-size:10px;font-weight:750;text-transform:uppercase;letter-spacing:.1em;}.mk-social {display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;}.mk-social a {display:inline-flex;gap:5px;align-items:center;font-size:12px;font-weight:750;min-height:32px;}.mk-social svg {width:16px;height:16px;}.mk-email {font-size:13px;font-weight:750;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere;}.mk-booking {scroll-margin-top:22px;}
@media (max-width:700px) {.mk-top {flex-direction:column;align-items:flex-start;padding:12px 15px;gap:8px;}.mk-hero,.mk-shell[data-look="editorial"] .mk-hero {grid-template-columns:1fr;min-height:0;}.mk-intro {padding:26px 21px 30px;}.mk-title {font-size:clamp(45px,12.5vw,68px);}.mk-intro p {margin:14px 0 17px;}.mk-kicker {margin-bottom:14px;}.mk-photo {min-height:222px;}.mk-shell[data-look="editorial"] .mk-photo {margin:12px 12px 0;min-height:170px;}.mk-shell[data-look="marquee"] .mk-hero {min-height:425px;align-items:end;}.mk-shell[data-look="marquee"] .mk-photo:after {background:linear-gradient(0deg,rgba(6,18,46,.97),rgba(6,18,46,.35) 84%);}.mk-rail {gap:12px;}}
`

function DashboardShell({ children, isLoading = false }) {
  const [look, setLook] = useState("backstage")
  return (
    <div className="mk-shell" data-look={look}>
      <style>{MEDIA_KIT_PREVIEW_STYLE}</style>
      <header className="mk-chrome">
        <div className="mk-top">
          <div className="mk-wordmark">CRASH ADAMS <span> / PRIVATE EVENTS</span></div>
          <div className="mk-looks" role="group" aria-label="Compare design directions">
            {[["backstage", "Backstage"], ["editorial", "Editorial"], ["marquee", "Marquee"]].map(([id, label]) => (
              <button key={id} type="button" aria-pressed={look === id} onClick={() => setLook(id)}>{label}</button>
            ))}
          </div>
          <span className="mk-loading" role="status">{isLoading ? "Updating audience figures" : "Audience figures ready"}</span>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}

// =====================
// Tiny UI primitives
// =====================
const Card = ({ className = "", style, children }) => (
  <div className={`rounded-2xl border ${className}`} style={style}>
    {children}
  </div>
)
const CardContent = ({ className = "", children }) => <div className={`p-6 ${className}`}>{children}</div>

// =====================
// Utils
// =====================
const fmtShort = (n) => {
  if (n === null || n === undefined || n === "") return "—"
  const num = Number(n)
  if (Number.isNaN(num)) return String(n)
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + "B"
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M"
  if (num >= 1_000) return (num / 1_000).toFixed(1) + "k"
  return num.toLocaleString()
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const safeNum = (v, fallback = 0) => {
  const n = typeof v === "string" && v.trim() === "" ? Number.NaN : Number(v)
  return Number.isFinite(n) ? n : fallback
}
const makeBg = (solid, grad) =>
  grad && grad.enabled && grad.from && grad.to
    ? `linear-gradient(${grad.angle || 0}deg, ${grad.from}, ${grad.to})`
    : solid

// =====================
// Theme / Constants
// =====================
const PLATFORM_ORDER = ["youtube", "tiktok", "tik_tok_backup", "facebook", "instagram", "snapchat"]

const PLATFORM_LABEL = {
  youtube: "YouTube",
  tiktok: "TikTok",
  tik_tok_backup: "Tik Tok Backup Pages",
  facebook: "Facebook",
  instagram: "Instagram",
  snapchat: "Snapchat",
}

const PLATFORM_ICON = {
  youtube: <FaYoutube className="text-red-600 text-[24px]" />,
  tiktok: <FaTiktok className="text-black text-[24px]" />,
  tik_tok_backup: <img src="/favicon.png" alt="Tik Tok Backup Page" className="w-8 h-8" />,
  facebook: <FaFacebook className="text-blue-600 text-[24px]" />,
  instagram: <FaInstagram className="text-pink-500 text-[24px]" />,
  snapchat: <FaSnapchatGhost className="text-yellow-400 text-[24px]" />,
}

const PLATFORM_LINKS = {
  youtube: "https://www.youtube.com/channel/UCAxCk_CU0lnz6vJyslY9-Tw",
  tiktok: "https://www.tiktok.com/@crashadams?lang=en",
  tik_tok_backup: "https://www.tiktok.com/@crashadamsbackup?lang=en",
  instagram: "https://www.instagram.com/crashadams/",
  facebook: "https://www.facebook.com/crashadamsmusic/",
  snapchat: "https://www.snapchat.com/@crashadamsmusic?locale=en-US",
}

const STORAGE_KEY = "creator_analytics_v1"
const SHEETDB_BASE = "https://sheetdb.io/api/v1/mmgeqfh42js03"

async function loadAllAnalytics() {
  const [statsRes, genderRes, agesRes, countriesRes] = await Promise.all([
    fetch(`${SHEETDB_BASE}?sheet=stats`).then(r => r.json()),
    fetch(`${SHEETDB_BASE}?sheet=gender`).then(r => r.json()),
    fetch(`${SHEETDB_BASE}?sheet=ages`).then(r => r.json()),
    fetch(`${SHEETDB_BASE}?sheet=countries`).then(r => r.json()),
  ])
  const result = {}
  statsRes.forEach(row => {
    result[row.platform] = {
      username: "@crashadams", avatar: "",
      stats: {
        followers: Number(row.followers) || 0,
        engagementRate: row.engagementRate === "" ? null : Number(row.engagementRate),
        totalImpressions: Number(row.totalImpressions) || 0,
        shares: row.shares === "" ? null : Number(row.shares),
        views: Number(row.views) || 0,
        likes: row.likes === "" ? null : Number(row.likes),
        comments: row.comments === "" ? null : Number(row.comments),
        averageStoryViews: row.averageStoryViews === "" ? null : Number(row.averageStoryViews),
      },
      gender: { male: 0, female: 0 }, ages: [], countries: [],
    }
  })
  genderRes.forEach(row => { if (result[row.platform]) result[row.platform].gender = { male: Number(row.male) || 0, female: Number(row.female) || 0 } })
  agesRes.forEach(row => { if (result[row.platform]) result[row.platform].ages.push({ range: row.range, value: Number(row.value) || 0 }) })
  countriesRes.forEach(row => { if (result[row.platform]) result[row.platform].countries.push({ name: row.name, value: Number(row.value) || 0 }) })
  return result
}
// =====================
// Default Config
// =====================
const DEFAULT_CONFIG = {
  customColors: {
    primary: "",
    secondary: "",
    pageBg: "#ffffff",
    pageBgGradient: { enabled: false, from: "#ffffff", to: "#f9fafb", angle: 0 },
    cardBg: "#f9fafb",
    cardBgGradient: { enabled: false, from: "#f9fafb", to: "#f3f4f6", angle: 0 },
    border: "#e5e7eb",
    text: "#0b0b0b",
    muted: "#6b7280",
    highlightIconBg: "#f0fdf4",
  },
  profile: { displayName: "CRASH ADAMS", photo: "./ProfilePicture.jpeg" },
  avatarSize: 112,
  platform: "youtube",
  labels: {
    heading: "Analytics Overview (Last 60 Days)",
    followers: "Followers",
    engagement: "Engagement",
    totalImpressions: "Total Impressions",
    shares: "Shares",
    views: "Views",
    likes: "Likes",
    comments: "Comments",
    averageStoryViews: "Average Story Views",
    gender: "Gender",
    ageGender: "Age and Gender",
    topCountries: "Top Countries",
  },
  tagVideos: {
    featured: [
      {
        title: "Lays",
        url: "https://www.instagram.com/reel/Cu2gKKProiB/?igsh=NTc4MTIwNjQ2YQ==",
        description: "",
        thumbnail: "./thumbnails/Lays.png",
      },
      {
        title: "Old Spice",
        url: "https://www.instagram.com/reel/CqtUyPWgJ0C/?igsh=NTc4MTIwNjQ2YQ==",
        description: "",
        thumbnail: "./thumbnails/OldSpice.jpg",
      },
      {
        title: "KFC",
        url: "https://drive.google.com/file/d/1-ncm5Rs9t86-6QWw06l3ERkRMl3NAsIo/view?usp=sharing",
        description: "",
      },
      {
        title: "Qatar Airlines",
        url: "https://www.instagram.com/reel/C-iJ8fmoeVn/?hl=en",
        description: "",
        thumbnail: "./thumbnails/Qatar.png",
      },
      {
        title: "Nissan",
        url: "https://www.instagram.com/reel/C48O17bLphn/?igsh=NTc4MTIwNjQ2YQ==",
        description: "",
        thumbnail: "./thumbnails/Nissan.png",
      },
      {
        title: "Dubai Tourism Board",
        url: "https://www.tiktok.com/@crashadamsbackup/video/7396452328678886702",
        description: "",
        thumbnail: "./thumbnails/DubaiToursim.png",
      },
      {
        title: "US Open",
        url: "https://www.instagram.com/reel/CwtYLy8vyi1/?igsh=NTc4MTIwNjQ2YQ==",
        description: "",
        thumbnail: "./thumbnails/US-Open.png",
      },
      {
        title: "RW & Co",
        url: "https://www.tiktok.com/@crashadams/video/7535688521193934136?lang=en",
        description: "",
        thumbnail: "./thumbnails/RW.png",
      },
      {
        title: "Chicago Cubs",
        url: "https://www.instagram.com/p/DK7s4UmyR20/?img_index=2&igsh=NTc4MTIwNjQ2YQ==",
        description: "",
        thumbnail: "./thumbnails/Chicago.png",
      },
    ],
    canYouRapLive: [
      {
        title: "Bethlehem, PA",
        url: "https://www.instagram.com/reel/DA9_0N1vF2c/",
        description: "At Musikfest, while opening for Big Time Rush, we invited RMS out of the crowd to freestyle on the Steel Stage.",
        thumbnail: "./thumbnails/can-you-rap-rms.webp",
      },
      {
        title: "Mississauga, ON",
        url: "https://www.instagram.com/reel/C9YN5cLSNe2/",
        description: "Canada Day at Celebration Square",
        thumbnail: "./thumbnails/can-you-rap-mico.webp",
      },
      {
        title: "New York, NY",
        url: "https://www.instagram.com/reel/C_PA-VtP2TA/",
        description: "Summer Concerts at the Wells Fargo Stage",
        thumbnail: "./thumbnails/can-you-rap-lil-dee.webp",
      },
      {
        title: "Dallas, TX",
        url: "https://www.instagram.com/reel/DNqi19DRwHT/",
        description: "Live show",
        thumbnail: "./thumbnails/can-you-rap-honeyb33z.webp",
      },
    ],
    moreFeatured: [

      { title: "NBC: America’s Got Talent", url: "https://www.youtube.com/watch?v=dngyZZkyOyU", description: "" },
      {
        title: "New Years Eve 2024 @ Singapore",
        url: "https://www.youtube.com/watch?v=UstphUMqDoU",
        description: "Headlined Singapore's official NYE celebration, broadcast to an estimated 5M TV viewers.",
      },
      {
        title: "New Year's Eve 2025 @ Hong Kong",
        url: "https://www.youtube.com/watch?v=NpDXBwPkr2w",
        description: "Headlined Hong Kong's official NYE celebration, reaching an estimated 39M TV viewers.",
      },
      {
        title: "YouTube Music Nights @ Harbour City, Hong Kong",
        url: "https://www.youtube.com/watch?v=lWk_yYHbFBM&t=1495s",
        description: "Contest with a special 30-min set overlooking the marina.",
      },

      {
        title: "Dubai Tourism Music Videos",
        url: "https://www.youtube.com/watch?v=PS2mxYk-Tfo",
        description: "Partnered with Dubai Tourism to create and film two music videos in Dubai.",
      },
      {
        title: "Google Store Pop-Up @ New York",
        url: "https://www.instagram.com/p/CqmGci-v_t8/?img_index=6&igsh=NTc4MTIwNjQ2YQ==",
        description: "Surprise pop-up at the Google Store Chelsea; reached venue capacity.",
        thumbnail: "./thumbnails/Google-Store.png",
      },
      {
        title: "AIA Carnival Secret Performance @ Hong Kong",
        url: "https://www.instagram.com/reel/DE1bR5Dg51c/?igsh=NTc4MTIwNjQ2YQ==",
        description: "Fan scavenger hunt ending in a surprise live performance.",
        thumbnail: "./thumbnails/AIA.png",
      },

      {
        title: "Qatar Airport Flash Mob",
        url: "https://www.tiktok.com/@emiliopiano/video/7401954904463412513",
        description: "Surprise performance with Qatar Airways and Emilio Piano at DOH.",
        thumbnail: "./thumbnails/Qatar2.png",
      },
      {
        title: "Canada Day Celebration @ Toronto",
        url: "https://www.instagram.com/reel/C9deomGPHmH/?igsh=NTc4MTIwNjQ2YQ==",
        description: "Headlined for 20k+ attendees.",
        thumbnail: "./thumbnails/Canda-day.png",
      },
      {
        title: "Lido Connect 'Secret Busking' @ Thailand",
        url: "https://www.youtube.com/watch?v=GOF3gb8Cl4Y",
        description: "Secret location busking-style pop-up in Bangkok.",
      },
      {
        title: "TikTok Canada & Toronto Maple Leafs Parking Lot Party",
        url: "",
        description: "Headlined pre-game parking lot party for Leafs playoff home opener.",
        allowPhoto: true,
      },
      {
        title: "San Jose Sharks Intermission Performance",
        url: "https://www.youtube.com/shorts/jRsVk7hMVGQ",
        description: "Intermission performance at Sharks home opener.",
      },
      {
        title: "Rixos Hotels - Hotel Party Music Video",
        url: "https://www.youtube.com/watch?v=ku1zZfNbTNk",
        description: "Partnered with Dubai Tourism to create and film two music videos in Dubai.",
      },


    ],
  },
  bioText: `Crash Adams is a Toronto-based pop duo made up of childhood friends Rafaele "Crash"Massarelli and Vince "Adams" Sasso. They've built a dedicated fanbase and launched asuccessful music career by leveraging their ability to go insanely viral through fun and authenticcontent.Their music is an infectious blend of pop and pop-rock, defined by catchy hooks andfeel-good, cinematic storytelling. In 2025/26, they’ll expand their viral short-form series while taking fans on the road—sharingconcert footage, press moments, tour life, and the process of creating music and videos.Rafaele and Vince bring fans closer by showing both the highs of performing and thebehind-the-scenes of their journey`,
  highlights: [
    { emoji: "👥", bold: "29.7M Followers", text: " and 10B Total Views across platforms" },
    { emoji: "📺", bold: "Featured", text: " on America’s Got Talent (NBC)" },
    { emoji: "🎸", bold: "16 Shows Across Europe and the UK", text: " supporting Walk Off The Earth on tour" },
    { emoji: "🎆", bold: "Official NYE Headliner", text: " Singapore 2024 and Hong Kong 2025" },
    { emoji: "🏆", bold: "Juno Nominee", text: " for 2024 and 2025" },
    { emoji: "🎵", bold: "450M Streams", text: " across video and audio platforms" },
    { emoji: "🤝", bold: "Trusted By", text: " Google, YouTube, Qatar Airways, Nissan, and W Hotels" },
  ],

  brandCollabs: {
    title: "Notable brand collabs",
    logos: [
      { name: "Meta", img: "./brands/meta.svg" },
      { name: "YouTube", img: "./brands/youtube.svg" },
      { name: "Google", img: "./brands/google.svg" },
      {
        name: "Old Spice",
        img: "./Old_Spice_logo_OldSpice.png",
      },
      {
        name: "Qatar Airways",
        img: "./qatar-airways-logo.png",
      },
      {
        name: "Xbox",
        img: "./xbox-9-logo-png-transparent.png",
      },
      { name: "Snapchat", img: "./brands/snapchat.svg" },
      {
        name: "TikTok",
        img: "./tiktok.png",
      },
      {
        name: "KFC",
        img: "./KFC_logo.svg.png",
      },
      {
        name: "Dubai Travel Board",
        img: "./brands/dubai-travel-board.png",
      },
      {
        name: "Hong Kong Tourism Board",
        img: "./brands/hong-kong-tourism-board.png",
      },
      {
        name: "HSBC",
        img: "./HSBC_Logo_2018.png",
      },
      {
        name: "TD Bank",
        img: "./td-canada.png",
      },
      { name: "Nissan", img: "./brands/nissan.svg" },
      {
        name: "W Hotels",
        img: "./W-hotels.png",
      },
      { name: "The Standard Hotels", img: "./The_Standard_logo.webp" },
      {
        name: "Doc Martens",
        img: "./Dr.-Martens-logo.png",
      },
      {
        name: "Miller Genuine Draft",
        img: "./brands/miller-genuine-draft.png",
      },
      { name: "Lay’s", img: "./HareyRosen.png" },
      {
        name: "Fortnite",
        img: "./Fortnite.webp",
      },
      { name: "San Jose Sharks", img: "./brands/san-jose-sharks.svg" },
      { name: "NHL", img: "./brands/nhl.svg" },
      {
        name: "Chicago Cubs",
        img: "./Chicago_Cubs_logo.svg.png",
      },
      { name: "Rixos Hotels", img: "./brands/rixos-hotels.jpg" },
      {
        name: "Fender",
        img: "./fender-red-large.jpg",
      },
    ],
  },
  press: {
    title: "NOTABLE PRESS:",
    articles: [
      {
        title: " NBC: America’s Got Talent",
        url: "https://www.nbc.com/nbc-insider/all-about-crash-adams-agt",
        img: "./NBC.jpg",
      },
      {
        title: "Rolling Stone",
        url: "https://www.rollingstone.com/music/music-features/shakira-olivia-rodrigo-future-metro-boomin-songs-you-need-to-know-1234992889/",
        img: "./ROLLING-STONE.jpeg",
      },
      { title: "Sirius XM Hits 1", url: "https://www.youtube.com/watch?v=U7aM5iBp5co", img: "./SIRIUS-XM.jpg" },
      {
        title: "Billboard",
        url: "https://ca.billboard.com/music/pop/new-and-upcoming-canadian-releases-crash-adams-sum-41-good-kid-more",
        img: "./BILLBOARD.webp",
      },
      { title: "The Zach Sang Show", url: "https://www.youtube.com/watch?v=fenyzc8axtc", img: "./ZACH-SANG.jpg" },
      {
        title: "TMRW MAG",
        url: "https://www.tmrwmagazine.com/en/news/crash-adams-looks-out-for-the-little-guy",
        img: "./TMRW-MAG.jpg",
      },
    ],
  },
}

// =====================
// Per-platform stats
// =====================
const youtubeStats = () => ({
  followers: 12000000,
  engagementRate: 3,
  totalImpressions: 205000000,
  shares: 1200000,
  views: 250000000,
  likes: 2500000,
  comments: 44000,
})
const youtubeGender = () => ({ male: 61.1, female: 38.6 })
const youtubeAges = () => [
  { range: "18–24", value: 8.0 },
  { range: "25–34", value: 21.8 },
  { range: "35–44", value: 23.4 },
  { range: "45–54", value: 19.3 },
  { range: "55–64", value: 15.3 },
]
const youtubeCountries = () => [
  { name: "United States", value: 21.6 },
  { name: "India", value: 8.8 },
  { name: "United Kingdom", value: 4.6 },
  { name: "Germany", value: 4.6 },
  { name: "Canada", value: 2.3 },
]

const tiktokStats = () => ({
  followers: 7500000,
  engagementRate: 9,
  totalImpressions: 178000000,
  shares: 522000,
  views: 504000000,
  likes: 15000000,
  comments: 395000,
})
const tiktokGender = () => ({ male: 62, female: 37 })
const tiktokAges = () => [
  { range: "18–24", value: 15.2 },
  { range: "25–34", value: 30.1 },
  { range: "35–44", value: 24.5 },
  { range: "45–54", value: 17.5 },
  { range: "55–64", value: 12.7 },
]
const tiktokCountries = () => [
  { name: "United States", value: 12.9 },
  { name: "Other", value: 8.6 },
  { name: "United Kingdom", value: 2.7 },
  { name: "Canada", value: 2.2 },
  { name: "Brazil", value: 2.0 },
]

// Tik Tok Backup Page
const crashAdamNetworkStats = () => ({
  followers: 2500000,
  engagementRate: 9.84,
  totalImpressions: 133000000,
  shares: 302000,
  views: 155000000,
  likes: 14000000,
  comments: 295000,
})
const crashAdamNetworkGender = () => ({ male: 61.65, female: 37.37 })
const crashAdamNetworkAges = () => [
  { range: "18–24", value: 24.98 },
  { range: "25–34", value: 35.72 },
  { range: "35–44", value: 22.42 },
  { range: "45–54", value: 10.97 },
  { range: "55+", value: 5.88 },
]
const crashAdamNetworkCountries = () => [
  { name: "Other", value: 60.54 },
  { name: "United States", value: 9.16 },
  { name: "Philippines", value: 6.35 },
  { name: "South Africa", value: 4.51 },
  { name: "Nigeria", value: 2.59 },
]

const instagramStats = () => ({
  followers: 3400000,
  engagementRate: 13,
  totalImpressions: 62000000,
  shares: 401000,
  views: 203000000,
  likes: 7500000,
  comments: 125000,
  averageStoryViews: 80000,
})
const instagramGender = () => ({ male: 67.3, female: 32.7 })
const instagramAges = () => [
  { range: "18–24", value: 20.6 },
  { range: "25–34", value: 40.4 },
  { range: "35–44", value: 21.2 },
  { range: "45–54", value: 7.5 },
  { range: "55–64", value: 2.9 },
]
const instagramCountries = () => [
  { name: "United States", value: 15.8 },
  { name: "Indonesia", value: 9.8 },
  { name: "India", value: 4.8 },
  { name: "Brazil", value: 3.2 },
  { name: "Malaysia", value: 2.0 },
]

const facebookStats = () => ({
  followers: 3200000,
  engagementRate: 7.2,
  totalImpressions: 68000000,
  shares: 60000,
  views: 133000000,
  likes: 4800000,
  comments: 49000,
})
const facebookGender = () => ({ male: 64, female: 36 })
const facebookAges = () => [
  { range: "18–24", value: 22.1 },
  { range: "25–34", value: 39.3 },
  { range: "35–44", value: 22.3 },
]
const facebookCountries = () => [
  { name: "United States", value: 27.0 },
  { name: "Philippines", value: 15.2 },
  { name: "Nigeria", value: 6.0 },
  { name: "South Africa", value: 5.4 },
]

const snapchatStats = () => ({
  followers: 1100000,
  engagementRate: null,
  totalImpressions: 13000000,
  shares: null,
  views: 70000000,
  likes: null,
  comments: null,
})
const snapchatGender = () => ({ male: 48.9, female: 51.1 })
const snapchatAges = () => [
  { range: "18–24", value: 12 },
  { range: "25–34", value: 9 },
  { range: "35–44", value: 21.2 },
  { range: "45–54", value: 7.5 },
  { range: "55–64", value: 2.9 },
]
const snapchatCountries = () => [
  { name: "Makkah", value: 3 },
  { name: "Riyadh", value: 3 },
  { name: "Tashkent City", value: 3 },
  { name: "Punjab", value: 2 },
  { name: "Arbil", value: 2 },
]

// =====================
// Shape guards & normalization
// =====================
const ensurePlatformShape = (p) => ({
  username: p?.username ?? "@crashadams",
  avatar: p?.avatar ?? "",
  stats: {
    followers: safeNum(p?.stats?.followers, 0),
    engagementRate: p?.stats?.engagementRate == null ? null : safeNum(p?.stats?.engagementRate, 0),
    totalImpressions: safeNum(p?.stats?.totalImpressions, 0),
    shares: p?.stats?.shares == null ? null : safeNum(p?.stats?.shares, 0),
    views: safeNum(p?.stats?.views, 0),
    likes: p?.stats?.likes == null ? null : safeNum(p?.stats?.likes, 0),
    comments: p?.stats?.comments == null ? null : safeNum(p?.stats?.comments, 0),
    averageStoryViews: p?.stats?.averageStoryViews == null ? null : safeNum(p?.stats?.averageStoryViews, 0),
  },
  gender: { male: clamp(safeNum(p?.gender?.male, 0), 0, 100), female: clamp(safeNum(p?.gender?.female, 0), 0, 100) },
  ages:
    Array.isArray(p?.ages) && p.ages.length
      ? p.ages.map((r) => ({ range: String(r?.range ?? ""), value: clamp(safeNum(r?.value, 0), 0, 100) }))
      : youtubeAges(),
  countries:
    Array.isArray(p?.countries) && p.countries.length
      ? p.countries.map((c) => ({ name: String(c?.name ?? "Country"), value: clamp(safeNum(c?.value, 0), 0, 100) }))
      : youtubeCountries(),
})

const ensurePlatformData = (pd) => {
  const base = pd || {}
  const next = {}
  PLATFORM_ORDER.forEach((k) => {
    next[k] = ensurePlatformShape(base[k])
  })
  return next
}

// =====================
// Video Helpers
// =====================
function toEmbed(url) {
  if (!url) return ""
  // YouTube shorts
  const ytShort = url.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/)
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}?modestbranding=1&rel=0&showinfo=0`
  // YouTube regular
  const yt = url.match(/(?:youtu\.be\/|v=)([A-Za-z0-9_-]{6,})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?modestbranding=1&rel=0&showinfo=0`
  // TikTok
  const tiktok = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/)
  if (tiktok) return `https://www.tiktok.com/embed/v2/${tiktok[1]}?lang=en-US`
  // Instagram Reel
  const igReel = url.match(/instagram\.com\/reel\/([A-Za-z0-9_-]+)/)
  if (igReel)
    return `https://www.instagram.com/p/${igReel[1]}/embed/captioned/?cr=1&v=14&wp=1080&rd=https%3A%2F%2Fwww.instagram.com&rp=%2Fp%2F${igReel[1]}%2F#%7B%22ci%22%3A0%2C%22os%22%3A0%7D`
  // Instagram Post
  const igPost = url.match(/instagram\.com\/p\/([A-Za-z0-9_-]+)/)
  if (igPost)
    return `https://www.instagram.com/p/${igPost[1]}/embed/captioned/?cr=1&v=14&wp=1080&rd=https%3A%2F%2Fwww.instagram.com&rp=%2Fp%2F${igPost[1]}%2F#%7B%22ci%22%3A0%2C%22os%22%3A0%7D`

  return url
}
const getVideoDesc = (item) => item?.desc ?? item?.description ?? ""

// Updated VideoGallery function with thumbnail support for TikTok/Instagram
function VideoGallery({ links = [], colors, itemTitleBold = false, itemTitleColor }) {
  const c = {
    muted: DEFAULT_CONFIG.customColors.muted,
    border: DEFAULT_CONFIG.customColors.border,
    _cardBg: DEFAULT_CONFIG.customColors.cardBg,
    ...colors,
  }

  const isTikTokOrInstagram = (url) => {
    return url && (url.includes("tiktok.com") || url.includes("instagram.com"))
  }
  const isYouTube = (url) => {
    return url && (url.includes("youtube.com") || url.includes("youtu.be"))
  }
  const getThumbnailPath = (item) => {
    return item.thumbnail || "./thumbnails/default.jpg"
  }

  const videoOnlyLinks = links.filter((item) => {
    if (!item.url) return false
    return (
      item.url.includes("youtube.com") ||
      item.url.includes("youtu.be") ||
      item.url.includes("tiktok.com") ||
      item.url.includes("instagram.com")
    )
  })

  const tiktokIgVideos = videoOnlyLinks.filter(
    (item) => item.url && (item.url.includes("tiktok.com") || item.url.includes("instagram.com")),
  )
  const youtubeVideos = videoOnlyLinks.filter(
    (item) => item.url && (item.url.includes("youtube.com") || item.url.includes("youtu.be")),
  )
  const otherVideos = videoOnlyLinks.filter(
    (item) =>
      !item.url ||
      (!item.url.includes("tiktok.com") &&
        !item.url.includes("instagram.com") &&
        !item.url.includes("youtube.com") &&
        !item.url.includes("youtu.be")),
  )

  const renderVideoItem = (item, i, isVertical = false) => {
    const isTikTokIg = isTikTokOrInstagram(item.url)
    const isYT = isYouTube(item.url)
    const thumbnailPath = getThumbnailPath(item)

    return (
      <div key={i} className="flex flex-col gap-1">
        <div
          className={`text-[16px] line-clamp-1 ${itemTitleBold ? "font-semibold" : ""}`}
          style={{ color: itemTitleColor ?? c.muted }}
        >
          {item.title}

        </div>


        <div
          className={`w-full ${isVertical ? "h-80" : "h-40 md:h-60"} rounded-md overflow-hidden border flex items-center justify-center relative group cursor-pointer`}
          style={{ borderColor: c.border, background: c._cardBg }}
          onClick={() => {
            if (item.url) {
              window.open(item.url, "_blank", "noopener,noreferrer")
            }
          }}
        >
          {item.url ? (
            <>
              {isTikTokIg ? (
                <div className="relative w-full h-full">
                  <img
                    src={thumbnailPath || "/placeholder.svg"}
                    alt={item.title || "Video thumbnail"}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "./thumbnails/default.jpg"
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {item.url.includes("tiktok.com") ? "TikTok" : "Instagram"}
                  </div>
                </div>
              ) : isYT ? (
                <div className="relative w-full h-full">
                  <iframe
                    title={`video-${i}`}
                    src={toEmbed(item.url)}
                    className="w-full h-full"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ border: "none" }}
                  />

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10"
                  >
                    <span className="sr-only">Watch on YouTube</span>
                  </a>
                </div>

              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs" style={{ color: c.muted }}>
                  Video not supported
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs" style={{ color: c.muted }}>
              No video
            </div>
          )}
        </div>

        {getVideoDesc(item) && (
          <div className="text-xs leading-snug mt-1" style={{ color: c.muted }}>
            {getVideoDesc(item)}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">


      {/* Other Videos */}
      {otherVideos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {otherVideos.map((item, i) => renderVideoItem(item, `other-${i}`))}
        </div>
      )}



      {/* YouTube Videos - Horizontal Layout with Embeds */}
      {youtubeVideos.length > 0 && (
        <div>
          <div className="text-sm font-medium mb-3" style={{ color: c.muted }}>
            YouTube
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {youtubeVideos.map((item, i) => renderVideoItem(item, `youtube-${i}`))}
          </div>
        </div>
      )}

      {/* TikTok/Instagram Videos - Vertical Layout with Thumbnails */}
      {tiktokIgVideos.length > 0 && (
        <div>
          <div className="text-sm font-medium mb-3" style={{ color: c.muted }}>
            TikTok & Instagram
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3">
            {tiktokIgVideos.map((item, i) => renderVideoItem(item, `tiktok-${i}`, true))}
          </div>
        </div>
      )}

      <div className="text-[11px]" style={{ color: c.muted }}>
        Note: YouTube videos are embedded. TikTok/Instagram show thumbnails - click to open original video.
      </div>
    </div>
  )
}

// =====================
// Stat & Info Sections
// =====================
function StatCard({ label, value, suffix, colors }) {
  return (
    <Card
      className="border shadow-md"
      style={{ background: colors._cardBg, borderColor: colors.border, color: colors.text }}
    >
      <CardContent>
        <div className="text-[10px] uppercase tracking-widest" style={{ color: colors.muted }}>
          {label}
        </div>
        <div className="mt-2 text-3xl font-semibold">
          {fmtShort(value)}
          {suffix || ""}
        </div>
        <div className="mt-1 text-[10px] uppercase tracking-widest" style={{ color: colors.muted }}>
          Last 60 days
        </div>
      </CardContent>
    </Card>
  )
}

function HighlightsGrid({ items = [], colors = {} }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((it, i) => (
        <div key={i} className="flex items-start gap-3">
          <div
            className="h-10 w-10 rounded-full flex items-center justify-center shrink-0 shadow-md"
            style={{ background: DEFAULT_CONFIG.customColors.highlightIconBg }}
          >
            <span className="text-lg">{it.emoji}</span>
          </div>
          <div className="text-sm leading-5" style={{ color: colors.text }}>
            <span className="font-semibold">{it.bold}</span>
            <span> {it.text}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function PerformanceGallerySection({ id, title, description, links, colors }) {
  if (!links.length) return null

  return (
    <Card className="rounded-2xl shadow-md" style={{ background: colors._cardBg, borderColor: colors.border }}>
      <CardContent>
        <h2 id={id} className="text-xl uppercase tracking-widest mb-3 font-bold" style={{ color: colors.text }}>
          {title}
        </h2>
        {description && <p className="text-base leading-6 mb-4" style={{ color: colors.text }}>{description}</p>}
        <VideoGallery links={links} colors={colors} itemTitleBold itemTitleColor={colors.text} />
      </CardContent>
    </Card>
  )
}

function BrandLogo({ logo }) {
  const [failed, setFailed] = useState(false)

  return (
    <li className="mk-brand-tile" data-brand={logo.name}>
      {logo.img && !failed ? (
        <img src={logo.img} alt={logo.name} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <span>{logo.name}</span>
      )}
    </li>
  )
}

function BrandCollabsSection({ cfg = DEFAULT_CONFIG.brandCollabs }) {
  const logos = cfg.logos || []

  return (
    <section className="mk-brand-wall" aria-labelledby="mk-brand-heading">
      <header className="mk-brand-heading">
        <p>Brand partnerships</p>
        <h2 id="mk-brand-heading">{cfg.title}</h2>
      </header>
      {logos.length ? (
        <ul className="mk-brand-grid" role="list">
          {logos.map((logo) => <BrandLogo key={logo.name} logo={logo} />)}
        </ul>
      ) : (
        <p>Logos coming soon.</p>
      )}
    </section>
  )
}

function PressSection({ cfg = DEFAULT_CONFIG.press, colors }) {
  const border = { borderColor: colors.border }
  return (
    <Card className="shadow-md" style={{ background: colors._cardBg, ...border }}>
      <CardContent>
        <h2
          className="text-xl font-bold tracking-wide mb-4 border-b pb-2 uppercase"
          style={{ color: colors.text, borderColor: colors.border }}
        >
          {cfg.title}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(cfg.articles || []).map((a, idx) => (
            <a
              key={idx}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border rounded-lg overflow-hidden hover:shadow-md transition"
              style={{ borderColor: colors.border }}
            >
              {a.img && (
                <div className="aspect-[16/9] w-full bg-white border-b" style={{ borderColor: colors.border }}>
                  <img src={a.img || "/placeholder.svg"} alt={a.title} className="w-full h-full object-center" />
                </div>
              )}
              <div className="p-4">
                <div className="font-semibold mb-2" style={{ color: colors.text }}>
                  {a.title}
                </div>
                <div className="text-sm break-all" style={{ color: colors.muted }}>
                  {/* {a.url} */}
                </div>
              </div>
            </a>
          ))}
          {(!cfg.articles || cfg.articles.length === 0) && (
            <div className="text-sm" style={{ color: colors.muted }}>
              Press highlights coming soon.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// =====================
// Main Component
// =====================
function EditableAnalyticsDashboard({ onLoadingChange }) {
  const [customColors, setCustomColors] = useState(DEFAULT_CONFIG.customColors)
  const [profile, setProfile] = useState(DEFAULT_CONFIG.profile)
  const [avatarSize] = useState(DEFAULT_CONFIG.avatarSize)
  const [platform, setPlatform] = useState(DEFAULT_CONFIG.platform)
  const [platformData, setPlatformData] = useState(() =>
    ensurePlatformData({
      youtube: {
        username: "@crashadams",
        avatar: "",
        stats: youtubeStats(),
        gender: youtubeGender(),
        ages: youtubeAges(),
        countries: youtubeCountries(),
      },
      tiktok: {
        username: "@crashadams",
        avatar: "",
        stats: tiktokStats(),
        gender: tiktokGender(),
        ages: tiktokAges(),
        countries: tiktokCountries(),
      },
      tik_tok_backup: {
        username: "@crashadams",
        avatar: "",
        stats: crashAdamNetworkStats(),
        gender: crashAdamNetworkGender(),
        ages: crashAdamNetworkAges(),
        countries: crashAdamNetworkCountries(),
      },
      instagram: {
        username: "@crashadams",
        avatar: "",
        stats: instagramStats(),
        gender: instagramGender(),
        ages: instagramAges(),
        countries: instagramCountries(),
      },
      facebook: {
        username: "@crashadams",
        avatar: "",
        stats: facebookStats(),
        gender: facebookGender(),
        ages: facebookAges(),
        countries: facebookCountries(),
      },
      snapchat: {
        username: "@crashadams",
        avatar: "",
        stats: snapchatStats(),
        gender: snapchatGender(),
        ages: snapchatAges(),
        countries: snapchatCountries(),
      },
    }),
  )
  const [labels] = useState(DEFAULT_CONFIG.labels)
  const [tagVideos, setTagVideos] = useState(() => ({ ...DEFAULT_CONFIG.tagVideos }))
  const [view, setView] = useState("overview")
  const [imgOk, setImgOk] = useState(true)


  useEffect(() => {
    const loadData = async () => {
      try {
        onLoadingChange(true)
        const sheetsData = await loadAllAnalytics()  // ← this  fetches ALL 4 sheets
        if (sheetsData && Object.keys(sheetsData).length > 0) {
          setPlatformData(ensurePlatformData(sheetsData))  // ← this sets ALL data including gender/ages/countries
        }
      } catch (err) {
        console.error("SheetDB load failed, using defaults:", err)
      } finally {
        onLoadingChange(false)
      }
    }

    loadData()
  }, [])

  const palette = useMemo(() => ["#A78BFA", "#7C3AED", "#6D28D9", "#4C1D95", "#C4B5FD"], [])
  const colors = useMemo(
    () => ({
      primary: customColors.primary || palette[1],
      secondary: customColors.secondary || palette[0],
      pageBg: customColors.pageBg || "#ffffff",
      cardBg: customColors.cardBg || "#f9fafb",
      border: customColors.border,
      text: customColors.text,
      muted: customColors.muted,
    }),
    [customColors, palette],
  )
  colors._pageBg = makeBg(colors.pageBg, DEFAULT_CONFIG.customColors.pageBgGradient)
  colors._cardBg = makeBg(colors.cardBg, DEFAULT_CONFIG.customColors.cardBgGradient || { enabled: false })

  const normalizedPlatformData = useMemo(() => ensurePlatformData(platformData), [platformData])
  const active = normalizedPlatformData[platform]
  const totalFollowers = useMemo(
    () => PLATFORM_ORDER.reduce((s, p) => s + safeNum(normalizedPlatformData[p]?.stats?.followers, 0), 0),
    [normalizedPlatformData],
  )

  const tooltipStyle = {
    background: colors._cardBg,
    border: `1px solid ${colors.border}`,
    borderRadius: 12,
    color: colors.text,
  }

  const pieData = [
    { name: "Male", value: clamp(safeNum(active?.gender?.male, 0), 0, 100) },
    { name: "Female", value: clamp(safeNum(active?.gender?.female, 0), 0, 100) },
  ]
  const barData = (active?.ages && active.ages.length ? active.ages : youtubeAges()).map((r) => ({
    range: String(r.range || ""),
    value: clamp(safeNum(r.value, 0), 0, 100),
  }))

  return (
    <div
      className="mk-main"
      style={{
        fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
      }}
    >
      <div className="mk-stack">
        {/* Artist and booking */}
        <section className="mk-hero" aria-labelledby="artist-name">
          <div className="mk-intro">
            <div className="mk-kicker">Live music for private events</div>
            <h1 id="artist-name" className="mk-title"><span>CRASH</span> <span>ADAMS</span></h1>
            <p>Toronto-born pop duo. From full-band shows to stripped-back sets, we bring the songs and get the room singing.</p>
            <div className="mk-actions">
              <button className="mk-primary" type="button" onClick={() => { setView("booking_form"); requestAnimationFrame(() => document.getElementById("booking-panel")?.scrollIntoView({ block: "start" })) }}>Booking Form ↗</button>
              <button className="mk-secondary" type="button" onClick={() => { setView("overview"); requestAnimationFrame(() => document.getElementById("overview")?.scrollIntoView({ block: "start" })) }}>Explore the kit</button>
            </div>
          </div>
          <div className="mk-photo">
            {imgOk && profile.photo && <img src={profile.photo} alt="Crash Adams" onError={() => setImgOk(false)} />}
          </div>
        </section>
        <div className="mk-rail">
          <div className="mk-stats">
            <div className="mk-stat"><span>{fmtShort(totalFollowers)}</span><small>Total followers</small></div>
            <div className="mk-stat"><span>10.0B</span><small>Total views</small></div>
          </div>
          <div className="mk-social" aria-label="Social media">
            {PLATFORM_ORDER.filter((p) => p !== "tik_tok_backup").map((p) => (
              <a key={p} href={PLATFORM_LINKS[p]} target="_blank" rel="noopener noreferrer" aria-label={PLATFORM_LABEL[p] + " " + fmtShort(normalizedPlatformData[p]?.stats?.followers)}>
                <span aria-hidden="true">{PLATFORM_ICON[p]}</span>{fmtShort(normalizedPlatformData[p]?.stats?.followers)}
              </a>
            ))}
          </div>
          <a className="mk-email" href="mailto:crashadamsmusic@crashadamsmusic.com">Email bookings ↗</a>
        </div>

        {/* Platform Switcher (Analytics only) */}
        {view === "analytics" && (
          <div className="relative" id="analytics">
            <div className="flex flex-wrap items-center gap-2 whitespace-nowrap text-xs select-none">
              {PLATFORM_ORDER.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="button"
                  aria-pressed={platform === p}
                  onPointerUp={(e) => {
                    e.preventDefault()
                    if (platform !== p) setPlatform(p)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      if (platform !== p) setPlatform(p)
                    }
                  }}
                  className={`px-2 md:px-4 py-1 md:py-2 cursor-pointer rounded-md border inline-flex items-center gap-1.5 ${platform === p ? "opacity-100" : "opacity-80 hover:opacity-100"
                    }`}
                  style={{
                    borderColor: colors.border,
                    background: platform === p ? colors.secondary : "transparent",
                    color: platform === p ? "#0b0b0b" : colors.text,
                  }}
                >
                  <span
                    className="h-4 w-4 rounded-sm overflow-hidden border inline-flex items-center justify-center pointer-events-none"
                    style={{ borderColor: colors.border, background: colors.border }}
                  >
                    <span className="text-[10px] leading-none pointer-events-none" style={{ color: colors.muted }}>
                      {PLATFORM_LABEL[p][0]}
                    </span>
                  </span>
                  <span className="pointer-events-none">{PLATFORM_LABEL[p]}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Heading (Analytics) */}
        {view === "analytics" && (
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg md:text-xl font-semibold">{labels.heading}</h1>
            </div>
          </div>
        )}


        {/* Content routed by view */}
        {view === "brands" ? (
          <>
            <Card className="rounded-2xl shadow-md" style={{ background: colors._cardBg, borderColor: colors.border }}>
              <CardContent>
                <div className="text-xl uppercase tracking-widest mb-3 font-bold" style={{ color: colors.text }}>
                  LIVE EVENTS
                </div>
                <VideoGallery
                  links={tagVideos.moreFeatured}
                  colors={colors}
                  itemTitleBold
                  itemTitleColor={colors.text}
                />
              </CardContent>
            </Card>
            {/* FEATURED VIDEOS */}
            <Card
              className="rounded-2xl shadow-md mt-0"
              id="brands"
              style={{ background: colors._cardBg, borderColor: colors.border }}
            >
              <CardContent>
                <div className="text-xl uppercase tracking-widest mb-3 font-bold" style={{ color: colors.text }}>
                  Brand Campaigns
                </div>
                <VideoGallery links={tagVideos.featured} colors={colors} itemTitleBold itemTitleColor={colors.text} />
              </CardContent>
            </Card>


          </>
        ) : view === "booking_form" ?

          (
            <>
              <Card className="shadow-md" style={{ background: colors._cardBg, borderColor: colors.border }}>
                <CardContent>
                  <section id="booking-panel" className="mk-booking" aria-label="Booking Form"><BookingForm colors={colors} /></section>
                </CardContent>
              </Card>

            </>
          ) : (
            <>
              {/* WHO WE ARE */}
              <Card
                id="overview"
                className="shadow-md"
                style={{ background: colors._cardBg, borderColor: colors.border }}
              >
                <CardContent>
                  <h2
                    className="text-xl font-bold tracking-wide mb-3 border-b pb-2 uppercase"
                    style={{ color: colors.text, borderColor: colors.border }}
                  >
                    Mission:
                  </h2>
                  <p className="text-base leading-6" style={{ color: colors.text }}>
                    Crash Adams is a Toronto-born, LA based duo made up of childhood friends Rafaele “Crash” Massarelli and Vince “Adams” Sasso. They’re a globally recognized pop duo known for their high-energy live performance, strong audience connection, and viral content series’ that helped them build a massive cross-platform following. With appearances including NBC’s America’s Got Talent , major international live events, and performances tied to global brands, they have proven their ability to deliver high energy live moments. Their goal has always been simple: make people feel something good.
                    <br />

                    <br />
                    Their first breakout song, <strong>“Give Me A Kiss” </strong> recently crossed <strong>100 million</strong> streams on Spotify and continues to grow, becoming a defining record for their sound and identity. Not long after, their single “New Heart” took things even further, landing on Spotify’s Viral charts in over 30 countries, generating over <strong>2 billion</strong>  views on TikTok, more than 500,000 creates, and 30 million Spotify streams.
                    <br />
                    <br />
                    Their live show blends strong vocals, crowd engagement, and a sense of fun that translates across private events, corporate functions, special appearances, and large-scale live events/public activations.


                  </p>
                  <br />
                  {/* Event Formats */}
                  <div className="mt-6 border-l-4 border-customYellow pl-4 rounded-md p-4">
                    <h2 className="text-xl font-extrabold text-customYellow mb-3 uppercase tracking-wider">
                      Event Formats
                    </h2>
                    <ul className="list-disc ml-6 space-y-2 text-base leading-relaxed font-medium">
                      <li>Main Stage Featured Performances</li>
                      <li>
                        International Events
                      </li>
                      <li>Corporate Events
                      </li>
                      <li>Brand Activations
                      </li>
                      <li>
                        Private Parties & Celebrations

                      </li>
                      <li>Gala & Fundraiser Performances</li>
                      <li>Acoustic / Stripped-Back Sets</li>
                      <li>Special Appearances</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* HIGHLIGHTS */}
              <Card className="shadow-md" style={{ background: colors._cardBg, borderColor: colors.border }}>
                <CardContent>
                  <h2
                    className="text-xl font-bold tracking-wide mb-4 border-b pb-2 uppercase"
                    style={{ color: colors.text, borderColor: colors.border }}
                  >
                    HIGHLIGHTS:
                  </h2>
                  <HighlightsGrid items={DEFAULT_CONFIG.highlights} colors={colors} />
                </CardContent>
              </Card>

              <PerformanceGallerySection
                id="live-music-activations"
                title="Live Music Activations"
                links={tagVideos.moreFeatured}
                colors={colors}
              />
              <PerformanceGallerySection
                id="can-you-rap"
                title="Can You Rap? Live"
                description="We hand the mic to someone in the crowd and they freestyle over a Crash Adams song, right in the middle of our set. The online series took off with that same surprise. Live, it gives the crowd a moment that belongs to their show and gives the event a clip worth sharing."
                links={tagVideos.canYouRapLive}
                colors={colors}
              />

              {/* BRAND COLLABS */}
              <BrandCollabsSection />
              {/* PRESS */}
              {/* <PressSection colors={colors} /> */}
            </>
          )


        }
      </div>
    </div>
  )
}

export default function App() {
  const [loadingAnalytics, setLoadingAnalytics] = useState(true)

  return (
    <DashboardShell isLoading={loadingAnalytics}>
      <EditableAnalyticsDashboard onLoadingChange={setLoadingAnalytics} />
    </DashboardShell>
  )
}
