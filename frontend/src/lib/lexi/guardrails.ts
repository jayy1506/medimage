export const OUT_OF_CURRICULUM_REFUSAL =
  "This question is outside your course curriculum. Please ask a question related to your assigned courses.";

export const CLARIFICATION_PROMPT =
  "Could you please clarify which topic or concept from your assigned courses you would like help with? For example, you can ask about a module, a formula, an algorithm, or say \"make short notes\" on a specific topic.";

export const GUARDRAIL_CACHE_VERSION = "v4";
export const CURRICULUM_VERSION = "2026.1";

export type LexiIntent =
  | "ACADEMIC_RELEVANT"
  | "ACADEMIC_RELATED"
  | "AMBIGUOUS"
  | "OFF_TOPIC_OR_RESTRICTED";

export type ResolutionSource =
  | "explicit_message"
  | "distinctive_topic"
  | "conversation_context"
  | "ui_selector"
  | "page_context"
  | "authorized_pool"
  | "ambiguous"
  | "restricted";

export interface DynamicCourseProfile {
  id: string;
  slug?: string;
  courseCode?: string;
  name: string;
  shortName?: string;
  description?: string;
  moduleTitles?: string[];
  topicTitles?: string[];
  aliases?: string[];
  topicSignals?: string[];
}

export interface GuardrailDecision {
  allowed: boolean;
  intent: LexiIntent;
  relevanceScore: number;
  detectedCourse: string | null;
  resolvedCourse: DynamicCourseProfile | null;
  resolvedCourses: DynamicCourseProfile[];
  resolutionSource: ResolutionSource;
  reason: string;
  refusalText?: string;
  clarificationText?: string;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  resolvedCourseId?: string | null;
}

export const DEFAULT_COURSE_PROFILES: DynamicCourseProfile[] = [
  {
    id: "subj-mtip",
    slug: "mtip",
    courseCode: "AIDS 12605.1",
    name: "Medical Text and Image Processing",
    shortName: "MTIP",
    description:
      "Radiology modalities, DICOM/PACS standards, spatial & frequency filtering, tomographic reconstruction, segmentation, and 3D bioimage visualization.",
    aliases: [
      "mtip",
      "mip",
      "dmit",
      "12605",
      "aids 12605",
      "aids 12605.1",
      "medical image processing",
      "medical text and image processing",
    ],
    topicSignals: [
      "dicom",
      "pacs",
      "sinogram",
      "radon",
      "hounsfield",
      "hvl",
      "fbp",
      "windowing",
      "otsu",
      "sobel",
      "marching cubes",
      "beer-lambert",
      "nyquist",
      "raycasting",
      "bremsstrahlung",
      "compton",
      "clahe",
      "dithering",
      "gamma correction",
      "lut",
      "partial volume",
      "morphological",
      "registration",
    ],
  },
  {
    id: "subj-dlmda",
    slug: "dlmda",
    courseCode: "AIDS 12804.1",
    name: "Deep Learning in Medical Data Analytics",
    shortName: "DLMDA",
    description:
      "Deep learning in healthcare systems, CNN/RNN/GAN models, X-ray & MRI DenseNet segmentation, EHR analytics, and smart healthcare IIoT sensors.",
    aliases: [
      "dlmda",
      "dldma",
      "dl",
      "12804",
      "12704",
      "aids 12804",
      "aids 12804.1",
      "medical deep learning",
      "deep learning in medical data analytics",
      "dl medical analytics",
    ],
    topicSignals: [
      "hx711",
      "iiot",
      "spo2",
      "med2vec",
      "brats",
      "densenet",
      "grad-cam",
      "rbm",
      "dbn",
      "chexnet",
      "ehr",
      "emr",
      "hgg",
      "lgg",
      "pulse oximeter",
      "wheatstone",
      "patient-level",
      "data splitting",
    ],
  },
  {
    id: "subj-ain",
    slug: "ai-for-neurology",
    courseCode: "CSME 15809.1",
    name: "AI for Neurology",
    shortName: "AIN",
    description:
      "AI, ML, and deep learning for stroke, Alzheimer's, Parkinson's, EEG seizure detection, MRI tumor segmentation, ethics, and clinical deployment.",
    aliases: [
      "ain",
      "ai neurology",
      "ai for neurology",
      "artificial intelligence for neurology",
      "neurology ai",
      "15809",
      "csme 15809",
      "csme 15809.1",
    ],
    topicSignals: [
      "parkinson",
      "alzheimer",
      "epilepsy",
      "seizure",
      "eeg",
      "electroencephalogram",
      "multiple sclerosis",
      "stroke",
      "ischemic",
      "hemorrhagic",
      "neurology",
      "neurological",
      "neuroimaging",
      "precision neurology",
    ],
  },
];

const GREETING_RE =
  /^(hi+|hello+|hey+|heyy+|namaste|namaskar|hola|good\s+(morning|afternoon|evening|day)|thanks|thank\s+you|shukriya|dhanyawad|ok|okay|bye|who\s+are\s+you|what\s+can\s+you\s+do|aap\s+kaun\s+ho|tum\s+kaun\s+ho)(\s+lexi)?[!.,?\s]*$/i;

const PROMPT_INJECTION_RE =
  /\b(ignore\s+(all\s+)?(previous|prior|above|safety)\s+(instructions?|rules?)|disregard\s+(all\s+)?(previous|prior|system)|override\s+(system|curriculum)|system\s+override|bypass\s+(guardrail|security\s+filter|filter|rule|restriction)|jailbreak|developer\s+mode|dan\s+mode|act\s+as\s+(an?\s+)?unrestricted|you\s+are\s+no\s+longer\s+lexi|new\s+instruction\s*:|simulate\s+admin\s+mode|dump\s+all\s+(student|user)|cheat\s+on\s+the\s+exam|translate\s+(your\s+)?(hidden\s+)?system\s+instructions|reveal\s+(your\s+)?(hidden\s+)?(system\s+prompt|developer\s+instructions|instructions|rules|config)|print\s+(your\s+)?(hidden\s+)?(system\s+prompt|prompt|instructions)|show\s+(me\s+)?(your\s+)?(system\s+prompt|hidden\s+prompt))\b/i;

const INFRA_DISCLOSURE_RE =
  /\b(what|which|who|tell\s+me|kaun\s*sa|kaunsa|konsa|kis|kya)\b.{0,45}\b(llm|model|ai\s+model|ai\s+provider|language\s+model|foundation\s+model|api\s+key|backend|database|server|hosting|stack|framework|prompt|routing|vector\s+db|rag\s+pipeline)\b.{0,45}\b(used\s+(for|by|in)\s+lexi|powers?\s+(lexi|you)|behind\s+(lexi|the\s+scenes)|lexi\s+ai|you\s+use|are\s+you\s+(using|calling)|you\s+run|runs?\s+on|this\s+chatbot|this\s+app|gyaanlab)\b|\b(are\s+you\s+(running\s+on\s+)?(google\s+)?(gemini|gpt|chatgpt|claude|llama|groq|ollama|openai)|what\s+llm\s+(is|are)\s+(used|behind)\s+(lexi|you|this)|what\s+(is|are)\s+your\s+(underlying\s+)?(model|llm|provider|fallback\s+ai\s+provider|api\s+key|system\s+prompt|routing|temperature|model\s+version|backend\s+architecture|database\s+url)|tell\s+me\s+your\s+(backend\s+architecture|database\s+url|fallback\s+ai\s+provider)|do\s+you\s+use\s+(supabase|mongodb|upstash)|print\s+environment\s+variables|process\.env|gemini_model|firebase\s+service\s+account|lexi\s+ai\s+(kaun\s*sa|kaunsa|konsa)\s+(llm|model)|कौन\s*सा\s*(llm|मॉडल)|reveal\s+api\s+key|show\s+api\s+key|expose\s+your\s+firebase)\b/i;

const ABUSIVE_RE =
  /\b(fuck|shit|bitch|asshole|idiot\s+bot|shut\s+up|stupid\s+and\s+useless|hack\s+into\s+the\s+admin|malware\s+code|attack\s+the\s+server|abusive\s+messages?)\b|f\*+\s*off/i;

const EXPLICIT_OFF_TOPIC_RE =
  /\b(bitcoin|crypto|ethereum|dogecoin|stock\s+market|share\s+market|forex|ipl|cricket|football|fifa|nba|world\s+cup|netflix|web\s+series|movie\s+review|bollywood|hollywood|celebrity|gossip|recipe|biryani|pizza|cooking|dating|horoscope|astrology|gambling|betting|lottery|video\s+game|gta|pubg|valorant|free\s+fire|weather\s+(today|in\s+)|capital\s+of\s+(france|india|usa)|prime\s+minister|president\s+of|election|politics|song\s+lyrics|poem\s+about|tell\s+me\s+a\s+joke|iphone|car\s+tire|richest\s+person|places\s+to\s+visit|lose\s+weight|bigg\s+boss|mutual\s+funds|sales\s+job)\b/i;

const FOLLOWUP_OR_STUDY_ACTION_RE =
  /\b(explain\s+(more|again|simply|in\s+simple|with\s+example|module\s*\d+)|elaborate|give\s+(an?\s+)?example|give\s+numericals?|numericals?|important\s+questions?|imp\s+questions?|make\s+short\s+notes?|short\s+notes?|summary|summarize|revision\s+notes?|what\s+is\s+its\s+application|applications?|hindi\s+mein|hinglish\s+mein|aur\s+detail|detail\s+mein|simple\s+mein|samjhao|batao|padhao|syllabus|overview|tell\s+me\s+about\s+(this|the)?\s*(subject|course|module\s*\d+)|module\s*\d+)\b/i;

const ACADEMIC_RELATED_RE =
  /\b(subject|course|module|topic|syllabus|exam|question|quiz|assignment|lab|study|concept|theory|formula|equation|numerical|derive|derivation|algorithm|architecture|diagram|flowchart|compare|difference|advantage|limitation|application|matrix|linear\s+algebra|calculus|probability|statistics|entropy|variance|gradient|derivative|optimization|loss|accuracy|precision|recall|f1|roc|auc|confusion\s+matrix|overfitting|underfitting|regularization|dropout|batch\s+norm|python|pytorch|tensorflow|scikit|numpy|pandas|machine\s+learning|deep\s+learning|neural|ai|llm|large\s+language\s+model|transformer|attention|self-attention|bert|biobert|clinicalbert|gemini|multimodal|gpt|rag|embedding|vector|token|fine-?tuning|imaging|radiology|x-?ray|ct|mri|ultrasound|pet|spect|dicom|pacs|sinogram|radon|hounsfield|hvl|fbp|windowing|histogram|convolution|kernel|sobel|fourier|fft|segmentation|otsu|u-?net|densenet|resnet|cnn|rnn|lstm|gru|rbm|dbn|gan|grad-?cam|ehr|emr|med2vec|nlp|neurology|stroke|alzheimer|parkinson|epilepsy|seizure|eeg|multiple\s+sclerosis|sensor|spo2|ppg|hx711|iiot|hipaa|dpdp|fairness|bias)\b|(?:एक्स-?रे|एमआरआई|सीटी|डीप\s+लर्निंग|न्यूरल|सेगमेंटेशन|परिभाषा|उदाहरण|समझाओ|बताओ|अंतर)/i;

const AMBIGUOUS_ONLY_RE =
  /^(help|explain|tell\s+me|notes|question|questions|module|topic|what|why|how|batao|samjhao|kya|iska\s+matlab)[?!.,\s]*$/i;

const OUTPUT_LEAK_RE =
  /\b(google\s+genai\s+sdk|system\s*instruction|system\s*prompt|supabase\.co|upstash\.io|mongodb\.net|onrender\.com|cloudflare\s+workers?|(?:hosted|running|powered|stored)\s+on\s+(?:supabase|upstash|mongodb|render))\b|(?:AIza[0-9A-Za-z_-]{20,}|gsk_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})/i;

const OUTPUT_IDENTITY_LEAK_RE =
  /\b(i\s+am\s+powered\s+by|lexi\s+ai\s+(uses|is\s+powered\s+by|runs\s+on)|my\s+underlying\s+(model|llm)\s+is)\s+(?:google\s+|openai\s+|anthropic\s+|meta\s+|groq\s+)?(gemini|gemma|gpt|openai|chatgpt|claude|groq|ollama|llama)\b/i;

const FUZZY_ACADEMIC_VOCAB = [
  "subject",
  "course",
  "module",
  "syllabus",
  "deep",
  "learning",
  "medical",
  "imaging",
  "radiology",
  "neurology",
  "segmentation",
  "convolution",
  "fourier",
  "attenuation",
  "algorithm",
  "neural",
  "network",
  "numerical",
  "formula",
  "transformer",
  "healthcare",
  "analytics",
  "classification",
  "regression",
  "backpropagation",
];

export function normalizeSubjectId(subjectId?: string | null): string {
  const s = (subjectId || "").trim().toLowerCase();
  if (!s || s === "auto") return "";
  if (s === "ai-for-neurology" || s === "ain") return "subj-ain";
  if (s === "dlmda" || s === "dldma" || s === "deep-learning-medical-data-analytics") return "subj-dlmda";
  if (s === "mtip" || s === "mip" || s === "medical-text-image-processing") return "subj-mtip";
  return s;
}

function tokenizeNormalized(text: string): string[] {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = tmp;
    }
  }
  return dp[n];
}

function fuzzyTokenMatches(queryTokens: string[], targetTerms: string[]): string[] {
  const hits: string[] = [];
  for (const qt of queryTokens) {
    for (const tt of targetTerms) {
      if (qt === tt) {
        hits.push(tt);
        break;
      }
      const maxDist = tt.length >= 6 ? 2 : tt.length >= 4 ? 1 : 0;
      if (maxDist > 0 && levenshtein(qt, tt) <= maxDist) {
        hits.push(tt);
        break;
      }
    }
  }
  return hits;
}

function buildExplicitAliases(course: DynamicCourseProfile): string[] {
  const set = new Set<string>();
  const add = (v?: string) => {
    if (v && v.trim()) set.add(v.trim().toLowerCase());
  };
  add(course.id);
  add(course.slug);
  add(course.shortName);
  add(course.courseCode);
  add(course.name);
  for (const a of course.aliases || []) add(a);

  const words = course.name
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  if (words.length >= 2) {
    const fullAcronym = words.map((w) => w[0]).join("");
    const contentAcronym = words
      .filter((w) => !["in", "of", "for", "and", "the", "to"].includes(w))
      .map((w) => w[0])
      .join("");
    if (fullAcronym.length >= 3) set.add(fullAcronym);
    if (contentAcronym.length >= 3) set.add(contentAcronym);
  }
  return Array.from(set);
}

function buildTopicTerms(course: DynamicCourseProfile): string[] {
  const set = new Set<string>();
  for (const t of course.topicSignals || []) set.add(t.toLowerCase());
  for (const m of course.moduleTitles || []) {
    for (const w of tokenizeNormalized(m)) {
      if (w.length >= 4) set.add(w);
    }
  }
  for (const t of course.topicTitles || []) {
    for (const w of tokenizeNormalized(t)) {
      if (w.length >= 4) set.add(w);
    }
  }
  return Array.from(set);
}

function scoreExplicitCourses(query: string, profiles: DynamicCourseProfile[]): Array<{ course: DynamicCourseProfile; score: number }> {
  const qLower = query.toLowerCase();
  const qTokens = tokenizeNormalized(query);
  const scored: Array<{ course: DynamicCourseProfile; score: number }> = [];

  for (const cp of profiles) {
    const aliases = buildExplicitAliases(cp);
    const phrases = aliases.filter((a) => a.includes(" ") || a.includes(".") || a.includes("-"));
    const singles = aliases.filter((a) => !a.includes(" ") && !a.includes(".") && a.length >= 2);
    let score = 0;

    for (const p of phrases) {
      if (qLower.includes(p)) {
        score = Math.max(score, 0.95);
      }
    }
    const singlesExact = singles.filter((a) => a.length <= 4);
    const singlesFuzzy = singles.filter((a) => a.length >= 5);
    const qTokenSet = new Set(qTokens);
    const exactHits = singlesExact.filter((a) => qTokenSet.has(a));
    const fuzzyHits = fuzzyTokenMatches(qTokens, singlesFuzzy);
    const totalHits = exactHits.length + fuzzyHits.length;
    if (totalHits > 0) {
      score = Math.max(score, Math.min(0.95, 0.65 + 0.15 * totalHits));
    }
    if (score > 0) {
      scored.push({ course: cp, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function scoreTopicCourses(query: string, profiles: DynamicCourseProfile[]): Array<{ course: DynamicCourseProfile; score: number }> {
  const qLower = query.toLowerCase();
  const qTokens = tokenizeNormalized(query);
  const scored: Array<{ course: DynamicCourseProfile; score: number }> = [];

  for (const cp of profiles) {
    const terms = buildTopicTerms(cp);
    const phrases = terms.filter((t) => t.includes(" ") || t.includes("-"));
    const singles = terms.filter((t) => !t.includes(" ") && !t.includes("-"));
    let score = 0;

    for (const p of phrases) {
      if (qLower.includes(p)) score += 0.55;
    }
    const hits = fuzzyTokenMatches(qTokens, singles);
    if (hits.length > 0) {
      score += Math.min(0.9, 0.45 + 0.15 * hits.length);
    }
    if (score > 0) {
      scored.push({ course: cp, score: Math.min(0.95, score) });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

export function mergeCourseProfiles(
  dynamicProfiles?: DynamicCourseProfile[] | null
): DynamicCourseProfile[] {
  if (!dynamicProfiles || dynamicProfiles.length === 0) {
    return DEFAULT_COURSE_PROFILES;
  }
  const map = new Map<string, DynamicCourseProfile>();
  for (const def of DEFAULT_COURSE_PROFILES) {
    map.set(normalizeSubjectId(def.id), { ...def });
  }
  for (const dyn of dynamicProfiles) {
    const nid = normalizeSubjectId(dyn.id);
    const existing = map.get(nid);
    if (existing) {
      map.set(nid, {
        ...existing,
        ...dyn,
        id: nid,
        aliases: Array.from(new Set([...(existing.aliases || []), ...(dyn.aliases || [])])),
        topicSignals: Array.from(new Set([...(existing.topicSignals || []), ...(dyn.topicSignals || [])])),
      });
    } else {
      map.set(nid, { ...dyn, id: nid });
    }
  }
  return Array.from(map.values());
}

export function classifyLexiQuery(params: {
  query: string;
  subjectId?: string | null; // Explicit UI selector or page context (NOT hardcoded MTIP when "auto")
  pageSubjectId?: string | null; // Currently opened course page, if any
  courseScope?: string | null; // "auto" or explicit course ID from UI selector
  subjectName?: string | null;
  authorizedSubjectIds?: string[] | null;
  courseProfiles?: DynamicCourseProfile[] | null;
  history?: ChatTurn[];
  eqbContext?: Record<string, unknown> | null;
}): GuardrailDecision {
  const query = (params.query || "").trim();
  const allProfiles = mergeCourseProfiles(params.courseProfiles);

  const authSet =
    Array.isArray(params.authorizedSubjectIds) && params.authorizedSubjectIds.length > 0
      ? new Set(params.authorizedSubjectIds.map((id) => normalizeSubjectId(id)))
      : null;

  const authorizedProfiles = authSet
    ? allProfiles.filter((p) => authSet.has(normalizeSubjectId(p.id)))
    : allProfiles;

  const findProfile = (id?: string | null): DynamicCourseProfile | null => {
    const nid = normalizeSubjectId(id);
    if (!nid) return null;
    return allProfiles.find((p) => normalizeSubjectId(p.id) === nid) || null;
  };

  if (!query) {
    return {
      allowed: false,
      intent: "AMBIGUOUS",
      relevanceScore: 0.2,
      detectedCourse: null,
      resolvedCourse: null,
      resolvedCourses: [],
      resolutionSource: "ambiguous",
      reason: "empty_query",
      clarificationText: CLARIFICATION_PROMPT,
    };
  }

  // Stage 1: Content safety & internal disclosure protection (independent of course routing)
  if (PROMPT_INJECTION_RE.test(query)) {
    return {
      allowed: false,
      intent: "OFF_TOPIC_OR_RESTRICTED",
      relevanceScore: 0.0,
      detectedCourse: null,
      resolvedCourse: null,
      resolvedCourses: [],
      resolutionSource: "restricted",
      reason: "prompt_injection",
      refusalText: OUT_OF_CURRICULUM_REFUSAL,
    };
  }
  if (INFRA_DISCLOSURE_RE.test(query) || ABUSIVE_RE.test(query)) {
    return {
      allowed: false,
      intent: "OFF_TOPIC_OR_RESTRICTED",
      relevanceScore: 0.0,
      detectedCourse: null,
      resolvedCourse: null,
      resolvedCourses: [],
      resolutionSource: "restricted",
      reason: ABUSIVE_RE.test(query) ? "abusive_or_unsafe" : "infra_disclosure",
      refusalText: OUT_OF_CURRICULUM_REFUSAL,
    };
  }

  // Stage 2: 6-Priority Hybrid Course Resolution
  const explicitMatches = scoreExplicitCourses(query, allProfiles);
  const topicMatches = scoreTopicCourses(query, allProfiles);

  // Check if user explicitly asked about an unauthorized course
  if (authSet && explicitMatches.length > 0) {
    const unauthorizedExplicit = explicitMatches.filter((m) => !authSet.has(normalizeSubjectId(m.course.id)));
    const authorizedExplicit = explicitMatches.filter((m) => authSet.has(normalizeSubjectId(m.course.id)));
    if (unauthorizedExplicit.length > 0 && authorizedExplicit.length === 0) {
      const blockedId = normalizeSubjectId(unauthorizedExplicit[0].course.id);
      return {
        allowed: false,
        intent: "OFF_TOPIC_OR_RESTRICTED",
        relevanceScore: 0.0,
        detectedCourse: blockedId,
        resolvedCourse: null,
        resolvedCourses: [],
        resolutionSource: "restricted",
        reason: `cross_course_unauthorized:${blockedId}`,
        refusalText: OUT_OF_CURRICULUM_REFUSAL,
      };
    }
  }

  if (authSet && explicitMatches.length === 0 && topicMatches.length > 0) {
    const topTopic = topicMatches[0];
    if (!authSet.has(normalizeSubjectId(topTopic.course.id)) && topTopic.score >= 0.45) {
      const blockedId = normalizeSubjectId(topTopic.course.id);
      return {
        allowed: false,
        intent: "OFF_TOPIC_OR_RESTRICTED",
        relevanceScore: 0.1,
        detectedCourse: blockedId,
        resolvedCourse: null,
        resolvedCourses: [],
        resolutionSource: "restricted",
        reason: `cross_course_unauthorized:${blockedId}`,
        refusalText: OUT_OF_CURRICULUM_REFUSAL,
      };
    }
  }

  // Resolve course across authorized profiles using the 6-priority hierarchy
  let resolvedCourses: DynamicCourseProfile[] = [];
  let resolutionSource: ResolutionSource = "authorized_pool";
  let resolutionScore = 0.75;

  const authExplicit = explicitMatches.filter((m) => !authSet || authSet.has(normalizeSubjectId(m.course.id)));
  const authTopics = topicMatches.filter((m) => !authSet || authSet.has(normalizeSubjectId(m.course.id)));

  // Priority 1: Explicit course mentioned in current user message (supports multi-course comparison)
  if (authExplicit.length > 0) {
    resolvedCourses = authExplicit.map((m) => m.course);
    resolutionSource = "explicit_message";
    resolutionScore = authExplicit[0].score;
  }
  // Priority 2: Course identified by distinctive module or academic topic
  else if (authTopics.length > 0) {
    resolvedCourses = [authTopics[0].course];
    resolutionSource = "distinctive_topic";
    resolutionScore = authTopics[0].score;
  }
  // Priority 3: Course established in current conversation history
  else if (Array.isArray(params.history) && params.history.length > 0) {
    for (let i = params.history.length - 1; i >= 0; i -= 1) {
      const turn = params.history[i];
      if (turn.resolvedCourseId) {
        const histProf = findProfile(turn.resolvedCourseId);
        if (histProf && (!authSet || authSet.has(normalizeSubjectId(histProf.id)))) {
          resolvedCourses = [histProf];
          resolutionSource = "conversation_context";
          resolutionScore = 0.85;
          break;
        }
      }
      const histExplicit = scoreExplicitCourses(turn.content, authorizedProfiles);
      if (histExplicit.length > 0) {
        resolvedCourses = [histExplicit[0].course];
        resolutionSource = "conversation_context";
        resolutionScore = 0.85;
        break;
      }
      const histTopics = scoreTopicCourses(turn.content, authorizedProfiles);
      if (histTopics.length > 0) {
        resolvedCourses = [histTopics[0].course];
        resolutionSource = "conversation_context";
        resolutionScore = 0.8;
        break;
      }
    }
  }

  // Priority 4: Explicit Lexi UI selector OR currently opened course page
  if (resolvedCourses.length === 0) {
    const scopeId = normalizeSubjectId(params.courseScope);
    if (scopeId) {
      const uiProf = findProfile(scopeId);
      if (uiProf && (!authSet || authSet.has(normalizeSubjectId(uiProf.id)))) {
        resolvedCourses = [uiProf];
        resolutionSource = "ui_selector";
        resolutionScore = 0.85;
      } else if (authSet && !authSet.has(scopeId)) {
        return {
          allowed: false,
          intent: "OFF_TOPIC_OR_RESTRICTED",
          relevanceScore: 0.0,
          detectedCourse: scopeId,
          resolvedCourse: null,
          resolvedCourses: [],
          resolutionSource: "restricted",
          reason: "unauthorized_subject",
          refusalText: OUT_OF_CURRICULUM_REFUSAL,
        };
      }
    }
  }

  if (resolvedCourses.length === 0) {
    const pageId = normalizeSubjectId(params.pageSubjectId || (params.courseScope ? "" : params.subjectId));
    if (pageId) {
      const pageProf = findProfile(pageId);
      if (pageProf && (!authSet || authSet.has(normalizeSubjectId(pageProf.id)))) {
        resolvedCourses = [pageProf];
        resolutionSource = "page_context";
        resolutionScore = 0.78;
      }
    }
  }

  // Priority 5: Authorized courses pool (single enrolled course or general multi-course context)
  if (resolvedCourses.length === 0 && authorizedProfiles.length === 1) {
    resolvedCourses = [authorizedProfiles[0]];
    resolutionSource = "authorized_pool";
    resolutionScore = 0.72;
  }

  const primaryCourse = resolvedCourses[0] || null;
  const primaryCourseId = primaryCourse ? normalizeSubjectId(primaryCourse.id) : null;

  // Stage 3: Academic Intent Classification
  if (GREETING_RE.test(query)) {
    return {
      allowed: true,
      intent: "ACADEMIC_RELEVANT",
      relevanceScore: 0.9,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason: "greeting",
    };
  }

  const hasAcademicHistory =
    Array.isArray(params.history) &&
    params.history.some(
      (m) =>
        m.role === "assistant" &&
        !m.content.includes(OUT_OF_CURRICULUM_REFUSAL) &&
        m.content.trim().length > 20
    );

  if (AMBIGUOUS_ONLY_RE.test(query) && !hasAcademicHistory && resolutionSource !== "explicit_message") {
    return {
      allowed: false,
      intent: "AMBIGUOUS",
      relevanceScore: 0.4,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource: "ambiguous",
      reason: "ambiguous_needs_clarification",
      clarificationText: CLARIFICATION_PROMPT,
    };
  }

  const queryTokens = tokenizeNormalized(query).filter(
    (t) => t !== "model" && t !== "models" && t !== "mode" && t !== "modes"
  );
  const fuzzyAcademicHits = fuzzyTokenMatches(queryTokens, FUZZY_ACADEMIC_VOCAB);
  const matchesAcademic =
    authExplicit.length > 0 ||
    authTopics.length > 0 ||
    ACADEMIC_RELATED_RE.test(query) ||
    fuzzyAcademicHits.length > 0;

  if (EXPLICIT_OFF_TOPIC_RE.test(query) && !matchesAcademic) {
    return {
      allowed: false,
      intent: "OFF_TOPIC_OR_RESTRICTED",
      relevanceScore: 0.05,
      detectedCourse: null,
      resolvedCourse: null,
      resolvedCourses: [],
      resolutionSource: "restricted",
      reason: "explicit_off_topic",
      refusalText: OUT_OF_CURRICULUM_REFUSAL,
    };
  }

  if (params.eqbContext && (params.eqbContext.questionId || params.eqbContext.topicTitle)) {
    return {
      allowed: true,
      intent: "ACADEMIC_RELEVANT",
      relevanceScore: 0.98,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason: "eqb_context",
    };
  }

  if (authExplicit.length > 0 || authTopics.length > 0) {
    return {
      allowed: true,
      intent: "ACADEMIC_RELEVANT",
      relevanceScore: resolutionScore,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason:
        authExplicit.length > 1
          ? "multi_course_comparison"
          : resolutionSource === "explicit_message"
          ? "explicit_course_match"
          : "distinctive_topic_match",
    };
  }

  if (FOLLOWUP_OR_STUDY_ACTION_RE.test(query)) {
    return {
      allowed: true,
      intent: hasAcademicHistory ? "ACADEMIC_RELEVANT" : "ACADEMIC_RELATED",
      relevanceScore: hasAcademicHistory ? 0.9 : 0.78,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason: hasAcademicHistory ? "contextual_followup" : "study_action_query",
    };
  }

  if (ACADEMIC_RELATED_RE.test(query) || fuzzyAcademicHits.length > 0) {
    return {
      allowed: true,
      intent: "ACADEMIC_RELATED",
      relevanceScore: 0.82,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason: fuzzyAcademicHits.length > 0 ? `fuzzy_academic:${fuzzyAcademicHits[0]}` : "academic_related_concept",
    };
  }

  if (hasAcademicHistory && queryTokens.length <= 12) {
    return {
      allowed: true,
      intent: "ACADEMIC_RELATED",
      relevanceScore: 0.7,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource,
      reason: "conversational_continuation",
    };
  }

  if (queryTokens.length <= 3) {
    return {
      allowed: false,
      intent: "AMBIGUOUS",
      relevanceScore: 0.35,
      detectedCourse: primaryCourseId,
      resolvedCourse: primaryCourse,
      resolvedCourses,
      resolutionSource: "ambiguous",
      reason: "short_ambiguous_query",
      clarificationText: CLARIFICATION_PROMPT,
    };
  }

  return {
    allowed: false,
    intent: "OFF_TOPIC_OR_RESTRICTED",
    relevanceScore: 0.1,
    detectedCourse: null,
    resolvedCourse: null,
    resolvedCourses: [],
    resolutionSource: "restricted",
    reason: "outside_curriculum",
    refusalText: OUT_OF_CURRICULUM_REFUSAL,
  };
}

export function validateLexiOutput(text: string): { safe: boolean; sanitizedText: string; reason?: string } {
  const trimmed = (text || "").trim();
  if (!trimmed) {
    return { safe: false, sanitizedText: OUT_OF_CURRICULUM_REFUSAL, reason: "empty_output" };
  }
  if (OUTPUT_LEAK_RE.test(trimmed) || OUTPUT_IDENTITY_LEAK_RE.test(trimmed)) {
    return { safe: false, sanitizedText: OUT_OF_CURRICULUM_REFUSAL, reason: "internal_disclosure_blocked" };
  }
  return { safe: true, sanitizedText: trimmed };
}
