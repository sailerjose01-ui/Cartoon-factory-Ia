#!/usr/bin/env python3
"""Voz masculina en español latino con Piper para el episodio de 30 segundos."""
import os, subprocess
from pathlib import Path
MODEL=Path("assets/voice/es_MX-claude-high.onnx")
OUT=Path("out")
SR=22050
# Voz masculina única para Carterín, sin cambio artificial de tono.
LINES=[
 (0.35,"¿A dónde se fue mi dinero este mes?"),
 (5.15,"Es solo un cafecito, no pasa nada."),
 (10.15,"Pero lo tomo todos los días."),
 (15.15,"¡Espera! ¿Todo eso gasté?"),
 (20.15,"¡Podría estar más cerca de mi bicicleta!"),
 (25.10,"¿Qué pequeño gasto te aleja de tu meta?"),
 (28.00,"En el próximo episodio: compras impulsivas."),
]
def run(args): subprocess.run(args,check=True)
def main():
 if not MODEL.exists(): raise SystemExit(f"Falta el modelo Piper: {MODEL}")
 OUT.mkdir(exist_ok=True); inputs=[]
 for i,(_,text) in enumerate(LINES):
  path=OUT/f"cafe30-voz-{i+1}.wav"
  subprocess.run(["piper","--model",str(MODEL),"--output_file",str(path)],input=text+"\n",text=True,check=True)
  inputs += ["-i",str(path)]
 filters=[];labels=[]
 for i,(start,_) in enumerate(LINES):
  label=f"v{i}";delay=int(start*1000)
  filters.append(f"[{i}:a]highpass=f=75,lowpass=f=11000,adelay={delay}|{delay},volume=1.0[{label}]")
  labels.append(f"[{label}]")
 filters.append("".join(labels)+f"amix=inputs={len(labels)}:duration=longest,apad,atrim=0:30,alimiter=limit=0.92[voice]")
 run(["ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","[voice]","-ar",str(SR),"-ac","2",str(OUT/"cafe30-dialogos.wav")])
 for i in range(len(LINES)): (OUT/f"cafe30-voz-{i+1}.wav").unlink(missing_ok=True)
 print("7 intervenciones generadas con la misma voz masculina Piper.")
if __name__=="__main__": main()
