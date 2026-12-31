"""Static checks of the aidford.com homepage. Standard library only, no browser.

The node smoke tests (hands-smoke.cjs and others) drive a real browser; these run anywhere Python runs,
including the Aidford factory host and GitHub CI.
"""
from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LANGUAGES = {"en", "uk", "fr", "ru"}


def js_object_to_json(src: str) -> str:
    """Turn a plain JavaScript object literal into JSON: quote bare keys, re-quote single-quoted strings,
    drop comments and trailing commas. Enough for a data file such as assets/hands-i18n.js."""
    out: list[str] = []
    i, n = 0, len(src)
    while i < n:
        ch = src[i]
        if ch in "\"'":
            j, buf = i + 1, []
            while j < n and src[j] != ch:
                if src[j] == "\\":
                    buf.append(src[j:j + 2])
                    j += 2
                    continue
                buf.append(src[j])
                j += 1
            body = "".join(buf).replace("\\'", "'")      # JSON has no \' escape
            if ch == "'":
                body = re.sub(r'(?<!\\)"', r'\\"', body)
            out.append('"' + body + '"')
            i = j + 1
        elif src.startswith("//", i):
            i = src.find("\n", i) if "\n" in src[i:] else n
        elif src.startswith("/*", i):
            i = src.index("*/", i) + 2
        elif ch in "}]":
            while out and out[-1].isspace():
                out.pop()
            if out and out[-1] == ",":
                out.pop()
            out.append(ch)
            i += 1
        elif ch.isalpha() or ch in "_$":
            m = re.compile(r"[A-Za-z_$][\w$]*").match(src, i)
            word = m.group(0)
            rest = re.compile(r"\s*:").match(src, m.end())
            out.append('"' + word + '"' if rest and word not in ("true", "false", "null") else word)
            i = m.end()
        else:
            out.append(ch)
            i += 1
    return "".join(out)


def load_i18n() -> dict:
    text = (ROOT / "assets" / "hands-i18n.js").read_text(encoding="utf-8")
    start = text.index("{", text.index("AIDFORD_I18N"))
    end = text.rindex("}") + 1
    return json.loads(js_object_to_json(text[start:end]))


def shape(value) -> str:
    """The same shape hands-smoke.cjs compares: object keys, list lengths and scalar types."""
    if isinstance(value, list):
        return "[" + ",".join(shape(v) for v in value) + "]"
    if isinstance(value, dict):
        return "{" + ",".join(k + ":" + shape(value[k]) for k in sorted(value)) + "}"
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, (int, float)):
        return "number"
    if isinstance(value, str):
        return "string"
    return "object"


class Refs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs: list[tuple[str, dict]] = []

    def handle_starttag(self, tag, attrs):
        self.refs.append((tag, {k: v or "" for k, v in attrs}))


def homepage_tags() -> list[tuple[str, dict]]:
    parser = Refs()
    parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    return parser.refs


def test_dictionary_has_the_four_languages():
    assert set(load_i18n()) == LANGUAGES


def test_every_language_has_the_same_shape():
    data = load_i18n()
    english = shape(data["en"])
    for code in sorted(LANGUAGES):
        assert shape(data[code]) == english, f"dictionary shape differs: {code}"


def test_parser_reads_quoted_and_bare_keys():
    src = "{a: 'it\\'s', \"b\": [1, true, null,], c: {d: \"x: y, }\"}, // note\n}"
    assert json.loads(js_object_to_json(src)) == {"a": "it's", "b": [1, True, None], "c": {"d": "x: y, }"}}


def test_local_files_referenced_by_the_homepage_exist():
    missing = []
    for tag, attrs in homepage_tags():
        for name in ("src", "href"):
            ref = attrs.get(name, "")
            if not ref or re.match(r"^(#|[a-z][a-z0-9+.-]*:|//)", ref, re.I) or "{{" in ref:
                continue
            path = ref.split("#", 1)[0].split("?", 1)[0]
            target = ROOT / path
            if path.endswith("/"):
                target = target / "index.html"
            if not target.exists():
                missing.append(f"<{tag} {name}={ref}>")
    assert not missing, missing


def test_homepage_loads_no_external_scripts_or_styles():
    external = []
    for tag, attrs in homepage_tags():
        rel = attrs.get("rel", "").lower().split()
        ref = attrs.get("src") if tag == "script" else attrs.get("href") if tag == "link" else None
        if tag == "link" and not {"stylesheet", "preload", "modulepreload"} & set(rel):
            continue
        if ref and re.match(r"^(https?:)?//", ref, re.I):
            external.append(f"<{tag} {ref}>")
    assert not external, external


def test_custom_domain_is_aidford_com():
    assert (ROOT / "CNAME").read_text(encoding="utf-8").strip() == "aidford.com"


def test_primary_buttons_use_official_google_play():
    play_url = "https://play.google.com/apps/internaltest/4699795219931152355"
    links = [a for tag, a in homepage_tags() if tag == "a"]
    primary = [a for a in links if "btn-p" in a.get("class", "").split() and a.get("href") != "docs/"]
    assert len(primary) == 3, primary
    assert all(a.get("href") == play_url for a in primary), primary
    assert len([a for a in links if a.get("href") == play_url]) == 4
    assert all("download" not in a for a in primary)
    assert not any(a.get("href", "").startswith("https://t.me/") for a in links)
    assert not any(re.search(r"\.apk(?:[?#]|$)", a.get("href", ""), re.I) for a in links)


def test_windows_preview_uses_official_release_asset():
    windows_url = (
        "https://github.com/aidford/aidford.github.io/releases/download/"
        "windows-v33-4fd291b2/Aidford-Windows-V33-4fd291b2.zip"
    )
    links = [a for tag, a in homepage_tags() if tag == "a"]
    previews = [a for a in links if a.get("href") == windows_url]
    assert len(previews) == 3, previews
    assert sum("btn-s" in a.get("class", "").split() for a in previews) == 2
    assert all("download" not in a for a in previews)
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    assert page.count("{{t.ctaWindows}}") == 2
    assert page.count("{{t.ctaWindowsAvailability}}") == 2
    assert "Windows V33 preview (ZIP)</a> — phone QR sign-in; direct Google sign-in not configured; unsigned; manual updates." in page
    data = load_i18n()
    expected_disclosures = {
        "en": "Phone QR sign-in · direct Google sign-in not configured · unsigned · manual updates",
        "uk": "Вхід через QR із телефона · прямий вхід через Google ще не налаштовано · без підпису · ручне оновлення",
        "fr": "Connexion par QR depuis le téléphone · connexion Google directe non configurée · non signé · mise à jour manuelle",
        "ru": "Вход по QR с телефона · прямой вход через Google ещё не настроен · без подписи · ручное обновление",
    }
    assert {lang: data[lang]["ctaWindowsAvailability"] for lang in LANGUAGES} == expected_disclosures
    assert all("V33" in data[lang]["ctaWindows"] for lang in LANGUAGES)
    assert "assets/hands-i18n.js?v=6" in page
