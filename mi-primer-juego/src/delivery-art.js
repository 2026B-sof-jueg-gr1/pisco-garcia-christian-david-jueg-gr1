window.DeliveryArt={
 textures(s){const g=s.make.graphics({x:0,y:0,add:false});const save=(key,w,h)=>{g.generateTexture(key,w,h);g.clear();};
  // Moto mirando hacia la derecha: ruedas, chasis, cajas, piloto y casco.
  g.fillStyle(0x332e29,.25).fillEllipse(35,27,61,23);g.fillStyle(0x292c2c).fillRoundedRect(1,15,19,12,5).fillRoundedRect(45,15,21,12,5);g.lineStyle(2,0xd3d0ba).lineBetween(5,21,60,21);g.fillStyle(0xc45e40).fillRoundedRect(12,11,37,20,6);g.lineStyle(2,0x34382f).strokeRoundedRect(12,11,37,20,6);g.fillStyle(0xbe9059).fillRoundedRect(6,8,19,26,2);g.lineStyle(2,0x725537).strokeRect(6,8,19,26).lineBetween(15,8,15,34);g.fillStyle(0x376d62).fillEllipse(32,21,22,23);g.lineStyle(3,0x365e54).lineBetween(35,13,49,9).lineBetween(35,29,49,33);g.lineStyle(3,0x373e37).lineBetween(50,8,50,34);g.fillStyle(0xf6e7bd).fillCircle(39,21,9);g.lineStyle(2,0x3f4439).strokeCircle(39,21,9);g.fillStyle(0x4a6766).fillRoundedRect(42,15,5,12,2);g.fillStyle(0xffe8a2).fillRect(60,17,4,8);save('moto',70,43);
  [0x769b9b,0xc77754,0xd8b862].forEach((c,i)=>{g.fillStyle(0x242a2a).fillRoundedRect(10,0,17,7,2).fillRoundedRect(10,35,17,7,2).fillRoundedRect(48,0,17,7,2).fillRoundedRect(48,35,17,7,2);g.fillStyle(c).fillRoundedRect(2,5,76,32,9);g.lineStyle(2,0x384340).strokeRoundedRect(2,5,76,32,9);g.fillStyle(0xacc7be).fillRoundedRect(28,8,30,26,5);g.fillStyle(c).fillRect(35,8,15,26);g.fillStyle(0xffe4a3).fillRect(72,8,5,7).fillRect(72,27,5,7);save('car'+i,82,43);});g.destroy();
 },
 city(s){
  const R=DeliveryRules,g=s.add.graphics().setDepth(0);g.fillStyle(0x152d38).fillRect(0,0,R.width,R.height);g.fillStyle(0x38515a).fillRoundedRect(40,40,R.width-80,R.height-80,18);
  R.roadsX.forEach(x=>g.fillStyle(0x20353e).fillRect(x-52,40,104,R.height-80));R.roadsY.forEach(y=>g.fillStyle(0x20353e).fillRect(40,y-52,R.width-80,104));
  g.lineStyle(2,0xa1b6b0,.5);R.roadsX.forEach(x=>{for(let y=60;y<R.height-50;y+=40)if(!R.roadsY.some(ry=>Math.abs(ry-y)<80))g.lineBetween(x,y,x,y+16);});R.roadsY.forEach(y=>{for(let x=60;x<R.width-50;x+=40)if(!R.roadsX.some(rx=>Math.abs(rx-x)<80))g.lineBetween(x,y,x+16,y);});
  R.roadsX.forEach(x=>R.roadsY.forEach(y=>{for(let n=-32;n<38;n+=12)g.fillStyle(0xb9c9c2,.75).fillRect(x+n,y-70,7,17).fillRect(x+n,y+53,7,17);g.lineStyle(3,0xe0ded0,.55).lineBetween(x-79,y-47,x-79,y+47).lineBetween(x-47,y+79,x+47,y+79);}));
  // Farolas, bancos y árboles en las aceras; no llevan etiquetas.
  R.blocks.forEach(b=>{for(const [x,y] of [[b.x-18,b.y+28],[b.x+b.w+17,b.y+b.h-25]]){g.fillStyle(0x091b26,.4).fillEllipse(x+4,y+9,28,14);g.lineStyle(3,0x728c91).lineBetween(x,y+8,x,y-7);g.fillStyle(0xffdda0,.12).fillCircle(x,y-7,20);g.fillStyle(0xffe8b3).fillCircle(x,y-7,4);}g.fillStyle(0x775f48).fillRoundedRect(b.x+28,b.y+b.h+14,37,8,3);g.lineStyle(2,0x26433e).lineBetween(b.x+32,b.y+b.h+12,b.x+32,b.y+b.h+25).lineBetween(b.x+60,b.y+b.h+12,b.x+60,b.y+b.h+25);});
  s.pickupLabels=[];this.landmarks(s,0);
 },
 landmarks(s,realm){
  s.landmarkLayer?.destroy(true);s.landmarkLayer=s.add.container(0,0).setDepth(1.6);const R=DeliveryRules;
  R.blocks.forEach((b,i)=>{const p=(realm?R.echoStops:R.stops).find(p=>p.block===i),type=p?.type||'reactor',g=s.add.graphics({x:b.x+82,y:b.y+82});s.landmarkLayer.add(g);const powered=s.targets?.some(t=>t.done&&t.realm===realm&&t.block===i),erased=s.erased?.some(t=>t.realm===realm&&t.block===i);this.building(g,type,realm,!!powered,i);if(erased)g.setAlpha(.28);if(p){const label=s.add.text(b.x+82,b.y+118,p.name.toUpperCase(),{fontFamily:"Georgia",fontStyle:"bold",fontSize:"10px",color:realm?"#efd0ac":"#f9e3b3",backgroundColor:realm?"#493a52":"#69594a",padding:{x:8,y:5},wordWrap:{width:138,useAdvancedWrap:true},align:"center"}).setOrigin(.5);s.landmarkLayer.add(label);}});
 },
 building(g,type,realm,powered,index=0){
  // Cubiertas y fachadas del estilo anterior. Los símbolos pertenecen a la calle.
  if(realm){
   g.fillStyle(0x292735).fillRoundedRect(-85,-85,170,170,5);g.lineStyle(1,0xa998b3,.45).strokeRoundedRect(-72,-72,144,144,4);
   g.fillStyle(0x665272,.75).fillTriangle(-70,-70,70,-70,0,-28);g.lineStyle(2,0xceab83,.7).strokeCircle(0,-7,28);
   g.lineBetween(0,-7,-13,-21).lineBetween(0,-7,20,-15);g.lineStyle(1,0x9f91b9,.3).lineBetween(-57,13,0,73).lineBetween(57,13,0,73);
  }else{
   const colors=[0xb97658,0xc5a365,0x7e9e8e,0xd49471,0x8d9c9a,0xbf9062];
   g.fillStyle(0x443e32,.2).fillRoundedRect(-72,-70,164,164,4);g.fillStyle(colors[index%colors.length]).fillRoundedRect(-82,-82,164,164,5);
   g.lineStyle(3,0x655c48).strokeRoundedRect(-82,-82,164,164,5);g.fillStyle(0xe1c5a0).fillRect(-75,-75,150,12);
   g.lineStyle(1,0x6c5946,.35);for(let y=-52;y<77;y+=15)g.lineBetween(-74,y,74,y);
   g.fillStyle(0x5e716a).fillRoundedRect(-58,-47,47,32,3);g.lineStyle(3,0xe2c9a5).strokeRect(-58,-47,47,32);
   g.fillStyle(0xd6c6a2).fillRect(26,-37,30,25);g.fillStyle(0x8a8d77).fillCircle(41,-25,10);g.lineStyle(2,0x5f6d60).strokeCircle(41,-25,6);
   g.fillStyle(0x123a4d,.25).fillRoundedRect(-82,-82,164,164,5);
  }
  if(powered){g.fillStyle(0xffd477,.1).fillRoundedRect(-79,-79,158,158,5);g.fillStyle(0xffe6a0).fillCircle(61,-61,5);}
 },
 portal(g,x,y,realm,charge){
  const c=charge===1?0xb7f7ae:realm?0xc7a1ee:0x83d9e8;
  g.fillStyle(0x0b202b,.7).fillEllipse(x,y+32,105,42);g.lineStyle(7,0x647c91).strokeEllipse(x,y,66,94);g.lineStyle(3,c).strokeEllipse(x,y,57,85);g.fillStyle(c,.1).fillEllipse(x,y,51,80);g.lineStyle(3,0xb6c9cd).lineBetween(x-43,y+27,x-30,y+40).lineBetween(x+43,y+27,x+30,y+40);
  if(charge!==null)for(let i=0;i<3;i++)g.fillStyle(i<Math.round(charge*3)?0xc9f8a1:0x3c5063).fillCircle(x-20+i*20,y-58,6);
 },
 pickup(g,p,time){
  const x=p.x,y=p.y+Math.sin(time*3+p.x)*3,c=p.color;g.fillStyle(c,.08).fillCircle(x,y,26);g.lineStyle(2,c,.8).strokeCircle(x,y,18);g.fillStyle(0x17333e,.9).fillCircle(x,y,15);
  if(p.type==='shield'){g.fillStyle(c).fillPoints([{x:x-10,y:y-10},{x:x+10,y:y-10},{x:x+9,y:y+3},{x,y:y+12},{x:x-9,y:y+3}],true);g.lineStyle(2,0xe7f6ef).lineBetween(x,y-7,x,y+7);}else if(p.type==='turbo'){g.fillStyle(c).fillTriangle(x-10,y+9,x-1,y,x-10,y-9).fillTriangle(x+1,y+9,x+10,y,x+1,y-9);}else if(p.type==='reserve'){g.fillStyle(c).fillRoundedRect(x-7,y-11,14,23,6);g.fillStyle(0xf6e9ff).fillRect(x-3,y-14,6,4);g.lineStyle(2,0x49345e).lineBetween(x-4,y,x+4,y).lineBetween(x,y-4,x,y+4);}else{g.lineStyle(5,c).lineBetween(x-8,y+9,x+5,y-5);g.lineStyle(3,c).beginPath().arc(x+6,y-6,7,0,Math.PI*1.5).strokePath();g.fillStyle(0xe3f1d5).fillCircle(x-8,y+9,3);}
 },
 trafficLight(g,s,state){
  // Dos cabezales: cada uno gobierna su calle, con ópticas rojas/ámbar/verdes.
  const head=(x,y,horizontal,green,amber)=>{g.lineStyle(4,0x72878c).lineBetween(x,y+14,x,y+40);g.fillStyle(0x0b1e28).fillRoundedRect(x-10,y-24,20,54,6);for(let i=0;i<3;i++)g.fillStyle(i===0&&!green&&!amber?0xf57c6d:i===1&&amber?0xf1c36c:i===2&&green?0x9ad49a:0x273e45).fillCircle(x,y-14+i*16,5);g.lineStyle(2,0xc5d3ca);if(horizontal)g.lineBetween(x-5,y+35,x+5,y+35).lineBetween(x+1,y+31,x+5,y+35).lineBetween(x+1,y+39,x+5,y+35);else g.lineBetween(x,y+31,x,y+41).lineBetween(x-4,y+37,x,y+41).lineBetween(x+4,y+37,x,y+41);};
  head(s.x+70,s.y-76,true,state.horizontal,state.amberH);head(s.x-70,s.y+56,false,state.vertical,state.amberV);
 }
};
