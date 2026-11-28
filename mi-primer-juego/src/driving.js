/* Movimiento con velocidad lateral. Las ruedas pueden apuntar a un lugar
   mientras la moto todavía se desplaza hacia otro. */
(function(root){
 const R=root.DeliveryRules||(typeof require==='function'?require('./campaign.js'):null);
 const approach=(a,b,t)=>a+(b-a)*(1-Math.exp(-t));
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 R.drive=(v,input,dt,load,wet=false)=>{
  dt=Math.min(.05,Math.max(0,dt));
  const forward={x:Math.cos(v.angle),y:Math.sin(v.angle)};
  const oldVx=v.vx??forward.x*v.speed,oldVy=v.vy??forward.y*v.speed;
  let speed=oldVx*forward.x+oldVy*forward.y;
  const drag=Math.exp(-.48*dt);
  speed=input.gas?speed+(235-load*7)*(input.boost?1.45:1)*dt:speed*drag;
  if(input.brake)speed=Math.sign(speed)*Math.max(0,Math.abs(speed)-(wet?235:345)*dt);
  else if(input.reverse)speed-=(speed>0?(wet?235:345):150)*dt;
  if(input.handbrake)speed*=Math.exp(-1.2*dt);
  speed=Math.max(-80,Math.min((360-load*15)*(input.boost?1.25:1),speed));
  const steer=approach(v.steer||0,Number(!!input.right)-Number(!!input.left),12*dt);
  const grip=wet?5.5:11;
  const yaw=steer*(input.handbrake?4.4:3.1)*Math.min(1,Math.abs(speed)/70)*Math.sign(speed)*(1-Math.min(.5,Math.abs(speed)/650));
  const angle=v.angle+yaw*dt;
  const f={x:Math.cos(angle),y:Math.sin(angle)};
  let lateral=-oldVx*f.y+oldVy*f.x;
  lateral*=Math.exp(-(input.handbrake?1.7:grip)*dt);
  const vx=f.x*speed-f.y*lateral,vy=f.y*speed+f.x*lateral;
  const slip=Math.abs(speed)>20?Math.abs(wrap(Math.atan2(vy,vx)-angle-(speed<0?Math.PI:0))):0;
  return {...v,angle,speed,steer,vx,vy,slip,yaw,x:v.x+vx*dt,y:v.y+vy*dt};
 };
 R.stopVehicle=v=>({...v,speed:0,vx:0,vy:0,slip:0,steer:0});
 R.parkStatus=(v,bay)=>{
  const dx=v.x-bay.x,dy=v.y-bay.y,c=Math.cos(bay.angle),s=Math.sin(bay.angle);
  const inside=Math.abs(dx*c+dy*s)<36&&Math.abs(-dx*s+dy*c)<19;
  const aligned=Math.abs(Math.sin(v.angle-bay.angle))<.28;
  return {inside,aligned,stopped:Math.hypot(v.vx??Math.cos(v.angle)*v.speed,v.vy??Math.sin(v.angle)*v.speed)<13};
 };
 R.canPark=(v,bay)=>{const p=R.parkStatus(v,bay);return p.inside&&p.aligned&&p.stopped;};
 if(typeof module!=='undefined')module.exports=R;
})(globalThis);
