#!/usr/bin/env python3
"""Música original y efectos sincronizados para el episodio del café de 30 s."""
import math, random, struct, wave
from pathlib import Path
SR=22050;DURATION=30;OUT=Path("out/cafe30-musica-fx.wav");random.seed(42)
EVENTS=[(.1,.7,"impact"),(2.0,.5,"steam"),(5.0,.45,"coin"),(7.5,.45,"coin"),(10.0,.5,"coin"),(12.5,.5,"coin"),(15.0,1.0,"impact"),(17.0,.5,"coin"),(20.0,.8,"riser"),(23.0,.6,"bell"),(25.0,.7,"whoosh"),(28.0,.7,"bell")]
def env(t,s,d):
 x=t-s
 if x<0 or x>d:return 0
 return min(1,x/.025,(d-x)/max(.08,d*.65))
def main():
 OUT.parent.mkdir(exist_ok=True)
 with wave.open(str(OUT),"wb") as w:
  w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);buf=bytearray()
  for i in range(SR*DURATION):
   t=i/SR;beat=.7+.3*math.sin(2*math.pi*1.4*t);music=.055*beat*(math.sin(2*math.pi*130.8*t)+.7*math.sin(2*math.pi*164.8*t)+.5*math.sin(2*math.pi*196*t))
   fx=0
   for s,d,k in EVENTS:
    e=env(t,s,d)
    if e==0:continue
    x=t-s
    if k=="coin" or k=="bell": fx+=.12*e*(math.sin(2*math.pi*880*x)+.6*math.sin(2*math.pi*1320*x))
    elif k=="steam": fx+=.035*e*math.sin(2*math.pi*190*x)
    elif k=="riser": fx+=.08*e*math.sin(2*math.pi*(100+500*x/d)*x)
    elif k=="whoosh": fx+=.07*e*math.sin(2*math.pi*(150+400*x/d)*x)
    else: fx+=.12*e*math.sin(2*math.pi*55*x)*math.exp(-x*4)
   v=int(max(-.7,min(.7,music+fx))*32767);buf.extend(struct.pack("<hh",v,v))
   if len(buf)>65536:w.writeframesraw(buf);buf.clear()
  if buf:w.writeframesraw(buf)
 print(OUT)
if __name__=="__main__":main()
