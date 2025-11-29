var Ct=Object.defineProperty;var Xe=t=>{throw TypeError(t)};var qt=(t,e,s)=>e in t?Ct(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var u=(t,e,s)=>qt(t,typeof e!="symbol"?e+"":e,s),Ge=(t,e,s)=>e.has(t)||Xe("Cannot "+s);var o=(t,e,s)=>(Ge(t,e,"read from private field"),s?s.call(t):e.get(t)),m=(t,e,s)=>e.has(t)?Xe("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),g=(t,e,s,a)=>(Ge(t,e,"write to private field"),a?a.call(t,s):e.set(t,s),s),f=(t,e,s)=>(Ge(t,e,"access private method"),s);var Je=(t,e,s,a)=>({set _(r){g(t,e,r,s)},get _(){return o(t,e,a)}});var Ze=(t,e,s)=>(a,r)=>{let i=-1;return n(0);async function n(d){if(d<=i)throw new Error("next() called multiple times");i=d;let l,c=!1,h;if(t[d]?(h=t[d][0][0],a.req.routeIndex=d):h=d===t.length&&r||void 0,h)try{l=await h(a,()=>n(d+1))}catch(p){if(p instanceof Error&&e)a.error=p,l=await e(p,a),c=!0;else throw p}else a.finalized===!1&&s&&(l=await s(a));return l&&(a.finalized===!1||c)&&(a.res=l),a}},zt=Symbol(),Nt=async(t,e=Object.create(null))=>{const{all:s=!1,dot:a=!1}=e,i=(t instanceof bt?t.raw.headers:t.headers).get("Content-Type");return i!=null&&i.startsWith("multipart/form-data")||i!=null&&i.startsWith("application/x-www-form-urlencoded")?Ht(t,{all:s,dot:a}):{}};async function Ht(t,e){const s=await t.formData();return s?Qt(s,e):{}}function Qt(t,e){const s=Object.create(null);return t.forEach((a,r)=>{e.all||r.endsWith("[]")?Tt(s,r,a):s[r]=a}),e.dot&&Object.entries(s).forEach(([a,r])=>{a.includes(".")&&(Mt(s,a,r),delete s[a])}),s}var Tt=(t,e,s)=>{t[e]!==void 0?Array.isArray(t[e])?t[e].push(s):t[e]=[t[e],s]:e.endsWith("[]")?t[e]=[s]:t[e]=s},Mt=(t,e,s)=>{let a=t;const r=e.split(".");r.forEach((i,n)=>{n===r.length-1?a[i]=s:((!a[i]||typeof a[i]!="object"||Array.isArray(a[i])||a[i]instanceof File)&&(a[i]=Object.create(null)),a=a[i])})},gt=t=>{const e=t.split("/");return e[0]===""&&e.shift(),e},Ft=t=>{const{groups:e,path:s}=_t(t),a=gt(s);return Gt(a,e)},_t=t=>{const e=[];return t=t.replace(/\{[^}]+\}/g,(s,a)=>{const r=`@${a}`;return e.push([r,s]),r}),{groups:e,path:t}},Gt=(t,e)=>{for(let s=e.length-1;s>=0;s--){const[a]=e[s];for(let r=t.length-1;r>=0;r--)if(t[r].includes(a)){t[r]=t[r].replace(a,e[s][1]);break}}return t},qe={},Ut=(t,e)=>{if(t==="*")return"*";const s=t.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(s){const a=`${t}#${e}`;return qe[a]||(s[2]?qe[a]=e&&e[0]!==":"&&e[0]!=="*"?[a,s[1],new RegExp(`^${s[2]}(?=/${e})`)]:[t,s[1],new RegExp(`^${s[2]}$`)]:qe[a]=[t,s[1],!0]),qe[a]}return null},Ke=(t,e)=>{try{return e(t)}catch{return t.replace(/(?:%[0-9A-Fa-f]{2})+/g,s=>{try{return e(s)}catch{return s}})}},Yt=t=>Ke(t,decodeURI),ut=t=>{const e=t.url,s=e.indexOf("/",e.indexOf(":")+4);let a=s;for(;a<e.length;a++){const r=e.charCodeAt(a);if(r===37){const i=e.indexOf("?",a),n=e.slice(s,i===-1?void 0:i);return Yt(n.includes("%25")?n.replace(/%25/g,"%2525"):n)}else if(r===63)break}return e.slice(s,a)},Bt=t=>{const e=ut(t);return e.length>1&&e.at(-1)==="/"?e.slice(0,-1):e},pe=(t,e,...s)=>(s.length&&(e=pe(e,...s)),`${(t==null?void 0:t[0])==="/"?"":"/"}${t}${e==="/"?"":`${(t==null?void 0:t.at(-1))==="/"?"":"/"}${(e==null?void 0:e[0])==="/"?e.slice(1):e}`}`),pt=t=>{if(t.charCodeAt(t.length-1)!==63||!t.includes(":"))return null;const e=t.split("/"),s=[];let a="";return e.forEach(r=>{if(r!==""&&!/\:/.test(r))a+="/"+r;else if(/\:/.test(r))if(/\?/.test(r)){s.length===0&&a===""?s.push("/"):s.push(a);const i=r.replace("?","");a+="/"+i,s.push(a)}else a+="/"+r}),s.filter((r,i,n)=>n.indexOf(r)===i)},Ue=t=>/[%+]/.test(t)?(t.indexOf("+")!==-1&&(t=t.replace(/\+/g," ")),t.indexOf("%")!==-1?Ke(t,ft):t):t,mt=(t,e,s)=>{let a;if(!s&&e&&!/[%+]/.test(e)){let n=t.indexOf("?",8);if(n===-1)return;for(t.startsWith(e,n+1)||(n=t.indexOf(`&${e}`,n+1));n!==-1;){const d=t.charCodeAt(n+e.length+1);if(d===61){const l=n+e.length+2,c=t.indexOf("&",l);return Ue(t.slice(l,c===-1?void 0:c))}else if(d==38||isNaN(d))return"";n=t.indexOf(`&${e}`,n+1)}if(a=/[%+]/.test(t),!a)return}const r={};a??(a=/[%+]/.test(t));let i=t.indexOf("?",8);for(;i!==-1;){const n=t.indexOf("&",i+1);let d=t.indexOf("=",i);d>n&&n!==-1&&(d=-1);let l=t.slice(i+1,d===-1?n===-1?void 0:n:d);if(a&&(l=Ue(l)),i=n,l==="")continue;let c;d===-1?c="":(c=t.slice(d+1,n===-1?void 0:n),a&&(c=Ue(c))),s?(r[l]&&Array.isArray(r[l])||(r[l]=[]),r[l].push(c)):r[l]??(r[l]=c)}return e?r[e]:r},Wt=mt,Kt=(t,e)=>mt(t,e,!0),ft=decodeURIComponent,et=t=>Ke(t,ft),be,R,M,vt,yt,Be,G,at,bt=(at=class{constructor(t,e="/",s=[[]]){m(this,M);u(this,"raw");m(this,be);m(this,R);u(this,"routeIndex",0);u(this,"path");u(this,"bodyCache",{});m(this,G,t=>{const{bodyCache:e,raw:s}=this,a=e[t];if(a)return a;const r=Object.keys(e)[0];return r?e[r].then(i=>(r==="json"&&(i=JSON.stringify(i)),new Response(i)[t]())):e[t]=s[t]()});this.raw=t,this.path=e,g(this,R,s),g(this,be,{})}param(t){return t?f(this,M,vt).call(this,t):f(this,M,yt).call(this)}query(t){return Wt(this.url,t)}queries(t){return Kt(this.url,t)}header(t){if(t)return this.raw.headers.get(t)??void 0;const e={};return this.raw.headers.forEach((s,a)=>{e[a]=s}),e}async parseBody(t){var e;return(e=this.bodyCache).parsedBody??(e.parsedBody=await Nt(this,t))}json(){return o(this,G).call(this,"text").then(t=>JSON.parse(t))}text(){return o(this,G).call(this,"text")}arrayBuffer(){return o(this,G).call(this,"arrayBuffer")}blob(){return o(this,G).call(this,"blob")}formData(){return o(this,G).call(this,"formData")}addValidatedData(t,e){o(this,be)[t]=e}valid(t){return o(this,be)[t]}get url(){return this.raw.url}get method(){return this.raw.method}get[zt](){return o(this,R)}get matchedRoutes(){return o(this,R)[0].map(([[,t]])=>t)}get routePath(){return o(this,R)[0].map(([[,t]])=>t)[this.routeIndex].path}},be=new WeakMap,R=new WeakMap,M=new WeakSet,vt=function(t){const e=o(this,R)[0][this.routeIndex][1][t],s=f(this,M,Be).call(this,e);return s&&/\%/.test(s)?et(s):s},yt=function(){const t={},e=Object.keys(o(this,R)[0][this.routeIndex][1]);for(const s of e){const a=f(this,M,Be).call(this,o(this,R)[0][this.routeIndex][1][s]);a!==void 0&&(t[s]=/\%/.test(a)?et(a):a)}return t},Be=function(t){return o(this,R)[1]?o(this,R)[1][t]:t},G=new WeakMap,at),Vt={Stringify:1},wt=async(t,e,s,a,r)=>{typeof t=="object"&&!(t instanceof String)&&(t instanceof Promise||(t=t.toString()),t instanceof Promise&&(t=await t));const i=t.callbacks;return i!=null&&i.length?(r?r[0]+=t:r=[t],Promise.all(i.map(d=>d({phase:e,buffer:r,context:a}))).then(d=>Promise.all(d.filter(Boolean).map(l=>wt(l,e,!1,a,r))).then(()=>r[0]))):Promise.resolve(t)},Xt="text/plain; charset=UTF-8",Ye=(t,e)=>({"Content-Type":t,...e}),Re,Oe,N,ve,H,E,Se,ye,we,Z,Ie,Le,U,me,rt,Jt=(rt=class{constructor(t,e){m(this,U);m(this,Re);m(this,Oe);u(this,"env",{});m(this,N);u(this,"finalized",!1);u(this,"error");m(this,ve);m(this,H);m(this,E);m(this,Se);m(this,ye);m(this,we);m(this,Z);m(this,Ie);m(this,Le);u(this,"render",(...t)=>(o(this,ye)??g(this,ye,e=>this.html(e)),o(this,ye).call(this,...t)));u(this,"setLayout",t=>g(this,Se,t));u(this,"getLayout",()=>o(this,Se));u(this,"setRenderer",t=>{g(this,ye,t)});u(this,"header",(t,e,s)=>{this.finalized&&g(this,E,new Response(o(this,E).body,o(this,E)));const a=o(this,E)?o(this,E).headers:o(this,Z)??g(this,Z,new Headers);e===void 0?a.delete(t):s!=null&&s.append?a.append(t,e):a.set(t,e)});u(this,"status",t=>{g(this,ve,t)});u(this,"set",(t,e)=>{o(this,N)??g(this,N,new Map),o(this,N).set(t,e)});u(this,"get",t=>o(this,N)?o(this,N).get(t):void 0);u(this,"newResponse",(...t)=>f(this,U,me).call(this,...t));u(this,"body",(t,e,s)=>f(this,U,me).call(this,t,e,s));u(this,"text",(t,e,s)=>!o(this,Z)&&!o(this,ve)&&!e&&!s&&!this.finalized?new Response(t):f(this,U,me).call(this,t,e,Ye(Xt,s)));u(this,"json",(t,e,s)=>f(this,U,me).call(this,JSON.stringify(t),e,Ye("application/json",s)));u(this,"html",(t,e,s)=>{const a=r=>f(this,U,me).call(this,r,e,Ye("text/html; charset=UTF-8",s));return typeof t=="object"?wt(t,Vt.Stringify,!1,{}).then(a):a(t)});u(this,"redirect",(t,e)=>{const s=String(t);return this.header("Location",/[^\x00-\xFF]/.test(s)?encodeURI(s):s),this.newResponse(null,e??302)});u(this,"notFound",()=>(o(this,we)??g(this,we,()=>new Response),o(this,we).call(this,this)));g(this,Re,t),e&&(g(this,H,e.executionCtx),this.env=e.env,g(this,we,e.notFoundHandler),g(this,Le,e.path),g(this,Ie,e.matchResult))}get req(){return o(this,Oe)??g(this,Oe,new bt(o(this,Re),o(this,Le),o(this,Ie))),o(this,Oe)}get event(){if(o(this,H)&&"respondWith"in o(this,H))return o(this,H);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,H))return o(this,H);throw Error("This context has no ExecutionContext")}get res(){return o(this,E)||g(this,E,new Response(null,{headers:o(this,Z)??g(this,Z,new Headers)}))}set res(t){if(o(this,E)&&t){t=new Response(t.body,t);for(const[e,s]of o(this,E).headers.entries())if(e!=="content-type")if(e==="set-cookie"){const a=o(this,E).headers.getSetCookie();t.headers.delete("set-cookie");for(const r of a)t.headers.append("set-cookie",r)}else t.headers.set(e,s)}g(this,E,t),this.finalized=!0}get var(){return o(this,N)?Object.fromEntries(o(this,N)):{}}},Re=new WeakMap,Oe=new WeakMap,N=new WeakMap,ve=new WeakMap,H=new WeakMap,E=new WeakMap,Se=new WeakMap,ye=new WeakMap,we=new WeakMap,Z=new WeakMap,Ie=new WeakMap,Le=new WeakMap,U=new WeakSet,me=function(t,e,s){const a=o(this,E)?new Headers(o(this,E).headers):o(this,Z)??new Headers;if(typeof e=="object"&&"headers"in e){const i=e.headers instanceof Headers?e.headers:new Headers(e.headers);for(const[n,d]of i)n.toLowerCase()==="set-cookie"?a.append(n,d):a.set(n,d)}if(s)for(const[i,n]of Object.entries(s))if(typeof n=="string")a.set(i,n);else{a.delete(i);for(const d of n)a.append(i,d)}const r=typeof e=="number"?e:(e==null?void 0:e.status)??o(this,ve);return new Response(t,{status:r,headers:a})},rt),y="ALL",Zt="all",es=["get","post","put","delete","options","patch"],$t="Can not add a route since the matcher is already built.",xt=class extends Error{},ts="__COMPOSED_HANDLER",ss=t=>t.text("404 Not Found",404),tt=(t,e)=>{if("getResponse"in t){const s=t.getResponse();return e.newResponse(s.body,s)}return console.error(t),e.text("Internal Server Error",500)},S,w,Et,I,X,ze,Ne,it,kt=(it=class{constructor(e={}){m(this,w);u(this,"get");u(this,"post");u(this,"put");u(this,"delete");u(this,"options");u(this,"patch");u(this,"all");u(this,"on");u(this,"use");u(this,"router");u(this,"getPath");u(this,"_basePath","/");m(this,S,"/");u(this,"routes",[]);m(this,I,ss);u(this,"errorHandler",tt);u(this,"onError",e=>(this.errorHandler=e,this));u(this,"notFound",e=>(g(this,I,e),this));u(this,"fetch",(e,...s)=>f(this,w,Ne).call(this,e,s[1],s[0],e.method));u(this,"request",(e,s,a,r)=>e instanceof Request?this.fetch(s?new Request(e,s):e,a,r):(e=e.toString(),this.fetch(new Request(/^https?:\/\//.test(e)?e:`http://localhost${pe("/",e)}`,s),a,r)));u(this,"fire",()=>{addEventListener("fetch",e=>{e.respondWith(f(this,w,Ne).call(this,e.request,e,void 0,e.request.method))})});[...es,Zt].forEach(i=>{this[i]=(n,...d)=>(typeof n=="string"?g(this,S,n):f(this,w,X).call(this,i,o(this,S),n),d.forEach(l=>{f(this,w,X).call(this,i,o(this,S),l)}),this)}),this.on=(i,n,...d)=>{for(const l of[n].flat()){g(this,S,l);for(const c of[i].flat())d.map(h=>{f(this,w,X).call(this,c.toUpperCase(),o(this,S),h)})}return this},this.use=(i,...n)=>(typeof i=="string"?g(this,S,i):(g(this,S,"*"),n.unshift(i)),n.forEach(d=>{f(this,w,X).call(this,y,o(this,S),d)}),this);const{strict:a,...r}=e;Object.assign(this,r),this.getPath=a??!0?e.getPath??ut:Bt}route(e,s){const a=this.basePath(e);return s.routes.map(r=>{var n;let i;s.errorHandler===tt?i=r.handler:(i=async(d,l)=>(await Ze([],s.errorHandler)(d,()=>r.handler(d,l))).res,i[ts]=r.handler),f(n=a,w,X).call(n,r.method,r.path,i)}),this}basePath(e){const s=f(this,w,Et).call(this);return s._basePath=pe(this._basePath,e),s}mount(e,s,a){let r,i;a&&(typeof a=="function"?i=a:(i=a.optionHandler,a.replaceRequest===!1?r=l=>l:r=a.replaceRequest));const n=i?l=>{const c=i(l);return Array.isArray(c)?c:[c]}:l=>{let c;try{c=l.executionCtx}catch{}return[l.env,c]};r||(r=(()=>{const l=pe(this._basePath,e),c=l==="/"?0:l.length;return h=>{const p=new URL(h.url);return p.pathname=p.pathname.slice(c)||"/",new Request(p,h)}})());const d=async(l,c)=>{const h=await s(r(l.req.raw),...n(l));if(h)return h;await c()};return f(this,w,X).call(this,y,pe(e,"*"),d),this}},S=new WeakMap,w=new WeakSet,Et=function(){const e=new kt({router:this.router,getPath:this.getPath});return e.errorHandler=this.errorHandler,g(e,I,o(this,I)),e.routes=this.routes,e},I=new WeakMap,X=function(e,s,a){e=e.toUpperCase(),s=pe(this._basePath,s);const r={basePath:this._basePath,path:s,method:e,handler:a};this.router.add(e,s,[a,r]),this.routes.push(r)},ze=function(e,s){if(e instanceof Error)return this.errorHandler(e,s);throw e},Ne=function(e,s,a,r){if(r==="HEAD")return(async()=>new Response(null,await f(this,w,Ne).call(this,e,s,a,"GET")))();const i=this.getPath(e,{env:a}),n=this.router.match(r,i),d=new Jt(e,{path:i,matchResult:n,env:a,executionCtx:s,notFoundHandler:o(this,I)});if(n[0].length===1){let c;try{c=n[0][0][0][0](d,async()=>{d.res=await o(this,I).call(this,d)})}catch(h){return f(this,w,ze).call(this,h,d)}return c instanceof Promise?c.then(h=>h||(d.finalized?d.res:o(this,I).call(this,d))).catch(h=>f(this,w,ze).call(this,h,d)):c??o(this,I).call(this,d)}const l=Ze(n[0],this.errorHandler,o(this,I));return(async()=>{try{const c=await l(d);if(!c.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return c.res}catch(c){return f(this,w,ze).call(this,c,d)}})()},it),At=[];function as(t,e){const s=this.buildAllMatchers(),a=(r,i)=>{const n=s[r]||s[y],d=n[2][i];if(d)return d;const l=i.match(n[0]);if(!l)return[[],At];const c=l.indexOf("",1);return[n[1][c],l]};return this.match=a,a(t,e)}var Qe="[^/]+",De=".*",je="(?:|/.*)",fe=Symbol(),rs=new Set(".\\+*[^]$()");function is(t,e){return t.length===1?e.length===1?t<e?-1:1:-1:e.length===1||t===De||t===je?1:e===De||e===je?-1:t===Qe?1:e===Qe?-1:t.length===e.length?t<e?-1:1:e.length-t.length}var ee,te,L,ot,We=(ot=class{constructor(){m(this,ee);m(this,te);m(this,L,Object.create(null))}insert(e,s,a,r,i){if(e.length===0){if(o(this,ee)!==void 0)throw fe;if(i)return;g(this,ee,s);return}const[n,...d]=e,l=n==="*"?d.length===0?["","",De]:["","",Qe]:n==="/*"?["","",je]:n.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let c;if(l){const h=l[1];let p=l[2]||Qe;if(h&&l[2]&&(p===".*"||(p=p.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(p))))throw fe;if(c=o(this,L)[p],!c){if(Object.keys(o(this,L)).some(b=>b!==De&&b!==je))throw fe;if(i)return;c=o(this,L)[p]=new We,h!==""&&g(c,te,r.varIndex++)}!i&&h!==""&&a.push([h,o(c,te)])}else if(c=o(this,L)[n],!c){if(Object.keys(o(this,L)).some(h=>h.length>1&&h!==De&&h!==je))throw fe;if(i)return;c=o(this,L)[n]=new We}c.insert(d,s,a,r,i)}buildRegExpStr(){const s=Object.keys(o(this,L)).sort(is).map(a=>{const r=o(this,L)[a];return(typeof o(r,te)=="number"?`(${a})@${o(r,te)}`:rs.has(a)?`\\${a}`:a)+r.buildRegExpStr()});return typeof o(this,ee)=="number"&&s.unshift(`#${o(this,ee)}`),s.length===0?"":s.length===1?s[0]:"(?:"+s.join("|")+")"}},ee=new WeakMap,te=new WeakMap,L=new WeakMap,ot),Te,Ce,nt,os=(nt=class{constructor(){m(this,Te,{varIndex:0});m(this,Ce,new We)}insert(t,e,s){const a=[],r=[];for(let n=0;;){let d=!1;if(t=t.replace(/\{[^}]+\}/g,l=>{const c=`@\\${n}`;return r[n]=[c,l],n++,d=!0,c}),!d)break}const i=t.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let n=r.length-1;n>=0;n--){const[d]=r[n];for(let l=i.length-1;l>=0;l--)if(i[l].indexOf(d)!==-1){i[l]=i[l].replace(d,r[n][1]);break}}return o(this,Ce).insert(i,e,a,o(this,Te),s),a}buildRegExp(){let t=o(this,Ce).buildRegExpStr();if(t==="")return[/^$/,[],[]];let e=0;const s=[],a=[];return t=t.replace(/#(\d+)|@(\d+)|\.\*\$/g,(r,i,n)=>i!==void 0?(s[++e]=Number(i),"$()"):(n!==void 0&&(a[Number(n)]=++e),"")),[new RegExp(`^${t}`),s,a]}},Te=new WeakMap,Ce=new WeakMap,nt),ns=[/^$/,[],Object.create(null)],He=Object.create(null);function Dt(t){return He[t]??(He[t]=new RegExp(t==="*"?"":`^${t.replace(/\/\*$|([.\\+*[^\]$()])/g,(e,s)=>s?`\\${s}`:"(?:|/.*)")}$`))}function ls(){He=Object.create(null)}function cs(t){var c;const e=new os,s=[];if(t.length===0)return ns;const a=t.map(h=>[!/\*|\/:/.test(h[0]),...h]).sort(([h,p],[b,D])=>h?1:b?-1:p.length-D.length),r=Object.create(null);for(let h=0,p=-1,b=a.length;h<b;h++){const[D,C,v]=a[h];D?r[C]=[v.map(([P])=>[P,Object.create(null)]),At]:p++;let A;try{A=e.insert(C,p,D)}catch(P){throw P===fe?new xt(C):P}D||(s[p]=v.map(([P,ge])=>{const ke=Object.create(null);for(ge-=1;ge>=0;ge--){const[q,Fe]=A[ge];ke[q]=Fe}return[P,ke]}))}const[i,n,d]=e.buildRegExp();for(let h=0,p=s.length;h<p;h++)for(let b=0,D=s[h].length;b<D;b++){const C=(c=s[h][b])==null?void 0:c[1];if(!C)continue;const v=Object.keys(C);for(let A=0,P=v.length;A<P;A++)C[v[A]]=d[C[v[A]]]}const l=[];for(const h in n)l[h]=s[n[h]];return[i,l,r]}function ue(t,e){if(t){for(const s of Object.keys(t).sort((a,r)=>r.length-a.length))if(Dt(s).test(e))return[...t[s]]}}var Y,B,Me,jt,lt,ds=(lt=class{constructor(){m(this,Me);u(this,"name","RegExpRouter");m(this,Y);m(this,B);u(this,"match",as);g(this,Y,{[y]:Object.create(null)}),g(this,B,{[y]:Object.create(null)})}add(t,e,s){var d;const a=o(this,Y),r=o(this,B);if(!a||!r)throw new Error($t);a[t]||[a,r].forEach(l=>{l[t]=Object.create(null),Object.keys(l[y]).forEach(c=>{l[t][c]=[...l[y][c]]})}),e==="/*"&&(e="*");const i=(e.match(/\/:/g)||[]).length;if(/\*$/.test(e)){const l=Dt(e);t===y?Object.keys(a).forEach(c=>{var h;(h=a[c])[e]||(h[e]=ue(a[c],e)||ue(a[y],e)||[])}):(d=a[t])[e]||(d[e]=ue(a[t],e)||ue(a[y],e)||[]),Object.keys(a).forEach(c=>{(t===y||t===c)&&Object.keys(a[c]).forEach(h=>{l.test(h)&&a[c][h].push([s,i])})}),Object.keys(r).forEach(c=>{(t===y||t===c)&&Object.keys(r[c]).forEach(h=>l.test(h)&&r[c][h].push([s,i]))});return}const n=pt(e)||[e];for(let l=0,c=n.length;l<c;l++){const h=n[l];Object.keys(r).forEach(p=>{var b;(t===y||t===p)&&((b=r[p])[h]||(b[h]=[...ue(a[p],h)||ue(a[y],h)||[]]),r[p][h].push([s,i-c+l+1]))})}}buildAllMatchers(){const t=Object.create(null);return Object.keys(o(this,B)).concat(Object.keys(o(this,Y))).forEach(e=>{t[e]||(t[e]=f(this,Me,jt).call(this,e))}),g(this,Y,g(this,B,void 0)),ls(),t}},Y=new WeakMap,B=new WeakMap,Me=new WeakSet,jt=function(t){const e=[];let s=t===y;return[o(this,Y),o(this,B)].forEach(a=>{const r=a[t]?Object.keys(a[t]).map(i=>[i,a[t][i]]):[];r.length!==0?(s||(s=!0),e.push(...r)):t!==y&&e.push(...Object.keys(a[y]).map(i=>[i,a[y][i]]))}),s?cs(e):null},lt),W,Q,ct,hs=(ct=class{constructor(t){u(this,"name","SmartRouter");m(this,W,[]);m(this,Q,[]);g(this,W,t.routers)}add(t,e,s){if(!o(this,Q))throw new Error($t);o(this,Q).push([t,e,s])}match(t,e){if(!o(this,Q))throw new Error("Fatal error");const s=o(this,W),a=o(this,Q),r=s.length;let i=0,n;for(;i<r;i++){const d=s[i];try{for(let l=0,c=a.length;l<c;l++)d.add(...a[l]);n=d.match(t,e)}catch(l){if(l instanceof xt)continue;throw l}this.match=d.match.bind(d),g(this,W,[d]),g(this,Q,void 0);break}if(i===r)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,n}get activeRouter(){if(o(this,Q)||o(this,W).length!==1)throw new Error("No active router has been determined yet.");return o(this,W)[0]}},W=new WeakMap,Q=new WeakMap,ct),Ae=Object.create(null),K,x,se,$e,$,T,J,dt,Pt=(dt=class{constructor(t,e,s){m(this,T);m(this,K);m(this,x);m(this,se);m(this,$e,0);m(this,$,Ae);if(g(this,x,s||Object.create(null)),g(this,K,[]),t&&e){const a=Object.create(null);a[t]={handler:e,possibleKeys:[],score:0},g(this,K,[a])}g(this,se,[])}insert(t,e,s){g(this,$e,++Je(this,$e)._);let a=this;const r=Ft(e),i=[];for(let n=0,d=r.length;n<d;n++){const l=r[n],c=r[n+1],h=Ut(l,c),p=Array.isArray(h)?h[0]:l;if(p in o(a,x)){a=o(a,x)[p],h&&i.push(h[1]);continue}o(a,x)[p]=new Pt,h&&(o(a,se).push(h),i.push(h[1])),a=o(a,x)[p]}return o(a,K).push({[t]:{handler:s,possibleKeys:i.filter((n,d,l)=>l.indexOf(n)===d),score:o(this,$e)}}),a}search(t,e){var d;const s=[];g(this,$,Ae);let r=[this];const i=gt(e),n=[];for(let l=0,c=i.length;l<c;l++){const h=i[l],p=l===c-1,b=[];for(let D=0,C=r.length;D<C;D++){const v=r[D],A=o(v,x)[h];A&&(g(A,$,o(v,$)),p?(o(A,x)["*"]&&s.push(...f(this,T,J).call(this,o(A,x)["*"],t,o(v,$))),s.push(...f(this,T,J).call(this,A,t,o(v,$)))):b.push(A));for(let P=0,ge=o(v,se).length;P<ge;P++){const ke=o(v,se)[P],q=o(v,$)===Ae?{}:{...o(v,$)};if(ke==="*"){const F=o(v,x)["*"];F&&(s.push(...f(this,T,J).call(this,F,t,o(v,$))),g(F,$,q),b.push(F));continue}const[Fe,Ve,Ee]=ke;if(!h&&!(Ee instanceof RegExp))continue;const z=o(v,x)[Fe],Lt=i.slice(l).join("/");if(Ee instanceof RegExp){const F=Ee.exec(Lt);if(F){if(q[Ve]=F[0],s.push(...f(this,T,J).call(this,z,t,o(v,$),q)),Object.keys(o(z,x)).length){g(z,$,q);const _e=((d=F[0].match(/\//))==null?void 0:d.length)??0;(n[_e]||(n[_e]=[])).push(z)}continue}}(Ee===!0||Ee.test(h))&&(q[Ve]=h,p?(s.push(...f(this,T,J).call(this,z,t,q,o(v,$))),o(z,x)["*"]&&s.push(...f(this,T,J).call(this,o(z,x)["*"],t,q,o(v,$)))):(g(z,$,q),b.push(z)))}}r=b.concat(n.shift()??[])}return s.length>1&&s.sort((l,c)=>l.score-c.score),[s.map(({handler:l,params:c})=>[l,c])]}},K=new WeakMap,x=new WeakMap,se=new WeakMap,$e=new WeakMap,$=new WeakMap,T=new WeakSet,J=function(t,e,s,a){const r=[];for(let i=0,n=o(t,K).length;i<n;i++){const d=o(t,K)[i],l=d[e]||d[y],c={};if(l!==void 0&&(l.params=Object.create(null),r.push(l),s!==Ae||a&&a!==Ae))for(let h=0,p=l.possibleKeys.length;h<p;h++){const b=l.possibleKeys[h],D=c[l.score];l.params[b]=a!=null&&a[b]&&!D?a[b]:s[b]??(a==null?void 0:a[b]),c[l.score]=!0}}return r},dt),ae,ht,gs=(ht=class{constructor(){u(this,"name","TrieRouter");m(this,ae);g(this,ae,new Pt)}add(t,e,s){const a=pt(e);if(a){for(let r=0,i=a.length;r<i;r++)o(this,ae).insert(t,a[r],s);return}o(this,ae).insert(t,e,s)}match(t,e){return o(this,ae).search(t,e)}},ae=new WeakMap,ht),Rt=class extends kt{constructor(t={}){super(t),this.router=t.router??new hs({routers:[new ds,new gs]})}},us=()=>async t=>{const s=await t.env.ASSETS.fetch(t.req.raw);return s.status===404?t.notFound():s};const re={ckb:{nav:{home:"سەرەکی",episodes:"ئەلقەکان",guests:"میوانەکان",about:"دەربارە",contact:"پەیوەندی",language:"زمان"},hero:{title:"QAD پۆدکاست",tagline:"مێژوو لە یەک لاپەڕەدا",mission:"گفتوگۆی قووڵ لەگەڵ کەسایەتییە گرنگەکانی مێژوو و ئەمڕۆ، بۆ پاراستن و گەیاندنی زانیاری بە نەوەکانی داهاتوو.",watchYoutube:"سەیرکردن لە یوتیوب",latestEpisode:"دوایین ئەلقە",subscribe:"بەشداربوون"},episodes:{title:"ئەرشیفی ئەلقەکان",subtitle:"هەموو قسەکردنەکان، وەک لاپەڕەکانی مێژوو پاراستراون",filter:{all:"هەموو",season:"وەرز",guest:"میوان",theme:"بابەت"},watch:"سەیرکردن",listen:"گوێگرتن",episode:"ئەلقەی",duration:"ماوە",date:"بەروار",chapters:"بەشەکان",share:"هاوبەشکردن",next:"داهاتوو",previous:"پێشوو"},guests:{title:"میوانەکانمان",subtitle:"کەسایەتییە بەناوبانگەکانی مێژوو، کولتوور، و زانست",episodes:"ئەلقەکان",bio:"ژیاننامە",highlights:"دەربارە",quotes:"وتەکان"},about:{title:"دەربارەی QAD",subtitle:"چیرۆکی سەفەرمان",story:"QAD پۆدکاست لە ساڵی ٢٠٢٠ دامەزرا بە مەبەستی پاراستن و گەیاندنی مێژوو و کولتووری کوردی. ئێمە باوەڕمان بە هێزی گفتوگۆ هەیە بۆ گەیاندنی زانیاری و بیرکردنەوە بە نەوەکانی داهاتوو.",foundation:"بنکەی QAD",foundationDesc:"QAD پۆدکاست بەشێکە لە بنکەی QAD کە خەباتکارە بۆ پەرەپێدانی فەرهەنگ و زانست لە کوردستان و جیهان.",vision:"دیمەن",visionDesc:"بوون بە پلاتفۆرمی سەرەکی بۆ گفتوگۆی قووڵ و ئەکادیمی لە ناوچەکەدا.",mission:"ئەرک",missionDesc:"پاراستن و گەیاندنی مێژوو و کولتوور بە ڕێگای گفتوگۆی پیشەیی لەگەڵ پسپۆڕان.",values:"بەهاکان",valuesList:["ڕاستگۆیی","پیشەییەتی","ڕێزلێنان","نوێکاری"]},contact:{title:"پەیوەندیمان پێوە بکە",subtitle:"ئێمە ئامادەین بۆ گوێگرتن لە بیرۆکەکانت",name:"ناو",email:"ئیمەیڵ",subject:"بابەت",message:"پەیام",send:"ناردن",suggestGuest:"پێشنیاری میوان",suggestTopic:"پێشنیاری بابەت",success:"سوپاس! پەیامەکەت نێردرا."},footer:{rights:"هەموو مافەکان پارێزراون",foundation:"بنکەی QAD",followUs:"شوێنمان بکەوە",newsletter:"بەشداربوون لە نامەلیست"},common:{loading:"چاوەڕوان بە...",error:"هەڵە ڕوویدا",readMore:"زیاتر بخوێنەرەوە",viewAll:"هەموو ببینە"}},ar:{nav:{home:"الرئيسية",episodes:"الحلقات",guests:"الضيوف",about:"حولنا",contact:"اتصل بنا",language:"اللغة"},hero:{title:"بودكاست QAD",tagline:"التاريخ في صفحة واحدة",mission:"حوارات عميقة مع شخصيات تاريخية ومعاصرة مؤثرة، للحفاظ على المعرفة ونقلها للأجيال القادمة.",watchYoutube:"شاهد على يوتيوب",latestEpisode:"أحدث حلقة",subscribe:"اشترك"},episodes:{title:"أرشيف الحلقات",subtitle:"كل المحادثات، محفوظة كصفحات من التاريخ",filter:{all:"الكل",season:"الموسم",guest:"الضيف",theme:"الموضوع"},watch:"شاهد",listen:"استمع",episode:"الحلقة",duration:"المدة",date:"التاريخ",chapters:"الفصول",share:"مشاركة",next:"التالي",previous:"السابق"},guests:{title:"ضيوفنا",subtitle:"شخصيات بارزة في التاريخ والثقافة والعلوم",episodes:"الحلقات",bio:"السيرة الذاتية",highlights:"أبرز النقاط",quotes:"اقتباسات"},about:{title:"عن QAD",subtitle:"قصة رحلتنا",story:"تأسس بودكاست QAD في عام 2020 بهدف الحفاظ على التاريخ والثقافة الكردية ونشرها. نؤمن بقوة الحوار لنقل المعرفة والأفكار للأجيال القادمة.",foundation:"مؤسسة QAD",foundationDesc:"بودكاست QAD هو جزء من مؤسسة QAD التي تعمل على تطوير الثقافة والعلوم في كردستان والعالم.",vision:"الرؤية",visionDesc:"أن نكون المنصة الرائدة للحوار العميق والأكاديمي في المنطقة.",mission:"الرسالة",missionDesc:"الحفاظ على التاريخ والثقافة ونشرها من خلال حوارات مهنية مع الخبراء.",values:"القيم",valuesList:["الصدق","المهنية","الاحترام","الابتكار"]},contact:{title:"تواصل معنا",subtitle:"نحن مستعدون للاستماع لأفكارك",name:"الاسم",email:"البريد الإلكتروني",subject:"الموضوع",message:"الرسالة",send:"إرسال",suggestGuest:"اقتراح ضيف",suggestTopic:"اقتراح موضوع",success:"شكراً! تم إرسال رسالتك."},footer:{rights:"جميع الحقوق محفوظة",foundation:"مؤسسة QAD",followUs:"تابعنا",newsletter:"اشترك في النشرة"},common:{loading:"جاري التحميل...",error:"حدث خطأ",readMore:"اقرأ المزيد",viewAll:"عرض الكل"}},en:{nav:{home:"Home",episodes:"Episodes",guests:"Guests",about:"About",contact:"Contact",language:"Language"},hero:{title:"QAD Podcast",tagline:"History In One Page",mission:"Deep conversations with influential historical and contemporary figures, preserving and transmitting knowledge to future generations.",watchYoutube:"Watch on YouTube",latestEpisode:"Latest Episode",subscribe:"Subscribe"},episodes:{title:"Episodes Archive",subtitle:"Every conversation, preserved like pages of history",filter:{all:"All",season:"Season",guest:"Guest",theme:"Theme"},watch:"Watch",listen:"Listen",episode:"Episode",duration:"Duration",date:"Date",chapters:"Chapters",share:"Share",next:"Next",previous:"Previous"},guests:{title:"Our Guests",subtitle:"Distinguished figures in history, culture, and science",episodes:"Episodes",bio:"Biography",highlights:"Highlights",quotes:"Quotes"},about:{title:"About QAD",subtitle:"Our Journey Story",story:"QAD Podcast was founded in 2020 with the mission of preserving and spreading Kurdish history and culture. We believe in the power of dialogue to transmit knowledge and ideas to future generations.",foundation:"QAD Foundation",foundationDesc:"QAD Podcast is part of the QAD Foundation which works on developing culture and science in Kurdistan and the world.",vision:"Vision",visionDesc:"To be the leading platform for deep and academic dialogue in the region.",mission:"Mission",missionDesc:"Preserving and spreading history and culture through professional conversations with experts.",values:"Values",valuesList:["Integrity","Professionalism","Respect","Innovation"]},contact:{title:"Contact Us",subtitle:"We are ready to hear your ideas",name:"Name",email:"Email",subject:"Subject",message:"Message",send:"Send",suggestGuest:"Suggest a Guest",suggestTopic:"Suggest a Topic",success:"Thank you! Your message has been sent."},footer:{rights:"All Rights Reserved",foundation:"QAD Foundation",followUs:"Follow Us",newsletter:"Subscribe to Newsletter"},common:{loading:"Loading...",error:"An error occurred",readMore:"Read More",viewAll:"View All"}}},k=t=>t==="ckb"||t==="ar",V=t=>k(t)?"rtl":"ltr",ps=t=>({ckb:"کوردی",ar:"العربية",en:"English"})[t],O=[{id:"ep-001",number:1,season:1,title:{ckb:"ئەلقەی یەکەم - QAD Podcast",ar:"الحلقة الأولى - QAD Podcast",en:"Episode 1 - QAD Podcast"},description:{ckb:"ئەلقەی یەکەمی پۆدکاستی QAD - گفتوگۆیەکی قووڵ دەربارەی مێژوو و کولتوور.",ar:"الحلقة الأولى من بودكاست QAD - حوار عميق حول التاريخ والثقافة.",en:"First episode of QAD Podcast - A deep conversation about history and culture."},guestId:"guest-001",guestName:{ckb:"میوان - ئەلقەی یەکەم",ar:"ضيف - الحلقة الأولى",en:"Guest - Episode 1"},date:"2024-11-01",duration:"8:11",youtubeId:"NjBNyeM3HPo",themes:["history","culture","kurdistan"],chapters:[{time:"00:00",title:{ckb:"پێشەکی",ar:"مقدمة",en:"Introduction"}},{time:"02:00",title:{ckb:"گفتوگۆی سەرەکی",ar:"الحوار الرئيسي",en:"Main Discussion"}},{time:"06:00",title:{ckb:"کۆتایی",ar:"الخاتمة",en:"Conclusion"}}]},{id:"ep-002",number:2,season:1,title:{ckb:"ئەلقەی دووەم - QAD Podcast",ar:"الحلقة الثانية - QAD Podcast",en:"Episode 2 - QAD Podcast"},description:{ckb:"ئەلقەی دووەمی پۆدکاستی QAD - بەردەوامی گفتوگۆکانمان دەربارەی مێژوو.",ar:"الحلقة الثانية من بودكاست QAD - استمرار حواراتنا حول التاريخ.",en:"Second episode of QAD Podcast - Continuing our conversations about history."},guestId:"guest-002",guestName:{ckb:"میوان - ئەلقەی دووەم",ar:"ضيف - الحلقة الثانية",en:"Guest - Episode 2"},date:"2024-11-15",duration:"1:15:00",youtubeId:"YLGS-aJp_iY",themes:["history","culture"],chapters:[{time:"00:00",title:{ckb:"پێشەکی",ar:"مقدمة",en:"Introduction"}},{time:"05:00",title:{ckb:"گفتوگۆی سەرەکی",ar:"الحوار الرئيسي",en:"Main Discussion"}},{time:"1:10:00",title:{ckb:"کۆتایی",ar:"الخاتمة",en:"Conclusion"}}]}],ms=()=>O[0],fs=()=>[...new Set(O.flatMap(t=>t.themes))],xe=[{id:"guest-001",name:{ckb:"د.رؤف عثمان",ar:"د.رؤف عثمان",en:"Dr. Rauf Othman"},title:{ckb:"میوانی ئەلقەی یەکەم",ar:"ضيف الحلقة الأولى",en:"Guest of Episode 1"},bio:{ckb:"د.رؤف عثمان میوانی ئەلقەی یەکەمی پۆدکاستی QAD بوو.",ar:"د.رؤف عثمان كان ضيف الحلقة الأولى من بودكاست QAD.",en:"Dr. Rauf Othman was the guest of the first episode of QAD Podcast."},highlights:{ckb:["میوانی ئەلقەی یەکەم","گفتوگۆیەکی قووڵ دەربارەی مێژوو"],ar:["ضيف الحلقة الأولى","حوار عميق حول التاريخ"],en:["Guest of Episode 1","Deep conversation about history"]},quotes:{ckb:["مێژوو ڕێنمایی ئێمەیە بۆ داهاتوو."],ar:["التاريخ هو دليلنا للمستقبل."],en:["History is our guide to the future."]},episodeIds:["ep-001"]},{id:"guest-002",name:{ckb:"د.هەڤاڵ ئەبوبەکر",ar:"د.هەڤاڵ ئەبوبەکر",en:"Dr. Haval Abubakar"},title:{ckb:"میوانی ئەلقەی دووەم",ar:"ضيف الحلقة الثانية",en:"Guest of Episode 2"},bio:{ckb:"د.هەڤاڵ ئەبوبەکر میوانی ئەلقەی دووەمی پۆدکاستی QAD بوو.",ar:"د.هەڤاڵ ئەبوبەکر كان ضيف الحلقة الثانية من بودكاست QAD.",en:"Dr. Haval Abubakar was the guest of the second episode of QAD Podcast."},highlights:{ckb:["میوانی ئەلقەی دووەم","گفتوگۆیەکی سەرنجڕاکێش"],ar:["ضيف الحلقة الثانية","حوار مثير للاهتمام"],en:["Guest of Episode 2","Interesting conversation"]},quotes:{ckb:["زانیاری هێزە."],ar:["المعرفة قوة."],en:["Knowledge is power."]},episodeIds:["ep-002"]}],Ot=t=>xe.find(e=>e.id===t),St=[{platform:"youtube",url:"https://youtube.com/@qadpodcast",icon:"fab fa-youtube",label:{ckb:"یوتیوب",ar:"يوتيوب",en:"YouTube"}},{platform:"facebook",url:"https://facebook.com/qadpodcast",icon:"fab fa-facebook-f",label:{ckb:"فەیسبووک",ar:"فيسبوك",en:"Facebook"}},{platform:"instagram",url:"https://instagram.com/qadpodcast",icon:"fab fa-instagram",label:{ckb:"ئینستاگرام",ar:"انستجرام",en:"Instagram"}},{platform:"twitter",url:"https://twitter.com/qadpodcast",icon:"fab fa-x-twitter",label:{ckb:"ئێکس",ar:"إكس",en:"X"}},{platform:"spotify",url:"https://open.spotify.com/show/qadpodcast",icon:"fab fa-spotify",label:{ckb:"سپۆتیفای",ar:"سبوتيفاي",en:"Spotify"}},{platform:"apple",url:"https://podcasts.apple.com/podcast/qadpodcast",icon:"fab fa-apple",label:{ckb:"ئەپڵ پۆدکاست",ar:"آبل بودكاست",en:"Apple Podcasts"}},{platform:"telegram",url:"https://t.me/qadpodcast",icon:"fab fa-telegram-plane",label:{ckb:"تێلێگرام",ar:"تلجرام",en:"Telegram"}}],j=new Rt;j.use("/static/*",us());const _={colors:{charcoal:"#26211E",beige:"#E4E1D6",warmGray:"#A4A199",secondaryGray:"#5F5B55",white:"#FEFEFE",accent:"#3D3630"},fonts:{heading:"'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif",body:"'Noto Naskh Arabic', 'Noto Sans Arabic', sans-serif"}},ie=t=>{const e=t.req.query("lang")||"ckb";return["ckb","ar","en"].includes(e)?e:"ckb"},Pe=(t,e)=>{const s=new Date(t),a={year:"numeric",month:"long",day:"numeric"},r=e==="ckb"?"ckb":e==="ar"?"ar":"en";return s.toLocaleDateString(r,a)},oe=(t,e,s)=>`
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t} | QAD Podcast</title>
  <meta name="description" content="${s||"QAD Podcast - History In One Page"}">
  
  <!-- OG Tags -->
  <meta property="og:title" content="${t} | QAD Podcast">
  <meta property="og:description" content="${s||"QAD Podcast - History In One Page"}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="/static/images/qad-logo.png">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Icons -->
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="/static/images/qad-logo.png">
`,ne=(t,e,s)=>`
  <nav class="nav" id="mainNav">
    <div class="nav-container">
      <a href="/?lang=${t}" class="nav-logo">
        <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="logo-img">
        <span class="logo-text">QAD</span>
      </a>
      
      <button class="nav-toggle" onclick="toggleMenu()" aria-label="Toggle menu">
        <span class="hamburger"></span>
      </button>
      
      <div class="nav-menu" id="navMenu">
        <a href="/?lang=${t}" class="nav-link ${s==="home"?"active":""}">${e.nav.home}</a>
        <a href="/episodes?lang=${t}" class="nav-link ${s==="episodes"?"active":""}">${e.nav.episodes}</a>
        <a href="/guests?lang=${t}" class="nav-link ${s==="guests"?"active":""}">${e.nav.guests}</a>
        <a href="/about?lang=${t}" class="nav-link ${s==="about"?"active":""}">${e.nav.about}</a>
        <a href="/contact?lang=${t}" class="nav-link ${s==="contact"?"active":""}">${e.nav.contact}</a>
        
        <div class="lang-switcher">
          <button class="lang-btn" onclick="toggleLangMenu()">
            <i class="fas fa-globe"></i>
            <span>${ps(t)}</span>
          </button>
          <div class="lang-dropdown" id="langDropdown">
            <a href="?lang=ckb" class="${t==="ckb"?"active":""}">کوردی</a>
            <a href="?lang=ar" class="${t==="ar"?"active":""}">العربية</a>
            <a href="?lang=en" class="${t==="en"?"active":""}">English</a>
          </div>
        </div>
      </div>
    </div>
  </nav>
`,le=(t,e)=>`
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-main">
        <div class="footer-brand">
          <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="footer-logo">
          <p class="footer-tagline">${e.hero.tagline}</p>
        </div>
        
        <div class="footer-links">
          <div class="footer-col">
            <h4>${e.nav.home}</h4>
            <a href="/?lang=${t}">${e.nav.home}</a>
            <a href="/episodes?lang=${t}">${e.nav.episodes}</a>
            <a href="/guests?lang=${t}">${e.nav.guests}</a>
          </div>
          <div class="footer-col">
            <h4>${e.about.title}</h4>
            <a href="/about?lang=${t}">${e.nav.about}</a>
            <a href="/contact?lang=${t}">${e.nav.contact}</a>
          </div>
          <div class="footer-col">
            <h4>${e.footer.followUs}</h4>
            <div class="footer-socials">
              ${St.map(s=>`
                <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label[t]}">
                  <i class="${s.icon}"></i>
                </a>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} QAD Podcast. ${e.footer.rights}.</p>
        <p>${e.footer.foundation}</p>
      </div>
    </div>
  </footer>
`,ce=()=>`
  <div class="loader" id="loader">
    <div class="loader-vinyl">
      <div class="vinyl-outer"></div>
      <div class="vinyl-inner"></div>
      <div class="vinyl-center">
        <img src="/static/images/qad-logo.png" alt="Loading">
      </div>
    </div>
  </div>
`,de=t=>`
<style>
  :root {
    --charcoal: ${_.colors.charcoal};
    --beige: ${_.colors.beige};
    --warm-gray: ${_.colors.warmGray};
    --secondary-gray: ${_.colors.secondaryGray};
    --white: ${_.colors.white};
    --accent: ${_.colors.accent};
    --font-heading: ${_.fonts.heading};
    --font-body: ${_.fonts.body};
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    font-family: var(--font-body);
    background: var(--white);
    color: var(--charcoal);
    line-height: 1.7;
    direction: ${V(t)};
    overflow-x: hidden;
  }
  
  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    font-weight: 700;
    line-height: 1.3;
  }
  
  h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); }
  h2 { font-size: clamp(2rem, 4vw, 3rem); }
  h3 { font-size: clamp(1.5rem, 3vw, 2rem); }
  h4 { font-size: clamp(1.25rem, 2vw, 1.5rem); }
  
  a {
    color: inherit;
    text-decoration: none;
    transition: all 0.3s ease;
  }
  
  img {
    max-width: 100%;
    height: auto;
  }
  
  /* Loader */
  .loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    transition: opacity 0.5s ease, visibility 0.5s ease;
  }
  
  .loader.hidden {
    opacity: 0;
    visibility: hidden;
  }
  
  .loader-vinyl {
    width: 150px;
    height: 150px;
    position: relative;
    animation: spin 2s linear infinite;
  }
  
  .vinyl-outer {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(135deg, #1a1715 0%, #3d3630 50%, #1a1715 100%);
    box-shadow: 0 0 40px rgba(0,0,0,0.5);
  }
  
  .vinyl-inner {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 60%;
    height: 60%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: var(--beige);
  }
  
  .vinyl-center {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 40%;
    height: 40%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .vinyl-center img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  /* Navigation */
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: transparent;
    padding: 1.5rem 0;
    transition: all 0.3s ease;
  }
  
  .nav.scrolled {
    background: rgba(38, 33, 30, 0.95);
    backdrop-filter: blur(10px);
    padding: 1rem 0;
    box-shadow: 0 4px 30px rgba(0,0,0,0.1);
  }
  
  .nav-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .nav-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  
  .logo-img {
    width: 50px;
    height: 50px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }
  
  .nav-logo:hover .logo-img {
    transform: rotate(15deg);
  }
  
  .logo-text {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--beige);
  }
  
  .nav-menu {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  
  .nav-link {
    color: var(--beige);
    font-family: var(--font-heading);
    font-weight: 500;
    font-size: 1rem;
    position: relative;
    padding: 0.5rem 0;
  }
  
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    ${k(t)?"right":"left"}: 0;
    width: 0;
    height: 2px;
    background: var(--beige);
    transition: width 0.3s ease;
  }
  
  .nav-link:hover::after,
  .nav-link.active::after {
    width: 100%;
  }
  
  .nav-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
  }
  
  .hamburger {
    display: block;
    width: 25px;
    height: 3px;
    background: var(--beige);
    position: relative;
    transition: all 0.3s ease;
  }
  
  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--beige);
    transition: all 0.3s ease;
  }
  
  .hamburger::before { top: -8px; }
  .hamburger::after { bottom: -8px; }
  
  .lang-switcher {
    position: relative;
  }
  
  .lang-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(228, 225, 214, 0.1);
    border: 1px solid rgba(228, 225, 214, 0.3);
    color: var(--beige);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-family: var(--font-body);
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }
  
  .lang-btn:hover {
    background: rgba(228, 225, 214, 0.2);
  }
  
  .lang-dropdown {
    position: absolute;
    top: calc(100% + 0.5rem);
    ${k(t)?"left":"right"}: 0;
    background: var(--charcoal);
    border: 1px solid rgba(228, 225, 214, 0.2);
    border-radius: 8px;
    overflow: hidden;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    min-width: 120px;
  }
  
  .lang-dropdown.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  .lang-dropdown a {
    display: block;
    padding: 0.75rem 1rem;
    color: var(--beige);
    transition: background 0.2s ease;
  }
  
  .lang-dropdown a:hover,
  .lang-dropdown a.active {
    background: rgba(228, 225, 214, 0.1);
  }
  
  /* Hero Section */
  .hero {
    min-height: 100vh;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  
  .hero::before {
    content: '';
    position: absolute;
    width: 800px;
    height: 800px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(228, 225, 214, 0.05) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  
  .hero-content {
    text-align: center;
    max-width: 900px;
    padding: 2rem;
    position: relative;
    z-index: 1;
  }
  
  .hero-logo {
    width: 180px;
    height: 180px;
    margin: 0 auto 2rem;
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  .hero-title {
    color: var(--beige);
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }
  
  .hero-tagline {
    font-family: var(--font-heading);
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    color: var(--warm-gray);
    margin-bottom: 1.5rem;
    font-weight: 500;
  }
  
  .hero-mission {
    color: var(--secondary-gray);
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto 2.5rem;
    line-height: 1.8;
  }
  
  .hero-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
  }
  
  .btn-primary {
    background: var(--beige);
    color: var(--charcoal);
  }
  
  .btn-primary:hover {
    background: var(--white);
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(228, 225, 214, 0.3);
  }
  
  .btn-secondary {
    background: transparent;
    color: var(--beige);
    border: 2px solid var(--beige);
  }
  
  .btn-secondary:hover {
    background: var(--beige);
    color: var(--charcoal);
    transform: translateY(-3px);
  }
  
  /* Sections */
  .section {
    padding: 6rem 2rem;
  }
  
  .section-dark {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  .section-beige {
    background: var(--beige);
  }
  
  .container {
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 4rem;
  }
  
  .section-title {
    margin-bottom: 1rem;
  }
  
  .section-subtitle {
    color: var(--secondary-gray);
    font-size: 1.1rem;
  }
  
  .section-dark .section-subtitle {
    color: var(--warm-gray);
  }
  
  /* Latest Episode */
  .latest-episode {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  
  .video-wrapper {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 30px 60px rgba(0,0,0,0.3);
    aspect-ratio: 16/9;
    background: var(--charcoal);
  }
  
  .video-wrapper iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
  
  .episode-info {
    background: var(--beige);
    padding: 3rem;
    border-radius: 16px;
    position: relative;
  }
  
  .episode-number {
    font-family: var(--font-heading);
    font-size: 0.9rem;
    color: var(--secondary-gray);
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  
  .episode-title {
    color: var(--charcoal);
    margin-bottom: 1rem;
  }
  
  .episode-guest {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .guest-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 1.5rem;
  }
  
  .guest-details h4 {
    color: var(--charcoal);
    font-size: 1.1rem;
  }
  
  .guest-details span {
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  .episode-description {
    color: var(--secondary-gray);
    margin-bottom: 2rem;
    line-height: 1.8;
  }
  
  .episode-meta {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  .meta-item i {
    color: var(--charcoal);
  }
  
  /* Episodes Grid */
  .episodes-timeline {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
  }
  
  .episode-card {
    background: var(--white);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s ease;
    border: 1px solid rgba(38, 33, 30, 0.1);
  }
  
  .episode-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(38, 33, 30, 0.15);
  }
  
  .episode-card-img {
    aspect-ratio: 16/9;
    background: var(--charcoal);
    position: relative;
    overflow: hidden;
  }
  
  .episode-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .episode-card-play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60px;
    height: 60px;
    background: var(--beige);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--charcoal);
    font-size: 1.25rem;
    opacity: 0;
    transition: all 0.3s ease;
  }
  
  .episode-card:hover .episode-card-play {
    opacity: 1;
  }
  
  .episode-card-content {
    padding: 1.5rem;
  }
  
  .episode-card-number {
    font-family: var(--font-heading);
    font-size: 0.8rem;
    color: var(--secondary-gray);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }
  
  .episode-card-title {
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
    color: var(--charcoal);
  }
  
  .episode-card-guest {
    color: var(--secondary-gray);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }
  
  .episode-card-meta {
    display: flex;
    justify-content: space-between;
    color: var(--warm-gray);
    font-size: 0.85rem;
  }
  
  /* Guests Section */
  .guests-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .guest-card {
    background: var(--beige);
    border-radius: 16px;
    padding: 2rem;
    text-align: center;
    transition: all 0.3s ease;
  }
  
  .guest-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(38, 33, 30, 0.15);
  }
  
  .guest-card-img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: var(--charcoal);
    margin: 0 auto 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 3rem;
    overflow: hidden;
  }
  
  .guest-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .guest-card-name {
    color: var(--charcoal);
    margin-bottom: 0.5rem;
  }
  
  .guest-card-title {
    color: var(--secondary-gray);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }
  
  .guest-card-episodes {
    color: var(--warm-gray);
    font-size: 0.85rem;
  }
  
  /* About Section */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  
  .about-image {
    position: relative;
  }
  
  .about-image img {
    border-radius: 16px;
    box-shadow: 0 30px 60px rgba(0,0,0,0.2);
  }
  
  .about-content h2 {
    margin-bottom: 1.5rem;
  }
  
  .about-content p {
    color: var(--secondary-gray);
    margin-bottom: 1.5rem;
    line-height: 1.8;
  }
  
  .values-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    margin-top: 2rem;
  }
  
  .value-item {
    background: var(--beige);
    padding: 1.5rem;
    border-radius: 12px;
    text-align: center;
  }
  
  .value-item i {
    font-size: 2rem;
    color: var(--charcoal);
    margin-bottom: 1rem;
  }
  
  .value-item h4 {
    color: var(--charcoal);
    margin-bottom: 0.5rem;
  }
  
  /* Contact Form */
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
  
  .contact-form {
    background: var(--white);
    padding: 3rem;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--charcoal);
  }
  
  .form-group input,
  .form-group textarea,
  .form-group select {
    width: 100%;
    padding: 1rem;
    border: 2px solid var(--beige);
    border-radius: 8px;
    font-family: var(--font-body);
    font-size: 1rem;
    transition: all 0.3s ease;
    background: var(--white);
  }
  
  .form-group input:focus,
  .form-group textarea:focus,
  .form-group select:focus {
    outline: none;
    border-color: var(--charcoal);
  }
  
  .form-group textarea {
    min-height: 150px;
    resize: vertical;
  }
  
  .contact-info {
    padding: 2rem;
  }
  
  .contact-info h3 {
    margin-bottom: 1.5rem;
  }
  
  .contact-socials {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
    flex-wrap: wrap;
  }
  
  .contact-social-link {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--beige);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--charcoal);
    font-size: 1.25rem;
    transition: all 0.3s ease;
  }
  
  .contact-social-link:hover {
    background: var(--charcoal);
    color: var(--beige);
    transform: translateY(-5px);
  }
  
  /* Footer */
  .footer {
    background: var(--charcoal);
    color: var(--beige);
    padding: 4rem 2rem 2rem;
  }
  
  .footer-container {
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .footer-main {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 4rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(228, 225, 214, 0.1);
  }
  
  .footer-brand {
    text-align: ${k(t)?"right":"left"};
  }
  
  .footer-logo {
    width: 80px;
    height: 80px;
    margin-bottom: 1rem;
  }
  
  .footer-tagline {
    color: var(--warm-gray);
  }
  
  .footer-links {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
  
  .footer-col h4 {
    margin-bottom: 1rem;
    font-size: 1rem;
  }
  
  .footer-col a {
    display: block;
    color: var(--warm-gray);
    margin-bottom: 0.5rem;
    transition: color 0.2s ease;
  }
  
  .footer-col a:hover {
    color: var(--beige);
  }
  
  .footer-socials {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
  
  .footer-socials a {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(228, 225, 214, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }
  
  .footer-socials a:hover {
    background: var(--beige);
    color: var(--charcoal);
  }
  
  .footer-bottom {
    padding-top: 2rem;
    display: flex;
    justify-content: space-between;
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  /* Filters */
  .filters {
    display: flex;
    gap: 1rem;
    margin-bottom: 3rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .filter-btn {
    padding: 0.75rem 1.5rem;
    border: 2px solid var(--charcoal);
    background: transparent;
    border-radius: 50px;
    font-family: var(--font-heading);
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    color: var(--charcoal);
  }
  
  .filter-btn:hover,
  .filter-btn.active {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  /* Page Headers */
  .page-header {
    background: var(--charcoal);
    padding: 10rem 2rem 5rem;
    text-align: center;
  }
  
  .page-header h1 {
    color: var(--beige);
    margin-bottom: 1rem;
  }
  
  .page-header p {
    color: var(--warm-gray);
    max-width: 600px;
    margin: 0 auto;
  }
  
  /* Guest Detail Page */
  .guest-detail-header {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 3rem;
    margin-bottom: 4rem;
  }
  
  .guest-detail-img {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 6rem;
    overflow: hidden;
  }
  
  .guest-detail-info h1 {
    margin-bottom: 0.5rem;
  }
  
  .guest-detail-title {
    color: var(--secondary-gray);
    font-size: 1.25rem;
    margin-bottom: 2rem;
  }
  
  .guest-bio {
    line-height: 1.8;
    margin-bottom: 2rem;
  }
  
  .guest-highlights {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }
  
  .highlight-tag {
    background: var(--beige);
    padding: 0.5rem 1rem;
    border-radius: 50px;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .guest-quotes {
    background: var(--beige);
    padding: 2rem;
    border-radius: 16px;
    margin-bottom: 2rem;
  }
  
  .quote-item {
    font-style: italic;
    font-size: 1.1rem;
    padding: 1rem 0;
    border-bottom: 1px solid rgba(38, 33, 30, 0.1);
    position: relative;
    padding-${k(t)?"right":"left"}: 2rem;
  }
  
  .quote-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  .quote-item::before {
    content: '"';
    position: absolute;
    ${k(t)?"right":"left"}: 0;
    top: 1rem;
    font-size: 2rem;
    color: var(--charcoal);
    font-family: Georgia, serif;
  }
  
  /* Episode Detail */
  .episode-detail-hero {
    background: var(--charcoal);
    padding: 10rem 2rem 5rem;
  }
  
  .episode-detail-content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3rem;
  }
  
  .episode-detail-main h1 {
    color: var(--beige);
    margin-bottom: 1rem;
  }
  
  .episode-detail-sidebar {
    background: var(--beige);
    padding: 2rem;
    border-radius: 16px;
    height: fit-content;
  }
  
  .chapters-list {
    list-style: none;
  }
  
  .chapters-list li {
    padding: 1rem 0;
    border-bottom: 1px solid rgba(38, 33, 30, 0.1);
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .chapters-list li:hover {
    color: var(--charcoal);
    padding-${k(t)?"right":"left"}: 0.5rem;
  }
  
  .chapter-time {
    background: var(--charcoal);
    color: var(--beige);
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-family: monospace;
    white-space: nowrap;
  }
  
  /* Navigation Buttons */
  .episode-nav {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    margin-top: 3rem;
    padding-top: 3rem;
    border-top: 1px solid var(--beige);
  }
  
  .episode-nav-btn {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem;
    background: rgba(228, 225, 214, 0.1);
    border-radius: 12px;
    transition: all 0.3s ease;
  }
  
  .episode-nav-btn:hover {
    background: rgba(228, 225, 214, 0.2);
  }
  
  .episode-nav-btn.next {
    flex-direction: row-reverse;
    text-align: ${k(t)?"left":"right"};
  }
  
  .episode-nav-btn span {
    color: var(--warm-gray);
    font-size: 0.9rem;
  }
  
  .episode-nav-btn strong {
    display: block;
    color: var(--beige);
    margin-top: 0.25rem;
  }
  
  /* Share Buttons */
  .share-buttons {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
  
  .share-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    cursor: pointer;
    background: transparent;
    color: var(--charcoal);
  }
  
  .share-btn:hover {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  /* Responsive */
  @media (max-width: 1024px) {
    .latest-episode {
      grid-template-columns: 1fr;
    }
    
    .about-grid,
    .contact-grid {
      grid-template-columns: 1fr;
    }
    
    .footer-main {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    
    .guest-detail-header {
      grid-template-columns: 1fr;
      text-align: center;
    }
    
    .guest-detail-img {
      margin: 0 auto;
    }
    
    .episode-detail-content {
      grid-template-columns: 1fr;
    }
  }
  
  @media (max-width: 768px) {
    .nav-menu {
      position: fixed;
      top: 0;
      ${k(t)?"left":"right"}: 0;
      width: 80%;
      max-width: 300px;
      height: 100vh;
      background: var(--charcoal);
      flex-direction: column;
      padding: 5rem 2rem;
      transform: translateX(${k(t)?"-100%":"100%"});
      transition: transform 0.3s ease;
      gap: 1rem;
    }
    
    .nav-menu.open {
      transform: translateX(0);
    }
    
    .nav-link {
      font-size: 1.25rem;
    }
    
    .nav-toggle {
      display: block;
    }
    
    .hero-logo {
      width: 140px;
      height: 140px;
    }
    
    .footer-links {
      grid-template-columns: 1fr;
      text-align: center;
    }
    
    .footer-bottom {
      flex-direction: column;
      text-align: center;
      gap: 0.5rem;
    }
    
    .episodes-timeline {
      grid-template-columns: 1fr;
    }
    
    .guests-grid {
      grid-template-columns: 1fr;
    }
    
    .values-grid {
      grid-template-columns: 1fr;
    }
    
    .episode-nav {
      flex-direction: column;
    }
    
    .guest-detail-img {
      width: 200px;
      height: 200px;
      font-size: 4rem;
    }
  }
  
  /* Animation Classes */
  .fade-in {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }
  
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
  
  .slide-in-left {
    opacity: 0;
    transform: translateX(-50px);
    transition: all 0.6s ease;
  }
  
  .slide-in-left.visible {
    opacity: 1;
    transform: translateX(0);
  }
  
  .slide-in-right {
    opacity: 0;
    transform: translateX(50px);
    transition: all 0.6s ease;
  }
  
  .slide-in-right.visible {
    opacity: 1;
    transform: translateX(0);
  }
</style>
`,he=()=>`
<script>
  // Hide loader when page is loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader')?.classList.add('hidden');
    }, 800);
  });
  
  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
    lastScroll = window.scrollY;
  });
  
  // Mobile menu toggle
  function toggleMenu() {
    document.getElementById('navMenu')?.classList.toggle('open');
  }
  
  // Language dropdown toggle
  function toggleLangMenu() {
    document.getElementById('langDropdown')?.classList.toggle('show');
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-switcher')) {
      document.getElementById('langDropdown')?.classList.remove('show');
    }
    if (!e.target.closest('.nav-toggle') && !e.target.closest('.nav-menu')) {
      document.getElementById('navMenu')?.classList.remove('open');
    }
  });
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    observer.observe(el);
  });
  
  // Filter functionality
  function filterEpisodes(theme) {
    const cards = document.querySelectorAll('.episode-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.theme === theme) {
        btn.classList.add('active');
      }
    });
    
    cards.forEach(card => {
      if (theme === 'all' || card.dataset.themes?.includes(theme)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
  
  // Share functionality
  function shareEpisode(platform, url, title) {
    let shareUrl = '';
    switch(platform) {
      case 'twitter':
        shareUrl = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
        break;
      case 'facebook':
        shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
        break;
      case 'linkedin':
        shareUrl = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
        break;
      case 'whatsapp':
        shareUrl = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
        break;
    }
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }
  
  // Contact form handling
  function handleSubmit(e) {
    e.preventDefault();
    // Here you would typically send the form data to an API
    alert('Thank you! Your message has been sent.');
    e.target.reset();
    return false;
  }
<\/script>
`;j.get("/",t=>{const e=ie(t),s=re[e],a=ms(),r=Ot(a.guestId);return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(s.hero.title,e,s.hero.mission)}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"home")}
      
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="hero-logo">
          <h1 class="hero-title">${s.hero.title}</h1>
          <p class="hero-tagline">${s.hero.tagline}</p>
          <p class="hero-mission">${s.hero.mission}</p>
          <div class="hero-buttons">
            <a href="https://youtube.com/@qadpodcast" target="_blank" class="btn btn-primary">
              <i class="fab fa-youtube"></i>
              ${s.hero.watchYoutube}
            </a>
            <a href="https://www.youtube.com/watch?v=YLGS-aJp_iY&t=5s" target="_blank" class="btn btn-secondary">
              <i class="fas fa-play"></i>
              ${s.hero.latestEpisode}
            </a>
          </div>
        </div>
      </section>
      
      <!-- Latest Episode Section -->
      <section class="section section-dark">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${s.hero.latestEpisode}</h2>
            <p class="section-subtitle">${a.title[e]}</p>
          </div>
          
          <div class="latest-episode">
            <div class="video-wrapper fade-in">
              <iframe 
                src="https://www.youtube.com/embed/${a.youtubeId}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            
            <div class="episode-info slide-in-right">
              <span class="episode-number">${s.episodes.episode} ${a.number}</span>
              <h3 class="episode-title">${a.title[e]}</h3>
              
              <div class="episode-guest">
                <div class="guest-avatar">
                  <i class="fas fa-user"></i>
                </div>
                <div class="guest-details">
                  <h4>${a.guestName[e]}</h4>
                  ${r?`<span>${r.title[e]}</span>`:""}
                </div>
              </div>
              
              <p class="episode-description">${a.description[e]}</p>
              
              <div class="episode-meta">
                <span class="meta-item">
                  <i class="far fa-calendar"></i>
                  ${Pe(a.date,e)}
                </span>
                <span class="meta-item">
                  <i class="far fa-clock"></i>
                  ${a.duration}
                </span>
              </div>
              
              <a href="/episode/${a.id}?lang=${e}" class="btn btn-primary">
                <i class="fas fa-play"></i>
                ${s.episodes.watch}
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Episodes Timeline Section -->
      <section class="section section-beige">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${s.episodes.title}</h2>
            <p class="section-subtitle">${s.episodes.subtitle}</p>
          </div>
          
          <div class="episodes-timeline">
            ${O.slice(0,6).map((i,n)=>`
              <a href="/episode/${i.id}?lang=${e}" class="episode-card fade-in" style="transition-delay: ${n*.1}s" data-themes="${i.themes.join(",")}">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${i.title[e]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${s.episodes.episode} ${i.number}</span>
                  <h3 class="episode-card-title">${i.title[e]}</h3>
                  <p class="episode-card-guest">${i.guestName[e]}</p>
                  <div class="episode-card-meta">
                    <span>${Pe(i.date,e)}</span>
                    <span>${i.duration}</span>
                  </div>
                </div>
              </a>
            `).join("")}
          </div>
          
          <div style="text-align:center;margin-top:3rem;">
            <a href="/episodes?lang=${e}" class="btn btn-primary">
              ${s.common.viewAll}
              <i class="fas fa-arrow-${k(e)?"left":"right"}"></i>
            </a>
          </div>
        </div>
      </section>
      
      <!-- Guests Spotlight Section -->
      <section class="section">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${s.guests.title}</h2>
            <p class="section-subtitle">${s.guests.subtitle}</p>
          </div>
          
          <div class="guests-grid">
            ${xe.slice(0,6).map((i,n)=>`
              <a href="/guest/${i.id}?lang=${e}" class="guest-card fade-in" style="transition-delay: ${n*.1}s">
                <div class="guest-card-img">
                  <i class="fas fa-user"></i>
                </div>
                <h3 class="guest-card-name">${i.name[e]}</h3>
                <p class="guest-card-title">${i.title[e]}</p>
                <p class="guest-card-episodes">${i.episodeIds.length} ${s.guests.episodes}</p>
              </a>
            `).join("")}
          </div>
          
          <div style="text-align:center;margin-top:3rem;">
            <a href="/guests?lang=${e}" class="btn btn-secondary" style="border-color:var(--charcoal);color:var(--charcoal);">
              ${s.common.viewAll}
              <i class="fas fa-arrow-${k(e)?"left":"right"}"></i>
            </a>
          </div>
        </div>
      </section>
      
      <!-- About Preview Section -->
      <section class="section section-dark">
        <div class="container">
          <div class="about-grid">
            <div class="about-image slide-in-left">
              <img src="/static/images/qad-logo.png" alt="QAD Podcast" style="width:80%;margin:0 auto;display:block;">
            </div>
            <div class="about-content slide-in-right">
              <h2>${s.about.title}</h2>
              <p>${s.about.story}</p>
              <a href="/about?lang=${e}" class="btn btn-primary">
                ${s.common.readMore}
                <i class="fas fa-arrow-${k(e)?"left":"right"}"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/episodes",t=>{const e=ie(t),s=re[e],a=fs();return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(s.episodes.title,e,s.episodes.subtitle)}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"episodes")}
      
      <header class="page-header">
        <h1>${s.episodes.title}</h1>
        <p>${s.episodes.subtitle}</p>
      </header>
      
      <section class="section section-beige">
        <div class="container">
          <div class="filters fade-in">
            <button class="filter-btn active" data-theme="all" onclick="filterEpisodes('all')">${s.episodes.filter.all}</button>
            ${a.map(r=>`
              <button class="filter-btn" data-theme="${r}" onclick="filterEpisodes('${r}')">${r}</button>
            `).join("")}
          </div>
          
          <div class="episodes-timeline">
            ${O.map((r,i)=>`
              <a href="/episode/${r.id}?lang=${e}" class="episode-card fade-in" style="transition-delay: ${i*.05}s" data-themes="${r.themes.join(",")}">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${r.title[e]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${s.episodes.episode} ${r.number} • ${s.episodes.filter.season} ${r.season}</span>
                  <h3 class="episode-card-title">${r.title[e]}</h3>
                  <p class="episode-card-guest">${r.guestName[e]}</p>
                  <div class="episode-card-meta">
                    <span>${Pe(r.date,e)}</span>
                    <span>${r.duration}</span>
                  </div>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/episode/:id",t=>{const e=ie(t),s=re[e],a=t.req.param("id"),r=O.find(c=>c.id===a);if(!r)return t.notFound();const i=Ot(r.guestId),n=O.findIndex(c=>c.id===a),d=n<O.length-1?O[n+1]:null,l=n>0?O[n-1]:null;return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(r.title[e],e,r.description[e])}
      ${de(e)}
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "PodcastEpisode",
        "name": "${r.title[e]}",
        "description": "${r.description[e]}",
        "datePublished": "${r.date}",
        "duration": "${r.duration}",
        "episodeNumber": ${r.number},
        "partOfSeries": {
          "@type": "PodcastSeries",
          "name": "QAD Podcast"
        }
      }
      <\/script>
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"episodes")}
      
      <header class="episode-detail-hero">
        <div class="episode-detail-content">
          <div class="episode-detail-main">
            <span class="episode-number" style="color:var(--warm-gray);">${s.episodes.episode} ${r.number} • ${s.episodes.filter.season} ${r.season}</span>
            <h1>${r.title[e]}</h1>
            
            <div class="episode-guest" style="margin:1.5rem 0;">
              <div class="guest-avatar">
                <i class="fas fa-user"></i>
              </div>
              <div class="guest-details">
                <h4 style="color:var(--beige);">${r.guestName[e]}</h4>
                ${i?`<span style="color:var(--warm-gray);">${i.title[e]}</span>`:""}
              </div>
            </div>
            
            <div class="episode-meta" style="margin-bottom:2rem;">
              <span class="meta-item" style="color:var(--warm-gray);">
                <i class="far fa-calendar" style="color:var(--beige);"></i>
                ${Pe(r.date,e)}
              </span>
              <span class="meta-item" style="color:var(--warm-gray);">
                <i class="far fa-clock" style="color:var(--beige);"></i>
                ${r.duration}
              </span>
            </div>
            
            <div class="video-wrapper" style="margin-bottom:2rem;">
              <iframe 
                src="https://www.youtube.com/embed/${r.youtubeId}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            
            <p style="color:var(--warm-gray);line-height:1.8;margin-bottom:2rem;">${r.description[e]}</p>
            
            <div class="share-buttons">
              <button class="share-btn" onclick="shareEpisode('twitter', window.location.href, '${r.title[e]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-x-twitter"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('facebook', window.location.href, '${r.title[e]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-facebook-f"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('linkedin', window.location.href, '${r.title[e]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-linkedin-in"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('whatsapp', window.location.href, '${r.title[e]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-whatsapp"></i>
              </button>
            </div>
            
            <!-- Episode Navigation -->
            <div class="episode-nav">
              ${d?`
                <a href="/episode/${d.id}?lang=${e}" class="episode-nav-btn">
                  <i class="fas fa-arrow-${k(e)?"right":"left"}" style="color:var(--beige);"></i>
                  <div>
                    <span>${s.episodes.previous}</span>
                    <strong>${d.title[e]}</strong>
                  </div>
                </a>
              `:"<div></div>"}
              ${l?`
                <a href="/episode/${l.id}?lang=${e}" class="episode-nav-btn next">
                  <i class="fas fa-arrow-${k(e)?"left":"right"}" style="color:var(--beige);"></i>
                  <div>
                    <span>${s.episodes.next}</span>
                    <strong>${l.title[e]}</strong>
                  </div>
                </a>
              `:"<div></div>"}
            </div>
          </div>
          
          <div class="episode-detail-sidebar">
            <h4 style="margin-bottom:1rem;">${s.episodes.chapters}</h4>
            <ul class="chapters-list">
              ${r.chapters.map(c=>`
                <li>
                  <span class="chapter-time">${c.time}</span>
                  <span>${c.title[e]}</span>
                </li>
              `).join("")}
            </ul>
            
            ${i?`
              <div style="margin-top:2rem;padding-top:2rem;border-top:1px solid rgba(38,33,30,0.1);">
                <h4 style="margin-bottom:1rem;">${s.guests.bio}</h4>
                <a href="/guest/${i.id}?lang=${e}" style="display:flex;align-items:center;gap:1rem;">
                  <div style="width:60px;height:60px;border-radius:50%;background:var(--charcoal);display:flex;align-items:center;justify-content:center;color:var(--beige);font-size:1.5rem;">
                    <i class="fas fa-user"></i>
                  </div>
                  <div>
                    <strong style="display:block;">${i.name[e]}</strong>
                    <span style="color:var(--secondary-gray);font-size:0.9rem;">${i.title[e]}</span>
                  </div>
                </a>
              </div>
            `:""}
          </div>
        </div>
      </header>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/guests",t=>{const e=ie(t),s=re[e];return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(s.guests.title,e,s.guests.subtitle)}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"guests")}
      
      <header class="page-header">
        <h1>${s.guests.title}</h1>
        <p>${s.guests.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="guests-grid">
            ${xe.map((a,r)=>`
              <a href="/guest/${a.id}?lang=${e}" class="guest-card fade-in" style="transition-delay: ${r*.1}s">
                <div class="guest-card-img">
                  <i class="fas fa-user"></i>
                </div>
                <h3 class="guest-card-name">${a.name[e]}</h3>
                <p class="guest-card-title">${a.title[e]}</p>
                <p class="guest-card-episodes">${a.episodeIds.length} ${s.guests.episodes}</p>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/guest/:id",t=>{const e=ie(t),s=re[e],a=t.req.param("id"),r=xe.find(n=>n.id===a);if(!r)return t.notFound();const i=O.filter(n=>r.episodeIds.includes(n.id));return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(r.name[e],e,r.bio[e])}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"guests")}
      
      <header class="page-header">
        <div class="container">
          <div class="guest-detail-header fade-in">
            <div class="guest-detail-img">
              <i class="fas fa-user"></i>
            </div>
            <div class="guest-detail-info">
              <h1>${r.name[e]}</h1>
              <p class="guest-detail-title">${r.title[e]}</p>
              
              <p class="guest-bio" style="color:var(--warm-gray);">${r.bio[e]}</p>
              
              <div class="guest-highlights">
                ${r.highlights[e].map(n=>`
                  <span class="highlight-tag">
                    <i class="fas fa-check-circle" style="color:var(--charcoal);"></i>
                    ${n}
                  </span>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <section class="section section-beige">
        <div class="container">
          <h2 style="margin-bottom:2rem;">${s.guests.quotes}</h2>
          <div class="guest-quotes fade-in">
            ${r.quotes[e].map(n=>`
              <div class="quote-item">${n}</div>
            `).join("")}
          </div>
        </div>
      </section>
      
      <section class="section">
        <div class="container">
          <h2 style="margin-bottom:2rem;">${s.guests.episodes}</h2>
          <div class="episodes-timeline">
            ${i.map((n,d)=>`
              <a href="/episode/${n.id}?lang=${e}" class="episode-card fade-in" style="transition-delay: ${d*.1}s">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${n.title[e]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${s.episodes.episode} ${n.number}</span>
                  <h3 class="episode-card-title">${n.title[e]}</h3>
                  <div class="episode-card-meta">
                    <span>${Pe(n.date,e)}</span>
                    <span>${n.duration}</span>
                  </div>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/about",t=>{const e=ie(t),s=re[e];return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(s.about.title,e,s.about.story)}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"about")}
      
      <header class="page-header">
        <h1>${s.about.title}</h1>
        <p>${s.about.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="about-grid">
            <div class="about-image slide-in-left">
              <img src="/static/images/qad-logo.png" alt="QAD Podcast" style="width:80%;margin:0 auto;display:block;">
            </div>
            <div class="about-content slide-in-right">
              <h2>${s.about.story}</h2>
              <p style="margin-top:1.5rem;">${s.about.foundationDesc}</p>
            </div>
          </div>
        </div>
      </section>
      
      <section class="section section-beige">
        <div class="container">
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:3rem;">
            <div class="fade-in">
              <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem;">
                <i class="fas fa-eye" style="color:var(--charcoal);"></i>
                ${s.about.vision}
              </h3>
              <p style="color:var(--secondary-gray);line-height:1.8;">${s.about.visionDesc}</p>
            </div>
            <div class="fade-in" style="transition-delay:0.1s;">
              <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem;">
                <i class="fas fa-bullseye" style="color:var(--charcoal);"></i>
                ${s.about.mission}
              </h3>
              <p style="color:var(--secondary-gray);line-height:1.8;">${s.about.missionDesc}</p>
            </div>
          </div>
          
          <div style="margin-top:4rem;">
            <h3 style="text-align:center;margin-bottom:2rem;">${s.about.values}</h3>
            <div class="values-grid">
              ${s.about.valuesList.map((a,r)=>`
                <div class="value-item fade-in" style="transition-delay:${r*.1}s;">
                  <i class="fas fa-${["heart","medal","handshake","lightbulb"][r]||"star"}"></i>
                  <h4>${a}</h4>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
      
      <section class="section section-dark">
        <div class="container" style="text-align:center;">
          <h2 style="margin-bottom:1rem;">${s.about.foundation}</h2>
          <p style="color:var(--warm-gray);max-width:600px;margin:0 auto 2rem;line-height:1.8;">${s.about.foundationDesc}</p>
          <a href="https://qadfoundation.org" target="_blank" class="btn btn-primary">
            ${s.common.readMore}
            <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/contact",t=>{const e=ie(t),s=re[e];return t.html(`
    <!DOCTYPE html>
    <html lang="${e}" dir="${V(e)}">
    <head>
      ${oe(s.contact.title,e,s.contact.subtitle)}
      ${de(e)}
    </head>
    <body>
      ${ce()}
      ${ne(e,s,"contact")}
      
      <header class="page-header">
        <h1>${s.contact.title}</h1>
        <p>${s.contact.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <form class="contact-form fade-in" onsubmit="return handleSubmit(event)">
              <div class="form-group">
                <label for="name">${s.contact.name}</label>
                <input type="text" id="name" name="name" required>
              </div>
              <div class="form-group">
                <label for="email">${s.contact.email}</label>
                <input type="email" id="email" name="email" required>
              </div>
              <div class="form-group">
                <label for="subject">${s.contact.subject}</label>
                <select id="subject" name="subject" required>
                  <option value="general">General</option>
                  <option value="guest">${s.contact.suggestGuest}</option>
                  <option value="topic">${s.contact.suggestTopic}</option>
                </select>
              </div>
              <div class="form-group">
                <label for="message">${s.contact.message}</label>
                <textarea id="message" name="message" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">
                <i class="fas fa-paper-plane"></i>
                ${s.contact.send}
              </button>
            </form>
            
            <div class="contact-info slide-in-right">
              <h3>${s.footer.followUs}</h3>
              <p style="color:var(--secondary-gray);margin-bottom:1.5rem;line-height:1.8;">
                ${s.contact.subtitle}
              </p>
              
              <div class="contact-socials">
                ${St.map(a=>`
                  <a href="${a.url}" target="_blank" rel="noopener" class="contact-social-link" aria-label="${a.label[e]}">
                    <i class="${a.icon}"></i>
                  </a>
                `).join("")}
              </div>
              
              <div style="margin-top:3rem;padding:2rem;background:var(--beige);border-radius:16px;">
                <h4 style="margin-bottom:1rem;"><i class="fas fa-lightbulb" style="margin-${k(e)?"left":"right"}:0.5rem;"></i>${s.contact.suggestGuest}</h4>
                <p style="color:var(--secondary-gray);font-size:0.95rem;line-height:1.7;">
                  ${e==="en"?"Have someone in mind who would make a great guest? We'd love to hear your suggestions!":e==="ar"?"هل لديك شخص في ذهنك سيكون ضيفاً رائعاً؟ نحب سماع اقتراحاتك!":"کەسێکت هەیە لە بیرتدا کە میوانێکی باش دەبێت؟ حەز دەکەین پێشنیارەکانت ببیستین!"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      ${le(e,s)}
      ${he()}
    </body>
    </html>
  `)});j.get("/api/episodes",t=>t.json(O));j.get("/api/guests",t=>t.json(xe));j.get("/api/episode/:id",t=>{const e=t.req.param("id"),s=O.find(a=>a.id===e);return s?t.json(s):t.json({error:"Not found"},404)});j.get("/api/guest/:id",t=>{const e=t.req.param("id"),s=xe.find(a=>a.id===e);return s?t.json(s):t.json({error:"Not found"},404)});const st=new Rt,bs=Object.assign({"/src/index.tsx":j});let It=!1;for(const[,t]of Object.entries(bs))t&&(st.all("*",e=>{let s;try{s=e.executionCtx}catch{}return t.fetch(e.req.raw,e.env,s)}),st.notFound(e=>{let s;try{s=e.executionCtx}catch{}return t.fetch(e.req.raw,e.env,s)}),It=!0);if(!It)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{st as default};
