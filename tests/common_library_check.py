"""Validate UCity reference guides and script loading without external dependencies."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def parse_js_array(filename, prefix):
    s = (ROOT / filename).read_text(encoding="utf-8").strip()
    assert s.startswith(prefix), f"Unexpected format in {filename}"
    return json.loads(s[len(prefix):].removesuffix(";").removesuffix(")"))

def main():
    original = (ROOT / "assets/data.js").read_text(encoding="utf-8").strip()
    assert original.startswith("window.UCITY_CASES = ")
    local = json.loads(original[len("window.UCITY_CASES = "):].removesuffix(";"))
    references = parse_js_array("assets/common_cases.js", "window.UCITY_CASES.push(...")
    res0 = (ROOT / "assets/resources.js").read_text(encoding="utf-8").strip()
    assert res0.startswith("window.UCITY_RESOURCES = ")
    resources = json.loads(res0[len("window.UCITY_RESOURCES = "):].removesuffix(";"))
    resources += parse_js_array("assets/common_resources.js", "window.UCITY_RESOURCES.push(...")
    resources += parse_js_array("assets/advanced_resources.js", "window.UCITY_RESOURCES.push(...")
    assert len(local) == 14, f"Expected 14 local incidents, got {len(local)}"
    assert len(references) >= 54, f"Expected at least 54 references, got {len(references)}"
    cases = local + references + parse_js_array("assets/advanced_cases.js", "window.UCITY_CASES.push(...")
    assert len(cases) == 110
    assert next(x for x in cases if x["id"] == "AUD-006")["status"] == "workaround"
    for id in ("AUD-117", "AUD-118", "AUD-119", "AUD-120", "AUD-121", "AUD-122", "AUD-123", "SLD-115"):
        assert any(x["id"] == id for x in references), id
    confidence = next(x for x in cases if x["id"] == "SLD-115")
    assert confidence["images"] == ["confidence-add-action", "confidence-lyrics-layout"]
    for name in confidence["images"]:
        assert (ROOT / "assets/images" / (name + ".webp")).read_bytes().startswith(b"RIFF")
    assert len({x["id"] for x in cases}) == len(cases), "Duplicate case IDs"
    required = ("id", "title", "category", "equipment", "status", "symptoms", "diagnosis", "steps", "safety")
    for c in cases:
        for key in required:
            assert c.get(key), f"{c.get('id','?')} missing {key}"
        assert c["category"] in ("Audio", "Video", "Lighting", "ProPresenter"), c["id"]
        assert c["status"] in ("reference", "open", "workaround", "confirmed"), c["id"]
        assert len(c["steps"]) >= 2, f"{c['id']} missing actionable steps"
    for c in references:
        assert c["status"] == "reference", c["id"]
        assert c.get("sources"), f"Reference guide {c['id']} missing sources"
        for source in c["sources"]:
            assert source["label"] and source["url"].startswith("https://"), c["id"]
    assert len(resources) == 77, "Resource list unexpectedly shrank"
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    order = ("assets/data.js", "assets/common_cases.js", "assets/resources.js", "assets/common_resources.js", "assets/app.js")
    assert all(x in html for x in order), "Missing expected scripts"
    assert [html.index(x) for x in order] == sorted(html.index(x) for x in order), "Scripts loaded in wrong order"
    assert 'value="reference"' in html and 'id="quick-searches"' in html
    print(f"PASS: {len(cases)} case guides, {len(references)} general references, {len(resources)} resource entries")

if __name__ == "__main__":
    main()

