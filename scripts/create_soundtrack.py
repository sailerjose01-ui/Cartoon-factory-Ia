#!/usr/bin/env python3
"""Crea música y efectos originales sincronizados con El café de todos los días."""
import math, random, wave, struct
from pathlib import Path
SR=22050
DURATION=60.0
OUT=Path("out/banda-sonora.wav")
random.seed(29)
CHORDS=[
 (130.81,164.81,196.00),(146.83,174.61,220.00),(110.00,130.81,164.81),(123.47,146.83,185.00),
 (130.81,164.81,196.00),(146.83,174.61,220.00),(164.81,196.00,246.94),(130.81,164.81,196.00)
]
EVENTS=[
 (0.10,.8,"impact"),(2.2,.65,"steam"),(5.1,.9,"coin"),
 (7.7,.65,"cash"),(11.0,.8,"coin"),(14.9,.7,"whoosh"),
 (15.1,.8,"page"),(18.2,.8,"page"),(21.4,.8,"coin"),
 (22.7,1.0,"whoosh"),(25.2,1.1,"coin"),(29.8,1.0,"impact"),
 (30.5,.7,"pig"),(32.5,1.4,"coin"),(35.2,1.5,"riser"),
 (37.5,.8,"whoosh"),(41.5,.7,"coin"),(44.8,.9,"impact"),
 (45.5,.8,"liquid"),(49.0,.8,"coin"),(52.6,1.0,"whoosh"),
 (56.0,.8,"clink"),(58.3,.8,"coin")
]
def envelope(t,start,dur,attack=.025,release=.3):
 x=t-start
 if x<0 or x>dur:return 0.0
 return min(1.0,x/max(attack,1e-4),(dur-x)/max(release,1e-4))
def main():
 OUT.parent.mkdir(parents=True,exist_ok=True)
 with wave.open(str(OUT),"wb") as wav:
  wav.setnchannels(2);wav.setsampwidth(2);wav.setframerate(SR)
  buf=bytearray()
  for i in range(int(SR*DURATION)):
   t=i/SR;chord=CHORDS[min(7,int(t//7.5))]
   fade=min(1,t/1.8,(DURATION-t)/2.5);pulse=.8+.2*math.sin(2*math.pi*.82*t)
   pad=sum(math.sin(2*math.pi*x*t+j*.17) for j,x in enumerate(chord))/3
   bass=.22*math.sin(2*math.pi*(chord[0]/2)*t)
   music=fade*pulse*(.095*pad+.05*bass)
   fx=0.0
   for start,dur,kind in EVENTS:
    e=envelope(t,start,dur,.006 if kind in ("coin","clink") else .025,dur*.65)
    if not e:continue
    local=t-start;n=random.random()*2-1
    if kind in ("coin","clink"):
     fx+=.12*e*(math.sin(2*math.pi*880*local)+.65*math.sin(2*math.pi*1320*local)+.25*math.sin(2*math.pi*1760*local))
    elif kind=="steam":
     fx+=.035*e*n
    elif kind=="page":
     fx+=.08*e*(.7*n+.3*math.sin(2*math.pi*190*local))
    elif kind=="liquid":
     fx+=.07*e*(math.sin(2*math.pi*(240+80*math.sin(local*7))*local)+.3*n)
    elif kind=="pig":
     fx+=.09*e*math.sin(2*math.pi*140*local)
    elif kind=="riser":
     fx+=.09*e*math.sin(2*math.pi*(100+600*local/dur)*local)
    elif kind=="cash":
     fx+=.08*e*(math.sin(2*math.pi*650*local)+.4*n)
    elif kind=="whoosh":
     fx+=.11*e*(.6*n+.4*math.sin(2*math.pi*(130+700*local/dur)*local))
    else:
     fx+=.16*e*math.sin(2*math.pi*(48+24*local)*local)*math.exp(-local*4)
   sample=max(-.7,min(.7,music+fx));v=int(sample*32767)
   buf.extend(struct.pack("<hh",v,v))
   if len(buf)>=65536:wav.writeframesraw(buf);buf.clear()
  if buf:wav.writeframesraw(buf)
 print(f"Banda sonora y efectos originales: {OUT}")
if __name__=="__main__":main()
