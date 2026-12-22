"""Generate Uzbek narration. Requires node and edge-tts.

Run from the repository root with: python scripts/build-lesson-audio.py
Clips are regenerated when their text or voice settings change.
"""
import asyncio
import json
import os
import hashlib
import importlib.util
from pathlib import Path
import subprocess

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
VOICES = (("uz-UZ-SardorNeural", "-5Hz", "-5%"),
          ("uz-UZ-MadinaNeural", "+0Hz", "-3%"),
          ("uz-UZ-SardorNeural", "+18Hz", "-10%"))
spec = importlib.util.spec_from_file_location("uzbek_pronunciation", ROOT / "scripts/uzbek-pronunciation.py")
pronunciation = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pronunciation)


async def main():
    raw = subprocess.check_output(["node", str(ROOT / "scripts/export-lesson-audio.cjs")], cwd=ROOT)
    clips = json.loads(raw)
    semaphore = asyncio.Semaphore(int(os.environ.get("TTS_CONCURRENCY", "6")))
    completed = 0
    failed = []
    manifest_path = ROOT / "web/audio-manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf8")) if manifest_path.exists() else {}
    updated = {}

    async def generate(clip):
        nonlocal completed
        out = ROOT / "web/audio" / clip["track"] / f'{clip["index"]}-{clip["stage"]}.mp3'
        voice, pitch, rate = VOICES[clip["stage"]]
        spoken = pronunciation.for_speech(clip["text"])
        digest = hashlib.sha256(json.dumps([spoken, voice, pitch, rate], ensure_ascii=False).encode()).hexdigest()
        key = f'{clip["track"]}/{clip["index"]}-{clip["stage"]}'
        if out.exists() and out.stat().st_size > 1000 and manifest.get(key) == digest:
            updated[key] = digest
            completed += 1
            return
        out.parent.mkdir(parents=True, exist_ok=True)
        temporary = out.with_suffix(".part")
        for attempt in range(5):
            try:
                async with semaphore:
                    speech = edge_tts.Communicate(spoken, voice, rate=rate, pitch=pitch)
                    await asyncio.wait_for(speech.save(str(temporary)), timeout=60)
                if temporary.stat().st_size <= 1000:
                    raise ValueError("Empty audio")
                temporary.replace(out)
                updated[key] = digest
                completed += 1
                if completed % 50 == 0:
                    print(f"{completed}/{len(clips)}", flush=True)
                return
            except Exception as error:
                if attempt == 4:
                    failed.append((str(out), str(error)))
                else:
                    await asyncio.sleep(min(20, 2 ** attempt))

    await asyncio.gather(*(generate(clip) for clip in clips))
    manifest_path.write_text(json.dumps(updated, ensure_ascii=False, sort_keys=True, separators=(",", ":")), encoding="utf8")
    print(f"Ready {completed}/{len(clips)}; failed {len(failed)}", flush=True)
    for name, error in failed[:20]:
        print(name, error, flush=True)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
