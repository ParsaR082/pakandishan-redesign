import re
from typing import Any

SUPPORTED_LOCALES = ("fa", "en", "ar", "tr", "ru", "ku")

DIGIT_TRANSLATION = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")


def normalize_locale(locale: str | None) -> str:
    if not locale:
        return "fa"
    code = locale.strip().lower()
    return code if code in SUPPORTED_LOCALES else "fa"


def pick_locale(data: dict[str, Any] | None, locale: str) -> str:
    if not data:
        return ""
    lang = normalize_locale(locale)
    val = data.get(lang)
    if val:
        return str(val)
    if lang in ("ar", "tr", "ru") and data.get("en"):
        return str(data["en"])
    if lang == "ku" and data.get("fa"):
        return str(data["fa"])
    return str(
        data.get("fa")
        or data.get("en")
        or next((v for v in data.values() if v), "")
    )


def pick_list(data: dict[str, Any] | None, locale: str) -> list[str]:
    if not data:
        return []
    lang = normalize_locale(locale)
    val = data.get(lang)
    if isinstance(val, list) and val:
        return [str(x) for x in val]
    if lang in ("ar", "tr", "ru") and isinstance(data.get("en"), list):
        return [str(x) for x in data["en"]]
    fallback = data.get("fa") or data.get("en") or []
    return [str(x) for x in fallback] if isinstance(fallback, list) else []


def normalize_digits(raw: str) -> str:
    return (raw or "").translate(DIGIT_TRANSLATION)


def normalize_and_validate_phone(raw: str) -> str | None:
    cleaned = re.sub(r"[\s\-()]+", "", normalize_digits(raw).strip())
    if cleaned.startswith("0098"):
        cleaned = "+98" + cleaned[4:]
    # Iranian mobile (09xxxxxxxxx or +989xxxxxxxxx) or landline (0xx[7-8 digits])
    if re.fullmatch(r"(\+98|0)?9\d{9}", cleaned):
        if cleaned.startswith("9"):
            return "0" + cleaned
        if cleaned.startswith("+98"):
            return "0" + cleaned[3:]
        return cleaned
    if re.fullmatch(r"0\d{2}\d{7,8}", cleaned):
        return cleaned
    # International E.164 (7 to 15 digits)
    if re.fullmatch(r"\+\d{7,15}", cleaned):
        return cleaned
    return None
