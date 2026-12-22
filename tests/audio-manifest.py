"""Verify that published audio corresponds to the current lesson text and voices."""
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("pronunciation", root / "scripts/uzbek-pronunciation.py")
pronunciation = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pronunciation)
voices = (("uz-UZ-SardorNeural", "-5Hz", "-5%"),
          ("uz-UZ-MadinaNeural", "+0Hz", "-3%"),
          ("uz-UZ-SardorNeural", "+18Hz", "-10%"))
clips = json.loads(subprocess.check_output(["node", "scripts/export-lesson-audio.cjs"], cwd=root))
manifest = json.loads((root / "web/audio-manifest.json").read_text(encoding="utf8"))
for clip in clips:
    stage = clip["stage"]
    key = f'{clip["track"]}/{clip["index"]}-{stage}'
    spoken = pronunciation.for_speech(clip["text"])
    digest = hashlib.sha256(json.dumps([spoken, *voices[stage]], ensure_ascii=False).encode()).hexdigest()
    assert manifest.get(key) == digest, key
    assert (root / "web/audio" / (key + ".mp3")).stat().st_size > 1000, key
assert len(manifest) == len(clips)
assert "uchinchi asrdan" in pronunciation.for_speech("XIII–XV asrlarda")
print(f"{len(clips)} narration manifests verified")
