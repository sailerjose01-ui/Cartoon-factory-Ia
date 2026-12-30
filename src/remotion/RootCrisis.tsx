import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill, Composition, continueRender, delayRender, interpolate,
  spring, staticFile, useCurrentFrame,
} from 'remotion';

const W = 1080, H = 1920, FPS = 30, SCENE = 225;
const C = {ink:'#20242c', cream:'#fff0d5', gold:'#f4c34e', orange:'#e97842', brown:'#563b32', blue:'#8bbac4', red:'#c9584d', green:'#6e9b76'};

type MouthCue = {start:number; end:number; value:string};
const fade = (f:number) => interpolate(f,[0,22],[0,1],{extrapolateRight:'clamp'});

const mouthShape = (value:string) => {
  const shapes: Record<string,{width:number;height:number;borderRadius:string}> = {
    X:{width:48,height:7,borderRadius:'0 0 50% 50%'},
    A:{width:28,height:12,borderRadius:'50%'},
    B:{width:34,height:19,borderRadius:'50%'},
    C:{width:39,height:25,borderRadius:'50%'},
    D:{width:32,height:32,borderRadius:'50%'},
    E:{width:28,height:29,borderRadius:'50%'},
    F:{width:25,height:19,borderRadius:'50%'},
    G:{width:43,height:16,borderRadius:'50%'},
    H:{width:38,height:8,borderRadius:'0 0 50% 50%'},
  };
  return shapes[value] || shapes.X;
};

const Person = ({f=0, kind='mateo', worried=false, reacting=false, cues=[]}:{f?:number;kind?:string;worried?:boolean;reacting?:boolean;cues?:MouthCue[]}) => {
  const reaction = reacting ? spring({frame:f-42,fps:FPS,config:{damping:11,stiffness:125,mass:0.8}}) : 0;
  const cueTime = f/FPS - 0.30;
  const activeCue = cues.find(c => cueTime >= c.start && cueTime < c.end);
  const mouth = mouthShape(activeCue?.value || (reacting && f>44 && f<105 ? 'D' : 'X'));
  const armLeft = worried || reaction > 0.1 ? -68 : 25;
  const armRight = worried || reaction > 0.1 ? 68 : -25;
  return <div style={{position:'absolute',width:260,height:440,transform:`translateY(${Math.sin(f/7)*8 - reaction*42}px) rotate(${reaction*-7}deg)`,transformOrigin:'50% 90%'}}>
    <div style={{position:'absolute',left:48,top:10,width:164,height:170,borderRadius:'48%',background:kind==='don'?'#f3c34f':'#d99b70',border:'10px solid #54392c',boxShadow:'inset 0 0 0 7px #fff3c8'}}>
      <div style={{position:'absolute',left:34,top:58,width:20,height:26,background:'#28211d',borderRadius:'50%'}}/>
      <div style={{position:'absolute',right:34,top:58,width:20,height:26,background:'#28211d',borderRadius:'50%'}}/>
      <div style={{position:'absolute',left:55,top:110,...mouth,background:'#542d2b',border:'3px solid #54392c'}}/>
      {kind==='don'&&<div style={{position:'absolute',left:56,top:12,fontSize:30,color:'#9b641c'}}>★</div>}
    </div>
    <div style={{position:'absolute',left:65,top:178,width:130,height:180,background:kind==='don'?C.orange:'#416c83',border:'9px solid #54392c',borderRadius:'35px 35px 20px 20px'}}/>
    <div style={{position:'absolute',left:5,top:215,width:85,height:22,background:'#d99b70',border:'7px solid #54392c',borderRadius:20,transform:`rotate(${armLeft}deg)`}}/>
    <div style={{position:'absolute',right:0,top:215,width:85,height:22,background:'#d99b70',border:'7px solid #54392c',borderRadius:20,transform:`rotate(${armRight}deg)`}}/>
    <div style={{position:'absolute',left:78,bottom:0,width:43,height:85,background:'#44352f',borderRadius:14}}/>
    <div style={{position:'absolute',right:72,bottom:0,width:43,height:85,background:'#44352f',borderRadius:14}}/>
  </div>;
};

const House = ({f=0,collapse=false}:{f?:number;collapse?:boolean}) => {
  const fall = collapse ? spring({frame:f-67,fps:FPS,config:{damping:17,stiffness:95,mass:1.15}}) : 0;
  const shakeOn = collapse ? interpolate(f,[18,30,66],[0,1,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}) : 0;
  const shakeX = shakeOn*Math.sin(f*2.8)*10;
  const shakeR = shakeOn*Math.sin(f*3.2)*2.6;
  const drop = fall*520;
  const rotation = fall*66;
  return <div style={{position:'absolute',width:360,height:300,left:'50%',top:'48%',opacity:collapse?interpolate(f,[67,175,210],[1,1,0.7],{extrapolateRight:'clamp'}):1,transform:`translate(calc(-50% + ${shakeX}px), calc(-50% + ${drop}px)) rotate(${shakeR+rotation}deg)`,transformOrigin:'50% 100%'}}>
    <div style={{position:'absolute',left:15,top:95,width:330,height:200,background:'#f1d5a8',border:'12px solid #654735'}}/>
    <div style={{position:'absolute',left:-5,top:0,width:370,height:150,background:C.red,clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/>
    <div style={{position:'absolute',left:145,top:185,width:75,height:110,background:'#865a3c',border:'7px solid #54392c'}}/>
    <div style={{position:'absolute',left:45,top:145,width:75,height:70,background:C.blue,border:'8px solid #654735'}}/>
    <div style={{position:'absolute',right:45,top:145,width:75,height:70,background:C.blue,border:'8px solid #654735'}}/>
  </div>;
};

const Prop = ({children,style={}}:any)=><div style={{position:'absolute',fontSize:100,fontWeight:900,textShadow:'0 8px 0 #0003',...style}}>{children}</div>;
const Head = ({children}:any)=><div style={{position:'absolute',top:110,left:65,right:65,zIndex:20,fontFamily:'Arial Black,Arial',fontSize:62,lineHeight:1.08,textAlign:'center',fontWeight:900,color:C.cream,textShadow:'0 6px 0 #0005'}}>{children}</div>;

const Scene = ({i,f,cues}:{i:number;f:number;cues:MouthCue[]}) => {
  const heads=['¿Y SI PIERDES TU CASA?','SU PRIMERA HIPOTECA','LA CUOTA SUBE','MILES NO PODÍAN PAGAR','LA CRISIS DE 2008','FAMILIAS SIN HOGAR','UNA DEUDA EXIGE CUIDADO','¿TÚ HABRÍAS FIRMADO?'];
  const bg=['#9fc6c2','#d9c29a','#a6bdc0','#899ba3','#697b8b','#667783','#b8c9b5','#e6c99d'][i];
  const impact = spring({frame:f-105,fps:FPS,config:{damping:20,stiffness:70}});
  const dustOpacity = interpolate(f,[99,110,170,205],[0,0.78,0.42,0],{extrapolateRight:'clamp'});
  const cameraX = interpolate(f,[100,105,113,128],[0,14,-7,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:bg,overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,transform:`translateX(${i===0?cameraX:0}px)`,background:'linear-gradient(180deg,#ffffff22,transparent 45%,#3d302b33)'}}/>
    <div style={{position:'absolute',top:42,left:55,right:55,fontSize:24,fontWeight:900,letterSpacing:3,color:'#49372e',display:'flex',justifyContent:'space-between'}}><span>LA CUENTA ANIMADA</span><span>2008</span></div>
    <Head>{heads[i]}</Head>
    {i===0&&<>
      <House f={f} collapse/>
      <div style={{position:'absolute',left:'8%',top:'57%'}}><Person f={f} reacting cues={cues}/></div>
      <Prop style={{right:'12%',top:'48%',fontSize:125,opacity:fade(f)}}>🔑</Prop>
      <div style={{position:'absolute',left:'8%',right:'8%',bottom:360,height:170,borderRadius:'50%',background:'radial-gradient(ellipse,#ead7bb 0%,#d5c2a4 35%,transparent 75%)',opacity:dustOpacity*impact,transform:`scale(${0.6+impact*1.3})`}}/>
      {Array.from({length:12},(_,n)=>{const p=interpolate(f,[105,180],[0,1],{extrapolateRight:'clamp'});const a=n/12*Math.PI*2;return <div key={n} style={{position:'absolute',left:'50%',top:1300,width:12,height:12,borderRadius:'50%',background:'#d7b993',opacity:1-p,transform:`translate(${Math.cos(a)*p*280}px,${Math.sin(a)*p*150}px)`}}/>;})}
      <div style={{position:'absolute',inset:0,pointerEvents:'none',background:`linear-gradient(110deg,transparent ${Math.max(0,70-f/3)}%,#20242c99 100%)`}}/>
    </>}
    {i===1&&<><div style={{position:'absolute',left:'10%',top:'47%'}}><Person f={f}/></div><House f={f}/><Prop style={{right:'12%',top:'55%',fontSize:115}}>📄</Prop><Prop style={{left:'39%',top:'70%',fontSize:100}}>✍️</Prop></>}
    {i===2&&<><div style={{position:'absolute',left:'8%',top:'49%'}}><Person f={f} worried/></div><Prop style={{right:'12%',top:'50%',fontSize:150,color:C.red}}>↗</Prop><Prop style={{right:'13%',top:'65%',fontSize:110}}>🧾</Prop><Prop style={{left:'42%',top:'72%',fontSize:95}}>💸</Prop></>}
    {i===3&&<><div style={{position:'absolute',left:'7%',top:'52%'}}><Person f={f} worried/></div>{Array.from({length:6},(_,n)=><Prop key={n} style={{left:`${28+n*10}%`,top:`${47+(n%2)*13}%`,fontSize:85,transform:`translateY(${Math.sin(f/5+n)*10}px)`}}>🏠</Prop>)}<Prop style={{right:'9%',top:'70%',fontSize:115}}>🏦</Prop></>}
    {i===4&&<><Prop style={{left:'13%',top:'46%',fontSize:140}}>📅</Prop><div style={{position:'absolute',left:'43%',top:'50%'}}><Person f={f} worried/></div><Prop style={{right:'10%',top:'48%',fontSize:150}}>🏦</Prop><div style={{position:'absolute',left:'13%',top:'72%',fontSize:70,fontWeight:900,color:C.cream}}>2008</div></>}
    {i===5&&<><House f={f}/><div style={{position:'absolute',left:'9%',top:'58%'}}><Person f={f} worried/></div><Prop style={{right:'12%',top:'53%',fontSize:130}}>📦</Prop><Prop style={{right:'18%',top:'68%',fontSize:100}}>🔑</Prop></>}
    {i===6&&<><div style={{position:'absolute',left:'8%',top:'51%'}}><Person f={f} worried/></div><div style={{position:'absolute',right:'8%',top:'49%'}}><Person f={f} kind="don"/></div><Prop style={{left:'36%',top:'52%',fontSize:125}}>🧮</Prop><Prop style={{left:'39%',top:'70%',fontSize:100}}>🪙</Prop></>}
    {i===7&&<><House f={f}/><div style={{position:'absolute',left:'8%',top:'58%'}}><Person f={f}/></div><div style={{position:'absolute',right:'7%',top:'54%'}}><Person f={f} kind="don"/></div><Prop style={{left:'43%',top:'70%',fontSize:95}}>❓</Prop></>}
    <div style={{position:'absolute',bottom:145,left:65,right:65,textAlign:'center',fontSize:35,fontWeight:900,color:C.cream,textShadow:'0 4px 0 #0007'}}>LA CUENTA ANIMADA</div>
    <div style={{position:'absolute',bottom:85,left:65,right:65,height:10,background:'#0003',borderRadius:10}}><div style={{height:10,width:`${((i*SCENE+f)/1800)*100}%`,background:C.gold,borderRadius:10}}/></div>
  </AbsoluteFill>;
};

const Video = () => {
  const frame = useCurrentFrame();
  const i = Math.min(7,Math.floor(frame/SCENE));
  const [cues,setCues] = useState<MouthCue[]>([]);
  const [handle] = useState(() => delayRender('Cargando sincronización labial'));
  useEffect(() => {
    fetch(staticFile('escena-01-lipsync.json'))
      .then(r => {if(!r.ok) throw new Error('No existe el archivo de sincronización'); return r.json();})
      .then(data => setCues(Array.isArray(data.mouthCues) ? data.mouthCues : []))
      .catch(error => console.warn('Lip sync no disponible:',error))
      .finally(() => continueRender(handle));
  },[handle]);
  return <Scene i={i} f={frame-i*SCENE} cues={i===0?cues:[]}/>;
};

export const Root:React.FC = () => <Composition id="Crisis2008" component={Video} durationInFrames={1800} fps={FPS} width={W} height={H}/>;
