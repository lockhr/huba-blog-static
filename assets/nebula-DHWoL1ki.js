import{a9 as T,n as b,m as d,bl as C,bk as P,cf as F,c as S,cK as D}from"./three-core-arOvLHe9.js";const A=(e,a,t)=>Math.min(t,Math.max(a,e)),q=(e,a,t)=>{const o=A((t-e)/(a-e),0,1);return o*o*(3-2*o)};function B(e,a=2.75){if(e<=0)return[];if(e===1)return[[0,0,a]];const t=Math.PI*(3-Math.sqrt(5));return Array.from({length:e},(o,n)=>{const i=1-(n+.5)/e*2,s=Math.sqrt(1-i*i),r=n*t;return[Math.sin(r)*s*a,i*a,Math.cos(r)*s*a]})}function x(e={}){return e.width>0&&e.height>0?e.width/e.height:3/2}function W(e,a=24){const t=x(e),o=A(6.1/Math.sqrt(Math.max(1,a)),.72,1.9);return t>=1?{width:o,height:o/t}:{width:o*t,height:o}}function j(e,a,t){const o=a<640?{x:16,top:90,bottom:110}:{x:24,top:100,bottom:110},n=Math.max(1,a-o.x*2),i=Math.max(1,t-o.top-o.bottom),s=x(e),r=Math.min(n,i*s),c=r/s;return{left:(a-r)/2,top:o.top+(i-c)/2,width:r,height:c}}function z(e=42){let a=e>>>0;return()=>{a+=1831565813;let t=a;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function M(e,a=42){const t=z(a),o=new Float32Array(e*3),n=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e);for(let r=0;r<e;r++){const c=t()<.38,p=c?Math.pow(t(),.7)*1.45:.9+Math.pow(t(),.72)*2.2,h=t()*Math.PI*2,u=t()*2-1,m=Math.sqrt(1-u*u),l=h+p*1.1,g=.84+.17*Math.sin(h*3+u*4)+t()*.12,f=r*3;o[f]=Math.cos(l)*p*m*g,o[f+1]=u*p*(.8+.13*Math.sin(h*2)),o[f+2]=Math.sin(l)*p*m*g;const w=!c&&Math.sin(h*2+u*2.4)>.1,v=c?.75+t()*.25:.45+t()*.4;n[f]=(c?.5:w?.48:.14)*v,n[f+1]=(c?.72:w?.18:.39)*v,n[f+2]=v,i[r]=c?.8+t()*1.3:.65+Math.pow(t(),3)*2.8,s[r]=t()*Math.PI*2}return{positions:o,colors:n,sizes:i,phases:s}}const O=`
attribute vec3 aColor;
attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uDpr;
uniform float uOpacity;
uniform float uMotion;
uniform float uAspect;
uniform float uField;
uniform vec2 uPointer;
varying vec3 vColor;
varying float vOpacity;
void main() {
  vec3 p = position;
  float radial = length(position);
  p += vec3(
    sin(aPhase + uTime * .12 + position.y * 1.4),
    cos(aPhase * 1.4 + uTime * .1 + position.z),
    sin(aPhase * .7 + uTime * .08 + position.x)
  ) * (.035 + radial * .022) * uMotion;
  vec4 view = modelViewMatrix * vec4(p, 1.);
  vec4 clip = projectionMatrix * view;
  vec2 delta = clip.xy / clip.w - uPointer;
  delta.x *= uAspect;
  float distanceToPointer = length(delta);
  float force = exp(-distanceToPointer * distanceToPointer * 10.) * uField;
  vec2 direction = delta / max(distanceToPointer, .025);
  // The field is evaluated in screen space, so a hand and a mouse feel alike.
  view.xy += direction * force * .48;
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(aSize * uDpr * (25. / -view.z), 1.1, 56. * uDpr);
  vColor = aColor;
  vOpacity = uOpacity * (.84 + .16 * sin(aPhase + uTime * .65) * uMotion);
}
`,_=`
varying vec3 vColor;
varying float vOpacity;
void main() {
  vec2 centered = gl_PointCoord - .5;
  float radius = length(centered) * 2.;
  if (radius > 1.) discard;
  float core = exp(-radius * radius * 9.);
  float halo = exp(-radius * radius * 2.5) * .15;
  float alpha = (core + halo) * (1. - smoothstep(.6, 1., radius)) * vOpacity;
  gl_FragColor = vec4(vColor, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function y(e,a,t){const o=new b;o.setAttribute("position",new d(e.positions,3)),o.setAttribute("aColor",new d(e.colors,3)),o.setAttribute("aSize",new d(e.sizes,1)),o.setAttribute("aPhase",new d(e.phases,1));const n=new F({vertexShader:O,fragmentShader:_,uniforms:{uTime:{value:0},uDpr:{value:1},uOpacity:{value:a},uMotion:{value:t?0:1},uAspect:{value:1},uField:{value:0},uPointer:{value:new D(4,4)}},transparent:!0,depthWrite:!1,blending:S}),i=new P(o,n);return i.frustumCulled=!1,i}function I(e){const a=new T,t=y(M(2e4),.55,e),o=M(360,97);o.sizes=new Float32Array(360).fill(18);const n=y(o,.023,e);return a.add(n,t),{root:a,setCount(i){t.geometry.setDrawRange(0,i)},update({time:i,dpr:s,opacity:r,aspect:c,field:p,x:h,y:u}){for(const m of[t,n]){const l=m.material.uniforms;l.uTime.value=i,l.uDpr.value=s,l.uOpacity.value=r*(m===n?.023:.55),l.uAspect.value=c,l.uField.value=p,l.uPointer.value.set(h,u)}},dispose(){for(const i of[t,n])i.geometry.dispose(),i.material.dispose()}}}function R(){const e=z(941),a=new Float32Array(320*3),t=new Float32Array(320*3);for(let i=0;i<320;i++){a[i*3]=(e()-.5)*32,a[i*3+1]=(e()-.5)*22,a[i*3+2]=-7-e()*12;const s=.18+e()*.42;t.set([s*.65,s*.75,s],i*3)}const o=new b;o.setAttribute("position",new d(a,3)),o.setAttribute("color",new d(t,3));const n=new C({size:.028,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1});return{object:new P(o,n),dispose(){o.dispose(),n.dispose()}}}export{R as a,I as b,W as c,j as d,B as f,q as s};
