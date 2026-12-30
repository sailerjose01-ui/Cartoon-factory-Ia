#!/usr/bin/env python3
"""Genera diálogos del episodio 02 con Piper y mezcla en una pista de 60 s."""
import subprocess
from pathlib import Path
MODEL=Path("assets/voice/es_MX-claude-high.onnx")
OUT=Path("out")
SR=22050
LINES=[
 (0.30,"mateo","¿Y si pierdes tu casa?"),
 (3.35,"mateo","La cuota parece fácil de pagar."),
 (10.25,"mateo","¿Cómo voy a pagar todo esto?"),
 (17.30,"mateo","No soy el único en problemas."),
 (25.30,"mateo","Los bancos también están cayendo."),
 (33.30,"mateo","Trabajé tanto para conseguirla…"),
 (41.35,"don","No basta con conseguir el préstamo."),
 (51.35,"don","¿Comprarías sin conocer todos los riesgos?"),
]
def run(args): subprocess.run(args,check=True)
def main():
 if not MODEL.exists(): raise SystemExit(f"Falta el modelo Piper: {MODEL}")
 OUT.mkdir(exist_ok=True); inputs=[]
 for i,(start,who,line) in enumerate(LINES):
  raw=OUT/f"crisis-{i:02d}-raw.wav"; wav=OUT/f"crisis-{i:02d}.wav"
  subprocess.run(["piper","--model",str(MODEL),"--output_file",str(raw)],input=line+"\n",text=True,check=True)
  af="asetrate=22050*1.08,aresample=22050,atempo=0.926" if who=="mateo" else "highpass=f=75,lowpass=f=10500"
  run(["ffmpeg","-y","-i",str(raw),"-af",af,"-ac","1",str(wav)])
  if i==0:
   (OUT/"escena-01.txt").write_text(line+"\n",encoding="utf-8")
  inputs.extend(["-i",str(wav)])
 filters=[]; labels=[]
 for i,(start,who,line) in enumerate(LINES):
  label=f"v{i}"; delay=int(start*1000)
  filters.append(f"[{i}:a]adelay={delay}|{delay},volume=1.0[{label}]");labels.append(f"[{label}]")
 filters.append("".join(labels)+f"amix=inputs={len(labels)}:duration=longest,apad,atrim=0:60,alimiter=limit=0.92[voice]")
 run(["ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","[voice]","-ar",str(SR),"-ac","2",str(OUT/"crisis-dialogos.wav")])
 # Conservar crisis-00.wav: Rhubarb la necesita para analizar la primera escena.
 for p in OUT.glob("crisis-*-raw.wav"): p.unlink(missing_ok=True)
 for p in OUT.glob("crisis-??.wav"):
  if p.name != "crisis-00.wav": p.unlink(missing_ok=True)
 print("Diálogos del episodio 02 generados.")
if __name__=="__main__": main()
