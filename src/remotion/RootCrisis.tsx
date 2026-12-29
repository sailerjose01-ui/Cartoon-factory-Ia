import React from 'react';
import {AbsoluteFill,Composition,interpolate,useCurrentFrame} from 'remotion';
const W=1080,H=1920,FPS=30,SCENE=225;
const C={ink:'#20242c',cream:'#fff0d5',gold:'#f4c34e',orange:'#e97842',brown:'#563b32',blue:'#8bbac4',red:'#c9584d',green:'#6e9b76'};
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const fade=(f:number)=>interpolate(f,[0,22],[0,1],{extrapolateRight:'clamp'});
const Person=({f=0,kind='mateo',worried=false}:any)=><div style={{position:'absolute',width:260,height:440,transform:`translateY(${Math.sin(f/7)*8}px)`}}>
 <div style={{position:'absolute',left:48,top:10,width:164,height:170,borderRadius:'48%',background:kind==='don'?'#f3c34f':'#d99b70',border:'10px solid #54392c',boxShadow:'inset 0 0 0 7px #fff3c8'}}>
  <div style={{position:'absolute',left:34,top:58,width:20,height:26,background:'#28211d',borderRadius:'50%'}}/><div style={{position:'absolute',right:34,top:58,width:20,height:26,background:'#28211d',borderRadius:'50%'}}/>
  <div style={{position:'absolute',left:55,top:110,width:55,height:worried?8:24,borderBottom:'8px solid #54392c',borderRadius:'0 0 50% 50%'}}/>
  {kind==='don'&&<div style={{position:'absolute',left:56,top:12,fontSize:30,color:'#9b641c'}}>★</div>}
 </div>
 <div style={{position:'absolute',left:65,top:178,width:130,height:180,background:kind==='don'?C.orange:'#416c83',border:'9px solid #54392c',borderRadius:'35px 35px 20px 20px'}}/>
 <div style={{position:'absolute',left:5,top:215,width:85,height:22,background:'#d99b70',border:'7px solid #54392c',borderRadius:20,transform:`rotate(${worried?-30:25}deg)`}}/>
 <div style={{position:'absolute',right:0,top:215,width:85,height:22,background:'#d99b70',border:'7px solid #54392c',borderRadius:20,transform:`rotate(${worried?30:-25}deg)`}}/>
 <div style={{position:'absolute',left:78,bottom:0,width:43,height:85,background:'#44352f',borderRadius:14}}/><div style={{position:'absolute',right:72,bottom:0,width:43,height:85,background:'#44352f',borderRadius:14}}/>
</div>;
const House=({f=0}:any)=><div style={{position:'absolute',width:360,height:300,left:'50%',top:'48%',transform:`translate(-50%,-50%) scale(${1+Math.sin(f/10)*.015})`}}>
 <div style={{position:'absolute',left:15,top:95,width:330,height:200,background:'#f1d5a8',border:'12px solid #654735'}}/>
 <div style={{position:'absolute',left:-5,top:0,width:370,height:150,background:C.red,clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/>
 <div style={{position:'absolute',left:145,top:185,width:75,height:110,background:'#865a3c',border:'7px solid #54392c'}}/>
 <div style={{position:'absolute',left:45,top:145,width:75,height:70,background:C.blue,border:'8px solid #654735'}}/>
 <div style={{position:'absolute',right:45,top:145,width:75,height:70,background:C.blue,border:'8px solid #654735'}}/>
</div>;
const Prop=({children,style={}}:any)=><div style={{position:'absolute',fontSize:100,fontWeight:900,textShadow:'0 8px 0 #0003',...style}}>{children}</div>;
const Head=({children}:any)=><div style={{position:'absolute',top:110,left:65,right:65,zIndex:20,fontFamily:'Arial Black,Arial',fontSize:62,lineHeight:1.08,textAlign:'center',fontWeight:900,color:C.cream,textShadow:'0 6px 0 #0005'}}>{children}</div>;
const Scene=({i,f}:{i:number;f:number})=>{
 const heads=['¿Y SI PIERDES TU CASA?','SU PRIMERA HIPOTECA','LA CUOTA SUBE','MILES NO PODÍAN PAGAR','LA CRISIS DE 2008','FAMILIAS SIN HOGAR','UNA DEUDA EXIGE CUIDADO','¿TÚ HABRÍAS FIRMADO?'];
 const bg=['#9fc6c2','#d9c29a','#a6bdc0','#899ba3','#697b8b','#667783','#b8c9b5','#e6c99d'][i];
 return <AbsoluteFill style={{background:bg,overflow:'hidden'}}>
  <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#ffffff22,transparent 45%,#3d302b33)'}}/>
  <div style={{position:'absolute',top:42,left:55,right:55,fontSize:24,fontWeight:900,letterSpacing:3,color:'#49372e',display:'flex',justifyContent:'space-between'}}><span>LA CUENTA ANIMADA</span><span>2008</span></div>
  <Head>{heads[i]}</Head>
  {i===0&&<><House f={f}/><div style={{position:'absolute',left:'8%',top:'57%'}}><Person f={f}/></div><Prop style={{right:'12%',top:'48%',fontSize:125,opacity:fade(f)}}>🔑</Prop><div style={{position:'absolute',inset:0,background:`linear-gradient(110deg,transparent ${Math.max(0,70-f/3)}%,#20242c99 100%)`}}/></>}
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
const Video=()=>{const frame=useCurrentFrame();const i=Math.min(7,Math.floor(frame/SCENE));return <Scene i={i} f={frame-i*SCENE}/>};
export const Root:React.FC=()=> <Composition id="Crisis2008" component={Video} durationInFrames={1800} fps={FPS} width={W} height={H}/>;
