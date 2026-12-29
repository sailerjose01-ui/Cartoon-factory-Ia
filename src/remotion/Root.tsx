import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame} from 'remotion';

const C = {
  ink: '#10251d', cream: '#f4ead5', gold: '#f3bd4f', orange: '#ed8751',
  mint: '#83c8a5', red: '#e76b62', blue: '#7198c5', muted: '#b9c6ba',
};

const clamp = (v:number, a:number, b:number) => Math.max(a, Math.min(b, v));
const pop = (f:number, delay=0) => {
  const t=clamp((f-delay)/18,0,1);
  return {opacity:t, transform:`translateY(${(1-t)*38}px) scale(${0.92+t*0.08})`};
};

const Text = ({children, size=54, color=C.cream, weight=800, style={}}:any) => (
  <div style={{fontFamily:'Arial, sans-serif',fontSize:size,lineHeight:1.08,fontWeight:weight,color,letterSpacing:-1.5,textAlign:'center',...style}}>{children}</div>
);

const Coin = ({frame=0, x='50%', y='62%'}:any) => {
  const bob=Math.sin(frame/10)*10;
  return <div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) translateY(${bob}px) rotate(${Math.sin(frame/17)*4}deg)`,width:230,height:270}}>
    <div style={{position:'absolute',left:18,top:18,width:194,height:194,borderRadius:'50%',background:'linear-gradient(145deg,#ffe28a,#d99122)',border:'9px solid #9c641b',boxShadow:'0 20px 0 #704817,0 28px 35px #0008',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{position:'absolute',top:58,left:52,width:18,height:25,borderRadius:'50%',background:C.ink}}/>
      <div style={{position:'absolute',top:58,right:52,width:18,height:25,borderRadius:'50%',background:C.ink}}/>
      <div style={{position:'absolute',top:105,width:62,height:28,borderBottom:'8px solid #75451b',borderRadius:'50%'}}/>
      <div style={{position:'absolute',bottom:16,fontSize:23,fontWeight:900,color:'#75451b'}}>₵</div>
    </div>
    <div style={{position:'absolute',bottom:0,left:67,width:96,height:72,borderRadius:'28px 28px 18px 18px',background:C.orange,border:'6px solid #9c4f36'}}/>
    <div style={{position:'absolute',bottom:35,left:3,width:60,height:13,borderRadius:20,background:'#ffe28a',transform:'rotate(-25deg)'}}/>
    <div style={{position:'absolute',bottom:35,right:3,width:60,height:13,borderRadius:20,background:'#ffe28a',transform:'rotate(25deg)'}}/>
  </div>;
};

const Wallet = ({frame=0}:any) => <div style={{position:'absolute',left:'50%',top:'62%',transform:`translate(-50%,-50%) rotate(${Math.sin(frame/12)*5}deg)`,width:230,height:160,borderRadius:28,background:'linear-gradient(140deg,#8cc7a5,#397b60)',border:'8px solid #24533f',boxShadow:'0 22px 0 #173b2d,0 30px 35px #0007'}}>
  <div style={{position:'absolute',right:-8,top:35,width:95,height:72,borderRadius:18,background:'#d5e4cb',border:'7px solid #24533f'}}/>
  <div style={{position:'absolute',right:28,top:58,width:22,height:22,borderRadius:'50%',background:C.gold}}/>
  <div style={{position:'absolute',left:34,top:40,fontSize:48,color:'#f5e8c7',fontWeight:900}}>?</div>
</div>;

const House = ({frame=0}:any) => <div style={{position:'absolute',left:'50%',top:'61%',transform:`translate(-50%,-50%) scale(${1+Math.sin(frame/16)*0.025})`,width:290,height:220}}>
  <div style={{position:'absolute',left:15,top:0,width:0,height:0,borderLeft:'130px solid transparent',borderRight:'130px solid transparent',borderBottom:'105px solid #df7654'}}/>
  <div style={{position:'absolute',left:42,top:92,width:206,height:125,background:'#f0d7a8',border:'8px solid #9b704a',borderRadius:8}}/>
  <div style={{position:'absolute',left:116,top:145,width:58,height:72,background:'#7198c5',border:'6px solid #9b704a'}}/>
  <div style={{position:'absolute',left:65,top:118,width:40,height:38,background:'#9cc8d5',border:'5px solid #9b704a'}}/>
  <div style={{position:'absolute',right:65,top:118,width:40,height:38,background:'#9cc8d5',border:'5px solid #9b704a'}}/>
</div>;

const Scene = ({index, f}: {index:number; f:number}) => {
  const titles=[
    <>¿Y si una casa<br/>pudiera sacudir<br/>al mundo entero?</>,
    <>Todo comenzó<br/>con una promesa:<br/><span style={{color:C.gold}}>“Tú también puedes comprar casa”.</span></>,
    <>Los préstamos se<br/>agruparon en<br/><span style={{color:C.gold}}>paquetes financieros.</span></>,
    <>Y esos paquetes<br/>se vendieron como<br/><span style={{color:C.mint}}>grandes inversiones.</span></>,
    <>Pero muchas familias<br/>no pudieron pagar<br/>sus hipotecas.</>,
    <>Las pérdidas se<br/>extendieron por<br/>todo el sistema.</>,
    <>En 2008, Lehman<br/>Brothers quebró.<br/><span style={{color:C.red}}>El miedo se globalizó.</span></>,
    <>La lección:<br/><span style={{color:C.gold}}>el riesgo no desaparece</span><br/>por esconderlo.</>,
  ];
  const subtitles=[
    'La historia detrás de la crisis financiera de 2008.',
    'Se facilitaron créditos para comprar viviendas.',
    'Hipotecas distintas terminaron mezcladas.',
    'El riesgo viajó de una institución a otra.',
    'Cuando las cuotas subieron, llegaron los impagos.',
    'Las casas perdieron valor y las deudas siguieron ahí.',
    'La caída fue un detonante de una crisis mucho mayor.',
    'Entender el riesgo importa más que el envoltorio.',
  ];
  const enter=pop(f,4);
  return <AbsoluteFill style={{background: index%2===0?C.ink:'#18372b',justifyContent:'flex-start',alignItems:'center',padding:'150px 72px 100px',overflow:'hidden'}}>
    <div style={{position:'absolute',top:55,left:60,right:60,display:'flex',justifyContent:'space-between',fontFamily:'Arial',fontSize:25,fontWeight:800,color:C.gold,letterSpacing:3}}>
      <span>LA CUENTA ANIMADA</span><span>2008 / 01</span>
    </div>
    <div style={{...enter,position:'relative',zIndex:4,marginTop:30}}>
      <Text size={index===0?65:57}>{titles[index]}</Text>
    </div>
    <div style={{position:'absolute',left:0,right:0,top:'45%',height:500}}>
      {index===0 && <><House frame={f}/><Coin frame={f} x="25%" y="75%"/><div style={{position:'absolute',right:'16%',top:'15%',fontSize:100,color:C.red,fontWeight:900,transform:`rotate(${Math.sin(f/8)*8}deg)`}}>!</div></>}
      {index===1 && <><House frame={f}/><div style={{position:'absolute',left:'15%',top:'4%',fontSize:80,color:C.gold}}>✓</div><Wallet frame={f}/></>}
      {index===2 && <><div style={{position:'absolute',left:'50%',top:'55%',transform:'translate(-50%,-50%)',display:'flex',gap:12}}>{[0,1,2,3,4].map((n)=><div key={n} style={{width:58,height:180,background:n%2?C.cream:'#e4c27b',borderRadius:8,border:'5px solid #9a7744',transform:`translateY(${Math.sin(f/8+n)*15}px) rotate(${(n-2)*5}deg)`,boxShadow:'0 15px 0 #0004'}}><div style={{height:12,background:C.red,margin:12,borderRadius:8}}/><div style={{height:8,background:'#a7a18f',margin:12}}/><div style={{height:8,background:'#a7a18f',margin:12}}/></div>)}</div><Coin frame={f} x="50%" y="83%"/></>}
      {index===3 && <><div style={{position:'absolute',left:'50%',top:'45%',transform:'translate(-50%,-50%)',width:290,height:210,borderRadius:28,background:'#e9d8b5',border:'9px solid #9d7946',boxShadow:'0 20px 0 #75552e',display:'flex',alignItems:'center',justifyContent:'center',fontSize:75,color:C.ink,fontWeight:900}}>AAA</div><div style={{position:'absolute',left:'15%',top:'10%',fontSize:85,color:C.mint}}>↗</div><div style={{position:'absolute',right:'13%',top:'20%',fontSize:80,color:C.gold}}>＄</div><Wallet frame={f}/></>}
      {index===4 && <><House frame={f}/><div style={{position:'absolute',left:'12%',top:'0%',fontSize:90,color:C.red}}>↓</div><div style={{position:'absolute',right:'12%',top:'0%',fontSize:90,color:C.red}}>↓</div><Coin frame={f} x="50%" y="86%"/></>}
      {index===5 && <><div style={{position:'absolute',left:'12%',top:'30%',display:'flex',gap:15}}>{[0,1,2,3,4].map(n=><div key={n} style={{width:54,height:110,background:n<2?C.gold:C.red,borderRadius:9,transform:`rotate(${f>25?70:0}deg) translateY(${f>25?n*12:0}px)`,transformOrigin:'bottom center',boxShadow:'0 12px 0 #0004'}}/>)}</div><Text size={38} color={C.cream} style={{position:'absolute',top:'75%',width:'100%'}}>Una caída arrastró a otras.</Text></>}
      {index===6 && <><div style={{position:'absolute',left:'50%',top:'43%',transform:'translate(-50%,-50%)',width:300,height:245,background:'#cbd1cf',border:'9px solid #59635f',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:38,color:'#24352e',fontWeight:900,textAlign:'center'}}>LEHMAN<br/>BROTHERS</div><div style={{position:'absolute',left:'10%',top:'5%',fontSize:90,color:C.red}}>✕</div><div style={{position:'absolute',right:'10%',top:'5%',fontSize:90,color:C.red}}>✕</div></>}
      {index===7 && <><Coin frame={f} x="28%" y="62%"/><Wallet frame={f}/><div style={{position:'absolute',right:'12%',top:'10%',fontSize:100,color:C.gold}}>!</div></>}
    </div>
    <div style={{position:'absolute',bottom:210,left:70,right:70,...pop(f,12),zIndex:5}}>
      <Text size={31} color={C.muted} weight={600}>{subtitles[index]}</Text>
    </div>
    <div style={{position:'absolute',bottom:92,left:70,right:70,height:8,background:'#ffffff25',borderRadius:20}}>
      <div style={{height:8,width:`${((index*225+f)/1800)*100}%`,background:C.gold,borderRadius:20}}/>
    </div>
    <div style={{position:'absolute',bottom:42,fontFamily:'Arial',fontSize:22,color:'#b7c5b9',letterSpacing:2}}>CADA DECISIÓN TIENE UN PRECIO</div>
  </AbsoluteFill>;
};

const Video60s = () => {
  const frame=useCurrentFrame();
  const index=Math.min(7,Math.floor(frame/225));
  const local=frame-index*225;
  return <Scene index={index} f={local}/>;
};

export const Root: React.FC = () => (
  <Composition id="LaCuentaAnimada" component={Video60s} durationInFrames={1800} fps={30} width={1080} height={1920}/>
);
