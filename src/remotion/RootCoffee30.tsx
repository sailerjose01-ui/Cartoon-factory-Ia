import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame} from 'remotion';

const W=1080,H=1920,FPS=30,SCENE=150;
const C={ink:'#2b211b',cream:'#fff1d5',gold:'#f5bd45',brown:'#75452d',dark:'#432a20',orange:'#ed8b50',paper:'#fffaf0',green:'#547b57'};
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
const dialogues=[
 '¿A dónde se fue mi dinero este mes?',
 'Es solo un cafecito, no pasa nada.',
 'Pero lo tomo todos los días.',
 '¡Espera! ¿Todo eso gasté?',
 '¡Podría estar más cerca de mi bicicleta!',
 '¿Qué pequeño gasto te aleja de tu meta?',
 'En el próximo episodio: compras impulsivas.'
];
const ease=(f:number,d=18)=>interpolate(f,[0,d],[0,1],{extrapolateRight:'clamp'});
const Title=({children,size=68,color=C.dark}:any)=><div style={{fontFamily:'Arial Black,Arial,sans-serif',fontWeight:900,fontSize:size,lineHeight:1.08,color,textAlign:'center',textShadow:'0 3px 0 #fff8'}}>{children}</div>;
const Character=({f=0,shocked=false}:any)=>{
 const blink=f%97<5, bob=Math.sin(f/7)*8;
 return <div style={{position:'relative',width:390,height:500,transform:`translateY(${bob}px)`}}>
  <div style={{position:'absolute',left:54,top:30,width:280,height:260,background:'linear-gradient(145deg,#c98b5d,#965632)',border:'13px solid #4b2c20',borderRadius:'44px 44px 65px 65px',boxShadow:'0 22px 0 #593522,inset 0 0 0 9px #e0ad7f'}}>
   <div style={{position:'absolute',left:55,top:78,width:35,height:blink?7:42,background:C.dark,borderRadius:'50%'}}/>
   <div style={{position:'absolute',right:55,top:78,width:35,height:blink?7:42,background:C.dark,borderRadius:'50%'}}/>
   <div style={{position:'absolute',left:105,top:168,width:75,height:shocked?58:24,background:C.dark,borderRadius:shocked?'50%':'0 0 50% 50%',border:'7px solid #e8c49a'}}/>
   <div style={{position:'absolute',left:30,top:26,fontSize:24,color:'#f5d4b0'}}>••••••</div>
  </div>
  <div style={{position:'absolute',left:5,top:190,width:95,height:30,background:'#b77b4e',border:'8px solid #4b2c20',borderRadius:25,transform:'rotate(25deg)'}}/>
  <div style={{position:'absolute',right:0,top:190,width:95,height:30,background:'#b77b4e',border:'8px solid #4b2c20',borderRadius:25,transform:'rotate(-25deg)'}}/>
  <div style={{position:'absolute',left:105,bottom:0,width:65,height:90,background:'#543426',borderRadius:20}}/>
  <div style={{position:'absolute',right:105,bottom:0,width:65,height:90,background:'#543426',borderRadius:20}}/>
 </div>;
};
const Cup=({f=0,size=1}:any)=><div style={{position:'relative',width:190,height:170,transform:`scale(${size}) rotate(${Math.sin(f/8)*5}deg)`}}>
 <div style={{position:'absolute',left:16,top:38,width:130,height:105,background:'linear-gradient(90deg,#fff9eb,#e7d4b4)',border:'10px solid #80543a',borderRadius:'12px 12px 42px 42px',boxShadow:'0 12px 0 #6a432f'}}/>
 <div style={{position:'absolute',left:35,top:43,width:92,height:18,background:'#59331f',borderRadius:'50%'}}/>
 <div style={{position:'absolute',right:0,top:58,width:60,height:56,border:'12px solid #80543a',borderLeft:0,borderRadius:'0 30px 30px 0'}}/>
 <div style={{position:'absolute',left:58,top:0,fontSize:38,color:'#fff',opacity:.8}}>〰</div>
 </div>;
const Bike=({f=0}:any)=><div style={{position:'relative',width:520,height:330,transform:`translateY(${Math.sin(f/9)*5}px)`}}>
 <svg viewBox="0 0 520 330" width="520" height="330">
  <circle cx="95" cy="245" r="76" fill="none" stroke="#3d3028" strokeWidth="13"/><circle cx="420" cy="245" r="76" fill="none" stroke="#3d3028" strokeWidth="13"/>
  <path d="M95 245 L205 105 L280 245 L95 245 L205 105 L420 245 L280 245 L350 100 L420 245" fill="none" stroke="#d66b3d" strokeWidth="16" strokeLinejoin="round"/>
  <path d="M185 96 L235 96 M330 92 L370 92 M350 100 L375 65" stroke="#3d3028" strokeWidth="13" strokeLinecap="round"/>
  <circle cx="280" cy="245" r="13" fill="#f5bd45"/>
 </svg></div>;
const Stack=({f=0,count=30}:any)=><div style={{position:'absolute',left:'50%',bottom:310,transform:'translateX(-50%)',width:700,height:850}}>
 {Array.from({length:count},(_,i)=>{
  const visible=clamp((f-12-i*.45)/8,0,1);
  const col=i%7,row=Math.floor(i/7);
  return <div key={i} style={{position:'absolute',left:col*96+4,top:760-row*48+(1-visible)*150,opacity:visible,transform:`scale(${.48+visible*.12}) rotate(${(i%2?1:-1)*3}deg)`}}><Cup f={f+i} size={.58}/></div>;
 })}
 </div>;
const Scene=({index,f,coffeePrice,targetPrice,targetName}:any)=>{
 const enter=ease(f,20),bob=Math.sin(f/6)*9;
 const price=(coffeePrice*30).toLocaleString('en-US');
 const coffee=coffeePrice.toLocaleString('en-US');
 const goal=targetPrice.toLocaleString('en-US');
 const caption=index===5 && f>=90 ? dialogues[6] : dialogues[index];
 const headline=[
  <>¿DÓNDE SE FUE<br/>TU DINERO?</>,
  <>SOLO <span style={{color:C.gold}}>${coffee} USD</span></>,
  <>UNA TAZA<br/>CADA DÍA</>,
  <>30 DÍAS DESPUÉS:<br/><span style={{color:C.gold}}>${price} USD</span></>,
  <>ESO PODRÍA SER<br/><span style={{color:C.gold}}>{targetName.toUpperCase()}</span></>,
  <>¿QUÉ GASTO TE<br/>ALEJA DE TU META?</>
 ];
 return <AbsoluteFill style={{background:'linear-gradient(180deg,#f8dfb1 0%,#fff0d3 66%,#c98a59 66%)',overflow:'hidden'}}>
  <div style={{position:'absolute',top:48,left:48,right:48,textAlign:'center',fontSize:24,fontWeight:900,letterSpacing:3,color:C.dark}}>LA CUENTA ANIMADA</div>
  <div style={{position:'absolute',top:135,left:55,right:55,opacity:enter,transform:`translateY(${(1-enter)*45}px)`}}><Title size={index===0?72:66}>{headline[index]}</Title></div>
  {index===0&&<>
   <div style={{position:'absolute',left:35,top:720,transform:`rotate(${Math.sin(f/5)*7}deg)`}}><Cup f={f} size={1.12}/></div>
   <div style={{position:'absolute',right:5,top:730}}><Character f={f}/></div>
   <div style={{position:'absolute',left:65,top:1320,fontSize:42,fontWeight:900,color:C.dark}}>¿A DÓNDE SE FUE?</div>
  </>}
  {index===1&&<>
   <div style={{position:'absolute',left:75,top:700}}><Character f={f}/></div>
   <div style={{position:'absolute',right:85,top:830}}><Cup f={f} size={1.25}/></div>
   <div style={{position:'absolute',left:180,top:1370,fontSize:46,fontWeight:900,color:C.dark}}>UN GASTO PEQUEÑO…</div>
  </>}
  {index===2&&<>
   <div style={{position:'absolute',top:650,left:190}}><Character f={f}/></div>
   <div style={{position:'absolute',left:430,top:1000,transform:`translateY(${bob}px)`}}><Cup f={f}/></div>
   <Stack f={f} count={30}/>
  </>}
  {index===3&&<>
   <div style={{position:'absolute',top:600,left:30,transform:`scale(${.72+enter*.28})`}}><Stack f={f+40} count={Math.max(30,Math.ceil(targetPrice/Math.max(1,coffeePrice*30))*30)}/></div>
   <div style={{position:'absolute',top:1160,left:85,right:85,background:C.paper,border:'8px solid #80543a',borderRadius:28,padding:30,textAlign:'center',boxShadow:'0 14px 0 #75452d'}}>
    <div style={{fontSize:42,fontWeight:900,color:C.dark}}>${coffee} USD × 30 días</div>
    <div style={{fontSize:32,fontWeight:900,color:C.brown,margin:'16px 0'}}>=</div>
    <div style={{fontSize:64,fontWeight:900,color:'#b97819'}}>${price} USD</div>
   </div>
   <div style={{position:'absolute',top:1600,left:80,right:80,fontSize:30,textAlign:'center',fontWeight:900,color:C.dark}}>EL TOTAL SE ACUMULA</div>
  </>}
  {index===4&&<>
   <div style={{position:'absolute',top:650,left:10,transform:'scale(.82)'}}><Stack f={f+100} count={Math.max(30,Math.ceil(targetPrice/Math.max(1,coffeePrice*30))*30)}/></div>
   <div style={{position:'absolute',top:910,left:265}}><Bike f={f}/></div>
   <div style={{position:'absolute',top:1370,left:90,right:90,textAlign:'center',fontSize:40,fontWeight:900,color:C.dark}}>META: ${goal} USD</div>
  </>}
  {index===5&&<>
   <div style={{position:'absolute',top:700,left:70}}><Character f={f} shocked/></div>
   <div style={{position:'absolute',top:820,right:35,transform:'scale(.75)'}}><Bike f={f}/></div>
   <div style={{position:'absolute',top:1350,left:75,right:75,background:C.dark,color:C.cream,borderRadius:25,padding:28,textAlign:'center',fontSize:35,fontWeight:900}}>PRÓXIMO EPISODIO:<br/><span style={{color:C.gold}}>COMPRAS IMPULSIVAS</span></div>
  </>}
  <div style={{position:'absolute',bottom:155,left:70,right:70,background:C.paper,border:'5px solid #80543a',borderRadius:22,padding:'18px 24px',fontFamily:'Arial',fontSize:31,fontWeight:900,lineHeight:1.2,color:C.dark,textAlign:'center',boxShadow:'0 8px 0 #75452d',zIndex:40}}>{caption}</div>\n  <div style={{position:'absolute',bottom:90,left:55,right:55,height:10,background:'#0002',borderRadius:10}}><div style={{height:10,width:`${((index*SCENE+f)/900)*100}%`,background:C.gold,borderRadius:10}}/></div>
  <div style={{position:'absolute',bottom:35,left:0,right:0,textAlign:'center',fontSize:22,fontWeight:900,letterSpacing:3,color:C.dark}}>CADA DECISIÓN TIENE UN PRECIO</div>
 </AbsoluteFill>;
};
const Video=({coffeePrice=3,targetPrice=500,targetName='tu bicicleta'}:any)=>{
 const frame=useCurrentFrame(),index=Math.min(5,Math.floor(frame/SCENE)),local=frame-index*SCENE;
 return <Scene index={index} f={local} coffeePrice={coffeePrice} targetPrice={targetPrice} targetName={targetName}/>;
};
export const RootCoffee30:React.FC=()=> <Composition id="CafeDiario30" component={Video} durationInFrames={900} fps={FPS} width={W} height={H} defaultProps={{coffeePrice:3,targetPrice:500,targetName:'tu bicicleta'}} />;
