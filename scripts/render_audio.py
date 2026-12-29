#!/usr/bin/env python3
"""Genera 8 diálogos con Piper, voz diferenciada para Carterín y mezcla de audio en 60 s."""
import subprocess, wave
from pathlib import Path

MODEL = Path("assets/voice/es_MX-claude-high.onnx")
OUT = Path("out")
SR = 22050
# inicio en segundos, personaje, texto
LINES = [
 (0.35,"don","Solo es un café. ¿Qué tanto puede costar?"),
 (7.85,"don","Una moneda más. Como si nada."),
 (15.45,"don","Todos los días. Sin pensar."),
 (22.95,"don","Y cuando miras atrás, ya se fue."),
 (30.55,"carterin","¿Tanto?"),
 (37.95,"don","No se trata de dejarlo. Se trata de decidirlo."),
 (45.45,"don","El café no es el problema. El problema es no decidir."),
 (52.95,"don","Esto es La Cuenta Animada. Cada decisión tiene un precio."),
]
def run(args):
    subprocess.run(args, check=True)
def main():
    if not MODEL.exists():
        raise SystemExit(f"Falta el modelo Piper: {MODEL}")
    OUT.mkdir(exist_ok=True)
    inputs=[]
    for i,(start,character,text) in enumerate(LINES,1):
        raw=OUT/f"voz-{i:02d}-raw.wav"
        final=OUT/f"voz-{i:02d}.wav"
        run(["piper","--model",str(MODEL),"--output_file",str(raw)],)
        # Piper recibe texto por stdin; se invoca con subprocess.run abajo.
        # (La llamada anterior se sustituye inmediatamente por la ejecución con entrada.)
        raw.unlink(missing_ok=True)
        subprocess.run(["piper","--model",str(MODEL),"--output_file",str(raw)],input=text+"\n",text=True,check=True)
        if character=="carterin":
            # Timbre ligeramente más juvenil; conserva duración y tono natural.
            run(["ffmpeg","-y","-i",str(raw),"-af","asetrate=22050*1.09,aresample=22050,atempo=0.917","-ac","1",str(final)])
        else:
            run(["ffmpeg","-y","-i",str(raw),"-af","highpass=f=75,lowpass=f=10500","-ac","1",str(final)])
        inputs.extend(["-i",str(final)])
    filters=[]
    labels=[]
    for idx,(start,character,text) in enumerate(LINES):
        label=f"v{idx}"
        filters.append(f"[{idx}:a]adelay={int(start*1000)}|{int(start*1000)},volume=1.0[{label}]")
        labels.append(f"[{label}]")
    filters.append("".join(labels)+f"amix=inputs={len(labels)}:duration=longest:dropout_transition=0,apad,atrim=0:60,alimiter=limit=0.92[voice]")
    run(["ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","[voice]","-ar",str(SR),"-ac","2",str(OUT/"dialogos.wav")])
    for p in OUT.glob("voz-*-raw.wav"): p.unlink(missing_ok=True)
    for p in OUT.glob("voz-??.wav"): p.unlink(missing_ok=True)
    print("Voces generadas: 8/8; Carterín con timbre diferenciado.")
if __name__=="__main__": main()
