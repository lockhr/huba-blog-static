import{W as Rt}from"./three.module-Cj-HyZwI.js";import{G as Tt,M as Ot}from"./meshopt_decoder.module-9u27Q8fR.js";import{m as Lt}from"./index-DHf7ydME.js";import{b as Wt}from"./nebula-BKfU0PwV.js";import{ac as It,aM as ge,bm as ie,aN as Ge,ca as Bt,h as Dt,ck as ve,aI as Ue,C as He,ch as Ve,Y as _t,o as lt,a2 as qt,bo as ct,c as Ye,cP as Et,cz as ft,ah as Gt,ag as Be,U as nt,M as jt,c6 as Nt,c9 as Ut,az as Ht,ay as Vt,s as Yt,n as Zt,cj as Xt,bk as Kt,cQ as Jt,c5 as Qt,l as $t}from"./three-core-CSKYcjv-.js";import"./http-client-DcNlVx-A.js";import"./liquid-glass-CuDciSUj.js";const eo="/huba-blog-static/assets/studio-CCY6MSVs.glb",to=1.45,oo=3.72,O=-3.75,D=10.4,E=-.6,$=3.14,ee=3.74,W={left:-1.87,bottom:1.52,width:6.56,height:3.67},ao=e=>(6.2-e)/8.42,ue=e=>Math.max(0,Math.min(e,1)),pt=Math.PI*2;function so(){let e=190125;return()=>(e=Math.imul(e,1664525)+1013904223,(e>>>0)/4294967296)}function je(e,t){const o=document.createElement("canvas");return o.width=Math.ceil(e),o.height=Math.ceil(t),o.getContext("2d")}function ze(e,t,o,n){const i=e.createLinearGradient(0,t,0,o);for(const[a,s]of n)i.addColorStop(a,s);return i}function q(e,t,o,n,i,a=1){e.save(),e.translate(t,o),e.scale(1,a);const s=e.createRadialGradient(0,0,0,0,0,n);s.addColorStop(0,i),s.addColorStop(1,i.slice(0,7)+"00"),e.fillStyle=s,e.fillRect(-n,-n,2*n,2*n),e.restore()}function Ne(e,t,o,n,i){e.beginPath(),e.arc(t,o,n,0,pt),e.fillStyle=i,e.fill()}function B(e,t,o,n,i,a,s){e.beginPath(),e.moveTo(t,o),e.lineTo(n,i),e.strokeStyle=a,e.lineWidth=s,e.stroke()}function no(e,t,o){const n=Float32Array.from({length:65536},t);function i(b,h){const f=Math.floor(b),z=Math.floor(h);let m=b-f,v=h-z;m*=m*(3-2*m),v*=v*(3-2*v);const l=z*256+f&65535;return(n[l]*(1-m)+n[l+1&65535]*m)*(1-v)+(n[l+256&65535]*(1-m)+n[l+257&65535]*m)*v}const a=o?512:880,s=Math.round(a*.44),x=je(a,s),S=x.createImageData(a,s),w=new Float32Array(a);for(let b=0;b<s;b++){const h=2.45+b/s*4.55;for(let f=0;f<a;f++){const z=O+D*f/a,m=i(z*.9,h*.7)*.65,v=z*.86,l=(h+m)*3.7,k=.5*i(v,l)+.26*i(v*2.1,l*2.1)+.15*i(v*4.4,l*4.4)+.09*i(v*9,l*9),g=ue(1-((z-$)**2+(h-ee)**2)*.32),y=ue((w[f]-k)*7+.09)*(.55+g),u=ue(4-h);w[f]=k;const p=(b*a+f)*4;S.data[p]=33+66*u+84*y,S.data[p+1]=43+46*u+95*y,S.data[p+2]=93+65*u+102*y,S.data[p+3]=180*ue((k-.48)*5)*(1-g*.64)}}x.putImageData(S,0,0),e.drawImage(x.canvas,O,2.45,D,4.55)}function ro(e,t,o){e.fillStyle=ze(e,6.4,2.48,[[0,"#060e29"],[.34,"#101f51"],[.61,"#264d92"],[.76,"#67689e"],[.89,"#c2829b"],[1,"#e0a58e"]]),e.fillRect(O,E,D,8),q(e,.84,4.8,2.2,"#3482b048"),q(e,$,ee,1.9,"#61d9ff92");for(let n=0;n<1800;n++){const i=O+t()*D,a=n<900?3.12+t()*3.5:4.51+i*.25+(t()+t()-1)*.73,s=.002+t()**8*.008;e.globalAlpha=(.24+t()*.76)*ue(a-3.07),s>.0093&&(q(e,i,a,.06,"#9ae7ff70"),B(e,i-.023,a,i+.023,a,"#c5e8ff99",.004),B(e,i,a-.032,i,a+.032,"#c5e8ff99",.004)),Ne(e,i,a,s,"#ecfaff")}e.globalAlpha=1,q(e,$,ee,.93,"#adf5ff83"),q(e,$,ee,.52,"#efffffde"),Ne(e,$,ee,.305,ze(e,4.04,3.45,[[0,"#fffdec"],[1,"#c4e6ff"]])),e.save(),e.clip();for(let n=0;n<50;n++){const i=t()*pt,a=Math.sqrt(t())*.3;q(e,$+Math.cos(i)*a,ee+Math.sin(i)*a,.02+t()*.086,"#6595bd2c")}e.restore(),no(e,t,o),q(e,$,ee,.64,"#e5ffff54")}const io=[{base:"#465681",side:"#394873",roof:"#7776a5",step:.052},{base:"#233965",side:"#19294e",roof:"#3c5082",step:.075},{base:"#0c192e",side:"#101325",roof:"#29385a",step:.092}],rt=["#ffd496","#ffe1ae","#ffac78","#acdfff","#72bfff","#f1d1ff"];function it(e,t,o,n,i,a,s,x=0){const{base:S,side:w,roof:b,step:h}=io[n],f=i-s/2,z=s*(.1+.24*t()),m=s-z,v=h*(.77+.4*t()),l=Math.max(2,Math.floor(m/(v*.7))),k=m/l,g=t()<.44,y=t()*.45,u=["#ff8eaf","#76e8ff","#ffcb87","#b7b1ff"][Math.floor(t()*4)],p=(r,M,R,_,oe)=>{e.fillStyle=oe,e.fillRect(r,M,R,_)};if(p(f,E,s,a-E,w),p(f,E,m,a-E,ze(e,a,E,[[0,S],[1,w]])),p(f-.004,a,s+.008,.011,b),p(f+s*.13,a,s*.51,v*.74,w),p(f+s*.16,a,s*.26,v*.74,S),x){const r=f+m*.46;p(r-.006,a,.012,x,w),p(r+.04,a,.007,x*.7,w),(s>=.3||a>3.1)&&(o.push([r,a+x]),q(e,r,a+x,.067,"#ff324476"),Ne(e,r,a+x,.009,"#ff8468"))}if(n&&s>.34){for(let r=0;r<8;r++)p(f+r*s/8,a,.006,.038,w);p(f,a+.035,s,.005,b);for(let r=0;r<3;r++)p(f+s*.7,a+.008*r,s*.16,.004,b);g&&(e.save(),e.beginPath(),e.rect(f,E,m,a-E),e.clip(),e.fillStyle="#82e5ff14",e.transform(1,0,-.17,1,f+.15+a*.17,a),e.fillRect(0,-1.3,.042,1.3),e.fillRect(.059,-1.3,.012,1.3),e.restore())}for(let r=0,M=a-v;M>E;r++,M-=v){const R=.12+t()*.56;(g||r%2===0)&&p(f,M-v*.07,m,v*.68,"#07142949"),g||p(f-.005,M-v*.13,m+.01,.009,b);for(let _=0;_<l;_++){if(t()>R)continue;const oe=f+k*(_+.14),C=rt[Math.floor(t()*rt.length)],ae=v*(.22+y);e.globalAlpha=(.25+t()*.75)*(n===0?.72:1),p(oe,M,k*(g?.79:.53),ae,C),t()<.12&&n!==0&&q(e,oe+k*.3,M+ae*.5,v*1.4,C+"64")}e.globalAlpha=1,t()<.38&&p(f+m+z*.22,M,z*.24,v*.35,"#a1d7ff6a")}if(s>.29&&g&&(p(f+.01,a-.03,m-.02,.012,u),q(e,f+m*.5,a-.024,m*.7,u+"95",.22)),n&&s>.3&&t()<.54){const r=f+m-.015;p(r-.035,a-.47,.076,.37,"#0b1630"),p(r-.028,a-.46,.062,.35,u+"60");for(let M=0;M<7;M++)p(r-.017,a-.15-M*.046,.038,.021,u);q(e,r,a-.29,.168,u+"74",1.95)}}function lo(e,t){for(let i=0;i<9;i++){const a=.135-.014*i,s=2.79+.08*i;B(e,1.61-a,s,1.61-a+.014,s+.08,"#412a52",.014),B(e,1.61+a,s,1.61+a-.014,s+.08,"#412a52",.014),B(e,1.61-a,s,1.61+a-.014,s+.08,"#ffa27f",.008),B(e,1.61+a,s,1.61-a+.014,s+.08,"#ffad86",.008)}B(e,1.61,3.47,1.61,3.85,"#522246",.018),B(e,1.61,3.51,1.61,3.77,"#ff837b",.009),B(e,1.61-.075,3.44,1.61+.075,3.44,"#452947",.06),B(e,1.61-.075,3.45,1.61+.075,3.45,"#ffb798",.019),q(e,1.61,3.44,.19,"#ff777e8c",.52),q(e,1.61,3.85,.085,"#ff5e7394"),t.push([1.61,3.85])}function co(e,t,o,n){const i=[[[-.59,3.4,.38,.2],[.16,3.14,.2,.12],[1.52,3.19,.23,.16],[2.77,3.22,.25],[3.61,3.32,.24,.14]],[[-1.82,3.17,.36],[-1.35,3.52,.51,.24],[-.94,3.09,.25],[-.62,2.88,.46],[-.23,3.05,.31,.18],[.17,2.72,.39],[.56,3.07,.37],[.97,3.37,.45,.32],[1.32,3.02,.24],[1.67,2.81,.37],[2.31,2.95,.36,.17],[2.73,2.78,.41],[3.03,3,.29],[3.45,3.14,.43],[3.84,3.28,.29],[4.23,3.55,.49,.27],[4.62,3.08,.28]],[[-1.64,2.51,.61],[-1.05,2.15,.6],[-.46,2.37,.55,.13],[.05,2.6,.44],[.57,2.13,.59],[1.24,2.31,.67,.15],[1.83,1.94,.48],[2.42,2.17,.68],[2.93,1.92,.37],[3.46,2.2,.7],[4.02,2.53,.44,.19],[4.56,2.29,.63]]];for(let s=O;s<O+D;){const x=(.105+t()*.19)*(1+n*.73),S=[2.84,2.44,1.48][n]+t()*.38;it(e,t,o,n,s+x/2,S,x,t()<.23?t()*.22:0),s+=x}n===1&&lo(e,o);for(const s of i[n])it(e,t,o,n,...s);const a=[2.83,2.46,1.78][n];e.globalCompositeOperation="source-atop",e.fillStyle=ze(e,a+.85,a-.45,[[0,"#6274bf00"],[.72,"#6878ba74"],[1,"#8752848c"]]),e.fillRect(O,E,D,5),e.globalCompositeOperation="source-over";for(const[s,x]of[[-.82,"#ff8d6866"],[.55,"#44bcff7a"],[1.78,"#ff8c736f"],[3.07,"#ff719b63"],[4.08,"#41a9ee66"]])q(e,s,a,.84,x,.48)}const De=e=>2.54+.052*Math.sin(e*1.62);function fo(e){for(const[t,o,n]of[[-.04,"#0a1731",.16],[.011,"#faa59a96",.023],[-.03,"#86deffad",.016],[-.067,"#6a86ad",.012]]){e.beginPath();for(let i=O;i<=O+D+.01;i+=.01)e.lineTo(i,De(i)+t);e.lineWidth=n,e.strokeStyle=o,e.stroke()}for(let t=O;t<O+D;t+=.07){const o=De(t);B(e,t,o-.061,t,o-.035,"#9ac8e5a6",.007)}for(let t=O;t<O+D;t+=.56){const o=De(t);B(e,t,o+.03,t,o+.15,"#232b48",.01),B(e,t,o+.15,t+.052,o+.15,"#ffcf91",.012),q(e,t+.03,o+.15,.11,"#ffc2769e"),B(e,t,o-.09,t,E,"#0d1931",.052),B(e,t,o-.2,t-.1,o-.09,"#0d1931",.03),B(e,t,o-.2,t+.1,o-.09,"#0d1931",.03)}}const po=`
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
`,mo=`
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
`,ho=`
  varying vec2 coords;
  void main() {
    coords = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,uo=`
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
`;function go(e,{mobile:t=!1}={}){const o=so(),n=t?122:188,i=je(W.width*100,W.height*100),a=new It,s=[],x={value:0},S={value:1},w={value:900},b=new Et;let h=-30;e.add(a);const f=new ge(new ie(W.width,W.height),new Ge({colorWrite:!1,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Dt,stencilZPass:Bt}));f.position.set(W.left+W.width/2,W.bottom+W.height/2,-2.212),f.renderOrder=-100,e.add(f);function z(l,k=!0){const g=new He(l);return k&&(g.colorSpace=Ve),s.push(g),g}function m(l,k){const g=ao(k);l.position.set(to*(1-g),oo*(1-g),k),l.scale.setScalar(g),l.renderOrder=h++,a.add(l),l.material.stencilFunc=_t,l.material.stencilRef=1,l.material.stencilWriteMask=0}function v(l,k,g){const y=l.flatMap(([r,M])=>[r,M,0]);if(g)for(let r=0;r<86;r++)y.push(O+D*o(),2.54,(r%2?1:-1)*(.84+o()*.28));const u=new lt;u.setAttribute("position",new qt(y,3));const p=new ct(u,new ve({vertexShader:po,fragmentShader:mo,uniforms:{time:x,height:w,opacity:S},transparent:!0,depthWrite:!1,blending:Ye}));p.frustumCulled=!1,p.onBeforeRender=r=>{w.value=r.getDrawingBufferSize(b).y},m(p,k)}for(const[l,k]of[[-1,-41],[0,-25],[1,-14],[2,-8]]){const g=l===-1?7:4.25,y=g-E,u=je(D*n,y*n);u.setTransform(n,0,0,-n,-O*n,g*n);const p=[];l===-1?ro(u,o,t):co(u,o,p,l),l===1&&fo(u),i.drawImage(u.canvas,(O-W.left)*100,(W.bottom+W.height-g)*100,D*100,y*100);const r=new ie(D,y).translate(O+D/2,E+y/2,0),M=new Ge({map:z(u.canvas),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});m(new ge(r,M),k),p.length&&v(p,k,l===1)}for(const l of[!1,!0]){const k=l?new ie(W.width,W.height).translate(W.left+W.width/2,W.bottom+W.height/2,0):new ie(D,7.6).translate(O+D/2,E+3.8,0),g=new ve({vertexShader:ho,fragmentShader:uo,uniforms:l?{time:x,opacity:S,outside:{value:z(i.canvas,!1)}}:{time:x,opacity:S},defines:l?{GLASS:1}:{},transparent:!0,depthWrite:!1});m(new ge(k,g),l?-2.245:-6.3)}return{update(l,k=0,g=!1){if(x.value=l,a.visible=k<.97,f.visible=a.visible&&g,!!a.visible){S.value=1-Ue.smoothstep(k,.02,.97);for(const y of a.children)y.material.stencilWrite=g,y.material.isMeshBasicMaterial&&(y.material.opacity=S.value)}},dispose(){f.removeFromParent(),f.geometry.dispose(),f.material.dispose(),a.removeFromParent();for(const l of a.children)l.geometry.dispose(),l.material.dispose();a.clear();for(const l of s)l.dispose(),l.image.width=l.image.height=1;s.length=0}}}const vo="/huba-blog-static/assets/irradiance-ClI8bYJj.webp",yo=`
  varying vec3 surface, world, n;
  void main() {
    surface = color.rgb;
    world = (modelMatrix * vec4(position, 1.)).xyz;
    n = normalize((vec4(normalMatrix * normal, 0.) * viewMatrix).xyz);
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`,wo=`
  varying vec3 surface, world, n;
  uniform float lamp, gloss, cosmos, bulb, wood, floating;
  uniform vec3 emission;
  uniform sampler2D grain, shadows;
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
    vec3 light = surface * (vec3(.115,.121,.204) + vec3(.092,.103,.19)*top);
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
    float shelf = smoothstep(3.01,3.35,-world.x) * smoothstep(.11,1.,-world.z);
    light += surface * shelf * vec3(1.94,.798,.29) * (.15 + pow(fract((world.y-.2)/.842),2.4));
    light *= .35 + .65*shade.r;
    light *= .52 + .48*smoothstep(.7,1.4,world.y);
    light *= mix(vec3(.49,.64,.96),vec3(1.),lamp);
    vec3 readingOffset = vec3(-5.14,2.43,1.04) - world;
    float reading = 1. / (.51 + dot(readingOffset,readingOffset));
    light += surface * vec3(1.63,.82,.34) * reading
      * (.16+.84*max(0.,dot(normal,normalize(readingOffset)))) * (.3+.7*lamp);
    light += rim * (vec3(.05,.104,.20) + surface*.19) * max(.0,.26+normal.y*.45-normal.z*.42);
    if(wood > .5) {
      vec2 plane = abs(normal.x) > .5 ? world.zy : world.xy;
      if(abs(normal.y) > .5) plane = world.xz;
      light *= .82 + .32*texture2D(grain,plane * vec2(.59,1.86)).r;
    }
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
`;function bo(){const e=new Uint8Array(131072);for(let o=0;o<512;o++){const n=o/512*Math.PI*2;for(let i=0;i<256;i++){const a=i+1.8*Math.sin(n+i*.05)+.34*Math.sin(5*n+i*.02);e[i*512+o]=130+37*Math.sin(a*.5)+32*Math.sin(a*2.95)+(Math.random()-.5)*70}}const t=new jt(e,512,256,Nt);return t.wrapS=t.wrapT=Ut,t.generateMipmaps=!0,t.minFilter=Ht,t.magFilter=Vt,t.needsUpdate=!0,t}async function Mo(e){const t={value:await new ft().loadAsync(vo)};t.value.flipY=!1;const o={value:bo()},n={value:1},i={value:0},a=new Map;e.traverse(y=>{if(!y.isMesh||!y.material.isMeshStandardMaterial)return;const u=y.material,p=y.parent.parent.name,r=p==="Lamp",M=["Notes","Photo","Latte","Keyboard","Tap1","Tap2","Terminal"].includes(p),R=u.name+(r?"Lamp":M?"Orbit":"");if(!a.has(R)){const _=u.emissive.clone();u.name==="Glow"&&_.multiplyScalar(1.55),a.set(R,new ve({name:R,vertexShader:yo,fragmentShader:wo,vertexColors:!0,uniforms:{shadows:t,grain:o,lamp:n,cosmos:i,emission:{value:_},bulb:{value:Number(r)},floating:{value:Number(M)},gloss:{value:(1-u.roughness)**2+u.metalness*.5},wood:{value:+(u.name==="Wood")}}})),u.dispose()}y.material=a.get(R)});const s=[],x=[],S=[];function w(y,u,p,r,M,R){const _=s.length/3;return s.push(y,u,p),x.push(...new Yt(M)),S.push(r,r,R),_}const b=w(-2.406,2.452,-.12,1.59,16752438,.95),h=w(-5.15,2.41,1.16,1.45,16759666,.49);for(const[y,u,p]of[[-5.25,-1.762,.716],[-1.762,2.535,.757],[2.535,5.62,.636]])for(let r=1;r<12;r++){const M=Math.sin(Math.PI*r/12);w(y+(u-y)*r/12,5.037-M*p,-1.652+.18*M,.55,16757833,.57)}w(1.89,2.57,-.4,1.2,1617663,.25),w(1.89,1.933,-.4,1.1,16737584,.32);const f=Array.from({length:7},()=>w(1.543,1.66,.26,.22,16772301,.05)),z=new Gt,m=new ie(1,1);z.setIndex(m.index);for(const[y,u]of Object.entries(m.attributes))z.setAttribute(y,u);const v=new Be(Float32Array.from(s),3).setUsage(nt),l=new Be(Float32Array.from(S),3).setUsage(nt);z.setAttribute("center",v),z.setAttribute("shape",l),z.setAttribute("tint",new Be(Float32Array.from(x),3)),z.instanceCount=s.length/3;const k=new ve({transparent:!0,depthWrite:!1,blending:Ye,vertexShader:`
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
    `}),g=new ge(z,k);return g.raycast=()=>{},g.frustumCulled=!1,g.renderOrder=3,e.add(g),{update(y,u,p){n.value=u,i.value=p,g.visible=p<.08,g.visible&&(l.setZ(b,.98*u),l.setZ(h,.51*(.33+.67*u)),f.forEach((r,M)=>{const R=(M/7+y*.427)%1;v.setXYZ(r,1.543+.035*Math.sin(9*R+y),1.66+R*.325,.26),l.setXYZ(r,.114+R*.14,.24,Math.sin(R*Math.PI)*.084)}),v.needsUpdate=!0,l.needsUpdate=!0)},dispose(){o.value.dispose(),t.value.dispose()}}}const xo="/huba-blog-static/assets/editor-CnGnhDqm.png",So="/huba-blog-static/assets/dusk-Dkd1SOx7.png";async function zo(e,t){const o=new ft,[n,i]=await Promise.all([So,xo].map(f=>o.loadAsync(f)));t.aborted&&(n.dispose(),i.dispose(),t.throwIfAborted());const a=document.createElement("canvas");a.width=576,a.height=1024;const s=a.getContext("2d"),x=new He(a);function S(f,z,m,v){v.colorSpace=Ve,v.anisotropy=4;const l=new ge(new ie(z,m),new Ge({map:v}));return e.getObjectByName(f).add(l),l}const w=S("Screen",1.835,1.035,n),b=S("Editor",.764,1.326,x);let h=-1;return{update(f,z){w.visible=b.visible=z<.325;const m=f<0||f>5?0:Math.min(25,Math.floor(f*18)+1);m!==h&&(h=m,s.drawImage(i.image,0,0),m&&(s.fillStyle="#0e1128",s.fillRect(20,850,536,150),s.font="bold 27px Consolas,monospace",s.fillStyle="#ffcc80",s.fillText("print('Hello, Huba!')".slice(0,m)+"_",50,905),m>=22&&(s.fillStyle="#74ecd9",s.fillText("> Hello, Huba!",50,951))),b.material.map.needsUpdate=!0)},dispose(){i.dispose()}}}function ko(e,t){const o=t?2100:4600,n=new lt,i=new Float32Array(o*3);for(let w=0;w<o;w++){const b=Math.random()*Math.PI*2,h=Math.pow(Math.random(),.61)*7;i.set([h*Math.cos(b),h*Math.sin(b),Math.random()],w*3)}n.setAttribute("position",new Zt(i,3));const a={value:0},s={value:0},x=new ve({transparent:!0,blending:Ye,depthWrite:!1,uniforms:{time:a,progress:s},vertexShader:`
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
    `}),S=new ct(n,x);return S.frustumCulled=!1,e.add(S),(w,b)=>{a.value=w,s.value=b}}const{clamp:te,lerp:Se,smoothstep:N}=Ue,_e=Lt.parseEase("power2.inOut"),Z=(...e)=>new Jt(...e),Q=(e,t,o)=>e.map((n,i)=>Se(n,t[i],te(o,0,1))),qe=Z(-.12,2.12,.6),ke=Z(3.7,5.6,12.2).normalize(),dt=Z().crossVectors(Z(0,1,0),ke).normalize(),Ao=Z().crossVectors(ke,dt);function Po(e){const t=e<.9?44:39,o=Math.tan(Ue.degToRad(t/2));let n=0;for(const a of[-6.15,6.15])for(const[s,x]of[[-.32,4.01],[-.32,-2.4],[5.97,-2.4]]){const S=Z(a,s,x).sub(qe),w=Math.abs(S.dot(dt))/(.91*e*o),b=Math.abs(S.dot(Ao))/(.82*o);n=Math.max(n,S.dot(ke)+Math.max(w,b))}return[...qe.clone().addScaledVector(ke,n).toArray(),...qe.toArray(),t]}const Co={shelf:[-3.95,2.21,-1.24],lamp:[-2.43,2.58,-.26],screen:[-.55,2.48,-1],photo:[-2.81,1.668,.281],notes:[-2.054,1.56,.064],keys:[-.67,1.624,-.07],cat:[1.16,2.77,-.026],scope:[3.108,2.676,-1.304],record:[3.071,1.51,.065]},Ee={Shelf:"shelf",Lamp:"lamp",Screen:"screen",Editor:"screen",Photo:"photo",Notes:"notes",Keyboard:"keys",Hoodie:"cat",Head:"cat",Terminal:"cat",Scope:"scope",Record:"record",Cabinet:"record",Tower:"screen"};function re(e,t){const o=t<.88,n=te((1.76-t)*6,0,6);switch(e){case"room":return Po(t);case"desk":return[-.53,3.74,3.24,-.61,2.12,-.578,o?52:38+n];case"window":return[1.78,3.98,2.72,2.218,3.05,-1.81,o?56:39+n];case"cat":return[1.52,2.98,2.46,1.03,2.315,-.28,o?53:36+n];case"keys":return[-.765,3.142,1.747,-1.05,2.06,-.56,o?62:49];case"shelf":return[-3.34,2.77,1.67,-3.96,2.37,-1.28,o?54:42];case"screen":return[-.557,2.57,.934,-.556,2.472,-1,o?62:36];case"notes":return[-1.937,2.686,.582,-2.054,1.56,.064,o?60:35];case"photo":return[-2.397,1.936,1.141,-2.82,1.668,.12,o?61:41];case"scope":return[2.031,2.89,1.094,3.13,2.71,-1.36,o?54:37];case"record":return[2.855,2.94,1.85,3.139,1.502,.092,o?60:41];case"lamp":return[-1.78,2.74,2.316,-2.42,2.14,-.19,o?51:37]}}function Fo(e){const t=new Set;e.traverse(o=>{o.geometry&&t.add(o.geometry),o.material&&(t.add(o.material),o.material.map&&t.add(o.material.map))});for(const o of t)o.dispose()}function Ro(){const e=document.createElement("canvas");e.width=384,e.height=384;const t=e.getContext("2d"),o=t.createRadialGradient(192,174,0,192,174,245);o.addColorStop(0,"#2a3858"),o.addColorStop(.53,"#1b233b"),o.addColorStop(1,"#0c1224"),t.fillStyle=o,t.fillRect(0,0,384,384);const n=new He(e);return n.colorSpace=Ve,n}async function qo({canvas:e,signal:t,reduced:o,skip:n,onPhase:i,onMarker:a,onLost:s}){const x=await fetch(eo,{signal:t});if(!x.ok)throw new Error("工作室模型加载失败");const S=new Tt().setMeshoptDecoder(Ot),{scene:w}=await S.parseAsync(await x.arrayBuffer(),"");t.throwIfAborted();const b=new Xt;b.background=Ro(),b.add(w);const h=new Kt(36,1,.026,96),f=matchMedia("(pointer: coarse)").matches||innerWidth<800;let z,m,v,l,k,g=0,y=!1,u=!1,p=0,r=0,M;const R=()=>{y||(y=!0,cancelAnimationFrame(g),k==null||k.disconnect(),e.removeEventListener("webglcontextlost",s),v==null||v.dispose(),z==null||z.dispose(),m==null||m.dispose(),Fo(b),b.background.dispose(),l==null||l.dispose(),l==null||l.forceContextLoss())};try{let Le=function(){ce=ne=1,fe=X=K=de=me=he=0,J=!0},zt=function(c){const d=o?1:1-Math.exp(-c*20),P=(T,A)=>Math.abs(T-A)<6e-4?A:Se(T,A,d);(ce!==ne||fe!==de||X!==me||K!==he)&&(J=!0),ce=P(ce,ne),fe=P(fe,de),X=P(X,me),K=P(K,he)},kt=function(c){const[d,P,T,A,V,j,Y]=c,xe=Math.hypot(d-A,T-j),L=Math.atan2(d-A,T-j)+fe;h.position.set(A+K+Math.sin(L)*xe,P+X,j+Math.cos(L)*xe),h.lookAt(A+K,V+X*.41,j),h.fov=Y/ce,h.updateProjectionMatrix(),h.updateMatrixWorld(),Fe=[...h.position.toArray(),A+K,V+X*.41,j,h.fov]},We=function(){const c=e.clientWidth,d=e.clientHeight;if(!c||!d)return;et=c,tt=d,h.aspect=c/d;const P=Math.min(devicePixelRatio,f?1.5:1.75,Math.sqrt((f?89e4:215e4)/(c*d)));l.setPixelRatio(P*Oe),l.setSize(c,d,!1),F==="room"&&!I&&(G=re(U,h.aspect)),J=!0},At=function(c,d){F==="room"&&(U=c,ye=Fe||G,Le(),Pe=r,Ce=o?0:c==="room"?1.08:.92,I={id:c,callback:d})},at=function(){F="room",G=re("room",h.aspect),Le(),i(F)},Pt=function(){if(F==="intro"){const c=[1.56,3.77,-3.5,3.51,3.56,-16,34],d=[1.12,4.08,.72,1.54,3.425,-3.55,43],P=re("cat",h.aspect);r<2.32?G=Q(c,d,N(r,0,2.67)):r<4?G=Q(Q(c,d,N(r,0,2.67)),P,_e((r-2.32)/1.68)):G=Q(P,re("room",h.aspect),_e((r-4)/2.23)),r>=6.23&&at()}else if(F==="stars"){const c=o?1:te((r-Qe)/4.8,0,1);H=N(c,.08,.9),G=Q(ye,[2.66,3.53,6.35,.35,2.42,-.61,43],N(c,0,.41)),G=Q(G,[.41,2.8,-3.8,.41,2.8,-8.46,43],N(c,.36,1)),c>=1&&(F="exit",i(F))}else if(I){const c=Ce?Math.min(1,(r-Pe)/Ce):1;if(G=Q(ye,re(I.id,h.aspect),_e(c)),c>=1){const d=I.callback;I=null,d==null||d()}}(J||F!=="room"||I)&&kt(G)},Ct=function(c){const d=r-Je,P=d-.1,T=N(d,0,.16)*(1-N(d,.75,1.47)),A=o?0:T,V=P>=0&&P<.73&&P%.24<.18,j=F==="intro"?N(r,2.68,3.92):A,Y=Math.sin(c*2.28)*.006,xe=Math.max(0,1-Math.abs(c%4.5-1.7)*8);ae.rotation.set(Ae.x+.038*Math.sin(c*2.3)-.2*j,Ae.y+.4*j,Ae.z-.105*A),ae.position.y=2.3977+Y+A*.099,mt.scale.y=.468+Y*.6+A*.044;for(const L of ht)L.scale.y=1-.83*Math.max(xe*(1-A),A*.51);Ze.forEach((L,st)=>{L.rotation.copy(gt[st]),L.rotation.x-=.55*A,L.rotation.z+=(st===0?1:-1)*.48*A}),se&&(se.visible=V,se.scale.y=.65+.35*(o?.72:A));for(let L=0;L<2;L++)ut[L].rotation.x=-.088*Math.max(0,Math.sin(c*9.5+L*Math.PI))-.75*A,wt[L].position.y=o||r-we>1.42?0:-.029*Math.max(0,Math.sin((r-we)*18+L*Math.PI)),vt[L].rotation.z=c*(L?-2.19:1.87);Xe.rotation.x=Math.sin(c*1.84)*.145,Xe.rotation.z=Math.sin(c*1.63)*.046},Ie=function(c){if(y||u)return;const d=p?(c-p)/1e3:0;if(g=requestAnimationFrame(Ie),p&&d<(o?.048:.011))return;p=c,r+=Math.min(.25,d),!o&&r>.6&&d>.026?pe++:pe=Math.max(0,pe-1),pe>=20&&Oe>.53&&l.getPixelRatio()>.56&&(pe=0,Oe*=.83,We()),(F!=="room"||I)&&(J=!0),zt(d),Pt();const P=o?0:r;Re=o?Number(Te):Se(Re,Number(Te),Math.min(1,d*5.8)),Ct(P);const T=U==="shelf"?N(r-Pe,.14,.86):0;if(le.position.z=Se(le.position.z,Ke+T*.448,Math.min(1,d*12)),le.rotation.x=(le.position.z-Ke)*.58,$e&&!o&&(yt.rotation.y-=d*2.77),z.update(r-we,H),v.update(P,Re,H),m.update(P,H,h.position.z>-1.96),oe(P,H),H&&(M||(M=Wt(o),f&&M.setCount(1e4),b.add(M.root)),M.root.position.set(.41,2.8,-3.8-Math.max(9.8,8.8/h.aspect)),M.update({time:P,dpr:l.getPixelRatio(),opacity:N(H,.39,.92),aspect:h.aspect,field:0,x:4,y:4}),bt.forEach(({item:A,origin:V,angle:j},Y)=>{A.position.y=V.y+H*(.56+.26*Y+.29*Math.sin(Y+P*1.4)),A.rotation.z=j.z+H*Math.sin(P+Y)*.63})),F==="room"&&J)for(const[A,V]of Mt)be.fromArray(V).project(h),a(A,(be.x+1)*.5,(1-be.y)*.5,be.z<1,et,tt);J=!1,l.render(b,h)},Ft=function(c){u===c||y||(u=c,cancelAnimationFrame(g),p=0,u||(g=requestAnimationFrame(Ie)))};const _=e.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});if(!_)throw new Error("WebGL 2 unavailable");l=new Rt({canvas:e,context:_,alpha:!1}),e.addEventListener("webglcontextlost",s),z=await zo(w,t),t.throwIfAborted(),v=await Mo(w),t.throwIfAborted(),m=go(b,{mobile:f});const oe=ko(b,f),C=c=>w.getObjectByName(c);for(const c of["Ceiling","SideWalls"]){const d=C(c);d&&(d.visible=!1)}const ae=C("Head"),Ae=ae.rotation.clone(),mt=C("Hoodie"),ht=[C("LeftEye"),C("RightEye")],ut=[C("LeftPaw"),C("RightPaw")],Ze=[C("LeftEar"),C("RightEar")].filter(Boolean),gt=Ze.map(c=>c.rotation.clone()),se=C("Hiss");se&&(se.visible=!1,se.position.z+=.084);const Xe=C("Tail"),vt=[C("Fan0"),C("Fan1")],yt=C("Vinyl"),wt=[C("Tap1"),C("Tap2")],le=C("Journal"),Ke=le.position.z,bt=["Notes","Photo","Latte","Keyboard","Terminal"].map(c=>{const d=C(c);return{item:d,origin:d.position.clone(),angle:d.rotation.clone()}});let F=!n&&!o?"intro":"room",U="room",ye,I,Pe,Ce,G,Fe,Je=-10,we=-10,Qe=0,$e=!1,Re=1,Te=!0,H=0,ce=1,fe=0,X=0,K=0,pe=0,ne=1,de=0,me=0,he=0,Oe=1,et=0,tt=0,J=!0;const be=Z(),Me=new Qt,Mt=Object.entries(Co),ot=[];w.updateMatrixWorld(!0);for(const c of Object.keys(Ee)){const d=C(c);d&&ot.push(new $t().setFromObject(d))}const xt=Z(),St=()=>U!=="room"&&(h.aspect<1||ne>1.25);return We(),G=re("room",h.aspect),k=new ResizeObserver(We),k.observe(e),i(F),Ie(performance.now()),{dispose:R,setPaused:Ft,flyTo:At,skip(){F==="intro"&&at()},setLamp(c){Te=c},play(c){$e=c},pet(){Je=r},type(){we=r},stars(){F==="room"&&(I=null,ye=Fe||G,Le(),Qe=r,F="stars",i(F))},pan(c,d){F!=="room"||I!=null&&I.callback||(I=null,St()?he=te(he-c*4.9,-3.6,3.11):de=te(de-c*1.55,U==="room"?-.91:-.63,U==="room"?.56:.55),me=te(me+d*(U==="room"?6.8:3.87),-1.07,U==="room"?6:1.88))},magnify(c){F==="room"&&!I&&(ne=te(ne*c,.84,U==="room"?2.55:2.138))},hover(c,d){return F!=="room"||I?!1:(Me.setFromCamera({x:2*c-1,y:1-2*d},h),ot.some(P=>Me.ray.intersectBox(P,xt)))},hit(c,d){if(F!=="room"||I)return null;Me.setFromCamera({x:2*c-1,y:1-2*d},h);const P=Me.intersectObjects(w.children,!0).find(({object:T})=>{for(let A=T;A;A=A.parent)if(!A.visible)return!1;return T.isMesh});for(let T=P==null?void 0:P.object;T;T=T.parent)if(Ee[T.name])return Ee[T.name];return null}}}catch(_){throw R(),_}}export{qo as createStudio};
