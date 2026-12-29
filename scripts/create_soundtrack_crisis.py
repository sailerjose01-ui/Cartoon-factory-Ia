#!/usr/bin/env python3
"""Crea cama musical sobria y efectos originales sincronizados para episodio 02."""
import math,random,wave,struct
from pathlib import Path
SR=22050; D=60; OUT=Path("out/crisis-musica-fx.wav"); random.seed(208)
CHORDS=[(130.81,155.56,196),(110,130.81,164.81),(123.47,146.83,185),(98,123.47,146.83),(110,130.81,164.81),(123.47,146.83,185),(130.81,164.81,196),(110,130.81,164.81)]
EVENTS=[(0.05,.7,"impact"),(2.2,.5,"coin"),(3.1,.5,"paper"),(9.8,.8,"alarm"),(16.8,1.1,"domino"),(24.8,1.2,"impact"),(32.8,.9,"box"),(40.8,.6,"coin"),(44.5,.7,"click"),(50.8,1.2,"coin"),(58.0,1.0,"impact")]
def env(t,s,d):
 x=t-s
 if x<0 or x>d:return 0
 return min(1,x/.025,(d-x)/max(.08,d*.6))
def main():
 OUT.parent.mkdir(exist_ok=True)
 with wave.open(str(OUT),"wb") as w:
  w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);buf=bytearray()
  for i in range(SR*D):
   t=i/SR; chord=CHORDS[min(7,int(t//7.5))]
   fade=min(1,t/2,(D-t)/3); pad=sum(math.sin(2*math.pi*x*t+j*.13) for j,x in enumerate(chord))/3
   music=fade*(.055*pad+.025*math.sin(2*math.pi*chord[0]/2*t))
   fx=0
   for s,d,k in EVENTS:
    e=env(t,s,d)
    if e:
     x=t-s;n=random.random()*2-1
     if k=="coin": z=math.sin(2*math.pi*880*x)+.5*math.sin(2*math.pi*1320*x)
     elif k=="alarm": z=n*.5+math.sin(2*math.pi*(350+400*x)*x)*.5
     elif k=="domino": z=n*.6+math.sin(2*math.pi*90*x)*.4
     elif k=="paper": z=n*.7
     elif k=="box": z=math.sin(2*math.pi*65*x)*math.exp(-x*3)
     elif k=="click": z=math.sin(2*math.pi*700*x)
     else: z=math.sin(2*math.pi*(55+25*x)*x)*math.exp(-x*3)
     fx+=.09*e*z
   v=int(max(-.45,min(.45,music+fx))*32767);buf.extend(struct.pack("<hh",v,v))
   if len(buf)>65536:w.writeframesraw(buf);buf.clear()
  if buf:w.writeframesraw(buf)
 print(OUT)
if __name__=="__main__":main()
