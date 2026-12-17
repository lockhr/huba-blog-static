import{W as Lt}from"./three.module-7IRaTdcA.js";import{G as Ot,M as Wt}from"./meshopt_decoder.module-BIhbG87_.js";import{m as Bt}from"./index-CbApCly5.js";import{b as Dt}from"./nebula-VZR5Nb1b.js";import{ac as It,aN as me,bn as ae,aO as qe,cb as _t,h as Et,cl as ue,aJ as je,C as Ve,ci as Ze,Y as qt,o as pt,a2 as Ht,bp as ht,c as Ye,cQ as Ut,cA as Nt,ai as jt,ah as Be,U as lt,M as Vt,c7 as Zt,ca as Yt,aA as Xt,az as Jt,s as Kt,ag as Qt,n as $t,cR as J,ck as eo,bl as to,c6 as oo,l as ao}from"./three-core-1piS_9Zt.js";import"./http-client-DcNlVx-A.js";import"./liquid-glass-CuDciSUj.js";const so="/huba-blog-static/assets/studio-Bh1dyDLR.glb",no=1.45,ro=3.72,G=-3.75,B=10.4,E=-.6,Y=3.14,X=3.74,O={left:-1.87,bottom:1.52,width:6.56,height:3.67},io=e=>(6.2-e)/8.42,pe=e=>Math.max(0,Math.min(e,1)),mt=Math.PI*2;function lo(){let e=190125;return()=>(e=Math.imul(e,1664525)+1013904223,(e>>>0)/4294967296)}function He(e,t){const o=document.createElement("canvas");return o.width=Math.ceil(e),o.height=Math.ceil(t),o.getContext("2d")}function ze(e,t,o,s){const r=e.createLinearGradient(0,t,0,o);for(const[a,n]of s)r.addColorStop(a,n);return r}function I(e,t,o,s,r,a=1){e.save(),e.translate(t,o),e.scale(1,a);const n=e.createRadialGradient(0,0,0,0,0,s);n.addColorStop(0,r),n.addColorStop(1,r.slice(0,7)+"00"),e.fillStyle=n,e.fillRect(-s,-s,2*s,2*s),e.restore()}function Ue(e,t,o,s,r){e.beginPath(),e.arc(t,o,s,0,mt),e.fillStyle=r,e.fill()}function W(e,t,o,s,r,a,n){e.beginPath(),e.moveTo(t,o),e.lineTo(s,r),e.strokeStyle=a,e.lineWidth=n,e.stroke()}function co(e,t,o){const s=Float32Array.from({length:65536},t);function r(y,p){const d=Math.floor(y),z=Math.floor(p);let g=y-d,w=p-z;g*=g*(3-2*g),w*=w*(3-2*w);const l=z*256+d&65535;return(s[l]*(1-g)+s[l+1&65535]*g)*(1-w)+(s[l+256&65535]*(1-g)+s[l+257&65535]*g)*w}const a=o?512:880,n=Math.round(a*.44),f=He(a,n),b=f.createImageData(a,n),u=new Float32Array(a);for(let y=0;y<n;y++){const p=2.45+y/n*4.55;for(let d=0;d<a;d++){const z=G+B*d/a,g=r(z*.9,p*.7)*.65,w=z*.86,l=(p+g)*3.7,k=.5*r(w,l)+.26*r(w*2.1,l*2.1)+.15*r(w*4.4,l*4.4)+.09*r(w*9,l*9),M=pe(1-((z-Y)**2+(p-X)**2)*.32),x=pe((u[d]-k)*7+.09)*(.55+M),v=pe(4-p);u[d]=k;const h=(y*a+d)*4;b.data[h]=33+66*v+84*x,b.data[h+1]=43+46*v+95*x,b.data[h+2]=93+65*v+102*x,b.data[h+3]=180*pe((k-.48)*5)*(1-M*.64)}}f.putImageData(b,0,0),e.drawImage(f.canvas,G,2.45,B,4.55)}function fo(e,t,o){e.fillStyle=ze(e,6.4,2.48,[[0,"#060e29"],[.34,"#101f51"],[.61,"#264d92"],[.76,"#67689e"],[.89,"#c2829b"],[1,"#e0a58e"]]),e.fillRect(G,E,B,8),I(e,.84,4.8,2.2,"#3482b048"),I(e,Y,X,1.9,"#61d9ff92");for(let s=0;s<1800;s++){const r=G+t()*B,a=s<900?3.12+t()*3.5:4.51+r*.25+(t()+t()-1)*.73,n=.002+t()**8*.008;e.globalAlpha=(.24+t()*.76)*pe(a-3.07),n>.0093&&(I(e,r,a,.06,"#9ae7ff70"),W(e,r-.023,a,r+.023,a,"#c5e8ff99",.004),W(e,r,a-.032,r,a+.032,"#c5e8ff99",.004)),Ue(e,r,a,n,"#ecfaff")}e.globalAlpha=1,I(e,Y,X,.93,"#adf5ff83"),I(e,Y,X,.52,"#efffffde"),Ue(e,Y,X,.305,ze(e,4.04,3.45,[[0,"#fffdec"],[1,"#c4e6ff"]])),e.save(),e.clip();for(let s=0;s<50;s++){const r=t()*mt,a=Math.sqrt(t())*.3;I(e,Y+Math.cos(r)*a,X+Math.sin(r)*a,.02+t()*.086,"#6595bd2c")}e.restore(),co(e,t,o),I(e,Y,X,.64,"#e5ffff54")}const po=[{base:"#465681",side:"#394873",roof:"#7776a5",step:.052},{base:"#233965",side:"#19294e",roof:"#3c5082",step:.075},{base:"#0c192e",side:"#101325",roof:"#29385a",step:.092}],ct=["#ffd496","#ffe1ae","#ffac78","#acdfff","#72bfff","#f1d1ff"];function ft(e,t,o,s,r,a,n,f=0){const{base:b,side:u,roof:y,step:p}=po[s],d=r-n/2,z=n*(.1+.24*t()),g=n-z,w=p*(.77+.4*t()),l=Math.max(2,Math.floor(g/(w*.7))),k=g/l,M=t()<.44,x=t()*.45,v=["#ff8eaf","#76e8ff","#ffcb87","#b7b1ff"][Math.floor(t()*4)],h=(i,S,T,D,K)=>{e.fillStyle=K,e.fillRect(i,S,T,D)};if(h(d,E,n,a-E,u),h(d,E,g,a-E,ze(e,a,E,[[0,b],[1,u]])),h(d-.004,a,n+.008,.011,y),h(d+n*.13,a,n*.51,w*.74,u),h(d+n*.16,a,n*.26,w*.74,b),f){const i=d+g*.46;h(i-.006,a,.012,f,u),h(i+.04,a,.007,f*.7,u),(n>=.3||a>3.1)&&(o.push([i,a+f]),I(e,i,a+f,.067,"#ff324476"),Ue(e,i,a+f,.009,"#ff8468"))}if(s&&n>.34){for(let i=0;i<8;i++)h(d+i*n/8,a,.006,.038,u);h(d,a+.035,n,.005,y);for(let i=0;i<3;i++)h(d+n*.7,a+.008*i,n*.16,.004,y);M&&(e.save(),e.beginPath(),e.rect(d,E,g,a-E),e.clip(),e.fillStyle="#82e5ff14",e.transform(1,0,-.17,1,d+.15+a*.17,a),e.fillRect(0,-1.3,.042,1.3),e.fillRect(.059,-1.3,.012,1.3),e.restore())}for(let i=0,S=a-w;S>E;i++,S-=w){const T=.12+t()*.56;(M||i%2===0)&&h(d,S-w*.07,g,w*.68,"#07142949"),M||h(d-.005,S-w*.13,g+.01,.009,y);for(let D=0;D<l;D++){if(t()>T)continue;const K=d+k*(D+.14),F=ct[Math.floor(t()*ct.length)],ve=w*(.22+x);e.globalAlpha=(.25+t()*.75)*(s===0?.72:1),h(K,S,k*(M?.79:.53),ve,F),t()<.12&&s!==0&&I(e,K+k*.3,S+ve*.5,w*1.4,F+"64")}e.globalAlpha=1,t()<.38&&h(d+g+z*.22,S,z*.24,w*.35,"#a1d7ff6a")}if(n>.29&&M&&(h(d+.01,a-.03,g-.02,.012,v),I(e,d+g*.5,a-.024,g*.7,v+"95",.22)),s&&n>.3&&t()<.54){const i=d+g-.015;h(i-.035,a-.47,.076,.37,"#0b1630"),h(i-.028,a-.46,.062,.35,v+"60");for(let S=0;S<7;S++)h(i-.017,a-.15-S*.046,.038,.021,v);I(e,i,a-.29,.168,v+"74",1.95)}}function ho(e,t){for(let r=0;r<9;r++){const a=.135-.014*r,n=2.79+.08*r;W(e,1.61-a,n,1.61-a+.014,n+.08,"#412a52",.014),W(e,1.61+a,n,1.61+a-.014,n+.08,"#412a52",.014),W(e,1.61-a,n,1.61+a-.014,n+.08,"#ffa27f",.008),W(e,1.61+a,n,1.61-a+.014,n+.08,"#ffad86",.008)}W(e,1.61,3.47,1.61,3.85,"#522246",.018),W(e,1.61,3.51,1.61,3.77,"#ff837b",.009),W(e,1.61-.075,3.44,1.61+.075,3.44,"#452947",.06),W(e,1.61-.075,3.45,1.61+.075,3.45,"#ffb798",.019),I(e,1.61,3.44,.19,"#ff777e8c",.52),I(e,1.61,3.85,.085,"#ff5e7394"),t.push([1.61,3.85])}function mo(e,t,o,s){const r=[[[-.59,3.4,.38,.2],[.16,3.14,.2,.12],[1.52,3.19,.23,.16],[2.77,3.22,.25],[3.61,3.32,.24,.14]],[[-1.82,3.17,.36],[-1.35,3.52,.51,.24],[-.94,3.09,.25],[-.62,2.88,.46],[-.23,3.05,.31,.18],[.17,2.72,.39],[.56,3.07,.37],[.97,3.37,.45,.32],[1.32,3.02,.24],[1.67,2.81,.37],[2.31,2.95,.36,.17],[2.73,2.78,.41],[3.03,3,.29],[3.45,3.14,.43],[3.84,3.28,.29],[4.23,3.55,.49,.27],[4.62,3.08,.28]],[[-1.64,2.51,.61],[-1.05,2.15,.6],[-.46,2.37,.55,.13],[.05,2.6,.44],[.57,2.13,.59],[1.24,2.31,.67,.15],[1.83,1.94,.48],[2.42,2.17,.68],[2.93,1.92,.37],[3.46,2.2,.7],[4.02,2.53,.44,.19],[4.56,2.29,.63]]];for(let n=G;n<G+B;){const f=(.105+t()*.19)*(1+s*.73),b=[2.84,2.44,1.48][s]+t()*.38;ft(e,t,o,s,n+f/2,b,f,t()<.23?t()*.22:0),n+=f}s===1&&ho(e,o);for(const n of r[s])ft(e,t,o,s,...n);const a=[2.83,2.46,1.78][s];e.globalCompositeOperation="source-atop",e.fillStyle=ze(e,a+.85,a-.45,[[0,"#6274bf00"],[.72,"#6878ba74"],[1,"#8752848c"]]),e.fillRect(G,E,B,5),e.globalCompositeOperation="source-over";for(const[n,f]of[[-.82,"#ff8d6866"],[.55,"#44bcff7a"],[1.78,"#ff8c736f"],[3.07,"#ff719b63"],[4.08,"#41a9ee66"]])I(e,n,a,.84,f,.48)}const De=e=>2.54+.052*Math.sin(e*1.62);function uo(e){for(const[t,o,s]of[[-.04,"#0a1731",.16],[.011,"#faa59a96",.023],[-.03,"#86deffad",.016],[-.067,"#6a86ad",.012]]){e.beginPath();for(let r=G;r<=G+B+.01;r+=.01)e.lineTo(r,De(r)+t);e.lineWidth=s,e.strokeStyle=o,e.stroke()}for(let t=G;t<G+B;t+=.07){const o=De(t);W(e,t,o-.061,t,o-.035,"#9ac8e5a6",.007)}for(let t=G;t<G+B;t+=.56){const o=De(t);W(e,t,o+.03,t,o+.15,"#232b48",.01),W(e,t,o+.15,t+.052,o+.15,"#ffcf91",.012),I(e,t+.03,o+.15,.11,"#ffc2769e"),W(e,t,o-.09,t,E,"#0d1931",.052),W(e,t,o-.2,t-.1,o-.09,"#0d1931",.03),W(e,t,o-.2,t+.1,o-.09,"#0d1931",.03)}}const vo=`
  uniform float time;
  uniform float height;
  varying float lane, strength;
  void main() {
    vec2 p = position.xy;
    lane = position.z;
    strength = .6 + .4 * sin(time * 3. + p.x * 53.);
    if (lane != 0.) {
      p.x = mod(p.x + time * lane * .34 + 3.75, 10.4) - 3.75;
      p.y = 2.54 + .052 * sin(1.62 * p.x) + (lane > 0. ? .018 : -.027);
      strength = .72 + .23 * sin(position.x * 41.);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.);
    gl_PointSize = clamp(height * (lane == 0. ? .033 : .044), 7., 72.);
  }
`,go=`
  varying float lane, strength;
  uniform float opacity;
  void main() {
    vec2 p = gl_PointCoord - .5;
    if (lane != 0.) p.y *= 2.;
    float r = dot(p,p);
    vec3 tint = lane < 0. ? vec3(.45,.82,1.) : vec3(1.,.14,.075);
    vec3 light = tint * .52 * exp(-r*21.) + (tint+.29) * exp(-r*220.);
    gl_FragColor = vec4(light, strength * opacity);
  }
`,yo=`
  varying vec2 coords;
  void main() {
    coords = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,wo=`
  varying vec2 coords;
  uniform float time, opacity;
  uniform sampler2D outside;
  float hash(vec2 p) {
    vec3 a = fract(p.xyx * vec3(.1031,.11369,.13787));
    a += dot(a, a.yzx + 19.19);
    return fract((a.x + a.y) * a.z);
  }
  float streaks(vec2 p, float speed) {
    p.x = (p.x - p.y * .13) * 36.;
    float seed = hash(vec2(floor(p.x),19.));
    float row = p.y + time * speed * (.6 + seed*.7) + seed*5.;
    float shift = hash(vec2(floor(p.x),floor(row)));
    float x = abs(fract(p.x) - .2 - .6*shift);
    float y = fract(row);
    return (1. - smoothstep(.0,.17,x)) * smoothstep(.75+.12*shift,1.,y) * seed;
  }
  // 在每个玻璃小格里计算一滴水的球面法线，滚动的大水滴带有细小的尾迹。
  vec4 bead(vec2 p, float moving) {
    float column = floor(p.x);
    float phase = hash(vec2(column,27.));
    float t = time * (.14 + phase * .21);
    p.y = p.y * mix(.83,.21,moving) + phase * 8. + moving * (t - .114*sin(t*6.283));
    vec2 cell = floor(p);
    float id = hash(cell);
    vec2 q = fract(p) - vec2(.24 + .52*id, .3 + .4*hash(cell+43.));
    q.x += moving * .056 * sin(p.y * 29. + column * 7.);
    q.y *= mix(1.,2.95,moving);
    float trail = moving * smoothstep(.02,.1,q.y) * (1.-smoothstep(.1,.7,q.y))
      * (1.-smoothstep(.003,.026,abs(q.x)));
    float radius = mix(.021,.112,pow(hash(cell+1.33),2.));
    q /= radius;
    float alpha = 1. - smoothstep(.68,1.,dot(q,q));
    float present = step(.25,id);
    return vec4(q*alpha,alpha,trail*.32) * present;
  }
  void main() {
    #ifdef GLASS
      vec2 p = coords * vec2(6.56,3.67);
      vec4 drop = bead(p * 7.45, 0.) + bead(p * 2.95, 1.);
      vec2 n = drop.xy;
      float r = dot(n,n);
      vec3 city = texture2D(outside, clamp(coords - n*.095, .003, .997)).rgb;
      float spec = 1. - smoothstep(.0,.1, dot(n-vec2(-.24,-.48), n-vec2(-.24,-.48)));
      vec3 result = mix(city * .69,vec3(.65,.8,1.), r*.6) + vec3(spec*.9 + drop.w);
      gl_FragColor = vec4(result, (drop.z*.78 + drop.w) * opacity * smoothstep(-1.75,-.3,cameraPosition.z));
    #else
      vec2 p = coords * vec2(10.4,7.6);
      float rain = streaks(p, 2.5) * .29 + streaks(p*1.65 + 1.2, 3.1)*.22;
      gl_FragColor = vec4(.69,.84,1.,rain*opacity);
    #endif
  }
`;function bo(e,{mobile:t=!1}={}){const o=lo(),s=t?122:188,r=He(O.width*100,O.height*100),a=new It,n=[],f={value:0},b={value:1},u={value:900},y=new Ut;let p=-30;e.add(a);const d=new me(new ae(O.width,O.height),new qe({colorWrite:!1,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Et,stencilZPass:_t}));d.position.set(O.left+O.width/2,O.bottom+O.height/2,-2.212),d.renderOrder=-100,e.add(d);function z(l,k=!0){const M=new Ve(l);return k&&(M.colorSpace=Ze),n.push(M),M}function g(l,k){const M=io(k);l.position.set(no*(1-M),ro*(1-M),k),l.scale.setScalar(M),l.renderOrder=p++,a.add(l),l.material.stencilFunc=qt,l.material.stencilRef=1,l.material.stencilWriteMask=0}function w(l,k,M){const x=l.flatMap(([i,S])=>[i,S,0]);if(M)for(let i=0;i<86;i++)x.push(G+B*o(),2.54,(i%2?1:-1)*(.84+o()*.28));const v=new pt;v.setAttribute("position",new Ht(x,3));const h=new ht(v,new ue({vertexShader:vo,fragmentShader:go,uniforms:{time:f,height:u,opacity:b},transparent:!0,depthWrite:!1,blending:Ye}));h.frustumCulled=!1,h.onBeforeRender=i=>{u.value=i.getDrawingBufferSize(y).y},g(h,k)}for(const[l,k]of[[-1,-41],[0,-25],[1,-14],[2,-8]]){const M=l===-1?7:4.25,x=M-E,v=He(B*s,x*s);v.setTransform(s,0,0,-s,-G*s,M*s);const h=[];l===-1?fo(v,o,t):mo(v,o,h,l),l===1&&uo(v),r.drawImage(v.canvas,(G-O.left)*100,(O.bottom+O.height-M)*100,B*100,x*100);const i=new ae(B,x).translate(G+B/2,E+x/2,0),S=new qe({map:z(v.canvas),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});g(new me(i,S),k),h.length&&w(h,k,l===1)}for(const l of[!1,!0]){const k=l?new ae(O.width,O.height).translate(O.left+O.width/2,O.bottom+O.height/2,0):new ae(B,7.6).translate(G+B/2,E+3.8,0),M=new ue({vertexShader:yo,fragmentShader:wo,uniforms:l?{time:f,opacity:b,outside:{value:z(r.canvas,!1)}}:{time:f,opacity:b},defines:l?{GLASS:1}:{},transparent:!0,depthWrite:!1});g(new me(k,M),l?-2.245:-6.3)}return{update(l,k=0,M=!1){if(f.value=l,a.visible=k<.97,d.visible=a.visible&&M,!!a.visible){b.value=1-je.smoothstep(k,.02,.97);for(const x of a.children)x.material.stencilWrite=M,x.material.isMeshBasicMaterial&&(x.material.opacity=b.value)}},dispose(){d.removeFromParent(),d.geometry.dispose(),d.material.dispose(),a.removeFromParent();for(const l of a.children)l.geometry.dispose(),l.material.dispose();a.clear();for(const l of n)l.dispose(),l.image.width=l.image.height=1;n.length=0}}}const Mo="/huba-blog-static/assets/irradiance-saDJR1cP.webp",xo=`
  varying vec3 surface, world, n;
  #ifdef FUR
    varying vec3 furCoord;
  #endif
  void main() {
    surface = color.rgb;
    world = (modelMatrix * vec4(position, 1.)).xyz;
    n = normalize((vec4(normalMatrix * normal, 0.) * viewMatrix).xyz);
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
    #ifdef FUR
      furCoord = position;
    #endif
  }
`,So=`
  varying vec3 surface, world, n;
  uniform float lamp, gloss, cosmos, bulb, wood, floating;
  uniform vec3 emission;
  uniform sampler2D grain, shadows;
  #ifdef FUR
    varying vec3 furCoord;
  #endif
  vec3 key(vec3 pos, vec3 tint, float radius, vec3 normal, vec3 eye) {
    vec3 offset = pos - world;
    vec3 direction = normalize(offset);
    float attenuation = 1. / (radius + dot(offset,offset));
    float diffuse = .11 + .89 * max(dot(direction,normal),0.);
    float spec = pow(max(0.,dot(normal, normalize(eye + direction))),29.);
    return (surface * diffuse + gloss * (.15 + surface) * spec) * tint * attenuation;
  }
  void main() {
    vec3 normal = normalize(n), eye = normalize(cameraPosition - world);
    float top = max(normal.y, 0.);
    float rim = pow(1.0 - max(0., dot(normal, eye)), 3.);
    vec3 light = surface * (vec3(.149,.148,.226) + vec3(.096,.115,.19)*top);
    light += surface * max(0.,dot(normal,normalize(vec3(.61,.75,-.8)))) * vec3(.32,.61,1.28);
    vec3 shade = vec3(1.);
    if (world.y>=1.455 && world.y<=1.481 && normal.y>.99) {
      vec2 uv = (world.xz + vec2(3.311,1.617))/vec2(5.801,2.114);
      if(all(greaterThan(uv,vec2(0.))) && all(lessThan(uv,vec2(1.))))
        shade = texture2D(shadows,uv).rgb;
    }
    light += key(vec3(-2.39,2.335,-.212), vec3(2.48,1.22,.46)*lamp*(.18+.82*shade.g), .29, normal, eye);
    light += key(vec3(1.87,3.78,2.08), vec3(3.96,2.38,1.64)*(.5+.5*lamp), 1., normal, eye);
    light += key(vec3(.97,1.98,.42), vec3(.12,.22,.33), .17, normal, eye);
    light += key(vec3(-.65,2.44,-.873), vec3(.56,.214,.251), .3, normal, eye);
    light += key(vec3(1.52,3.54,-1.82), vec3(.49,1.12,2.6)*(.23+.77*shade.b), .47, normal, eye);
    light += key(vec3(3.94,3.17,.31), vec3(1.65,.85,.44), .63, normal, eye);
    // Narrow strips under each bookshelf
    float shelf = smoothstep(.99,.73,abs(world.x + 4.01)) * smoothstep(.57,1.18,-world.z);
    light += surface * shelf * vec3(1.94,.798,.29) * (.15 + pow(fract((world.y-.2)/.842),2.4));
    light *= .35 + .65*shade.r;
    light *= .52 + .48*smoothstep(.7,1.4,world.y);
    light *= mix(vec3(.49,.64,.96),vec3(1.),lamp);
    vec3 readingOffset = vec3(-5.14,2.43,2.27) - world;
    float reading = 1. / (.51 + dot(readingOffset,readingOffset));
    light += surface * vec3(1.63,.82,.34) * reading
      * (.16+.84*max(0.,dot(normal,normalize(readingOffset)))) * (.3+.7*lamp);
    light += key(vec3(-2.25,2.28,6.82), vec3(3.08,1.67,.83), .76, normal, eye);
    light += key(vec3(3.75,4.96,4.63), vec3(4.77,3.56,2.72), 1.83, normal, eye);
    light += surface * vec3(.16,.127,.11) * smoothstep(2.,6.8,world.z);
    light += rim * (vec3(.05,.104,.20) + surface*.19) * max(.0,.26+normal.y*.45-normal.z*.42);
    if(wood > .5) {
      vec2 plane = abs(normal.x) > .5 ? world.zy : world.xy;
      if(abs(normal.y) > .5) plane = world.xz;
      light *= .82 + .32*texture2D(grain,plane * vec2(.59,1.86)).r;
    }
    #ifdef FUR
      vec2 coat = vec2(furCoord.x + furCoord.z*.564,furCoord.y*.9);
      coat.x += .023*sin(coat.y*15.) + .006*cos(coat.y*49.1);
      float strand = texture2D(grain,coat*vec2(10.4,1.15)).r;
      float weave = texture2D(grain,coat.yx*vec2(3.7,7.6)).r;
      light *= .83+.23*strand+.10*weave;
      light += surface * (1.-max(0.,dot(normal,eye))) * (.061+.063*strand);
    #endif
    light += emission * mix(1., lamp, bulb);
    light *= 1. - .22*smoothstep(3.9,6.65,length(world.xz));
    light = light / (1. + max(light - .78, vec3(0.)) * .83);
    if(cosmos>0.) {
      float noise = texture2D(grain,world.xy*.22+world.z*.15).r;
      float threshold = world.y/5.8 + .045*sin(world.x*5. + world.z*3.) + .14*(noise-.5);
      float edge = mix(1.24-threshold,1.36, floating) - cosmos*1.67;
      if(edge < 0.) discard;
      light = mix(light, light * vec3(.3,.66,1.34),cosmos) + vec3(.26,.65,1.3)*(1.-smoothstep(0.,.04,edge));
    }
    gl_FragColor = vec4(light, 1.);
    #include <colorspace_fragment>
  }
`;function zo(){const e=new Uint8Array(131072);for(let o=0;o<512;o++){const s=o/512*Math.PI*2;for(let r=0;r<256;r++){const a=r+1.8*Math.sin(s+r*.05)+.34*Math.sin(5*s+r*.02);e[r*512+o]=130+37*Math.sin(a*.5)+32*Math.sin(a*2.95)+(Math.random()-.5)*70}}const t=new Vt(e,512,256,Zt);return t.wrapS=t.wrapT=Yt,t.generateMipmaps=!0,t.minFilter=Xt,t.magFilter=Jt,t.needsUpdate=!0,t}async function ko(e){const t={value:await new Nt().loadAsync(Mo)};t.value.flipY=!1;const o={value:zo()},s={value:1},r={value:0},a=new Map;e.traverse(x=>{if(!x.isMesh||!x.material.isMeshStandardMaterial)return;const v=x.material,h=x.parent.parent.name,i=h==="Lamp",S=["Notes","Photo","Latte","Keyboard","Tap1","Tap2","Terminal"].includes(h),T=v.name+(i?"Lamp":S?"Orbit":"");if(!a.has(T)){const D=v.emissive.clone();v.name==="Glow"&&D.multiplyScalar(1.55),a.set(T,new ue({name:T,vertexShader:xo,fragmentShader:So,vertexColors:!0,defines:v.name==="Fur"?{FUR:1}:{},uniforms:{shadows:t,grain:o,lamp:s,cosmos:r,emission:{value:D},bulb:{value:Number(i)},floating:{value:Number(S)},gloss:{value:(1-v.roughness)**2+v.metalness*.5},wood:{value:+(v.name==="Wood")}}})),v.dispose()}x.material=a.get(T)});const n=[],f=[],b=[];function u(x,v,h,i,S,T){const D=n.length/3;return n.push(x,v,h),f.push(...new Kt(S)),b.push(i,i,T),D}const y=u(-2.406,2.452,-.12,1.59,16752438,.95),p=u(-5.15,2.38,2.37,1.6,16759666,.57);u(-2.26,2.14,6.8,1.39,16753242,.52);for(const[x,v,h]of[[-5.25,-1.762,.716],[-1.762,2.535,.757],[2.535,5.62,.636]])for(let i=1;i<12;i++){const S=Math.sin(Math.PI*i/12);u(x+(v-x)*i/12,5.037-S*h,-1.652+.18*S,.55,16757833,.57)}const d=Array.from({length:7},()=>u(1.543,1.66,.26,.22,16772301,.05)),z=new jt,g=new ae(1,1);z.setIndex(g.index);for(const[x,v]of Object.entries(g.attributes))z.setAttribute(x,v);const w=new Be(Float32Array.from(n),3).setUsage(lt),l=new Be(Float32Array.from(b),3).setUsage(lt);z.setAttribute("center",w),z.setAttribute("shape",l),z.setAttribute("tint",new Be(Float32Array.from(f),3)),z.instanceCount=n.length/3;const k=new ue({transparent:!0,depthWrite:!1,blending:Ye,vertexShader:`
      attribute vec3 shape, center, tint;
      varying vec3 color;
      varying vec2 local;
      varying float opacity;
      void main() {
        vec4 p = viewMatrix * vec4(center,1.);
        p.xy += position.xy * shape.xy;
        gl_Position = projectionMatrix * p;
        color = tint;
        opacity = shape.z;
        local = position.xy * 2.;
      }
    `,fragmentShader:`
      varying vec3 color;
      varying vec2 local;
      varying float opacity;
      void main() {
        float r = length(local);
        float halo = exp(-r*4.1) * (1. - smoothstep(.57,1.,r));
        gl_FragColor = vec4(color, opacity*halo);
        #include <colorspace_fragment>
      }
    `}),M=new me(z,k);return M.raycast=()=>{},M.frustumCulled=!1,M.renderOrder=3,e.add(M),{update(x,v,h){s.value=v,r.value=h,M.visible=h<.08,M.visible&&(l.setZ(y,.98*v),l.setZ(p,.51*(.33+.67*v)),d.forEach((i,S)=>{const T=(S/7+x*.427)%1;w.setXYZ(i,1.543+.035*Math.sin(9*T+x),1.66+T*.325,.26),l.setXYZ(i,.114+T*.14,.24,Math.sin(T*Math.PI)*.084)}),w.needsUpdate=!0,l.needsUpdate=!0)},dispose(){o.value.dispose(),t.value.dispose()}}}const Po="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1024'%20height='576'%20viewBox='0%200%201024%20576'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='.8'%20y2='.85'%3e%3cstop%20stop-color='%2349156c'/%3e%3cstop%20offset='.46'%20stop-color='%23f54d91'/%3e%3cstop%20offset='.75'%20stop-color='%23ff8957'/%3e%3cstop%20offset='1'%20stop-color='%23ffe4ac'/%3e%3c/linearGradient%3e%3clinearGradient%20id='silk'%20x1='.12'%20y1='.8'%20x2='.85'%20y2='.04'%3e%3cstop%20stop-color='%23ffe3bb'/%3e%3cstop%20offset='.39'%20stop-color='%23ff8057'/%3e%3cstop%20offset='.72'%20stop-color='%23e62b65'/%3e%3cstop%20offset='1'%20stop-color='%2389133c'/%3e%3c/linearGradient%3e%3clinearGradient%20id='sea'%20x1='.1'%20y1='.25'%20x2='.68'%20y2='.93'%3e%3cstop%20stop-color='%2362269e'/%3e%3cstop%20offset='.46'%20stop-color='%23f48ab7'/%3e%3cstop%20offset='.57'%20stop-color='%23fbb8be'/%3e%3cstop%20offset='.74'%20stop-color='%235581ff'/%3e%3cstop%20offset='1'%20stop-color='%23092799'/%3e%3c/linearGradient%3e%3clinearGradient%20id='wave'%20x1='.1'%20y1='.69'%20x2='.93'%20y2='.37'%3e%3cstop%20stop-color='%23050f61'/%3e%3cstop%20offset='.35'%20stop-color='%23284deb'/%3e%3cstop%20offset='.73'%20stop-color='%2354deff'/%3e%3cstop%20offset='1'%20stop-color='%232964ef'/%3e%3c/linearGradient%3e%3clinearGradient%20id='deep'%20x1='.2'%20y1='1'%20x2='.7'%20y2='0'%3e%3cstop%20stop-color='%23190d5e'/%3e%3cstop%20offset='.58'%20stop-color='%230742d1'/%3e%3cstop%20offset='1'%20stop-color='%231eaefa'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h1024v576H0z'/%3e%3cpath%20fill='url(%23silk)'%20d='M0%20190C425%20211%20483%20124%20640%200h384v276L0%20492Z'/%3e%3cpath%20fill='url(%23sea)'%20d='M0%2064C285%20128%20278%20421%20614%20212S952%2083%201024%2091v485H0Z'/%3e%3cpath%20fill='url(%23wave)'%20d='M0%20163C275%20181%20321%20493%20616%20326S931%20114%201024%20144v432H0Z'/%3e%3cpath%20fill='url(%23deep)'%20d='M0%20329C509%20617%20599%20396%20796%20313Q928%20251%201024%20319v257H0Z'/%3e%3cpath%20fill='%230b104b'%20opacity='.38'%20d='M0%20406Q258%20576%20549%20469T1024%20403v173H0Z'/%3e%3c/svg%3e";function Ao(e,t){e.drawImage(t,0,0),e.fillStyle="#17102a66",e.fillRect(0,0,1024,28),e.fillStyle="#fff",e.font="bold 16px system-ui",e.fillText("Finder    File    Edit    View    Go    Window    Help",22,20),e.fillText("23:17",959,20),e.fillStyle="#eff6ff66",e.beginPath(),e.roundRect(261,497,502,68,20),e.fill();const o=[["#27aafa","◡"],["#f35579","♫"],["#3acc61","●"],["#418bfb","✉"],["#f88731","✿"],["#af44e8","▶"],["#1e2030",">_"],["#159beb","A"],["#87889a","⚙"]];e.textAlign="center",e.font="bold 28px system-ui",o.forEach(([s,r],a)=>{const n=272+a*54;e.beginPath(),e.roundRect(n,506,48,48,12),e.fillStyle=s,e.fill(),e.fillStyle="#fff",e.fillText(r,n+24,539)})}async function Co(e,t){const o=await new Qt().loadAsync(Po);t.throwIfAborted();const s=e.getObjectByName("Screen");function r(y,p,d){const z=document.createElement("canvas");z.width=y,z.height=p;const g=new Ve(z);g.colorSpace=Ze,g.anisotropy=4;const w=new me(new ae(y*2.24/1024,p*2.24/1024),new qe({map:g}));return w.position.z=d,s.add(w),{surface:w,ctx:z.getContext("2d"),texture:g}}const a=r(1024,576,0);Ao(a.ctx,o);const n=r(640,224,.004),{ctx:f}=n,b='echo "Hello, Huba!"';let u=-1;return{update(y,p){if(a.surface.visible=p<.325,n.surface.visible=a.surface.visible&&y>=0&&y<5,!n.surface.visible)return;const d=Math.min(b.length+1,Math.floor(y*15)+1);if(d===u)return;u=d,f.fillStyle="#101527",f.fillRect(0,0,640,224),f.fillStyle="#3c4051",f.fillRect(0,0,640,41),["#ff605b","#ffbd44","#28c941"].forEach((g,w)=>{f.beginPath(),f.arc(24+w*26,21,8,0,2*Math.PI),f.fillStyle=g,f.fill()}),f.font="bold 36px monospace",f.fillStyle="#ffdbac",f.fillText("% "+b.slice(0,d)+"_",25,106),d>b.length&&(f.fillStyle="#74ecd9",f.fillText("Hello, Huba!",25,165)),n.texture.needsUpdate=!0}}}function Ro(e,t){const o=t?2100:4600,s=new pt,r=new Float32Array(o*3);for(let u=0;u<o;u++){const y=Math.random()*Math.PI*2,p=Math.pow(Math.random(),.61)*7;r.set([p*Math.cos(y),p*Math.sin(y),Math.random()],u*3)}s.setAttribute("position",new $t(r,3));const a={value:0},n={value:0},f=new ue({transparent:!0,blending:Ye,depthWrite:!1,uniforms:{time:a,progress:n},vertexShader:`
      uniform float time, progress;
      varying float brightness, tint;
      void main() {
        float seed = position.z;
        vec3 p = position;
        p.z = mix(-1.75+seed*4.,-16.+fract(seed+progress*progress*.93)*22.,progress);
        p.xy += .085*vec2(sin(time*.63+seed*90.),cos(time*.57+seed*53.));
        float a=progress*(1.9-length(p.xy)*.1);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.y += 2.55;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp((6.+progress*21.)*(.7+seed)/gl_Position.w,1.,17.);
        brightness=mix(step(.864,seed)*.5,1.,progress)*(.67+.33*sin(time*1.5+seed*927.));
        tint=fract(seed*91.);
      }
    `,fragmentShader:`
      varying float brightness,tint;
      uniform float progress;
      void main() {
        float d = length(gl_PointCoord-.5);
        vec3 color = mix(vec3(1.,.76,.41),vec3(.37,.68,1.),progress*tint);
        gl_FragColor=vec4(color, brightness * pow(max(0.,1.-2.*d),2.));
      }
    `}),b=new ht(s,f);return b.frustumCulled=!1,e.add(b),(u,y)=>{a.value=u,n.value=y}}const{clamp:ut,degToRad:Fo,lerp:ee}=je,Ie=new J(0,1.18,2.5),ke=new J(2.3,20,4.7).normalize(),vt=new J().crossVectors(new J(0,1,0),ke).normalize(),To=new J().crossVectors(ke,vt);function Go(e){const o=Math.tan(Fo(21.5));let s=0;for(const r of[-6.13,6.13])for(const a of[-2.39,7.54])for(const n of[-.32,5.9]){const f=new J(r,n,a).sub(Ie),b=Math.abs(f.dot(vt))/(.94*e*o),u=Math.abs(f.dot(To))/(.88*o);s=Math.max(s,f.dot(ke)+Math.max(b,u))}return[...Ie.clone().addScaledVector(ke,s),...Ie,43]}function te(e,t){const o=t<.9,s=ut((1.72-t)*8,0,8);switch(e){case"room":return[-.05,3.77,7.12,.03,2.03,-.81,o?73:59+s];case"plan":return Go(t);case"desk":return o?[-.61,3.55,3.3,-.61,2.18,-.58,64]:[-.31,3.55,3.58,-.38,2.1,-.58,42+s];case"cat":return[1.5,2.62,2.63,1.29,2.06,-.3,o?49:41+s];case"window":return[3.79,3.68,2.32,2.1,3.2,-1.82,o?62:43+s];case"reading":return[-.88,2.64,5,-4.13,1.46,2.61,o?65:48+s];case"lounge":return[.87,2.62,2.76,4.66,1.56,3.51,o?65:48+s];case"entry":return[-.73,2.86,2.36,-1.5,1.77,7.21,o?66:49+s];case"keys":return[-.765,3.142,1.747,-1.05,2.06,-.56,o?62:49];case"shelf":return[-3.34,2.77,1.67,-3.96,2.37,-1.28,o?54:42];case"screen":return[-.61,2.59,o?2.94:1.21,-.61,2.51,-1.078,o?69:42+s];case"notes":return[-1.937,2.686,.582,-2.054,1.56,.064,o?60:35];case"photo":return[-2.397,1.936,1.141,-2.82,1.668,.12,o?61:41];case"scope":return[2.031,2.89,1.094,3.13,2.71,-1.36,o?54:37];case"record":return[2.855,2.94,1.85,3.139,1.502,.092,o?60:41];case"lamp":return[-1.78,2.74,2.316,-2.42,2.14,-.19,o?51:37]}}function Ne(e){const[t,o,s,r,a,n]=e,f=r-t,b=a-o,u=n-s;return{yaw:Math.atan2(f,-u),pitch:Math.atan2(b,Math.hypot(f,u)),distance:Math.hypot(f,b,u)}}function Lo(e,t,o){const{yaw:s,pitch:r,distance:a}=Ne(e),n=s+t,f=ut(r+o,-1.52,1.44),b=a*Math.cos(f);return[e[0]+Math.sin(n)*b,e[1]+Math.sin(f)*a,e[2]-Math.cos(n)*b]}function Oo(e,t,o){const s=Ne(e),r=Ne(t),a=r.yaw-s.yaw,n=s.yaw+Math.atan2(Math.sin(a),Math.cos(a))*o,f=ee(s.pitch,r.pitch,o),b=ee(s.distance,r.distance,o),u=ee(e[0],t[0],o),y=ee(e[1],t[1],o),p=ee(e[2],t[2],o),d=b*Math.cos(f);return[u,y,p,u+Math.sin(n)*d,y+Math.sin(f)*b,p-Math.cos(n)*d,ee(e[6],t[6],o)]}const{clamp:he,lerp:Se,smoothstep:H}=je,_e=Bt.parseEase("power2.inOut"),dt=(...e)=>new J(...e),oe=(e,t,o)=>e.map((s,r)=>Se(s,t[r],he(o,0,1))),Wo={shelf:[-3.95,2.21,-1.24],lamp:[-2.43,2.58,-.26],screen:[-.61,2.96,-1.07],photo:[-2.81,1.668,.281],notes:[-2.054,1.56,.064],keys:[-.65,1.55,-.07],cat:[1.29,2.83,-.13],scope:[3.108,2.676,-1.304],record:[3.071,1.51,.065]},Ee={Shelf:"shelf",Lamp:"lamp",Screen:"screen",Photo:"photo",Notes:"notes",Keyboard:"keys",Hoodie:"cat",Head:"cat",Terminal:"screen",Scope:"scope",Record:"record",Cabinet:"record"};function Bo(e){const t=new Set;e.traverse(o=>{o.geometry&&t.add(o.geometry),o.material&&(t.add(o.material),o.material.map&&t.add(o.material.map))});for(const o of t)o.dispose()}function Do(){const e=document.createElement("canvas");e.width=384,e.height=384;const t=e.getContext("2d"),o=t.createRadialGradient(192,174,0,192,174,245);o.addColorStop(0,"#2a3858"),o.addColorStop(.53,"#1b233b"),o.addColorStop(1,"#0c1224"),t.fillStyle=o,t.fillRect(0,0,384,384);const s=new Ve(e);return s.colorSpace=Ze,s}async function Vo({canvas:e,signal:t,reduced:o,skip:s,onPhase:r,onMarker:a,onLost:n}){const f=await fetch(so,{signal:t});if(!f.ok)throw new Error("工作室模型加载失败");const b=new Ot().setMeshoptDecoder(Wt),{scene:u}=await b.parseAsync(await f.arrayBuffer(),"");t.throwIfAborted();const y=new eo;y.background=Do(),y.add(u);const p=new to(36,1,.026,96),d=matchMedia("(pointer: coarse)").matches||innerWidth<800;let z,g,w,l,k,M=0,x=!1,v=!1,h=0,i=0,S;const T=()=>{x||(x=!0,cancelAnimationFrame(M),k==null||k.disconnect(),e.removeEventListener("webglcontextlost",n),w==null||w.dispose(),g==null||g.dispose(),Bo(y),y.background.dispose(),l==null||l.dispose(),l==null||l.forceContextLoss())};try{let Le=function(){V=ie=1,Q=$=le=ce=0,Z=!0},At=function(c){const m=o?1:1-Math.exp(-c*20),P=(A,R)=>Math.abs(A-R)<6e-4?R:Se(A,R,m);(V!==ie||Q!==le||$!==ce)&&(Z=!0),V=P(V,ie),Q=P(Q,le),$=P($,ce)},Ct=function(c){const m=c[6],P=C==="room"&&ne==="plan"&&!_;let A;if(P){const[N,de,j,L,Me,xe]=c,rt=Math.hypot(N-L,j-xe),it=Math.atan2(N-L,j-xe)+Q;p.position.set(L+Math.sin(it)*rt,de+$*3,xe+Math.cos(it)*rt),A=[L,Me,xe]}else p.position.set(c[0],c[1],c[2]),A=Lo(c,Q,$);p.lookAt(...A);const R=p.position.toArray();ve.visible=R[1]<5.54&&R[2]>-2.13,p.fov=m/V,p.updateProjectionMatrix(),p.updateMatrixWorld(),Re=[...R,...A,p.fov]},Oe=function(){const c=e.clientWidth,m=e.clientHeight;if(!c||!m)return;ot=c,at=m,p.aspect=c/m;const P=Math.min(devicePixelRatio,d?1.5:1.75,Math.sqrt((d?89e4:215e4)/(c*m)));l.setPixelRatio(P*Ge),l.setSize(c,m,!1),C==="room"&&!_&&(q=te(ne,p.aspect)),Z=!0},Rt=function(c,m){C==="room"&&(ne=c,ye=Re||q,Le(),Ae=i,Ce=o?0:c==="room"?1.08:.92,_={id:c,callback:m})},nt=function(){C="room",q=te("room",p.aspect),Le(),r(C)},Ft=function(){if(C==="intro"){const c=[1.56,3.77,-3.5,3.51,3.56,-16,34],m=[1.12,4.08,.72,1.54,3.425,-3.55,43],P=te("cat",p.aspect);i<2.32?q=oe(c,m,H(i,0,2.67)):i<4?q=oe(oe(c,m,H(i,0,2.67)),P,_e((i-2.32)/1.68)):q=oe(P,te("room",p.aspect),_e((i-4)/2.23)),i>=6.23&&nt()}else if(C==="stars"){const c=o?1:he((i-et)/4.8,0,1);U=H(c,.08,.9),q=oe(ye,[2.66,3.53,6.35,.35,2.42,-.61,43],H(c,0,.41)),q=oe(q,[.41,2.8,-3.8,.41,2.8,-8.46,43],H(c,.36,1)),c>=1&&(C="exit",r(C))}else if(_){const c=Ce?Math.min(1,(i-Ae)/Ce):1;if(q=Oo(ye,te(_.id,p.aspect),_e(c)),c>=1){const m=_.callback;_=null,m==null||m()}}(Z||C!=="room"||_)&&Ct(q)},Tt=function(c){const m=i-$e,P=H(m,0,.29)*(1-H(m,1.04,1.75)),A=o?0:P,R=C==="intro"?H(i,2.68,3.92):A,N=Math.sin(c*2.28)*.0039,de=Math.max(0,1-Math.abs(c%4.5-1.7)*8),j=H(m,.33,.61)*(1-H(m,.67,1));ge.rotation.set(Pe.x+.017*Math.sin(c*2.3)-.095*R,Pe.y-.19*R,Pe.z+.104*A),ge.position.y=gt+N+A*.024,Xe.scale.y=yt+N*.51;for(const L of wt)L.scale.y=1-.84*Math.max(de,j);Je.forEach((L,Me)=>{L.rotation.copy(Mt[Me]),L.rotation.x-=.093*A,L.rotation.z+=(Me===0?1:-1)*.108*A});for(let L=0;L<2;L++)bt[L].rotation.x=-.015*Math.max(0,Math.sin(c*9.5+L*Math.PI)),St[L].position.y=o||i-we>1.42?0:-.009*Math.max(0,Math.sin((i-we)*18+L*Math.PI));Ke.rotation.x=Math.sin(c*1.84)*.069,Ke.rotation.z=Math.sin(c*1.63)*.034},We=function(c){if(x||v)return;const m=h?(c-h)/1e3:0;if(M=requestAnimationFrame(We),h&&m<(o?.048:.011))return;h=c,i+=Math.min(.25,m),!o&&i>.6&&m>.026?re++:re=Math.max(0,re-1),re>=20&&Ge>.53&&l.getPixelRatio()>.56&&(re=0,Ge*=.83,Oe()),(C!=="room"||_)&&(Z=!0),At(m),Ft();const P=o?0:i;Fe=o?Number(Te):Se(Fe,Number(Te),Math.min(1,m*5.8)),Tt(P);const A=ne==="shelf"?H(i-Ae,.14,.86):0;if(se.position.z=Se(se.position.z,Qe+A*.448,Math.min(1,m*12)),se.rotation.x=(se.position.z-Qe)*.58,tt&&!o&&(xt.rotation.y-=m*2.77),z.update(i-we,U),w.update(P,Fe,U),g.update(P,U,p.position.z>-1.96),K(P,U),U&&(S||(S=Dt(o),d&&S.setCount(1e4),y.add(S.root)),S.root.position.set(.41,2.8,-3.8-Math.max(9.8,8.8/p.aspect)),S.update({time:P,dpr:l.getPixelRatio(),opacity:H(U,.39,.92),aspect:p.aspect,field:0,x:4,y:4}),zt.forEach(({item:R,origin:N,angle:de},j)=>{R.position.y=N.y+U*(.56+.26*j+.29*Math.sin(j+P*1.4)),R.rotation.z=de.z+U*Math.sin(P+j)*.63})),C==="room"&&Z)for(const[R,N]of kt)fe.fromArray(N).project(p),a(R,(fe.x+1)*.5,(1-fe.y)*.5,fe.z>-1&&fe.z<1,ot,at);Z=!1,l.render(y,p)},Gt=function(c){v===c||x||(v=c,cancelAnimationFrame(M),h=0,v||(M=requestAnimationFrame(We)))};const D=e.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});if(!D)throw new Error("WebGL 2 unavailable");l=new Lt({canvas:e,context:D,alpha:!1}),e.addEventListener("webglcontextlost",n),z=await Co(u,t),t.throwIfAborted(),w=await ko(u),t.throwIfAborted(),g=bo(y,{mobile:d});const K=Ro(y,d),F=c=>u.getObjectByName(c),ve=F("Ceiling"),ge=F("Head"),Pe=ge.rotation.clone(),Xe=F("Hoodie"),gt=ge.position.y,yt=Xe.scale.y,wt=[F("LeftEye"),F("RightEye")],bt=[F("LeftPaw"),F("RightPaw")],Je=[F("LeftEar"),F("RightEar")].filter(Boolean),Mt=Je.map(c=>c.rotation.clone()),Ke=F("Tail"),xt=F("Vinyl"),St=[F("Tap1"),F("Tap2")],se=F("Journal"),Qe=se.position.z,zt=["Notes","Photo","Latte","Keyboard","Terminal"].map(c=>{const m=F(c);return{item:m,origin:m.position.clone(),angle:m.rotation.clone()}});let C=!s&&!o?"intro":"room",ne="room",ye,_,Ae,Ce,q,Re,$e=-10,we=-10,et=0,tt=!1,Fe=1,Te=!0,U=0,V=1,Q=0,$=0,re=0,ie=1,le=0,ce=0,Ge=1,ot=0,at=0,Z=!0;const fe=dt(),be=new oo,kt=Object.entries(Wo),st=[];u.updateMatrixWorld(!0);for(const c of Object.keys(Ee)){const m=F(c);m&&st.push(new ao().setFromObject(m))}const Pt=dt();return Oe(),q=te("room",p.aspect),k=new ResizeObserver(Oe),k.observe(e),r(C),We(performance.now()),{dispose:T,setPaused:Gt,flyTo:Rt,skip(){C==="intro"&&nt()},setLamp(c){Te=c},play(c){tt=c},pet(){$e=i},type(){we=i},stars(){C==="room"&&(_=null,ye=Re||q,Le(),et=i,C="stars",r(C))},pan(c,m){if(C!=="room"||_)return;const P=ne==="plan",A=le-c*(P?3.05:3.68)/V;le=P?he(A,-1.02,.98):A,ce=he(ce+m*(P?2.2:2.35)/V,-.89,.89)},magnify(c){C==="room"&&!_&&(ie=he(ie*c,.85,2.32))},hover(c,m){return C!=="room"||_?!1:(be.setFromCamera({x:2*c-1,y:1-2*m},p),st.some(P=>be.ray.intersectBox(P,Pt)))},hit(c,m){if(C!=="room"||_)return null;be.setFromCamera({x:2*c-1,y:1-2*m},p);const P=be.intersectObjects(u.children,!0).find(({object:A})=>{for(let R=A;R;R=R.parent)if(!R.visible)return!1;return A.isMesh});for(let A=P==null?void 0:P.object;A;A=A.parent)if(Ee[A.name])return Ee[A.name];return null}}}catch(D){throw T(),D}}export{Vo as createStudio};
