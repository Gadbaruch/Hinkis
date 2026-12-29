// The slab under a raking lamp: float heights become normals, cast shadows, dirt in the cuts and weathered limestone.
const Wall = (() => {
  let gl, cv, bakeP, litP, stat = {}, tP, tM, RES = 2, MAX = 4096, ok = true;
  const NOISE = `
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n+7.1));}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}`;
  const VS = `#version 300 es
  in vec2 a;out vec2 q;void main(){q=a*.5+.5;gl_Position=vec4(a,0,1);}`;
  const BAKE = `#version 300 es
  precision highp float;precision highp sampler2D;in vec2 q;uniform sampler2D H,P;uniform vec2 W;uniform float R,K;layout(location=0)out vec4 oC;layout(location=1)out vec4 oN;${NOISE}
  float crack(vec2 p){vec2 w=p+vec2(fbm(p*.02)*80.,fbm(p*.02+9.)*80.)+fbm(p*.2)*6.;vec2 g=w/260.,i=floor(g),f=fract(g);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y);float d=length(o+h22(i+o)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return smoothstep(.016,.0,b-a)*smoothstep(.6,.68,fbm(p*.005+4.));}
  float flake(vec2 p){return smoothstep(.70,.73,fbm(p*.017+31.)*.8+fbm(p*.11)*.2);}
  vec4 surf(vec2 p){float h=texelFetch(H,ivec2(clamp(p*R,vec2(0),W*R-1.)),0).r;float face=smoothstep(18.5,21.,h),field=1.-smoothstep(12.2,13.5,h);
    float grain=(vn(p*2.3)-.5)*.17+(vn(p*1.1)-.5)*.15+(vn(p*.42)-.5)*.24;
    vec2 a=mat2(.92,.39,-.39,.92)*p;float tool=(vn(vec2(a.x*.055,a.y*.95))-.5)*.34*field*smoothstep(.35,.6,fbm(p*.014+2.));
    float pit=smoothstep(.75,.9,fbm(p*.33+11.)*.6+vn(p*.55)*.4)*1.3;float swell=(fbm(p*.013)-.5)*3.;
    float fl=flake(p),ck=crack(p)*K;float rough=(fbm(p*.22)-.5)*3.4+(vn(p*.9)-.5)*.8;h+=grain+tool-pit+swell-fl*(1.7+rough*.6)*(face*.7+.5)-ck*2.6;return vec4(h,ck,pit,fl);}
  void main(){vec2 p=vec2(q.x,1.-q.y)*W;vec4 s=surf(p);float e=1./R;float hx=surf(p+vec2(e,0)).x-surf(p-vec2(e,0)).x,hy=surf(p+vec2(0,e)).x-surf(p-vec2(0,e)).x;
    vec2 sl=vec2(-hx,-hy)/(2.*e);sl/=max(1.,length(sl)/3.);vec3 n=normalize(vec3(sl,1.));
    float b1=fbm(p*.006+20.),b2=fbm(vec2(p.x*.02,p.y*.05)+3.);
    vec3 st=mix(vec3(.74,.58,.40),vec3(.87,.77,.61),smoothstep(.25,.7,b1));st=mix(st,vec3(.66,.47,.29),smoothstep(.55,.8,b2)*.55);st=mix(st,vec3(.90,.83,.70),smoothstep(.58,.76,fbm(p*.03+50.))*.4);
    st*=mix(vec3(.70,.655,.61),vec3(1.),smoothstep(13.,20.,s.x));st*=.93+.09*vn(p*1.7)+.05*vn(p*4.);st=mix(st,vec3(.93,.86,.74),s.w*.45);st=mix(st,st*vec3(.42,.34,.27),s.y);st*=1.-.16*s.z;
    vec4 t=texture(P,vec2(q.x,1.-q.y));st=mix(st,t.rgb*t.rgb,t.a*.16*smoothstep(.35,.6,fbm(p*.13)));
    oC=vec4(sqrt(clamp(st,0.,1.)),1.);oN=vec4(n.xy*.5+.5,clamp(s.x/36.,0.,1.),1.);}`;
  // [shadow steps, dirt samples, lamps that cast shadows]: a phone gets fewer, a computer all of them
  let FINE = [26, 10, 3];
  const LIT = () => `#version 300 es
  precision highp float;precision highp sampler2D;in vec2 q;uniform sampler2D C,N,P,M;uniform vec2 W,V,B;uniform vec3 cam;uniform float t,flash;uniform vec3 sunD,sunC,amb,eye;uniform int nL;uniform vec4 L[8];uniform vec3 LC[8];out vec4 o;${NOISE}
  float open_(float a){return 1.-smoothstep(13.2,15.,a);}
  float join_(float a,float c,float m){float f=smoothstep(.8,.96,c),r=m-12.;return mix(a,mix(a+r*open_(a),12.+clamp(a-12.,-1.4,1.)+r,f),clamp(c/.72,0.,1.));}
  vec3 tone(float h){return mix(vec3(.70,.655,.61),vec3(1.),smoothstep(13.,20.,h));}
  // past the top and bottom the wall goes on as plain stone: only the solid border is mirrored, never the room
  float fold_(float y){float d=y<0.?-y:y-1.,b=(y<0.?B.y:B.x)/W.y;if(d<=0.)return y;d=b-abs(mod(d,2.*b)-b);return y<0.?d:1.-d;}
  float turn_(float y){float d=y<0.?-y:y-1.,b=(y<0.?B.y:B.x)/W.y;return d>0.&&mod(d,2.*b)<b?-1.:1.;}
  float ht(vec2 p){float a=texture(N,vec2(p.x/W.x,fold_(1.-p.y/W.y))).z*36.;vec2 d=((p-cam.xy)*cam.z+V*.5)/V;if(d.x<0.||d.y<0.||d.x>1.||d.y>1.)return a;float c=texture(P,d).a;return c>.01?join_(a,c,texture(M,d).r*36.):a;}
  float shadow(vec2 p,float h,vec2 dir,float slope,float reach,float j){float s=1.;for(int i=0;i<${FINE[0]};i++){float k=(float(i)+j)/${FINE[0]}.;float d=(k*.35+k*k*.65)*reach+.5;float g=ht(p+dir*d)-(h+.35+slope*d);s=min(s,1.-smoothstep(-.1,.5+d*.09,g));}return s;}
  void main(){vec2 sp=vec2(q.x,1.-q.y)*V;vec2 p=(sp-V*.5)/cam.z+cam.xy;vec2 su=vec2(p.x/W.x,1.-p.y/W.y);
    vec2 cl=clamp(su,.002,.998);float off=max(0.,length((su-cl)*W)-46.);cl=vec2(1.-abs(mod(su.x,2.)-1.),fold_(su.y));
    vec4 nn=texture(N,cl);vec3 col=texture(C,cl).rgb;col*=col;vec3 n=vec3(nn.xy*2.-1.,0.);n.y*=turn_(su.y);if(su.x<0.||su.x>1.)n.x=-n.x;float h=nn.z*36.;
    float clean=1.;vec2 d=sp/V;vec4 dc=texture(P,d);if(dc.a>.01){vec4 dm=texture(M,d);float a=dc.a,f=smoothstep(.8,.96,a),w=open_(h),k=clamp(a/.72,0.,1.),h1=join_(h,a,dm.r*36.);vec3 q2=dc.rgb/vec3(.867,.780,.651);col=mix(col,col/tone(h)*tone(h1)*q2*q2*(1.+.15*f),k*mix(w,1.,f));clean=mix(1.,.35,k);n.xy=mix(n.xy,n.xy*w*.9+(dm.gb*255.-128.)/127.*mix(w,1.,f),k);h=h1;}
    n.z=sqrt(max(.02,1.-min(.98,dot(n.xy,n.xy))));n=normalize(n);
    float j=fract(52.9829*fract(dot(sp,vec2(.06711,.00584))));
    float ao=0.,cav=0.;for(int i=0;i<${FINE[1]};i++){float an=float(i)*2.4+j*.6;float r=1.6+float(i)*float(i)*${(.22 * (81 / (FINE[1] - 1) ** 2)).toFixed(3)};float g=ht(p+vec2(cos(an),sin(an))*r)-h;ao+=clamp(g/(r*.75+1.),0.,1.);cav+=clamp(g/3.,-1.,1.)/(1.+r*.3);}cav*=${(10 / FINE[1]).toFixed(3)};ao=1.-ao*${(1 / FINE[1]).toFixed(4)}*.92*mix(.55,1.,clean);
    col*=mix(vec3(1.),mix(vec3(.62,.50,.40),vec3(1.),smoothstep(.55,.98,ao)),clean);col*=1.-clamp(cav,-1.,1.)*.10;
    vec3 v=vec3(0,0,1),ld=normalize(sunD);float lh=length(ld.xy);float sh=shadow(p,h,ld.xy/lh,ld.z/lh,40.,j);float nl=max(dot(n,ld),0.);
    float spot=mix(.42,1.,exp(-dot((p-eye.xy)*vec2(.85,1.1),(p-eye.xy)*vec2(.85,1.1))/(eye.z*eye.z)));
    vec3 sum=amb*ao*(.7+.3*n.z)*mix(.75,1.,spot)+sunC*nl*sh*spot;sum+=sunC*spot*vec3(.16,.11,.07)*max(dot(n,normalize(vec3(-ld.xy,.5))),0.)*ao;
    float sheen=pow(max(dot(n,normalize(ld+v)),0.),22.)*.10*sh*spot;
    for(int i=0;i<nL;i++){vec3 l=vec3(L[i].xy-p,L[i].z-h);float d2=length(l.xy);if(d2>L[i].w)continue;float at=pow(1.-d2/L[i].w,2.);vec3 ln=normalize(l);float s=i<${FINE[2]}&&d2>3.?shadow(p,h,ln.xy/max(.05,length(ln.xy)),ln.z/max(.2,length(ln.xy)),min(40.,d2),j):1.;sum+=LC[i]*at*(max(dot(n,ln),0.)*mix(.2,1.,s)+.06);}
    vec3 r=col*sum+sunC*sheen;
    r+=flash*.5;r*=exp(-off*.03);vec2 vv=q-.5;r*=1.-dot(vv,vv)*.55;
    r=r*(2.51*r+.03)/(r*(2.43*r+.59)+.14);r=pow(clamp(r,0.,1.),vec3(1./2.05));r+=(h21(sp+t)-.5)*.012;o=vec4(r,1);}`;
  function prog(fs) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; }
  function tex(w, h, src) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); else if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  const bind = (i, t, u) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, i); };
  return {
    get ok() { return ok; }, fit(w, h) { return Math.min(RES, MAX / w, MAX / h) * .999; }, // some phones cannot hold a picture wider than 4096
    init(c, phone) { if (phone) FINE = [15, 7, 1]; cv = c; gl = c.getContext('webgl2', { antialias: false, alpha: false }); if (!gl) { ok = false; return false; } MAX = gl.getParameter(gl.MAX_TEXTURE_SIZE); RES = phone || 2.3; stat = {}; const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); bakeP = prog(BAKE); litP = prog(LIT()); tP = tex(); tM = tex(); return true; },
    // the carved slab (float heights) -> colour and normal textures
    bake(C) { for (const k in stat) gl.deleteTexture(stat[k]); const h = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, C.w, C.h, 0, gl.RED, gl.FLOAT, C.H); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); const b = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, C.w, C.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, C.T);
      stat = { C: tex(C.w, C.h), N: tex(C.w, C.h) }; const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, stat.C, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, stat.N, 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.viewport(0, 0, C.w, C.h); gl.useProgram(bakeP.p); bind(0, h, bakeP.u.H); bind(1, b, bakeP.u.P); gl.uniform2f(bakeP.u.W, C.uw, C.uh); gl.uniform1f(bakeP.u.R, C.res); gl.uniform1f(bakeP.u.K, C.whole ? 0 : 1); gl.enable(gl.SCISSOR_TEST); for (let i = 0, n = Math.ceil(C.w / 512); i < n; i++) { gl.scissor(i * 512, 0, 512, C.h); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.flush(); } gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteTexture(h); gl.deleteTexture(b); this.W = [C.uw, C.uh]; },
    draw(P, M, o) { const u = litP.u; gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(litP.p); gl.uniform2f(u.B, ...o.border); for (const [t, c] of [[tP, P], [tM, M]]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } bind(0, stat.C, u.C); bind(1, stat.N, u.N); bind(2, tP, u.P); bind(3, tM, u.M);
      gl.uniform2f(u.W, ...this.W); gl.uniform2f(u.V, o.vw, o.vh); gl.uniform3f(u.cam, o.x, o.y, o.z); gl.uniform1f(u.t, o.t); gl.uniform1f(u.flash, o.flash || 0); gl.uniform3fv(u.sunD, o.sunD); gl.uniform3fv(u.sunC, o.sunC); gl.uniform3fv(u.amb, o.amb); gl.uniform3fv(u.eye, o.eye); const n = Math.min(8, o.lights.length); gl.uniform1i(u.nL, n); if (n) { gl.uniform4fv(u.L, o.lights.slice(0, n).flatMap(l => [l.x, l.y, l.z, l.r])); gl.uniform3fv(u.LC, o.lights.slice(0, n).flatMap(l => l.c)); } gl.drawArrays(gl.TRIANGLES, 0, 3); }
  };
})();
