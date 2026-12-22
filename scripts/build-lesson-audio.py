"""Generate Uzbek narration. Requires node and edge-tts.

Run from the repository root with: python scripts/build-lesson-audio.py
Existing clips are retained. Delete a clip when its source text changes.
"""
import asyncio
import json
import os
from pathlib import Path
import subprocess

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
VOICES = ("uz-UZ-SardorNeural", "uz-UZ-MadinaNeural", "uz-UZ-SardorNeural")


async def main():
    raw = subprocess.check_output(["node", str(ROOT / "scripts/export-lesson-audio.cjs")], cwd=ROOT)
    clips = json.loads(raw)
    semaphore = asyncio.Semaphore(int(os.environ.get("TTS_CONCURRENCY", "6")))
    completed = 0
    failed = []

    async def generate(clip):
        nonlocal completed
        out = ROOT / "web/audio" / clip["track"] / f'{clip["index"]}-{clip["stage"]}.mp3'
        if out.exists() and out.stat().st_size > 1000:
            completed += 1
            return
        out.parent.mkdir(parents=True, exist_ok=True)
        temporary = out.with_suffix(".part")
        for attempt in range(5):
            try:
                async with semaphore:
                    speech = edge_tts.Communicate(clip["text"], VOICES[clip["stage"]], rate="-5%")
                    await asyncio.wait_for(speech.save(str(temporary)), timeout=60)
                if temporary.stat().st_size <= 1000:
                    raise ValueError("Empty audio")
                temporary.replace(out)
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
    print(f"Ready {completed}/{len(clips)}; failed {len(failed)}", flush=True)
    for name, error in failed[:20]:
        print(name, error, flush=True)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
