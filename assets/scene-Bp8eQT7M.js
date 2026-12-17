import{W as Bt}from"./three.module-Cj-HyZwI.js";import{G as Dt,M as It}from"./meshopt_decoder.module-9u27Q8fR.js";import{m as _t}from"./index-A-dtpczj.js";import{b as qt}from"./nebula-BKfU0PwV.js";import{ac as Et,aM as me,bm as ae,aN as Ge,ca as Gt,h as Ut,ck as ue,aI as He,C as Ye,ch as Ve,Y as jt,o as pt,a2 as Nt,bo as ht,c as Ze,cP as Ht,cz as mt,ah as Yt,ag as De,U as ct,M as Vt,c6 as Zt,c9 as Xt,az as Kt,ay as $t,s as Jt,n as Qt,cQ as K,cj as eo,bk as to,c5 as oo,l as ao}from"./three-core-CSKYcjv-.js";import"./http-client-DcNlVx-A.js";import"./liquid-glass-CuDciSUj.js";const no="/huba-blog-static/assets/studio-BSbYhPiY.glb",so=1.45,ro=3.72,L=-3.75,D=10.4,E=-.6,Z=3.14,X=3.74,W={left:-1.87,bottom:1.52,width:6.56,height:3.67},io=e=>(6.2-e)/8.42,pe=e=>Math.max(0,Math.min(e,1)),ut=Math.PI*2;function co(){let e=190125;return()=>(e=Math.imul(e,1664525)+1013904223,(e>>>0)/4294967296)}function Ue(e,t){const o=document.createElement("canvas");return o.width=Math.ceil(e),o.height=Math.ceil(t),o.getContext("2d")}function ze(e,t,o,n){const r=e.createLinearGradient(0,t,0,o);for(const[a,s]of n)r.addColorStop(a,s);return r}function _(e,t,o,n,r,a=1){e.save(),e.translate(t,o),e.scale(1,a);const s=e.createRadialGradient(0,0,0,0,0,n);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),e.fillStyle=s,e.fillRect(-n,-n,2*n,2*n),e.restore()}function je(e,t,o,n,r){e.beginPath(),e.arc(t,o,n,0,ut),e.fillStyle=r,e.fill()}function B(e,t,o,n,r,a,s){e.beginPath(),e.moveTo(t,o),e.lineTo(n,r),e.strokeStyle=a,e.lineWidth=s,e.stroke()}function lo(e,t,o){const n=Float32Array.from({length:65536},t);function r(x,h){const f=Math.floor(x),z=Math.floor(h);let g=x-f,b=h-z;g*=g*(3-2*g),b*=b*(3-2*b);const c=z*256+f&65535;return(n[c]*(1-g)+n[c+1&65535]*g)*(1-b)+(n[c+256&65535]*(1-g)+n[c+257&65535]*g)*b}const a=o?512:880,s=Math.round(a*.44),p=Ue(a,s),w=p.createImageData(a,s),m=new Float32Array(a);for(let x=0;x<s;x++){const h=2.45+x/s*4.55;for(let f=0;f<a;f++){const z=L+D*f/a,g=r(z*.9,h*.7)*.65,b=z*.86,c=(h+g)*3.7,k=.5*r(b,c)+.26*r(b*2.1,c*2.1)+.15*r(b*4.4,c*4.4)+.09*r(b*9,c*9),y=pe(1-((z-Z)**2+(h-X)**2)*.32),M=pe((m[f]-k)*7+.09)*(.55+y),v=pe(4-h);m[f]=k;const d=(x*a+f)*4;w.data[d]=33+66*v+84*M,w.data[d+1]=43+46*v+95*M,w.data[d+2]=93+65*v+102*M,w.data[d+3]=180*pe((k-.48)*5)*(1-y*.64)}}p.putImageData(w,0,0),e.drawImage(p.canvas,L,2.45,D,4.55)}function fo(e,t,o){e.fillStyle=ze(e,6.4,2.48,[[0,"#060e29"],[.34,"#101f51"],[.61,"#264d92"],[.76,"#67689e"],[.89,"#c2829b"],[1,"#e0a58e"]]),e.fillRect(L,E,D,8),_(e,.84,4.8,2.2,"#3482b048"),_(e,Z,X,1.9,"#61d9ff92");for(let n=0;n<1800;n++){const r=L+t()*D,a=n<900?3.12+t()*3.5:4.51+r*.25+(t()+t()-1)*.73,s=.002+t()**8*.008;e.globalAlpha=(.24+t()*.76)*pe(a-3.07),s>.0093&&(_(e,r,a,.06,"#9ae7ff70"),B(e,r-.023,a,r+.023,a,"#c5e8ff99",.004),B(e,r,a-.032,r,a+.032,"#c5e8ff99",.004)),je(e,r,a,s,"#ecfaff")}e.globalAlpha=1,_(e,Z,X,.93,"#adf5ff83"),_(e,Z,X,.52,"#efffffde"),je(e,Z,X,.305,ze(e,4.04,3.45,[[0,"#fffdec"],[1,"#c4e6ff"]])),e.save(),e.clip();for(let n=0;n<50;n++){const r=t()*ut,a=Math.sqrt(t())*.3;_(e,Z+Math.cos(r)*a,X+Math.sin(r)*a,.02+t()*.086,"#6595bd2c")}e.restore(),lo(e,t,o),_(e,Z,X,.64,"#e5ffff54")}const po=[{base:"#465681",side:"#394873",roof:"#7776a5",step:.052},{base:"#233965",side:"#19294e",roof:"#3c5082",step:.075},{base:"#0c192e",side:"#101325",roof:"#29385a",step:.092}],lt=["#ffd496","#ffe1ae","#ffac78","#acdfff","#72bfff","#f1d1ff"];function ft(e,t,o,n,r,a,s,p=0){const{base:w,side:m,roof:x,step:h}=po[n],f=r-s/2,z=s*(.1+.24*t()),g=s-z,b=h*(.77+.4*t()),c=Math.max(2,Math.floor(g/(b*.7))),k=g/c,y=t()<.44,M=t()*.45,v=["#ff8eaf","#76e8ff","#ffcb87","#b7b1ff"][Math.floor(t()*4)],d=(i,S,O,I,$)=>{e.fillStyle=$,e.fillRect(i,S,O,I)};if(d(f,E,s,a-E,m),d(f,E,g,a-E,ze(e,a,E,[[0,w],[1,m]])),d(f-.004,a,s+.008,.011,x),d(f+s*.13,a,s*.51,b*.74,m),d(f+s*.16,a,s*.26,b*.74,w),p){const i=f+g*.46;d(i-.006,a,.012,p,m),d(i+.04,a,.007,p*.7,m),(s>=.3||a>3.1)&&(o.push([i,a+p]),_(e,i,a+p,.067,"#ff324476"),je(e,i,a+p,.009,"#ff8468"))}if(n&&s>.34){for(let i=0;i<8;i++)d(f+i*s/8,a,.006,.038,m);d(f,a+.035,s,.005,x);for(let i=0;i<3;i++)d(f+s*.7,a+.008*i,s*.16,.004,x);y&&(e.save(),e.beginPath(),e.rect(f,E,g,a-E),e.clip(),e.fillStyle="#82e5ff14",e.transform(1,0,-.17,1,f+.15+a*.17,a),e.fillRect(0,-1.3,.042,1.3),e.fillRect(.059,-1.3,.012,1.3),e.restore())}for(let i=0,S=a-b;S>E;i++,S-=b){const O=.12+t()*.56;(y||i%2===0)&&d(f,S-b*.07,g,b*.68,"#07142949"),y||d(f-.005,S-b*.13,g+.01,.009,x);for(let I=0;I<c;I++){if(t()>O)continue;const $=f+k*(I+.14),F=lt[Math.floor(t()*lt.length)],ge=b*(.22+M);e.globalAlpha=(.25+t()*.75)*(n===0?.72:1),d($,S,k*(y?.79:.53),ge,F),t()<.12&&n!==0&&_(e,$+k*.3,S+ge*.5,b*1.4,F+"64")}e.globalAlpha=1,t()<.38&&d(f+g+z*.22,S,z*.24,b*.35,"#a1d7ff6a")}if(s>.29&&y&&(d(f+.01,a-.03,g-.02,.012,v),_(e,f+g*.5,a-.024,g*.7,v+"95",.22)),n&&s>.3&&t()<.54){const i=f+g-.015;d(i-.035,a-.47,.076,.37,"#0b1630"),d(i-.028,a-.46,.062,.35,v+"60");for(let S=0;S<7;S++)d(i-.017,a-.15-S*.046,.038,.021,v);_(e,i,a-.29,.168,v+"74",1.95)}}function ho(e,t){for(let r=0;r<9;r++){const a=.135-.014*r,s=2.79+.08*r;B(e,1.61-a,s,1.61-a+.014,s+.08,"#412a52",.014),B(e,1.61+a,s,1.61+a-.014,s+.08,"#412a52",.014),B(e,1.61-a,s,1.61+a-.014,s+.08,"#ffa27f",.008),B(e,1.61+a,s,1.61-a+.014,s+.08,"#ffad86",.008)}B(e,1.61,3.47,1.61,3.85,"#522246",.018),B(e,1.61,3.51,1.61,3.77,"#ff837b",.009),B(e,1.61-.075,3.44,1.61+.075,3.44,"#452947",.06),B(e,1.61-.075,3.45,1.61+.075,3.45,"#ffb798",.019),_(e,1.61,3.44,.19,"#ff777e8c",.52),_(e,1.61,3.85,.085,"#ff5e7394"),t.push([1.61,3.85])}function mo(e,t,o,n){const r=[[[-.59,3.4,.38,.2],[.16,3.14,.2,.12],[1.52,3.19,.23,.16],[2.77,3.22,.25],[3.61,3.32,.24,.14]],[[-1.82,3.17,.36],[-1.35,3.52,.51,.24],[-.94,3.09,.25],[-.62,2.88,.46],[-.23,3.05,.31,.18],[.17,2.72,.39],[.56,3.07,.37],[.97,3.37,.45,.32],[1.32,3.02,.24],[1.67,2.81,.37],[2.31,2.95,.36,.17],[2.73,2.78,.41],[3.03,3,.29],[3.45,3.14,.43],[3.84,3.28,.29],[4.23,3.55,.49,.27],[4.62,3.08,.28]],[[-1.64,2.51,.61],[-1.05,2.15,.6],[-.46,2.37,.55,.13],[.05,2.6,.44],[.57,2.13,.59],[1.24,2.31,.67,.15],[1.83,1.94,.48],[2.42,2.17,.68],[2.93,1.92,.37],[3.46,2.2,.7],[4.02,2.53,.44,.19],[4.56,2.29,.63]]];for(let s=L;s<L+D;){const p=(.105+t()*.19)*(1+n*.73),w=[2.84,2.44,1.48][n]+t()*.38;ft(e,t,o,n,s+p/2,w,p,t()<.23?t()*.22:0),s+=p}n===1&&ho(e,o);for(const s of r[n])ft(e,t,o,n,...s);const a=[2.83,2.46,1.78][n];e.globalCompositeOperation="source-atop",e.fillStyle=ze(e,a+.85,a-.45,[[0,"#6274bf00"],[.72,"#6878ba74"],[1,"#8752848c"]]),e.fillRect(L,E,D,5),e.globalCompositeOperation="source-over";for(const[s,p]of[[-.82,"#ff8d6866"],[.55,"#44bcff7a"],[1.78,"#ff8c736f"],[3.07,"#ff719b63"],[4.08,"#41a9ee66"]])_(e,s,a,.84,p,.48)}const Ie=e=>2.54+.052*Math.sin(e*1.62);function uo(e){for(const[t,o,n]of[[-.04,"#0a1731",.16],[.011,"#faa59a96",.023],[-.03,"#86deffad",.016],[-.067,"#6a86ad",.012]]){e.beginPath();for(let r=L;r<=L+D+.01;r+=.01)e.lineTo(r,Ie(r)+t);e.lineWidth=n,e.strokeStyle=o,e.stroke()}for(let t=L;t<L+D;t+=.07){const o=Ie(t);B(e,t,o-.061,t,o-.035,"#9ac8e5a6",.007)}for(let t=L;t<L+D;t+=.56){const o=Ie(t);B(e,t,o+.03,t,o+.15,"#232b48",.01),B(e,t,o+.15,t+.052,o+.15,"#ffcf91",.012),_(e,t+.03,o+.15,.11,"#ffc2769e"),B(e,t,o-.09,t,E,"#0d1931",.052),B(e,t,o-.2,t-.1,o-.09,"#0d1931",.03),B(e,t,o-.2,t+.1,o-.09,"#0d1931",.03)}}const go=`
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
`,vo=`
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
`;function bo(e,{mobile:t=!1}={}){const o=co(),n=t?122:188,r=Ue(W.width*100,W.height*100),a=new Et,s=[],p={value:0},w={value:1},m={value:900},x=new Ht;let h=-30;e.add(a);const f=new me(new ae(W.width,W.height),new Ge({colorWrite:!1,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Ut,stencilZPass:Gt}));f.position.set(W.left+W.width/2,W.bottom+W.height/2,-2.212),f.renderOrder=-100,e.add(f);function z(c,k=!0){const y=new Ye(c);return k&&(y.colorSpace=Ve),s.push(y),y}function g(c,k){const y=io(k);c.position.set(so*(1-y),ro*(1-y),k),c.scale.setScalar(y),c.renderOrder=h++,a.add(c),c.material.stencilFunc=jt,c.material.stencilRef=1,c.material.stencilWriteMask=0}function b(c,k,y){const M=c.flatMap(([i,S])=>[i,S,0]);if(y)for(let i=0;i<86;i++)M.push(L+D*o(),2.54,(i%2?1:-1)*(.84+o()*.28));const v=new pt;v.setAttribute("position",new Nt(M,3));const d=new ht(v,new ue({vertexShader:go,fragmentShader:vo,uniforms:{time:p,height:m,opacity:w},transparent:!0,depthWrite:!1,blending:Ze}));d.frustumCulled=!1,d.onBeforeRender=i=>{m.value=i.getDrawingBufferSize(x).y},g(d,k)}for(const[c,k]of[[-1,-41],[0,-25],[1,-14],[2,-8]]){const y=c===-1?7:4.25,M=y-E,v=Ue(D*n,M*n);v.setTransform(n,0,0,-n,-L*n,y*n);const d=[];c===-1?fo(v,o,t):mo(v,o,d,c),c===1&&uo(v),r.drawImage(v.canvas,(L-W.left)*100,(W.bottom+W.height-y)*100,D*100,M*100);const i=new ae(D,M).translate(L+D/2,E+M/2,0),S=new Ge({map:z(v.canvas),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});g(new me(i,S),k),d.length&&b(d,k,c===1)}for(const c of[!1,!0]){const k=c?new ae(W.width,W.height).translate(W.left+W.width/2,W.bottom+W.height/2,0):new ae(D,7.6).translate(L+D/2,E+3.8,0),y=new ue({vertexShader:yo,fragmentShader:wo,uniforms:c?{time:p,opacity:w,outside:{value:z(r.canvas,!1)}}:{time:p,opacity:w},defines:c?{GLASS:1}:{},transparent:!0,depthWrite:!1});g(new me(k,y),c?-2.245:-6.3)}return{update(c,k=0,y=!1){if(p.value=c,a.visible=k<.97,f.visible=a.visible&&y,!!a.visible){w.value=1-He.smoothstep(k,.02,.97);for(const M of a.children)M.material.stencilWrite=y,M.material.isMeshBasicMaterial&&(M.material.opacity=w.value)}},dispose(){f.removeFromParent(),f.geometry.dispose(),f.material.dispose(),a.removeFromParent();for(const c of a.children)c.geometry.dispose(),c.material.dispose();a.clear();for(const c of s)c.dispose(),c.image.width=c.image.height=1;s.length=0}}}const Mo="/huba-blog-static/assets/irradiance-ClI8bYJj.webp",xo=`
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
`;function zo(){const e=new Uint8Array(131072);for(let o=0;o<512;o++){const n=o/512*Math.PI*2;for(let r=0;r<256;r++){const a=r+1.8*Math.sin(n+r*.05)+.34*Math.sin(5*n+r*.02);e[r*512+o]=130+37*Math.sin(a*.5)+32*Math.sin(a*2.95)+(Math.random()-.5)*70}}const t=new Vt(e,512,256,Zt);return t.wrapS=t.wrapT=Xt,t.generateMipmaps=!0,t.minFilter=Kt,t.magFilter=$t,t.needsUpdate=!0,t}async function ko(e){const t={value:await new mt().loadAsync(Mo)};t.value.flipY=!1;const o={value:zo()},n={value:1},r={value:0},a=new Map;e.traverse(M=>{if(!M.isMesh||!M.material.isMeshStandardMaterial)return;const v=M.material,d=M.parent.parent.name,i=d==="Lamp",S=["Notes","Photo","Latte","Keyboard","Tap1","Tap2","Terminal"].includes(d),O=v.name+(i?"Lamp":S?"Orbit":"");if(!a.has(O)){const I=v.emissive.clone();v.name==="Glow"&&I.multiplyScalar(1.55),a.set(O,new ue({name:O,vertexShader:xo,fragmentShader:So,vertexColors:!0,defines:v.name==="Fur"?{FUR:1}:{},uniforms:{shadows:t,grain:o,lamp:n,cosmos:r,emission:{value:I},bulb:{value:Number(i)},floating:{value:Number(S)},gloss:{value:(1-v.roughness)**2+v.metalness*.5},wood:{value:+(v.name==="Wood")}}})),v.dispose()}M.material=a.get(O)});const s=[],p=[],w=[];function m(M,v,d,i,S,O){const I=s.length/3;return s.push(M,v,d),p.push(...new Jt(S)),w.push(i,i,O),I}const x=m(-2.406,2.452,-.12,1.59,16752438,.95),h=m(-5.15,2.38,2.37,1.6,16759666,.57);m(-2.26,2.14,6.8,1.39,16753242,.52);for(const[M,v,d]of[[-5.25,-1.762,.716],[-1.762,2.535,.757],[2.535,5.62,.636]])for(let i=1;i<12;i++){const S=Math.sin(Math.PI*i/12);m(M+(v-M)*i/12,5.037-S*d,-1.652+.18*S,.55,16757833,.57)}m(1.89,2.57,-.4,1.2,1617663,.25),m(1.89,1.933,-.4,1.1,16737584,.32);const f=Array.from({length:7},()=>m(1.543,1.66,.26,.22,16772301,.05)),z=new Yt,g=new ae(1,1);z.setIndex(g.index);for(const[M,v]of Object.entries(g.attributes))z.setAttribute(M,v);const b=new De(Float32Array.from(s),3).setUsage(ct),c=new De(Float32Array.from(w),3).setUsage(ct);z.setAttribute("center",b),z.setAttribute("shape",c),z.setAttribute("tint",new De(Float32Array.from(p),3)),z.instanceCount=s.length/3;const k=new ue({transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`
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
    `}),y=new me(z,k);return y.raycast=()=>{},y.frustumCulled=!1,y.renderOrder=3,e.add(y),{update(M,v,d){n.value=v,r.value=d,y.visible=d<.08,y.visible&&(c.setZ(x,.98*v),c.setZ(h,.51*(.33+.67*v)),f.forEach((i,S)=>{const O=(S/7+M*.427)%1;b.setXYZ(i,1.543+.035*Math.sin(9*O+M),1.66+O*.325,.26),c.setXYZ(i,.114+O*.14,.24,Math.sin(O*Math.PI)*.084)}),b.needsUpdate=!0,c.needsUpdate=!0)},dispose(){o.value.dispose(),t.value.dispose()}}}const Po="/huba-blog-static/assets/editor-CnGnhDqm.png",Co="/huba-blog-static/assets/dusk-Dkd1SOx7.png";async function Ao(e,t){const o=new mt,[n,r]=await Promise.all([Co,Po].map(f=>o.loadAsync(f)));t.aborted&&(n.dispose(),r.dispose(),t.throwIfAborted());const a=document.createElement("canvas");a.width=576,a.height=1024;const s=a.getContext("2d"),p=new Ye(a);function w(f,z,g,b){b.colorSpace=Ve,b.anisotropy=4;const c=new me(new ae(z,g),new Ge({map:b}));return e.getObjectByName(f).add(c),c}const m=w("Screen",1.835,1.035,n),x=w("Editor",.764,1.326,p);let h=-1;return{update(f,z){m.visible=x.visible=z<.325;const g=f<0||f>5?0:Math.min(25,Math.floor(f*18)+1);g!==h&&(h=g,s.drawImage(r.image,0,0),g&&(s.fillStyle="#0e1128",s.fillRect(20,850,536,150),s.font="bold 27px Consolas,monospace",s.fillStyle="#ffcc80",s.fillText("print('Hello, Huba!')".slice(0,g)+"_",50,905),g>=22&&(s.fillStyle="#74ecd9",s.fillText("> Hello, Huba!",50,951))),x.material.map.needsUpdate=!0)},dispose(){r.dispose()}}}function Fo(e,t){const o=t?2100:4600,n=new pt,r=new Float32Array(o*3);for(let m=0;m<o;m++){const x=Math.random()*Math.PI*2,h=Math.pow(Math.random(),.61)*7;r.set([h*Math.cos(x),h*Math.sin(x),Math.random()],m*3)}n.setAttribute("position",new Qt(r,3));const a={value:0},s={value:0},p=new ue({transparent:!0,blending:Ze,depthWrite:!1,uniforms:{time:a,progress:s},vertexShader:`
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
    `}),w=new ht(n,p);return w.frustumCulled=!1,e.add(w),(m,x)=>{a.value=m,s.value=x}}const{clamp:gt,degToRad:Ro,lerp:ee}=He,_e=new K(0,1.18,2.5),ke=new K(2.3,20,4.7).normalize(),vt=new K().crossVectors(new K(0,1,0),ke).normalize(),To=new K().crossVectors(ke,vt);function Oo(e){const o=Math.tan(Ro(21.5));let n=0;for(const r of[-6.13,6.13])for(const a of[-2.39,7.54])for(const s of[-.32,5.9]){const p=new K(r,s,a).sub(_e),w=Math.abs(p.dot(vt))/(.94*e*o),m=Math.abs(p.dot(To))/(.88*o);n=Math.max(n,p.dot(ke)+Math.max(w,m))}return[..._e.clone().addScaledVector(ke,n),..._e,43]}function te(e,t){const o=t<.9,n=gt((1.72-t)*8,0,8);switch(e){case"room":return[-.05,3.77,7.12,.03,2.03,-.81,o?73:59+n];case"plan":return Oo(t);case"desk":return[-.51,3.55,3.3,-.58,2.18,-.58,o?55:39+n];case"cat":return[1.5,2.62,2.22,1.29,2.22,-.3,o?55:37+n];case"window":return[3.79,3.68,2.32,2.1,3.2,-1.82,o?62:43+n];case"reading":return[-.88,2.64,5,-4.13,1.46,2.61,o?65:48+n];case"lounge":return[.87,2.62,2.76,4.66,1.56,3.51,o?65:48+n];case"entry":return[-.73,2.86,2.36,-1.5,1.77,7.21,o?66:49+n];case"keys":return[-.765,3.142,1.747,-1.05,2.06,-.56,o?62:49];case"shelf":return[-3.34,2.77,1.67,-3.96,2.37,-1.28,o?54:42];case"screen":return[-.557,2.57,.934,-.556,2.472,-1,o?62:36];case"notes":return[-1.937,2.686,.582,-2.054,1.56,.064,o?60:35];case"photo":return[-2.397,1.936,1.141,-2.82,1.668,.12,o?61:41];case"scope":return[2.031,2.89,1.094,3.13,2.71,-1.36,o?54:37];case"record":return[2.855,2.94,1.85,3.139,1.502,.092,o?60:41];case"lamp":return[-1.78,2.74,2.316,-2.42,2.14,-.19,o?51:37]}}function Ne(e){const[t,o,n,r,a,s]=e,p=r-t,w=a-o,m=s-n;return{yaw:Math.atan2(p,-m),pitch:Math.atan2(w,Math.hypot(p,m)),distance:Math.hypot(p,w,m)}}function Lo(e,t,o){const{yaw:n,pitch:r,distance:a}=Ne(e),s=n+t,p=gt(r+o,-1.52,1.44),w=a*Math.cos(p);return[e[0]+Math.sin(s)*w,e[1]+Math.sin(p)*a,e[2]-Math.cos(s)*w]}function Wo(e,t,o){const n=Ne(e),r=Ne(t),a=r.yaw-n.yaw,s=n.yaw+Math.atan2(Math.sin(a),Math.cos(a))*o,p=ee(n.pitch,r.pitch,o),w=ee(n.distance,r.distance,o),m=ee(e[0],t[0],o),x=ee(e[1],t[1],o),h=ee(e[2],t[2],o),f=w*Math.cos(p);return[m,x,h,m+Math.sin(s)*f,x+Math.sin(p)*w,h-Math.cos(s)*f,ee(e[6],t[6],o)]}const{clamp:he,lerp:Se,smoothstep:U}=He,qe=_t.parseEase("power2.inOut"),dt=(...e)=>new K(...e),oe=(e,t,o)=>e.map((n,r)=>Se(n,t[r],he(o,0,1))),Bo={shelf:[-3.95,2.21,-1.24],lamp:[-2.43,2.58,-.26],screen:[-.55,2.48,-1],photo:[-2.81,1.668,.281],notes:[-2.054,1.56,.064],keys:[-.67,1.624,-.07],cat:[1.29,2.83,-.13],scope:[3.108,2.676,-1.304],record:[3.071,1.51,.065]},Ee={Shelf:"shelf",Lamp:"lamp",Screen:"screen",Editor:"screen",Photo:"photo",Notes:"notes",Keyboard:"keys",Hoodie:"cat",Head:"cat",Terminal:"cat",Scope:"scope",Record:"record",Cabinet:"record",Tower:"screen"};function Do(e){const t=new Set;e.traverse(o=>{o.geometry&&t.add(o.geometry),o.material&&(t.add(o.material),o.material.map&&t.add(o.material.map))});for(const o of t)o.dispose()}function Io(){const e=document.createElement("canvas");e.width=384,e.height=384;const t=e.getContext("2d"),o=t.createRadialGradient(192,174,0,192,174,245);o.addColorStop(0,"#2a3858"),o.addColorStop(.53,"#1b233b"),o.addColorStop(1,"#0c1224"),t.fillStyle=o,t.fillRect(0,0,384,384);const n=new Ye(e);return n.colorSpace=Ve,n}async function Yo({canvas:e,signal:t,reduced:o,skip:n,onPhase:r,onMarker:a,onLost:s}){const p=await fetch(no,{signal:t});if(!p.ok)throw new Error("工作室模型加载失败");const w=new Dt().setMeshoptDecoder(It),{scene:m}=await w.parseAsync(await p.arrayBuffer(),"");t.throwIfAborted();const x=new eo;x.background=Io(),x.add(m);const h=new to(36,1,.026,96),f=matchMedia("(pointer: coarse)").matches||innerWidth<800;let z,g,b,c,k,y=0,M=!1,v=!1,d=0,i=0,S;const O=()=>{M||(M=!0,cancelAnimationFrame(y),k==null||k.disconnect(),e.removeEventListener("webglcontextlost",s),b==null||b.dispose(),z==null||z.dispose(),g==null||g.dispose(),Do(x),x.background.dispose(),c==null||c.dispose(),c==null||c.forceContextLoss())};try{let Le=function(){Y=ie=1,J=Q=ce=le=0,V=!0},Ft=function(l){const u=o?1:1-Math.exp(-l*20),P=(C,R)=>Math.abs(C-R)<6e-4?R:Se(C,R,u);(Y!==ie||J!==ce||Q!==le)&&(V=!0),Y=P(Y,ie),J=P(J,ce),Q=P(Q,le)},Rt=function(l){const u=l[6],P=A==="room"&&se==="plan"&&!q;let C;if(P){const[N,de,H,T,Me,xe]=l,rt=Math.hypot(N-T,H-xe),it=Math.atan2(N-T,H-xe)+J;h.position.set(T+Math.sin(it)*rt,de+Q*3,xe+Math.cos(it)*rt),C=[T,Me,xe]}else h.position.set(l[0],l[1],l[2]),C=Lo(l,J,Q);h.lookAt(...C);const R=h.position.toArray();ge.visible=R[1]<5.54&&R[2]>-2.13,h.fov=u/Y,h.updateProjectionMatrix(),h.updateMatrixWorld(),Fe=[...R,...C,h.fov]},We=function(){const l=e.clientWidth,u=e.clientHeight;if(!l||!u)return;ot=l,at=u,h.aspect=l/u;const P=Math.min(devicePixelRatio,f?1.5:1.75,Math.sqrt((f?89e4:215e4)/(l*u)));c.setPixelRatio(P*Oe),c.setSize(l,u,!1),A==="room"&&!q&&(G=te(se,h.aspect)),V=!0},Tt=function(l,u){A==="room"&&(se=l,ye=Fe||G,Le(),Ce=i,Ae=o?0:l==="room"?1.08:.92,q={id:l,callback:u})},st=function(){A="room",G=te("room",h.aspect),Le(),r(A)},Ot=function(){if(A==="intro"){const l=[1.56,3.77,-3.5,3.51,3.56,-16,34],u=[1.12,4.08,.72,1.54,3.425,-3.55,43],P=te("cat",h.aspect);i<2.32?G=oe(l,u,U(i,0,2.67)):i<4?G=oe(oe(l,u,U(i,0,2.67)),P,qe((i-2.32)/1.68)):G=oe(P,te("room",h.aspect),qe((i-4)/2.23)),i>=6.23&&st()}else if(A==="stars"){const l=o?1:he((i-et)/4.8,0,1);j=U(l,.08,.9),G=oe(ye,[2.66,3.53,6.35,.35,2.42,-.61,43],U(l,0,.41)),G=oe(G,[.41,2.8,-3.8,.41,2.8,-8.46,43],U(l,.36,1)),l>=1&&(A="exit",r(A))}else if(q){const l=Ae?Math.min(1,(i-Ce)/Ae):1;if(G=Wo(ye,te(q.id,h.aspect),qe(l)),l>=1){const u=q.callback;q=null,u==null||u()}}(V||A!=="room"||q)&&Rt(G)},Lt=function(l){const u=i-Qe,P=U(u,0,.29)*(1-U(u,1.04,1.75)),C=o?0:P,R=A==="intro"?U(i,2.68,3.92):C,N=Math.sin(l*2.28)*.0039,de=Math.max(0,1-Math.abs(l%4.5-1.7)*8),H=U(u,.33,.61)*(1-U(u,.67,1));ve.rotation.set(Pe.x+.017*Math.sin(l*2.3)-.095*R,Pe.y-.19*R,Pe.z+.104*C),ve.position.y=yt+N+C*.024,Xe.scale.y=wt+N*.51;for(const T of bt)T.scale.y=1-.84*Math.max(de,H);Ke.forEach((T,Me)=>{T.rotation.copy(xt[Me]),T.rotation.x-=.093*C,T.rotation.z+=(Me===0?1:-1)*.108*C});for(let T=0;T<2;T++)Mt[T].rotation.x=-.015*Math.max(0,Math.sin(l*9.5+T*Math.PI)),kt[T].position.y=o||i-we>1.42?0:-.029*Math.max(0,Math.sin((i-we)*18+T*Math.PI)),St[T].rotation.z=l*(T?-2.19:1.87);$e.rotation.x=Math.sin(l*1.84)*.069,$e.rotation.z=Math.sin(l*1.63)*.034},Be=function(l){if(M||v)return;const u=d?(l-d)/1e3:0;if(y=requestAnimationFrame(Be),d&&u<(o?.048:.011))return;d=l,i+=Math.min(.25,u),!o&&i>.6&&u>.026?re++:re=Math.max(0,re-1),re>=20&&Oe>.53&&c.getPixelRatio()>.56&&(re=0,Oe*=.83,We()),(A!=="room"||q)&&(V=!0),Ft(u),Ot();const P=o?0:i;Re=o?Number(Te):Se(Re,Number(Te),Math.min(1,u*5.8)),Lt(P);const C=se==="shelf"?U(i-Ce,.14,.86):0;if(ne.position.z=Se(ne.position.z,Je+C*.448,Math.min(1,u*12)),ne.rotation.x=(ne.position.z-Je)*.58,tt&&!o&&(zt.rotation.y-=u*2.77),z.update(i-we,j),b.update(P,Re,j),g.update(P,j,h.position.z>-1.96),$(P,j),j&&(S||(S=qt(o),f&&S.setCount(1e4),x.add(S.root)),S.root.position.set(.41,2.8,-3.8-Math.max(9.8,8.8/h.aspect)),S.update({time:P,dpr:c.getPixelRatio(),opacity:U(j,.39,.92),aspect:h.aspect,field:0,x:4,y:4}),Pt.forEach(({item:R,origin:N,angle:de},H)=>{R.position.y=N.y+j*(.56+.26*H+.29*Math.sin(H+P*1.4)),R.rotation.z=de.z+j*Math.sin(P+H)*.63})),A==="room"&&V)for(const[R,N]of Ct)fe.fromArray(N).project(h),a(R,(fe.x+1)*.5,(1-fe.y)*.5,fe.z>-1&&fe.z<1,ot,at);V=!1,c.render(x,h)},Wt=function(l){v===l||M||(v=l,cancelAnimationFrame(y),d=0,v||(y=requestAnimationFrame(Be)))};const I=e.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});if(!I)throw new Error("WebGL 2 unavailable");c=new Bt({canvas:e,context:I,alpha:!1}),e.addEventListener("webglcontextlost",s),z=await Ao(m,t),t.throwIfAborted(),b=await ko(m),t.throwIfAborted(),g=bo(x,{mobile:f});const $=Fo(x,f),F=l=>m.getObjectByName(l),ge=F("Ceiling"),ve=F("Head"),Pe=ve.rotation.clone(),Xe=F("Hoodie"),yt=ve.position.y,wt=Xe.scale.y,bt=[F("LeftEye"),F("RightEye")],Mt=[F("LeftPaw"),F("RightPaw")],Ke=[F("LeftEar"),F("RightEar")].filter(Boolean),xt=Ke.map(l=>l.rotation.clone()),$e=F("Tail"),St=[F("Fan0"),F("Fan1")],zt=F("Vinyl"),kt=[F("Tap1"),F("Tap2")],ne=F("Journal"),Je=ne.position.z,Pt=["Notes","Photo","Latte","Keyboard","Terminal"].map(l=>{const u=F(l);return{item:u,origin:u.position.clone(),angle:u.rotation.clone()}});let A=!n&&!o?"intro":"room",se="room",ye,q,Ce,Ae,G,Fe,Qe=-10,we=-10,et=0,tt=!1,Re=1,Te=!0,j=0,Y=1,J=0,Q=0,re=0,ie=1,ce=0,le=0,Oe=1,ot=0,at=0,V=!0;const fe=dt(),be=new oo,Ct=Object.entries(Bo),nt=[];m.updateMatrixWorld(!0);for(const l of Object.keys(Ee)){const u=F(l);u&&nt.push(new ao().setFromObject(u))}const At=dt();return We(),G=te("room",h.aspect),k=new ResizeObserver(We),k.observe(e),r(A),Be(performance.now()),{dispose:O,setPaused:Wt,flyTo:Tt,skip(){A==="intro"&&st()},setLamp(l){Te=l},play(l){tt=l},pet(){Qe=i},type(){we=i},stars(){A==="room"&&(q=null,ye=Fe||G,Le(),et=i,A="stars",r(A))},pan(l,u){if(A!=="room"||q)return;const P=se==="plan",C=ce-l*(P?3.05:3.68)/Y;ce=P?he(C,-1.02,.98):C,le=he(le+u*(P?2.2:2.35)/Y,-.89,.89)},magnify(l){A==="room"&&!q&&(ie=he(ie*l,.85,2.32))},hover(l,u){return A!=="room"||q?!1:(be.setFromCamera({x:2*l-1,y:1-2*u},h),nt.some(P=>be.ray.intersectBox(P,At)))},hit(l,u){if(A!=="room"||q)return null;be.setFromCamera({x:2*l-1,y:1-2*u},h);const P=be.intersectObjects(m.children,!0).find(({object:C})=>{for(let R=C;R;R=R.parent)if(!R.visible)return!1;return C.isMesh});for(let C=P==null?void 0:P.object;C;C=C.parent)if(Ee[C.name])return Ee[C.name];return null}}}catch(I){throw O(),I}}export{Yo as createStudio};
