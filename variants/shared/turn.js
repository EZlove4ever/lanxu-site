/*!
 * Lanxu Website Shared Day/Night Transition Engine (website/variants/shared/turn.js)
 * Desktop: Lanxu Windows turnGlassTheme (from: 'top', liquid-glass band & gather lens)
 * Mobile (<= 768px): Lanxu Mobile circular View Transition reveal (.42s cubic-bezier(.2,.68,.22,1))
 *
 * Includes Liquid Glass UI band & gather engine (MIT License):
 * Copyright (c) 2026 Bilal Abdullah Gürşen
 * Upstream: https://github.com/bilalgursen/liquid-glass
 * Full license text: website/variants/shared/LICENSE
 */(()=>{var Ao=Object.defineProperty,Co=(t,e,i)=>e in t?Ao(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Wt=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(n){throw i=[n],n}},ke=(t,e,i)=>Co(t,typeof e!="symbol"?e+"":e,i);function yt(t,e){let i=[],n=0,a=0;for(let l=0;l<t.length;l++){let c=t[l];c==="("?n++:c===")"?n--:c===e&&n===0&&(i.push(t.slice(a,l)),a=l+1)}return i.push(t.slice(a)),i.map(l=>l.trim()).filter(Boolean)}function Xt(t,e){if(!t)return e/2;let i=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return i?e*Number(i[1])/100+(i[2]==="-"?-1:1)*Number(i[3]):/^-?[\d.]/.test(t)?Gt(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function za(t,e,i){let[n,a,l,c]=yt(t," ");return c?[n==="right"?e-Xt(a,e):Xt(a,e),l==="bottom"?i-Xt(c,i):Xt(c,i)]:((n==="top"||n==="bottom"||a==="left"||a==="right")&&([n,a]=[a,n]),[Xt(n,e),Xt(a,i)])}function Ot(t,e=""){let i=Na.get(t);if(i&&i.key===e)return i.ok;let n=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let l=a.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),n=!0)}catch{}return Na.set(t,{key:e,ok:n}),n}function Ua(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let i=ma.get(t);if(!i){let n=i=new Set;ma.set(t,n),t.addEventListener("load",()=>{ma.delete(t),n.forEach(a=>a())},{once:!0})}return i.add(e),!1}function hr(t){let e=Jt.get(t);return e||(Jt.size>200&&Jt.clear(),e=new Image,gr(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Jt.set(t,e)),e}function dr(t,e,i,n,a,l,c){let o=c.objectFit,f=a.w,u=a.h;if(o!=="fill"){let E=Math.min(a.w/i,a.h/n),F=o==="cover"?Math.max(a.w/i,a.h/n):o==="none"?1:o==="scale-down"?Math.min(1,E):E;f=i*F,u=n*F}let[d,w]=za(c.objectPosition,a.w-f,a.h-u),T=l>0||f>a.w+.5||u>a.h+.5;T&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,l),t.clip()),t.drawImage(e,a.x+d,a.y+w,f,u),T&&t.restore()}function Fo(t,e,i,n,a,l){if(Ia)return;let c=`${i}|${l}|${Math.round(n.w)}x${Math.round(n.h)}`,o=_a.get(e);if(!o||o.key!==c){let f=e.cloneNode(!0),u=[e,...e.querySelectorAll("*")],d=[f,...f.querySelectorAll("*")];u.forEach((T,E)=>{let F=getComputedStyle(T),U=d[E];U.removeAttribute("class"),U.style.fill=F.fill,U.style.stroke=F.stroke,U.style.animation="none"}),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(n.w)),f.setAttribute("height",String(n.h)),f.style.color=i;let w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,o={key:c,image:w},_a.set(e,o)}Ua(o.image,a)&&(Ot(o.image)?t.drawImage(o.image,n.x,n.y,n.w,n.h):Ia=!0)}function fr(t,e){let i=[];for(let n of t){let a=yt(n," "),l=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)l.unshift(a.pop());if(!a.length)continue;let c=a.join(" ").replace(/currentcolor/gi,e);l.length||i.push({color:c,at:null,px:!1});for(let o of l)i.push({color:c,at:parseFloat(o),px:o.endsWith("px")})}return i.length>1?i:null}function Po(t,e){let i=/^url\((['"]?)(.*)\1\)$/.exec(t);if(i)return{kind:"url",src:i[2]};let n=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!n)return null;let a=!!n[1],l=yt(n[3],","),c=l[0]??"",o=c.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),f=o===""&&c!=="";if(n[2]==="linear"){let F=Math.PI,U="",B=f;if(/^to\s/.test(o)){let M=/top/.test(o)?"t":/bottom/.test(o)?"b":"",v=/left/.test(o)?"l":/right/.test(o)?"r":"";M&&v?U=M+v:F={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||v]??Math.PI,B=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(o)){let M=parseFloat(o);F=o.endsWith("turn")?M*Math.PI*2:o.endsWith("grad")?M*Math.PI/200:o.endsWith("rad")?M:M*Math.PI/180,B=!0}let I=fr(B?l.slice(1):l,e);return I&&{kind:"linear",repeating:a,stops:I,angle:F,corner:U}}let u=f||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(o),[d="",w="center"]=u?o.split(/\s*\bat\s+/):[],T=d.match(/-?[\d.]+(px|%)/g)??[],E=fr(u?l.slice(1):l,e);return E&&{kind:"radial",repeating:a,stops:E,circle:/circle/.test(d)||T.length===1,extent:/(closest|farthest)-(side|corner)/.exec(d)?.[0]??"farthest-corner",size:T,at:w}}function Bo(t){let e=t.backgroundImage,i=/currentcolor/i.test(e)?`${e}|${t.color}`:e,n=Qt.get(i);return n||(Qt.size>300&&Qt.clear(),n=yt(e,",").map(a=>Po(a,t.color)),Qt.set(i,n)),n}function cr(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let i=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return i?`${i[1]} / 0)`:t}function mr(t,e,i,n=1){let a=t.map(d=>d.at===null?null:d.px?d.at/Math.max(e,1e-6):d.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let d=1;d<a.length;d++){if(a[d]===null){let w=d;for(;a[w]===null;)w++;let T=a[d-1],E=Math.max(a[w],T);for(let F=d;F<w;F++)a[F]=T+(E-T)*(F-d+1)/(w-d+1)}a[d]=Math.max(a[d],a[d-1])}let l=[];t.forEach((d,w)=>{let T=a[w],E=t[w-1],F=t[w+1],U=!$t(d.color),B=U&&!!E&&$t(E.color),I=U&&!!F&&$t(F.color);B&&l.push([T,cr(E.color)]),I&&l.push([T,cr(F.color)]),!B&&!I&&l.push([T,d.color])});let c=l[0][0],o=l[l.length-1][0],f=o-c;if(i&&f>1e-4){let d=Math.floor(-c/f),w=Math.ceil((n-c)/f)-d;if(w>200)return null;let T=l;l=[];for(let E=d;E<d+w;E++)for(let[F,U]of T)l.push([F+E*f,U]);c+=d*f,o=c+w*f}let u=Math.max(o-c,.02/Math.max(e,1e-6));return{from:c,to:c+u,stops:l.map(([d,w])=>[Math.min(1,Math.max(0,(d-c)/u)),w])}}function Lo(t,e,i,n){if(e.kind==="linear"){let F=e.angle;if(e.corner){let $=Math.atan2(n,i);F={tr:$,br:Math.PI-$,bl:Math.PI+$,tl:-$}[e.corner]??$}let U=Math.sin(F),B=Math.cos(F),I=Math.abs(i*U)+Math.abs(n*B),M=mr(e.stops,I,e.repeating);if(!M)return;let v=$=>i/2+U*I*($-.5),A=$=>n/2-B*I*($-.5),b=t.createLinearGradient(v(M.from),A(M.from),v(M.to),A(M.to));for(let[$,G]of M.stops)b.addColorStop($,G);t.fillStyle=b,t.fillRect(0,0,i,n);return}let[a,l]=za(e.at,i,n),c=[Math.abs(a),Math.abs(i-a)],o=[Math.abs(l),Math.abs(n-l)],f=e.extent.startsWith("closest")?Math.min:Math.max,u=f(...c),d=f(...o);if(e.size.length?(u=Gt(e.size[0],i),d=e.size[1]?Gt(e.size[1],n):u):e.circle?u=d=e.extent.endsWith("corner")?Math.hypot(u,d):f(u,d):e.extent.endsWith("corner")&&(u*=Math.SQRT2,d*=Math.SQRT2),u<.01||d<.01)return;let w=mr(e.stops,u,e.repeating,Math.hypot(Math.max(...c)/u,Math.max(...o)/d));if(!w)return;let T=Math.max(0,u*w.from),E=t.createRadialGradient(0,0,T,0,0,Math.max(u*w.to,T+.001));for(let[F,U]of w.stops)E.addColorStop(F,U);t.save(),t.translate(a,l),t.scale(1,d/u),t.fillStyle=E,t.fillRect(-a,-l*u/d,i,n*u/d),t.restore()}function Do(t,e,i,n,a){let l=Bo(e),c=yt(e.backgroundSize,","),o=yt(e.backgroundPosition,","),f=yt(e.backgroundRepeat,",");for(let u=l.length-1;u>=0;u--){let d=l[u];if(!d)continue;let w=null,T=i.w,E=i.h;if(d.kind==="url"){if(w=hr(d.src),!Ua(w,a)||!Ot(w))continue;T=w.naturalWidth,E=w.naturalHeight}let F=c[u%c.length]??"auto";if(F==="cover"||F==="contain"){let _=(F==="cover"?Math.max:Math.min)(i.w/T,i.h/E);T*=_,E*=_}else{let[_="auto",J="auto"]=yt(F," "),he=T/E;_!=="auto"&&(T=Gt(_,i.w)),J!=="auto"&&(E=Gt(J,i.h)),w&&_!=="auto"&&J==="auto"&&(E=T/he),w&&_==="auto"&&J!=="auto"&&(T=E*he)}if(!(T>=.5&&E>=.5))continue;let[U,B]=za(o[u%o.length]??"0% 0%",i.w-T,i.h-E),I=f[u%f.length]??"repeat",[M,v=M]=I.split(" "),A=I!=="repeat-y"&&M!=="no-repeat",b=I!=="repeat-x"&&v!=="no-repeat",$=i.x+U,G=i.y+B,X=A?Math.floor((n.x-$)/T):0,V=A?Math.floor((n.x+n.w-$-.01)/T):0,oe=b?Math.floor((n.y-G)/E):0,we=b?Math.floor((n.y+n.h-G-.01)/E):0;if(!((V-X+1)*(we-oe+1)>400))try{for(let _=oe;_<=we;_++)for(let J=X;J<=V;J++)t.save(),t.translate($+J*T,G+_*E),w?t.drawImage(w,0,0,T,E):Lo(t,d,T,E),t.restore()}catch{t.restore()}}}function zo(t,e,i,n,a,l,c,o){let f=e.textContent??"",u=f.replace(/\s+/g," ").trim();if(!u)return;o.selectNodeContents(e);let d=[...o.getClientRects()].filter(v=>v.width>.5);if(!d.some(c))return;let w=i.textTransform;w==="uppercase"?u=u.toLocaleUpperCase(l):w==="lowercase"?u=u.toLocaleLowerCase(l):w==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(v,A,b)=>A+b.toUpperCase()));let T=i.direction==="rtl";t.font=`${i.fontStyle} ${i.fontWeight} ${i.fontSize} ${i.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=i.letterSpacing==="normal"?"0px":i.letterSpacing),t.direction=T?"rtl":"ltr",t.textAlign="left",t.fillStyle=i.color,t.textBaseline="alphabetic";let E=t.measureText("Hgİş"),F=E.fontBoundingBoxAscent,U=E.fontBoundingBoxDescent,B=t.measureText(" ").width,I=u.split(" "),M=0;d.forEach((v,A)=>{let b="";if(A===d.length-1)b=I.slice(M).join(" ");else for(;M<I.length;){let X=b?`${b} ${I[M]}`:I[M];if(b&&t.measureText(X).width>v.width+1)break;b=X,M++}if(!b||!c(v))return;let $=A===0&&!T&&/^\s/.test(f)&&v.width-t.measureText(b).width>B*.5?B:0,G=v.top-a+(v.height-(F+U))/2+F;t.fillText(b,v.left-n+$,G)})}function Uo(t,e,i,n){let a=t.getTransform(),l=a.a,c=a.d,o=Math.max(0,Math.floor(e.x*l+a.e)),f=Math.max(0,Math.floor(e.y*c+a.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+a.e))-o,d=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*c+a.f))-f;if(u<1||d<1)return;let w=Math.ceil(n*l*3);pt??(pt=document.createElement("canvas")),pt.width=u+2*w,pt.height=d+2*w;let T=pt.getContext("2d");T&&(T.imageSmoothingEnabled=!1,T.drawImage(t.canvas,o,f,u,d,w,w,u,d),T.drawImage(pt,w,w,1,d,0,w,w,d),T.drawImage(pt,w+u-1,w,1,d,w+u,w,w,d),T.drawImage(pt,0,w,u+2*w,1,0,0,u+2*w,w),T.drawImage(pt,0,w+d-1,u+2*w,1,0,w+d,u+2*w,w),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,i),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(o,f,u,d),t.filter=`blur(${n*l}px)`,t.drawImage(pt,o-w,f-w),t.restore())}function No(t,e){let i=t.position!=="static",n=(i||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return n?[n<0?0:3,n]:[i||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function _o(t,e){if(!t||t==="none")return null;let i=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(i){let U=new Path2D;return U.addPath(new Path2D(i[1]),new DOMMatrix().translate(e.x,e.y)),U}let n=/^inset\((.*)\)$/s.exec(t);if(!n)return null;let[a,l=""]=n[1].split(/\s+round\s+/),c=(U,B)=>U.endsWith("%")?parseFloat(U)/100*B:parseFloat(U)||0,o=a.trim().split(/\s+/),f=c(o[0],e.h),u=c(o[1]??o[0],e.w),d=c(o[2]??o[0],e.h),w=c(o[3]??o[1]??o[0],e.w),T=Math.max(0,e.w-w-u),E=Math.max(0,e.h-f-d),F=new Path2D;return F.roundRect(e.x+w,e.y+f,T,E,Math.min(l?c(l.trim().split(/\s+/)[0],Math.min(T,E)):0,T/2,E/2)),F}function Io(t){if(Xa?.of===t)return Xa.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Xa={of:t,is:e},e}function pr(t,e,i){let{origin:n,region:a,pinnedIn:l,skip:c,onStale:o,cacheKey:f=document.documentElement.className,found:u}=i,d=n.left,w=n.top,T=[],E=M=>!a||M.right>a.left&&M.left<a.right&&M.bottom>a.top&&M.top<a.bottom,F=Io(document.documentElement.lang),U=document.createRange(),B=(M,v,A=!1,b=getComputedStyle(M),$)=>{if(c?.(M)||b.display==="none"||b.visibility==="hidden")return;let G=v*Number(b.opacity);if(G<.01)return;if(!A&&M!==e&&(b.position==="fixed"||b.position==="sticky")){T.push({element:M,opacity:v}),u?.pinned.push(M);return}let X=()=>{let _=/flex|grid/.test(b.display),J=[];if(b.contentVisibility==="hidden")return;let he=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let Z of M.childNodes){if(he!==void 0&&Z!==he)continue;if(!(Z instanceof Element)){J.push({node:Z,childStyle:null,layer:1,z:0});continue}let W=getComputedStyle(Z),ie;if(W.position!=="fixed"&&W.position!=="sticky"&&W.display!=="contents"&&(ie=Z.getBoundingClientRect(),Wa(ie)||!E(ie)))continue;let[ve,O]=No(W,_);J.push({node:Z,childStyle:W,layer:ve,z:O,rect:ie})}J.sort((Z,W)=>Z.layer-W.layer||Z.z-W.z);for(let{node:Z,childStyle:W,rect:ie}of J)W?B(Z,G,!1,W,ie):Z.nodeType===Node.TEXT_NODE&&(t.globalAlpha=G,zo(t,Z,b,d,w,F,E,U))};if(b.display==="contents"){X();return}let V=$??M.getBoundingClientRect();if(Wa(V)||!E(V))return;if(u){if(A)u.touched=!0;else if(!u.loose){let _=M.style;u.loose=b.animationName!=="none"||b.backgroundImage!=="none"&&b.backgroundAttachment.includes("fixed")||!!_&&!!(_.transform||_.translate||_.rotate||_.scale)}}let oe={x:V.left-d,y:V.top-w,w:V.width,h:V.height},we=_o(b.clipPath,oe);we&&(t.save(),t.clip(we));try{I(M,b,V,oe,G,X)}finally{we&&t.restore()}},I=(M,v,A,b,$,G)=>{let X=Math.min(parseFloat(v.borderTopLeftRadius)||0,A.width/2,A.height/2),V=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);V&&Uo(t,b,X,Number(V[1])),t.globalAlpha=$;let oe=v.backgroundClip!=="text";if(oe&&$t(v.backgroundColor)&&(t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,X),t.fillStyle=v.backgroundColor,t.fill()),oe&&v.backgroundImage!=="none"){let _={...b};a&&(_.x=Math.max(b.x,a.left-d),_.y=Math.max(b.y,a.top-w),_.w=Math.min(b.x+b.w,a.right-d)-_.x,_.h=Math.min(b.y+b.h,a.bottom-w)-_.y);let J=v.backgroundAttachment.includes("fixed")?{x:-d,y:-w,w:innerWidth,h:innerHeight}:b;t.save(),t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,X),t.clip(),Do(t,v,J,_,o),t.restore()}if(v.borderWidth!=="0px"){let _=xr.map(ne=>({width:parseFloat(v[`border${ne}Width`])||0,line:v[`border${ne}Style`],color:v[`border${ne}Color`]})),[J,he,Z,W]=_.map(ne=>ne.width),ie=_.every(ne=>ne.width===J&&ne.line===_[0].line&&ne.color===_[0].color),ve=[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]],O=[[b.x+W,b.y+J],[b.x+b.w-he,b.y+J],[b.x+b.w-he,b.y+b.h-Z],[b.x+W,b.y+b.h-Z]];_.forEach(({width:ne,line:ge,color:Le},L)=>{if(!(!(ne>0)||ge==="none"||!$t(Le)||ie&&L>0)){if(t.save(),t.beginPath(),ie)t.roundRect(b.x+ne/2,b.y+ne/2,b.w-ne,b.h-ne,Math.max(0,X-ne/2));else{let[ee,fe,x,ae]=[ve[L],ve[(L+1)%4],O[(L+1)%4],O[L]];X>0&&(t.roundRect(b.x,b.y,b.w,b.h,X),t.clip(),t.beginPath());for(let[De,me]of[Ft(ee,ae),Ft(fe,x),Ft(x,fe),Ft(ae,ee)])t.lineTo(De,me);t.clip(),t.beginPath();let Me=[(ee[0]+ae[0])/2,(ee[1]+ae[1])/2],ce=[(fe[0]+x[0])/2,(fe[1]+x[1])/2];t.moveTo(...Ft(Me,ce)),t.lineTo(...Ft(ce,Me))}t.lineWidth=ne,t.strokeStyle=Le,t.setLineDash(ge==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}if(M instanceof SVGSVGElement){Fo(t,M,v.color,b,o,f);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&Ot(M)&&t.drawImage(M,b.x,b.y,b.w,b.h);return}if(M instanceof HTMLImageElement){let _=M.currentSrc||M.src;if(!_)return;let J=M.complete&&M.naturalWidth&&Ot(M,_)?M:hr(_);Ua(J,o)&&Ot(J,_)&&dr(t,J,J.naturalWidth,J.naturalHeight,b,X,v);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&Ot(M,M.currentSrc)&&dr(t,M,M.videoWidth,M.videoHeight,b,X,v);return}let we=M!==e&&v.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;we&&(t.save(),t.beginPath(),t.roundRect(b.x,b.y,b.w,b.h,X),t.clip()),G(),we&&t.restore()};B(e,1);for(let M=0;M<T.length;M++){if(l){let v=T[M].element.getBoundingClientRect();if(!(v.right>l.left&&v.left<l.right&&v.bottom>l.top&&v.top<l.bottom))continue}B(T[M].element,T[M].opacity,!0)}t.globalAlpha=1}var $t,Gt,Na,ma,gr,Jt,_a,Ia,Qt,pt,xr,Ft,Wa,Xa,wr=Wt(()=>{"use strict";$t=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t),Gt=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0,Na=new WeakMap,ma=new WeakMap,gr=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Jt=new Map,_a=new WeakMap,Ia=!1,Qt=new Map,xr=["Top","Right","Bottom","Left"],Ft=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Wa=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1});function Zt(t,e,{omega:i,zeta:n},a){let l=t.x-e;if(n>.9995){let f=t.v+i*l,u=Math.exp(-i*a);t.x=e+(l+f*a)*u,t.v=(t.v-i*f*a)*u}else{let f=i*Math.sqrt(1-n*n),u=(t.v+n*i*l)/f,d=Math.exp(-n*i*a),w=Math.cos(f*a),T=Math.sin(f*a),E=(l*w+u*T)*d;t.x=e+E,t.v=d*f*(u*w-l*T)-n*i*E}let c=Math.max(1,Math.abs(e)),o=Math.abs(t.x-e)<5e-4*c&&Math.abs(t.v)<.005*c;return o&&(t.x=e,t.v=0),!o}function Wo(t){return dt.on?Math.min(Math.max(dt.reach*t,dt.reachMin),Math.max(dt.reachMin,dt.reachMax)):0}function vr(t,e,i=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*i/e+1)):0}function br(t){for(let e=t;e;e=e.parentElement){let i=getComputedStyle(e).backgroundColor;if(Mr(i))return i}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}function Xo(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let i=(r,s)=>{let g=e.createShader(r);return g?(e.shaderSource(g,s),e.compileShader(g),g):null},n=i(e.VERTEX_SHADER,Rr),a=i(e.FRAGMENT_SHADER,Er),l=e.createProgram();if(!n||!a||!l)return null;if(e.attachShader(l,n),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let r of[n,a])e.getShaderParameter(r,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(r));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let c=e.getAttribLocation(l,"a");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);let o=()=>{let r=document.createElement("canvas");return{canvas:r,ctx:r.getContext("2d")}},f=r=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},u=r=>{let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),f(r),r&&e.generateMipmap(e.TEXTURE_2D),s},d=o(),w=(r,s,g,p)=>{let h=s.width,m=s.height;if(!r.tex||r.w!==h||r.h!==m?(r.tex&&e.deleteTexture(r.tex),r.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,r.tex),f(g),e.texStorage2D(e.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(h,m)))+1:1,e.RGBA8,h,m),r.w=h,r.h=m,p=null):e.bindTexture(e.TEXTURE_2D,r.tex),p&&d.ctx){let y=Math.min(h,Math.max(d.canvas.width,p.w)),k=Math.min(m,Math.max(d.canvas.height,p.h));(d.canvas.width!==y||d.canvas.height!==k)&&(d.canvas.width=y,d.canvas.height=k),p={x:Math.min(p.x,h-y),y:Math.min(p.y,m-k),w:y,h:k};let S=d.ctx;S.globalCompositeOperation="copy",S.imageSmoothingEnabled=!1,S.drawImage(s,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,m-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,d.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,s);return g&&e.generateMipmap(e.TEXTURE_2D),p??null},T=o(),E=o();if(!T.ctx||!E.ctx)return null;let F=12,U=new Map,B=0,I=(r,s)=>{let g=o();return g.canvas.width=r,g.canvas.height=s,g},M=(r,s,g,p)=>{let h=`${r}x${s}|${g}x${p}`,m=U.get(h);if(!m){if(U.size>=F){let y="",k=1/0;for(let[D,R]of U)R.used<k&&([y,k]=[D,R.used]);let S=U.get(y);for(let D of S?[S.back,S.front]:[])D&&(D.canvas.width=D.canvas.height=0);U.delete(y)}U.set(h,m={back:I(r,s),front:null,used:0})}return g&&!m.front&&(m.front=I(g,p)),m.used=++B,m},v={most:2},A=(r,s)=>{let g=r.refraction;if(!g||r.blob?.material||N(g.blurMix??1)<1)return 0;let p=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,r.tune?.frostEdge??1))*s;return p>0?N(Math.floor(Math.log2(p*.8)-.5),0,v.most):0},b=new Map,$=o();if(!$.ctx)return null;let G=[],X=new Map,V=.5,oe=400,we=2e3,_=!1,J=!1,he={back:u(!0),front:u(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,he.front),e.activeTexture(e.TEXTURE0);let Z=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(l,"uBack"),0),e.uniform1i(e.getUniformLocation(l,"uFront"),1),e.uniform1i(e.getUniformLocation(l,"uAround"),2);let W={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(l,"uFrostPic"),3);let ie=e.getUniformLocation(l,"uFrostPass"),ve=0,O={tex:null,fbo:null,w:0,h:0,broken:!1},ne=(r,s)=>{if(O.broken)return!1;if(O.tex&&O.w>=r&&O.h>=s)return!0;let g=Math.max(O.w,r),p=Math.max(O.h,s);return O.tex&&e.deleteTexture(O.tex),O.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,O.tex),f(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,p),O.fbo??(O.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,O.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O.tex,0),O.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),O.w=g,O.h=p,!O.broken},ge=new Map,Le=r=>(ge.has(r)||ge.set(r,e.getUniformLocation(l,r)),ge.get(r)??null),L=[],ee=[],fe=[],x=(r,s,g,p,h)=>{ee.push(r),fe.push(g===void 0?1:p===void 0?2:h===void 0?3:4),L.push(s,g??0,p??0,h??0)},ae=new Map,Me=()=>{for(let r=0;r<ee.length;r++){let s=r*4,g=L[s],p=L[s+1],h=L[s+2],m=L[s+3],y=ae.get(ee[r]);if(y&&y[0]===g&&y[1]===p&&y[2]===h&&y[3]===m)continue;y?[y[0],y[1],y[2],y[3]]=[g,p,h,m]:ae.set(ee[r],y=[g,p,h,m]);let k=Le(ee[r]);fe[r]===1?e.uniform1f(k,g):fe[r]===2?e.uniform2f(k,g,p):fe[r]===3?e.uniform3f(k,g,p,h):e.uniform4f(k,g,p,h,m)}},ce=new WeakMap,De=new Set,me=window.matchMedia("(prefers-reduced-motion: reduce)"),He=!1,Qe=document.createElement("canvas");Qe.width=Qe.height=1;let rt=Qe.getContext("2d",{willReadFrequently:!0}),Rt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ct=new Map,Dt=r=>{if(!rt)return[1,1,1,1];let s=Rt.test(r)&&!/currentcolor/i.test(r),g=s?ct.get(r):void 0;if(g)return[g[0],g[1],g[2],g[3]];let p=document.createElement("span");p.style.color=r,document.body.appendChild(p);let h=getComputedStyle(p).color;p.remove(),rt.clearRect(0,0,1,1),rt.fillStyle=h,rt.fillRect(0,0,1,1);let[m,y,k,S]=rt.getImageData(0,0,1,1).data;return s&&(ct.size>400&&ct.clear(),ct.set(r,[m/255,y/255,k/255,S/255])),[m/255,y/255,k/255,S/255]},se={x:0,y:0,active:!1,moved:!1,mix:0},xe={x:0,y:0,over:null,id:-1},Oe=new Map,ze=!1,Ne=r=>r.canvas.parentElement,xt=r=>!!r.blob&&Math.abs(xe.x-(r.sx-r.bodyX+r.blob.x))<=r.blob.hx&&Math.abs(xe.y-(r.sy+r.blob.y))<=r.blob.hy,Ze=(r,s)=>{if((Math.abs(xe.x-s.sx)>s.hx||Math.abs(xe.y-s.sy)>s.hy)&&!xt(s))return!1;if(s.free)return!0;let g=Ne(r);return!!g&&xe.over instanceof Node&&g.contains(xe.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},mt=r=>{let s=Ne(r);for(let[g,p]of Oe){let h=Ne(g);if(g!==r&&!p.free&&g.visible&&s&&h&&h!==s&&s.contains(h)&&Ze(g,p))return!1}return!0},lt=(r,s,g)=>{let p=Oe.get(r);if(!p)return!1;let h=p.press||p.key,m=Ie.on&&h?Ie.press:0;if(g){let y=p.glow.x!==m;return p.glow.x=m,p.glow.v=0,y}return Zt(p.glow,m,h?{omega:2*Math.PI/Math.max(Ie.rise,.01),zeta:N(1-Ie.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ie.fade,.01),zeta:1},s)},ot=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Ue=new Map,it=(r,s=!1)=>{if(s)return{...it(r),...yr};if(r<=0)return Ht;if(r>=1)return pa;let g={...Ht};for(let p of Object.keys(g))g[p]=Ga(Ht[p],pa[p],r);return g},$e=(r,s,g,p,h,m=!1,y=!1)=>{let k=Ne(r);if(!k)return null;let S=Ue.get(r);S||Ue.set(r,S={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let D=k.getBoundingClientRect();S.glow.x<.08&&(S.spread.x=S.spread.v=0),S.x=s===void 0?0:N(s-(D.left+D.width/2),-D.width/2,D.width/2),S.y=g===void 0?0:N(g-(D.top+D.height/2),-D.height/2,D.height/2),S.choice=!!p,S.halo=m,S.brief=y,S.height=(p??h??k).offsetHeight,S.small=p?0:1-ea(2,2.4,(h??k).offsetWidth/Math.max(S.height,1));let R=it(S.small,S.brief);return S.level=Math.min(Math.max(S.glow.x,0)+(p?R.select:1),R.stack),S.hold=R.hold,Ae(),S},Et=(r,s,g)=>{let p=Ue.get(r);if(!p)return!1;if(g){let D=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,D}let h=p.by!==-1||p.key||p.hold>0,m=p.hold>0;p.hold=Math.max(0,p.hold-s);let y=it(p.small,p.brief),k=Zt(p.glow,h?p.level:0,{omega:h?y.riseSpeed:y.fadeSpeed,zeta:1},s),S=Zt(p.spread,h||p.glow.x>.004?1:0,{omega:y.spreadSpeed,zeta:1},s);return m||k||S&&p.glow.x>.004},gt=r=>{let s=Ue.get(r);if(!s||s.glow.x<=.004)return;let g=it(s.small,s.brief),p=Math.max(.5,r.grow??1),h=N(s.spread.x),m=s.choice?g.selectReach+g.selectSpread*h:g.reach+g.spread*h;return{x:s.x/p,y:s.y/p,r:s.height*m,amount:Math.max(0,s.glow.x)*g.amount,blob:1,halo:s.halo?{around:"body",amount:g.halo}:void 0}},qe=new Map,zt=r=>{let s=qe.get(r);return s||qe.set(r,s={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),s},St=(r,s)=>{let g=r.getBoundingClientRect();return{x:g.left+g.width/2-s.x.x,y:g.top+g.height/2-s.y.x}},kt=(r,s)=>{s.by=null,r.held=!1},jt=(r,s,g)=>{let p=qe.get(r);if(!p&&r.grow===void 0)return!1;let h=Ne(r);if(!h)return!1;let m=p??zt(r);m.by&&(r.pull!==!0||!ye.on)&&kt(r,m);let y=1,k=1,S=!1;if(g)m.x.x=m.x.v=m.y.x=m.y.v=m.driftX=m.driftY=0;else if(m.by||m.x.x!==0||m.y.x!==0||m.x.v!==0||m.y.v!==0||m.driftX!==0||m.driftY!==0){let Ge=Math.max(h.offsetWidth,1),_e=Math.max(h.offsetHeight,1),Fe=Math.max(Ge,_e),Pe=Fe<=ye.smallUntil,st=0,At=0,ue=m.by;if(ue){let Be=St(h,m),Vt=Pe?ue.nowX-ue.x-(Be.x-ue.cx):ue.nowX-N(ue.nowX,Be.x-Ge/2,Be.x+Ge/2),Se=Pe?ue.nowY-ue.y-(Be.y-ue.cy):ue.nowY-N(ue.nowY,Be.y-_e/2,Be.y+_e/2),nt=Pe?ye.smallReach+ye.smallReachPerPx*Fe:Math.min(ye.reachMax,ye.reach+ye.reachPerPx*Fe);st=vr(Vt,nt,ye.resistance),At=vr(Se,nt,ye.resistance),s>0&&(m.driftX+=((Be.x-ue.lastX)/s-m.driftX)*Math.min(1,s*ye.driftIn),m.driftY+=((Be.y-ue.lastY)/s-m.driftY)*Math.min(1,s*ye.driftIn)),ue.lastX=Be.x,ue.lastY=Be.y}else m.driftX=Math.abs(m.driftX)<1?0:m.driftX*Math.exp(-s*ye.driftOut),m.driftY=Math.abs(m.driftY)<1?0:m.driftY*Math.exp(-s*ye.driftOut);let ut=ue?{omega:2*Math.PI/(ye.follow+ye.followPerPx*ue.size),zeta:1}:{omega:2*Math.PI/ye.release,zeta:1-ye.releaseBounce},Pa=Zt(m.x,st,ut,s),_t=Zt(m.y,At,ut,s),Ba=Pe?ye.smallStretchMax:ye.stretchMax,ha=(Be,Vt,Se)=>Math.min(Ba,ye.stretch*Math.abs(Be.x)/Vt+ye.stretchPerSpeed*Math.abs(Be.v)+ye.stretchPerDrift*Math.abs(Se)),da=ha(m.x,Ge,m.driftX),fa=ha(m.y,_e,m.driftY);y=(1+da)/Math.sqrt(1+fa),k=(1+fa)/Math.sqrt(1+da),S=!!ue||Pa||_t||m.driftX!==0||m.driftY!==0}let D=Math.abs(m.x.x)>.01||Math.abs(m.y.x)>.01,R=`${m.x.x.toFixed(3)}px`,j=`${m.y.x.toFixed(3)}px`,H=D?m.own?`calc(${m.own[0]} + ${R}) calc(${m.own[1]??"0px"} + ${j})`:`${R} ${j}`:"",z=r.grow??1,de=Math.abs(y-1)<1e-4&&Math.abs(k-1)<1e-4,Ce=de?z===1?"":z.toFixed(4):`${(z*y).toFixed(5)} ${(z*k).toFixed(5)}`;(H!==m.moved||Ce!==m.scaled)&&(S=!0),H!==m.moved&&(h.style.translate=m.moved=H),Ce!==m.scaled&&(h.style.scale=m.scaled=Ce);let Te=r.pulled??(r.pulled={x:0,y:0,sx:1,sy:1});return Te.x=D?m.x.x:0,Te.y=D?m.y.x:0,Te.sx=de?1:y,Te.sy=de?1:k,S},C=r=>{let s=se.x-r.screenX,g=se.y-r.screenY,p=Math.hypot(s,g),h=r.cursorLight?se.mix:0;return{aim:h>0&&p>.5?Math.round(Math.atan2(g,s)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},Y=(r,s)=>{let g=Ie.on&&s.pointerLight!==!1?N(r.glow.x):0;if(g<=0)return null;let p=.2126*s.surface[0]+.7152*s.surface[1]+.0722*s.surface[2],h=r.onBlob&&r.blob?Math.max(r.blob.hx,r.blob.hy):Math.max(s.hx,s.hy),m=N(Ie.size*2*h,Ie.sizeMin,Math.max(Ie.sizeMin,Ie.sizeMax));return[r.x,r.y,m,g*N(Ga(Ie.strengthDark,Ie.strength,ea(.25,.6,p)))]},K=4,re=Array.from({length:K},(r,s)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${s}]`)),be=Array.from({length:K},(r,s)=>`uNearPair[${s}]`),pe=re[0].length*4+2,te=r=>r.refraction?r.strength*Math.max(0,r.tune?.mirror??1)*N((1-r.refraction.frost)/.4):0,q=r=>{let s=r.reflection?N(r.reflection.height*le.reach,le.reachMin,Math.max(le.reachMin,le.reachMax)):0;return{deep:Math.max(.01,le.depth)*Math.max(1,Math.min(r.hx,r.hy,s||1/0)),reach:te(r)>0&&r.reflection?s:0,soft:Math.max(0,le.soft)*s}},Q=new Map,Ee=new Set,Ve=!1,Ut=(r,s)=>{let g=Ne(r);if(!g||!s||s.width<2||s.height<2)return null;let p=s.scale&&s.scale>0?s.scale:1,h=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)),m=s.refraction?(s.band??0)*s.unit:0;return{v:r,m:s,host:g,g:p,sx:s.screenX,sy:s.screenY,x:s.screenX+s.bodyX*p,y:s.screenY,hx:Math.max(s.hx,.5*s.unit)*p,hy:Math.max(s.hy,.5*s.unit)*p,r:h*p,fr:Math.min(Math.max(h,m),Math.max(0,Math.min(s.hx,s.hy)-.5))*p,rest:Tr*s.unit*p,du:s.unit*p}},Nt=(r,s,g,p,h)=>{let m=1/r.du,y=s.m,k=y.refraction,S=y.border?Math.max(0,y.borderWidth??1):0,D=y.border??y.color;h.push((s.x-r.sx)*m,(s.y-r.sy)*m,s.hx*m,s.hy*m),h.push(s.r*m,s.fr*m,Math.max(g*m,.001),Math.max(y.bevel,2)*s.du*m),h.push(y.color[0],y.color[1],y.color[2],k?N(k.frost):0),h.push(D[0],D[1],D[2],S>0?N(y.borderAlpha??1):0),h.push((k?.refract??0)*s.du*m,k?1:0,S*s.g*m,C(y).aim),h.push(y.shadow*y.strength,y.shadowSoftness*s.du*m,y.shadowOffset*s.du*m,s.du*m);let R=q(y),j=te(r.m);h.push(R.deep*s.g*m,R.reach*s.g*m,R.soft*s.g*m,j>0?te(y)/j:0);let H=y.glow??gt(s.v);H?h.push((s.sx+H.x*s.g-r.sx)*m,(s.sy+H.y*s.g-r.sy)*m,H.r*s.g*m,Math.max(0,H.amount)):h.push(0,0,1,0);let z=Oe.get(s.v),de=z?Y(z,y):null;de?h.push((s.sx+de[0]*s.g-r.sx)*m,(s.sy+de[1]*s.g-r.sy)*m,de[2]*s.g*m,de[3]):h.push(0,0,1,0),h.push(r.host.compareDocumentPosition(s.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,p)},Ta=r=>{let s=[],g=new Set;for(let y of De){if(y.button!==!0||!y.visible)continue;g.add(y);let k=r.get(y);k===void 0&&r.set(y,k=y.lens(!1));let S=Ut(y,k);S&&s.push(S)}Ee=g;let p=new Set,h=new Set,m=new Set;for(let y of s){let k=[];for(let H of s){if(H===y||y.host.contains(H.host)||H.host.contains(y.host))continue;let z=Wo(Math.min(y.rest,H.rest));if(z<=0)continue;let de=Math.max(Math.abs(H.x-y.x)-y.hx-H.hx,Math.abs(H.y-y.y)-y.hy-H.hy),Ce=z*(1-ea(.5,1,de/z));Ce>.05&&k.push({b:H,gap:de,k:Ce,join:(1-ea(z/4,z/2,de))*N(dt.light)})}k.sort((H,z)=>H.gap-z.gap);let S=[],D=[];for(let{b:H,k:z,join:de}of k.slice(0,K))Nt(y,H,z,de,S),D.push(H.host);let R=Q.get(y.v);((R?.length??0)!==S.length||S.some((H,z)=>H!==R[z]))&&p.add(y.v),S.length?(Q.set(y.v,S),m.add(y.v)):Q.delete(y.v);let j=y.v.near??[];(j.length!==D.length||D.some(H=>!j.includes(H)))&&(y.v.near=D.length?D:void 0,h.add(y.v))}for(let y of[...Q.keys()])m.has(y)||(Q.delete(y),p.add(y));return{changed:p,regrouped:h}},la={grain:32,most:.85},Ra=(r,s,g,p,h,m)=>{let y=s.refraction;if(!y?.part||m||(y.blur??0)>0||(y.radial??0)>0||y.bezel&&y.bezel.depth>0||y.magnify<=-1||s.blob||s.droplet&&s.droplet.r>0||s.droplets?.length||r.button===!0&&dt.on&&Q.get(r)?.length)return null;let k=s.unit,S=y.magnify>=0?1:1/(1+y.magnify),D=Math.max(s.hx,k/2)+2,R=Math.max(s.hy,k/2)+2,j=Math.abs(y.refract)*(1+.35*Math.abs(y.dispersion))*k,H=Math.max(y.blurCenter,y.blurEdge)+Math.log2(Math.max(k*g/2.27,.001)),z=2**(Math.ceil(Math.max(H,0))+2)+4,de=(Fe,Pe,st)=>{let At=Math.max(0,Math.floor(N(Fe*g,0,st)-z)),ue=Math.min(st,Math.ceil(N(Pe*g,0,st)+z)),ut=Math.min(st,Math.ceil((ue-At)/la.grain)*la.grain);return[Math.max(0,Math.min(At,st-ut)),ut]},[Ce,Te]=de(s.cx+Math.min(0,S*(s.bodyX-D))-j,s.cx+Math.max(0,S*(s.bodyX+D))+j,p),[Ge,_e]=de(s.cy-S*R-j,s.cy+S*R+j,h);return Te*_e<la.most*p*h?{x:Ce,y:Ge,w:Te,h:_e}:null},Ea=(r,s)=>!r||!!s&&r.x<=s.x&&r.y<=s.y&&r.x+r.w>=s.x+s.w&&r.y+r.h>=s.y+s.h,sa={pad:3,most:.85},Ri=(r,s,g,p,h,m)=>{if(h||m||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length)return null;let y=r.unit,k=Math.max(r.hx/y,.5),S=Math.max(r.hy/y,.5),D=k,R=S,j=S;if(r.shadow*r.strength>0){let Fe=r.shadowSoftness,Pe=r.shadowOffset;if(!(Fe>0)||!Number.isFinite(Pe))return null;D=k+1.5*Fe,R=S+Math.max(0,Fe-Pe,1.5*Fe-1.6*Pe),j=S+Math.max(0,Fe+Pe,1.5*Fe+1.6*Pe)}let H=y*s,z=(r.cx+r.bodyX)/y,de=r.cy/y,Ce=Math.max(0,Math.floor((z-D)*H)-sa.pad),Te=Math.min(g,Math.ceil((z+D)*H)+sa.pad),Ge=Math.max(0,Math.floor((de-R)*H)-sa.pad),_e=Math.min(p,Math.ceil((de+j)*H)+sa.pad);return Te>Ce&&_e>Ge&&(Te-Ce)*(_e-Ge)<sa.most*g*p?{x:Ce,y:Ge,w:Te-Ce,h:_e-Ge}:null},ir=(r,s,g,p)=>{let h=p!==void 0?p:r.lens(s),m=ce.get(r);if(m||ce.set(r,m={sent:[],box:""}),!h||h.width<2||h.height<2){r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height),m.sent.length=0;return}let y=`${h.left}|${h.top}|${h.width}|${h.height}`;if(y!==m.box){m.box=y;let P=r.canvas.style;P.left=`${h.left}px`,P.top=`${h.top}px`,P.width=`${h.width}px`,P.height=`${h.height}px`}let k=Math.min(window.devicePixelRatio||1,2),S=Math.max(2,Math.round(h.width*k)),D=Math.max(2,Math.round(h.height*k));(r.canvas.width!==S||r.canvas.height!==D)&&(r.canvas.width=S,r.canvas.height=D,m.sent.length=0);let R=h.unit,j=h.refraction,H=!0,z,de,Ce=!!j&&j.paint.length>1,Te=A(h,k),Ge=j?.part?Ra(r,h,k,S,D,Te):null;if(j){z=b.get(r),z||b.set(r,z={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let P=performance.now(),Ye=z.w===S&&z.h===D&&z.skip===Te,Ke=Ea(z.held,Ge);if(H=!g&&Ye&&Ke&&P-z.at<Z,!H){let et=Te?Math.max(2,Math.ceil(S/2**Te)):S,bt=Te?Math.max(2,Math.ceil(D/2**Te)):D,je=M(et,bt,Ce?S:0,Ce?D:0);je.back.ctx.setTransform(1,0,0,1,0,0),je.back.ctx.clearRect(0,0,et,bt),Te?je.back.ctx.setTransform(et/h.width,0,0,bt/h.height,0,0):je.back.ctx.setTransform(k,0,0,k,0,0),Ce&&je.front&&(je.front.ctx.setTransform(1,0,0,1,0,0),je.front.ctx.clearRect(0,0,S,D),je.front.ctx.setTransform(k,0,0,k,0,0)),H=j.paint(je.back.ctx,(je.front??E).ctx)===!1&&Ye&&Ke,H||(de=je,z.w=S,z.h=D,z.skip=Te,z.at=P)}}L.length=ee.length=fe.length=0;let _e=j?N((1-j.frost)/.4):0,Fe=h.strength*Math.max(0,h.tune?.mirror??1)*_e,Pe=Fe>.001?h.reflection:void 0;if(s&&h.reflection&&!Pe){let P=X.get(r);P&&(P.due=!0)}let st;if(Pe){let P=X.get(r);P||X.set(r,P={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let Ye=P,Ke=N(Pe.height*le.reach,le.reachMin,Math.max(le.reachMin,le.reachMax)),et=Math.max(2,Math.ceil((h.width+2*Ke)*V)),bt=Math.max(2,Math.ceil((h.height+2*Ke)*V)),je=performance.now();if((s||Pe.live&&g||P.w!==et||P.h!==bt||P.reach!==Ke)&&(P.due=!0),P.due&&P.w&&_&&!Pe.live&&je-P.at<we)P.busy=!0;else if(P.due&&P.w&&je-P.at<oe)P.timer||(P.timer=window.setTimeout(()=>{Ye.timer=0,X.get(r)===Ye&&(r.repaint=!0,Ae())},oe-(je-P.at)));else if(P.due){P.due=!1,($.canvas.width!==et||$.canvas.height!==bt)&&($.canvas.width=et,$.canvas.height=bt);let Da=$.ctx;Da.setTransform(1,0,0,1,0,0),Da.clearRect(0,0,et,bt),Da.setTransform(V,0,0,V,Ke*V,Ke*V),Pe.paint(Da,Ke),st=P,P.w=et,P.h=bt,P.at=je,P.left=h.left,P.top=h.top,P.reach=Ke,G.push(P),H=!1}x("uAroundBox",(P.left-h.left-P.reach)/R,(P.top-h.top-P.reach)/R,P.w/V/R,P.h/V/R),x("uAroundScale",V*R),x("uReach",Ke/R)}else x("uAroundBox",0,0,1,1),x("uAroundScale",1),x("uReach",0);x("uTextured",j?1:0),x("uRefract",j?.refract??0),x("uMag",j?.magnify??0),x("uDisp",j?.dispersion??0),x("uBlurCenter",j?.blurCenter??0),x("uBlurEdge",j?.blurEdge??0),x("uBlurShift",Math.log2(Math.max(R*k/2.27,.001))),x("uFrost",j?.frost??0),x("uBackSkip",Te),x("uFrostBlur",Math.max(0,j?.blur??0)/R),x("uFrostMix",N(j?.blurMix??1));let At=Math.max(0,j?.radial??0);x("uRadial",At*window.innerWidth/R,At*window.innerHeight/R);let ue=j?.bezel&&j.bezel.depth>0?j.bezel:void 0;x("uBezel",ue?ue.depth/R:0,ue?ue.bend/R:0,ue?N(ue.zoom??1,.25,8):1,ue?Math.max(0,ue.split??0):0),x("uBezelShine",ue?N(ue.shine??0):0),x("uCssPx",1/R),x("uSize",S,D),x("uUnit",R*k),x("uDevicePx",1/(R*k)),x("uCenter",h.cx/R,h.cy/R),x("uHalf",Math.max(h.hx/R,.5),Math.max(h.hy/R,.5));let ut=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/R);x("uRadius",ut);let Pa=j?ue?ue.depth/R:h.band??0:0;x("uBand",Pa);let _t=P=>Math.min(Math.max(P,Pa),Math.max(0,(Math.min(h.hx,h.hy)-.5)/R));x("uFieldRadius",_t(ut));let[Ba,ha,da,fa]=h.corners?h.corners.map(P=>Math.max(0,Math.min(P,h.hx-.5,h.hy-.5)/R)):[ut,ut,ut,ut];x("uCorners",Ba,ha,da,fa),x("uFieldCorners",_t(Ba),_t(ha),_t(da),_t(fa)),x("uBodyX",h.bodyX/R),x("uDrop",(h.droplet?.x??0)/R,(h.droplet?.r??0)/R,(h.droplet?.k??0)/R);let Be=h.droplets,Vt=Be?Math.min(Ha.length,Be.length):0;x("uDropCount",Vt);for(let P=0;P<Vt;P++)x(Ha[P],Be[P].x/R,Be[P].y/R,Be[P].r/R,Be[P].k/R);let Se=h.blob;x("uBlob",(Se?.x??0)/R,(Se?.y??0)/R,(Se?.hx??0)/R,(Se?.hy??0)/R),x("uBlobShape",(Se?.r??0)/R,(Se?.k??0)/R),x("uBlobNeck",(Se?.neck?.x??0)/R,(Se?.neck?.w??0)/R),x("uBlobFade",Se?.fade?.amount??0,Se?.fade?.reach??.5);let nt=Se?.material;x("uBlobMat",N(nt?.frost??0),Math.max(0,nt?.blur??0)/R,Math.max(.05,nt?.bendCurve??1.6),.35*Math.max(.05,nt?.bendDepth??1)),x("uBlobLine",Math.max(0,nt?.borderWidth??0)/R,N(nt?.borderAlpha??0),nt?1:0,N(nt?.borderShade??1));let lr=nt?.color??h.color;x("uBlobLook",lr[0],lr[1],lr[2],Math.max(0,nt?.saturation??h.tune?.saturation??1)),x("uBevel",Math.max(h.bevel,2));let ht=h.tune??{};x("uRim",.55*h.strength*(ht.rim??1)),x("uCaustic",.08*h.strength*(ht.caustic??1)),x("uInner",.1*h.strength*(ht.inner??1)),x("uTopRefl",.3*h.strength*(ht.reflection??1)),x("uTopBase",.02*h.strength*(ht.reflection??1)),x("uRimWidth",Math.max(.05,ht.rimWidth??1)),x("uFresnel",.02*(ht.fresnel??1));let To=h.reflection?N(h.reflection.height*le.reach,le.reachMin,Math.max(le.reachMin,le.reachMax)):0,Si=Math.max(.01,le.depth)*Math.max(1,Math.min(h.hx,h.hy,To||1/0))/R;x("uMirror",N(le.line)*Fe,le.band*Fe,Si,N(le.dim)),x("uSoft",Math.max(0,le.soft)*To/R);let sr=Math.max(le.near+le.mid+le.far,.001);x("uSeen",le.near/sr,le.mid/sr,le.far/sr,Math.max(0,le.gain)),x("uBounce",Math.max(0,le.bounce),N(le.tint)*_e),x("uFall",Math.max(.05,le.fall)),x("uUnder",Math.max(0,le.under),Math.max(le.under+.001,le.underFull)),x("uBendCurve",Math.max(.05,ht.bendCurve??1.6)),x("uEdgeBand",.35*Math.max(.05,ht.bendDepth??1)),x("uSaturation",Math.max(0,ht.saturation??1)),x("uFrostEdge",Math.max(.05,ht.frostEdge??1)),x("uShadow",h.shadow*h.strength),x("uShadowSoft",h.shadowSoftness),x("uShadowOffset",h.shadowOffset),x("uShadowFlush",h.shadowFlush?1:0),x("uSurface",...h.surface),x("uColor",...h.color),x("uEdgeClear",h.edgeClear),x("uBorder",...h.border??h.color);let ur=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;x("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+ur)/R:0),x("uOutline",...h.outline?.color??h.color,ur?N(h.outline.alpha):0),x("uOutlineWidth",ur/R),x("uBorderAlpha",N(h.borderAlpha??1));let{aim:Ro,mix:ki}=C(h);x("uLightDir",Math.cos(Ro),Math.sin(Ro)),x("uLightMix",ki);let wt=h.glow??gt(r);x("uGlow",(wt?.x??0)/R,(wt?.y??0)/R,(wt?.r??0)/R,Math.max(0,wt?.amount??0)),x("uGlowHalo",wt?.halo?wt.halo.around==="blob"&&Se?2:1:0,N(wt?.halo?.amount??0)),x("uGlowBlob",N(wt?.blob??1));let Re=Oe.get(r),It=h.lightOf&&h.lightOf!==r?Oe.get(h.lightOf):void 0;if(It)Re={...It,x:It.x+It.sx-It.bodyX-h.screenX,y:It.y+It.sy-h.screenY};else if(Ie.on&&h.pointerLight!==!1){if(!Re){let Ye=Ne(r);Re={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ye&&getComputedStyle(Ye).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Oe.set(r,Re)}Re.sx=h.screenX+h.bodyX,Re.sy=h.screenY,Re.hx=h.hx,Re.hy=h.hy,Re.bodyX=h.bodyX,Re.blob=Se?{x:Se.x,y:Se.y,hx:Se.hx,hy:Se.hy}:null;let P=Re.press||xe.id!==-1&&Ze(r,Re)&&mt(r);P!==Re.press&&(ze=!0,P&&(Re.x=xe.x-h.screenX,Re.y=xe.y-h.screenY,Re.onBlob=xt(Re)&&(Math.abs(xe.x-Re.sx)>Re.hx||Math.abs(xe.y-Re.sy)>Re.hy))),Re.press=P}let ca=Re?Y(Re,h):null;ca?x("uLight",ca[0]/R,ca[1]/R,ca[2]/R,ca[3]):x("uLight",0,0,1,0);let Ct=r.button===!0&&dt.on?Q.get(r):void 0,La=Ct?Math.min(K,Ct.length/pe):0;x("uNearCount",La),La&&x("uNearFade",Math.max(.01,dt.lightFade));for(let P=0;P<La;P++){let Ye=re[P];for(let Ke=0;Ke<Ye.length;Ke++){let et=P*pe+Ke*4;x(Ye[Ke],Ct[et],Ct[et+1],Ct[et+2],Ct[et+3])}x(be[P],Ct[P*pe+pe-2],Ct[P*pe+pe-1])}if(H&&m.sent.length===L.length&&L.every((P,Ye)=>P===m.sent[Ye]))return;m.sent=L.slice(),(t.width<S||t.height<D)&&(t.width=Math.max(t.width,S),t.height=Math.max(t.height,D)),e.viewport(0,0,S,D),e.activeTexture(e.TEXTURE0),z&&de?z.held=w(z.back,de.back.canvas,!0,Ge):e.bindTexture(e.TEXTURE_2D,z?.back.tex??he.back),e.activeTexture(e.TEXTURE1),z&&de?.front&&Ce?w(z.front,de.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Ce&&z?.front.tex||he.front),e.activeTexture(e.TEXTURE2),st?w(st.pic,$.canvas,!0):e.bindTexture(e.TEXTURE_2D,Pe&&X.get(r)?.pic.tex||he.back),Me();let Eo=j&&!Se?.material?Math.max(0,j.blur??0)*Math.min(1,Math.max(.05,ht.frostEdge??1))*k:0,vt=Eo>=W.sigma&&4*h.hx*h.hy*k*k>=W.area?Math.min(W.most,Math.floor(Eo/W.texel)):0,So=vt>=2?Math.ceil(S/vt)+1:0,ko=vt>=2?Math.ceil(D/vt)+1:0;if(vt>=2&&ne(So,ko)){let P=1/(vt*O.w),Ye=1/(vt*O.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,he.front),e.bindFramebuffer(e.FRAMEBUFFER,O.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,So,ko),e.uniform4f(ie,1,vt,P,Ye),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,S,D),e.bindTexture(e.TEXTURE_2D,O.tex),e.uniform4f(ie,2,vt,P,Ye),ve=2}else ve&&(e.uniform4f(ie,0,1,0,0),ve=0);let Je=Ri(h,k,S,D,La,!!wt?.halo);Je&&(e.enable(e.SCISSOR_TEST),e.scissor(Je.x,D-Je.y-Je.h,Je.w,Je.h)),e.drawArrays(e.TRIANGLES,0,3),r.ctx.clearRect(0,0,S,D),Je?(e.disable(e.SCISSOR_TEST),r.ctx.drawImage(t,Je.x,t.height-D+Je.y,Je.w,Je.h,Je.x,Je.y,Je.w,Je.h)):r.ctx.drawImage(t,0,t.height-D,S,D,0,0,S,D),r.drawn?.()},ua=new Set,po=r=>{let s=!1;for(let g of[...ua])g(r)?s=!0:ua.delete(g);return s},Sa=!1,ka=0,go=r=>{let s=ka?Math.min((r-ka)/1e3,.03333333333333333):.016666666666666666;ka=r,Sa=po(s),Sa?requestAnimationFrame(go):ka=0},xo=()=>{Sa||!ua.size||(Sa=!0,requestAnimationFrame(go))},Aa=0,Ca=0,Ei=r=>{if(Aa=0,He)return;let s=Ca?Math.min((r-Ca)/1e3,1/30):1/60;Ca=r;let g=me.matches,p=se.active&&!g?1:0,h=se.mix;se.mix+=(p-se.mix)*Math.min(1,s*6),Math.abs(se.mix-p)<.002&&(se.mix=p);let m=se.moved||se.mix!==h;se.moved=!1;let y=se.mix!==p;_=J||y,po(s)&&(y=_=!0);let k=dt.on;if(!k&&Q.size){for(let R of Q.keys())R.near=void 0,R.dirty=!0;Q.clear()}let S=[],D=Ve;Ve=!1;for(let R of De){let j=R.step(s,g),H=jt(R,s,g),z=j||H,de=lt(R,s,g),Ce=Et(R,s,g),Te=de||Ce;(z||Te)&&(y=_=!0);let Ge=k&&R.button===!0;if(Ge&&R.visible!==Ee.has(R)&&(D=!0),!R.visible)continue;let _e=R.repaint===!0;if(z||Te||R.dirty||_e||m){let Fe=R.dirty;R.dirty=!1,R.repaint=!1,Ge?S.push({v:R,refresh:Fe,repaint:z||Fe||_e}):ir(R,Fe,z||Fe||_e)}}if(k&&(S.length||D)){let R=new Map;for(let z of S)R.set(z.v,z.v.lens(z.refresh));let{changed:j,regrouped:H}=Ta(R);for(let z of S)ir(z.v,z.refresh,z.repaint||H.has(z.v),R.get(z.v));for(let z of j)z.visible&&!S.some(de=>de.v===z)&&ir(z,!1,H.has(z),R.get(z))}if(ze&&(y=!0),ze=!1,y)for(let R of G)R.busy=!0;if(G.length=0,J=y,y)Ae();else{Aa||(Ca=0);let R=!1;for(let[j,H]of X)H.busy&&(H.busy=!1,H.due=!0,H.at=0,j.repaint=!0,R=!0);R&&Ae()}},Ae=()=>{!Aa&&!He&&(Aa=requestAnimationFrame(Ei))},Fa=()=>{for(let r of De)r.dirty=!0;Ae()};window.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&(se.x=r.clientX,se.y=r.clientY,se.active=!0,se.moved=!0,Ae())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{se.active=!1,se.moved=!0,Ae()}),window.addEventListener("pointerdown",r=>{if(!ye.on||r.button!==0||me.matches||!(r.target instanceof Node)||ga.has(r))return;let s=null,g=null;for(let m of De){let y=Ne(m);if(!(m.pull!==!0||!y||!y.contains(r.target)||y.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(qe.get(m)?.by)return;(!g||g.contains(y))&&(s=m,g=y)}}if(!s||!g)return;let p=zt(s);if(!p.moved){let m=getComputedStyle(g).translate;p.own=!m||m==="none"?null:m.split(" ")}let h=St(g,p);p.by={id:r.pointerId,x:r.clientX,y:r.clientY,nowX:r.clientX,nowY:r.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(g.offsetWidth,g.offsetHeight)},p.driftX=p.driftY=0,s.held=!0,Ae()},{passive:!0,capture:!0}),window.addEventListener("pointermove",r=>{for(let s of qe.values())s.by?.id===r.pointerId&&(s.by.nowX=r.clientX,s.by.nowY=r.clientY,Ae())},{passive:!0,capture:!0});let wo=r=>{for(let[s,g]of qe)g.by?.id===r.pointerId&&(kt(s,g),Ae())};window.addEventListener("pointerup",wo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",wo,{passive:!0,capture:!0});let nr=()=>{se.moved=!0,Ae()};window.addEventListener("pointermove",r=>{!Ie.on||r.pointerId!==xe.id||(xe.x=r.clientX,xe.y=r.clientY,xe.over=r.target,nr())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",r=>{!Ie.on||r.button!==0||ga.has(r)||(xe.x=r.clientX,xe.y=r.clientY,xe.over=r.target,xe.id=r.pointerId,nr())},{passive:!0,capture:!0});let vo=r=>{if(r.pointerId===xe.id){xe.id=-1;for(let s of Oe.values())s.press=!1;nr()}};window.addEventListener("pointerup",vo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",vo,{passive:!0,capture:!0}),window.addEventListener("pointerdown",r=>{if(r.button!==0||ga.has(r)||!(r.target instanceof Node))return;let s=r.target instanceof Element?r.target.closest(ot):null,g=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,p=null,h=null;for(let y of De){let k=Ne(y);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(y.button===!0?!(y.pressArea??k).contains(r.target):!g||y.choices===!1||!y.visible||!k.contains(g))||(!h||h.contains(k))&&(p=y,h=k)}let m=p&&$e(p,r.clientX,r.clientY,p.button===!0?void 0:g??void 0);m&&(m.by=r.pointerId)},{passive:!0,capture:!0});let bo=r=>{for(let s of Ue.values())s.by===r.pointerId&&(s.by=-1,Ae())};window.addEventListener("pointerup",bo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",bo,{passive:!0,capture:!0});let yo=r=>{if(r.key!==" "&&r.key!=="Enter")return;let s=r.type==="keydown";if(s&&r.repeat)return;if(!s){for(let k of Ue.values())k.key=!1;return Ae()}let g=document.activeElement;if(!g)return;let p=g.closest(ot),h=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,m=null,y=null;for(let k of De){let S=Ne(k);if(!(!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!g.contains(k.canvas))continue;let D=$e(k);D&&(D.key=!0)}else h&&k.choices!==!1&&k.visible&&S.contains(h)&&(!y||y.contains(S))&&(m=k,y=S)}if(m&&h){let k=h.getBoundingClientRect(),S=$e(m,k.left+k.width/2,k.top+k.height/2,h);S&&(S.key=!0)}Ae()};window.addEventListener("keydown",yo,!0),window.addEventListener("keyup",yo,!0),window.addEventListener("focusout",()=>{for(let r of Ue.values())r.key=!1;Ae()},!0);let Mo=r=>{if(r.key!==" "&&r.key!=="Enter")return;let s=r.type==="keydown";if(s&&(!Ie.on||r.repeat))return;let g=document.activeElement;for(let[p,h]of Oe){let m=s&&!h.free&&!!g&&g.contains(p.canvas);m&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=m}Ae()};return window.addEventListener("keydown",Mo,!0),window.addEventListener("keyup",Mo,!0),window.addEventListener("focusout",()=>{for(let r of Oe.values())r.key=!1;Ae()},!0),new MutationObserver(Fa).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Fa).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Fa),window.addEventListener("resize",Fa,{passive:!0}),t.addEventListener("webglcontextlost",()=>{He=!0;for(let r of De)r.lost(),r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height);for(let[r,s]of qe){let g=Ne(r);r.held=!1,g&&s.moved&&(g.style.translate=""),g&&s.scaled&&(g.style.scale="")}qe.clear(),xo(),xa=void 0}),{add:r=>{De.add(r),Ve=!0,Ae()},remove:r=>{De.delete(r),Oe.delete(r),Ue.delete(r),r.button===!0&&(Ve=!0,Ae()),Q.delete(r),Ee.delete(r),r.near=void 0;let s=qe.get(r);if(s){qe.delete(r),r.held=!1;let h=Ne(r);h&&s.moved&&(h.style.translate=""),h&&s.scaled&&(h.style.scale="")}let g=X.get(r);g&&(X.delete(r),clearTimeout(g.timer),e.deleteTexture(g.pic.tex));let p=b.get(r);p&&(b.delete(r),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:Ae,light:(r,s)=>{r.button===!0||s?.press?$e(r,void 0,void 0,void 0,s?.on,s?.press===!0&&r.button!==!0,s?.brief):$e(r,void 0,void 0,s?.on??Ne(r)??void 0,void 0,!1,s?.brief)},lit:r=>(Ue.get(r)?.glow.x??0)>.004||(Oe.get(r)?.glow.x??0)>.004,drive:r=>(ua.add(r),He?xo():Ae(),()=>{ua.delete(r)}),resolveColor:Dt}}function Oa(){return typeof window>"u"?null:(xa===void 0&&(xa=Xo()),xa)}var Ht,le,pa,yr,$a,Oo,Ie,ye,dt,ga,Ga,N,ea,Mr,Tr,Ha,Rr,Er,xa,Sr=Wt(()=>{"use strict";Ht={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},le={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},pa={...Ht,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},yr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},$a={...Ht,stack:3.5,hold:.5},Oo={...pa,stack:$a.stack,hold:$a.hold},Ie={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ye={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},dt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1},ga=new WeakSet,Ga=(t,e,i)=>t+(e-t)*i,N=(t,e=0,i=1)=>Math.max(e,Math.min(i,t)),ea=(t,e,i)=>{let n=N((i-t)/(e-t));return n*n*(3-2*n)},Mr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t),Tr=120,Ha=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Rr=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Er=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`});function $o(t,e,i,n){let a=o=>o*t*Math.exp(-o/i)+e*Math.exp(-2*o/i);if(t*i/Math.E+e*Math.exp(-96/i)<ta)return 0;if(a(n)>=ta)return n;let l=Math.min(i,n);if(a(l)<ta)return l;let c=n;for(let o=0;o<24;o++){let f=(l+c)/2;a(f)>=ta?l=f:c=f}return c}function kr(){if(qt!==void 0)return qt;qt=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),i=document.createElement("canvas"),n=i.getContext("2d");if(!e||!n)return null;let a=(d,w)=>{let T=e.createShader(d);return T?(e.shaderSource(T,w),e.compileShader(T),T):null},l=a(e.VERTEX_SHADER,Cr),c=a(e.FRAGMENT_SHADER,Fr),o=e.createProgram();if(!l||!c||!o)return null;if(e.attachShader(o,l),e.attachShader(o,c),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){for(let d of[l,c])e.getShaderParameter(d,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(d));return null}e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(o,"aPos");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(o,"uPage"),0);let u={};for(let d of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])u[d]=e.getUniformLocation(o,d);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Pt?.end(),qt=null}),qt={canvas:t,gl:e,at:u,tex:null,tw:0,th:0,picture:i,ctx:n},qt}function Go(t,e,i,n){if(!Ho())return null;let a=Oa(),l=kr();if(!a||!l)return null;let{canvas:c,gl:o,at:f,picture:u,ctx:d}=l,w=Math.max(120,e.span??We.span),T=w*We.reach,E=Math.max(0,Math.floor(t.x-T)),F=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-T)),U=Math.min(innerWidth,Math.ceil(t.x+T)),B=Math.min(innerHeight,Math.ceil(t.y+T)),I=U-E,M=B-F;if(I<8||M<8)return null;let v=Math.min(2,devicePixelRatio||1),A=Pt?.gather??0;Pt?.end();let b=x=>x.hasAttribute("data-glass-skip")||!!e.skip?.(x),$=!1,G=()=>{$=!1,d.setTransform(v,0,0,v,0,0),d.fillStyle=br(document.body),d.fillRect(0,0,I,M),pr(d,document.body,{origin:{left:E,top:F},region:{left:E,top:F,right:U,bottom:B},skip:b,onStale:()=>{$=!0}}),o.texSubImage2D(o.TEXTURE_2D,0,0,0,o.RGBA,o.UNSIGNED_BYTE,u),o.generateMipmap(o.TEXTURE_2D)},X=()=>document.getAnimations().some(x=>{if(x.playState!=="running")return!1;let ae=x.effect?.target;if(!ae)return!1;for(let ce=ae;ce;ce=ce.parentElement)if(b(ce))return!1;let Me=ae.getBoundingClientRect();return Me.width>0&&Me.height>0&&Me.right>E&&Me.left<U&&Me.bottom>F&&Me.top<B});u.width=Math.round(I*v),u.height=Math.round(M*v),c.width=u.width,c.height=u.height,c.style.left=`${E}px`,c.style.top=`${F}px`,c.style.width=`${I}px`,c.style.height=`${M}px`,o.viewport(0,0,c.width,c.height),o.activeTexture(o.TEXTURE0),!l.tex||l.tw!==u.width||l.th!==u.height?(l.tex&&o.deleteTexture(l.tex),l.tex=o.createTexture(),o.bindTexture(o.TEXTURE_2D,l.tex),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texStorage2D(o.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,o.RGBA8,u.width,u.height),l.tw=u.width,l.th=u.height):o.bindTexture(o.TEXTURE_2D,l.tex),G();let V=performance.now(),oe=N(w/600,.25,1),we=.5*T/Math.sqrt(We.tight);o.uniform2f(f.uRes,I,M),o.uniform1f(f.uDpr,v),o.uniform2f(f.uO,t.x-E,t.y-F),o.uniform1f(f.uSpan,w),o.uniform1f(f.uReach,T),o.uniform1f(f.uScale,oe),o.uniform1f(f.uWidth,we);let _=We.pull,J=We.falloff*w,he=(e.haze??We.haze)*oe;o.uniform2f(f.uLean,_,We.falloff),o.uniform4f(f.uWave,e.haze??We.haze,We.crest,We.trough,We.wake),o.uniform1f(f.uSplit,We.split);let Z=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,W="",ie=()=>{let x=e.keep?.getBoundingClientRect(),ae=x?`${x.left},${x.top},${x.width},${x.height}`:"";!x||ae===W||(W=ae,o.uniform4f(f.uKeep,x.left+x.width/2-E,x.top+x.height/2-F,x.width/2,x.height/2),o.uniform1f(f.uKeepR,Math.min(x.width/2,x.height/2,Z)))};o.uniform4f(f.uKeep,0,0,0,0),o.uniform1f(f.uKeepR,0),ie();let ve=performance.now(),O=!1,ne=()=>{},ge=()=>{O||(O=!0,ne(),removeEventListener("scroll",Le,{capture:!0}),removeEventListener("resize",ge),c.remove(),Pt===L&&(Pt=null))},Le=()=>{n?.()||ge()},L={end:ge,gather:A};Pt=L;let ee=!0,fe=()=>{if(O)return!1;let x=performance.now();n?.()||($?G():x-V>=Ar&&(V=x,X()&&G())),e.keep?.isConnected&&!n?.()&&ie();let ae=i(x-ve,A,T);if(!ae)return ge(),!1;L.gather=ae.gather;let Me=ae.ring>0?T:$o(Math.abs(ae.gather)*_,Math.abs(ae.haze)*he,J,T);if(Me<=0)return ee||(ee=!0,o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT)),!0;ee=!1,o.uniform1f(f.uGather,ae.gather),o.uniform1f(f.uHaze,ae.haze),o.uniform1f(f.uFront,ae.front),o.uniform1f(f.uRing,ae.ring),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);let ce=Math.max(0,Math.floor((t.x-E-Me-1)*v)),De=Math.min(c.width,Math.ceil((t.x-E+Me+1)*v)),me=Math.max(0,Math.floor((t.y-F-Me-1)*v)),He=Math.min(c.height,Math.ceil((t.y-F+Me+1)*v)),Qe=De-ce<c.width||He-me<c.height;return Qe&&(o.enable(o.SCISSOR_TEST),o.scissor(ce,c.height-He,Math.max(0,De-ce),Math.max(0,He-me))),o.drawArrays(o.TRIANGLES,0,3),Qe&&o.disable(o.SCISSOR_TEST),!0};return addEventListener("scroll",Le,{capture:!0,passive:!0}),addEventListener("resize",ge),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),document.body.appendChild(c),ne=a.drive(fe),{end:ge,canvas:c}}function Ho(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Oa()&&!!kr()}function qo(t,e={}){let i=0,n=0,a=0,l=0,c=!1,o=Go(t,e,(f,u,d)=>({gather:i,haze:n,front:a*d,ring:l}),()=>c);return o&&{lean:(f,u=f)=>{i=N(f,0,qa),n=N(u)},ripple:(f,u)=>{a=N(f),l=N(u,0,qa)},still:()=>{c=!0},end:o.end,canvas:o.canvas}}var We,Ar,Cr,Fr,ta,qt,Pt,qa,Yo=Wt(()=>{"use strict";wr(),Sr(),We={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ar=120,Cr=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Fr=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,ta=.19,Pt=null,qa=2});function Ko(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:ja.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:ja.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Pr(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function Ya(t,e,i,n){let a=(l,c,o)=>{let f=1-l;return 3*f*f*l*c+3*f*l*l*o+l*l*l};return l=>{if(l<=0)return 0;if(l>=1)return 1;let c=0,o=1;for(let f=0;f<24;f++){let u=(c+o)/2;a(u,t,i)<l?c=u:o=u}return a((c+o)/2,e,n)}}function jo(t){let e=t.easeX1??.22,i=t.easeY1??1,n=t.easeX2??.36,a=t.easeY2??1;return e===.22&&i===1&&n===.36&&a===1?Va:((e!==Yt[0]||i!==Yt[1]||n!==Yt[2]||a!==Yt[3])&&(Yt=[e,i,n,a],Ja=Ya(Math.min(Math.max(e,0),1),i,Math.min(Math.max(n,0),1),a)),Ja)}function Br(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}function Vo(t,e,i,n,a,l,c){let o=Pr(a),f=Math.min(Math.max(t,0),1)*o,u=f-a.anticipation,d=Xe(0,Math.max(a.anticipation,.001),f),w=Math.min(Math.max(u/a.travel,0),1),T=jo(a)(w),E=a.type==="center",F=a.type==="horizontal",U=E?1:Lr,B=e.x+e.w/2,I=e.y+e.h/2,M=Math.min(e.w,e.h)/2,v=F?e.h:e.w,A=E?0:Math.max(0,v/2-M),b=F?Math.PI/2:0,$=Math.cos(b),G=Math.sin(b),X=0;if(!E&&l){let fe=F?l.y-I:l.x-B;X=Math.min(Math.max(fe/Math.max(v/2,1),-1),1)}let V=X*v/2*a.orientation,oe=X*a.orientation*Nr,we=b+oe,_=Xe(0,.45,T),J=Math.cos(we),he=Math.sin(we),Z=0;for(let fe=0;fe<4;fe++){let x=(fe&1?i:0)-B-V*$,ae=(fe&2?n:0)-I-V*G;Z=Math.max(Z,Math.hypot((J*x+he*ae)*U,-he*x+J*ae))}let W=Z+(a.swell+aa)*U,ie=1-Xe(_r,Ir,w),ve=M+Math.max(a.launchGap,0),O=u<0?ve+a.inhale*(1-d):ve+(W+Ur-ve)*T,ne=Math.min(zr*Math.max(a.gatherGlow,0),1),ge=M-a.rimSoftness,Le=Z+(a.rimSoftness+a.swell)*U,L=c??Br(),ee=Xe(0,.1,T);return L.ox=B+V*ee*$,L.oy=I+V*ee*G,L.tilt=b+oe*ee,L.spine=A*(1-_),L.radius=O,L.moved=T,L.squash=1+(U-1)*Xe(0,.5,T),L.time=f,L.energy=Xe(0,.05,w)*ie,L.swell=a.swell*Xe(0,.3,T),L.width=i,L.height=n,L.gravity=a.pull*d*(1-Xe(0,Dr,u)),L.glow=u<0?ne*d:(ne+(1-ne)*Xe(0,.07,w))*ie,L.clearRadius=ge+(Le-ge)*Qa((u-a.linger)/Math.max(a.rimFade,.01)),L.hairClearRadius=ge+(Le-ge)*Qa((u-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),L.rim=a.rimStrength*Xe(0,.1,w)*(1-Xe(.9,1,f/o)),L.sparkle=Xe(0,Math.max(a.anticipation,.001)*.35,f),L.flying=Math.max(u,0),L.launched=u>0,L.hasCleared=O>W,L.ring=E,L.sideways=F,L.hold=E?M:0,L}function Jo(t,e,i,n,a){let l=Math.max(e/2-n,0),c=Math.max(i/2-n,0),o=4*(l+c+.5*Math.PI*n),f=Wr;for(let u=0;u<Bt;u++){let d=wa(u,12.9898,1.3),w=wa(u,78.233,4.1),T=wa(u,39.425,2.7),E=o*(u+.35*d)/Bt+t*(-22+44*w)*(1+2*a),F=o/Bt*(.2+.25*T),U=(.25+.3*a)*Math.sin(t*(1.1+1.2*d)*(1+a)+u*2.4);f[u*3]=E,f[u*3+1]=F,f[u*3+2]=(.2+2.6*w)*(1+U)}return f}function Qo(t){let e=[];for(let i=0;i<Math.round(t.particleCount);i++){let n=i+1,a=c=>n*c%1,l=a(.5497004779);e.push({index:n,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*a(.6457513111)),size:t.particleSize*(.55+.45*l*l),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function Zo(t,e,i,n,a={x:0,y:0,a:0}){let l=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),c=t.brightness*(.7+.3*l),o=Math.min(Math.max(n.particleSpread,0),1),f=i.x+i.w/2,u=i.y+i.h/2;if(!e.launched){let M=e.time/t.hop+t.hopOffset,v=Math.floor(M),A=M-v,b=Xe(0,.25,A)*(1-Xe(.55,1,A)),$=1-Xe(n.anticipation*.75,n.anticipation,e.time),G=e.sparkle*b*$*c*n.gatherDots;if(e.ring){let Le=ra(t.index,v,1)*2*Math.PI,L=Math.min(i.w,i.h)/2+n.particleGap+n.particleFlight,ee=L+Math.max(n.particleReach-L,0)*ra(t.index,v,2)-n.particleFlight*A*A;return a.x=f+Math.cos(Le)*ee,a.y=u+Math.sin(Le)*ee,a.a=G,a}let X=(e.sideways?i.h:i.w)/2,V=(e.sideways?i.w:i.h)/2,oe=(ra(t.index,v,1)*2-1)*(X+24),we=n.particleGap+n.particleFlight,_=we+Math.max(n.particleReach-we,0)*ra(t.index,v,2),J=Math.min(i.w,i.h)/2,he=V+_,Z=Math.min(Math.max(oe,-X+J),X-J),W=e.sideways?f+he:f+oe,ie=e.sideways?u+oe:u-he,ve=(e.sideways?f+V:f+Z)-W,O=(e.sideways?u+Z:u-V)-ie,ne=Math.max(Math.hypot(ve,O),1),ge=n.particleFlight*A*A;return a.x=W+ve/ne*ge,a.y=ie+O/ne*ge,a.a=G,a}let d=(1-Xe(t.life*.55,t.life,e.flying))*c,w=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let M=Math.min(i.w,i.h)/2,v=M+((e.radius-M)*t.pace+t.drift*e.flying)*o,A=Math.cos(t.heading),b=Math.sin(t.heading);return a.x=e.ox+A*v-b*w,a.y=e.oy+b*v+A*w,a.a=d,a}let T=Math.min(i.w,i.h)/2,E=1+Xr*e.moved*t.pace*o,F=t.column*(e.sideways?i.h:i.w)/2*E+w,U=(T+(e.radius-T)*t.pace*o)*(1-Or*t.column*t.column)+t.drift*e.flying*o,B=Math.cos(e.tilt),I=Math.sin(e.tilt);return a.x=e.ox+B*F+I*U,a.y=e.oy+I*F-B*U,a.a=d,a}function Ka(t){let e=f=>{let u=f/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[i,n,a]=[e(t[0]),e(t[1]),e(t[2])],l=Math.cbrt(.4122214708*i+.5363325363*n+.0514459929*a),c=Math.cbrt(.2119034982*i+.6806995451*n+.1073969566*a),o=Math.cbrt(.0883024619*i+.2817188376*n+.6299787005*a);return[.2104542553*l+.793617785*c-.0040720468*o,1.9779984951*l-2.428592205*c+.4505937099*o,.0259040371*l+.7827717662*c-.808675766*o]}var ja,Va,Yt,Ja,Qa,Xe,aa,Lr,Dr,zr,Ur,Nr,_r,Ir,Bt,Wr,wa,Xr,Or,ra,$r=Wt(()=>{"use strict";ja={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},Va=Ya(.22,1,.36,1),Yt=[.22,1,.36,1],Ja=Va,Qa=Ya(.42,0,.58,1),Xe=(t,e,i)=>{let n=Math.min(Math.max((i-t)/(e-t),0),1);return n*n*(3-2*n)},aa=60,Lr=1.4,Dr=.22,zr=.5,Ur=100,Nr=.45,_r=.2,Ir=.55,Bt=7,Wr=new Float32Array(Bt*3),wa=(t,e,i)=>{let n=Math.sin(t*e+i)*43758.5453;return n-Math.floor(n)},Xr=.22,Or=.3,ra=(t,e,i)=>{let n=Math.sin(t*12.9898+e*78.233+i*37.719)*43758.5453;return n-Math.floor(n)}});function Gr(t,e,i){let n=t.createShader(e);if(t.shaderSource(n,i),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(n)}`);return n}function va(t,e,i){let n=t.createProgram();if(t.attachShader(n,Gr(t,t.VERTEX_SHADER,e)),t.attachShader(n,Gr(t,t.FRAGMENT_SHADER,i)),t.bindAttribLocation(n,0,"aPos"),t.bindAttribLocation(n,0,"aDot"),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n)||"link");let a=new Map;return{p:n,loc:l=>(a.has(l)||a.set(l,t.getUniformLocation(n,l)),a.get(l))}}function Hr(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var ba,qr,Yr,Kr,jr,Vr,Jr,Mt,Qr,ei=Wt(()=>{"use strict";$r(),ba=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,qr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Yr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Kr=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${Bt}];
out vec4 outColor;

const float coverZone = ${aa.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Bt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,jr=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Vr=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`,Jr=["uC0","uC1","uC2","uR0","uR1","uR2"],Mt=7,Qr=class{constructor(t,e={}){ke(this,"canvas",t),ke(this,"gl"),ke(this,"quad"),ke(this,"dots"),ke(this,"main"),ke(this,"blur"),ke(this,"copy"),ke(this,"dot"),ke(this,"screens",{content:null,revealed:null}),ke(this,"blank",null),ke(this,"sizePt",{w:1,h:1}),ke(this,"farBlur",-1),ke(this,"field",new Float32Array(19)),ke(this,"dotsSize",0),ke(this,"pal",new Float32Array(27)),ke(this,"palKey",null),ke(this,"ahead",new Float32Array(3)),ke(this,"behind",new Float32Array(3)),ke(this,"alpha"),ke(this,"ok"),ke(this,"scratches",new Map),this.alpha=!!e.alpha;let i=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=va(i,ba,Kr),this.blur=va(i,ba,qr),this.copy=va(i,ba,Yr),this.dot=va(i,jr,Vr),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,e,i,n=!1){let a=this.gl,l=a.createTexture();return a.bindTexture(a.TEXTURE_2D,l),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,i):a.texImage2D(a.TEXTURE_2D,0,a.RGBA,t,e,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,n?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),n&&a.generateMipmap(a.TEXTURE_2D),l}target(t,e){let i=this.gl,n=this.texture(t,e),a=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),{tex:n,fb:a,w:t,h:e}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let e=this.gl;e.useProgram(t.p),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLE_STRIP,0,4)}blurred(t,e,i,n,a){let l=this.gl,c=e/this.sizePt.w,o=n*c,f=Math.max(1,Math.round(o/5)),u=Math.max(1,Math.round(e/f)),d=Math.max(1,Math.round(i/f)),w=a;(!w||w.w!==u||w.h!==d)&&(this.drop(w),w=this.target(u,d));let T=this.scratch(u,d);l.viewport(0,0,u,d),l.bindFramebuffer(l.FRAMEBUFFER,w.fb),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.useProgram(this.copy.p),l.uniform1i(this.copy.loc("uTex"),0),l.uniform1f(this.copy.loc("uLod"),Math.log2(f)),this.quadDraw(this.copy);let E=o/f;return l.useProgram(this.blur.p),l.uniform1i(this.blur.loc("uTex"),0),l.uniform1f(this.blur.loc("uSigma"),Math.max(E,.01)),l.bindFramebuffer(l.FRAMEBUFFER,T.fb),l.bindTexture(l.TEXTURE_2D,w.tex),l.uniform2f(this.blur.loc("uStep"),1/u,0),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,w.fb),l.bindTexture(l.TEXTURE_2D,T.tex),l.uniform2f(this.blur.loc("uStep"),0,1/d),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,null),w}scratch(t,e){let i=`${t}x${e}`,n=this.scratches.get(i);return n||(n=this.target(t,e),this.scratches.set(i,n)),n}setScreen(t,e,i,n,a="content"){if(!this.ok)return;let l=this.gl,{w:c,h:o}=Hr(t);this.sizePt.w=e,this.sizePt.h=i;let f=this.screens[a];f&&(f.w!==c||f.h!==o)&&(this.dropScreen(f),f=null),f?(l.bindTexture(l.TEXTURE_2D,f.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,t),l.generateMipmap(l.TEXTURE_2D)):f={sharp:this.texture(c,o,t,!0),near:null,far:null,w:c,h:o},f.near=this.blurred(f.sharp,f.w,f.h,Mt,f.near),f.far=this.blurred(f.sharp,f.w,f.h,Math.max(n,Mt),f.far),this.screens[a]=f,this.farBlur=n}setSize(t,e){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(e,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,e,i,n){if(!this.ok)return;let a=this.screens[t];if(!a)return;let{w:l,h:c}=Hr(e);if(i<0||n<0||i+l>a.w||n+c>a.h)return;let o=this.gl;o.bindTexture(o.TEXTURE_2D,a.sharp),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texSubImage2D(o.TEXTURE_2D,0,i,n,o.RGBA,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D)}reblur(t){if(!this.ok)return;let e=this.screens[t];e&&(e.near=this.blurred(e.sharp,e.w,e.h,Mt,e.near),e.far=this.blurred(e.sharp,e.w,e.h,Math.max(this.farBlur,Mt),e.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let e of[this.screens.content,this.screens.revealed])e&&(e.far=this.blurred(e.sharp,e.w,e.h,Math.max(t,Mt),e.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,e,i,n,a={}){if(!this.ok)return;let l=this.screens.content;if(!l&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let c=a.same?l:this.screens.revealed??l,o=this.gl,f=this.canvas.width,u=this.canvas.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,f,u),o.disable(o.BLEND);let d=this.main;o.useProgram(d.p);let w=l?null:this.blankTexture();for(let v=0;v<6;v++){let A=v<3?l:c,b=A?v%3===0?A.sharp:v%3===1?A.near.tex:A.far.tex:w;o.activeTexture(o.TEXTURE0+v),o.bindTexture(o.TEXTURE_2D,b),o.uniform1i(d.loc(Jr[v]),v)}o.uniform2f(d.loc("uSize"),this.sizePt.w,this.sizePt.h),o.uniform2f(d.loc("uPx"),f,u);let T=!!t;if(o.uniform1i(d.loc("uLive"),T?1:0),!t){o.uniform1i(d.loc("uRevealed"),0),this.quadDraw(d);return}let E=l?Math.min(Math.max(a.gain??1,0),1):0,F=t.energy*E,U=t.gravity*E,B=this.field;B[0]=t.ox,B[1]=t.oy,B[2]=t.spine,B[3]=t.radius,B[4]=t.squash,B[5]=t.time,B[6]=F,B[7]=t.swell,B[8]=t.width,B[9]=t.height,B[10]=U,B[11]=t.glow,B[12]=t.clearRadius,B[13]=t.rim,B[14]=t.tilt,B[15]=t.ring?1:0,B[16]=t.hold,B[17]=t.launched?1:0,B[18]=t.hairClearRadius,o.uniform1fv(d.loc("uF"),B);let I=F>0;o.uniform1i(d.loc("uContent"),t.hasCleared?0:1),o.uniform1i(d.loc("uRevealed"),t.launched?1:0),o.uniform1i(d.loc("uLens"),I||U>0?1:0),o.uniform1i(d.loc("uSame"),a.same||c===l?1:0),o.uniform1i(d.loc("uRound"),a.round?1:0),o.uniform1f(d.loc("uFloor"),Math.min(Math.max(a.floor??(this.alpha?0:1),0),1)),o.uniform1f(d.loc("uRelease"),Math.max(a.release??0,0)),o.uniform1f(d.loc("uAmplitude"),e.amplitude),o.uniform1f(d.loc("uLensWidth"),e.lensWidth),o.uniform1f(d.loc("uAberration"),e.aberration),o.uniform1f(d.loc("uBlur"),I?Math.max(e.blur,Mt):0),o.uniform1f(d.loc("uBlurAhead"),e.blurAhead),o.uniform1f(d.loc("uBlurBehind"),e.blurBehind),o.uniform1f(d.loc("uNear"),Mt);let M=Math.min(e.palette.colors.length,9);if(this.palKey!==e.palette){this.palKey=e.palette;for(let v=0;v<M;v++)this.pal.set(Ka(e.palette.colors[v]),v*3);this.ahead.set(Ka(e.palette.ahead)),this.behind.set(Ka(e.palette.behind))}if(o.uniform3fv(d.loc("uPal"),this.pal),o.uniform1i(d.loc("uPalCount"),Math.max(M,1)),o.uniform3fv(d.loc("uAhead"),this.ahead),o.uniform3fv(d.loc("uBehind"),this.behind),o.uniform1f(d.loc("uLead"),e.lead),o.uniform1f(d.loc("uTail"),e.tail),o.uniform1f(d.loc("uStrength"),e.strength),o.uniform1f(d.loc("uRimWidth"),e.rimWidth),o.uniform1f(d.loc("uRimSoftness"),e.rimSoftness),o.uniform1f(d.loc("uCorner"),e.cornerRadius),o.uniform1f(d.loc("uUneven"),e.rimUnevenness),o.uniform1f(d.loc("uPulse"),e.rimPulse),o.uniform1f(d.loc("uHairW"),e.hairlineWidth),o.uniform1f(d.loc("uHairO"),e.hairlineOpacity),o.uniform1f(d.loc("uHairWhite"),e.hairlineWhite),o.uniform3fv(d.loc("uLumps"),i),this.quadDraw(d),n&&n.count>0){let v=this.dot;o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(v.p),o.uniform2f(v.loc("uSize"),this.sizePt.w,this.sizePt.h);let A=f/this.sizePt.w;o.uniform1f(v.loc("uScale"),A),o.uniform1f(v.loc("uPoint"),Math.ceil((e.particleSize+1)*A)+2),o.bindBuffer(o.ARRAY_BUFFER,this.dots),this.dotsSize<n.data.length&&(o.bufferData(o.ARRAY_BUFFER,n.data.byteLength,o.DYNAMIC_DRAW),this.dotsSize=n.data.length),o.bufferSubData(o.ARRAY_BUFFER,0,n.data,0,n.count*3),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,3,o.FLOAT,!1,0,0),o.drawArrays(o.POINTS,0,n.count),o.disable(o.BLEND)}}prime(t,e,i,n,a={}){if(!this.ok)return;let l=this.gl;l.enable(l.SCISSOR_TEST),l.scissor(0,0,1,1),this.render(t,e,i,n,a),l.disable(l.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let e of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(e.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}}});function ti(){if(Kt!==void 0)return Kt;Kt=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let i=(f,u)=>{let d=e.createShader(f);return d?(e.shaderSource(d,u),e.compileShader(d),d):null},n=i(e.VERTEX_SHADER,io),a=i(e.FRAGMENT_SHADER,no),l=e.createProgram();if(!n||!a||!l)return null;if(e.attachShader(l,n),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(a)),null;e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let c=e.getAttribLocation(l,"a");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);let o={};for(let f of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])o[f]=e.getUniformLocation(l,f);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Kt=void 0}),Zr(),Kt={canvas:t,gl:e,at:o,hue:Math.random()*.4,born:performance.now()},Kt}function Zr(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=oo,document.head.appendChild(t)}function ya(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),i=e.nextNode();for(;i;){let n=!0;if(!t.has(i)&&!i.hasAttribute("data-glass-gather")&&!i.hasAttribute("data-sweep-band")){let a=getComputedStyle(i),l=a.getPropertyValue("view-transition-name");l&&l!=="none"&&(i.setAttribute("data-sweep-unnamed",""),t.add(i)),n=a.display!=="none"}i=n?e.nextNode():ai(e)}}function ai(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function eo(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}function ri(){if(ia!==void 0)return ia;ia=null;let t=document.createElement("canvas"),e=new Qr(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let i=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},n={canvas:t,renderer:e,pictures:[i(),i()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let a of n.pictures)a.remove();ia=void 0}),Zr();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let l=a.sheet;l&&(l.insertRule("html[data-sweep]::view-transition-old(root) {}",0),l.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),n.cut=[l.cssRules[0],l.cssRules[1]])}catch{}return ia=n,n}function oi(t,e){if(t){let[n,a,l,c]=[0,1,2,3].map(o=>ho(t[o%t.length]));return{colors:[a,l,n,c,a,na(l,c,.5),na(a,n,.5)],ahead:c,behind:n}}let i=n=>[0,1,2].map(a=>N(e.a[a]+e.b[a]*Math.cos(2*Math.PI*(e.c[a]*n+e.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(n=>i(n/7)),ahead:na(i(.2),[255,255,255],.45),behind:na(i(.7),[0,0,0],.3)}}function ii({point:t,keep:e,under:i,span:n,above:a,work:l,change:c,S:o,from:f,colors:u,taken:d,engine:w,w:T}){Tt=!0;let E=e instanceof HTMLElement?e:null,F=E?.contains(document.activeElement)?document.activeElement:null;E&&(E.inert=!0);let U=()=>{!E||!E.inert||(E.inert=!1,F?.isConnected&&document.activeElement===document.body&&F.focus({preventScroll:!0}))},{canvas:B,renderer:I,pictures:M}=T,v=document.documentElement,A=innerWidth,b=innerHeight,$=d?.lean.canvas.isConnected?d:null,G=$?$.lean:rr(t,n,e,a),X=$?.gather??0,V=$?.haze??0,oe=ao(e,t,o.sink,X),we=()=>o.beat>0?Lt(o.beat):void 0,_=f==="center",J=_?"center":f==="left"||f==="right"?"horizontal":"vertical",he=f==="right",Z=f==="top",W=N(Math.sqrt(A*b/lo),.6,2.2),ie=A/W,ve=b/W,O=Ko(J),ne=O;for(let[C,Y]of Object.entries({...uo,...o.wave}))typeof Y=="number"&&Number.isFinite(Y)&&(ne[C]=Y);O.palette=oi(u,o.palette),O.cornerRadius=0,O.hairlineWidth/=Math.sqrt(W),O.particleSize/=Math.sqrt(W);let ge=Pr(O),Le=Qo(O),L={data:new Float32Array(Le.length*3),count:0},ee=Br(),fe={x:0,y:0,a:0},x=_&&i?.isConnected?i.getBoundingClientRect():null,ae=he?A-t.x:t.x,Me=Z?b-t.y:t.y,ce;if(_)ce=x&&x.width>0?{x:x.left,y:x.top,w:x.width,h:x.height}:{x:ae-29*W,y:Me-29*W,w:58*W,h:58*W};else if(J==="horizontal"){let C=Math.min(b*.5,240*W);ce={x:-20*W,y:Me-C/2,w:40*W,h:C}}else{let C=Math.min(A-48*W,345*W);ce={x:ae-C/2,y:b-20*W,w:C,h:40*W}}let De={x:ce.x/W,y:ce.y/W,w:ce.w/W,h:ce.h/W},me=Math.min(2,devicePixelRatio||1,Math.sqrt(so/(A*b))),He=Math.max(1,Math.round(A*me)),Qe=Math.max(1,Math.round(b*me)),rt=C=>C.hasAttribute("data-glass-skip")||C===e,Rt=(C,Y)=>{let K=M[C];K.isConnected||document.body.appendChild(K),(K.width!==He||K.height!==Qe)&&(K.width=He,K.height=Qe);let re=K.getContext("2d");return re?(re.setTransform(he?-me:me,0,0,Z?-me:me,he?He:0,Z?Qe:0),re.globalAlpha=1,re.fillStyle=br(document.body),re.fillRect(0,0,A,b),pr(re,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:A,bottom:b},skip:rt}),I.setScreen(K,ie,ve,O.blur,Y),!0):!1};B.width=He,B.height=Qe,B.style.width=`${A}px`,B.style.height=`${b}px`,B.style.transform=he||Z?`scale(${he?-1:1}, ${Z?-1:1})`:"",I.clear();let ct=(C=0,Y=0)=>{let K=ee.radius-aa;if(K<=0)return"none";let re=[],be=(q,Q)=>re.push(`${(q-C).toFixed(1)}px ${(Q-Y).toFixed(1)}px`);for(let[q,Q]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])be(q*A,Q*b);let pe=Math.cos(ee.tilt),te=Math.sin(ee.tilt);for(let q=0;q<=56;q++){let Q=q/56*Math.PI*2,Ee=((Math.cos(Q)>=0?ee.spine:-ee.spine)+K*Math.cos(Q))/ee.squash,Ve=K*Math.sin(Q),Ut=(ee.ox+pe*Ee-te*Ve)*W,Nt=(ee.oy+te*Ee+pe*Ve)*W;be(he?A-Ut:Ut,Z?b-Nt:Nt)}return`polygon(evenodd, ${re.join(", ")})`},Dt=aa+O.swell+12,se="waiting",xe=performance.now(),Oe=0,ze=0,Ne=0,xt=1,Ze={gather:X,haze:V},mt=!1,lt=null,ot=null,Ue=new Set,it=()=>{for(let C of T.cut??[])C.style.clipPath=""},$e=()=>{let C=!!lt&&!ee.hasCleared;lt?.skipTransition(),G?.end(),G=null,U(),C&&mt&&(mt=!1,Rt(1,"content"))},Et=C=>{$e(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&to(C)},gt=()=>{lt=null,ot?.cancel(),ot=null,it();for(let C of oa)removeEventListener(C,Et,!0);v.removeAttribute("data-sweep"),eo(Ue),e?.removeAttribute("data-sweep-kept"),se==="run"&&$e()},qe=()=>{Ne=performance.now(),xt=Ze.gather,se="run"},zt=C=>C.catch(()=>{}).then(()=>{$e(),mt=!1,Rt(0,"content"),requestAnimationFrame(qe)}),St=()=>{se="turn",G?.still(),Rt(0,"content"),document.body.appendChild(B),ya(Ue),v.setAttribute("data-sweep",""),x&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),Y=!1,K=document.startViewTransition(async()=>{C=Promise.resolve().then(c),Y=!await Promise.race([C.then(()=>!0,()=>!0),Lt(er).then(()=>!1)]),Y||(mt=Rt(1,"revealed"),ya(Ue))});lt=K,K.finished.catch(()=>{}).then(gt),K.ready.then(()=>{if(Y){K.skipTransition(),zt(C);return}if(x)try{ot=v.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),ot.pause()}catch{}for(let re of oa)addEventListener(re,Et,{capture:!0,passive:!0});qe()},()=>{zt(C)})},kt=()=>{G?.end(),G=null,oe.end(),lt?.skipTransition(),it(),I.lost||I.clear(),B.remove(),Tt=!1,U()};Promise.all([l,Lt(o.gather)]).then(we).then(()=>{Oe=performance.now(),ze=Ze.gather,se="snap"},kt);let jt=x?Math.max(...[x.left,x.right].flatMap(C=>[x.top,x.bottom].map(Y=>Math.hypot(C-(x.left+x.width/2),Y-(x.top+x.height/2))))):0;return w.drive(()=>{if(!Tt)return!1;let C=performance.now(),{gather:Y,haze:K}=Ze;if(se==="waiting"||se==="snap"){let re=N((C-xe)/(o.gather+o.beat));if(Y=X+Math.max(0,o.hold-X)*tt(re)*re,K=V,se==="snap"){let be=Math.max(o.strike,ze),pe=be>0?o.snap*(1-ze/be):0,te=pe>0?N((C-Oe)/pe):1;if(Y=ze+(be-ze)*tr(te),K=V+(1-V)*tt(te),te>=1)return Ze={gather:Y,haze:K},G?.lean(Y,K),oe.to(Y),St(),!0}}else if(se==="run"){if(I.lost)return kt(),!1;let re=C-Ne,be=N(re/(ge*1e3)),pe=Math.max(0,1-re/Math.max(1,o.letGo))**2;if(Y=xt*pe,K=Math.min(1,xt)*pe,be>=1)return kt(),!1;if(Vo(be,De,ie,ve,O,null,ee),lt){if(ee.hasCleared)$e();else if(T.cut){T.cut[0].style.clipPath=ct();let q=G?.canvas.getBoundingClientRect();T.cut[1].style.clipPath=q?ct(q.left,q.top):""}ot&&(ot.currentTime=tt(N((ee.radius*W-jt-24)/(.3*b)))*1e3)}let te=0;for(let q of Le)Zo(q,ee,De,O,fe),!(fe.a<=.002)&&(L.data[te*3]=fe.x,L.data[te*3+1]=fe.y,L.data[te*3+2]=Math.floor(q.size*10)+Math.min(fe.a,.999),te++);L.count=te,I.setSize(ie,ve),I.setBlur(O.blur),I.render(ee,O,Jo(be*ge,ie,ve,0,O.rimPulse),L,{floor:0,gain:1,round:!0,same:!mt,release:mt?Dt:0})}return Ze={gather:Y,haze:K},G?.lean(Y,K),oe.to(Y),!0}),!0}function to(t){let e=a=>{if(n(),a.target!==document.documentElement)return;let l=document.elementFromPoint(t.clientX,t.clientY);!(l instanceof HTMLElement)||l===document.documentElement||(a.stopImmediatePropagation(),l.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),l.click())},i=setTimeout(()=>n(),1500),n=()=>{clearTimeout(i),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function ni({zone:t,along:e,lag:i,center:n,sideways:a,far:l}){let c=i+t,o=Math.ceil((c+t+1.5*e)/4),f=o*4,u=document.createElement("canvas");u.width=a?o:96,u.height=a?96:o;let d=u.getContext("2d");if(!d)return null;let w=d.createImageData(u.width,u.height);for(let F=0;F<96;F++){let U=N(((F+.5)/96-n)/.5,-1,1),B=c-i*U*U;for(let I=0;I<o;I++){let M=N(((I+.5)*4-B+t)/(2*t)),v=l?o-1-I:I;w.data[(a?F*u.width+v:v*u.width+F)*4+3]=Math.round(255*M*M*(3-2*M))}}d.putImageData(w,0,0);let T=u.toDataURL("image/png"),E=new Image;return E.src=T,E.decode?.().catch(()=>{}),{url:T,length:f,crest:c,read:E}}function ao(t,e,i,n){let a=i>0&&t instanceof HTMLElement?t:null;if(!a)return{to:o=>{},end:()=>{}};let l=a.getBoundingClientRect(),c={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${e.x-l.left}px ${e.y-l.top}px`,{to:o=>{a.style.transform=`scale(${(1/(1+i*We.pull*Math.max(0,o-n))).toFixed(4)})`},end:()=>{a.style.transformOrigin=c.origin,a.style.transform=c.transform}}}function li({at:t,keep:e,under:i=e,span:n,above:a,tune:l,work:c,change:o,...f}){let u={...Za,...l},d=f.from??u.from,w=f.colors!==void 0?f.colors:u.colors,T=or;or=null;let E=fo()&&!Tt?Oa():null,F=E&&u.look==="wave"?ri():null;if(E&&F)return ii({point:t,keep:e,under:i,span:n,above:a,work:c,change:o,S:u,from:d,colors:w?.length?w:null,taken:T,engine:E,w:F});let U=E&&ti();if(!E||!U)return T?.lean.end(),!1;Tt=!0;let B=e instanceof HTMLElement?e:null,I=B?.contains(document.activeElement)?document.activeElement:null;B&&(B.inert=!0);let{canvas:M,gl:v,at:A}=U,b=document.documentElement,$=innerWidth,G=innerHeight,X=Math.min(2,devicePixelRatio||1),V=T?.lean.canvas.isConnected?T:null,oe=V?V.lean:rr(t,n,e,a),we=V?.gather??0,_=V?.haze??0,J=ao(e,t,u.sink,we),he=()=>u.beat>0?Lt(u.beat):void 0,Z=w?.length?w:null,W=d==="center",ie=d==="left"||d==="right",ve=d==="bottom"||d==="right",O=u.wake>0&&!!Z,ne=Math.max(.2,u.linger),ge=O?ne:Math.max(.2,Math.sqrt(4.6/u.tight)),Le=Math.hypot(Math.max(t.x,$-t.x),Math.max(t.y,G-t.y))/G,L=W?{start:0,end:Le+ge}:{start:-.2,end:1+ge+u.curve},ee=N(ie?t.y/G:t.x/$),fe=(C,Y)=>{let K=ve?1-Y:Y;return ie?[K*$,C*G]:[C*$,K*G]},x=(C,Y=0,K=0)=>{let re=L.start+(L.end-L.start)*C,be=[],pe=(te,q)=>be.push(`${(te-Y).toFixed(1)}px ${(q-K).toFixed(1)}px`);if(W){let te=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[q,Q]of te)pe(q*$,Q*G);for(let q=0;q<=48;q++){let Q=q/48*Math.PI*2;pe(t.x+Math.cos(Q)*re*G,t.y+Math.sin(Q)*re*G)}return`polygon(evenodd, ${be.join(", ")})`}for(let te=0;te<=32;te++){let q=-.02+1.04*te/32,Q=N((q-ee)/.5,-1,1);pe(...fe(q,re-u.curve*Q*Q))}return pe(...fe(1.02,re+3)),pe(...fe(-.02,re+3)),`polygon(${be.join(", ")})`},ae=ie?$:G,Me=W?0:Math.max(0,u.soft)*.5*ae/Math.sqrt(u.tight),ce=Me>0?ni({zone:Me,along:ae,lag:u.curve*ae,center:ee,sideways:ie,far:ve}):null,De=((W?Le:1+u.curve+Me/ae)-L.start)/(L.end-L.start);M.width=Math.round($*X),M.height=Math.round(G*X),M.style.width=`${$}px`,M.style.height=`${G}px`,v.viewport(0,0,M.width,M.height),v.uniform2f(A.uRes,M.width,M.height),v.uniform1f(A.uTight,u.tight),v.uniform2f(A.uTravel,L.start,L.end),v.uniform1f(A.uHue,U.hue),v.uniform1f(A.uBrightness,b.getAttribute("data-theme")==="dark"?u.dim:u.brightness),v.uniform1f(A.uSwell,u.swell),v.uniform1f(A.uCurve,u.curve),v.uniform1f(A.uCenter,ee),v.uniform1f(A.uFrom,ro.indexOf(d)),v.uniform2f(A.uOrigin,t.x*X,t.y*X),v.uniform1f(A.uEdge,u.edge*X),v.uniform1f(A.uTones,u.tones),v.uniform1f(A.uWake,u.wake*X),v.uniform1f(A.uLine,Math.max(.5,u.line)*X),v.uniform1f(A.uDots,u.dots),v.uniform1f(A.uDpr,X),v.uniform1f(A.uLinger,ne);let me=W&&i?i.getBoundingClientRect():null,He=()=>{let C=i?.isConnected?i.getBoundingClientRect():null;if(!i||!C||C.width<=0)return;let Y=Math.min(C.width/2,C.height/2,parseFloat(getComputedStyle(i).borderTopLeftRadius)||0);v.uniform4f(A.uUnder,(C.left+C.width/2)*X,(C.top+C.height/2)*X,C.width/2*X,C.height/2*X),v.uniform1f(A.uUnderR,Y*X)};v.uniform4f(A.uUnder,0,0,0,0),me&&He();let Qe=me?Math.max(Math.hypot(me.left-t.x,me.top-t.y),Math.hypot(me.right-t.x,me.top-t.y),Math.hypot(me.left-t.x,me.bottom-t.y),Math.hypot(me.right-t.x,me.bottom-t.y)):0,rt=[(Qe+24)/(L.end*G),(Qe+24)/(L.end*G)+.3/L.end].map(C=>N(C,0,.98)),Rt=C=>1-tt(N((C-rt[0])/Math.max(.001,rt[1]-rt[0])));if(v.uniform1f(A.uStops,Z?1:0),Z)for(let C=0;C<4;C++)v.uniform3f(A[`uC${C}`],...ar(Z[C%Z.length]));let{a:ct,b:Dt,c:se,d:xe}=u.palette;v.uniform3f(A.uPalA,ct[0],ct[1],ct[2]),v.uniform3f(A.uPalB,Dt[0],Dt[1],Dt[2]),v.uniform3f(A.uPalC,se[0],se[1],se[2]),v.uniform3f(A.uPalD,xe[0],xe[1],xe[2]),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(M);let Oe=u.hold>=u.strike,ze="waiting",Ne=performance.now(),xt=0,Ze=0,mt=0,lt=1,ot=1,Ue={gather:we,haze:_,progress:0,strength:0},it=null,$e=[],Et=new Set,gt=()=>{it?.skipTransition(),oe?.end(),oe=null},qe=C=>{gt(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&to(C)},zt=()=>{it=null;for(let C of $e)C.cancel();$e=[];for(let C of oa)removeEventListener(C,qe,!0);b.removeAttribute("data-sweep"),eo(Et),e?.removeAttribute("data-sweep-kept"),ze==="run"&&gt()},St=()=>{mt=performance.now(),lt=Ue.strength,ot=Ue.gather,ze="run"},kt=()=>{ze="turn",oe?.still(),ya(Et),b.setAttribute("data-sweep",""),me&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),Y=!1,K=document.startViewTransition(async()=>{C=Promise.resolve().then(o),Y=!await Promise.race([C.then(()=>!0,()=>!0),Lt(er).then(()=>!1)]),Y||ya(Et)});it=K,K.finished.catch(()=>{}).then(zt),K.ready.then(()=>{if(Y){K.skipTransition(),C.catch(()=>{}).then(()=>{gt(),requestAnimationFrame(St)});return}let re=(q,Q=0,Ee=0)=>{try{let Ve=b.animate({clipPath:[x(0,Q,Ee),x(1,Q,Ee)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:q});Ve.pause(),$e.push(Ve)}catch{}},be=(q,Q=0,Ee=0)=>{if(!ce)return!1;try{let Ve=la=>{let Ra=(L.start+(L.end-L.start)*la)*ae-ce.crest,Ea=ve?ae-Ra-ce.length:Ra;return ie?`${(Ea-Q).toFixed(1)}px ${-Ee}px`:`${-Q}px ${(Ea-Ee).toFixed(1)}px`},Ut=ie?`${ce.length}px ${G}px`:`${$}px ${ce.length}px`,Nt=`url("${ce.url}")`,Ta=b.animate({maskImage:[Nt,Nt],maskSize:[Ut,Ut],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Ve(0),Ve(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:q});return Ta.pause(),$e.push(Ta),!0}catch{return!1}},pe=(q,Q=0,Ee=0)=>{be(q,Q,Ee)||re(q,Q,Ee)};pe("::view-transition-old(root)");let te=oe?.canvas.getBoundingClientRect();if(te&&pe("::view-transition-new(sweep-lean)",te.left,te.top),me)try{let q=b.animate({opacity:[1,1,0,0],offset:[0,rt[0],rt[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});q.pause(),$e.push(q)}catch{}for(let q of oa)addEventListener(q,qe,{capture:!0,passive:!0});St()},()=>C.catch(()=>{}).then(()=>{gt(),St()}))},jt=()=>{oe?.end(),oe=null,J.end(),it?.skipTransition(),M.remove(),Tt=!1,B&&(B.inert=!1,I?.isConnected&&document.activeElement===document.body&&I.focus({preventScroll:!0}))};return Promise.all([c,Lt(u.gather)]).then(he).then(()=>{xt=performance.now(),Ze=Ue.gather,ze="snap"},jt),E.drive(()=>{if(!Tt)return!1;let C=performance.now(),{gather:Y,haze:K,progress:re,strength:be}=Ue,pe={along:0,ring:0};if(ze==="waiting"||ze==="snap"){let te=N((C-Ne)/(u.gather+u.beat));if(Y=we+Math.max(0,u.hold-we)*tt(te)*te,K=Oe?Math.max(_,Math.min(1,Y)):_,be=(Oe?1:.55)*tt(te),re=u.peek*tt(te),ze==="snap"){let q=Math.max(u.strike,Ze),Q=q>0?u.snap*(1-Ze/q):0,Ee=Q>0?N((C-xt)/Q):1;Y=Ze+(q-Ze)*tr(Ee),K=_+(1-_)*tt(Ee),be=Math.max(be,tt(Ee)),Ee>=1&&kt()}}else if(ze==="run"){let te=C-mt,q=N(te/u.run),Q=Math.max(0,1-te/u.release)**2;Y=ot*Q,K=Math.min(1,ot)*Q;let Ee=u.rippleRun>0?N(te/u.rippleRun):1;pe={along:We.peek+(1-We.peek)*(1-(1-Ee)**2.4),ring:u.ripple*(1-Ee)**1.2*tt(N(te/u.ramp))},re=u.peek+(1-u.peek)*(1-(1-q)**2.4),be=(O?1-tt(N((q-.7)/.3)):(1-q)**1.2)*(lt+(1-lt)*tt(N(te/u.ramp)));for(let Ve of $e)Ve.currentTime=N(re)*1e3;if(it&&re>=De&&gt(),q>=1)return jt(),!1}return Ue={gather:Y,haze:K,progress:re,strength:be},oe?.lean(Y,K),J.to(Y),oe?.ripple(pe.along,pe.ring),v.uniform1f(A.uTime,(C-U.born)/1e3),v.uniform1f(A.uProgress,re),v.uniform1f(A.uAlpha,N(be*u.alpha,0,1.5)),v.uniform1f(A.uUnderA,ze==="run"?Rt(re):1),v.uniform1f(A.uDusk,N(u.dusk)*N(Y)),me&&He(),v.clear(v.COLOR_BUFFER_BIT),v.drawArrays(v.TRIANGLE_STRIP,0,4),!0}),!0}function si(t,e=Za.from){let i=t.getBoundingClientRect(),n=e==="center"&&t.matches('[role="slider"]'),a={x:n?i.right-i.height/2:i.left+i.width/2,y:i.top+i.height/2},l=0;for(let d of document.querySelectorAll("[data-sweep-above]"))l=Math.max(l,d.getBoundingClientRect().bottom);let c=l<a.y?l:0,o=e==="top"?{x:a.x,y:c}:e==="bottom"?{x:a.x,y:innerHeight}:e==="left"?{x:0,y:a.y}:e==="right"?{x:innerWidth,y:a.y}:a,f=e==="center"&&l<a.y?(a.y-l)/We.reach:1/0,u=n&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:o,keep:t.closest("[data-sweep-keep]")??t,under:u,span:Math.min(innerWidth,innerHeight,f),above:c,from:e}}var ro,Za,oo,er,oa,io,no,Kt,ia,lo,so,uo,ho,na,tt,tr,ar,Lt,Tt,fo,rr,or,ui=Wt(()=>{"use strict";wr(),Sr(),Yo(),$r(),ei(),ro=["top","bottom","left","right","center"],Za={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},oo=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,er=200,oa=["pointerdown","wheel","keydown"],io=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,no=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,lo=393*852,so=9e6,uo={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0},ho=t=>{let[e,i,n]=ar(t);return[e*255,i*255,n*255]},na=(t,e,i)=>[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i,t[2]+(e[2]-t[2])*i],tt=t=>t*t*(3-2*t),tr=t=>1-(1-t)**3,ar=t=>{let e=t.replace("#",""),i=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(i>>16)/255,(i>>8&255)/255,(i&255)/255]},Lt=t=>new Promise(e=>setTimeout(e,t)),Tt=!1,fo=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,rr=(t,e,i,n)=>qo(t,{span:e??Math.min(innerWidth,innerHeight),keep:i,above:n,skip:i&&(a=>a===i)}),or=null}),hi={look:"band",gather:220,hold:1,strike:1,snap:220,release:120,run:1050,tight:28,curve:.12,alpha:1.1,brightness:1.15,dim:1.15,swell:.15,tones:0,soft:1.2,dusk:.09},di={dark:{a:[.6845,.4668,.5485],b:[.3523,.3275,.4449],c:[.5,.5,.5],d:[.8777,.2144,.525]},light:{a:[.2145,.5587,.8347],b:[.258,.2285,.173],c:[.5,.5,.5],d:[.3511,.9302,.6401]}};ui();var fi="(max-width: 768px)",ci="(prefers-reduced-motion: reduce)",co="data-lanxu-turn-css",ft="data-lanxu-turn",Ma="--lanxu-turn-origin",mi=`
html[${ft}="mobile"] { view-transition-name: root !important; }
html[${ft}="mobile"]::view-transition { pointer-events: none; }
html[${ft}="mobile"]::view-transition-image-pair(root) { isolation: auto; }
html[${ft}="mobile"]::view-transition-old(root),
html[${ft}="mobile"]::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
  opacity: 1;
}
html[${ft}="mobile"]::view-transition-old(root) { z-index: 1; }
html[${ft}="mobile"]::view-transition-new(root) { z-index: 2; }
@media (prefers-reduced-motion: no-preference) {
  html[${ft}="mobile"]::view-transition-new(root) {
    animation: lanxu-turn-reveal .42s cubic-bezier(.2, .68, .22, 1) both;
  }
  @keyframes lanxu-turn-reveal {
    from { clip-path: circle(0 at var(${Ma}, 50% 50%)); }
    to { clip-path: circle(150vmax at var(${Ma}, 50% 50%)); }
  }
}
`,pi=0,at=null;function gi(t){if(typeof t=="function")try{t()}catch{}}function mo(t,e,i){return Math.min(i,Math.max(e,t))}function xi(t){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(t).matches}catch{return!1}}function wi(){if(typeof window>"u")return!1;if(typeof window.matchMedia=="function")try{return window.matchMedia(fi).matches}catch{}return window.innerWidth<=768}function vi(t){if(!t||typeof t!="object")return null;let e=t;if(typeof e.getBoundingClientRect!="function"||!e.isConnected||e.ownerDocument!==document)return null;let i;try{i=e.getBoundingClientRect()}catch{return null}return!Number.isFinite(i.left)||!Number.isFinite(i.top)||i.width<=0&&i.height<=0?null:i}function bi(){let t=document.head||document.documentElement;if(!t||document.querySelector(`style[${co}]`))return;let e=document.createElement("style");e.setAttribute(co,""),e.textContent=mi,t.appendChild(e)}function yi(t,e,i){bi();let n=document.documentElement,a=mo(t.left+t.width/2,0,window.innerWidth),l=mo(t.top+t.height/2,0,window.innerHeight);n.style.setProperty(Ma,`${a.toFixed(1)}px ${l.toFixed(1)}px`),n.setAttribute(ft,"mobile");let c=null,o=!1,f=0,u=()=>{document.hidden&&(i(),w())},d=()=>{o||(o=!0,window.clearTimeout(f),document.removeEventListener("visibilitychange",u),(!at||at.id===e)&&(n.getAttribute(ft)==="mobile"&&n.removeAttribute(ft),n.style.removeProperty(Ma),at&&at.id===e&&(at=null)))},w=()=>{try{c?.skipTransition()}catch{}d()};at={id:e,kind:"mobile",flushCommit:i,abort:w},document.addEventListener("visibilitychange",u),f=window.setTimeout(()=>{i(),w()},1200);try{if(c=document.startViewTransition(()=>{i()}),!c||typeof c.finished?.then!="function"){i(),d();return}c.updateCallbackDone?.catch?.(()=>{}),c.ready?.catch?.(()=>{i()}),c.finished.then(d,d)}catch{i(),d()}}function Mi(t,e,i,n){let a=!1,l=0,c=()=>{document.hidden&&(n(),o())},o=()=>{a||(a=!0,window.clearTimeout(l),document.removeEventListener("visibilitychange",c),at&&at.id===i&&(at=null))};at={id:i,kind:"desktop",flushCommit:n,abort:o},document.addEventListener("visibilitychange",c),l=window.setTimeout(()=>{n(),o()},1800);let f=!1,u=null,d=!1,w=null;try{let{at:T,keep:E,above:F}=si(e,"center");if(u=E instanceof HTMLElement?E:null,d=u?u.inert:!1,w=u&&document.activeElement instanceof HTMLElement&&u.contains(document.activeElement)?document.activeElement:null,f=li({at:T,keep:E,above:F,from:"top",colors:null,tune:{...hi,palette:di[t]},work:Promise.resolve(),change:()=>{n(),o()}}),f&&u&&!d&&u.inert&&(u.inert=!1,w&&w.isConnected&&document.activeElement!==w))try{w.focus({preventScroll:!0})}catch{}}catch{u&&!d&&u.inert&&(u.inert=!1),f=!1}f||(n(),o())}function Ti(t,e,i){if(typeof i!="function")return;if(at){let f=at;at=null,f.flushCommit(),f.abort()}let n=!1,a=()=>{n||(n=!0,gi(i))};if(typeof window>"u"||typeof document>"u"||!document.documentElement||!document.body||document.hidden||window.innerWidth<1||window.innerHeight<1||xi(ci)||typeof document.startViewTransition!="function"){a();return}let l=vi(e);if(!l){a();return}let c=t==="dark"?"dark":"light",o=++pi;if(wi()){yi(l,o,a);return}Mi(c,e,o,a)}typeof window<"u"&&(window.LanxuTurn=Ti)})();
