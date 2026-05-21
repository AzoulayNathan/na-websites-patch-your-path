/**
 * Patchbay Decision Engine
 * Deterministic binary-choice signal chain processor
 */

// ─── SIGNAL CHAIN STEPS ────────────────────────────────────────────────────
export const SIGNAL_CHAIN_STEPS = [
  {
    id: "goal",
    label: "Your Signal",
    question: "What's powering your musical drive?",
    subtitle: "This sets your whole signal chain direction.",
    choices: [
      {
        id: "fun",
        label: "Play for fun & expression",
        description: "Music as joy, creative outlet, no pressure",
        icon: "🎸",
        dimensions: { primary_goal: "fun", speed_vs_depth: "fast_start" },
        weights: { fun: 2, fast_start: 1 }
      },
      {
        id: "serious",
        label: "Progress with intention",
        description: "Build real skills, structured development",
        icon: "🎯",
        dimensions: { primary_goal: "serious_progress", speed_vs_depth: "solid_foundation" },
        weights: { serious: 2, solid_foundation: 1 }
      }
    ]
  },
  {
    id: "instrument_known",
    label: "Your Instrument",
    question: "Do you have an instrument in mind?",
    subtitle: "Or are we helping you discover the right one?",
    choices: [
      {
        id: "have_instrument",
        label: "Yes, I know what I want",
        description: "Guitar, piano, bass, drums or something else",
        icon: "✅",
        dimensions: { instrument_decided: true },
        weights: { instrument_decided: 2 }
      },
      {
        id: "exploring",
        label: "Help me find the right one",
        description: "Compare directions and find my best fit",
        icon: "🔍",
        dimensions: { instrument_decided: false },
        weights: { exploring: 2 }
      }
    ]
  },
  {
    id: "environment",
    label: "Your Setup Space",
    question: "Where does your music live?",
    subtitle: "Your space shapes your whole setup.",
    choices: [
      {
        id: "home_stable",
        label: "Fixed home setup",
        description: "Dedicated space, stays in one place",
        icon: "🏠",
        dimensions: { mobility_preference: "home_stable", portability_vs_stability: "stable" },
        weights: { home_stable: 2 }
      },
      {
        id: "portable",
        label: "Portable & flexible",
        description: "Move it, play anywhere, pack and go",
        icon: "🎒",
        dimensions: { mobility_preference: "portable", portability_vs_stability: "portable" },
        weights: { portable: 2 }
      }
    ]
  },
  {
    id: "noise",
    label: "Noise Reality",
    question: "What's your noise situation?",
    subtitle: "Honest about this means better gear choices.",
    choices: [
      {
        id: "noise_ok",
        label: "I can make real sound",
        description: "Neighbors and housemates are fine with it",
        icon: "🔊",
        dimensions: { noise_constraints: false },
        weights: { acoustic: 1, no_noise_limit: 1 }
      },
      {
        id: "noise_limited",
        label: "I need to stay quiet",
        description: "Apartment, shared space, or quiet hours",
        icon: "🔇",
        dimensions: { noise_constraints: true },
        weights: { digital: 2, headphone_use: 2 }
      }
    ]
  },
  {
    id: "acoustic_digital",
    label: "Feel vs Flexibility",
    question: "What matters more to you right now?",
    subtitle: "There's no wrong answer — both lead somewhere great.",
    choices: [
      {
        id: "acoustic_feel",
        label: "Acoustic feel & character",
        description: "Real strings, real resonance, organic sound",
        icon: "🎵",
        dimensions: { acoustic_vs_digital: "acoustic" },
        weights: { acoustic: 2 }
      },
      {
        id: "digital_flex",
        label: "Digital flexibility & control",
        description: "Headphones, silent play, sounds & apps",
        icon: "⚡",
        dimensions: { acoustic_vs_digital: "digital" },
        weights: { digital: 2 }
      }
    ]
  },
  {
    id: "learning",
    label: "Learning Route",
    question: "How do you want to learn?",
    subtitle: "Sets the path for resources and structure.",
    choices: [
      {
        id: "self_learn",
        label: "Teach myself first",
        description: "YouTube, apps, tabs — explore independently",
        icon: "📱",
        dimensions: { learning_style: "self_taught", teacher_preference: "prefer_self" },
        weights: { self_taught: 2 }
      },
      {
        id: "guided",
        label: "I want guided structure",
        description: "Teacher, course, or curriculum-first",
        icon: "🎓",
        dimensions: { learning_style: "guided", teacher_preference: "prefer_teacher" },
        weights: { guided: 2 }
      }
    ]
  },
  {
    id: "budget",
    label: "Your Budget Signal",
    question: "How are you thinking about gear spend?",
    subtitle: "Shapes every recommendation that follows.",
    choices: [
      {
        id: "minimal_start",
        label: "Start small, see if it sticks",
        description: "Spend minimum, upgrade when committed",
        icon: "💡",
        dimensions: { budget_range: "starter" },
        weights: { budget_low: 2 }
      },
      {
        id: "invest_right",
        label: "Buy a solid base and keep it",
        description: "Spend once on gear that lasts",
        icon: "🛡️",
        dimensions: { budget_range: "mid" },
        weights: { budget_mid: 2 }
      }
    ]
  },
  {
    id: "recording",
    label: "Recording Interest",
    question: "Does recording matter to you?",
    subtitle: "Even just capturing ideas for yourself.",
    choices: [
      {
        id: "just_playing",
        label: "Mostly just playing",
        description: "No pressure to record anything right now",
        icon: "🎸",
        dimensions: { recording_interest: false },
        weights: { playing_focus: 2 }
      },
      {
        id: "capture_ideas",
        label: "Yes, I want to capture things",
        description: "Recording ideas, sketches, or progress",
        icon: "🎙️",
        dimensions: { recording_interest: true },
        weights: { recording: 2 }
      }
    ]
  }
];

// ─── INSTRUMENT PROFILES ───────────────────────────────────────────────────
export const INSTRUMENT_PROFILES = {
  acoustic_guitar: {
    name: "Acoustic Guitar",
    emoji: "🎸",
    family: "strings",
    fits: { acoustic: true, portable: true, fun: true, budget_low: true, self_taught: true },
    noise_level: "moderate",
    beginner_score: 4,
    portability_score: 5,
    recording_relevance: 3,
    home_use: 4,
    min_budget: 100,
    starter_budget: 200,
    tagline: "The universal starting point",
    description: "Probably the most accessible starting instrument. No amp needed, great for self-learning, huge community."
  },
  electric_guitar: {
    name: "Electric Guitar",
    emoji: "⚡",
    family: "strings",
    fits: { digital: true, recording: true, serious: true, budget_mid: true },
    noise_level: "loud",
    beginner_score: 3,
    portability_score: 4,
    recording_relevance: 5,
    home_use: 3,
    min_budget: 250,
    starter_budget: 500,
    tagline: "More options, more versatility",
    description: "Quieter options with a headphone amp, wide style range, great for recording. Needs more initial investment."
  },
  piano_keyboard: {
    name: "Piano / Keyboard",
    emoji: "🎹",
    family: "keys",
    fits: { home_stable: true, digital: true, guided: true, serious: true, recording: true },
    noise_level: "quiet",
    beginner_score: 4,
    portability_score: 2,
    recording_relevance: 5,
    home_use: 5,
    min_budget: 150,
    starter_budget: 300,
    tagline: "Music theory becomes visual",
    description: "Excellent learning instrument. Digital keyboards are silent-friendly. Strong theory foundation builder."
  },
  bass_guitar: {
    name: "Bass Guitar",
    emoji: "🎵",
    family: "bass",
    fits: { digital: true, recording: true, fun: true, self_taught: true },
    noise_level: "loud",
    beginner_score: 4,
    portability_score: 4,
    recording_relevance: 5,
    home_use: 3,
    min_budget: 200,
    starter_budget: 400,
    tagline: "The foundation of the band",
    description: "Often overlooked, incredibly satisfying. Easier to start than guitar, huge demand in bands."
  },
  drums: {
    name: "Drums / Electronic Drums",
    emoji: "🥁",
    family: "percussion",
    fits: { fun: true, serious: true, playing_focus: true },
    noise_level: "loud",
    beginner_score: 3,
    portability_score: 1,
    recording_relevance: 4,
    home_use: 2,
    min_budget: 300,
    starter_budget: 600,
    tagline: "Rhythm is everything",
    description: "E-drums solve noise issues. Physical and full-body engagement. Harder to start without instruction."
  },
  ukulele: {
    name: "Ukulele",
    emoji: "🎶",
    family: "strings",
    fits: { portable: true, fun: true, budget_low: true, self_taught: true, no_noise_limit: false },
    noise_level: "moderate",
    beginner_score: 5,
    portability_score: 5,
    recording_relevance: 2,
    home_use: 5,
    min_budget: 60,
    starter_budget: 120,
    tagline: "Fastest path to playing songs",
    description: "Genuinely beginner-friendly. 4 chords = hundreds of songs. Perfect starter or travel instrument."
  }
};

// ─── RECOMMENDATION ENGINE ─────────────────────────────────────────────────
export function buildProfileFromChoices(choices) {
  const profile = {
    primary_goal: "undecided",
    speed_vs_depth: "undecided",
    budget_range: "undecided",
    mobility_preference: "undecided",
    noise_constraints: false,
    learning_style: "undecided",
    teacher_preference: "undecided",
    recording_interest: false,
    acoustic_vs_digital: "undecided",
    portability_vs_stability: "undecided",
    weights: {}
  };

  choices.forEach(choice => {
    // Apply dimensions
    Object.assign(profile, choice.dimensions || {});
    // Accumulate weights
    Object.entries(choice.weights || {}).forEach(([key, val]) => {
      profile.weights[key] = (profile.weights[key] || 0) + val;
    });
  });

  return profile;
}

export function scoreInstrument(instrumentKey, profile) {
  const instrument = INSTRUMENT_PROFILES[instrumentKey];
  if (!instrument) return 0;

  let score = 0;
  const w = profile.weights || {};

  // Acoustic/digital fit
  if (profile.acoustic_vs_digital === "acoustic" && instrument.fits.acoustic) score += 3;
  if (profile.acoustic_vs_digital === "digital" && instrument.fits.digital) score += 3;

  // Noise
  if (profile.noise_constraints && instrument.noise_level === "quiet") score += 4;
  if (profile.noise_constraints && instrument.noise_level === "loud") score -= 3;

  // Portability
  if (profile.mobility_preference === "portable" && instrument.portability_score >= 4) score += 2;
  if (profile.mobility_preference === "home_stable") score += 1; // neutral

  // Budget
  if ((w.budget_low || 0) > 0 && instrument.min_budget <= 150) score += 3;
  if ((w.budget_mid || 0) > 0 && instrument.starter_budget <= 400) score += 2;

  // Goal
  if (profile.primary_goal === "fun" && instrument.fits.fun) score += 2;
  if (profile.primary_goal === "serious_progress" && instrument.fits.serious) score += 2;

  // Learning
  if (profile.learning_style === "self_taught" && instrument.fits.self_taught) score += 2;

  // Recording
  if (profile.recording_interest && instrument.recording_relevance >= 4) score += 2;

  // Beginner bonus
  score += (instrument.beginner_score - 3) * 0.5;

  return score;
}

export function generateRecommendation(profile) {
  // Score all instruments
  const scores = Object.entries(INSTRUMENT_PROFILES).map(([key, inst]) => ({
    key,
    score: scoreInstrument(key, profile),
    instrument: inst
  }));

  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  const second = scores[1];

  const certainty = top.score > 0 ? Math.min(100, Math.round((top.score / (top.score + second.score)) * 100)) : 50;

  // Build gear list
  const gearNow = [];
  const gearLater = [];
  const gearSkip = [];

  if (top.key === "acoustic_guitar") {
    gearNow.push({ name: "Acoustic guitar (starter)", budget: "$100–$250", why: "Your foundation. Buy once, buy decent." });
    gearNow.push({ name: "Clip-on tuner", budget: "$10–$20", why: "Essential from day one." });
    gearNow.push({ name: "Extra strings (2 sets)", budget: "$10–$15", why: "They break. Have backups." });
    gearNow.push({ name: "Guitar picks (variety pack)", budget: "$5", why: "Find your feel early." });
    gearLater.push({ name: "Capo", budget: "$15–$25", why: "Opens hundreds of songs once you know a few chords." });
    gearLater.push({ name: "Guitar stand or wall mount", budget: "$15–$30", why: "Visible = played. Keep it out." });
    gearSkip.push({ name: "Pedals", why: "Acoustic + pedals = usually not the move yet." });
    gearSkip.push({ name: "Fancy guitar strap with locking pins", why: "Nice, but not now." });
  } else if (top.key === "piano_keyboard") {
    gearNow.push({ name: "61-key digital keyboard", budget: "$150–$350", why: "Enough range for everything you'll learn for 2+ years." });
    gearNow.push({ name: "Sustain pedal", budget: "$20–$40", why: "Essential for piano technique from week one." });
    gearNow.push({ name: "Headphones", budget: "$30–$80", why: "Noise control and better focus." });
    gearLater.push({ name: "Keyboard stand", budget: "$30–$60", why: "Ergonomics matter for long sessions." });
    gearLater.push({ name: "Bench or adjustable stool", budget: "$40–$80", why: "Posture = technique foundation." });
    gearSkip.push({ name: "88-key weighted action (yet)", why: "Great later. Not necessary to start." });
  } else if (top.key === "electric_guitar") {
    gearNow.push({ name: "Electric guitar starter pack or body + amp", budget: "$250–$500", why: "Starter packs are a decent value for beginners." });
    gearNow.push({ name: "Headphone amp or small practice amp", budget: "$30–$100", why: "Keep practice volumes manageable." });
    gearNow.push({ name: "Clip-on tuner", budget: "$10–$20", why: "Stay in tune from the start." });
    gearLater.push({ name: "Effects pedal (just a tuner pedal)", budget: "$40–$80", why: "Useful once you're playing more seriously." });
    gearSkip.push({ name: "Full pedalboard", why: "Way too early. Focus on playing first." });
  } else if (top.key === "bass_guitar") {
    gearNow.push({ name: "Bass guitar (starter)", budget: "$200–$400", why: "Bass starters are solid value for money." });
    gearNow.push({ name: "Headphone bass amp", budget: "$40–$80", why: "Bass is loud. Headphones are smart." });
    gearNow.push({ name: "Clip-on tuner", budget: "$10–$20", why: "Essential." });
    gearLater.push({ name: "Small practice amp", budget: "$80–$150", why: "For when you want to feel the low end properly." });
    gearSkip.push({ name: "Multi-effects unit", why: "Bass effects are cool but not a priority to start." });
  } else if (top.key === "drums") {
    gearNow.push({ name: "Electronic drum kit (starter)", budget: "$300–$600", why: "Noise-friendly. Surprisingly good feel now." });
    gearNow.push({ name: "Drum practice pad + sticks", budget: "$30–$60", why: "Rudiments on a pad = fast progress." });
    gearNow.push({ name: "Good headphones", budget: "$40–$100", why: "You'll wear them every session." });
    gearLater.push({ name: "Mesh head upgrade", budget: "$100–$200", why: "Better feel when you're ready." });
    gearSkip.push({ name: "Acoustic drum kit", why: "Noise realities make this a later or never decision for most beginners." });
  } else if (top.key === "ukulele") {
    gearNow.push({ name: "Concert or soprano ukulele", budget: "$60–$150", why: "Concert size is easier for most adults." });
    gearNow.push({ name: "Clip-on tuner", budget: "$10–$20", why: "Ukes go out of tune fast. Tune constantly." });
    gearLater.push({ name: "Ukulele case or bag", budget: "$20–$40", why: "Protect it for travel." });
    gearSkip.push({ name: "Baritone ukulele yet", why: "Different tuning. Learn standard first." });
  }

  // Learning route
  const learningRoute = buildLearningRoute(profile, top.key);

  // Next actions
  const nextActions = [
    {
      timeframe: "Today",
      label: `Research ${top.instrument.name} options in your budget`,
      type: "research"
    },
    {
      timeframe: "This week",
      label: profile.learning_style === "guided"
        ? "Find a local teacher or structured online course"
        : "Set up your first self-learning playlist (YouTube basics)",
      type: "learning"
    },
    {
      timeframe: "This month",
      label: "Learn 3 full songs, no matter how simple",
      type: "practice"
    }
  ];

  return {
    top_instrument: top,
    alternative_instrument: second,
    certainty,
    gear_now: gearNow,
    gear_later: gearLater,
    gear_skip: gearSkip,
    learning_route: learningRoute,
    next_actions: nextActions,
    profile_summary: buildProfileSummary(profile, top.key)
  };
}

function buildLearningRoute(profile, instrumentKey) {
  const routes = {
    self_taught: {
      label: "Self-directed path",
      description: "YouTube + tabs + apps. Start playing real songs immediately.",
      resources: [
        "YouTube: JustinGuitar (guitar) / Playground Sessions (piano) / Scott's Bass Lessons (bass)",
        "Apps: Yousician, GuitarTuna, Simply Piano",
        "Focus: 1 song at a time, no theory overload to start"
      ],
      weekly_plan: "3–4 sessions of 20–30 minutes. Focus on one song. Repeat until it sounds good."
    },
    guided: {
      label: "Structured learning path",
      description: "Teacher or formal course. Faster foundation, better technique.",
      resources: [
        "Find a local teacher for 1x/week lessons (30–45 min)",
        "Online: TakeLessons, Lessonface, or local music school",
        "Supplement with app-based practice between lessons"
      ],
      weekly_plan: "1 lesson/week + 3 practice sessions of 20–30 minutes each."
    }
  };

  const base = profile.learning_style === "guided" ? routes.guided : routes.self_taught;

  // Recording path
  const recordingPath = profile.recording_interest ? {
    label: "Recording starter path",
    items: [
      { name: "USB audio interface", budget: "$50–$100", priority: "when_ready" },
      { name: "GarageBand (Mac/iOS) or Audacity (free)", budget: "Free", priority: "now" },
      { name: "Simple condenser mic OR direct connection", budget: "$50–$80", priority: "when_ready" }
    ]
  } : null;

  return { ...base, recording_path: recordingPath };
}

function buildProfileSummary(profile, topInstrument) {
  const lines = [];
  const inst = INSTRUMENT_PROFILES[topInstrument];

  if (profile.primary_goal === "fun") lines.push("Playing for joy and expression");
  else if (profile.primary_goal === "serious_progress") lines.push("Building serious skills");

  if (profile.noise_constraints) lines.push("Quiet/apartment-friendly setup needed");
  if (profile.mobility_preference === "portable") lines.push("Portable setup preferred");
  if (profile.recording_interest) lines.push("Recording is part of the plan");
  if (profile.learning_style === "guided") lines.push("Structured learning route");
  else lines.push("Self-directed learning route");

  return {
    instrument_fit: inst ? inst.name : "Guitar",
    dimensions: lines,
    budget_label: profile.budget_range === "starter" ? "Start small, upgrade later" : "Invest in a solid base"
  };
}

// ─── CHAIN CERTAINTY ────────────────────────────────────────────────────────
export function calculateCertainty(choices) {
  const maxSteps = SIGNAL_CHAIN_STEPS.length;
  const completedSteps = choices.length;
  const baseScore = (completedSteps / maxSteps) * 100;

  // Bonus for key dimensions being decided
  let bonus = 0;
  const dims = choices.reduce((acc, c) => ({ ...acc, ...(c.dimensions || {}) }), {});
  if (dims.primary_goal && dims.primary_goal !== "undecided") bonus += 5;
  if (dims.acoustic_vs_digital && dims.acoustic_vs_digital !== "undecided") bonus += 5;
  if (dims.noise_constraints !== undefined) bonus += 5;

  return Math.min(100, Math.round(baseScore + bonus));
}