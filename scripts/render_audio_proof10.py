#!/usr/bin/env python3
"""Generate a single male Spanish narration line for the 10-second proof."""
import subprocess
from pathlib import Path
MODEL=Path("assets/voice/es_MX-claude-high.onnx")
OUT=Path("out/proof10-voice.wav")
TEXT="¿Crees que un café no cambia nada? Tres dólares al día son noventa al mes."
def main():
    if not MODEL.is_file(): raise SystemExit(f"Missing Piper model: {MODEL}")
    OUT.parent.mkdir(exist_ok=True)
    subprocess.run(["piper","--model",str(MODEL),"--output_file",str(OUT)],input=TEXT+"\n",text=True,check=True)
    print(f"Voice generated: {OUT}")
if __name__=="__main__": main()
