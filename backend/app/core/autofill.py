import re
from typing import Iterable, Tuple


def normalize_email(email: str) -> str:
    return (email or "").strip().lower()


def suggest_name_from_email(email: str) -> str:
    """
    Derives a clean Title-Cased full name from an email local-part:
    - Splits on '.', '_', '-'
    - Strips trailing numeric suffixes from tokens (e.g. 'sharma24' -> 'sharma')
    - Ignores pure numeric tokens
    """
    clean = normalize_email(email)
    local_part = clean.split("@", 1)[0] if "@" in clean else clean
    raw_tokens = re.split(r"[._-]+", local_part)
    words = []
    for tok in raw_tokens:
        stripped = re.sub(r"\d+$", "", tok).strip()
        if not stripped:
            continue
        # Remove leading numeric prefixes if any
        stripped = re.sub(r"^\d+", "", stripped).strip()
        if len(stripped) >= 1 and any(c.isalpha() for c in stripped):
            words.append(stripped.capitalize())
    return " ".join(words) if words else "Academic User"


def compute_initials(full_name: str) -> str:
    parts = [p for p in (full_name or "").strip().split() if p]
    if not parts:
        return "GU"
    if len(parts) == 1:
        return parts[0][:2].upper()
    return (parts[0][0] + parts[-1][0]).upper()


def generate_unique_username(full_name: str, email: str, existing_usernames: Iterable[str]) -> str:
    """
    Generates a unique lowercase username from full_name (or email local-part),
    appending an incrementing suffix if already taken.
    """
    existing_set = {str(u).strip().lower() for u in existing_usernames if u}
    base_src = full_name.strip().lower() if full_name.strip() else normalize_email(email).split("@")[0]
    base = re.sub(r"[^a-z0-9]+", ".", base_src).strip(".")
    if not base:
        base = "user"
    candidate = base[:60]
    idx = 2
    while candidate in existing_set:
        suffix = f".{idx}"
        candidate = f"{base[:60 - len(suffix)]}{suffix}"
        idx += 1
    return candidate
