/* Seconds throughout; exact exponential integration gives equal travel at any Hz. */
((root)=>{
 const clampDt=dt=>Math.min(.05,Math.max(0,Number.isFinite(dt)?dt:0));
 function advance(state,dt,targetSpeed=0,drag=3.2){
  dt=clampDt(dt);
  const follow=Math.exp(-8*dt),coast=Math.exp(-drag*dt);
  return {
   angle:state.angle+targetSpeed*dt+(state.speed-targetSpeed)*(1-follow)/8+state.inertia*(1-coast)/drag,
   speed:targetSpeed+(state.speed-targetSpeed)*follow,
   inertia:state.inertia*coast
  };
 }
 root.portfolioOrbitPhysics={advance,clampDt};
})(globalThis);
