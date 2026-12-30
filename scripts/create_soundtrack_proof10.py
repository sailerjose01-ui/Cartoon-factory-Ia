#!/usr/bin/env python3
"""Original 10-second underscore and synchronized coin/cup accents."""
import math, struct, wave
from pathlib import Path
SR=22050; SECONDS=10; OUT=Path("out/proof10-music-fx.wav")
def env(t,start,dur):
    x=t-start
    if x<0 or x>dur:return 0.0
    return min(1.0,x/.03,(dur-x)/max(.08,dur*.7))
def main():
    OUT.parent.mkdir(exist_ok=True)
    with wave.open(str(OUT),"wb") as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
        buf=bytearray()
        for i in range(SR*SECONDS):
            t=i/SR
            bed=.035*(math.sin(2*math.pi*130.81*t)+.7*math.sin(2*math.pi*164.81*t)+.45*math.sin(2*math.pi*196*t))*(.8+.2*math.sin(2*math.pi*.7*t))
            fx=0.0
            for start,freq,amp,dur in [(0.05,72,.14,.45),(2.7,520,.07,.32),(4.7,760,.09,.35),(5.0,990,.06,.3),(6.2,880,.08,.4),(7.5,1180,.1,.55)]:
                e=env(t,start,dur)
                if e: fx+=amp*e*math.sin(2*math.pi*freq*(t-start))
            v=max(-.65,min(.65,bed+fx))
            s=int(v*32767);buf.extend(struct.pack("<hh",s,s))
            if len(buf)>65536:w.writeframesraw(buf);buf.clear()
        if buf:w.writeframesraw(buf)
    print(OUT)
if __name__=="__main__":main()
