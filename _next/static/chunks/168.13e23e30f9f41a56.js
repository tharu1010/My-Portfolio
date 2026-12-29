"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[168],{5168:(e,n,t)=>{t.r(n),t.d(n,{mountRibbon:()=>r});var i=t(5269),a=t(9625);let o=2*Math.PI;function r(e,n){let t=document.createElement("canvas"),r=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!r)return()=>{};let s=new a.JeP({canvas:t,context:r,alpha:!0,antialias:!0}),c=new i.qUd(-2.07,2.07,1.2075,-1.2075,.1,20);c.position.z=5;let l=new i.Z58,m=function(){let e=[],n=[];for(let t=0;t<192;t++){let a=o*t/192,r=new i.Pq0(1.7*Math.sin(a),.71*Math.sin(2*a),.38*Math.cos(a)),s=new i.Pq0(1.7*Math.cos(a),1.42*Math.cos(2*a),-.38*Math.sin(a)).normalize(),c=new i.Pq0(-s.y,s.x,0).normalize().applyAxisAngle(s,.86*Math.sin(2*a+.55)),l=s.clone().cross(c);for(let i=0;i<24;i++){let a=o*i/24,s=r.clone().addScaledVector(c,.209*Math.cos(a)).addScaledVector(l,.079*Math.sin(a));e.push(s.x,s.y,s.z);let m=(t+1)%192,d=(i+1)%24,h=24*t+i,v=24*t+d,p=24*m+i,u=24*m+d;n.push(h,v,p,p,v,u)}}let t=new i.LoY;return t.setAttribute("position",new i.qtW(e,3)),t.setIndex(n),t.computeVertexNormals(),t}(),d=new i.BKk({vertexShader:`
 varying vec3 N; varying vec3 P;
 void main(){
 N=normalMatrix*normal;
 P=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec3 N; varying vec3 P;
 void main(){
 vec3 n=normalize(N);
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float light=clamp(.52+.45*n.y-.22*n.x+.12*P.y,0.,1.);
 vec3 wine=mix(vec3(.035,.001,.008),vec3(.49,.013,.062),light*light);
 float strip=exp(-75.*pow(abs(r.y+.28*r.x-.53),2.));
 float rim=pow(1.-abs(n.z),3.);
 float sheen=pow(max(0.,dot(r,normalize(vec3(-.6,.6,.55)))),18.);
 wine+=vec3(1.,.57,.66)*(.2*strip+.52*sheen+.23*rim);
 wine+=vec3(.17,.016,.039)*exp(-48.*pow(abs(r.y+.72),2.));
 wine*=1.-.68*exp(-2.5*dot(P.xy,P.xy))*step(P.z,0.);
 gl_FragColor=vec4(wine,1.);
 #include <colorspace_fragment>
 }`}),h=new i.eaF(m,d);l.add(h),e.append(t);let v=!1,p=0;function u(){let t=Number(e.getAnimations()[0]?.currentTime??0)%6e3/6e3,i=n.matches?0:o*t;h.rotation.set(.09+.22*Math.sin(i),.38*Math.sin(i+.35),.052*Math.sin(2*i)),s.render(l,c)}function w(){u(),p=requestAnimationFrame(w)}function g(){cancelAnimationFrame(p),v&&!document.hidden&&(u(),n.matches||(p=requestAnimationFrame(w)))}let x=new ResizeObserver(()=>{let n=Math.round(e.clientWidth*Math.min(devicePixelRatio,2));s.setSize(n,Math.round(7*n/12),!1),g()}),M=new IntersectionObserver(([e])=>{v=e.isIntersecting,g()});return x.observe(e),M.observe(e),n.addEventListener("change",g),document.addEventListener("visibilitychange",g),()=>{cancelAnimationFrame(p),M.disconnect(),x.disconnect(),n.removeEventListener("change",g),document.removeEventListener("visibilitychange",g),t.remove(),m.dispose(),d.dispose(),s.dispose()}}}}]);