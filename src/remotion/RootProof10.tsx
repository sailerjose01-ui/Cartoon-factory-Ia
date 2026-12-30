import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const W=1080,H=1920,FPS=30,D=300;
const C={ink:'#302018',cream:'#fff0d2',gold:'#f8c84e',orange:'#ef8649',brown:'#70432e',dark:'#45291e',mint:'#9bbd9b',paper:'#fffaf0'};
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const out=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const ease=(f:number,a:number,b:number)=>{const t=out(f,a,b);return 1-Math.pow(1-t,3)};
const Caption=({children,top=1420}:any)=><div style={{position:'absolute',left:75,right:75,top,fontFamily:'Arial Black,Arial,sans-serif',fontSize:57,lineHeight:1.08,textAlign:'center',fontWeight:900,color:C.paper,textShadow:'0 4px 0 #39271e,0 8px 20px #0009',letterSpacing:-1}}>{children}</div>;
const Coin=({size=92,rotation=0}:any)=><div style={{width:size,height:size,borderRadius:'50%',display:'grid',placeItems:'center',background:'radial-gradient(circle at 32% 24%,#fff4ad 0%,#f8c84e 48%,#d88b22 100%)',border:'9px solid #99601d',boxShadow:'inset 0 0 0 5px #ffe99a,0 12px 0 #704515,0 18px 26px #44291d55',fontFamily:'Arial Black',fontSize:size*.46,color:'#805019',transform:`rotate(${rotation}deg)`}}>$</div>;
const DonMonedon=({f}:any)=>{
 const blink=(f%113)<5, shock=f>118&&f<205;
 const bob=Math.sin(f/7)*7;
 const mouth=shock?48:Math.max(9,18+Math.sin(f/5)*8);
 const arm=interpolate(f,[100,130,175,220],[18,-28,-20,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{position:'relative',width:440,height:570,transform:`translateY(${bob}px)`}}>
  <div style={{position:'absolute',left:85,top:45,width:270,height:270,borderRadius:'50%',background:'radial-gradient(circle at 32% 22%,#fff0a2,#f8c64d 55%,#d88b20)',border:'14px solid #94591b',boxShadow:'inset 0 0 0 9px #ffe48b,0 25px 0 #704515,0 38px 45px #42271855'}}>
   <div style={{position:'absolute',left:64,top:92,width:32,height:blink?6:39,background:C.dark,borderRadius:'50%'}}/>
   <div style={{position:'absolute',right:64,top:92,width:32,height:blink?6:39,background:C.dark,borderRadius:'50%'}}/>
   <div style={{position:'absolute',left:52,top:68,width:62,height:12,borderTop:'10px solid #704515',borderRadius:'50%',transform:'rotate(-12deg)'}}/>
   <div style={{position:'absolute',right:52,top:68,width:62,height:12,borderTop:'10px solid #704515',borderRadius:'50%',transform:'rotate(12deg)'}}/>
   <div style={{position:'absolute',left:106,top:172,width:58,height:mouth,background:shock?'#54271d':'transparent',borderBottom:'9px solid #54271d',borderRadius:'0 0 50% 50%'}}/>
   <div style={{position:'absolute',left:120,top:22,fontSize:31,color:'#a76a1d'}}>★</div>
  </div>
  <div style={{position:'absolute',left:154,top:300,width:132,height:155,background:'linear-gradient(90deg,#e96e3e,#f59a58)',border:'11px solid #8f482b',borderRadius:'34px 34px 22px 22px',boxShadow:'0 18px 0 #6c3827'}}/>
  <div style={{position:'absolute',left:55,top:320,width:125,height:35,background:C.gold,border:'9px solid #94591b',borderRadius:30,transform:`rotate(${arm}deg)`,transformOrigin:'right center'}}/>
  <div style={{position:'absolute',right:40,top:320,width:125,height:35,background:C.gold,border:'9px solid #94591b',borderRadius:30,transform:`rotate(${-arm}deg)`,transformOrigin:'left center'}}/>
  <div style={{position:'absolute',left:155,bottom:0,width:58,height:112,background:C.brown,borderRadius:18}}/>
  <div style={{position:'absolute',right:154,bottom:0,width:58,height:112,background:C.brown,borderRadius:18}}/>
  <div style={{position:'absolute',left:126,bottom:0,width:100,height:28,background:C.ink,borderRadius:'50%'}}/>
  <div style={{position:'absolute',right:122,bottom:0,width:100,height:28,background:C.ink,borderRadius:'50%'}}/>
 </div>;
};
const Cup=({f,tilt=0}:any)=><div style={{position:'relative',width:220,height:190,transform:`rotate(${tilt+Math.sin(f/8)*3}deg)`}}>
 <div style={{position:'absolute',left:16,top:38,width:148,height:118,background:'linear-gradient(90deg,#fffdf3,#e8d8ba)',border:'12px solid #80543a',borderRadius:'16px 16px 48px 48px',boxShadow:'0 15px 0 #613d2b'}}/>
 <div style={{position:'absolute',left:38,top:44,width:106,height:19,background:'#59331f',borderRadius:'50%'}}/>
 <div style={{position:'absolute',right:0,top:60,width:70,height:64,border:'13px solid #80543a',borderLeft:0,borderRadius:'0 35px 35px 0'}}/>
 <div style={{position:'absolute',left:55,top:0,fontSize:48,color:'#fff',opacity:.8,transform:`translateY(${Math.sin(f/5)*8}px)`}}>〰</div>
 </div>;
const Scene=()=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const camera=1+0.045*ease(f,0,42)+0.04*ease(f,115,190);
 const cupX=interpolate(f,[0,68,112,150],[610,610,500,390],{extrapolateRight:'clamp'});
 const cupY=interpolate(f,[0,68,112,150],[880,880,820,780],{extrapolateRight:'clamp'});
 const spill=out(f,110,148), coins=out(f,142,192), title=out(f,0,18);
 const count=10;
 return <AbsoluteFill style={{background:'linear-gradient(180deg,#f4d9a7 0%,#fff0d1 63%,#c98755 63%,#a9663f 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{transform:`scale(${camera})`,transformOrigin:'50% 52%'}}>
   <div style={{position:'absolute',left:0,right:0,top:270,height:8,background:'#d7b98b'}}/>
   <div style={{position:'absolute',left:75,top:310,width:260,height:310,background:'linear-gradient(145deg,#a9d4d7,#e0f0dc)',border:'17px solid #81553b',boxShadow:'inset 0 0 0 8px #fff0d1'}}/>
   <div style={{position:'absolute',left:195,top:310,width:14,height:310,background:'#81553b'}}/>
   <div style={{position:'absolute',left:75,top:455,width:260,height:14,background:'#81553b'}}/>
   <div style={{position:'absolute',left:0,right:0,top:1250,height:30,background:'#8b5437',boxShadow:'0 14px 0 #6e422e'}}/>
   <div style={{position:'absolute',left:80,top:1250,width:920,height:18,background:'#edc28c',borderRadius:12}}/>
   <div style={{position:'absolute',left:120,top:1300,width:840,height:18,background:'#6c402c',opacity:.35,borderRadius:'50%',filter:'blur(8px)'}}/>
   <div style={{position:'absolute',left:80,top:650,transform:`translateY(${Math.sin(f/7)*7}px)`}}><DonMonedon f={f}/></div>
   <div style={{position:'absolute',left:cupX,top:cupY,transform:`translateY(${Math.sin(f/9)*5}px) scale(${1+0.04*Math.sin(f/6)})`}}><Cup f={f} tilt={f>112?-12:0}/></div>
   {Array.from({length:count},(_,i)=>{
    const start=140+i*3.8, p=out(f,start,start+22), x=interpolate(p,[0,1],[cupX+75,170+(i%5)*165]), y=interpolate(p,[0,1],[cupY+75,1150-(i%3)*42])-Math.sin(p*Math.PI)*95;
    return <div key={i} style={{position:'absolute',left:x,top:y,opacity:p,transform:`rotate(${f*8+i*29}deg) scale(${.55+.45*p})`}}><Coin size={66} rotation={i*8}/></div>;
   })}
   <div style={{position:'absolute',left:610,top:1050,width:300,height:100,background:'#3b241c22',borderRadius:'50%',filter:'blur(18px)',opacity:spill}}/>
   <div style={{position:'absolute',right:80,top:710,opacity:coins,transform:`scale(${.8+.2*coins}) rotate(${(1-coins)*-12}deg)`}}><Coin size={130}/></div>
  </AbsoluteFill>
  <div style={{position:'absolute',top:68,left:55,right:55,textAlign:'center',fontFamily:'Arial Black,Arial,sans-serif',fontSize:28,letterSpacing:5,color:C.dark}}>LA CUENTA ANIMADA</div>
  <div style={{position:'absolute',top:155,left:65,right:65,opacity:title,transform:`translateY(${(1-title)*35}px)`,fontFamily:'Arial Black,Arial,sans-serif',fontSize:70,lineHeight:1.03,textAlign:'center',color:C.dark,textShadow:'0 4px 0 #fff8'}}>EL GASTO<br/>QUE NO VES</div>
  {f<112?<Caption top={1450}>UN CAFÉ NO PARECE MUCHO…</Caption>:f<220?<Caption top={1450}>PERO SE REPITE<br/>CADA DÍA.</Caption>:<Caption top={1450}>$3 AL DÍA = $90 AL MES</Caption>}
  <div style={{position:'absolute',bottom:65,left:60,right:60,textAlign:'center',fontFamily:'Arial',fontSize:24,fontWeight:900,letterSpacing:2,color:C.cream}}>CADA DECISIÓN TIENE UN PRECIO</div>
 </AbsoluteFill>;
};
export const RootProof10=()=> <Composition id="Proof10" component={Scene} durationInFrames={D} fps={FPS} width={W} height={H}/>;

// Proof render trigger: generate the 10-second La Cuenta Animada MP4 via GitHub Actions.
