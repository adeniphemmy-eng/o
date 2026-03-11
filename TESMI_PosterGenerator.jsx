import { useState } from "react";

// ─── Brand Tokens ──────────────────────────────────────────────────────────
const B = {
  orange:  "#E85D0A",
  orangeL: "#F47B2A",
  orangeD: "#C04D06",
  navy:    "#1B2A6B",
  navyL:   "#2B3F8A",
  cream:   "#FDF8F2",
  coral:   "#E8826A",
  white:   "#FFFFFF",
};

// ─── All 60 Posts ──────────────────────────────────────────────────────────
const POSTS = [
  // ── PHASE 1: AWARENESS (Days 1–30) ──────────────────────────────────────
  { day:1,  phase:1, type:"Poster",   theme:"Campaign Launch",
    headline:"No Girl Should Bleed in Silence.",
    caption:"1 in 5 girls in Lagos miss school every month because of menstruation.",
    cta:"Join the Movement",
    hashtags:["#BleedWithDignity","#MyPeriodStory","#TesmiNigeria"],
    imgDesc:"Confident Nigerian teenage girl in school uniform, sunlit Lagos classroom" },

  { day:2,  phase:1, type:"Reel",     theme:"Campaign Launch",
    headline:"What Is #BleedWithDignity?",
    caption:"90 days of real talk about periods, dignity, and every girl's right to stay in school.",
    cta:"Watch & Share",
    hashtags:["#BleedWithDignity","#TesmiNigeria","#LagosTeen"],
    imgDesc:"Diverse Nigerian teenage girls walking in Lagos school corridor, golden hour" },

  { day:3,  phase:1, type:"Poster",   theme:"Campaign Launch",
    headline:"What Is Period Poverty?",
    caption:"No pads. No clean toilets. No knowledge. In Lagos private schools, it's more common than you think.",
    cta:"Learn More",
    hashtags:["#PeriodPoverty","#BleedWithDignity","#TesmiNigeria"],
    imgDesc:"School backpack with sanitary pad visible among notebooks, warm natural light" },

  { day:4,  phase:1, type:"Carousel", theme:"Campaign Launch",
    headline:"5 Facts Schools Won't Teach You.",
    caption:"Every parent, teacher, and student in Lagos needs to know these facts about menstruation.",
    cta:"Swipe & Share",
    hashtags:["#BleedWithDignity","#MenstrualFacts","#TesmiNigeria"],
    imgDesc:"School supplies flat lay — notebook, pen, sanitary pad on cream surface, top-down" },

  { day:5,  phase:1, type:"Poster",   theme:"Campaign Launch",
    headline:"1 in 5 Girls Miss School Because of Her Period.",
    caption:"That's someone's daughter falling behind — because no one gave her a pad and a safe bathroom.",
    cta:"Repost This",
    hashtags:["#BleedWithDignity","#GirlsEducation","#TesmiNigeria"],
    imgDesc:"Lagos classroom with four girls studying and one empty desk with school bag" },

  { day:8,  phase:1, type:"Poster",   theme:"Period Education",
    headline:"Periods Are Not Shameful.",
    caption:"TESMI says: enough. Menstruation is normal. Dignity is a right.",
    cta:"Share This Today",
    hashtags:["#PeriodsAreNormal","#BleedWithDignity","#TesmiNigeria"],
    imgDesc:"Nigerian teenage girl at classroom window, quiet confidence, warm Lagos light" },

  { day:9,  phase:1, type:"Reel",     theme:"Period Education",
    headline:"Menstruation Is Health. Not Taboo.",
    caption:"Millions of girls would never miss school if we treated periods with care, not shame.",
    cta:"Save & Share",
    hashtags:["#MenstrualHealth","#BleedWithDignity","#BreakTheStigma"],
    imgDesc:"Nigerian educator writing MENSTRUATION on chalkboard, warm classroom documentary" },

  { day:10, phase:1, type:"Poster",   theme:"Period Education",
    headline:"Boys Should Learn About Periods Too.",
    caption:"Stigma ends when knowledge begins. It's time to include everyone in this conversation.",
    cta:"Tag a Male Ally",
    hashtags:["#BoysToo","#MenstrualEducation","#BleedWithDignity"],
    imgDesc:"Boy and girl sitting together at school desk, focused on same textbook, equal" },

  { day:11, phase:1, type:"Carousel", theme:"Period Education",
    headline:"How Period Poverty Affects Education.",
    caption:"From missed exams to dropping out — this is how it disrupts a girl's life in Lagos.",
    cta:"Save & Share",
    hashtags:["#BleedWithDignity","#PeriodPoverty","#GirlsEducation"],
    imgDesc:"Nigerian teenage girl sitting alone on school steps, blurred school buildings" },

  { day:12, phase:1, type:"Poster",   theme:"Period Education",
    headline:"Menstrual Health Is Public Health.",
    caption:"When a girl can't manage her period safely, it affects her attendance, grades, and future.",
    cta:"Share with Officials",
    hashtags:["#MenstrualHealth","#PublicHealth","#BleedWithDignity"],
    imgDesc:"Top-down Lagos schoolyard, children moving between classes, golden warm light" },

  { day:15, phase:1, type:"Poster",   theme:"Myth vs Fact",
    headline:"MYTH: Girls Can't Go to School on Their Period.",
    caption:"FACT: What affects her is the lack of pads and safe facilities — not her biology.",
    cta:"Break This Myth",
    hashtags:["#MythVsFact","#BleedWithDignity","#TesmiNigeria"],
    imgDesc:"Split scene — empty school desk left, girl actively studying right, same classroom" },

  { day:16, phase:1, type:"Reel",     theme:"Myth vs Fact",
    headline:"FACT: Periods Are Normal Biology.",
    caption:"5 myths. 60 seconds. All false. Watch to the end and share.",
    cta:"Share This Reel",
    hashtags:["#MythBusting","#BleedWithDignity","#PeriodFacts"],
    imgDesc:"Female educator with MYTH crossed out in red on whiteboard, confident expression" },

  { day:17, phase:1, type:"Poster",   theme:"Myth vs Fact",
    headline:"Periods Are Not Dirty. Ignorance Is.",
    caption:"The only thing dirty in this story is the misinformation that keeps girls home from school.",
    cta:"Repost & Reclaim",
    hashtags:["#PeriodsAreNormal","#BleedWithDignity","#EndStigma"],
    imgDesc:"Water drop on clean white surface, perfect macro splash, orange-tinted light" },

  { day:18, phase:1, type:"Carousel", theme:"Myth vs Fact",
    headline:"5 Myths vs 5 Facts.",
    caption:"Save this carousel. Use it the next time someone says something ignorant.",
    cta:"Screenshot & Share",
    hashtags:["#5Myths5Facts","#BleedWithDignity","#PeriodFacts"],
    imgDesc:"Crumpled myth cards next to clean printed fact cards on orange surface, overhead" },

  { day:19, phase:1, type:"Poster",   theme:"Myth vs Fact",
    headline:"Silence Around Periods Hurts Girls.",
    caption:"That silence keeps them home. That silence keeps them behind. Break it today.",
    cta:"Break the Silence",
    hashtags:["#BreakTheSilence","#BleedWithDignity","#PeriodTalk"],
    imgDesc:"Nigerian girl with finger to lips, eyes with quiet defiance, dramatic editorial light" },

  { day:22, phase:1, type:"Story",    theme:"Girl Stories",
    headline:'"I Once Used Tissue Paper in Class."',
    caption:"— Aisha, 14. Thousands of girls face this choice every month. Share her story.",
    cta:"Share Aisha's Story",
    hashtags:["#MyPeriodStory","#BleedWithDignity","#GirlStories"],
    imgDesc:"Close-up of Nigerian teenage girl's hands folding tissue paper on school desk" },

  { day:23, phase:1, type:"Poster",   theme:"Girl Stories",
    headline:'"I Was Afraid to Stand Up in Class."',
    caption:"She had her period. She had no pad. For 45 minutes she sat perfectly still.",
    cta:"No Girl Should Fear",
    hashtags:["#MyPeriodStory","#BleedWithDignity","#PeriodPoverty"],
    imgDesc:"Nigerian teenage girl sitting very still at school desk, hands clasped, quiet anxiety" },

  { day:24, phase:1, type:"Reel",     theme:"Girl Stories",
    headline:"Anonymous Girl Stories.",
    caption:"Four girls. Four stories. All real. All anonymous. This is what menstruation looks like in Lagos schools.",
    cta:"DM Us Your Story",
    hashtags:["#MyPeriodStory","#BleedWithDignity","#AnonymousVoices"],
    imgDesc:"Detail shots — school uniform hem, pen on desk, girl's hands writing, empty corridor" },

  { day:25, phase:1, type:"Carousel", theme:"Girl Stories",
    headline:"Her Period Shouldn't Stop Her Future.",
    caption:"Five real moments from stories TESMI collected. Five reasons we do this work.",
    cta:"Save This Carousel",
    hashtags:["#BleedWithDignity","#GirlStories","#MyPeriodStory"],
    imgDesc:"Nigerian teenage girl in school uniform studying, sunlight from window, hopeful" },

  { day:26, phase:1, type:"Poster",   theme:"Girl Stories",
    headline:"Every Girl Has a Story. Share Yours.",
    caption:"Your story could change a policy. It could change a life. DM us. We listen.",
    cta:"Share Your Story",
    hashtags:["#MyPeriodStory","#BleedWithDignity","#ShareYourStory"],
    imgDesc:"Overhead flat lay of handwritten notes arranged on orange surface, intimate" },

  { day:29, phase:1, type:"Poster",   theme:"Phase 1 Wrap",
    headline:"Bleeding Is Human. Dignity Is a Right.",
    caption:"30 days in. The conversation has started. Phase 2 goes deeper — into schools, communities, and policy rooms.",
    cta:"Follow for Phase 2",
    hashtags:["#BleedWithDignity","#30Days","#MenstrualDignity"],
    imgDesc:"TESMI team gathered outside Lagos school building, all in orange, bright midday light" },

  { day:30, phase:1, type:"Carousel", theme:"Phase 1 Wrap",
    headline:"What We Learned in 30 Days.",
    caption:"What the data showed, what your comments taught us, and what comes next.",
    cta:"Save This Recap",
    hashtags:["#BleedWithDignity","#CampaignRecap","#Phase1Wrap"],
    imgDesc:"TESMI team meeting, notebooks and campaign materials on table, overhead, warm light" },

  // ── PHASE 2: ENGAGEMENT (Days 31–60) ─────────────────────────────────────
  { day:31, phase:2, type:"Poster",   theme:"Voices of Girls",
    headline:"Every Girl Deserves Dignity.",
    caption:"Not just on good days. Every single day — including the days she bleeds. Phase 2 begins now.",
    cta:"Share This Now",
    hashtags:["#BleedWithDignity","#EveryGirlDeservesDignity","#TesmiNigeria"],
    imgDesc:"Nigerian teenage girl in uniform, confident posture, warm backlight, golden hour" },

  { day:33, phase:2, type:"Reel",     theme:"Voices of Girls",
    headline:"She Said: Girls Speak on Periods.",
    caption:"Unfiltered. Anonymous. Powerful. Their words — not ours.",
    cta:"DM Us Your Quote",
    hashtags:["#SheSaid","#BleedWithDignity","#GirlVoices"],
    imgDesc:"Close-up of handwritten note in cursive on lined paper, soft focus, warm light" },

  { day:35, phase:2, type:"Poster",   theme:"Voices of Girls",
    headline:"Strong Girls Bleed Too.",
    caption:"The strongest girls you know bleed every month. That doesn't make them weak. It makes them human.",
    cta:"Tag a Strong Girl",
    hashtags:["#StrongGirls","#BleedWithDignity","#NigerianWomen"],
    imgDesc:"Nigerian teenage girl, confident and strong posture, broad smile, Lagos schoolyard" },

  { day:36, phase:2, type:"Carousel", theme:"Voices of Girls",
    headline:"Her Period Is Not Her Weakness.",
    caption:"Meet girls who perform at the top of their class — despite managing periods without support.",
    cta:"Save This Carousel",
    hashtags:["#BleedWithDignity","#GirlPower","#MenstrualDignity"],
    imgDesc:"Nigerian teenage girl holding school trophy, bright smile, classroom background" },

  { day:38, phase:2, type:"Poster",   theme:"Voices of Girls",
    headline:"Girls Deserve Confidence, Not Stigma.",
    caption:"When you give her knowledge and resources, you give her back her power. Choose wisely.",
    cta:"Choose Confidence",
    hashtags:["#GirlsConfidence","#EndStigma","#BleedWithDignity"],
    imgDesc:"Two-panel: girl head down in muted tones left / girl looking up confidently in warm orange right" },

  { day:40, phase:2, type:"Reel",     theme:"School Environment",
    headline:"Does Your School Support Girls?",
    caption:"We visited Lagos schools and asked: what support do girls get during menstruation? The answers shocked us.",
    cta:"Ask Your School Today",
    hashtags:["#SchoolSanitation","#BleedWithDignity","#LagosMum"],
    imgDesc:"Empty girls school bathroom, clean but minimal, fluorescent lighting, documentary" },

  { day:43, phase:2, type:"Poster",   theme:"School Environment",
    headline:"A School Without Sanitary Bins Is Not Girl-Friendly.",
    caption:"Check your child's school. Ask the question. Demand better.",
    cta:"Share with Head Teacher",
    hashtags:["#SchoolSanitation","#GirlFriendlySchools","#BleedWithDignity"],
    imgDesc:"Lagos school corridor with clean sanitary bin in corner, girls walking past in uniform" },

  { day:45, phase:2, type:"Carousel", theme:"School Environment",
    headline:"Access to Pads = Access to Education.",
    caption:"The link between menstrual products and school attendance is direct and proven.",
    cta:"Send to Your PTA",
    hashtags:["#PadAccess","#BleedWithDignity","#Education"],
    imgDesc:"Sanitary pad being handed from one set of hands to another in school setting" },

  { day:47, phase:2, type:"Poster",   theme:"Parents & Community",
    headline:"Parents: Talk to Your Daughters About Periods.",
    caption:"The most powerful period education starts at home. Start the conversation today.",
    cta:"Share with Parents",
    hashtags:["#ParentEducation","#BleedWithDignity","#LagosMum"],
    imgDesc:"Nigerian mother and teenage daughter at kitchen table, talking comfortably, warm light" },

  { day:48, phase:2, type:"Reel",     theme:"Parents & Community",
    headline:"Community Dialogue: Breaking Taboos.",
    caption:"What happens when Lagos parents, teachers, and students talk openly about periods? Watch stigma break in real time.",
    cta:"Partner with TESMI",
    hashtags:["#CommunityDialogue","#BleedWithDignity","#BreakTaboos"],
    imgDesc:"Community meeting room, diverse Nigerian adults in circle chairs, engaged discussion" },

  { day:50, phase:2, type:"Poster",   theme:"Parents & Community",
    headline:"Period Education Starts at Home.",
    caption:"Before school. Before friends. Before the internet. The first conversation should happen at home.",
    cta:"Be the Parent She Remembers",
    hashtags:["#PeriodTalkAtHome","#BleedWithDignity","#LagosMum"],
    imgDesc:"Warm Nigerian home, mother and teenage daughter on couch, gentle conversation" },

  { day:52, phase:2, type:"Carousel", theme:"Parents & Community",
    headline:"What Every Parent Should Know.",
    caption:"7 things Lagos parents often get wrong — and what to say instead.",
    cta:"Screenshot & Share",
    hashtags:["#ParentGuide","#BleedWithDignity","#MenstrualHealth"],
    imgDesc:"Overhead flat lay: parent guide booklet, pen, cup of tea on warm wooden table" },

  { day:54, phase:2, type:"Poster",   theme:"Solutions",
    headline:"Dignity Starts With Access.",
    caption:"Pads. Safe toilets. Clean disposal. Menstrual education. These are not luxuries — they are the minimum.",
    cta:"Share with Your School PTA",
    hashtags:["#PeriodAccess","#BleedWithDignity","#MenstrualHealth"],
    imgDesc:"Four items flat-laid on white: sanitary pad, lock, disposal bin lid, open booklet" },

  { day:55, phase:2, type:"Reel",     theme:"Solutions",
    headline:"Pad Banks: Changing Lives in Lagos Schools.",
    caption:"A pad bank is simple: donated pads, available to any girl who needs one — at school, for free.",
    cta:"Donate Pads Today",
    hashtags:["#PadBank","#DonatePads","#KeepGirlsInClass"],
    imgDesc:"Wooden box mounted on school wall labeled TESMI Pad Bank, pads visible inside" },

  { day:57, phase:2, type:"Poster",   theme:"Solutions",
    headline:"Safe Sanitation Is a School's Duty.",
    caption:"Locks. Clean water. Disposal bins. Privacy. These are not optional. They are a school's obligation.",
    cta:"Screenshot. Ask Your School.",
    hashtags:["#SafeSanitation","#GirlFriendlySchools","#BleedWithDignity"],
    imgDesc:"Clean school bathroom with privacy lock on stall door, sanitary bin in corner" },

  { day:59, phase:2, type:"Carousel", theme:"Solutions",
    headline:"Solutions That Work for Girls.",
    caption:"Five proven interventions any Lagos school can implement — most for under ₦10,000.",
    cta:"DM TESMI for Free Guide",
    hashtags:["#SchoolSolutions","#BleedWithDignity","#MenstrualHealth"],
    imgDesc:"Lagos school administrator reviewing checklist at desk with TESMI materials" },

  { day:60, phase:2, type:"Poster",   theme:"Solutions",
    headline:"Donate a Pad. Keep a Girl in School.",
    caption:"One pad. One day in school. One step toward her future. Every pad donated goes directly to a Lagos girl.",
    cta:"Drop Off Pads — DM for Locations",
    hashtags:["#DonatePads","#PadDrive","#KeepGirlsInClass"],
    imgDesc:"Overhead shot of sanitary pads arranged in a heart shape on orange background" },

  // ── PHASE 3: ADVOCACY IMPACT (Days 61–90) ────────────────────────────────
  { day:64, phase:3, type:"Poster",   theme:"Policy Awareness",
    headline:"Menstrual Health Is a Human Right.",
    caption:"Not a favour. Not a bonus. Not optional. And TESMI is here to make sure it's treated like one.",
    cta:"Share Everywhere",
    hashtags:["#HumanRight","#BleedWithDignity","#MenstrualJustice"],
    imgDesc:"Nigerian teenage girl holding sign MENSTRUAL HEALTH IS A RIGHT in front of Lagos school" },

  { day:66, phase:3, type:"Reel",     theme:"Policy Awareness",
    headline:"What Policies Must Change?",
    caption:"TESMI breaks down exactly which Lagos policies need to change — and who has the power.",
    cta:"Tag Your State Rep",
    hashtags:["#PolicyChange","#BleedWithDignity","#MenstrualJustice"],
    imgDesc:"Nigerian advocacy professional at podium in government building, confident presentation" },

  { day:67, phase:3, type:"Poster",   theme:"Policy Awareness",
    headline:"Period Poverty Is an Education Crisis.",
    caption:"When 1 in 5 girls miss school monthly, that is not a health statistic. It is an education emergency.",
    cta:"Send to Every Education Official",
    hashtags:["#EducationCrisis","#BleedWithDignity","#PolicyChange"],
    imgDesc:"Lagos classroom rows of empty desks, teacher at front waiting, dramatic window shadows" },

  { day:69, phase:3, type:"Carousel", theme:"Policy Awareness",
    headline:"5 Policy Demands for Lagos Schools.",
    caption:"Swipe. Screenshot. Send to your school. Send to the Ministry of Education.",
    cta:"Download the Charter",
    hashtags:["#MenstrualJustice","#5Demands","#BleedWithDignity"],
    imgDesc:"Printed TESMI policy document on wooden desk, pen beside it, professional setting" },

  { day:71, phase:3, type:"Poster",   theme:"Policy Awareness",
    headline:"Policy Must Protect Girls' Dignity.",
    caption:"Goodwill is not enough. The only lasting solution is policy — enforced and funded by government.",
    cta:"Tag a Policymaker",
    hashtags:["#PolicyMustProtect","#BleedWithDignity","#MenstrualJustice"],
    imgDesc:"Close-up of wooden gavel resting on MENSTRUAL HEALTH POLICY document, dramatic light" },

  { day:73, phase:3, type:"Poster",   theme:"Stakeholder Engage",
    headline:"Schools Must Protect Girls' Dignity.",
    caption:"Are you making it possible for your female students to manage their periods with dignity?",
    cta:"Print & Post on Every School Board",
    hashtags:["#SchoolsMustAct","#BleedWithDignity","#MenstrualPolicy"],
    imgDesc:"Lagos school proprietor at front gate, welcoming expression, professional attire" },

  { day:74, phase:3, type:"Reel",     theme:"Stakeholder Engage",
    headline:"School Owners Who Said Yes.",
    caption:"These Lagos school owners committed to pad banks, better facilities, and menstrual education.",
    cta:"Is Your School on This List?",
    hashtags:["#SchoolLeaders","#BleedWithDignity","#MenstrualDignity"],
    imgDesc:"Lagos school proprietor shaking hands with TESMI staff member at school entrance" },

  { day:76, phase:3, type:"Carousel", theme:"Stakeholder Engage",
    headline:"What Stakeholders Are Saying.",
    caption:"School owners, parents, policymakers, and SRHR advocates across Lagos are joining #BleedWithDignity.",
    cta:"Add Your Voice",
    hashtags:["#StakeholderVoices","#BleedWithDignity","#Coalition"],
    imgDesc:"Diverse Nigerian professionals around conference table, warm collaborative setting" },

  { day:78, phase:3, type:"Poster",   theme:"Stakeholder Engage",
    headline:"The Ministry Must Act Now.",
    caption:"TESMI has submitted the Menstrual Justice Charter to the Lagos State Ministry. The girls cannot wait.",
    cta:"Tag @LagosEduMinistry",
    hashtags:["#ActNow","#BleedWithDignity","#LagosGovernment"],
    imgDesc:"Lagos government ministry building facade, Nigerian flag visible, documentary wide shot" },

  { day:81, phase:3, type:"Poster",   theme:"Menstrual Justice",
    headline:"The Menstrual Justice Charter.",
    caption:"Co-developed by adolescent girls across three Lagos senatorial districts. Five demands. One future.",
    cta:"Download at tesminigeria.org",
    hashtags:["#MenstrualJusticeCharter","#BleedWithDignity","#5Demands"],
    imgDesc:"Elegant printed charter document on cream paper with TESMI seal, dark wooden desk" },

  { day:82, phase:3, type:"Carousel", theme:"Menstrual Justice",
    headline:"5 Rights. 5 Demands. 1 Charter.",
    caption:"Written by girls, for girls, and submitted to the Lagos government. These are rights, not requests.",
    cta:"Download & Sign the Charter",
    hashtags:["#5Demands","#MenstrualJusticeCharter","#BleedWithDignity"],
    imgDesc:"Girl's hand writing in notebook: '5. Every girl has the right to manage her period safely'" },

  { day:85, phase:3, type:"Poster",   theme:"Menstrual Justice",
    headline:"Download the Menstrual Justice Charter.",
    caption:"Download it. Share it. Submit it to your school and local government representative.",
    cta:"Scan QR · tesminigeria.org/charter",
    hashtags:["#DownloadNow","#MenstrualJusticeCharter","#SignTheCharter"],
    imgDesc:"Smartphone displaying tesminigeria.org charter download page, hand holding phone" },

  { day:87, phase:3, type:"Poster",   theme:"Campaign Finale",
    headline:"Every Girl Deserves Dignity.",
    caption:"After 90 days and 60+ posts — this is still our message. Every girl. Every day. Full dignity.",
    cta:"Share One More Time",
    hashtags:["#BleedWithDignity","#90Days","#EveryGirlDeservesDignity"],
    imgDesc:"Full group shot of TESMI team in front of Lagos school, all in orange, celebrating" },

  { day:88, phase:3, type:"Reel",     theme:"Campaign Finale",
    headline:"90 Days of #BleedWithDignity.",
    caption:"Here's what your shares, your stories, and your support made possible.",
    cta:"Share Our Impact Reel",
    hashtags:["#CampaignImpact","#BleedWithDignity","#90Days"],
    imgDesc:"TESMI team reviewing campaign materials on laptop, excited expressions, warm office" },

  { day:89, phase:3, type:"Carousel", theme:"Campaign Finale",
    headline:"What We Achieved Together.",
    caption:"The numbers are in. Swipe to see what your support made possible — and what comes next.",
    cta:"Save & Share the Impact Report",
    hashtags:["#ImpactReport","#BleedWithDignity","#CampaignResults"],
    imgDesc:"Impact report spread open on table with statistics highlighted, TESMI orange branding" },

  { day:90, phase:3, type:"Poster",   theme:"Campaign Finale",
    headline:"Join the Movement. #BleedWithDignity",
    caption:"The 90-day campaign ends today. The movement doesn't. Never let a girl bleed in silence again.",
    cta:"Follow @tesminigeria",
    hashtags:["#BleedWithDignity","#JoinTheMovement","#NeverBleedAlone"],
    imgDesc:"Aerial view of group forming heart shape on Lagos schoolyard, wearing orange, golden light" },
];

// ─── Phase config ─────────────────────────────────────────────────────────
const PHASE_CFG = {
  1: { label:"Phase 1 — Awareness",       accent: B.orange,  bg: "rgba(232,93,10,0.12)" },
  2: { label:"Phase 2 — Engagement",      accent: B.navy,    bg: "rgba(27,42,107,0.12)" },
  3: { label:"Phase 3 — Advocacy Impact", accent: B.orangeD, bg: "rgba(192,77,6,0.12)"  },
};

const TYPE_COLOR = {
  Poster: B.orange, Reel: B.navy, Carousel: B.orangeD, Story: B.navyL
};

// ─── SVG Wave Component ───────────────────────────────────────────────────
function WaveTop({ color = B.navy, opacity = 0.55 }) {
  return (
    <svg viewBox="0 0 1080 120" preserveAspectRatio="none"
      style={{ position:"absolute", top:0, left:0, width:"100%", height:110, pointerEvents:"none", zIndex:1 }}>
      <path d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1080,60 L1080,0 L0,0 Z"
        fill={color} fillOpacity={opacity} />
    </svg>
  );
}

function WaveBottom({ color = B.navy, opacity = 0.4 }) {
  return (
    <svg viewBox="0 0 1080 120" preserveAspectRatio="none"
      style={{ position:"absolute", bottom:0, left:0, width:"100%", height:100, pointerEvents:"none", zIndex:1 }}>
      <path d="M0,60 C270,0 540,120 810,60 C945,30 1020,70 1080,60 L1080,120 L0,120 Z"
        fill={color} fillOpacity={opacity} />
    </svg>
  );
}

function CoralRibbon() {
  return (
    <svg viewBox="0 0 1080 200" preserveAspectRatio="none"
      style={{ position:"absolute", top:140, left:0, width:"100%", height:180, pointerEvents:"none", zIndex:1 }}>
      <path d="M-80,80 C180,140 360,20 600,90 C840,160 1000,40 1160,80"
        fill="none" stroke={B.coral} strokeWidth={22} strokeOpacity={0.35} strokeLinecap="round" />
      <path d="M-40,100 C200,50 400,160 660,100 C880,50 1040,130 1160,100"
        fill="none" stroke={B.orangeL} strokeWidth={12} strokeOpacity={0.25} strokeLinecap="round" />
    </svg>
  );
}

function GlowOrb({ x, y, size, color, opacity = 0.18 }) {
  return (
    <div style={{
      position:"absolute", left:`${x}%`, top:`${y}%`,
      width:size, height:size,
      borderRadius:"50%",
      background:color,
      opacity,
      filter:"blur(60px)",
      transform:"translate(-50%,-50%)",
      pointerEvents:"none",
      zIndex:0,
    }} />
  );
}

// ─── Image Placeholder ───────────────────────────────────────────────────
function ImagePlaceholder({ desc, phase }) {
  const phColor = phase === 2 ? B.navy : B.orange;
  return (
    <div style={{
      width:"100%", aspectRatio:"16/10",
      borderRadius:22,
      background:`linear-gradient(135deg, ${phColor}22 0%, ${B.cream}44 100%)`,
      border:`2px solid ${phColor}30`,
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      gap:10, padding:"20px 16px",
      boxSizing:"border-box",
      boxShadow:`0 12px 40px ${phColor}30`,
      position:"relative", overflow:"hidden",
    }}>
      {/* Decorative inner wave */}
      <svg viewBox="0 0 400 80" style={{ position:"absolute", bottom:0, left:0, width:"100%", opacity:0.3 }}>
        <path d="M0,40 C100,80 200,0 300,40 C350,60 380,30 400,40 L400,80 L0,80 Z" fill={phColor} />
      </svg>
      <div style={{
        width:56, height:56, borderRadius:"50%",
        background:`${phColor}22`, border:`2px dashed ${phColor}55`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:24, zIndex:1,
      }}>📸</div>
      <p style={{
        fontFamily:"'DM Sans', sans-serif", fontSize:11,
        color: phase === 2 ? B.navy : B.orangeD,
        textAlign:"center", lineHeight:1.4, margin:0, zIndex:1,
        maxWidth:"90%", fontStyle:"italic",
      }}>{desc}</p>
      <div style={{
        position:"absolute", top:10, right:12,
        background:`${phColor}15`, borderRadius:6, padding:"3px 8px",
        fontSize:9, color:phColor, fontFamily:"'DM Sans', sans-serif",
        fontWeight:700, letterSpacing:1, zIndex:1,
      }}>AI GENERATED</div>
    </div>
  );
}

// ─── Logo SVGs ───────────────────────────────────────────────────────────
function LogoTESMI() {
  return (
    <div style={{
      width:220, height:56,
      background:`${B.navy}12`, borderRadius:10,
      border:`1.5px solid ${B.cream}60`,
      display:"flex", alignItems:"center", justifyContent:"center", gap:8,
    }}>
      <div style={{
        width:36, height:36, borderRadius:"50%",
        background:B.orange, display:"flex", alignItems:"center",
        justifyContent:"center", flexShrink:0,
      }}>
        <span style={{ color:B.white, fontWeight:900, fontSize:13, fontFamily:"'Bebas Neue', sans-serif", letterSpacing:1 }}>T</span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", lineHeight:1 }}>
        <span style={{ color:B.cream, fontFamily:"'Bebas Neue', sans-serif", fontSize:15, letterSpacing:2 }}>TESMI NIGERIA</span>
        <span style={{ color:`${B.cream}80`, fontFamily:"'DM Sans', sans-serif", fontSize:8, letterSpacing:1 }}>TEENS SMART BUILDER INITIATIVE</span>
      </div>
    </div>
  );
}

function LogoAmplify() {
  return (
    <div style={{
      width:220, height:56,
      background:`${B.cream}12`, borderRadius:10,
      border:`1.5px solid ${B.cream}40`,
      display:"flex", alignItems:"center", justifyContent:"center", gap:8,
    }}>
      <div style={{
        width:32, height:32, borderRadius:8,
        background:`${B.coral}CC`, display:"flex", alignItems:"center",
        justifyContent:"center", flexShrink:0,
      }}>
        <span style={{ color:B.white, fontWeight:900, fontSize:14, fontFamily:"'Bebas Neue', sans-serif" }}>A</span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", lineHeight:1 }}>
        <span style={{ color:B.cream, fontFamily:"'Bebas Neue', sans-serif", fontSize:15, letterSpacing:2 }}>AMPLIFYCHANGE</span>
        <span style={{ color:`${B.cream}70`, fontFamily:"'DM Sans', sans-serif", fontSize:8, letterSpacing:0.5 }}>PARTNER ORGANISATION</span>
      </div>
    </div>
  );
}

// ─── POSTER COMPONENT ────────────────────────────────────────────────────
function Poster({ post, scale = 1 }) {
  const { day, phase, type, headline, caption, cta, hashtags, imgDesc } = post;

  return (
    <div style={{
      width: 1080 * scale,
      height: 1350 * scale,
      background: `linear-gradient(160deg, ${B.orange} 0%, ${B.orangeD} 55%, #9A3800 100%)`,
      borderRadius: 0,
      position: "relative",
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      boxSizing: "border-box",
    }}>
      {/* ── Background glows ── */}
      <GlowOrb x={80} y={10} size={500 * scale} color={B.orangeL} opacity={0.3} />
      <GlowOrb x={15} y={70} size={380 * scale} color={B.orangeD} opacity={0.4} />
      <GlowOrb x={60} y={90} size={300 * scale} color={B.coral} opacity={0.2} />

      {/* ── Wave ribbons ── */}
      <WaveTop color={B.navy} opacity={0.5} />
      <CoralRibbon />
      <WaveBottom color={B.navy} opacity={0.45} />

      {/* ── Content column ── */}
      <div style={{
        position: "relative",
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        padding: `${80 * scale}px ${86 * scale}px ${80 * scale}px`,
        boxSizing: "border-box",
        flex: 1,
        gap: 0,
      }}>

        {/* ── LOGOS ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40 * scale,
          marginBottom: 32 * scale,
          transform: `scale(${scale})`,
          transformOrigin: "top center",
        }}>
          <LogoTESMI />
          <div style={{ width: 1.5, height: 40, background: `${B.cream}40`, borderRadius: 2 }} />
          <LogoAmplify />
        </div>

        {/* ── Day / Type badge row ── */}
        <div style={{
          display: "flex",
          gap: 10 * scale,
          marginBottom: 22 * scale,
          alignItems: "center",
        }}>
          <div style={{
            background: B.navy,
            borderRadius: 40,
            padding: `${6 * scale}px ${18 * scale}px`,
            fontSize: 11 * scale,
            color: B.cream,
            fontWeight: 700,
            letterSpacing: 1.5,
            fontFamily: "'DM Sans', sans-serif",
          }}>DAY {day}</div>
          <div style={{
            background: TYPE_COLOR[type] || B.orange,
            borderRadius: 40,
            padding: `${6 * scale}px ${18 * scale}px`,
            fontSize: 11 * scale,
            color: B.white,
            fontWeight: 700,
            letterSpacing: 1.5,
            fontFamily: "'DM Sans', sans-serif",
          }}>{type.toUpperCase()}</div>
          <div style={{
            background: `${B.cream}20`,
            borderRadius: 40,
            padding: `${6 * scale}px ${18 * scale}px`,
            fontSize: 10 * scale,
            color: B.cream,
            fontWeight: 600,
            letterSpacing: 0.8,
            fontFamily: "'DM Sans', sans-serif",
            border: `1px solid ${B.cream}30`,
          }}>{post.theme}</div>
        </div>

        {/* ── HEADLINE ── */}
        <h1 style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: headline.length > 35 ? 68 * scale : headline.length > 25 ? 78 * scale : 92 * scale,
          color: B.navy,
          textAlign: "center",
          lineHeight: 1.0,
          margin: 0,
          marginBottom: 20 * scale,
          maxWidth: "80%",
          letterSpacing: 1,
          textShadow: `0 2px 20px rgba(0,0,0,0.15)`,
        }}>{headline}</h1>

        {/* ── CAPTION ── */}
        <p style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 15 * scale,
          color: B.cream,
          textAlign: "center",
          lineHeight: 1.55,
          margin: 0,
          marginBottom: 24 * scale,
          maxWidth: "65%",
          opacity: 0.93,
        }}>{caption}</p>

        {/* ── HERO IMAGE ── */}
        <div style={{
          width: "88%",
          marginBottom: 24 * scale,
          filter: `drop-shadow(0 16px 40px rgba(0,0,0,0.35))`,
        }}>
          <ImagePlaceholder desc={imgDesc} phase={phase} />
        </div>

        {/* ── CTA BUTTON ── */}
        <div style={{
          background: B.navy,
          borderRadius: 60,
          padding: `${18 * scale}px ${40 * scale}px`,
          display: "inline-flex",
          alignItems: "center",
          gap: 10 * scale,
          marginBottom: 28 * scale,
          boxShadow: `0 8px 30px rgba(27,42,107,0.5)`,
          cursor: "pointer",
        }}>
          <span style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 14 * scale,
            color: B.white,
            letterSpacing: 0.5,
            whiteSpace: "nowrap",
          }}>{cta}</span>
          <span style={{ color: B.cream, fontSize: 14 * scale }}>→</span>
        </div>

        {/* ── BOTTOM ROW: hashtags + org ── */}
        <div style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginTop: "auto",
          paddingTop: 12 * scale,
          borderTop: `1px solid ${B.cream}25`,
        }}>
          {/* Hashtags */}
          <div style={{ display: "flex", flexDirection: "column", gap: 3 * scale }}>
            {hashtags.map(h => (
              <span key={h} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: 11 * scale,
                color: B.cream,
                opacity: 0.85,
              }}>{h}</span>
            ))}
          </div>

          {/* Org info */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 * scale }}>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 11 * scale,
              color: B.cream,
              opacity: 0.85,
            }}>TESMI Nigeria</span>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10 * scale,
              color: B.cream,
              opacity: 0.6,
            }}>RC: 8217610</span>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 9 * scale,
              color: B.cream,
              opacity: 0.5,
            }}>tesminigeria.org</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GALLERY / APP ────────────────────────────────────────────────────────
export default function App() {
  const [selected, setSelected] = useState(null);
  const [filterPhase, setFilterPhase] = useState(0);
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const SCALE = 0.22;
  const TYPES = ["All", "Poster", "Reel", "Carousel", "Story"];

  const filtered = POSTS.filter(p => {
    if (filterPhase && p.phase !== filterPhase) return false;
    if (filterType !== "All" && p.type !== filterType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.headline.toLowerCase().includes(q) ||
             p.theme.toLowerCase().includes(q) ||
             p.caption.toLowerCase().includes(q);
    }
    return true;
  });

  const activePost = selected !== null ? POSTS.find(p => p.day === selected) : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0F1628",
      fontFamily: "'DM Sans', sans-serif",
      color: B.cream,
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@700;800&family=DM+Sans:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0F1628; }
        ::-webkit-scrollbar-thumb { background: ${B.orange}66; border-radius: 3px; }
        .poster-card { transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
        .poster-card:hover { transform: translateY(-4px) scale(1.02); box-shadow: 0 20px 60px rgba(232,93,10,0.35) !important; }
        .filter-btn { transition: all 0.15s; cursor: pointer; border: none; }
        .filter-btn:hover { opacity: 0.85; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{
        background: `linear-gradient(90deg, ${B.navy} 0%, #0F1628 100%)`,
        borderBottom: `2px solid ${B.orange}55`,
        padding: "24px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{
              width:44, height:44, borderRadius:"50%",
              background:`linear-gradient(135deg, ${B.orange}, ${B.orangeD})`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:20, fontWeight:900, fontFamily:"'Bebas Neue', cursive", color:B.white,
              boxShadow:`0 4px 16px ${B.orange}55`,
            }}>T</div>
            <div>
              <div style={{ fontFamily:"'Bebas Neue', cursive", fontSize:22, letterSpacing:3, color:B.cream }}>
                TESMI NIGERIA
              </div>
              <div style={{ fontSize:11, color:`${B.cream}60`, letterSpacing:1.5 }}>
                #BLEEDWITHDIGNITY — 90-DAY CAMPAIGN POSTER GENERATOR
              </div>
            </div>
          </div>
        </div>
        <div style={{
          background:`${B.orange}20`, border:`1px solid ${B.orange}40`,
          borderRadius:8, padding:"8px 18px",
          fontSize:12, color:B.orangeL, fontWeight:700, letterSpacing:1,
        }}>
          {POSTS.length} POSTERS · RC: 8217610
        </div>
      </div>

      {/* ── FILTERS ── */}
      <div style={{
        background:"#161D35",
        borderBottom:`1px solid ${B.navy}88`,
        padding:"16px 40px",
        display:"flex", gap:12, alignItems:"center", flexWrap:"wrap",
      }}>
        {/* Phase filters */}
        <div style={{ display:"flex", gap:8, marginRight:8 }}>
          {[["All Phases",0,"#2B3F8A"],["Phase 1",1,B.orange],["Phase 2",2,B.navy],["Phase 3",3,B.orangeD]].map(([label, val, color]) => (
            <button key={val} className="filter-btn" onClick={() => setFilterPhase(val)} style={{
              padding:"7px 16px", borderRadius:40, fontSize:11, fontWeight:700,
              letterSpacing:0.8,
              background: filterPhase === val ? color : `${color}22`,
              color: filterPhase === val ? B.white : `${B.cream}80`,
              border: `1px solid ${color}55`,
            }}>{label}</button>
          ))}
        </div>
        {/* Type filters */}
        <div style={{ display:"flex", gap:8 }}>
          {TYPES.map(t => (
            <button key={t} className="filter-btn" onClick={() => setFilterType(t)} style={{
              padding:"7px 14px", borderRadius:40, fontSize:11, fontWeight:700,
              background: filterType === t ? B.orange : `${B.orange}15`,
              color: filterType === t ? B.white : `${B.cream}70`,
              border: `1px solid ${B.orange}33`,
            }}>{t}</button>
          ))}
        </div>
        {/* Search */}
        <input
          placeholder="Search posts…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{
            marginLeft:"auto", padding:"8px 16px", borderRadius:40,
            background:`${B.navy}44`, border:`1px solid ${B.navy}88`,
            color:B.cream, fontSize:12, outline:"none", width:200,
          }}
        />
        <span style={{ fontSize:11, color:`${B.cream}50`, fontWeight:600 }}>
          {filtered.length} of {POSTS.length}
        </span>
      </div>

      {/* ── MODAL (full poster view) ── */}
      {activePost && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position:"fixed", inset:0, zIndex:1000,
            background:"rgba(0,0,0,0.85)",
            display:"flex", alignItems:"center", justifyContent:"center",
            backdropFilter:"blur(8px)",
            padding:32,
          }}>
          <div onClick={e => e.stopPropagation()} style={{ position:"relative" }}>
            <button
              onClick={() => setSelected(null)}
              style={{
                position:"absolute", top:-18, right:-18, zIndex:2,
                width:40, height:40, borderRadius:"50%",
                background:B.orange, border:"none", cursor:"pointer",
                color:B.white, fontSize:18, fontWeight:700,
                boxShadow:`0 4px 20px ${B.orange}66`,
                display:"flex", alignItems:"center", justifyContent:"center",
              }}>✕</button>

            {/* Navigation */}
            <div style={{ display:"flex", gap:16, marginBottom:16, justifyContent:"center" }}>
              {[["← Prev", -1], ["Next →", 1]].map(([label, dir]) => {
                const idx = POSTS.findIndex(p => p.day === activePost.day);
                const target = POSTS[idx + dir];
                return target ? (
                  <button key={dir} onClick={() => setSelected(target.day)} style={{
                    padding:"8px 20px", borderRadius:40, border:`1px solid ${B.orange}55`,
                    background:`${B.orange}22`, color:B.cream, cursor:"pointer", fontSize:12, fontWeight:700,
                  }}>{label}</button>
                ) : <div key={dir} style={{ width:80 }} />;
              })}
            </div>

            <div style={{
              boxShadow:"0 30px 100px rgba(0,0,0,0.8)",
              borderRadius:4,
              overflow:"hidden",
            }}>
              <Poster post={activePost} scale={0.52} />
            </div>

            {/* Post info below */}
            <div style={{
              marginTop:16, padding:"14px 20px",
              background:"#161D35", borderRadius:12,
              border:`1px solid ${B.navy}66`,
              maxWidth:1080 * 0.52,
            }}>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:8 }}>
                {[`Day ${activePost.day}`, activePost.phase === 1 ? "Phase 1 — Awareness" : activePost.phase === 2 ? "Phase 2 — Engagement" : "Phase 3 — Advocacy", activePost.type, activePost.theme].map(t => (
                  <span key={t} style={{
                    padding:"3px 10px", borderRadius:20, fontSize:10, fontWeight:700,
                    background:`${B.orange}22`, color:B.orangeL, border:`1px solid ${B.orange}33`,
                  }}>{t}</span>
                ))}
              </div>
              <div style={{ fontSize:12, color:`${B.cream}70`, lineHeight:1.5 }}>
                <strong style={{ color:B.cream }}>AI Image: </strong>{activePost.imgDesc}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── GALLERY GRID ── */}
      <div style={{ padding:"32px 40px" }}>
        {[1, 2, 3].map(phase => {
          const phasePosts = filtered.filter(p => p.phase === phase);
          if (!phasePosts.length) return null;
          const cfg = PHASE_CFG[phase];
          return (
            <div key={phase} style={{ marginBottom:48 }}>
              {/* Phase header */}
              <div style={{
                display:"flex", alignItems:"center", gap:16,
                marginBottom:24,
              }}>
                <div style={{
                  width:6, height:40, borderRadius:3,
                  background:`linear-gradient(180deg, ${cfg.accent}, transparent)`,
                }} />
                <div>
                  <div style={{
                    fontFamily:"'Bebas Neue', cursive",
                    fontSize:24, letterSpacing:3, color:cfg.accent,
                  }}>{cfg.label.toUpperCase()}</div>
                  <div style={{ fontSize:11, color:`${B.cream}50`, letterSpacing:1 }}>
                    {phasePosts.length} POSTS
                  </div>
                </div>
              </div>

              {/* Poster grid */}
              <div style={{
                display:"grid",
                gridTemplateColumns:`repeat(auto-fill, minmax(${Math.round(1080 * SCALE)}px, 1fr))`,
                gap:20,
              }}>
                {phasePosts.map(post => (
                  <div
                    key={post.day}
                    className="poster-card"
                    onClick={() => setSelected(post.day)}
                    style={{
                      borderRadius:12,
                      overflow:"hidden",
                      boxShadow:"0 8px 30px rgba(0,0,0,0.4)",
                      position:"relative",
                    }}>
                    <Poster post={post} scale={SCALE} />
                    {/* Hover overlay */}
                    <div style={{
                      position:"absolute", inset:0,
                      background:"transparent",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      opacity:0, transition:"opacity 0.2s",
                    }} className="poster-overlay">
                      <div style={{
                        background:`${B.navy}CC`, borderRadius:40,
                        padding:"8px 20px", color:B.white, fontSize:11, fontWeight:700,
                      }}>VIEW POSTER</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── FOOTER ── */}
      <div style={{
        borderTop:`1px solid ${B.navy}66`,
        padding:"20px 40px",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        background:"#0D1220",
      }}>
        <span style={{ fontSize:11, color:`${B.cream}40`, letterSpacing:1 }}>
          TESMI NIGERIA · RC: 8217610 · tesminigeria.org · Empowering Adolescents. Building Futures.
        </span>
        <span style={{ fontSize:11, color:`${B.orange}80`, fontWeight:700, letterSpacing:1 }}>
          #BLEEDWITHDIGNITY
        </span>
      </div>
    </div>
  );
}
