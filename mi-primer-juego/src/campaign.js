/* Las dos direcciones de cada envío compiten por el mismo lugar. */
(function(root){
 const R=root.DeliveryRules||(typeof require==='function'?require('./delivery-rules.js'):null);
 R.title='ÚLTIMO REPARTO';R.premise='Enciende las estaciones del portal en las dos ciudades. Después, decide si la última batería te lleva a casa o libera a Nara.';R.startLine='';
 R.width=1600;R.height=1280;R.roadsX=[160,480,800,1120,1440];R.roadsY=[160,480,800,1120];R.blocks.length=0;for(let y=0;y<3;y++)for(let x=0;x<4;x++)R.blocks.push({x:R.roadsX[x]+78,y:R.roadsY[y]+78,w:164,h:164});
 const entries=[
  [400,137,0,'Hospital','fragile'],[778,400,Math.PI/2,'Observatorio','cold'],[1098,720,Math.PI/2,'Estación','fragile'],[560,778,0,'Archivo','heavy'],[138,560,Math.PI/2,'Invernadero','cold'],[1040,137,0,'Imprenta','heavy'],[960,458,0,'Refugio','fragile'],[1418,340,Math.PI/2,'Teatro','heavy'],[1040,1098,0,'Faro','fragile'],[778,1040,Math.PI/2,'Escuela','cold'],[400,1098,0,'Andén 0','heavy']
 ];
 const blocks=[0,1,7,5,4,2,6,3,10,9,8],types=['hospital','observatory','station','archive','greenhouse','factory','shelter','theater','lighthouse','school','plaza'];R.stops=entries.map(([x,y,angle,name],baseIndex)=>({x,y,angle,name,kind:'core',baseIndex,block:blocks[baseIndex],type:types[baseIndex]}));
 const echoNames=['Casa del insomne','Jardín de relojes','Estación sumergida','Biblioteca de ceniza','Casa de lluvia','Taller de sombras','Hotel vacío','Teatro sin puertas','Faro invertido','Patio de invierno','Tu antigua dirección'];
 const echoIndices=[6,7,9,2,0,10,8,4,1,5,3];
 const echoTypes=['house','clockgarden','station','archive','rainhouse','factory','hotel','theater','invertedlight','school','house'];R.echoStops=echoIndices.map((index,i)=>({...R.stops[index],name:echoNames[i],kind:'core',baseIndex:i,type:echoTypes[i]}));
 R.targetFor=(index,realm)=>({...((realm?R.echoStops:R.stops)[index])});
 R.chapters=[
  {count:3,name:'01 · Dos direcciones',time:110,rain:false,traffic:8,indices:[4,0,1],coldTime:48},
  {count:5,name:'02 · Calles partidas',time:140,rain:false,traffic:12,indices:[4,5,7,8,9],coldTime:55},
  {count:7,name:'03 · Último cruce',time:170,rain:true,traffic:17,indices:[4,0,1,5,7,9,10],coldTime:60}
 ];
 R.contract=n=>({...R.chapters.find(c=>c.count===n)||R.chapters[0],barriers:[]});
 R.signals=[{x:480,y:480,offset:0},{x:1120,y:800,offset:3},{x:800,y:1120,offset:6},{x:800,y:160,offset:5}];
 R.puddles=[{x:640,y:480,r:47},{x:1120,y:620,r:45},{x:1440,y:930,r:46},{x:970,y:1120,r:45}];
 R.pickups=[{x:160,y:350,type:'shield',label:'',color:0x72c7f0},{x:660,y:160,type:'turbo',label:'',color:0xf5bf60},{x:480,y:960,type:'repair',label:'',color:0x8fe0a0},{x:1440,y:800,type:'shield',label:'',color:0x72c7f0},{x:1100,y:1120,type:'turbo',label:'',color:0xf5bf60},{x:1440,y:1120,type:'reserve',label:'',color:0xdcb4ff}];
 R.portals=[{x:160,y:800},{x:480,y:480},{x:1120,y:1120},{x:800,y:160}];
 R.collision=(p,r=14,barriers=[])=>p.x<45+r||p.x>R.width-45-r||p.y<45+r||p.y>R.height-45-r||[...R.blocks,...barriers].some(b=>Math.hypot(p.x-Math.max(b.x,Math.min(b.x+b.w,p.x)),p.y-Math.max(b.y,Math.min(b.y+b.h,p.y)))<r);
 R.barriers=(s,realm=s.realm)=>{const a=realm?[{x:1045,y:620,w:150,h:26},{x:620,y:1045,w:26,h:150}]:[{x:725,y:620,w:150,h:26}];if(s.total>3)a.push(realm?{x:305,y:405,w:26,h:150}:{x:1045,y:945,w:150,h:26});return a;};
 R.signal=(t,s)=>{const p=((t+s.offset)%14+14)%14;return {horizontal:p<6,vertical:p>=7&&p<13};};
 R.fuelUse=(speed,gas,dt)=>dt*(.04+Math.abs(speed)*.0015+(gas?.06:0));
 R.refreshTargets=s=>{s.targets.forEach(p=>{if(p.done)return;if(p.final){Object.assign(p,s.realm?{x:778,y:400,angle:Math.PI/2,name:'Nara',block:1,type:'observatory'}:{x:138,y:800,angle:Math.PI/2,name:'Portal de regreso',block:11,type:'reactor'});p.available=s.delivered===s.targets.length-1;}else{Object.assign(p,R.targetFor(p.baseIndex,p.requiredRealm));p.available=s.realm===p.requiredRealm;}});};
 R.setupStory=s=>{s.realm=0;s.phaseCooldown=0;s.decision={anchors:[0,0],reserve:false,lastRealm:null};s.erased=[];s.targets.forEach((p,i)=>{p.final=i===s.targets.length-1;p.requiredRealm=p.final?null:i%2;});R.refreshTargets(s);s.chapter.barriers=R.barriers(s);s.realmOverlay??=s.add.graphics().setDepth(1.5);R.paintRealm(s);};
 R.paintRealm=s=>{s.realmOverlay.clear();DeliveryArt.landmarks(s,s.realm);s.traffic.forEach(c=>c.sprite.setTint(s.realm?0xc3a7e5:0xb4d5d0));document.body.dataset.realm=s.realm?'echo':'wake';};
 R.onDelivery=(s,p)=>{p.realm=s.realm;s.decision.anchors[s.realm]++;if(p.final)s.decision.lastRealm=s.realm;R.refreshTargets(s);DeliveryArt.landmarks(s,s.realm);s.drawTargets();s.renderOrders();s.note(s.delivered===s.targets.length?'Regresa al portal':s.delivered===s.targets.length-1?'Última batería: portal o Nara':'Estación encendida',2);};
 R.interact=s=>{if(s.phaseCooldown>s.t)return;const near=R.portals.some(p=>Math.hypot(p.x-s.vehicle.x,p.y-s.vehicle.y)<65);if(!near)return;const realm=1-s.realm,barriers=R.barriers(s,realm);if(R.collision(s.vehicle,20,barriers))return;s.realm=realm;s.phaseCooldown=s.t+1;s.vehicle=R.stopVehicle(s.vehicle);s.chapter.barriers=barriers;R.refreshTargets(s);R.paintRealm(s);s.drawTargets();s.renderOrders();s.note(realm?'Eco':'Ciudad azul',1);};
 R.objective=s=>s.delivered===s.targets.length?'Vuelve al portal':s.delivered===s.targets.length-1?'Última batería: tú o Nara':'Enciende las estaciones ('+s.delivered+'/'+(s.targets.length-1)+')';
 R.actionLabel=s=>Math.hypot(s.vehicle.vx||0,s.vehicle.vy||0)<18&&R.portals.some(p=>Math.hypot(p.x-s.vehicle.x,p.y-s.vehicle.y)<65)?'E · CAMBIAR DE MUNDO':null;
 R.drawStory=(s,g)=>{R.portals.forEach((p,i)=>DeliveryArt.portal(g,p.x,p.y,s.realm,i===0?s.delivered/s.targets.length:null));};
 R.mapStory=(s,g,sx,sy)=>{R.portals.forEach(p=>g.lineStyle(1,0xc5a7e1).strokeCircle(sx(p.x),sy(p.y),5));};
 R.powerup=(state,type)=>({shield:type==='shield'?1:state.shield||0,boost:type==='turbo'?6:state.boost||0,health:type==='repair'?Math.min(100,state.health+25):state.health,reserve:type==='reserve'?true:!!state.reserve});
 R.ending=(d,won)=>!won?{id:'sin-direccion',title:'Portal cerrado',line:'Se agotó el tiempo. Nara sigue al otro lado.'}:d.reserve?{id:'puente',title:'Dos viajeros',line:'La batería de reserva alimenta los dos circuitos. Nara cruza contigo.'}:d.lastRealm===1?{id:'eco',title:'Nara está libre',line:'Abres su cápsula. Os quedáis sin energía para volver, pero ya no estás solo.'}:{id:'vigilia',title:'De vuelta',line:'Usas la última batería para volver a casa. La señal de Nara se pierde.'};
 if(typeof module!=='undefined')module.exports=R;
})(globalThis);
