import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame} from 'remotion';

const C = {
  ink: '#24170f', cream: '#fff1d5', gold: '#f8c542', gold2: '#e69b22',
  orange: '#f07835', brown: '#75452d', brown2: '#4b2c20',
  wallet: '#9b603b', walletLight: '#c98a59', beige: '#f2d8ad',
  green: '#65b879', blue: '#4c8eaa', red: '#e65e45', white: '#fffaf0',
};
const W = 1080, H = 1920, FPS = 30, SCENE = 225;
const clamp = (n:number,a:number,b:number) => Math.max(a,Math.min(b,n));
const ease = (f:number,d=18) => interpolate(f,[0,d],[0,1],{extrapolateRight:'clamp'});
const bounce = (f:number,amp=18) => Math.sin(f/5)*amp*Math.exp(-f/70);
const coinStyle:React.CSSProperties = {
  width:164,height:164,borderRadius:'50%',border:'12px solid #9b5b17',
  background:'radial-gradient(circle at 34% 25%,#fff0a0 0%,#ffd34d 35%,#e69a20 78%,#bd7418 100%)',
  boxShadow:'inset 0 0 0 7px #ffe58b,0 18px 0 #754515,0 26px 35px #0005',
  position:'relative',display:'flex',alignItems:'center',justifyContent:'center',
};
const Title = ({children,size=66,color=C.cream,style={}}:any) => <div style={{
  fontFamily:'Arial Black,Arial,sans-serif',fontSize:size,fontWeight:900,lineHeight:1.06,
  color,textAlign:'center',letterSpacing:-2,textShadow:'0 5px 0 #0005',...style
}}>{children}</div>;
const CharacterLabel = ({children}:any) => <div style={{fontFamily:'Arial,sans-serif',fontWeight:900,fontSize:22,letterSpacing:3,color:C.gold}}>{children}</div>;

const DonMonedon = ({f=0,scale=1,style={}}:any) => {
  const blink = Math.floor(f/83)%4===0 && f%83<5;
  const mouth = Math.sin(f/4)>0.35 ? 1 : 0;
  return <div style={{position:'relative',width:250,height:330,transform:`scale(${scale})`,...style}}>
    <div style={{position:'absolute',left:27,top:14,width:196,height:196,borderRadius:'50%',background:'linear-gradient(145deg,#ffe88b,#f7bd32 55%,#dc8a19)',border:'11px solid #985a18',boxShadow:'inset 0 0 0 7px #ffdf75,0 17px 0 #754515',zIndex:2}}>
      <div style={{position:'absolute',left:45,top:60,width:24,height:blink?5:32,background:C.ink,borderRadius:'50%'}}/>
      <div style={{position:'absolute',right:45,top:60,width:24,height:blink?5:32,background:C.ink,borderRadius:'50%'}}/>
      <div style={{position:'absolute',left:28,top:43,width:45,height:10,borderTop:'8px solid #754515',borderRadius:'50%',transform:'rotate(-12deg)'}}/>
      <div style={{position:'absolute',right:28,top:43,width:45,height:10,borderTop:'8px solid #754515',borderRadius:'50%',transform:'rotate(12deg)'}}/>
      <div style={{position:'absolute',left:66,top:116,width:62,height:mouth?28:12,borderBottom:'8px solid #713d1c',borderRadius:'0 0 50% 50%'}}/>
      <div style={{position:'absolute',left:73,top:17,fontSize:24,fontWeight:900,color:'#a66b1d'}}>★</div>
    </div>
    <div style={{position:'absolute',left:84,top:190,width:82,height:92,background:C.orange,border:'8px solid #9d4b2b',borderRadius:'24px 24px 16px 16px',zIndex:1}}/>
    <div style={{position:'absolute',left:9,top:213,width:84,height:20,background:C.gold,border:'5px solid #9d5c19',borderRadius:20,transform:'rotate(-25deg)'}}/>
    <div style={{position:'absolute',right:3,top:213,width:84,height:20,background:C.gold,border:'5px solid #9d5c19',borderRadius:20,transform:'rotate(25deg)'}}/>
    <div style={{position:'absolute',left:82,bottom:0,width:42,height:57,background:C.brown,borderRadius:'12px 12px 7px 7px'}}/>
    <div style={{position:'absolute',right:79,bottom:0,width:42,height:57,background:C.brown,borderRadius:'12px 12px 7px 7px'}}/>
    <div style={{position:'absolute',left:70,bottom:0,width:65,height:19,background:C.ink,borderRadius:'50%'}}/>
    <div style={{position:'absolute',right:64,bottom:0,width:65,height:19,background:C.ink,borderRadius:'50%'}}/>
  </div>;
};

const Carterin = ({f=0,scale=1,style={}}:any) => {
  const blink = Math.floor(f/97)%3===0 && f%97<5;
  const mouth = Math.sin(f/3.5)>0.15 ? 1 : 0;
  return <div style={{position:'relative',width:260,height:300,transform:`scale(${scale})`,...style}}>
    <div style={{position:'absolute',left:29,top:24,width:202,height:174,background:'linear-gradient(145deg,#c98b5d,#92542f)',border:'10px solid #4b2c20',borderRadius:'30px 30px 44px 44px',boxShadow:'inset 0 0 0 7px #d8a477,0 17px 0 #3b241b'}}>
      <div style={{position:'absolute',left:39,top:52,width:22,height:29,background:C.ink,borderRadius:'50%'}}/>
      <div style={{position:'absolute',right:39,top:52,width:22,height:29,background:C.ink,borderRadius:'50%'}}/>
      <div style={{position:'absolute',left:30,top:37,width:42,height:9,borderTop:'7px solid #4b2c20',borderRadius:'50%',transform:'rotate(8deg)'}}/>
      <div style={{position:'absolute',right:30,top:37,width:42,height:9,borderTop:'7px solid #4b2c20',borderRadius:'50%',transform:'rotate(-8deg)'}}/>
      <div style={{position:'absolute',left:76,top:104,width:48,height:mouth?24:9,borderBottom:'7px solid #4b2c20',borderRadius:'0 0 50% 50%'}}/>
      <div style={{position:'absolute',left:0,right:0,bottom:25,height:12,background:'#e8c49a',borderTop:'5px solid #4b2c20'}}/>
      <div style={{position:'absolute',left:14,top:10,fontSize:17,color:'#f4d4ae',fontWeight:900}}>••••</div>
    </div>
    <div style={{position:'absolute',left:5,top:116,width:47,height:17,background:C.walletLight,border:'5px solid #4b2c20',borderRadius:15,transform:'rotate(30deg)'}}/>
    <div style={{position:'absolute',right:4,top:116,width:47,height:17,background:C.walletLight,border:'5px solid #4b2c20',borderRadius:15,transform:'rotate(-30deg)'}}/>
    <div style={{position:'absolute',left:76,bottom:0,width:42,height:68,background:C.brown2,borderRadius:16}}/>
    <div style={{position:'absolute',right:76,bottom:0,width:42,height:68,background:C.brown2,borderRadius:16}}/>
    <div style={{position:'absolute',left:61,bottom:0,width:68,height:18,background:C.ink,borderRadius:'50%'}}/>
    <div style={{position:'absolute',right:60,bottom:0,width:68,height:18,background:C.ink,borderRadius:'50%'}}/>
  </div>;
};

const CoffeeCup = ({f=0,tilt=0,scale=1}:any) => <div style={{position:'relative',width:180,height:150,transform:`scale(${scale}) rotate(${tilt}deg)`}}>
  <div style={{position:'absolute',left:20,top:25,width:116,height:100,background:'linear-gradient(90deg,#fff8e8,#e9d9bd)',border:'9px solid #80543a',borderRadius:'12px 12px 42px 42px',boxShadow:'0 13px 0 #6a432f'}}/>
  <div style={{position:'absolute',left:36,top:30,width:83,height:17,background:'#5a301d',borderRadius:'50%'}}/>
  <div style={{position:'absolute',right:0,top:48,width:55,height:54,border:'11px solid #80543a',borderLeft:0,borderRadius:'0 28px 28px 0'}}/>
  {[0,1,2].map(n=><div key={n} style={{position:'absolute',left:47+n*28,top:Math.sin(f/5+n)*8,width:5,height:25,background:'#ffffff99',borderRadius:10,opacity:.7}}/>)}
</div>;

const CoinProp = ({f=0,size=56,face=false}:any) => <div style={{width:size,height:size,borderRadius:'50%',background:'linear-gradient(145deg,#fff09a,#f8c542 60%,#cf8116)',border:'6px solid #9b641c',boxShadow:'0 7px 0 #754515',display:'flex',alignItems:'center',justifyContent:'center',fontSize:size*.48,fontWeight:900,color:'#885019',transform:`rotate(${f*7}deg)`}}>{face?'•ᴗ•':'$'}</div>;

const PiggyBank = ({f=0,empty=false}:any) => <div style={{position:'relative',width:270,height:210,background:'linear-gradient(145deg,#ff9c91,#dc655f)',border:'10px solid #783b35',borderRadius:'48% 48% 42% 42%',boxShadow:'0 18px 0 #6c3931'}}>
  <div style={{position:'absolute',left:45,top:-31,width:60,height:65,background:'#f28a80',border:'8px solid #783b35',borderRadius:'8px 40px 8px 30px',transform:'rotate(-18deg)'}}/>
  <div style={{position:'absolute',right:45,top:-31,width:60,height:65,background:'#f28a80',border:'8px solid #783b35',borderRadius:'40px 8px 30px 8px',transform:'rotate(18deg)'}}/>
  <div style={{position:'absolute',left:67,top:68,width:19,height:23,background:C.ink,borderRadius:'50%'}}/>
  <div style={{position:'absolute',right:67,top:68,width:19,height:23,background:C.ink,borderRadius:'50%'}}/>
  <div style={{position:'absolute',left:112,top:105,width:40,height:20,borderBottom:'7px solid #783b35',borderRadius:'50%'}}/>
  <div style={{position:'absolute',left:92,top:14,width:86,height:10,background:'#783b35',borderRadius:8}}/>
  <div style={{position:'absolute',left:43,bottom:-23,width:53,height:34,background:'#d65f5b',border:'7px solid #783b35',borderRadius:18}}/>
  <div style={{position:'absolute',right:43,bottom:-23,width:53,height:34,background:'#d65f5b',border:'7px solid #783b35',borderRadius:18}}/>
  {empty && <div style={{position:'absolute',left:115,top:119,fontSize:28,color:C.gold}}>?</div>}
</div>;

const CoinRain = ({f=0,count=10}:any) => <>{Array.from({length:count},(_,i)=><div key={i} style={{position:'absolute',left:`${12+(i*19)%78}%`,top:`${interpolate((f*3+i*71)%230,[0,230],[-10,110])}%`,opacity:.95,transform:`rotate(${f*9+i*27}deg)`}}><CoinProp f={f+i} size={44}/></div>)}</>;

const Background = ({f=0,kind='home'}:any) => {
 const bg=kind==='shop'?'linear-gradient(180deg,#8bc1c2 0%,#d8edda 54%,#d99a58 54%,#b96f3d 100%)':kind==='city'?'linear-gradient(180deg,#80b8c7 0%,#d8e9d5 65%,#b6a17a 65%)':'linear-gradient(180deg,#f7dca8 0%,#fff0d1 68%,#c98753 68%)';
 return <AbsoluteFill style={{background:bg}}>
   {kind==='home' && <><div style={{position:'absolute',left:0,right:0,top:'15%',height:6,background:'#d9b98a'}}/><div style={{position:'absolute',left:'8%',top:'18%',width:220,height:230,background:'#b7dce0',border:'13px solid #8a593b',boxShadow:'inset 0 0 0 8px #fff0d1'}}/><div style={{position:'absolute',left:'18%',top:'18%',height:230,width:12,background:'#8a593b'}}/><div style={{position:'absolute',left:'8%',top:'31%',width:220,height:12,background:'#8a593b'}}/></>}
   {kind==='shop' && <><div style={{position:'absolute',top:'8%',left:'12%',right:'12%',height:'38%',background:'#f7c66a',border:'12px solid #754b36',borderRadius:20}}/><div style={{position:'absolute',top:'9%',left:'12%',right:'12%',height:55,background:'#e36c42',borderRadius:'8px 8px 0 0'}}/><div style={{position:'absolute',top:'20%',left:'20%',fontSize:42,fontWeight:900,color:'#5a3928'}}>CAFÉ DE LA ESQUINA</div><div style={{position:'absolute',left:0,right:0,top:'55%',height:30,background:'#875337'}}/></>}
   {kind==='city' && Array.from({length:7},(_,i)=><div key={i} style={{position:'absolute',bottom:'35%',left:`${i*15-2}%`,width:150,height:300+(i%3)*85,background:i%2?'#e7a56b':'#e6c58d',border:'8px solid #96694b'}}><div style={{position:'absolute',inset:22,background:'repeating-linear-gradient(90deg,#8fc4ca 0 26px,transparent 26px 45px),repeating-linear-gradient(0deg,transparent 0 36px,#8fc4ca 36px 62px)' }}/></div>)}
 </AbsoluteFill>;
};

const Speech = ({children,top='19%',left='8%',width='84%'}:any) => <div style={{position:'absolute',top,left,width,background:C.white,color:C.brown2,padding:'20px 28px',borderRadius:28,border:'7px solid #4b2c20',fontFamily:'Arial',fontWeight:900,fontSize:38,textAlign:'center',boxShadow:'0 12px 0 #0003'}}>{children}</div>;
const CoinTrail = ({f=0}:any) => <div style={{position:'absolute',left:'3%',right:'3%',top:'57%',height:18,background:'#d6a13c',borderRadius:20,boxShadow:'0 8px 0 #83551c'}}>{Array.from({length:16},(_,i)=><div key={i} style={{position:'absolute',left:`${i*6.2}%`,top:-28,transform:`translateY(${Math.sin(f/5+i)*10}px)`}}><CoinProp f={f+i} size={38}/></div>)}</div>;

const SceneContent = ({index,f}: {index:number;f:number}) => {
 const enter=ease(f,22), bob=bounce(f);
 const titleStyle:React.CSSProperties={position:'absolute',top:100,left:60,right:60,zIndex:10};
 const sub=(s:string)=> <div style={{position:'absolute',bottom:155,left:75,right:75,fontFamily:'Arial',fontSize:26,color:C.cream,textAlign:'center',fontWeight:700,letterSpacing:1}}>LA CUENTA ANIMADA</div>;
 switch(index){
  case 0: return <Background f={f}><></></Background>;
  default: return null;
 }
};

const Scene = ({index,f}: {index:number;f:number}) => {
 const bgKind = index===1?'shop':index===3?'city':'home';
 const headline = [
  '¿POR QUÉ TU CAFÉ TE CUESTA MÁS DE LO QUE CREES?',
  '1 CAFÉ = $6.000','365 DÍAS','ESE DINERO SE VA SOLO',
  '10 AÑOS = $21.900.000','', 'EL PROBLEMA NO ES EL CAFÉ. ES NO DECIDIRLO.',
  'CADA DECISIÓN TIENE UN PRECIO'
 ][index];
 const showTitle = index!==5;
 const titleTop = index===0?120:index===4?100:index===6?105:110;
 const titleSize = index===0?57:index===4?62:index===6?57:70;
 const enter=ease(f,22), bob=bounce(f);
 const progress=(index*SCENE+f)/(8*SCENE)*100;
 return <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}>
  <Background f={f} kind={bgKind}/>
  <div style={{position:'absolute',top:42,left:55,right:55,display:'flex',justifyContent:'space-between',zIndex:30,fontFamily:'Arial',fontSize:23,fontWeight:900,color:C.brown2,letterSpacing:2}}>
   <span>LA CUENTA ANIMADA</span><span>EP. 01</span>
  </div>
  {showTitle && <div style={{...{position:'absolute',top:titleTop,left:58,right:58,zIndex:20,opacity:enter,transform:`translateY(${(1-enter)*45}px) scale(${.95+.05*enter})`}}}><Title size={titleSize}>{index===4?<>10 AÑOS = <span style={{color:C.gold}}>$21.900.000</span><br/><span style={{fontSize:30}}>(sin intereses)</span></>:index===6?<>EL PROBLEMA NO ES EL CAFÉ.<br/><span style={{color:C.gold}}>ES NO DECIDIRLO.</span></>:index===0?<>¿POR QUÉ TU CAFÉ<br/>TE CUESTA MÁS<br/>DE LO QUE CREES?</>:index===1?<>1 CAFÉ <span style={{color:C.gold}}>= $6.000</span></>:index===2?<>365 <span style={{color:C.gold}}>DÍAS</span></>:index===3?<>ESE DINERO<br/><span style={{color:C.gold}}>SE VA SOLO</span></>:<>CADA DECISIÓN<br/>TIENE UN PRECIO</>}</Title></div>}
  {index===0 && <>
    <div style={{position:'absolute',left:'6%',top:'42%',transform:`translateY(${bob}px) rotate(${interpolate(f,[35,90],[0,-13],{extrapolateRight:'clamp'})}deg)`,zIndex:8}}><CoffeeCup f={f} tilt={interpolate(f,[35,90],[0,-13],{extrapolateRight:'clamp'})}/></div>
    <div style={{position:'absolute',right:'3%',top:'42%',transform:`translateY(${Math.sin(f/6)*8}px)`,zIndex:9}}><DonMonedon f={f} scale={1.12}/></div>
    <div style={{position:'absolute',left:`${interpolate(f,[65,145],[26,7],{extrapolateRight:'clamp'})}%`,top:`${interpolate(f,[65,145],[59,86],{extrapolateRight:'clamp'})}%`,zIndex:12,transform:`rotate(${f*13}deg)`}}><CoinProp f={f} size={64}/></div>
    <Speech top="29%" left="10%" width="47%">«Solo es un café. ¿Qué tanto puede costar?»</Speech>
  </>}
  {index===1 && <>
    <div style={{position:'absolute',left:'4%',top:'43%',zIndex:8}}><DonMonedon f={f} scale={1.05}/></div>
    <div style={{position:'absolute',right:'4%',top:'44%',zIndex:8}}><Carterin f={f} scale={.92}/></div>
    <div style={{position:'absolute',left:'31%',top:'54%',width:'38%',height:22,background:'#754b36',borderRadius:10,zIndex:7}}/>
    <div style={{position:'absolute',left:'46%',top:'46%',zIndex:10,transform:`translateX(${Math.sin(f/6)*22}px)`}}><CoinProp f={f} face size={78}/></div>
    <div style={{position:'absolute',left:'43%',top:'66%',zIndex:12}}><CoffeeCup f={f} scale={.78}/></div>
    <Speech top="30%" left="20%" width="60%">«Una moneda más. Como si nada.»</Speech>
  </>}
  {index===2 && <>
    <div style={{position:'absolute',left:'8%',right:'8%',top:'39%',height:650,background:'#f5e5c6',border:'12px solid #86573b',borderRadius:26,boxShadow:'0 25px 0 #71472f',zIndex:6,overflow:'hidden'}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gridTemplateRows:'repeat(5,1fr)',height:'100%',gap:8,padding:16}}>
       {Array.from({length:35},(_,i)=><div key={i} style={{background:'#fffaf0',border:'3px solid #d8c3a0',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:27,fontWeight:900,color:C.brown,opacity:clamp((f-i*5)/20,0,1),transform:`translateY(${interpolate(f,[i*5,i*5+20],[28,0],{extrapolateRight:'clamp'})}px)`}}>{i+1}<span style={{fontSize:22,color:C.gold}}>●</span></div>)}
      </div>
    </div>
    <div style={{position:'absolute',left:'7%',top:'75%',zIndex:15}}><CoinProp f={f} size={65}/></div>
    <div style={{position:'absolute',right:'7%',top:'75%',zIndex:15}}><CoinProp f={f+8} size={65}/></div>
    <div style={{position:'absolute',left:'14%',top:'82%',zIndex:14}}><DonMonedon f={f} scale={.62}/></div>
    <div style={{position:'absolute',right:'10%',top:'84%',zIndex:14}}><Carterin f={f} scale={.55}/></div>
    <div style={{position:'absolute',left:'7%',top:'34%',fontSize:42,fontWeight:900,color:C.brown2}}>ENERO → DICIEMBRE</div>
  </>}
  {index===3 && <>
    <CoinTrail f={f}/>
    <div style={{position:'absolute',left:'4%',top:'40%',zIndex:12}}><DonMonedon f={f} scale={.88}/></div>
    <div style={{position:'absolute',right:'6%',top:'40%',zIndex:12}}><Carterin f={f} scale={.75}/></div>
    <div style={{position:'absolute',left:'8%',top:'76%',fontSize:32,color:C.brown2,fontWeight:900}}>CASA</div>
    <div style={{position:'absolute',right:'8%',top:'76%',fontSize:32,color:C.brown2,fontWeight:900}}>TIENDA</div>
    <Speech top="31%" left="20%" width="60%">«Y cuando miras atrás, ya se fue.»</Speech>
  </>}
  {index===4 && <>
    <div style={{position:'absolute',left:'5%',top:'39%',zIndex:9}}><DonMonedon f={f} scale={.82}/></div>
    <div style={{position:'absolute',right:'4%',top:'47%',zIndex:9}}><Carterin f={f} scale={.8}/></div>
    <div style={{position:'absolute',left:'33%',top:'54%',zIndex:8}}><PiggyBank f={f} empty/></div>
    {Array.from({length:7},(_,i)=><div key={`tower-${i}`} style={{position:'absolute',left:`${43+(i%2)*5}%`,top:`${interpolate(f,[55,175],[72-i*7,68-i*7],{extrapolateRight:'clamp'})}%`,zIndex:12,opacity:ease(f-45,24)}}><CoinProp f={f+i} size={66}/></div>)}
    <div style={{position:'absolute',left:'43%',top:'58%',zIndex:11,transform:`translateY(${Math.sin(f/5)*8}px)`}}><CoinProp f={f} size={58}/></div>
    {Array.from({length:10},(_,i)=><div key={i} style={{position:'absolute',left:`${30+(i%4)*12}%`,top:`${interpolate(f,[45,175],[82-(i%3)*4,30+(i%4)*7],{extrapolateRight:'clamp'})}%`,zIndex:13,transform:`rotate(${f*4+i*33}deg) scale(${ease(f-35,25)})`}}><CoinProp f={f+i} size={54}/></div>)}
    <div style={{position:'absolute',left:'45%',top:'24%',zIndex:18,fontSize:90,color:C.gold,fontWeight:900,opacity:ease(f-80,25)}}>↟</div>
    <Speech top="36%" left="29%" width="43%">«¿Tanto?»</Speech>
  </>}
  {index===5 && <>
    <div style={{position:'absolute',left:'7%',top:'48%',zIndex:10}}><DonMonedon f={f} scale={.94}/></div>
    <div style={{position:'absolute',right:'7%',top:'48%',zIndex:10}}><Carterin f={f} scale={.94}/></div>
    <div style={{position:'absolute',left:'29%',top:'42%',zIndex:7,opacity:.9}}>{Array.from({length:8},(_,i)=><div key={i} style={{position:'absolute',left:`${(i%2)*48}px`,top:`${-i*34}px`}}><CoinProp f={f+i} size={54}/></div>)}</div>
    <Speech top="25%" left="21%" width="58%">«No se trata de dejarlo. Se trata de decidirlo.»</Speech>
  </>}
  {index===6 && <>
    <div style={{position:'absolute',left:'9%',top:'48%',zIndex:10}}><CoffeeCup f={f} scale={1.12}/></div>
    <div style={{position:'absolute',right:'8%',top:'47%',zIndex:10}}><PiggyBank f={f}/></div>
    <div style={{position:'absolute',left:'12%',top:'70%',width:'76%',height:25,background:'#754b36',borderRadius:20,zIndex:8}}/>
    <div style={{position:'absolute',left:'17%',top:'72%',width:`${interpolate(f,[0,225],[66,12],{extrapolateRight:'clamp'})}%`,height:17,background:'#6b3822',borderRadius:15,zIndex:9}}/>
    <div style={{position:'absolute',right:'17%',top:'72%',width:`${interpolate(f,[0,225],[12,66],{extrapolateRight:'clamp'})}%`,height:17,background:C.gold,borderRadius:15,zIndex:9}}/>
    <div style={{position:'absolute',left:'14%',top:'80%',fontSize:30,color:C.brown2,fontWeight:900}}>GASTO</div>
    <div style={{position:'absolute',right:'13%',top:'80%',fontSize:30,color:C.brown2,fontWeight:900}}>AHORRO</div>
  </>}
  {index===7 && <>
    <div style={{position:'absolute',left:'13%',top:'47%',zIndex:9}}><DonMonedon f={f} scale={.98}/></div>
    <div style={{position:'absolute',right:'13%',top:'48%',zIndex:9}}><Carterin f={f} scale={.95}/></div>
    <div style={{position:'absolute',left:'34%',top:'48%',zIndex:12}}><CoffeeCup f={f} scale={.65}/></div>
    <div style={{position:'absolute',right:'34%',top:'60%',zIndex:12}}><PiggyBank f={f}/></div>
    <div style={{position:'absolute',left:'49%',top:`${interpolate(f,[60,160],[67,76],{extrapolateRight:'clamp'})}%`,zIndex:16,transform:`rotate(${f*12}deg)`}}><CoinProp f={f} size={62}/></div>
    <div style={{position:'absolute',left:'25%',top:'28%',zIndex:20}}><Speech top="0" left="0" width="100%">¡Salud por decidir!</Speech></div>
  </>}
  {index!==5 && <div style={{position:'absolute',top:index===0?760:780,left:70,right:70,zIndex:25}}><Title size={index===0?32:index===4?34:index===6?35:42} color={index===1||index===2||index===3?C.gold:C.white}>{index===0?'«Solo es un café. ¿Qué tanto puede costar?»':index===1?'«Una moneda más. Como si nada.»':index===2?'«Todos los días. Sin pensar.»':index===3?'«Y cuando miras atrás, ya se fue.»':index===4?'«¿Tanto?»':index===6?'«El café no es el problema. El problema es no decidir.»':'«Esto es La Cuenta Animada. Cada decisión tiene un precio.»'}</Title></div>}
  <div style={{position:'absolute',bottom:90,left:65,right:65,zIndex:30,height:9,background:'#0003',borderRadius:10}}><div style={{height:9,width:`${progress}%`,background:C.gold,borderRadius:10}}/></div>
  <div style={{position:'absolute',bottom:35,left:0,right:0,textAlign:'center',fontFamily:'Arial',fontWeight:900,fontSize:22,color:C.brown2,letterSpacing:3,zIndex:30}}>CADA DECISIÓN TIENE UN PRECIO</div>
 </AbsoluteFill>;
};

const Video60s = () => {
 const frame=useCurrentFrame();
 const index=Math.min(7,Math.floor(frame/SCENE));
 const local=frame-index*SCENE;
 return <Scene index={index} f={local}/>;
};
export const Root:React.FC = () => <Composition id="LaCuentaAnimada" component={Video60s} durationInFrames={1800} fps={FPS} width={W} height={H}/>;
