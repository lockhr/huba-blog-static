import{W as ft}from"./three.module-CTibYH27.js";import{G as pt,M as mt}from"./meshopt_decoder.module--hbrg1ri.js";import{m as dt}from"./index-DGtAjrCr.js";import{b as ht}from"./nebula-DHWoL1ki.js";import{a9 as Ne,bi as ce,aJ as He,aI as ke,cf as fe,aE as Ve,C as Fe,cc as Ue,n as Ye,$ as ut,bk as Ke,c as Le,cK as gt,cu as Je,L as vt,c2 as yt,c5 as wt,av as bt,au as Mt,cl as xt,cm as St,m as zt,ce as Pt,r as kt,bg as At,cL as Ct,c1 as Rt}from"./three-core-arOvLHe9.js";import"./http-client-DcNlVx-A.js";import"./liquid-glass-CuDciSUj.js";const Ft="/huba-blog-static/assets/studio-BVpozr4w.glb",Lt=1.45,Tt=3.72,R=-3.75,I=10.4,G=-.6,J=3.14,X=3.74,E={left:-1.87,bottom:1.52,width:6.56,height:3.67},It=e=>(6.2-e)/8.42,ne=e=>Math.max(0,Math.min(e,1)),Xe=Math.PI*2;function qt(){let e=190125;return()=>(e=Math.imul(e,1664525)+1013904223,(e>>>0)/4294967296)}function Ae(e,t){const o=document.createElement("canvas");return o.width=Math.ceil(e),o.height=Math.ceil(t),o.getContext("2d")}function pe(e,t,o,r){const i=e.createLinearGradient(0,t,0,o);for(const[a,n]of r)i.addColorStop(a,n);return i}function q(e,t,o,r,i,a=1){e.save(),e.translate(t,o),e.scale(1,a);const n=e.createRadialGradient(0,0,0,0,0,r);n.addColorStop(0,i),n.addColorStop(1,i.slice(0,7)+"00"),e.fillStyle=n,e.fillRect(-r,-r,2*r,2*r),e.restore()}function Ce(e,t,o,r,i){e.beginPath(),e.arc(t,o,r,0,Xe),e.fillStyle=i,e.fill()}function T(e,t,o,r,i,a,n){e.beginPath(),e.moveTo(t,o),e.lineTo(r,i),e.strokeStyle=a,e.lineWidth=n,e.stroke()}function Dt(e,t,o){const r=Float32Array.from({length:65536},t);function i(g,h){const m=Math.floor(g),z=Math.floor(h);let c=g-m,s=h-z;c*=c*(3-2*c),s*=s*(3-2*s);const l=z*256+m&65535;return(r[l]*(1-c)+r[l+1&65535]*c)*(1-s)+(r[l+256&65535]*(1-c)+r[l+257&65535]*c)*s}const a=o?512:880,n=Math.round(a*.44),y=Ae(a,n),S=y.createImageData(a,n),x=new Float32Array(a);for(let g=0;g<n;g++){const h=2.45+g/n*4.55;for(let m=0;m<a;m++){const z=R+I*m/a,c=i(z*.9,h*.7)*.65,s=z*.86,l=(h+c)*3.7,d=.5*i(s,l)+.26*i(s*2.1,l*2.1)+.15*i(s*4.4,l*4.4)+.09*i(s*9,l*9),b=ne(1-((z-J)**2+(h-X)**2)*.32),w=ne((x[m]-d)*7+.09)*(.55+b),M=ne(4-h);x[m]=d;const u=(g*a+m)*4;S.data[u]=33+66*M+84*w,S.data[u+1]=43+46*M+95*w,S.data[u+2]=93+65*M+102*w,S.data[u+3]=180*ne((d-.48)*5)*(1-b*.64)}}y.putImageData(S,0,0),e.drawImage(y.canvas,R,2.45,I,4.55)}function Gt(e,t,o){e.fillStyle=pe(e,6.4,2.48,[[0,"#060e29"],[.34,"#101f51"],[.61,"#264d92"],[.76,"#67689e"],[.89,"#c2829b"],[1,"#e0a58e"]]),e.fillRect(R,G,I,8),q(e,.84,4.8,2.2,"#3482b048"),q(e,J,X,1.9,"#61d9ff92");for(let r=0;r<1800;r++){const i=R+t()*I,a=r<900?3.12+t()*3.5:4.51+i*.25+(t()+t()-1)*.73,n=.002+t()**8*.008;e.globalAlpha=(.24+t()*.76)*ne(a-3.07),n>.0093&&(q(e,i,a,.06,"#9ae7ff70"),T(e,i-.023,a,i+.023,a,"#c5e8ff99",.004),T(e,i,a-.032,i,a+.032,"#c5e8ff99",.004)),Ce(e,i,a,n,"#ecfaff")}e.globalAlpha=1,q(e,J,X,.93,"#adf5ff83"),q(e,J,X,.52,"#efffffde"),Ce(e,J,X,.305,pe(e,4.04,3.45,[[0,"#fffdec"],[1,"#c4e6ff"]])),e.save(),e.clip();for(let r=0;r<50;r++){const i=t()*Xe,a=Math.sqrt(t())*.3;q(e,J+Math.cos(i)*a,X+Math.sin(i)*a,.02+t()*.086,"#6595bd2c")}e.restore(),Dt(e,t,o),q(e,J,X,.64,"#e5ffff54")}const Wt=[{base:"#465681",side:"#394873",roof:"#7776a5",step:.052},{base:"#233965",side:"#19294e",roof:"#3c5082",step:.075},{base:"#0c192e",side:"#101325",roof:"#29385a",step:.092}],je=["#ffd496","#ffe1ae","#ffac78","#acdfff","#72bfff","#f1d1ff"];function Be(e,t,o,r,i,a,n,y=0){const{base:S,side:x,roof:g,step:h}=Wt[r],m=i-n/2,z=n*(.1+.24*t()),c=n-z,s=h*(.77+.4*t()),l=Math.max(2,Math.floor(c/(s*.7))),d=c/l,b=t()<.44,w=t()*.45,M=["#ff8eaf","#76e8ff","#ffcb87","#b7b1ff"][Math.floor(t()*4)],u=(f,L,H,U,_)=>{e.fillStyle=_,e.fillRect(f,L,H,U)};if(u(m,G,n,a-G,x),u(m,G,c,a-G,pe(e,a,G,[[0,S],[1,x]])),u(m-.004,a,n+.008,.011,g),u(m+n*.13,a,n*.51,s*.74,x),u(m+n*.16,a,n*.26,s*.74,S),y){const f=m+c*.46;u(f-.006,a,.012,y,x),u(f+.04,a,.007,y*.7,x),(n>=.3||a>3.1)&&(o.push([f,a+y]),q(e,f,a+y,.067,"#ff324476"),Ce(e,f,a+y,.009,"#ff8468"))}if(r&&n>.34){for(let f=0;f<8;f++)u(m+f*n/8,a,.006,.038,x);u(m,a+.035,n,.005,g);for(let f=0;f<3;f++)u(m+n*.7,a+.008*f,n*.16,.004,g);b&&(e.save(),e.beginPath(),e.rect(m,G,c,a-G),e.clip(),e.fillStyle="#82e5ff14",e.transform(1,0,-.17,1,m+.15+a*.17,a),e.fillRect(0,-1.3,.042,1.3),e.fillRect(.059,-1.3,.012,1.3),e.restore())}for(let f=0,L=a-s;L>G;f++,L-=s){const H=.12+t()*.56;(b||f%2===0)&&u(m,L-s*.07,c,s*.68,"#07142949"),b||u(m-.005,L-s*.13,c+.01,.009,g);for(let U=0;U<l;U++){if(t()>H)continue;const _=m+d*(U+.14),F=je[Math.floor(t()*je.length)],$=s*(.22+w);e.globalAlpha=(.25+t()*.75)*(r===0?.72:1),u(_,L,d*(b?.79:.53),$,F),t()<.12&&r!==0&&q(e,_+d*.3,L+$*.5,s*1.4,F+"64")}e.globalAlpha=1,t()<.38&&u(m+c+z*.22,L,z*.24,s*.35,"#a1d7ff6a")}if(n>.29&&b&&(u(m+.01,a-.03,c-.02,.012,M),q(e,m+c*.5,a-.024,c*.7,M+"95",.22)),r&&n>.3&&t()<.54){const f=m+c-.015;u(f-.035,a-.47,.076,.37,"#0b1630"),u(f-.028,a-.46,.062,.35,M+"60");for(let L=0;L<7;L++)u(f-.017,a-.15-L*.046,.038,.021,M);q(e,f,a-.29,.168,M+"74",1.95)}}function _t(e,t){for(let i=0;i<9;i++){const a=.135-.014*i,n=2.79+.08*i;T(e,1.61-a,n,1.61-a+.014,n+.08,"#412a52",.014),T(e,1.61+a,n,1.61+a-.014,n+.08,"#412a52",.014),T(e,1.61-a,n,1.61+a-.014,n+.08,"#ffa27f",.008),T(e,1.61+a,n,1.61-a+.014,n+.08,"#ffad86",.008)}T(e,1.61,3.47,1.61,3.85,"#522246",.018),T(e,1.61,3.51,1.61,3.77,"#ff837b",.009),T(e,1.61-.075,3.44,1.61+.075,3.44,"#452947",.06),T(e,1.61-.075,3.45,1.61+.075,3.45,"#ffb798",.019),q(e,1.61,3.44,.19,"#ff777e8c",.52),q(e,1.61,3.85,.085,"#ff5e7394"),t.push([1.61,3.85])}function Et(e,t,o,r){const i=[[[-.59,3.4,.38,.2],[.16,3.14,.2,.12],[1.52,3.19,.23,.16],[2.77,3.22,.25],[3.61,3.32,.24,.14]],[[-1.82,3.17,.36],[-1.35,3.52,.51,.24],[-.94,3.09,.25],[-.62,2.88,.46],[-.23,3.05,.31,.18],[.17,2.72,.39],[.56,3.07,.37],[.97,3.37,.45,.32],[1.32,3.02,.24],[1.67,2.81,.37],[2.31,2.95,.36,.17],[2.73,2.78,.41],[3.03,3,.29],[3.45,3.14,.43],[3.84,3.28,.29],[4.23,3.55,.49,.27],[4.62,3.08,.28]],[[-1.64,2.51,.61],[-1.05,2.15,.6],[-.46,2.37,.55,.13],[.05,2.6,.44],[.57,2.13,.59],[1.24,2.31,.67,.15],[1.83,1.94,.48],[2.42,2.17,.68],[2.93,1.92,.37],[3.46,2.2,.7],[4.02,2.53,.44,.19],[4.56,2.29,.63]]];for(let n=R;n<R+I;){const y=(.105+t()*.19)*(1+r*.73),S=[2.84,2.44,1.48][r]+t()*.38;Be(e,t,o,r,n+y/2,S,y,t()<.23?t()*.22:0),n+=y}r===1&&_t(e,o);for(const n of i[r])Be(e,t,o,r,...n);const a=[2.83,2.46,1.78][r];e.globalCompositeOperation="source-atop",e.fillStyle=pe(e,a+.85,a-.45,[[0,"#6274bf00"],[.72,"#6878ba74"],[1,"#8752848c"]]),e.fillRect(R,G,I,5),e.globalCompositeOperation="source-over";for(const[n,y]of[[-.82,"#ff8d6866"],[.55,"#44bcff7a"],[1.78,"#ff8c736f"],[3.07,"#ff719b63"],[4.08,"#41a9ee66"]])q(e,n,a,.84,y,.48)}const ze=e=>2.54+.052*Math.sin(e*1.62);function jt(e){for(const[t,o,r]of[[-.04,"#0a1731",.16],[.011,"#faa59a96",.023],[-.03,"#86deffad",.016],[-.067,"#6a86ad",.012]]){e.beginPath();for(let i=R;i<=R+I+.01;i+=.01)e.lineTo(i,ze(i)+t);e.lineWidth=r,e.strokeStyle=o,e.stroke()}for(let t=R;t<R+I;t+=.07){const o=ze(t);T(e,t,o-.061,t,o-.035,"#9ac8e5a6",.007)}for(let t=R;t<R+I;t+=.56){const o=ze(t);T(e,t,o+.03,t,o+.15,"#232b48",.01),T(e,t,o+.15,t+.052,o+.15,"#ffcf91",.012),q(e,t+.03,o+.15,.11,"#ffc2769e"),T(e,t,o-.09,t,G,"#0d1931",.052),T(e,t,o-.2,t-.1,o-.09,"#0d1931",.03),T(e,t,o-.2,t+.1,o-.09,"#0d1931",.03)}}const Bt=`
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
`,Ot=`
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
`,Nt=`
  varying vec2 coords;
  void main() {
    coords = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,Ht=`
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
`;function Vt(e,{mobile:t=!1}={}){const o=qt(),r=t?122:188,i=Ae(E.width*100,E.height*100),a=new Ne,n=[],y={value:0},S={value:1},x={value:900},g=new gt;let h=-30;e.add(a);function m(s,l=!0){const d=new Fe(s);return l&&(d.colorSpace=Ue),n.push(d),d}function z(s,l){const d=It(l);s.position.set(Lt*(1-d),Tt*(1-d),l),s.scale.setScalar(d),s.renderOrder=h++,a.add(s)}function c(s,l,d){const b=s.flatMap(([u,f])=>[u,f,0]);if(d)for(let u=0;u<86;u++)b.push(R+I*o(),2.54,(u%2?1:-1)*(.84+o()*.28));const w=new Ye;w.setAttribute("position",new ut(b,3));const M=new Ke(w,new fe({vertexShader:Bt,fragmentShader:Ot,uniforms:{time:y,height:x,opacity:S},transparent:!0,depthWrite:!1,blending:Le}));M.frustumCulled=!1,M.onBeforeRender=u=>{x.value=u.getDrawingBufferSize(g).y},z(M,l)}for(const[s,l]of[[-1,-41],[0,-25],[1,-14],[2,-8]]){const d=s===-1?7:4.25,b=d-G,w=Ae(I*r,b*r);w.setTransform(r,0,0,-r,-R*r,d*r);const M=[];s===-1?Gt(w,o,t):Et(w,o,M,s),s===1&&jt(w),i.drawImage(w.canvas,(R-E.left)*100,(E.bottom+E.height-d)*100,I*100,b*100);const u=new ce(I,b).translate(R+I/2,G+b/2,0),f=new He({map:m(w.canvas),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});z(new ke(u,f),l),M.length&&c(M,l,s===1)}for(const s of[!1,!0]){const l=s?new ce(E.width,E.height).translate(E.left+E.width/2,E.bottom+E.height/2,0):new ce(I,7.6).translate(R+I/2,G+3.8,0),d=new fe({vertexShader:Nt,fragmentShader:Ht,uniforms:s?{time:y,opacity:S,outside:{value:m(i.canvas,!1)}}:{time:y,opacity:S},defines:s?{GLASS:1}:{},transparent:!0,depthWrite:!1});z(new ke(l,d),s?-2.245:-6.3)}return{update(s,l=0){if(y.value=s,a.visible=l<.97,!!a.visible){S.value=1-Ve.smoothstep(l,.02,.97);for(const d of a.children)d.material.isMeshBasicMaterial&&(d.material.opacity=S.value)}},dispose(){a.removeFromParent();for(const s of a.children)s.geometry.dispose(),s.material.dispose();a.clear();for(const s of n)s.dispose(),s.image.width=s.image.height=1;n.length=0}}}const Ut="/huba-blog-static/assets/irradiance-ClI8bYJj.webp",Yt=`
  varying vec3 surface, world, n;
  void main() {
    surface = color.rgb;
    world = (modelMatrix * vec4(position, 1.)).xyz;
    n = normalize((vec4(normalMatrix * normal, 0.) * viewMatrix).xyz);
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`,Kt=`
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
    light *= .36 + .64*smoothstep(.85,1.4,world.y);
    light *= mix(vec3(.49,.64,.96),vec3(1.),lamp);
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
`;function Jt(){const e=new Uint8Array(131072);for(let o=0;o<512;o++){const r=o/512*Math.PI*2;for(let i=0;i<256;i++){const a=i+1.8*Math.sin(r+i*.05)+.34*Math.sin(5*r+i*.02);e[i*512+o]=130+37*Math.sin(a*.5)+32*Math.sin(a*2.95)+(Math.random()-.5)*70}}const t=new vt(e,512,256,yt);return t.wrapS=t.wrapT=wt,t.generateMipmaps=!0,t.minFilter=bt,t.magFilter=Mt,t.needsUpdate=!0,t}async function Xt(e){const t={value:await new Je().loadAsync(Ut)};t.value.flipY=!1;const o={value:Jt()},r={value:1},i={value:0},a=new Map;e.traverse(c=>{if(!c.isMesh||!c.material.isMeshStandardMaterial)return;const s=c.material,l=c.parent.parent.name,d=l==="Lamp",b=["Notes","Photo","Latte","Keyboard","Tap1","Tap2","Terminal"].includes(l),w=s.name+(d?"Lamp":b?"Orbit":"");if(!a.has(w)){const M=s.emissive.clone();s.name==="Glow"&&M.multiplyScalar(1.55),a.set(w,new fe({name:w,vertexShader:Yt,fragmentShader:Kt,vertexColors:!0,uniforms:{shadows:t,grain:o,lamp:r,cosmos:i,emission:{value:M},bulb:{value:Number(d)},floating:{value:Number(b)},gloss:{value:(1-s.roughness)**2+s.metalness*.5},wood:{value:+(s.name==="Wood")}}})),s.dispose()}c.material=a.get(w)});const n=document.createElement("canvas");n.width=n.height=128;const y=n.getContext("2d"),S=y.createRadialGradient(64,64,0,64,64,64);for(const[c,s]of[[0,1],[.17,.5],[.52,.094],[1,0]])S.addColorStop(c,"rgba(255,255,255,"+s+")");y.fillStyle=S,y.fillRect(0,0,128,128);const x=new Fe(n),g=new Ne;e.add(g);function h(c,s,l,d,b,w){const M=new xt(new St({color:b,map:x,opacity:w,transparent:!0,blending:Le,depthWrite:!1}));return M.scale.set(d,d,1),M.position.set(c,s,l),g.add(M),M}const m=h(-2.406,2.452,-.12,1.59,16752438,.95);for(const[c,s,l]of[[-5.25,-1.762,.716],[-1.762,2.535,.757],[2.535,5.62,.636]])for(let d=1;d<12;d++){const b=Math.sin(Math.PI*d/12);h(c+(s-c)*d/12,5.037-b*l,-1.652+.18*b,.55,16757833,.57)}h(1.89,2.57,-.4,1.2,1617663,.25),h(1.89,1.933,-.4,1.1,16737584,.32);const z=Array.from({length:7},()=>h(0,0,0,.22,16772301,.05));return{update(c,s,l){r.value=s,i.value=l,g.visible=l<.08,m.material.opacity=.98*s,z.forEach((d,b)=>{const w=(b/7+c*.427)%1;d.position.set(1.543+.035*Math.sin(9*w+c),1.66+w*.325,.26),d.scale.set(.114+w*.14,.24,1),d.material.opacity=Math.sin(w*Math.PI)*.084})},dispose(){o.value.dispose(),t.value.dispose()}}}const $t="/huba-blog-static/assets/editor-CnGnhDqm.png",Qt="/huba-blog-static/assets/dusk-Dkd1SOx7.png";async function Zt(e,t){const o=new Je,[r,i]=await Promise.all([Qt,$t].map(m=>o.loadAsync(m)));t.aborted&&(r.dispose(),i.dispose(),t.throwIfAborted());const a=document.createElement("canvas");a.width=576,a.height=1024;const n=a.getContext("2d"),y=new Fe(a);function S(m,z,c,s){s.colorSpace=Ue,s.anisotropy=4;const l=new ke(new ce(z,c),new He({map:s}));return e.getObjectByName(m).add(l),l}const x=S("Screen",1.835,1.035,r),g=S("Editor",.764,1.326,y);let h=-1;return{update(m,z){x.visible=g.visible=z<.325;const c=m<0||m>5?0:Math.min(25,Math.floor(m*18)+1);c!==h&&(h=c,n.drawImage(i.image,0,0),c&&(n.fillStyle="#0e1128",n.fillRect(20,850,536,150),n.font="bold 27px Consolas,monospace",n.fillStyle="#ffcc80",n.fillText("print('Hello, Huba!')".slice(0,c)+"_",50,905),c>=22&&(n.fillStyle="#74ecd9",n.fillText("> Hello, Huba!",50,951))),g.material.map.needsUpdate=!0)},dispose(){i.dispose()}}}function eo(e,t){const o=t?2100:4600,r=new Ye,i=new Float32Array(o*3);for(let x=0;x<o;x++){const g=Math.random()*Math.PI*2,h=Math.pow(Math.random(),.61)*7;i.set([h*Math.cos(g),h*Math.sin(g),Math.random()],x*3)}r.setAttribute("position",new zt(i,3));const a={value:0},n={value:0},y=new fe({transparent:!0,blending:Le,depthWrite:!1,uniforms:{time:a,progress:n},vertexShader:`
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
    `}),S=new Ke(r,y);return S.frustumCulled=!1,e.add(S),(x,g)=>{a.value=x,n.value=g}}const{clamp:V,lerp:Re,smoothstep:B}=Ve,Pe=dt.parseEase("power2.inOut"),to=(...e)=>new Ct(...e),Y=(e,t,o)=>e.map((r,i)=>Re(r,t[i],V(o,0,1))),oo={shelf:[-3.95,2.21,-1.24],lamp:[-2.43,2.58,-.26],screen:[-.55,2.48,-1],photo:[-2.81,1.668,.281],notes:[-2.054,1.56,.064],keys:[-.67,1.624,-.07],cat:[1.16,2.77,-.026],scope:[3.108,2.676,-1.304],record:[3.071,1.51,.065]},Oe={Shelf:"shelf",Lamp:"lamp",Screen:"screen",Editor:"screen",Photo:"photo",Notes:"notes",Keyboard:"keys",Hoodie:"cat",Head:"cat",Terminal:"cat",Scope:"scope",Record:"record",Cabinet:"record",Tower:"screen"};function K(e,t){const o=t<.88,r=V((1.76-t)*6,0,6),i=V((t-1.8)*4,0,3.6);switch(e){case"room":return o?[1.06,3.58,6.04,.536,2.31,-.64,55]:[1.54,3.87,6.28-i*.117,.106,2.435,-.55,36.35+r];case"desk":return[-.53,3.74,3.24,-.61,2.12,-.578,o?52:38+r];case"window":return[1.78,3.98,2.72,2.218,3.05,-1.81,o?56:39+r];case"cat":return[1.64,2.85,2.55,1.03,2.237,-.306,o?53:38+r];case"keys":return[-.765,3.142,1.747,-1.05,2.06,-.56,o?62:49];case"shelf":return[-3.34,2.77,1.67,-3.96,2.37,-1.28,o?54:42];case"screen":return[-.557,2.57,.934,-.556,2.472,-1,o?62:36];case"notes":return[-1.937,2.686,.582,-2.054,1.56,.064,o?60:35];case"photo":return[-2.397,1.936,1.141,-2.82,1.668,.12,o?61:41];case"scope":return[2.031,2.89,1.094,3.13,2.71,-1.36,o?54:37];case"record":return[2.855,2.94,1.85,3.139,1.502,.092,o?60:41];case"lamp":return[-1.78,2.74,2.316,-2.42,2.14,-.19,o?51:37]}}function ao(e){const t=new Set;e.traverse(o=>{o.geometry&&t.add(o.geometry),o.material&&(t.add(o.material),o.material.map&&t.add(o.material.map))});for(const o of t)o.dispose()}async function mo({canvas:e,signal:t,reduced:o,skip:r,onPhase:i,onMarker:a,onLost:n}){const y=await fetch(Ft,{signal:t});if(!y.ok)throw new Error("工作室模型加载失败");const S=new pt().setMeshoptDecoder(mt),{scene:x}=await S.parseAsync(await y.arrayBuffer(),"");t.throwIfAborted();const g=new Pt;g.background=new kt(593699),g.add(x);const h=new At(36,1,.026,96),m=matchMedia("(pointer: coarse)").matches||innerWidth<800;let z,c,s,l,d,b=0,w=!1,M=!1,u=0,f=0;const L=()=>{w||(w=!0,cancelAnimationFrame(b),d==null||d.disconnect(),e.removeEventListener("webglcontextlost",n),s==null||s.dispose(),z==null||z.dispose(),c==null||c.dispose(),ao(g),l==null||l.dispose(),l==null||l.forceContextLoss())};try{let Me=function(){ae=1,re=Q=Z=0},nt=function(p){const[v,C,P,j,N,k,Se]=p,ee=Math.hypot(v-j,P-k),Ee=Math.atan2(v-j,P-k)+re;h.position.set(j+Z+Math.sin(Ee)*ee,C+Q,k+Math.cos(Ee)*ee),h.lookAt(j+Z,N+Q*.41,k),h.fov=Se/ae,h.updateProjectionMatrix(),h.updateMatrixWorld(),ge=[...h.position.toArray(),j+Z,N+Q*.41,k,h.fov]},We=function(){const p=e.clientWidth,v=e.clientHeight;if(!p||!v)return;h.aspect=p/v;const C=Math.min(devicePixelRatio,m?1.45:1.75,Math.sqrt((m?105e4:23e5)/(p*v)));l.setPixelRatio(C*be),l.setSize(p,v,!1),A==="room"&&!D&&(W=K(de,h.aspect))},it=function(p,v){A==="room"&&(de=p,ie=ge||W,Me(),he=f,ue=o?0:p==="room"?1.08:.92,D={id:p,callback:v})},_e=function(){A="room",W=K("room",h.aspect),Me(),i(A)},rt=function(){if(A==="intro"){const p=[1.56,3.77,-3.5,3.51,3.56,-16,34],v=[1.12,4.08,.72,1.54,3.425,-3.55,43],C=K("cat",h.aspect);f<2.32?W=Y(p,v,B(f,0,2.67)):f<4?W=Y(Y(p,v,B(f,0,2.67)),C,Pe((f-2.32)/1.68)):W=Y(C,K("room",h.aspect),Pe((f-4)/2.23)),f>=6.23&&_e()}else if(A==="stars"){const p=o?1:V((f-qe)/4.8,0,1);O=B(p,.08,.9),W=Y(ie,K("room",h.aspect),B(p,0,.41)),W=Y(W,[.41,2.8,-3.8,.41,2.8,-8.46,43],B(p,.36,1)),p>=1&&(A="exit",i(A))}else if(D){const p=ue?Math.min(1,(f-he)/ue):1;if(W=Y(ie,K(D.id,h.aspect),Pe(p)),p>=1){const v=D.callback;D=null,v==null||v()}}nt(W)},lt=function(p){const v=f-ve,C=o?0:B(v,0,.63)*(1-B(v,1.49,2.45)),P=A==="intro"?B(f,2.68,3.92):C,j=Math.sin(p*2.28)*.006,N=Math.max(0,1-Math.abs(p%4.5-1.7)*8);$.rotation.set(me.x+.038*Math.sin(p*2.3)-.236*P,me.y+.365*P,me.z-.16*C),$.position.y=2.3977+j+C*.099,$e.scale.y=.468+j*.6+C*.044;for(const k of Qe)k.scale.y=1-.916*Math.max(N,C*.86);for(let k=0;k<2;k++)Ze[k].rotation.x=-.088*Math.max(0,Math.sin(p*9.5+k*Math.PI))-.75*C,ot[k].position.y=o||f-oe>1.42?0:-.029*Math.max(0,Math.sin((f-oe)*18+k*Math.PI)),et[k].rotation.z=p*(k?-2.19:1.87);Te.rotation.x=Math.sin(p*1.84)*.145,Te.rotation.z=Math.sin(p*1.63)*.046},xe=function(p){if(w||M)return;const v=u?(p-u)/1e3:0,C=A!=="room"||D||f-ve<2.6||f-oe<2;if(b=requestAnimationFrame(xe),u&&v<1/(C?61:o?12:31))return;u=p,f+=Math.min(.25,v),!o&&f>1&&v>.052?se++:se=Math.max(0,se-1),se>=18&&be>.64&&l.getPixelRatio()>.79&&(se=0,be*=.81,l.setPixelRatio(l.getPixelRatio()*.81)),rt();const P=o?0:f;ye=o?Number(we):Re(ye,Number(we),Math.min(1,v*5.8)),lt(P);const j=de==="shelf"?B(f-he,.14,.86):0;if(te.position.z=Re(te.position.z,Ie+j*.448,Math.min(1,v*12)),te.rotation.x=(te.position.z-Ie)*.58,De&&!o&&(tt.rotation.y-=v*2.77),z.update(f-oe,O),s.update(P,ye,O),c.update(P,O),U(P,O),O&&(_||(_=ht(o),m&&_.setCount(1e4),g.add(_.root)),_.root.position.set(.41,2.8,-3.8-Math.max(9.8,8.8/h.aspect)),_.update({time:P,dpr:l.getPixelRatio(),opacity:B(O,.39,.92),aspect:h.aspect,field:0,x:4,y:4}),at.forEach(({item:N,origin:k,angle:Se},ee)=>{N.position.y=k.y+O*(.56+.26*ee+.29*Math.sin(ee+P*1.4)),N.rotation.z=Se.z+O*Math.sin(P+ee)*.63})),A==="room")for(const[N,k]of st)le.fromArray(k).project(h),a(N,(le.x+1)*.5,(1-le.y)*.5,le.z<1);l.render(g,h)},ct=function(p){M===p||w||(M=p,cancelAnimationFrame(b),u=0,M||(b=requestAnimationFrame(xe)))};const H=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!H)throw new Error("WebGL 2 unavailable");l=new ft({canvas:e,context:H,antialias:!0,alpha:!1}),e.addEventListener("webglcontextlost",n),z=await Zt(x,t),t.throwIfAborted(),s=await Xt(x),t.throwIfAborted(),c=Vt(g,{mobile:m});const U=eo(g,m);let _;const F=p=>x.getObjectByName(p),$=F("Head"),me=$.rotation.clone(),$e=F("Hoodie"),Qe=[F("LeftEye"),F("RightEye")],Ze=[F("LeftPaw"),F("RightPaw")],Te=F("Tail"),et=[F("Fan0"),F("Fan1")],tt=F("Vinyl"),ot=[F("Tap1"),F("Tap2")],te=F("Journal"),Ie=te.position.z,at=["Notes","Photo","Latte","Keyboard","Terminal"].map(p=>{const v=F(p);return{item:v,origin:v.position.clone(),angle:v.rotation.clone()}});let A=!r&&!o?"intro":"room",de="room",ie,D,he,ue,W,ge,ve=-10,oe=-10,qe=0,De=!1,ye=1,we=!0,O=0,ae=1,re=0,Q=0,Z=0,se=0,be=1;const le=to(),Ge=new Rt,st=Object.entries(oo);return We(),W=K("room",h.aspect),d=new ResizeObserver(We),d.observe(e),i(A),xe(performance.now()),{dispose:L,setPaused:ct,flyTo:it,skip(){A==="intro"&&_e()},setLamp(p){we=p},play(p){De=p},pet(){ve=f},type(){oe=f},stars(){A==="room"&&(D=null,ie=ge||W,Me(),qe=f,A="stars",i(A))},pan(p,v){A!=="room"||D!=null&&D.callback||(D=null,h.aspect<1||ae>1.25?Z=V(Z-p*4.9,-3.6,3.11):re=V(re-p*1.48,-.63,.55),Q=V(Q+v*3.87,-1.07,1.88))},magnify(p){A==="room"&&!D&&(ae=V(ae*p,.84,2.138))},hit(p,v){if(A!=="room"||D)return null;Ge.setFromCamera({x:2*p-1,y:1-2*v},h);const C=Ge.intersectObjects(x.children,!0).find(P=>P.object.isMesh);for(let P=C==null?void 0:C.object;P;P=P.parent)if(Oe[P.name])return Oe[P.name];return null}}}catch(H){throw L(),H}}export{mo as createStudio};
