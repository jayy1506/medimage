import re
import secrets
import string
from typing import Tuple


DEFAULT_DISALLOWED_PASSWORDS = {"feat@123", "password", "12345678", "qwerty123", "admin123"}


def generate_unique_temp_password(length: int = 12) -> str:
    """
    Generates a cryptographically random temporary password satisfying
    institutional complexity rules (uppercase, lowercase, digit, symbol).
    """
    upper = "ABCDEFGHJKLMNPQRSTUVWXYZ"
    lower = "abcdefghijkmnopqrstuvwxyz"
    digits = "23456789"
    symbols = "@#$%!&*"
    pool = upper + lower + digits + symbols
    chars = [
        secrets.choice(upper),
        secrets.choice(lower),
        secrets.choice(digits),
        secrets.choice(symbols),
    ] + [secrets.choice(pool) for _ in range(max(4, length - 4))]
    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)


def validate_password_policy(password: str, require_not_default: bool = True) -> Tuple[bool, str]:
    """
    Validates institutional password complexity policy:
    - At least 8 characters
    - At least 1 uppercase letter, 1 lowercase letter, and 1 digit
    - Not a disallowed default password when require_not_default is True
    """
    if not password or len(password) < 8:
        return False, "Password must be at least 8 characters long."
    if not re.search(r"[A-Z]", password):
        return False, "Password must contain at least one uppercase letter."
    if not re.search(r"[a-z]", password):
        return False, "Password must contain at least one lowercase letter."
    if not re.search(r"\d", password):
        return False, "Password must contain at least one number."
    if require_not_default and password.strip().lower() in DEFAULT_DISALLOWED_PASSWORDS:
        return False, "Please choose a personal password different from default institutional passwords."
    return True, ""
