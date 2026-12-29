#!/usr/bin/env python3
"""Genera una banda sonora original, sin samples ni música comercial."""
import math, random, wave, struct
from pathlib import Path

SR = 22050
DURATION = 60.0
OUT = Path("out/banda-sonora.wav")
random.seed(2008)

# Progresión menor cinematográfica, cálida y discreta.
CHORDS = [
    (110.00, 130.81, 164.81), (98.00, 116.54, 146.83),
    (82.41, 98.00, 123.47), (92.50, 110.00, 138.59),
    (110.00, 130.81, 164.81), (82.41, 98.00, 123.47),
    (73.42, 87.31, 110.00), (98.00, 116.54, 146.83),
]
events = [
    (0.15, 1.1, "impact"), (3.0, .55, "coin"), (7.0, .65, "whoosh"),
    (14.8, .9, "impact"), (21.8, .7, "whoosh"), (25.0, .55, "coin"),
    (29.8, .9, "impact"), (37.8, .8, "whoosh"), (44.8, 1.1, "impact"),
    (52.8, 1.0, "impact"), (57.0, .6, "coin"),
]
noise_events = [(t,d,k) for t,d,k in events if k in ("whoosh","impact")]
coin_events = [(t,d,k) for t,d,k in events if k == "coin"]

def env(t, start, dur, attack=.05, release=.35):
    x=t-start
    if x < 0 or x > dur: return 0.0
    return min(1.0, x/max(attack,1e-4), (dur-x)/max(release,1e-4))

OUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT), "wb") as wav:
    wav.setnchannels(2); wav.setsampwidth(2); wav.setframerate(SR)
    buf = bytearray()
    for i in range(int(SR*DURATION)):
        t=i/SR
        chord=CHORDS[min(7,int(t//7.5))]
        # Pad suave + pulso grave: composición sintetizada desde cero.
        fade=min(1.0,t/2.0,(DURATION-t)/3.0)
        pulse=.72+.28*math.sin(2*math.pi*.72*t)
        pad=sum(math.sin(2*math.pi*f*t + j*.13) for j,f in enumerate(chord))/3
        upper=.35*math.sin(2*math.pi*(chord[1]*2)*t)
        bass=.24*math.sin(2*math.pi*(chord[0]/2)*t)
        music=fade*pulse*(.105*pad+.035*upper+.06*bass)
        fx=0.0
        for start,dur,kind in noise_events:
            e=env(t,start,dur,.025,dur*.7)
            if e:
                local=t-start
                n=(random.random()*2-1)
                if kind=="whoosh":
                    sweep=math.sin(2*math.pi*(160+900*local/dur)*local)
                    fx += .16*e*(.65*n+.35*sweep)
                else:
                    thump=math.sin(2*math.pi*(48+22*local)*local)*math.exp(-local*5)
                    fx += .22*e*thump
        for start,dur,kind in coin_events:
            e=env(t,start,dur,.004,dur*.8)
            if e:
                local=t-start
                fx += .10*e*(math.sin(2*math.pi*880*local)+.55*math.sin(2*math.pi*1320*local))
        sample=max(-.85,min(.85,music+fx))
        val=int(sample*32767)
        buf.extend(struct.pack("<hh",val,val))
        if len(buf)>=65536:
            wav.writeframesraw(buf); buf.clear()
    if buf: wav.writeframesraw(buf)
print(f"Banda sonora original creada: {OUT} ({DURATION:.0f}s)")
