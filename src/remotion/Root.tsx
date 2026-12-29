import React from 'react';
import {Composition} from 'remotion';

const Escena = () => (
  <div style={{flex:1,backgroundColor:'#10251d',color:'#f4ead5',display:'flex',alignItems:'center',justifyContent:'center',fontSize:64,fontWeight:800,fontFamily:'Arial',padding:80,textAlign:'center'}}>
    La Cuenta Animada
  </div>
);

export const Root: React.FC = () => (
  <Composition id="LaCuentaAnimada" component={Escena} durationInFrames={150} fps={30} width={1080} height={1920} />
);
