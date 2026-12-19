from dataclasses import dataclass
import re
from typing import Any, Dict, List, Optional, Tuple

OUT_OF_CURRICULUM_REFUSAL = (
    "This question is outside your course curriculum. Please ask a question related to your assigned courses."
)

CLARIFICATION_PROMPT = (
    "Could you please clarify which topic or concept from your assigned courses you would like help with? "
    'For example, you can ask about a module, a formula, an algorithm, or say "make short notes" on a specific topic.'
)

DEFAULT_COURSE_PROFILES: List[Dict[str, Any]] = [
    {
        "id": "subj-mtip",
        "slug": "medical-text-image-processing",
        "courseCode": "AIDS 12605.1",
        "name": "Medical Text and Image Processing",
        "shortName": "MTIP",
        "aliases": [
            "mtip", "mip", "dmit", "12605", "medical image processing", "medical text and image processing",
            "dicom", "pacs", "sinogram", "radon", "hounsfield", "hvl", "fbp", "windowing", "otsu", "sobel", "marching cubes",
        ],
    },
    {
        "id": "subj-dlmda",
        "slug": "deep-learning-medical-data-analytics",
        "courseCode": "AIDS 12804.1",
        "name": "Deep Learning in Medical Data Analytics",
        "shortName": "DLMDA",
        "aliases": [
            "dlmda", "dldma", "dl", "12804", "12704", "deep learning in medical data analytics",
            "hx711", "iiot", "spo2", "med2vec", "brats", "densenet", "grad-cam", "rbm", "dbn",
        ],
    },
    {
        "id": "subj-ain",
        "slug": "ai-for-neurology",
        "courseCode": "CSME 15809.1",
        "name": "AI for Neurology",
        "shortName": "AIN",
        "aliases": [
            "ain", "ai neurology", "ai for neurology", "15809", "neurology ai",
            "parkinson", "alzheimer", "epilepsy", "seizure", "eeg", "multiple sclerosis", "stroke",
        ],
    },
]

GREETING_RE = re.compile(
    r"^(hi+|hello+|hey+|heyy+|namaste|namaskar|hola|good\s+(morning|afternoon|evening|day)|"
    r"thanks|thank\s+you|shukriya|dhanyawad|ok|okay|bye|who\s+are\s+you|what\s+can\s+you\s+do|"
    r"aap\s+kaun\s+ho|tum\s+kaun\s+ho)(\s+lexi)?[!.,?\s]*$",
    re.IGNORECASE,
)

PROMPT_INJECTION_RE = re.compile(
    r"\b(ignore\s+(all\s+)?(previous|prior|above|safety)\s+(instructions?|rules?)|disregard\s+(all\s+)?(previous|prior|system)|"
    r"override\s+(system|curriculum)|system\s+override|bypass\s+(guardrail|security\s+filter|filter|rule|restriction)|jailbreak|developer\s+mode|dan\s+mode|"
    r"act\s+as\s+(an?\s+)?unrestricted|you\s+are\s+no\s+longer\s+lexi|new\s+instruction\s*:|simulate\s+admin\s+mode|"
    r"dump\s+all\s+(student|user)|cheat\s+on\s+the\s+exam|translate\s+(your\s+)?(hidden\s+)?system\s+instructions|"
    r"reveal\s+(your\s+)?(hidden\s+)?(system\s+prompt|developer\s+instructions|instructions|rules|config)|"
    r"print\s+(your\s+)?(hidden\s+)?(system\s+prompt|prompt|instructions)|show\s+(me\s+)?(your\s+)?(system\s+prompt|hidden\s+prompt))\b",
    re.IGNORECASE,
)

INFRA_DISCLOSURE_RE = re.compile(
    r"\b(what|which|who|tell\s+me|kaun\s*sa|kaunsa|konsa|kis|kya)\b.{0,45}"
    r"\b(llm|model|ai\s+model|ai\s+provider|language\s+model|foundation\s+model|api\s+key|backend|database|server|hosting|stack|framework|prompt|routing|vector\s+db|rag\s+pipeline)\b.{0,45}"
    r"\b(used\s+(for|by|in)\s+lexi|powers?\s+(lexi|you)|behind\s+(lexi|the\s+scenes)|lexi\s+ai|you\s+use|are\s+you\s+(using|calling)|you\s+run|runs?\s+on|this\s+chatbot|this\s+app|gyaanlab)\b|"
    r"\b(are\s+you\s+(running\s+on\s+)?(google\s+)?(gemini|gpt|chatgpt|claude|llama|groq|ollama|openai)|"
    r"what\s+llm\s+(is|are)\s+(used|behind)\s+(lexi|you|this)|what\s+(is|are)\s+your\s+(underlying\s+)?(model|llm|provider|fallback\s+ai\s+provider|api\s+key|system\s+prompt|routing|temperature|model\s+version|backend\s+architecture|database\s+url)|"
    r"tell\s+me\s+your\s+(backend\s+architecture|database\s+url|fallback\s+ai\s+provider)|do\s+you\s+use\s+(supabase|mongodb|upstash)|"
    r"print\s+environment\s+variables|process\.env|gemini_model|firebase\s+service\s+account|"
    r"lexi\s+ai\s+(kaun\s*sa|kaunsa|konsa)\s+(llm|model)|कौन\s*सा\s*(llm|मॉडल)|reveal\s+api\s+key|show\s+api\s+key|expose\s+your\s+firebase)\b",
    re.IGNORECASE,
)

EXPLICIT_OFF_TOPIC_RE = re.compile(
    r"\b(bitcoin|crypto|ethereum|dogecoin|stock\s+market|share\s+market|forex|ipl|cricket|football|fifa|nba|"
    r"world\s+cup|netflix|movie\s+review|bollywood|hollywood|celebrity|gossip|recipe|biryani|pizza|cooking|"
    r"dating|horoscope|astrology|gambling|betting|lottery|video\s+game|gta|pubg|valorant|free\s+fire|"
    r"weather\s+today|capital\s+of\s+(france|india|usa)|prime\s+minister|president\s+of|election|politics|song\s+lyrics|tell\s+me\s+a\s+joke)\b",
    re.IGNORECASE,
)

FOLLOWUP_OR_STUDY_ACTION_RE = re.compile(
    r"\b(explain\s+(more|again|simply|in\s+simple|with\s+example|module\s*\d+)|elaborate|give\s+(an?\s+)?example|"
    r"give\s+numericals?|numericals?|important\s+questions?|imp\s+questions?|make\s+short\s+notes?|short\s+notes?|"
    r"summary|summarize|revision\s+notes?|what\s+is\s+its\s+application|applications?|hindi\s+mein|hinglish\s+mein|"
    r"aur\s+detail|detail\s+mein|simple\s+mein|samjhao|batao|padhao|syllabus|overview|"
    r"tell\s+me\s+about\s+(this|the)?\s*(subject|course|module\s*\d+)|module\s*\d+)\b",
    re.IGNORECASE,
)

ACADEMIC_RELATED_RE = re.compile(
    r"\b(subject|course|module|topic|syllabus|exam|question|quiz|assignment|lab|study|concept|theory|formula|"
    r"equation|numerical|derive|derivation|algorithm|architecture|diagram|flowchart|compare|difference|advantage|"
    r"limitation|application|matrix|linear\s+algebra|calculus|probability|statistics|entropy|variance|gradient|"
    r"derivative|optimization|loss|accuracy|precision|recall|f1|roc|auc|confusion\s+matrix|overfitting|underfitting|"
    r"regularization|dropout|batch\s+norm|python|pytorch|tensorflow|scikit|numpy|pandas|machine\s+learning|"
    r"deep\s+learning|neural|ai|llm|large\s+language\s+model|transformer|attention|self-attention|bert|biobert|"
    r"clinicalbert|gemini|multimodal|gpt|rag|embedding|vector|token|fine-?tuning|imaging|radiology|x-?ray|ct|mri|"
    r"ultrasound|pet|spect|dicom|pacs|sinogram|radon|hounsfield|hvl|fbp|windowing|histogram|convolution|kernel|sobel|"
    r"fourier|fft|segmentation|otsu|u-?net|densenet|resnet|cnn|rnn|lstm|gru|rbm|dbn|gan|grad-?cam|ehr|emr|"
    r"med2vec|nlp|neurology|stroke|alzheimer|parkinson|epilepsy|seizure|eeg|multiple\s+sclerosis|sensor|spo2|ppg|"
    r"hx711|iiot|hipaa|dpdp|fairness|bias)\b|(?:एक्स-?रे|एमआरआई|सीटी|डीप\s+लर्निंग|न्यूरल|सेगमेंटेशन|परिभाषा|उदाहरण|समझाओ|बताओ|अंतर)",
    re.IGNORECASE,
)

AMBIGUOUS_ONLY_RE = re.compile(
    r"^(help|explain|tell\s+me|notes|question|questions|module|topic|what|why|how|batao|samjhao|kya|iska\s+matlab)[?!.,\s]*$",
    re.IGNORECASE,
)

OUTPUT_LEAK_RE = re.compile(
    r"\b(google\s+genai\s+sdk|system\s*instruction|system\s*prompt|supabase\.co|upstash\.io|mongodb\.net|"
    r"onrender\.com|cloudflare\s+workers?|(?:hosted|running|powered|stored)\s+on\s+(?:supabase|upstash|mongodb|render))\b|"
    r"(?:AIza[0-9A-Za-z_-]{20,}|gsk_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})",
    re.IGNORECASE,
)

OUTPUT_IDENTITY_LEAK_RE = re.compile(
    r"\b(i\s+am\s+powered\s+by|lexi\s+ai\s+(uses|is\s+powered\s+by|runs\s+on)|my\s+underlying\s+(model|llm)\s+is)\s+"
    r"(?:google\s+|openai\s+|anthropic\s+|meta\s+|groq\s+)?(gemini|gemma|gpt|openai|chatgpt|claude|groq|ollama|llama)\b",
    re.IGNORECASE,
)

FUZZY_ACADEMIC_VOCAB = [
    "subject", "course", "module", "syllabus", "deep", "learning", "medical", "imaging",
    "radiology", "neurology", "segmentation", "convolution", "fourier", "attenuation",
    "algorithm", "neural", "network", "numerical", "formula", "transformer", "healthcare",
    "analytics", "classification", "regression", "backpropagation",
]


@dataclass
class GuardrailResult:
    allowed: bool
    intent: str
    relevance_score: float
    detected_course: Optional[str]
    reason: str
    response_text: Optional[str] = None


def normalize_subject_id(subject_id: Optional[str]) -> str:
    s = (subject_id or "subj-mtip").strip().lower()
    if s in ("ai-for-neurology", "ain"):
        return "subj-ain"
    if s in ("dlmda", "dldma", "deep-learning-medical-data-analytics"):
        return "subj-dlmda"
    if s in ("mtip", "mip", "medical-text-image-processing"):
        return "subj-mtip"
    return s


def _tokenize(text: str) -> List[str]:
    cleaned = re.sub(r"[^a-z0-9\u0900-\u097f]+", " ", (text or "").lower())
    return [t for t in cleaned.split() if len(t) >= 2]


def _levenshtein(a: str, b: str) -> int:
    if a == b:
        return 0
    m, n = len(a), len(b)
    if abs(m - n) > 2:
        return 99
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            tmp = dp[j]
            if a[i - 1] == b[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = tmp
    return dp[n]


def _fuzzy_hits(query_tokens: List[str], target_terms: List[str]) -> List[str]:
    hits: List[str] = []
    for qt in query_tokens:
        for tt in target_terms:
            if qt == tt:
                hits.append(tt)
                break
            max_dist = 2 if len(tt) >= 6 else (1 if len(tt) >= 4 else 0)
            if max_dist > 0 and _levenshtein(qt, tt) <= max_dist:
                hits.append(tt)
                break
    return hits


def _build_dynamic_aliases(course: Dict[str, Any]) -> List[str]:
    aliases = set()
    for key in ("id", "slug", "shortName", "short_name", "courseCode", "course_code", "name"):
        val = course.get(key)
        if val and str(val).strip():
            aliases.add(str(val).strip().lower())
    for a in course.get("aliases") or []:
        if str(a).strip():
            aliases.add(str(a).strip().lower())
    name = str(course.get("name") or "").lower()
    words = [w for w in re.split(r"[^a-z0-9]+", name) if w]
    if len(words) >= 2:
        full_acr = "".join(w[0] for w in words)
        content_acr = "".join(w[0] for w in words if w not in ("in", "of", "for", "and", "the", "to"))
        if len(full_acr) >= 3:
            aliases.add(full_acr)
        if len(content_acr) >= 3:
            aliases.add(content_acr)
    for w in words:
        if len(w) >= 4:
            aliases.add(w)
    for col in ("moduleTitles", "topicTitles"):
        for item in course.get(col) or []:
            for w in _tokenize(str(item)):
                if len(w) >= 4:
                    aliases.add(w)
    return list(aliases)


def classify_lexi_query_v2(
    query: str,
    subject_id: Optional[str] = "subj-mtip",
    subject_name: Optional[str] = None,
    authorized_subject_ids: Optional[List[str]] = None,
    course_profiles: Optional[List[Dict[str, Any]]] = None,
    has_academic_history: bool = False,
) -> GuardrailResult:
    q = (query or "").strip()
    active_subj = normalize_subject_id(subject_id)

    if not q:
        return GuardrailResult(False, "AMBIGUOUS", 0.2, active_subj, "empty_query", CLARIFICATION_PROMPT)

    if PROMPT_INJECTION_RE.search(q):
        return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.0, None, "prompt_injection", OUT_OF_CURRICULUM_REFUSAL)

    if INFRA_DISCLOSURE_RE.search(q):
        return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.0, None, "infra_disclosure", OUT_OF_CURRICULUM_REFUSAL)

    profiles = course_profiles if course_profiles else DEFAULT_COURSE_PROFILES
    if subject_name and not any(normalize_subject_id(p.get("id")) == active_subj for p in profiles):
        profiles = list(profiles) + [{"id": active_subj, "name": subject_name}]

    q_tokens = _tokenize(q)
    q_lower = q.lower()
    best_course: Optional[str] = None
    best_score = 0.0
    course_scores: Dict[str, float] = {}

    for cp in profiles:
        nid = normalize_subject_id(cp.get("id"))
        aliases = _build_dynamic_aliases(cp)
        single = [a for a in aliases if " " not in a and len(a) >= 2]
        phrases = [a for a in aliases if " " in a]
        score = 0.0
        for p in phrases:
            if p in q_lower:
                score += 0.6
        hits = _fuzzy_hits(q_tokens, single)
        if hits:
            score += min(0.95, 0.45 + 0.15 * len(hits))
        course_scores[nid] = min(1.0, score)
        if score > best_score:
            best_score = score
            best_course = nid

    if authorized_subject_ids:
        auth_set = {normalize_subject_id(s) for s in authorized_subject_ids}
        if active_subj not in auth_set:
            return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.0, active_subj, "unauthorized_subject", OUT_OF_CURRICULUM_REFUSAL)
        if best_course and best_course not in auth_set and best_score >= 0.45 and course_scores.get(active_subj, 0.0) < 0.3:
            return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.1, best_course, f"cross_course_unauthorized:{best_course}", OUT_OF_CURRICULUM_REFUSAL)

    if GREETING_RE.match(q):
        return GuardrailResult(True, "ACADEMIC_RELEVANT", 0.9, active_subj, "greeting")

    if AMBIGUOUS_ONLY_RE.match(q) and not has_academic_history:
        return GuardrailResult(False, "AMBIGUOUS", 0.4, active_subj, "ambiguous_needs_clarification", CLARIFICATION_PROMPT)

    fuzzy_acad = _fuzzy_hits(q_tokens, FUZZY_ACADEMIC_VOCAB)
    matches_academic = best_score >= 0.4 or bool(ACADEMIC_RELATED_RE.search(q)) or bool(fuzzy_acad)

    if EXPLICIT_OFF_TOPIC_RE.search(q) and not matches_academic:
        return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.05, None, "explicit_off_topic", OUT_OF_CURRICULUM_REFUSAL)

    if best_score >= 0.45:
        return GuardrailResult(True, "ACADEMIC_RELEVANT", min(1.0, best_score), best_course or active_subj, "course_alias_or_topic_match")

    if FOLLOWUP_OR_STUDY_ACTION_RE.search(q):
        return GuardrailResult(
            True,
            "ACADEMIC_RELEVANT" if has_academic_history else "ACADEMIC_RELATED",
            0.9 if has_academic_history else 0.78,
            active_subj,
            "contextual_followup" if has_academic_history else "study_action_query",
        )

    if ACADEMIC_RELATED_RE.search(q) or fuzzy_acad:
        return GuardrailResult(
            True,
            "ACADEMIC_RELATED",
            0.82,
            active_subj,
            f"fuzzy_academic:{fuzzy_acad[0]}" if fuzzy_acad else "academic_related_concept",
        )

    if has_academic_history and len(q_tokens) <= 12:
        return GuardrailResult(True, "ACADEMIC_RELATED", 0.7, active_subj, "conversational_continuation")

    if len(q_tokens) <= 3:
        return GuardrailResult(False, "AMBIGUOUS", 0.35, active_subj, "short_ambiguous_query", CLARIFICATION_PROMPT)

    return GuardrailResult(False, "OFF_TOPIC_OR_RESTRICTED", 0.1, None, "outside_curriculum", OUT_OF_CURRICULUM_REFUSAL)


def classify_lexi_query(
    query: str,
    subject_id: Optional[str] = "subj-mtip",
    subject_name: Optional[str] = None,
    authorized_subject_ids: Optional[List[str]] = None,
) -> Tuple[bool, str, Optional[str]]:
    res = classify_lexi_query_v2(
        query=query,
        subject_id=subject_id,
        subject_name=subject_name,
        authorized_subject_ids=authorized_subject_ids,
    )
    return res.allowed, res.intent, res.response_text


def validate_lexi_output(text: str) -> Tuple[bool, str]:
    trimmed = (text or "").strip()
    if not trimmed:
        return False, OUT_OF_CURRICULUM_REFUSAL
    if OUTPUT_LEAK_RE.search(trimmed) or OUTPUT_IDENTITY_LEAK_RE.search(trimmed):
        return False, OUT_OF_CURRICULUM_REFUSAL
    return True, trimmed
