(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function P1(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var vp={exports:{}},ac={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px;function vb(){if(px)return ac;px=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:c}}return ac.Fragment=t,ac.jsx=i,ac.jsxs=i,ac}var mx;function xb(){return mx||(mx=1,vp.exports=vb()),vp.exports}var K=xb(),xp={exports:{}},Ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gx;function Mb(){if(gx)return Ne;gx=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function S(F){return F===null||typeof F!="object"?null:(F=M&&F[M]||F["@@iterator"],typeof F=="function"?F:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,b={};function R(F,tt,St){this.props=F,this.context=tt,this.refs=b,this.updater=St||L}R.prototype.isReactComponent={},R.prototype.setState=function(F,tt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,tt,"setState")},R.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function N(){}N.prototype=R.prototype;function A(F,tt,St){this.props=F,this.context=tt,this.refs=b,this.updater=St||L}var C=A.prototype=new N;C.constructor=A,y(C,R.prototype),C.isPureReactComponent=!0;var D=Array.isArray;function x(){}var E={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function U(F,tt,St){var gt=St.ref;return{$$typeof:r,type:F,key:tt,ref:gt!==void 0?gt:null,props:St}}function O(F,tt){return U(F.type,tt,F.props)}function G(F){return typeof F=="object"&&F!==null&&F.$$typeof===r}function W(F){var tt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(St){return tt[St]})}var z=/\/+/g;function X(F,tt){return typeof F=="object"&&F!==null&&F.key!=null?W(""+F.key):tt.toString(36)}function k(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(x,x):(F.status="pending",F.then(function(tt){F.status==="pending"&&(F.status="fulfilled",F.value=tt)},function(tt){F.status==="pending"&&(F.status="rejected",F.reason=tt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function Z(F,tt,St,gt,vt){var Bt=typeof F;(Bt==="undefined"||Bt==="boolean")&&(F=null);var Pt=!1;if(F===null)Pt=!0;else switch(Bt){case"bigint":case"string":case"number":Pt=!0;break;case"object":switch(F.$$typeof){case r:case t:Pt=!0;break;case v:return Pt=F._init,Z(Pt(F._payload),tt,St,gt,vt)}}if(Pt)return vt=vt(F),Pt=gt===""?"."+X(F,0):gt,D(vt)?(St="",Pt!=null&&(St=Pt.replace(z,"$&/")+"/"),Z(vt,tt,St,"",function(se){return se})):vt!=null&&(G(vt)&&(vt=O(vt,St+(vt.key==null||F&&F.key===vt.key?"":(""+vt.key).replace(z,"$&/")+"/")+Pt)),tt.push(vt)),1;Pt=0;var At=gt===""?".":gt+":";if(D(F))for(var Ot=0;Ot<F.length;Ot++)gt=F[Ot],Bt=At+X(gt,Ot),Pt+=Z(gt,tt,St,Bt,vt);else if(Ot=S(F),typeof Ot=="function")for(F=Ot.call(F),Ot=0;!(gt=F.next()).done;)gt=gt.value,Bt=At+X(gt,Ot++),Pt+=Z(gt,tt,St,Bt,vt);else if(Bt==="object"){if(typeof F.then=="function")return Z(k(F),tt,St,gt,vt);throw tt=String(F),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return Pt}function Y(F,tt,St){if(F==null)return F;var gt=[],vt=0;return Z(F,gt,"","",function(Bt){return tt.call(St,Bt,vt++)}),gt}function V(F){if(F._status===-1){var tt=F._result,St=tt();St.then(function(gt){(F._status===0||F._status===-1)&&(F._status=1,F._result=gt,St.status===void 0&&(St.status="fulfilled",St.value=gt))},function(gt){(F._status===0||F._status===-1)&&(F._status=2,F._result=gt,St.status===void 0&&(St.status="rejected",St.reason=gt))}),F._status===-1&&(F._status=0,F._result=St)}if(F._status===1)return F._result.default;throw F._result}var j=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function nt(F){var tt=E.T,St={};St.types=tt!==null?tt.types:null,E.T=St;try{var gt=F(),vt=E.S;vt!==null&&vt(St,gt),typeof gt=="object"&&gt!==null&&typeof gt.then=="function"&&gt.then(x,j)}catch(Bt){j(Bt)}finally{tt!==null&&St.types!==null&&(tt.types=St.types),E.T=tt}}function ht(F){var tt=E.T;if(tt!==null){var St=tt.types;St===null?tt.types=[F]:St.indexOf(F)===-1&&St.push(F)}else nt(ht.bind(null,F))}var Lt={map:Y,forEach:function(F,tt,St){Y(F,function(){tt.apply(this,arguments)},St)},count:function(F){var tt=0;return Y(F,function(){tt++}),tt},toArray:function(F){return Y(F,function(tt){return tt})||[]},only:function(F){if(!G(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return Ne.Activity=g,Ne.Children=Lt,Ne.Component=R,Ne.Fragment=i,Ne.Profiler=l,Ne.PureComponent=A,Ne.StrictMode=s,Ne.Suspense=m,Ne.ViewTransition=_,Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,Ne.__COMPILER_RUNTIME={__proto__:null,c:function(F){return E.H.useMemoCache(F)}},Ne.addTransitionType=ht,Ne.cache=function(F){return function(){return F.apply(null,arguments)}},Ne.cacheSignal=function(){return null},Ne.cloneElement=function(F,tt,St){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var gt=y({},F.props),vt=F.key;if(tt!=null)for(Bt in tt.key!==void 0&&(vt=""+tt.key),tt)!I.call(tt,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&tt.ref===void 0||(gt[Bt]=tt[Bt]);var Bt=arguments.length-2;if(Bt===1)gt.children=St;else if(1<Bt){for(var Pt=Array(Bt),At=0;At<Bt;At++)Pt[At]=arguments[At+2];gt.children=Pt}return U(F.type,vt,gt)},Ne.createContext=function(F){return F={$$typeof:d,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},Ne.createElement=function(F,tt,St){var gt,vt={},Bt=null;if(tt!=null)for(gt in tt.key!==void 0&&(Bt=""+tt.key),tt)I.call(tt,gt)&&gt!=="key"&&gt!=="__self"&&gt!=="__source"&&(vt[gt]=tt[gt]);var Pt=arguments.length-2;if(Pt===1)vt.children=St;else if(1<Pt){for(var At=Array(Pt),Ot=0;Ot<Pt;Ot++)At[Ot]=arguments[Ot+2];vt.children=At}if(F&&F.defaultProps)for(gt in Pt=F.defaultProps,Pt)vt[gt]===void 0&&(vt[gt]=Pt[gt]);return U(F,Bt,vt)},Ne.createRef=function(){return{current:null}},Ne.forwardRef=function(F){return{$$typeof:h,render:F}},Ne.isValidElement=G,Ne.lazy=function(F){return{$$typeof:v,_payload:{_status:-1,_result:F},_init:V}},Ne.memo=function(F,tt){return{$$typeof:p,type:F,compare:tt===void 0?null:tt}},Ne.startTransition=nt,Ne.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},Ne.use=function(F){return E.H.use(F)},Ne.useActionState=function(F,tt,St){return E.H.useActionState(F,tt,St)},Ne.useCallback=function(F,tt){return E.H.useCallback(F,tt)},Ne.useContext=function(F){return E.H.useContext(F)},Ne.useDebugValue=function(){},Ne.useDeferredValue=function(F,tt){return E.H.useDeferredValue(F,tt)},Ne.useEffect=function(F,tt){return E.H.useEffect(F,tt)},Ne.useEffectEvent=function(F){return E.H.useEffectEvent(F)},Ne.useId=function(){return E.H.useId()},Ne.useImperativeHandle=function(F,tt,St){return E.H.useImperativeHandle(F,tt,St)},Ne.useInsertionEffect=function(F,tt){return E.H.useInsertionEffect(F,tt)},Ne.useLayoutEffect=function(F,tt){return E.H.useLayoutEffect(F,tt)},Ne.useMemo=function(F,tt){return E.H.useMemo(F,tt)},Ne.useOptimistic=function(F,tt){return E.H.useOptimistic(F,tt)},Ne.useReducer=function(F,tt,St){return E.H.useReducer(F,tt,St)},Ne.useRef=function(F){return E.H.useRef(F)},Ne.useState=function(F){return E.H.useState(F)},Ne.useSyncExternalStore=function(F,tt,St){return E.H.useSyncExternalStore(F,tt,St)},Ne.useTransition=function(){return E.H.useTransition()},Ne.version="19.3.1",Ne}var _x;function Zm(){return _x||(_x=1,xp.exports=Mb()),xp.exports}var ye=Zm();const yb=P1(ye);var Mp={exports:{}},sc={},yp={exports:{}},Sp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vx;function Sb(){return vx||(vx=1,(function(r){function t(k,Z){var Y=k.length;k.push(Z);t:for(;0<Y;){var V=Y-1>>>1,j=k[V];if(0<l(j,Z))k[V]=Z,k[Y]=j,Y=V;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var Z=k[0],Y=k.pop();if(Y!==Z){k[0]=Y;t:for(var V=0,j=k.length,nt=j>>>1;V<nt;){var ht=2*(V+1)-1,Lt=k[ht],F=ht+1,tt=k[F];if(0>l(Lt,Y))F<j&&0>l(tt,Lt)?(k[V]=tt,k[F]=Y,V=F):(k[V]=Lt,k[ht]=Y,V=ht);else if(F<j&&0>l(tt,Y))k[V]=tt,k[F]=Y,V=F;else break t}}return Z}function l(k,Z){var Y=k.sortIndex-Z.sortIndex;return Y!==0?Y:k.id-Z.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],p=[],v=1,g=null,_=3,M=!1,S=!1,L=!1,y=!1,b=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(k){for(var Z=i(p);Z!==null;){if(Z.callback===null)s(p);else if(Z.startTime<=k)s(p),Z.sortIndex=Z.expirationTime,t(m,Z);else break;Z=i(p)}}function C(k){if(L=!1,A(k),!S)if(i(m)!==null)S=!0,D||(D=!0,G());else{var Z=i(p);Z!==null&&X(C,Z.startTime-k)}}var D=!1,x=-1,E=5,I=-1;function U(){return y?!0:!(r.unstable_now()-I<E)}function O(){if(y=!1,D){var k=r.unstable_now();I=k;var Z=!0;try{t:{S=!1,L&&(L=!1,R(x),x=-1),M=!0;var Y=_;try{e:{for(A(k),g=i(m);g!==null&&!(g.expirationTime>k&&U());){var V=g.callback;if(typeof V=="function"){g.callback=null,_=g.priorityLevel;var j=V(g.expirationTime<=k);if(k=r.unstable_now(),typeof j=="function"){g.callback=j,A(k),Z=!0;break e}g===i(m)&&s(m),A(k)}else s(m);g=i(m)}if(g!==null)Z=!0;else{var nt=i(p);nt!==null&&X(C,nt.startTime-k),Z=!1}}break t}finally{g=null,_=Y,M=!1}Z=void 0}}finally{Z?G():D=!1}}}var G;if(typeof N=="function")G=function(){N(O)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,z=W.port2;W.port1.onmessage=O,G=function(){z.postMessage(null)}}else G=function(){b(O,0)};function X(k,Z){x=b(function(){k(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(k){k.callback=null},r.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<k?Math.floor(1e3/k):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(k){switch(_){case 1:case 2:case 3:var Z=3;break;default:Z=_}var Y=_;_=Z;try{return k()}finally{_=Y}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(k,Z){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Y=_;_=k;try{return Z()}finally{_=Y}},r.unstable_scheduleCallback=function(k,Z,Y){var V=r.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?V+Y:V):Y=V,k){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=Y+j,k={id:v++,callback:Z,priorityLevel:k,startTime:Y,expirationTime:j,sortIndex:-1},Y>V?(k.sortIndex=Y,t(p,k),i(m)===null&&k===i(p)&&(L?(R(x),x=-1):L=!0,X(C,Y-V))):(k.sortIndex=j,t(m,k),S||M||(S=!0,D||(D=!0,G()))),k},r.unstable_shouldYield=U,r.unstable_wrapCallback=function(k){var Z=_;return function(){var Y=_;_=Z;try{return k.apply(this,arguments)}finally{_=Y}}}})(Sp)),Sp}var xx;function bb(){return xx||(xx=1,yp.exports=Sb()),yp.exports}var bp={exports:{}},hi={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mx;function Eb(){if(Mx)return hi;Mx=1;var r=Zm();function t(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,g,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:v,containerInfo:g,implementation:_}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return hi.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,hi.browser=function(v){return{$$typeof:c,_reason:v}},hi.createPortal=function(v,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return h(v,g,null,_)},hi.flushSync=function(v){var g=m.T,_=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=g,s.p=_,s.d.f()}},hi.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},hi.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},hi.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var _=g.as,M=p(_,g.crossOrigin),S=typeof g.integrity=="string"?g.integrity:void 0,L=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:S,fetchPriority:L}):_==="script"&&s.d.X(v,{crossOrigin:M,integrity:S,fetchPriority:L,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},hi.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=p(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},hi.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,M=p(_,g.crossOrigin);s.d.L(v,_,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},hi.preloadModule=function(v,g){if(typeof v=="string")if(g){var _=p(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},hi.requestFormReset=function(v){s.d.r(v)},hi.unstable_batchedUpdates=function(v,g){return v(g)},hi.useFormState=function(v,g,_){return m.H.useFormState(v,g,_)},hi.useFormStatus=function(){return m.H.useHostTransitionStatus()},hi.version="19.3.1",hi}var yx;function Tb(){if(yx)return bp.exports;yx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),bp.exports=Eb(),bp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sx;function Ab(){if(Sx)return sc;Sx=1;var r=bb(),t=Zm(),i=Tb();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===o)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var T=!1,B=u.child;B;){if(B===a){T=!0,a=u,o=f;break}if(B===o){T=!0,o=u,a=f;break}B=B.sibling}if(!T){for(B=f.child;B;){if(B===a){T=!0,a=f,o=u;break}if(B===o){T=!0,o=f,a=u;break}B=B.sibling}if(!T)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,u,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function S(e){var n=[null,null],a=_(e);return a===null||L(n,e,a.child,{foundSelf:!1}),n}function L(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(e,n,a.child,o))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,R=null;function N(e,n,a){return e===a?!0:e===n?(b=e,!0):!1}function A(e,n,a){return e===a?(R=e,!1):e===n?(R!==null&&(b=e),!0):!1}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function D(e,n,a){for(var o=0,u=e;u;u=a(u))o++;u=0;for(var f=n;f;f=a(f))u++;for(;0<o-u;)e=a(e),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var x=Object.assign,E=Symbol.for("react.element"),I=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),X=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),nt=Symbol.for("react.activity"),ht=Symbol.for("react.legacy_hidden"),Lt=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),St=Symbol.iterator;function gt(e){return e===null||typeof e!="object"?null:(e=St&&e[St]||e["@@iterator"],typeof e=="function"?e:null)}var vt=Symbol.for("react.client.reference");function Bt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===vt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case O:return"Fragment";case W:return"Profiler";case G:return"StrictMode";case Z:return"Suspense";case Y:return"SuspenseList";case nt:return"Activity";case F:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case U:return"Portal";case X:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case k:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case V:return n=e.displayName||null,n!==null?n:Bt(e.type)||"Memo";case j:n=e._payload,e=e._init;try{return Bt(e(n))}catch{}}return null}var Pt=Array.isArray,At=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ot=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},te=[],Fe=-1;function _e(e){return{current:e}}function Ae(e){0>Fe||(e.current=te[Fe],te[Fe]=null,Fe--)}function ve(e,n){Fe++,te[Fe]=e.current,e.current=n}var Ze=_e(null),_t=_e(null),Vt=_e(null),jt=_e(null);function Ft(e,n){switch(ve(Vt,n),ve(_t,e),ve(Ze,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?bv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=bv(n),e=Ev(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ae(Ze),ve(Ze,e)}function Q(){Ae(Ze),Ae(_t),Ae(Vt)}function Yt(e){var n=e.memoizedState;n!==null&&(Go._currentValue=n.memoizedState,ve(jt,e)),n=Ze.current;var a=Ev(n,e.type);n!==a&&(ve(_t,e),ve(Ze,a))}function Wt(e){_t.current===e&&(Ae(Ze),Ae(_t)),jt.current===e&&(Ae(jt),Go._currentValue=se)}var Nt,ft;function at(e){if(Nt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Nt=n&&n[1]||"",ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Nt+e+ft}var et=!1;function it(e,n){if(!e||et)return"";et=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var zt=function(){throw Error()};if(Object.defineProperty(zt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(zt,[])}catch(ie){var ut=ie}Reflect.construct(e,[],zt)}else{try{zt.call()}catch(ie){ut=ie}zt=!1;try{var Et=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),zt=!0,new e}finally{zt&&(Et!==void 0?Object.defineProperty(e.prototype,"props",Et):delete e.prototype.props)}}}else{try{throw Error()}catch(ie){ut=ie}(zt=e())&&typeof zt.catch=="function"&&zt.catch(function(){})}}catch(ie){if(ie&&ut&&typeof ie.stack=="string")return[ie.stack,ut.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),T=f[0],B=f[1];if(T&&B){var J=T.split(`
`),pt=B.split(`
`);for(u=o=0;o<J.length&&!J[o].includes("DetermineComponentFrameRoot");)o++;for(;u<pt.length&&!pt[u].includes("DetermineComponentFrameRoot");)u++;if(o===J.length||u===pt.length)for(o=J.length-1,u=pt.length-1;1<=o&&0<=u&&J[o]!==pt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(J[o]!==pt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||J[o]!==pt[u]){var wt=`
`+J[o].replace(" at new "," at ");return e.displayName&&wt.includes("<anonymous>")&&(wt=wt.replace("<anonymous>",e.displayName)),wt}while(1<=o&&0<=u);break}}}finally{et=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?at(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return at(e.type);case 16:return at("Lazy");case 13:return e.child!==n&&n!==null?at("Suspense Fallback"):at("Suspense");case 19:return at("SuspenseList");case 0:case 15:return it(e.type,!1);case 11:return it(e.type.render,!1);case 1:return it(e.type,!0);case 31:return at("Activity");case 30:return at("ViewTransition");default:return""}}function w(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var $=Object.prototype.hasOwnProperty,lt=r.unstable_scheduleCallback,ct=r.unstable_cancelCallback,Rt=r.unstable_shouldYield,Ut=r.unstable_requestPaint,mt=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,Ht=r.unstable_ImmediatePriority,q=r.unstable_UserBlockingPriority,Dt=r.unstable_NormalPriority,Tt=r.unstable_LowPriority,qt=r.unstable_IdlePriority,Xt=r.log,Zt=r.unstable_setDisableYieldValue,ne=null,pe=null;function kt(e){if(typeof Xt=="function"&&Zt(e),pe&&typeof pe.setStrictMode=="function")try{pe.setStrictMode(ne,e)}catch{}}var oe=Math.clz32?Math.clz32:nn,Le=Math.log,ee=Math.LN2;function nn(e){return e>>>=0,e===0?32:31-(Le(e)/ee|0)|0}var yn=256,oi=262144,Ia=4194304;function Ni(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Fi(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,T=e.pingedLanes;e=e.warmLanes;var B=o&134217727;return B!==0?(o=B&~f,o!==0?u=Ni(o):(T&=B,T!==0?u=Ni(T):a||(a=B&~e,a!==0&&(u=Ni(a))))):(B=o&~f,B!==0?u=Ni(B):T!==0?u=Ni(T):a||(a=o&~e,a!==0&&(u=Ni(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function mi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ns(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-oe(a),u=1<<o;n|=e[o],a&=~u}return n}function Ma(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ls(){var e=Ia;return Ia<<=1,(Ia&62914560)===0&&(Ia=4194304),e}function gi(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Si(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function sa(e,n,a,o,u,f){var T=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var B=e.entanglements,J=e.expirationTimes,pt=e.hiddenUpdates;for(a=T&~a;0<a;){var wt=31-oe(a),zt=1<<wt;B[wt]=0,J[wt]=-1;var ut=pt[wt];if(ut!==null)for(pt[wt]=null,wt=0;wt<ut.length;wt++){var Et=ut[wt];Et!==null&&(Et.lane&=-536870913)}a&=~zt}o!==0&&ss(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(T&~n))}function ss(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-oe(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function za(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-oe(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function ra(e,n){var a=n&-n;return a=(a&42)!==0?1:Ba(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ba(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function rs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function br(){var e=Ot.p;return e!==0?e:(e=window.event,e===void 0?32:ox(e.type))}function Hi(e,n){var a=Ot.p;try{return Ot.p=e,n()}finally{Ot.p=a}}var Ue=Math.random().toString(36).slice(2),zn="__reactFiber$"+Ue,Zn="__reactProps$"+Ue,H="__reactContainer$"+Ue,st="__reactEvents$"+Ue,Ct="__reactListeners$"+Ue,xt="__reactHandles$"+Ue,bt="__reactResources$"+Ue,Kt="__reactMarker$"+Ue,le="__reactLoad$"+Ue;function Qt(e){delete e[zn],delete e[Zn],delete e[Ct],delete e[xt]}function $t(e){var n;if(n=e[zn])return n;for(var a=e.parentNode;a;){if(n=a[H]||a[zn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Gv(e);e!==null;){if(a=e[zn])return a;e=Gv(e)}return n}e=a,a=e.parentNode}return null}function fe(e){if(e=e[zn]||e[H]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Se(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function De(e){var n=e[bt];return n||(n=e[bt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Jt(e){e[Kt]=!0}function ge(e){e[le]=void 0}var de=new Set,Gt={};function Oe(e,n){hn(e,n),hn(e+"Capture",n)}function hn(e,n){for(Gt[e]=n,e=0;e<n.length;e++)de.add(n[e])}var ce=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Sn={},Xe={};function oa(e){return $.call(Xe,e)?!0:$.call(Sn,e)?!1:ce.test(e)?Xe[e]=!0:(Sn[e]=!0,!1)}var Te=!1;function ya(){var e=Te;return Te=!1,e}function bi(e,n,a){if(oa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Kn(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Pe(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function $e(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ti(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pn(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(T){a=""+T,f.call(this,T)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(T){a=""+T},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Rn(e){if(!e._valueTracker){var n=ti(e)?"checked":"value";e._valueTracker=pn(e,n,""+e[n])}}function Ei(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=ti(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var ro=/[\n"\\]/g;function Ti(e){return e.replace(ro,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function _l(e,n,a,o,u,f,T,B){e.name="",T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.type=T:e.removeAttribute("type"),n!=null?T==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+$e(n)):e.value!==""+$e(n)&&(e.value=""+$e(n)):T!=="submit"&&T!=="reset"||e.removeAttribute("value"),n!=null?T==="number"&&e.value==n?Er(e,$e(e.value)):Er(e,$e(n)):a!=null?Er(e,$e(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),B!=null&&typeof B!="function"&&typeof B!="symbol"&&typeof B!="boolean"?e.name=""+$e(B):e.removeAttribute("name")}function Uc(e,n,a,o,u,f,T,B){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Rn(e);return}a=a!=null?""+$e(a):"",n=n!=null?""+$e(n):a,B||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=B?e.checked:!!o,e.defaultChecked=!!o,T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"&&(e.name=T),Rn(e)}function Er(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Fa(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+$e(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Oc(e,n,a){if(n!=null&&(n=""+$e(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+$e(a):""}function Pc(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Pt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=$e(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Rn(e)}function Ha(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ic=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Us(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Ic.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function oo(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Te=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(Us(e,u,o),Te=!0)}else for(var f in n)n.hasOwnProperty(f)&&Us(e,f,n[f])}function Tr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ar=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zc=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rr(e){return zc.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Li(){}var wr=null;function Gi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vi=null,os=null;function vl(e){var n=fe(e);if(n&&(e=n.stateNode)){var a=e[Zn]||null;t:switch(e=n.stateNode,n.type){case"input":if(_l(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[Zn]||null;if(!u)throw Error(s(90));_l(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Ei(o)}break t;case"textarea":Oc(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Fa(e,!!a.multiple,n,!1)}}}var Me=!1;function be(e,n,a){if(Me)return e(n,a);Me=!0;try{var o=e(n);return o}finally{if(Me=!1,(Vi!==null||os!==null)&&(Ou(),Vi&&(n=Vi,e=os,os=Vi=null,vl(n),e)))for(n=0;n<e.length;n++)vl(e[n])}}function sn(e,n){var a=e.stateNode;if(a===null)return null;var o=a[Zn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ce=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),On=!1;if(Ce)try{var qe={};Object.defineProperty(qe,"passive",{get:function(){On=!0}}),window.addEventListener("test",qe,qe),window.removeEventListener("test",qe,qe)}catch{On=!1}var Ke=null,Bn=null,Ve=null;function ue(){if(Ve)return Ve;var e,n=Bn,a=n.length,o,u="value"in Ke?Ke.value:Ke.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var T=a-e;for(o=1;o<=T&&n[a-o]===u[f-o];o++);return Ve=u.slice(e,1<o?1-o:void 0)}function Ee(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ie(){return!0}function En(){return!1}function ze(e){function n(a,o,u,f,T){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=T,this.currentTarget=null;for(var B in e)e.hasOwnProperty(B)&&(a=e[B],this[B]=a?a(f):f[B]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ie:En,this.isPropagationStopped=En,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ie)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ie)},persist:function(){},isPersistent:Ie}),n}var cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ga=ze(cn),ls=x({},cn,{view:0,detail:0}),Bc=ze(ls),id,ad,xl,Fc=x({},ls,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xl&&(xl&&e.type==="mousemove"?(id=e.screenX-xl.screenX,ad=e.screenY-xl.screenY):ad=id=0,xl=e),id)},movementY:function(e){return"movementY"in e?e.movementY:ad}}),y0=ze(Fc),WM=x({},Fc,{dataTransfer:0}),XM=ze(WM),qM=x({},ls,{relatedTarget:0}),sd=ze(qM),YM=x({},cn,{animationName:0,elapsedTime:0,pseudoElement:0}),jM=ze(YM),ZM=x({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),KM=ze(ZM),QM=x({},cn,{data:0}),S0=ze(QM),JM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$M={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ty={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ey(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ty[e])?!!n[e]:!1}function rd(){return ey}var ny=x({},ls,{key:function(e){if(e.key){var n=JM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ee(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$M[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rd,charCode:function(e){return e.type==="keypress"?Ee(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ee(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),iy=ze(ny),ay=x({},Fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),b0=ze(ay),sy=x({},cn,{submitter:0}),ry=ze(sy),oy=x({},ls,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rd}),ly=ze(oy),cy=x({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),uy=ze(cy),fy=x({},Fc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dy=ze(fy),hy=x({},cn,{newState:0,oldState:0,source:0}),py=ze(hy),my=[9,13,27,32],od=Ce&&"CompositionEvent"in window,Ml=null;Ce&&"documentMode"in document&&(Ml=document.documentMode);var gy=Ce&&"TextEvent"in window&&!Ml,E0=Ce&&(!od||Ml&&8<Ml&&11>=Ml),T0=" ",A0=!1;function R0(e,n){switch(e){case"keyup":return my.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lo=!1;function _y(e,n){switch(e){case"compositionend":return w0(n);case"keypress":return n.which!==32?null:(A0=!0,T0);case"textInput":return e=n.data,e===T0&&A0?null:e;default:return null}}function vy(e,n){if(lo)return e==="compositionend"||!od&&R0(e,n)?(e=ue(),Ve=Bn=Ke=null,lo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return E0&&n.locale!=="ko"?null:n.data;default:return null}}var xy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function C0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xy[e.type]:n==="textarea"}function D0(e,n,a,o){Vi?os?os.push(o):os=[o]:Vi=o,n=Hu(n,"onChange"),0<n.length&&(a=new Ga("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var yl=null,Sl=null;function My(e){_v(e,0)}function Hc(e){var n=Se(e);if(Ei(n))return e}function N0(e,n){if(e==="change")return n}var L0=!1;if(Ce){var ld;if(Ce){var cd="oninput"in document;if(!cd){var U0=document.createElement("div");U0.setAttribute("oninput","return;"),cd=typeof U0.oninput=="function"}ld=cd}else ld=!1;L0=ld&&(!document.documentMode||9<document.documentMode)}function O0(){yl&&(yl.detachEvent("onpropertychange",P0),Sl=yl=null)}function P0(e){if(e.propertyName==="value"&&Hc(Sl)){var n=[];D0(n,Sl,e,Gi(e)),be(My,n)}}function yy(e,n,a){e==="focusin"?(O0(),yl=n,Sl=a,yl.attachEvent("onpropertychange",P0)):e==="focusout"&&O0()}function Sy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hc(Sl)}function by(e,n){if(e==="click")return Hc(n)}function Ey(e,n){if(e==="input"||e==="change")return Hc(n)}function Ty(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ki=typeof Object.is=="function"?Object.is:Ty;function bl(e,n){if(ki(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!$.call(n,u)||!ki(e[u],n[u]))return!1}return!0}function ud(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function I0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function z0(e,n){var a=I0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=I0(a)}}function B0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?B0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function F0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=ud(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=ud(e.document)}return n}function fd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Ay=Ce&&"documentMode"in document&&11>=document.documentMode,co=null,dd=null,El=null,hd=!1;function H0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hd||co==null||co!==ud(o)||(o=co,"selectionStart"in o&&fd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),El&&bl(El,o)||(El=o,o=Hu(dd,"onSelect"),0<o.length&&(n=new Ga("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=co)))}function Cr(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var uo={animationend:Cr("Animation","AnimationEnd"),animationiteration:Cr("Animation","AnimationIteration"),animationstart:Cr("Animation","AnimationStart"),transitionrun:Cr("Transition","TransitionRun"),transitionstart:Cr("Transition","TransitionStart"),transitioncancel:Cr("Transition","TransitionCancel"),transitionend:Cr("Transition","TransitionEnd")},pd={},G0={};Ce&&(G0=document.createElement("div").style,"AnimationEvent"in window||(delete uo.animationend.animation,delete uo.animationiteration.animation,delete uo.animationstart.animation),"TransitionEvent"in window||delete uo.transitionend.transition);function Dr(e){if(pd[e])return pd[e];if(!uo[e])return e;var n=uo[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in G0)return pd[e]=n[a];return e}var V0=Dr("animationend"),k0=Dr("animationiteration"),W0=Dr("animationstart"),Ry=Dr("transitionrun"),wy=Dr("transitionstart"),Cy=Dr("transitioncancel"),X0=Dr("transitionend"),q0=new Map,md="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");md.push("scrollEnd");function Sa(e,n){q0.set(e,n),Oe(n,[e])}var Dy=0;function cs(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Aa.identifierPrefix;var a=Dy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Y0(e){if(e==null||typeof e=="string")return e;var n=null,a=No;if(a!==null)for(var o=0;o<a.length;o++){var u=e[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function us(e,n){return e=Y0(e),n=Y0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Gc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},la=[],fo=0,gd=0;function Vc(){for(var e=fo,n=gd=fo=0;n<e;){var a=la[n];la[n++]=null;var o=la[n];la[n++]=null;var u=la[n];la[n++]=null;var f=la[n];if(la[n++]=null,o!==null&&u!==null){var T=o.pending;T===null?u.next=u:(u.next=T.next,T.next=u),o.pending=u}f!==0&&j0(a,u,f)}}function kc(e,n,a,o){la[fo++]=e,la[fo++]=n,la[fo++]=a,la[fo++]=o,gd|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function _d(e,n,a,o){return kc(e,n,a,o),Wc(e)}function Nr(e,n){return kc(e,null,null,n),Wc(e)}function j0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-oe(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Wc(e){if(50<ql)throw ql=0,Uu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ho={};function Ny(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ui(e,n,a,o){return new Ny(e,n,a,o)}function vd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fs(e,n){var a=e.alternate;return a===null?(a=Ui(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Z0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Xc(e,n,a,o,u,f){var T=0;if(o=e,typeof o=="function")vd(o)&&(T=1);else if(typeof o=="string")T=sb(e,a,Ze.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case nt:return e=Ui(31,a,n,u),e.elementType=nt,e.lanes=f,e;case O:return Lr(a.children,u,f,n);case G:T=8,u|=24;break;case W:return e=Ui(12,a,n,u|2),e.elementType=W,e.lanes=f,e;case Z:return e=Ui(13,a,n,u),e.elementType=Z,e.lanes=f,e;case Y:return e=Ui(19,a,n,u),e.elementType=Y,e.lanes=f,e;case ht:case F:return e=u|32,e=Ui(30,a,n,e),e.elementType=F,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case X:T=10;break t;case z:T=9;break t;case k:T=11;break t;case V:T=14;break t;case j:T=16,o=null;break t}T=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Ui(T,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function Lr(e,n,a,o){return e=Ui(7,e,o,n),e.lanes=a,e}function xd(e,n,a){return e=Ui(6,e,null,n),e.lanes=a,e}function K0(e){var n=Ui(18,null,null,0);return n.stateNode=e,n}function Md(e,n,a){return n=Ui(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Q0=new WeakMap;function ca(e,n){if(typeof e=="object"&&e!==null){var a=Q0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:w(n)},Q0.set(e,n),n)}return{value:e,source:n,stack:w(n)}}var po=[],mo=0,qc=null,Tl=0,ua=[],fa=0,Os=null,Va=1,ka="";function ds(e,n){po[mo++]=Tl,po[mo++]=qc,qc=e,Tl=n}function J0(e,n,a){ua[fa++]=Va,ua[fa++]=ka,ua[fa++]=Os,Os=e;var o=Va;e=ka;var u=32-oe(o)-1;o&=~(1<<u),a+=1;var f=32-oe(n)+u;if(30<f){var T=u-u%5;f=(o&(1<<T)-1).toString(32),o>>=T,u-=T,Va=1<<32-oe(n)+u|a<<u|o,ka=f+e}else Va=1<<f|a<<u|o,ka=e}function Yc(e){e.return!==null&&(ds(e,1),J0(e,1,0))}function yd(e){for(;e===qc;)qc=po[--mo],po[mo]=null,Tl=po[--mo],po[mo]=null;for(;e===Os;)Os=ua[--fa],ua[fa]=null,ka=ua[--fa],ua[fa]=null,Va=ua[--fa],ua[fa]=null}function $0(e,n){ua[fa++]=Va,ua[fa++]=ka,ua[fa++]=Os,Va=n.id,ka=n.overflow,Os=e}var ei=null,wn=null,Ye=!1,Ps=null,da=!1,Sd=Error(s(519));function Is(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Al(ca(n,e)),Sd}function tg(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[zn]=e,n[Zn]=o,a){case"dialog":Je("cancel",n),Je("close",n);break;case"iframe":case"object":case"embed":Je("load",n);break;case"video":case"audio":for(a=0;a<jl.length;a++)Je(jl[a],n);break;case"source":Je("error",n);break;case"img":case"image":case"link":Je("error",n),Je("load",n);break;case"details":Je("toggle",n);break;case"input":Je("invalid",n),Uc(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Je("invalid",n);break;case"textarea":Je("invalid",n),Pc(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||yv(n.textContent,a)?(o.popover!=null&&(Je("beforetoggle",n),Je("toggle",n)),o.onScroll!=null&&Je("scroll",n),o.onScrollEnd!=null&&Je("scrollend",n),o.onClick!=null&&(n.onclick=Li),n=!0):n=!1,n||Is(e,!0)}function jc(e){for(ei=e.return;ei;)switch(ei.tag){case 5:case 31:case 13:da=!1;return;case 27:case 3:da=!0;return;default:ei=ei.return}}function go(e){if(e!==ei)return!1;if(!Ye)return jc(e),Ye=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Jh(e.type,e.memoizedProps)),a=!a),a&&wn&&Is(e),jc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));wn=Hv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));wn=Hv(e)}else n===27?(n=wn,Js(e.type)?(e=op,op=null,wn=e):wn=n):wn=ei?pa(e.stateNode.nextSibling):null;return!0}function Ur(){wn=ei=null,Ye=!1}function bd(){var e=Ps;return e!==null&&(Ii===null?Ii=e:Ii.push.apply(Ii,e),Ps=null),e}function Al(e){Ps===null?Ps=[e]:Ps.push(e)}var Ed=_e(null),Or=null,hs=null;function zs(e,n,a){ve(Ed,n._currentValue),n._currentValue=a}function ps(e){e._currentValue=Ed.current,Ae(Ed)}function Zc(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Td(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var T=u.child;f=f.firstContext;t:for(;f!==null;){var B=f;f=u;for(var J=0;J<n.length;J++)if(B.context===n[J]){f.lanes|=a,B=f.alternate,B!==null&&(B.lanes|=a),Zc(f.return,a,e),o||(T=null);break t}f=B.next}}else if(u.tag===18){if(T=u.return,T===null)throw Error(s(341));T.lanes|=a,f=T.alternate,f!==null&&(f.lanes|=a),Zc(T,a,e),T=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,T=u.alternate,T!==null&&(T.lanes|=a),Zc(u.return,a,e),T=u.child,T=T!==null?T.sibling:null):T=u.child;if(T!==null)T.return=u;else for(T=u;T!==null;){if(T===e){T=null;break}if(u=T.sibling,u!==null){u.return=T.return,T=u;break}T=T.return}u=T}}function Pr(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var T=u.alternate;if(T===null)throw Error(s(387));if(T=T.memoizedProps,T!==null){var B=u.type;ki(u.pendingProps.value,T.value)||(e!==null?e.push(B):e=[B])}}else if(u===jt.current){if(T=u.alternate,T===null)throw Error(s(387));T.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Go):e=[Go])}u=u.return}return e!==null&&Td(n,e,a,o),n.flags|=262144,e!==null}function Kc(e){for(e=e.firstContext;e!==null;){if(!ki(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ir(e){Or=e,hs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function li(e){return eg(Or,e)}function Qc(e,n){return Or===null&&Ir(e),eg(e,n)}function eg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},hs===null){if(e===null)throw Error(s(308));hs=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else hs=hs.next=n;return a}var Ly=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Uy=r.unstable_scheduleCallback,Oy=r.unstable_NormalPriority,Wn={$$typeof:X,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ad(){return{controller:new Ly,data:new Map,refCount:0}}function Rl(e){e.refCount--,e.refCount===0&&Uy(Oy,function(){e.controller.abort()})}function ng(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var wl=null;function Py(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Cl=null,Rd=0,zr=0,_o=null;function Iy(e,n){if(Cl===null){var a=Cl=[];Rd=0,zr=kh(),_o={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Rd++,n.then(ig,ig),n}function ig(){if(--Rd===0&&(wl=null,Cl!==null)){_o!==null&&(_o.status="fulfilled");var e=Cl;Cl=null,zr=0,_o=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function zy(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var ag=At.S;At.S=function(e,n){if(K_=mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Iy(e,n),wl!==null)for(var a=Po;a!==null;)ng(a,wl),a=a.next;if(a=e.types,a!==null){for(var o=Po;o!==null;)ng(o,a),o=o.next;if(zr!==0){o=wl,o===null&&(o=wl=[]);for(var u=0;u<a.length;u++){var f=a[u];o.indexOf(f)===-1&&o.push(f)}}}ag!==null&&ag(e,n)};var Br=_e(null);function wd(){var e=Br.current;return e!==null?e:Tn.pooledCache}function Jc(e,n){n===null?ve(Br,Br.current):ve(Br,n.pool)}function sg(){var e=wd();return e===null?null:{parent:Wn._currentValue,pool:e}}var vo=Error(s(460)),Cd=Error(s(474)),$c=Error(s(542)),tu={then:function(){}};function rg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function og(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Li,Li),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,cg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Li,Li);else{if(e=Tn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,cg(e),e}throw Hr=n,vo}}function Fr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Hr=a,vo):a}}var Hr=null;function lg(){if(Hr===null)throw Error(s(459));var e=Hr;return Hr=null,e}function cg(e){if(e===vo||e===$c)throw Error(s(483))}var xo=null,Dl=0;function eu(e){var n=Dl;return Dl+=1,xo===null&&(xo=[]),og(xo,e,n)}function Bs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function nu(e,n){throw n.$$typeof===E?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function ug(e){function n(dt,rt){if(e){var yt=dt.deletions;yt===null?(dt.deletions=[rt],dt.flags|=16):yt.push(rt)}}function a(dt,rt){if(!e)return null;for(;rt!==null;)n(dt,rt),rt=rt.sibling;return null}function o(dt){for(var rt=new Map;dt!==null;)dt.key===null?rt.set(dt.index,dt):rt.set(dt.key,dt),dt=dt.sibling;return rt}function u(dt,rt){return dt=fs(dt,rt),dt.index=0,dt.sibling=null,dt}function f(dt,rt,yt){return dt.index=yt,e?(yt=dt.alternate,yt!==null?(yt=yt.index,yt<rt?(dt.flags|=2,rt):yt):(dt.flags|=134217730,rt)):(dt.flags|=1048576,rt)}function T(dt){return e&&dt.alternate===null&&(dt.flags|=134217730),dt}function B(dt,rt,yt,It){return rt===null||rt.tag!==6?(rt=xd(yt,dt.mode,It),rt.return=dt,rt):(rt=u(rt,yt),rt.return=dt,rt)}function J(dt,rt,yt,It){var he=yt.type;return he===O?(dt=wt(dt,rt,yt.props.children,It,yt.key),Bs(dt,yt),dt):rt!==null&&(rt.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===j&&Fr(he)===rt.type)?(rt=u(rt,yt.props),Bs(rt,yt),rt.return=dt,rt):(rt=Xc(yt.type,yt.key,yt.props,null,dt.mode,It),Bs(rt,yt),rt.return=dt,rt)}function pt(dt,rt,yt,It){return rt===null||rt.tag!==4||rt.stateNode.containerInfo!==yt.containerInfo||rt.stateNode.implementation!==yt.implementation?(rt=Md(yt,dt.mode,It),rt.return=dt,rt):(rt=u(rt,yt.children||[]),rt.return=dt,rt)}function wt(dt,rt,yt,It,he){return rt===null||rt.tag!==7?(rt=Lr(yt,dt.mode,It,he),rt.return=dt,rt):(rt=u(rt,yt),rt.return=dt,rt)}function zt(dt,rt,yt){if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return rt=xd(""+rt,dt.mode,yt),rt.return=dt,rt;if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case I:return yt=Xc(rt.type,rt.key,rt.props,null,dt.mode,yt),Bs(yt,rt),yt.return=dt,yt;case U:return rt=Md(rt,dt.mode,yt),rt.return=dt,rt;case j:return rt=Fr(rt),zt(dt,rt,yt)}if(Pt(rt)||gt(rt))return rt=Lr(rt,dt.mode,yt,null),rt.return=dt,rt;if(typeof rt.then=="function")return zt(dt,eu(rt),yt);if(rt.$$typeof===X)return zt(dt,Qc(dt,rt),yt);nu(dt,rt)}return null}function ut(dt,rt,yt,It){var he=rt!==null?rt.key:null;if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return he!==null?null:B(dt,rt,""+yt,It);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case I:return yt.key===he?J(dt,rt,yt,It):null;case U:return yt.key===he?pt(dt,rt,yt,It):null;case j:return yt=Fr(yt),ut(dt,rt,yt,It)}if(Pt(yt)||gt(yt))return he!==null?null:wt(dt,rt,yt,It,null);if(typeof yt.then=="function")return ut(dt,rt,eu(yt),It);if(yt.$$typeof===X)return ut(dt,rt,Qc(dt,yt),It);nu(dt,yt)}return null}function Et(dt,rt,yt,It,he){if(typeof It=="string"&&It!==""||typeof It=="number"||typeof It=="bigint")return dt=dt.get(yt)||null,B(rt,dt,""+It,he);if(typeof It=="object"&&It!==null){switch(It.$$typeof){case I:return dt=dt.get(It.key===null?yt:It.key)||null,J(rt,dt,It,he);case U:return dt=dt.get(It.key===null?yt:It.key)||null,pt(rt,dt,It,he);case j:return It=Fr(It),Et(dt,rt,yt,It,he)}if(Pt(It)||gt(It))return dt=dt.get(yt)||null,wt(rt,dt,It,he,null);if(typeof It.then=="function")return Et(dt,rt,yt,eu(It),he);if(It.$$typeof===X)return Et(dt,rt,yt,Qc(rt,It),he);nu(rt,It)}return null}function ie(dt,rt,yt,It){for(var he=null,en=null,xe=rt,Re=rt=0,Yn=null;xe!==null&&Re<yt.length;Re++){xe.index>Re?(Yn=xe,xe=null):Yn=xe.sibling;var rn=ut(dt,xe,yt[Re],It);if(rn===null){xe===null&&(xe=Yn);break}e&&xe&&rn.alternate===null&&n(dt,xe),rt=f(rn,rt,Re),en===null?he=rn:en.sibling=rn,en=rn,xe=Yn}if(Re===yt.length)return a(dt,xe),Ye&&ds(dt,Re),he;if(xe===null){for(;Re<yt.length;Re++)xe=zt(dt,yt[Re],It),xe!==null&&(rt=f(xe,rt,Re),en===null?he=xe:en.sibling=xe,en=xe);return Ye&&ds(dt,Re),he}for(xe=o(xe);Re<yt.length;Re++)Yn=Et(xe,dt,Re,yt[Re],It),Yn!==null&&(e&&(rn=Yn.alternate,rn!==null&&xe.delete(rn.key===null?Re:rn.key)),rt=f(Yn,rt,Re),en===null?he=Yn:en.sibling=Yn,en=Yn);return e&&xe.forEach(function(ir){return n(dt,ir)}),Ye&&ds(dt,Re),he}function me(dt,rt,yt,It){if(yt==null)throw Error(s(151));for(var he=null,en=null,xe=rt,Re=rt=0,Yn=null,rn=yt.next();xe!==null&&!rn.done;Re++,rn=yt.next()){xe.index>Re?(Yn=xe,xe=null):Yn=xe.sibling;var ir=ut(dt,xe,rn.value,It);if(ir===null){xe===null&&(xe=Yn);break}e&&xe&&ir.alternate===null&&n(dt,xe),rt=f(ir,rt,Re),en===null?he=ir:en.sibling=ir,en=ir,xe=Yn}if(rn.done)return a(dt,xe),Ye&&ds(dt,Re),he;if(xe===null){for(;!rn.done;Re++,rn=yt.next())rn=zt(dt,rn.value,It),rn!==null&&(rt=f(rn,rt,Re),en===null?he=rn:en.sibling=rn,en=rn);return Ye&&ds(dt,Re),he}for(xe=o(xe);!rn.done;Re++,rn=yt.next())rn=Et(xe,dt,Re,rn.value,It),rn!==null&&(e&&(Yn=rn.alternate,Yn!==null&&xe.delete(Yn.key===null?Re:Yn.key)),rt=f(rn,rt,Re),en===null?he=rn:en.sibling=rn,en=rn);return e&&xe.forEach(function(_b){return n(dt,_b)}),Ye&&ds(dt,Re),he}function Ge(dt,rt,yt,It){if(typeof yt=="object"&&yt!==null&&yt.type===O&&yt.key===null&&yt.props.ref===void 0&&(yt=yt.props.children),typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case I:t:{for(var he=yt.key;rt!==null;){if(rt.key===he){if(he=yt.type,he===O){if(rt.tag===7){a(dt,rt.sibling),It=u(rt,yt.props.children),Bs(It,yt),It.return=dt,dt=It;break t}}else if(rt.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===j&&Fr(he)===rt.type){a(dt,rt.sibling),It=u(rt,yt.props),Bs(It,yt),It.return=dt,dt=It;break t}a(dt,rt);break}else n(dt,rt);rt=rt.sibling}yt.type===O?(It=Lr(yt.props.children,dt.mode,It,yt.key),Bs(It,yt),It.return=dt,dt=It):(It=Xc(yt.type,yt.key,yt.props,null,dt.mode,It),Bs(It,yt),It.return=dt,dt=It)}return T(dt);case U:t:{for(he=yt.key;rt!==null;){if(rt.key===he)if(rt.tag===4&&rt.stateNode.containerInfo===yt.containerInfo&&rt.stateNode.implementation===yt.implementation){a(dt,rt.sibling),It=u(rt,yt.children||[]),It.return=dt,dt=It;break t}else{a(dt,rt);break}else n(dt,rt);rt=rt.sibling}It=Md(yt,dt.mode,It),It.return=dt,dt=It}return T(dt);case j:return yt=Fr(yt),Ge(dt,rt,yt,It)}if(Pt(yt))return ie(dt,rt,yt,It);if(gt(yt)){if(he=gt(yt),typeof he!="function")throw Error(s(150));return yt=he.call(yt),me(dt,rt,yt,It)}if(typeof yt.then=="function")return Ge(dt,rt,eu(yt),It);if(yt.$$typeof===X)return Ge(dt,rt,Qc(dt,yt),It);nu(dt,yt)}return typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint"?(yt=""+yt,rt!==null&&rt.tag===6?(a(dt,rt.sibling),It=u(rt,yt),It.return=dt,dt=It):(a(dt,rt),It=xd(yt,dt.mode,It),It.return=dt,dt=It),T(dt)):a(dt,rt)}return function(dt,rt,yt,It){try{Dl=0;var he=Ge(dt,rt,yt,It);return xo=null,he}catch(xe){if(xe===vo||xe===$c)throw xe;var en=Ui(29,xe,null,dt.mode);return en.lanes=It,en.return=dt,en}finally{}}}var Gr=ug(!0),fg=ug(!1),Fs=!1;function Dd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Hs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Gs(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(un&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Wc(e),j0(e,null,a),n}return kc(e,o,n,a),Wc(e)}function Nl(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,za(e,a)}}function Ld(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var T={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=T:f=f.next=T,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Ud=!1;function Ll(){if(Ud){var e=_o;if(e!==null)throw e}}function Ul(e,n,a,o){Ud=!1;var u=e.updateQueue;Fs=!1;var f=u.firstBaseUpdate,T=u.lastBaseUpdate,B=u.shared.pending;if(B!==null){u.shared.pending=null;var J=B,pt=J.next;J.next=null,T===null?f=pt:T.next=pt,T=J;var wt=e.alternate;wt!==null&&(wt=wt.updateQueue,B=wt.lastBaseUpdate,B!==T&&(B===null?wt.firstBaseUpdate=pt:B.next=pt,wt.lastBaseUpdate=J))}if(f!==null){var zt=u.baseState;T=0,wt=pt=J=null,B=f;do{var ut=B.lane&-536870913,Et=ut!==B.lane;if(Et?(tn&ut)===ut:(o&ut)===ut){ut!==0&&ut===zr&&(Ud=!0),wt!==null&&(wt=wt.next={lane:0,tag:B.tag,payload:B.payload,callback:null,next:null});t:{var ie=e,me=B;ut=n;var Ge=a;switch(me.tag){case 1:if(ie=me.payload,typeof ie=="function"){zt=ie.call(Ge,zt,ut);break t}zt=ie;break t;case 3:ie.flags=ie.flags&-65537|128;case 0:if(ie=me.payload,ut=typeof ie=="function"?ie.call(Ge,zt,ut):ie,ut==null)break t;zt=x({},zt,ut);break t;case 2:Fs=!0}}ut=B.callback,ut!==null&&(e.flags|=64,Et&&(e.flags|=8192),Et=u.callbacks,Et===null?u.callbacks=[ut]:Et.push(ut))}else Et={lane:ut,tag:B.tag,payload:B.payload,callback:B.callback,next:null},wt===null?(pt=wt=Et,J=zt):wt=wt.next=Et,T|=ut;if(B=B.next,B===null){if(B=u.shared.pending,B===null)break;Et=B,B=Et.next,Et.next=null,u.lastBaseUpdate=Et,u.shared.pending=null}}while(!0);wt===null&&(J=zt),u.baseState=J,u.firstBaseUpdate=pt,u.lastBaseUpdate=wt,f===null&&(u.shared.lanes=0),js|=T,e.lanes=T,e.memoizedState=zt}}function dg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function hg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)dg(a[e],n)}var Vs=_e(null),iu=_e(0);function pg(e,n){e=xs,ve(iu,e),ve(Vs,n),xs=e|n.baseLanes}function Od(){ve(iu,xs),ve(Vs,Vs.current)}function Pd(){xs=iu.current,Ae(Vs),Ae(iu)}var ci=_e(null),_i=null;function ks(e){var n=e.alternate;ve(ui,ui.current&1),ve(ci,e),_i===null&&(n===null||Vs.current!==null||n.memoizedState!==null)&&(_i=e)}function Id(e){ve(ui,ui.current),ve(ci,e),_i===null&&(_i=e)}function mg(e){e.tag===22?(ve(ui,ui.current),ve(ci,e),_i===null&&(_i=e)):Ws()}function Ws(){ve(ui,ui.current),ve(ci,ci.current)}function Wi(e){Ae(ci),_i===e&&(_i=null),Ae(ui)}var ui=_e(0);function Ol(e,n){ve(ci,ci.current),ve(ui,n)}function zd(e){Ae(ui),Ae(ci),_i===e&&(_i=null)}function au(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sp(a)||rp(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ms=0,He=null,bn=null,Xn=null,su=!1,Mo=!1,Vr=!1,ru=0,Pl=0,yo=null,By=0;function Fn(){throw Error(s(321))}function Bd(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ki(e[a],n[a]))return!1;return!0}function Fd(e,n,a,o,u,f){return ms=f,He=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=e===null||e.memoizedState===null?Jg:$g,Vr=!1,f=a(o,u),Vr=!1,Mo&&(f=_g(n,a,o,u)),gg(e),f}function gg(e){At.H=hu;var n=bn!==null&&bn.next!==null;if(ms=0,Xn=bn=He=null,su=!1,Pl=0,yo=null,n)throw Error(s(300));e===null||qn||(e=e.dependencies,e!==null&&Kc(e)&&(qn=!0))}function _g(e,n,a,o){He=e;var u=0;do{if(Mo&&(yo=null),Pl=0,Mo=!1,25<=u)throw Error(s(301));if(u+=1,Xn=bn=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=qy,f=n(a,o)}while(Mo);return f}function Fy(){var e=At.H,n=e.useState()[0];return n=typeof n.then=="function"?Il(n):n,e=e.useState()[0],(bn!==null?bn.memoizedState:null)!==e&&(He.flags|=1024),n}function Hd(){var e=ru!==0;return ru=0,e}function Gd(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Vd(e){if(su){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}su=!1}ms=0,Xn=bn=He=null,Mo=!1,Pl=ru=0,yo=null}function Ai(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xn===null?He.memoizedState=Xn=e:Xn=Xn.next=e,Xn}function Vn(){if(bn===null){var e=He.alternate;e=e!==null?e.memoizedState:null}else e=bn.next;var n=Xn===null?He.memoizedState:Xn.next;if(n!==null)Xn=n,bn=e;else{if(e===null)throw He.alternate===null?Error(s(467)):Error(s(310));bn=e,e={memoizedState:bn.memoizedState,baseState:bn.baseState,baseQueue:bn.baseQueue,queue:bn.queue,next:null},Xn===null?He.memoizedState=Xn=e:Xn=Xn.next=e}return Xn}function ou(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Il(e){var n=Pl;return Pl+=1,yo===null&&(yo=[]),e=og(yo,e,n),n=He,(Xn===null?n.memoizedState:Xn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?Jg:$g),e}function lu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Il(e);if(e.$$typeof===tt)return;if(e.$$typeof===X)return li(e)}throw Error(s(438,String(e)))}function kd(e){var n=null,a=He.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=He.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ou(),He.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=Lt;return n.index++,a}function gs(e,n){return typeof n=="function"?n(e):n}function cu(e){var n=Vn();return Wd(n,bn,e)}function Wd(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var T=u.next;u.next=f.next,f.next=T}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var B=T=null,J=null,pt=n,wt=!1;do{var zt=pt.lane&-536870913;if(zt!==pt.lane?(tn&zt)===zt:(ms&zt)===zt){var ut=pt.revertLane;if(ut===0)J!==null&&(J=J.next={lane:0,revertLane:0,gesture:null,action:pt.action,hasEagerState:pt.hasEagerState,eagerState:pt.eagerState,next:null}),zt===zr&&(wt=!0);else if((ms&ut)===ut){pt=pt.next,ut===zr&&(wt=!0);continue}else zt={lane:0,revertLane:pt.revertLane,gesture:null,action:pt.action,hasEagerState:pt.hasEagerState,eagerState:pt.eagerState,next:null},J===null?(B=J=zt,T=f):J=J.next=zt,He.lanes|=ut,js|=ut;zt=pt.action,Vr&&a(f,zt),f=pt.hasEagerState?pt.eagerState:a(f,zt)}else ut={lane:zt,revertLane:pt.revertLane,gesture:pt.gesture,action:pt.action,hasEagerState:pt.hasEagerState,eagerState:pt.eagerState,next:null},J===null?(B=J=ut,T=f):J=J.next=ut,He.lanes|=zt,js|=zt;pt=pt.next}while(pt!==null&&pt!==n);if(J===null?T=f:J.next=B,!ki(f,e.memoizedState)&&(qn=!0,wt&&(a=_o,a!==null)))throw a;e.memoizedState=f,e.baseState=T,e.baseQueue=J,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Xd(e){var n=Vn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var T=u=u.next;do f=e(f,T.action),T=T.next;while(T!==u);ki(f,n.memoizedState)||(qn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function vg(e,n,a){var o=He,u=Vn(),f=Ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var T=!ki((bn||u).memoizedState,a);if(T&&(u.memoizedState=a,qn=!0),u=u.queue,jd(yg.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||T||Xn!==null&&(Xn.memoizedState.tag&1)!==0,So(e?9:8,{destroy:void 0},Mg.bind(null,o,u,a,n),null),e){if(o.flags|=2048,Tn===null)throw Error(s(349));f||(ms&127)!==0||xg(o,n,a)}return a}function xg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=He.updateQueue,n===null?(n=ou(),He.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Mg(e,n,a,o){n.value=a,n.getSnapshot=o,Sg(n)&&bg(e)}function yg(e,n,a){return a(function(){Sg(n)&&bg(e)})}function Sg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ki(e,a)}catch{return!0}}function bg(e){var n=Nr(e,2);n!==null&&zi(n,e,2)}function qd(e){var n=Ai();if(typeof e=="function"){var a=e;if(e=a(),Vr){kt(!0);try{a()}finally{kt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gs,lastRenderedState:e},n}function Eg(e,n,a,o){return e.baseState=a,Wd(e,bn,typeof o=="function"?o:gs)}function Hy(e,n,a,o,u){if(du(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(T){f.listeners.push(T)}};At.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Tg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Tg(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=At.T,T={};T.types=f!==null?f.types:null,At.T=T;try{var B=a(u,o),J=At.S;J!==null&&J(T,B),Ag(e,n,B)}catch(pt){Yd(e,n,pt)}finally{f!==null&&T.types!==null&&(f.types=T.types),At.T=f}}else try{f=a(u,o),Ag(e,n,f)}catch(pt){Yd(e,n,pt)}}function Ag(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Rg(e,n,o)},function(o){return Yd(e,n,o)}):Rg(e,n,a)}function Rg(e,n,a){n.status="fulfilled",n.value=a,wg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Tg(e,a)))}function Yd(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,wg(n),n=n.next;while(n!==o)}e.action=null}function wg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Cg(e,n){return n}function Dg(e,n){if(Ye){var a=Tn.formState;if(a!==null){t:{var o=He;if(Ye){if(wn){e:{for(var u=wn,f=da;u.nodeType!==8;){if(!f){u=null;break e}if(u=pa(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){wn=pa(u.nextSibling),o=u.data==="F!";break t}}Is(o)}o=!1}o&&(n=a[0])}}return a=Ai(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:n},a.queue=o,a=Zg.bind(null,He,o),o.dispatch=a,o=qd(!1),f=$d.bind(null,He,!1,o.queue),o=Ai(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=Hy.bind(null,He,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function Ng(e){var n=Vn();return Lg(n,bn,e)}function Lg(e,n,a){if(n=Wd(e,n,Cg)[0],e=cu(gs)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Il(n)}catch(T){throw T===vo?$c:T}else o=n;n=Vn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(He.flags|=2048,So(9,{destroy:void 0},Gy.bind(null,u,a),null)),[o,f,e]}function Gy(e,n){e.action=n}function Ug(e){var n=Vn(),a=bn;if(a!==null)return Lg(n,a,e);Vn(),n=n.memoizedState,a=Vn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function So(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=He.updateQueue,n===null&&(n=ou(),He.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Og(){return Vn().memoizedState}function uu(e,n,a,o){var u=Ai();He.flags|=e,u.memoizedState=So(1|n,{destroy:void 0},a,o===void 0?null:o)}function fu(e,n,a,o){var u=Vn();o=o===void 0?null:o;var f=u.memoizedState.inst;bn!==null&&o!==null&&Bd(o,bn.memoizedState.deps)?u.memoizedState=So(n,f,a,o):(He.flags|=e,u.memoizedState=So(1|n,f,a,o))}function Pg(e,n){uu(8390656,8,e,n)}function jd(e,n){fu(2048,8,e,n)}function Vy(e){He.flags|=4;var n=He.updateQueue;if(n===null)n=ou(),He.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Ig(e){var n=Vn().memoizedState;return Vy({ref:n,nextImpl:e}),function(){if((un&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function zg(e,n){return fu(4,2,e,n)}function Bg(e,n){return fu(4,4,e,n)}function Fg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Hg(e,n,a){a=a!=null?a.concat([e]):null,fu(4,4,Fg.bind(null,n,e),a)}function Zd(){}function Gg(e,n){var a=Vn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Bd(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Vg(e,n){var a=Vn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Bd(n,o[1]))return o[0];if(o=e(),Vr){kt(!0);try{e()}finally{kt(!1)}}return a.memoizedState=[o,n],o}function Kd(e,n,a){return a===void 0||(ms&1073741824)!==0&&(tn&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=J_(),He.lanes|=e,js|=e,a)}function kg(e,n,a,o){return ki(a,n)?a:Vs.current!==null?(e=Kd(e,a,o),ki(e,n)||(qn=!0),e):(ms&106)===0||(ms&1073741824)!==0&&(tn&261930)===0?(qn=!0,e.memoizedState=a):(e=J_(),He.lanes|=e,js|=e,n)}function Wg(e,n,a,o,u){var f=Ot.p;Ot.p=f!==0&&8>f?f:8;var T=At.T,B={};B.types=T!==null?T.types:null,At.T=B,$d(e,!1,n,a);try{var J=u(),pt=At.S;if(pt!==null&&pt(B,J),J!==null&&typeof J=="object"&&typeof J.then=="function"){var wt=zy(J,o);zl(e,n,wt,ji(e))}else zl(e,n,o,ji(e))}catch(zt){zl(e,n,{then:function(){},status:"rejected",reason:zt},ji())}finally{Ot.p=f,T!==null&&B.types!==null&&(T.types=B.types),At.T=T}}function ky(){}function Qd(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=Xg(e).queue;Wg(e,u,n,se,a===null?ky:function(){return qg(e),a(o)})}function Xg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gs,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gs,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function qg(e){var n=Xg(e);n.next===null&&(n=e.alternate.memoizedState),zl(e,n.next.queue,{},ji())}function Jd(){return li(Go)}function Yg(){return Vn().memoizedState}function jg(){return Vn().memoizedState}function Wy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ji();e=Hs(a);var o=Gs(n,e,a);o!==null&&(zi(o,n,a),Nl(o,n,a)),n={cache:Ad()},e.payload=n;return}n=n.return}}function Xy(e,n,a){var o=ji();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},du(e)?Kg(n,a):(a=_d(e,n,a,o),a!==null&&(zi(a,e,o),Qg(a,n,o)))}function Zg(e,n,a){var o=ji();zl(e,n,a,o)}function zl(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(du(e))Kg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var T=n.lastRenderedState,B=f(T,a);if(u.hasEagerState=!0,u.eagerState=B,ki(B,T))return kc(e,n,u,0),Tn===null&&Vc(),!1}catch{}finally{}if(a=_d(e,n,u,o),a!==null)return zi(a,e,o),Qg(a,n,o),!0}return!1}function $d(e,n,a,o){if(o={lane:2,revertLane:kh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},du(e)){if(n)throw Error(s(479))}else n=_d(e,a,o,2),n!==null&&zi(n,e,2)}function du(e){var n=e.alternate;return e===He||n!==null&&n===He}function Kg(e,n){Mo=su=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Qg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,za(e,a)}}var hu={readContext:li,use:lu,useCallback:Fn,useContext:Fn,useEffect:Fn,useImperativeHandle:Fn,useLayoutEffect:Fn,useInsertionEffect:Fn,useMemo:Fn,useReducer:Fn,useRef:Fn,useState:Fn,useDebugValue:Fn,useDeferredValue:Fn,useTransition:Fn,useSyncExternalStore:Fn,useId:Fn,useHostTransitionStatus:Fn,useFormState:Fn,useActionState:Fn,useOptimistic:Fn,useMemoCache:Fn,useCacheRefresh:Fn,useEffectEvent:Fn},Jg={readContext:li,use:lu,useCallback:function(e,n){return Ai().memoizedState=[e,n===void 0?null:n],e},useContext:li,useEffect:Pg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,uu(4194308,4,Fg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return uu(4194308,4,e,n)},useInsertionEffect:function(e,n){uu(4,2,e,n)},useMemo:function(e,n){var a=Ai();n=n===void 0?null:n;var o=e();if(Vr){kt(!0);try{e()}finally{kt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Ai();if(a!==void 0){var u=a(n);if(Vr){kt(!0);try{a(n)}finally{kt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Xy.bind(null,He,e),[o.memoizedState,e]},useRef:function(e){var n=Ai();return e={current:e},n.memoizedState=e},useState:function(e){e=qd(e);var n=e.queue,a=Zg.bind(null,He,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Zd,useDeferredValue:function(e,n){var a=Ai();return Kd(a,e,n)},useTransition:function(){var e=qd(!1);return e=Wg.bind(null,He,e.queue,!0,!1),Ai().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=He,u=Ai();if(Ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Tn===null)throw Error(s(349));(tn&127)!==0||xg(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Pg(yg.bind(null,o,f,e),[e]),o.flags|=2048,So(9,{destroy:void 0},Mg.bind(null,o,f,a,n),null),a},useId:function(){var e=Ai(),n=Tn.identifierPrefix;if(Ye){var a=ka,o=Va;a=(o&~(1<<32-oe(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ru++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=By++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Jd,useFormState:Dg,useActionState:Dg,useOptimistic:function(e){var n=Ai();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$d.bind(null,He,!0,a),a.dispatch=n,[e,n]},useMemoCache:kd,useCacheRefresh:function(){return Ai().memoizedState=Wy.bind(null,He)},useEffectEvent:function(e){var n=Ai(),a={impl:e};return n.memoizedState=a,function(){if((un&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},$g={readContext:li,use:lu,useCallback:Gg,useContext:li,useEffect:jd,useImperativeHandle:Hg,useInsertionEffect:zg,useLayoutEffect:Bg,useMemo:Vg,useReducer:cu,useRef:Og,useState:function(){return cu(gs)},useDebugValue:Zd,useDeferredValue:function(e,n){var a=Vn();return kg(a,bn.memoizedState,e,n)},useTransition:function(){var e=cu(gs)[0],n=Vn().memoizedState;return[typeof e=="boolean"?e:Il(e),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jd,useFormState:Ng,useActionState:Ng,useOptimistic:function(e,n){var a=Vn();return Eg(a,bn,e,n)},useMemoCache:kd,useCacheRefresh:jg,useEffectEvent:Ig},qy={readContext:li,use:lu,useCallback:Gg,useContext:li,useEffect:jd,useImperativeHandle:Hg,useInsertionEffect:zg,useLayoutEffect:Bg,useMemo:Vg,useReducer:Xd,useRef:Og,useState:function(){return Xd(gs)},useDebugValue:Zd,useDeferredValue:function(e,n){var a=Vn();return bn===null?Kd(a,e,n):kg(a,bn.memoizedState,e,n)},useTransition:function(){var e=Xd(gs)[0],n=Vn().memoizedState;return[typeof e=="boolean"?e:Il(e),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jd,useFormState:Ug,useActionState:Ug,useOptimistic:function(e,n){var a=Vn();return bn!==null?Eg(a,bn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:kd,useCacheRefresh:jg,useEffectEvent:Ig};function th(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var eh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=ji(),u=Hs(o);u.payload=n,a!=null&&(u.callback=a),n=Gs(e,u,o),n!==null&&(zi(n,e,o),Nl(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=ji(),u=Hs(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Gs(e,u,o),n!==null&&(zi(n,e,o),Nl(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ji(),o=Hs(a);o.tag=2,n!=null&&(o.callback=n),n=Gs(e,o,a),n!==null&&(zi(n,e,a),Nl(n,e,a))}};function t_(e,n,a,o,u,f,T){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,T):n.prototype&&n.prototype.isPureReactComponent?!bl(a,o)||!bl(u,f):!0}function e_(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&eh.enqueueReplaceState(n,n.state,null)}function kr(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function n_(e){Gc(e)}function i_(e){console.error(e)}function a_(e){Gc(e)}function pu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function s_(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function nh(e,n,a){return a=Hs(a),a.tag=3,a.payload={element:null},a.callback=function(){pu(e,n)},a}function r_(e){return e=Hs(e),e.tag=3,e}function o_(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){s_(n,a,o)}}var T=a.stateNode;T!==null&&typeof T.componentDidCatch=="function"&&(e.callback=function(){s_(n,a,o),typeof u!="function"&&(Zs===null?Zs=new Set([this]):Zs.add(this));var B=o.stack;this.componentDidCatch(o.value,{componentStack:B!==null?B:""})})}function Yy(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Pr(n,a,u,!0),a=ci.current,a!==null){switch(a.tag){case 31:case 13:case 19:return _i===null?Pu():a.alternate===null&&Hn===0&&(Hn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===tu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Hh(e,o,u)),!1;case 22:return a.flags|=65536,o===tu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Hh(e,o,u)),!1}throw Error(s(435,a.tag))}return Hh(e,o,u),Pu(),!1}if(Ye)return n=ci.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Sd&&(e=Error(s(422),{cause:o}),Al(ca(e,a)))):(o!==Sd&&(n=Error(s(423),{cause:o}),Al(ca(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=ca(o,a),u=nh(e.stateNode,o,u),Ld(e,u),Hn!==4&&(Hn=2)),!1;var f=Error(s(520),{cause:o});if(f=ca(f,a),Xl===null?Xl=[f]:Xl.push(f),Hn!==4&&(Hn=2),n===null)return!0;o=ca(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=nh(a.stateNode,o,e),Ld(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Zs===null||!Zs.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=r_(u),o_(u,e,a,o),Ld(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ih=Error(s(461)),qn=!1;function Qn(e,n,a,o){n.child=e===null?fg(n,null,a,o):Gr(n,e.child,a,o)}function l_(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var T={};for(var B in o)B!=="ref"&&(T[B]=o[B])}else T=o;return Ir(n),o=Fd(e,n,a,T,f,u),B=Hd(),e!==null&&!qn?(Gd(e,n,u),_s(e,n,u)):(Ye&&B&&Yc(n),n.flags|=1,Qn(e,n,o,u),n.child)}function c_(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!vd(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,u_(e,n,f,o,u)):(e=Xc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!fh(e,u)){var T=f.memoizedProps;if(a=a.compare,a=a!==null?a:bl,a(T,o)&&e.ref===n.ref)return _s(e,n,u)}return n.flags|=1,e=fs(f,o),e.ref=n.ref,e.return=n,n.child=e}function u_(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(bl(f,o)&&e.ref===n.ref)if(qn=!1,n.pendingProps=o=f,fh(e,u))(e.flags&131072)!==0&&(qn=!0);else return n.lanes=e.lanes,_s(e,n,u)}return ah(e,n,a,o,u)}function f_(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return d_(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Jc(n,f!==null?f.cachePool:null),f!==null?pg(n,f):Od(),mg(n);else return o=n.lanes=536870912,d_(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Jc(n,f.cachePool),pg(n,f),Ws(),n.memoizedState=null):(e!==null&&Jc(n,null),Od(),Ws());return Qn(e,n,u,a),n.child}function Bl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function d_(e,n,a,o,u){var f=wd();return f=f===null?null:{parent:Wn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Jc(n,null),Od(),mg(n),e!==null&&Pr(e,n,o,!0),n.childLanes=u,null}function mu(e,n){return n=gu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function h_(e,n,a){return Gr(n,e.child,null,a),e=mu(n,n.pendingProps),e.flags|=2,Wi(n),n.memoizedState=null,e}function jy(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ye){if(o.mode==="hidden")return e=mu(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Bl(null,e);if(Id(n),(e=wn)?(e=Fv(e,da),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Os!==null?{id:Va,overflow:ka}:null,retryLane:536870912,hydrationErrors:null},a=K0(e),a.return=n,n.child=a,ei=n,wn=null)):e=null,e===null)throw Is(n);return n.lanes=536870912,null}return mu(n,o)}var f=e.memoizedState;if(f!==null){var T=f.dehydrated;if(Id(n),u)if(n.flags&256)n.flags&=-257,n=h_(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(qn||Pr(e,n,a,!1),u=(a&e.childLanes)!==0,qn||u){if(Vs.current===null){if(o=Tn,o!==null&&(T=ra(o,a),T!==0&&T!==f.retryLane))throw f.retryLane=T,Nr(e,T),zi(o,e,T),ih;Pu()}n=h_(e,n,a)}else e=f.treeContext,wn=pa(T.nextSibling),ei=n,Ye=!0,Ps=null,da=!1,e!==null&&$0(n,e),n=mu(n,o),n.flags|=134221824;return n}return e=fs(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function bo(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ah(e,n,a,o,u){return Ir(n),a=Fd(e,n,a,o,void 0,u),o=Hd(),e!==null&&!qn?(Gd(e,n,u),_s(e,n,u)):(Ye&&o&&Yc(n),n.flags|=1,Qn(e,n,a,u),n.child)}function p_(e,n,a,o,u,f){return Ir(n),n.updateQueue=null,a=_g(n,o,a,u),gg(e),o=Hd(),e!==null&&!qn?(Gd(e,n,f),_s(e,n,f)):(Ye&&o&&Yc(n),n.flags|=1,Qn(e,n,a,f),n.child)}function m_(e,n,a,o,u){if(Ir(n),n.stateNode===null){var f=ho,T=a.contextType;typeof T=="object"&&T!==null&&(f=li(T)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=eh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Dd(n),T=a.contextType,f.context=typeof T=="object"&&T!==null?li(T):ho,f.state=n.memoizedState,T=a.getDerivedStateFromProps,typeof T=="function"&&(th(n,a,T,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(T=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),T!==f.state&&eh.enqueueReplaceState(f,f.state,null),Ul(n,o,f,u),Ll(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var B=n.memoizedProps,J=kr(a,B);f.props=J;var pt=f.context,wt=a.contextType;T=ho,typeof wt=="object"&&wt!==null&&(T=li(wt));var zt=a.getDerivedStateFromProps;wt=typeof zt=="function"||typeof f.getSnapshotBeforeUpdate=="function",B=n.pendingProps!==B,wt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(B||pt!==T)&&e_(n,f,o,T),Fs=!1;var ut=n.memoizedState;f.state=ut,Ul(n,o,f,u),Ll(),pt=n.memoizedState,B||ut!==pt||Fs?(typeof zt=="function"&&(th(n,a,zt,o),pt=n.memoizedState),(J=Fs||t_(n,a,J,o,ut,pt,T))?(wt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=pt),f.props=o,f.state=pt,f.context=T,o=J):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Nd(e,n),T=n.memoizedProps,wt=kr(a,T),f.props=wt,zt=n.pendingProps,ut=f.context,pt=a.contextType,J=ho,typeof pt=="object"&&pt!==null&&(J=li(pt)),B=a.getDerivedStateFromProps,(pt=typeof B=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T!==zt||ut!==J)&&e_(n,f,o,J),Fs=!1,ut=n.memoizedState,f.state=ut,Ul(n,o,f,u),Ll();var Et=n.memoizedState;T!==zt||ut!==Et||Fs||e!==null&&e.dependencies!==null&&Kc(e.dependencies)?(typeof B=="function"&&(th(n,a,B,o),Et=n.memoizedState),(wt=Fs||t_(n,a,wt,o,ut,Et,J)||e!==null&&e.dependencies!==null&&Kc(e.dependencies))?(pt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,Et,J),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,Et,J)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||T===e.memoizedProps&&ut===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||T===e.memoizedProps&&ut===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=Et),f.props=o,f.state=Et,f.context=J,o=wt):(typeof f.componentDidUpdate!="function"||T===e.memoizedProps&&ut===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||T===e.memoizedProps&&ut===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,bo(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=Gr(n,e.child,null,u),n.child=Gr(n,null,a,u)):Qn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=_s(e,n,u),e}function g_(e,n,a,o){return Ur(),n.flags|=256,Qn(e,n,a,o),n.child}var sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rh(e){return{baseLanes:e,cachePool:sg()}}function oh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yi),e}function __(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,T;if((T=f)||(T=e!==null&&e.memoizedState===null?!1:(ui.current&2)!==0),T&&(u=!0,n.flags&=-129),T=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ye){if(u?ks(n):Ws(),(e=wn)?(e=Fv(e,da),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Os!==null?{id:Va,overflow:ka}:null,retryLane:536870912,hydrationErrors:null},a=K0(e),a.return=n,n.child=a,ei=n,wn=null)):e=null,e===null)throw Is(n);return rp(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(Ws(),u=n.mode,f=gu({mode:"hidden",children:f},u),o=Lr(o,u,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=rh(a),o.childLanes=oh(e,T,a),n.memoizedState=sh,Bl(null,o)):(ks(n),lh(n,f))}var B=e.memoizedState;if(B!==null){var J=B.dehydrated;if(J!==null)return Zy(e,n,f,T,o,J,B,a)}return u?(Ws(),u=o.fallback,f=n.mode,B=e.child,J=B.sibling,o=fs(B,{mode:"hidden",children:o.children}),o.subtreeFlags=B.subtreeFlags&1206910976,J!==null?u=fs(J,u):(u=Lr(u,f,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Bl(null,o),o=n.child,u=e.child.memoizedState,u===null?u=rh(a):(f=u.cachePool,f!==null?(B=Wn._currentValue,f=f.parent!==B?{parent:B,pool:B}:f):f=sg(),u={baseLanes:u.baseLanes|a,cachePool:f}),o.memoizedState=u,o.childLanes=oh(e,T,a),n.memoizedState=sh,Bl(e.child,o)):(ks(n),a=e.child,e=a.sibling,a=fs(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(T=n.deletions,T===null?(n.deletions=[e],n.flags|=16):T.push(e)),n.child=a,n.memoizedState=null,a)}function lh(e,n){return n=gu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function gu(e,n){return e=Ui(22,e,null,n),e.lanes=0,e}function _u(e,n,a){return Gr(n,e.child,null,a),e=lh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Zy(e,n,a,o,u,f,T,B){if(a)return n.flags&256?(ks(n),n.flags&=-257,_u(e,n,B)):n.memoizedState!==null?(Ws(),n.child=e.child,n.flags|=128,null):(Ws(),f=u.fallback,T=n.mode,u=gu({mode:"visible",children:u.children},T),f=Lr(f,T,B,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Gr(n,e.child,null,B),u=n.child,u.memoizedState=rh(B),u.childLanes=oh(e,o,B),n.memoizedState=sh,Bl(null,u));if(ks(n),rp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var J=o.dgst;return o=J,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,Al({value:u,source:null,stack:null})),_u(e,n,B)}if(qn||Pr(e,n,B,!1),o=(B&e.childLanes)!==0,qn||o){if(Vs.current!==null)return _u(e,n,B);if(o=Tn,o!==null&&(u=ra(o,B),u!==0&&u!==T.retryLane))throw T.retryLane=u,Nr(e,u),zi(o,e,u),ih;return sp(f)||Pu(),_u(e,n,B)}return sp(f)?(n.flags|=192,n.child=e.child,null):(e=T.treeContext,wn=pa(f.nextSibling),ei=n,Ye=!0,Ps=null,da=!1,e!==null&&$0(n,e),n=lh(n,u.children),n.flags|=134221824,n)}function v_(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Zc(e.return,n,a)}function x_(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&au(a)===null&&(n=e),e=e.sibling}return n}function vu(e,n,a,o,u,f){var T=e.memoizedState;T===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(T.isBackwards=n,T.rendering=null,T.renderingStartTime=0,T.last=o,T.tail=a,T.tailMode=u,T.treeForkCount=f)}function ch(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function uh(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var T=ui.current;if(n.flags&128)return Ol(n,T),null;var B=(T&2)!==0;if(B?(T=T&1|2,n.flags|=128):T&=1,Ol(n,T),u==="backwards"&&e!==null?(ch(e),Qn(e,n,o,a),ch(e)):Qn(e,n,o,a),o=Ye?Tl:0,!B&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&v_(e,a,n);else if(e.tag===19)v_(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=x_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ch(n)),vu(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&au(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}vu(n,!0,a,null,f,o);break;case"together":vu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=x_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),vu(n,!1,u,a,f,o)}return n.child}function M_(e,n,a){var o=n.pendingProps;return zs(n,n.type,o.value),Qn(e,n,o.children,a),n.child}function _s(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),js|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Pr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=fs(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=fs(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function fh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Kc(e)))}function Ky(e,n,a){switch(n.tag){case 3:Ft(n,n.stateNode.containerInfo),zs(n,Wn,e.memoizedState.cache),Ur();break;case 27:case 5:Yt(n);break;case 4:Ft(n,n.stateNode.containerInfo);break;case 10:zs(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Id(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ks(n),n.flags|=128,null;o=Pr(e,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?__(e,n,a):(ks(n),e=_s(e,n,a),e!==null?e.sibling:null)}ks(n);break;case 19:if(n.flags&128)return uh(e,n,a);if(u=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Pr(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return uh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ol(n,ui.current),o)break;return null;case 22:return n.lanes=0,f_(e,n,a,n.pendingProps);case 24:zs(n,Wn,e.memoizedState.cache)}return _s(e,n,a)}function y_(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)qn=!0;else{if(!fh(e,a)&&(n.flags&128)===0)return qn=!1,Ky(e,n,a);qn=(e.flags&131072)!==0}else qn=!1,Ye&&(n.flags&1048576)!==0&&J0(n,Tl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Fr(n.elementType),n.type=e,typeof e=="function")vd(e)?(o=kr(e,o),n.tag=1,n=m_(null,n,e,o,a)):(n.tag=0,n=ah(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===k){n.tag=11,n=l_(null,n,e,o,a);break t}else if(u===V){n.tag=14,n=c_(null,n,e,o,a);break t}else if(u===X){n.tag=10,n.type=e,n=M_(null,n,a);break t}}throw n=Bt(e)||e,Error(s(306,n,""))}}return n;case 0:return ah(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=kr(o,n.pendingProps),m_(e,n,o,u,a);case 3:t:{if(Ft(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Nd(e,n),Ul(n,o,null,a);var T=n.memoizedState;if(o=T.cache,zs(n,Wn,o),o!==f.cache&&Td(n,[Wn],a,!0),Ll(),o=T.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:T.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=g_(e,n,o,a);break t}else if(o!==u){u=ca(Error(s(424)),n),Al(u),n=g_(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(wn=pa(e.firstChild),ei=n,Ye=!0,Ps=null,da=!0,a=fg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ur(),o===u){n=_s(e,n,a);break t}Qn(e,n,o,a)}n=n.child}return n;case 26:return bo(e,n),e===null?(a=qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ye||(n.stateNode=Tv(n.type,n.pendingProps,Vt.current,n)):n.memoizedState=qv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Yt(n),e===null&&Ye&&(o=n.stateNode=Vv(n.type,n.pendingProps,Vt.current),ei=n,da=!0,u=wn,Js(n.type)?(op=u,wn=pa(o.firstChild)):wn=u),Qn(e,n,n.pendingProps.children,a),bo(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ye&&((u=o=wn)&&(o=WS(o,n.type,n.pendingProps,da),o!==null?(n.stateNode=o,ei=n,wn=pa(o.firstChild),da=!1,u=!0):u=!1),u||Is(n)),Yt(n),u=n.type,f=n.pendingProps,T=e!==null?e.memoizedProps:null,o=f.children,Jh(u,f)?o=null:T!==null&&Jh(u,T)&&(n.flags|=32),n.memoizedState!==null&&(u=Fd(e,n,Fy,null,null,a),Go._currentValue=u),bo(e,n),Qn(e,n,o,a),n.child;case 6:return e===null&&Ye&&((e=a=wn)&&(a=XS(a,n.pendingProps,da),a!==null?(n.stateNode=a,ei=n,wn=null,e=!0):e=!1),e||Is(n)),null;case 13:return __(e,n,a);case 4:return Ft(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Gr(n,null,o,a):Qn(e,n,o,a),n.child;case 11:return l_(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,bo(e,n),Qn(e,n,o,a),n.child;case 8:return Qn(e,n,n.pendingProps.children,a),n.child;case 12:return Qn(e,n,n.pendingProps.children,a),n.child;case 10:return M_(e,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Ir(n),u=li(u),o=o(u),n.flags|=1,Qn(e,n,o,a),n.child;case 14:return c_(e,n,n.type,n.pendingProps,a);case 15:return u_(e,n,n.type,n.pendingProps,a);case 19:return uh(e,n,a);case 31:return jy(e,n,a);case 22:return f_(e,n,a,n.pendingProps);case 24:return Ir(n),o=li(Wn),e===null?(u=wd(),u===null&&(u=Tn,f=Ad(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Dd(n),zs(n,Wn,u)):((e.lanes&a)!==0&&(Nd(e,n),Ul(n,null,null,a),Ll()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),zs(n,Wn,o)):(o=f.cache,zs(n,Wn,o),o!==u.cache&&Td(n,[Wn],a,!0))),Qn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Ye&&Yc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:bo(e,n),Qn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function vs(e){e.flags|=4}function dh(e,n,a,o,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?Kv(n,o):Kv(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(nv())e.flags|=8192;else throw Hr=tu,Cd}else e.flags&=-16777217}function S_(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Qv(n))if(nv())e.flags|=8192;else throw Hr=tu,Cd}function xu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Ls():536870912,e.lanes|=n,wo|=n)}function Fl(e,n){if(!Ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Cn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Qy(e,n,a){var o=n.pendingProps;switch(yd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(n),null;case 1:return Cn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ps(Wn),Q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(go(n)?vs(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bd())),Cn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(vs(n),f!==null?(Cn(n),S_(n,f)):(Cn(n),dh(n,u,null,o,a))):f?f!==e.memoizedState?(vs(n),Cn(n),S_(n,f)):(Cn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&vs(n),Cn(n),dh(n,u,e,o,a)),null;case 27:if(Wt(n),a=Vt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&vs(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Cn(n),n.subtreeFlags&=-33554433,null}e=Ze.current,go(n)?tg(n):(e=Vv(u,o,a),n.stateNode=e,vs(n))}return Cn(n),n.subtreeFlags&=-33554433,null;case 5:if(Wt(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&vs(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Cn(n),n.subtreeFlags&=-33554433,null}if(f=Ze.current,go(n))tg(n);else{var T=Kl(Vt.current);switch(f){case 1:f=T.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=T.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=T.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=T.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=T.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?T.createElement("select",{is:o.is}):T.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?T.createElement(u,{is:o.is}):T.createElement(u)}}f[zn]=n,f[Zn]=o;t:for(T=n.child;T!==null;){if(T.tag===5||T.tag===6)f.appendChild(T.stateNode);else if(T.tag!==4&&T.tag!==27&&T.child!==null){T.child.return=T,T=T.child;continue}if(T===n)break t;for(;T.sibling===null;){if(T.return===null||T.return===n)break t;T=T.return}T.sibling.return=T.return,T=T.sibling}n.stateNode=f;t:switch(di(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&vs(n)}}return Cn(n),n.subtreeFlags&=-33554433,dh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&vs(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Vt.current,go(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=ei,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[zn]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||yv(e.nodeValue,a)),e||Is(n,!0)}else e=Kl(e).createTextNode(o),e[zn]=n,n.stateNode=e}return Cn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=go(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[zn]=n}else Ur(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Cn(n),e=!1}else a=bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wi(n),n):(Wi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Cn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=go(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[zn]=n}else Ur(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Cn(n),u=!1}else u=bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Wi(n),n):(Wi(n),null)}return Wi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),xu(n,n.updateQueue),Cn(n),null);case 4:return Q(),e===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,Cn(n),null;case 10:return ps(n.type),Cn(n),null;case 19:if(zd(n),o=n.memoizedState,o===null)return Cn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)Fl(o,!1);else{if(Hn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=au(e),f!==null){for(n.flags|=128,Fl(o,!1),e=f.updateQueue,n.updateQueue=e,xu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Z0(a,e),a=a.sibling;return Ol(n,ui.current&1|2),Ye&&ds(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&mt()>Nu&&(n.flags|=128,u=!0,Fl(o,!1),n.lanes=4194304)}else{if(!u)if(e=au(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,xu(n,e),Fl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Ye)return Cn(n),null}else 2*mt()-o.renderingStartTime>Nu&&a!==536870912&&(n.flags|=128,u=!0,Fl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=mt(),e.sibling=null,f=ui.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Ye?Ol(n,f):(a=f,ve(ci,n),ve(ui,a),_i===null&&(_i=n)),Ye&&ds(n,o.treeForkCount),e}return Cn(n),null;case 22:case 23:return Wi(n),Pd(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Cn(n),n.subtreeFlags&6&&(n.flags|=8192)):Cn(n),a=n.updateQueue,a!==null&&xu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Ae(Br),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ps(Wn),Cn(n),null;case 25:return null;case 30:return n.flags|=33554432,Cn(n),null}throw Error(s(156,n.tag))}function Jy(e,n){switch(yd(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ps(Wn),Q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Wt(n),null;case 31:if(n.memoizedState!==null){if(Wi(n),n.alternate===null)throw Error(s(340));Ur()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ur()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return zd(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Q(),null;case 10:return ps(n.type),null;case 22:case 23:return Wi(n),Pd(),e!==null&&Ae(Br),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ps(Wn),null;case 25:return null;default:return null}}function b_(e,n){switch(yd(n),n.tag){case 3:ps(Wn),Q();break;case 26:case 27:case 5:Wt(n);break;case 4:Q();break;case 31:n.memoizedState!==null&&Wi(n);break;case 13:Wi(n);break;case 19:zd(n);break;case 10:ps(n.type);break;case 22:case 23:Wi(n),Pd(),e!==null&&Ae(Br);break;case 24:ps(Wn)}}function Hl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,T=a.inst;o=f(),T.destroy=o}a=a.next}while(a!==u)}}catch(B){gn(n,n.return,B)}}function Xs(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var T=o.inst,B=T.destroy;if(B!==void 0){T.destroy=void 0,u=n;var J=a,pt=B;try{pt()}catch(wt){gn(u,J,wt)}}}o=o.next}while(o!==f)}}catch(wt){gn(n,n.return,wt)}}function E_(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{hg(n,a)}catch(o){gn(e,e.return,o)}}}function T_(e,n,a){a.props=kr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){gn(e,n,o)}}function Wa(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,f=cs(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Lv(f)),o=u.ref;break;case 7:if(e.stateNode===null){var T=new Zi(e);g(e.child,!1,VS,T,void 0,void 0),e.stateNode=T}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(B){gn(e,n,B)}}function fi(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){gn(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){gn(e,n,u)}else a.current=null}function Mu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Bv(e.stateNode,n[a])}function A_(e){for(var n=e.return;n!==null&&(ph(n)&&Bv(e.stateNode,n.stateNode),!hh(n));)n=n.return}function Gl(e){for(var n=e.return;n!==null&&(ph(n)&&kS(e.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(e){return e.tag===5||e.tag===3||e.tag===27}function ph(e){return e&&e.tag===7&&e.stateNode!==null}function mh(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){gn(e,e.return,u)}}function gh(e,n,a){try{var o=e.stateNode;ES(o,e.type,a,n),o[Zn]=n}catch(u){gn(e,e.return,u)}}function R_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Js(e.type)||e.tag===4}function _h(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||R_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Js(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vh(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Li)),Mu(e,o),Te=!0;else if(u!==4&&(u===27&&(Mu(e,o),o=null,Js(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(vh(e,n,a,o),e=e.sibling;e!==null;)vh(e,n,a,o),e=e.sibling}function yu(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Mu(e,o),Te=!0;else if(u!==4&&(u===27&&(Mu(e,o),o=null,Js(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(yu(e,n,a,o),e=e.sibling;e!==null;)yu(e,n,a,o),e=e.sibling}function w_(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);di(n,o,a),n[zn]=e,n[Zn]=a}catch(f){gn(e,e.return,f)}}var Su=!1,Xi=null;function C_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Su=!0)}var Xa=null;function D_(){var e=Xa;return Xa=null,e}var Oi=0;function Eo(e,n,a,o,u){return Oi=0,N_(e.child,n,a,o,u)}function N_(e,n,a,o,u){for(var f=!1;e!==null;){if(e.tag===5){var T=e.stateNode;if(o!==null){var B=ep(T);o.push(B),B.view&&(f=!0)}else f||ep(T).view&&(f=!0);Su=!0,Dv(T,Oi===0?n:n+"_"+Oi,a),Oi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||N_(e.child,n,a,o,u)&&(f=!0));e=e.sibling}return f}function qa(e,n){for(;e!==null;)e.tag===5?Nv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||qa(e.child,n)),e=e.sibling}function bu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(bu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=us(n.default,n.share),n!=="none"&&(Eo(e,a,n,null,!1)||qa(e.child,!1))}e=e.sibling}}function xh(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,u=cs(o,a),f=us(o.default,a.paired?o.share:o.enter);f!=="none"?Eo(e,u,f,null,!1)?(bu(e),a.paired||n||Lo(e,o.onEnter)):qa(e.child,!1):bu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xh(e,n),e=e.sibling;else bu(e)}function Mh(e){if(Xi!==null&&Xi.size!==0){var n=Xi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=us(a.default,a.share);if(f!=="none"&&(Eo(e,o,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Lo(e,a.onShare)):qa(e.child,!1)),n.delete(o),n.size===0)break}}}Mh(e)}e=e.sibling}}}function yh(e){if(e.tag===30){var n=e.memoizedProps,a=cs(n,e.stateNode),o=Xi!==null?Xi.get(a):void 0,u=us(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(Eo(e,a,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,Xi.delete(a),Lo(e,n.onShare)):Lo(e,n.onExit):qa(e.child,!1)),Xi!==null&&Mh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yh(e),e=e.sibling;else Xi!==null&&Mh(e)}function L_(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=cs(n,e.stateNode);n=us(n.default,n.update),e.flags&=-5,n!=="none"&&Eo(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&L_(e);e=e.sibling}}function Sh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,qa(e.child,!1))}Sh(e)}e=e.sibling}}function Eu(e){if(e.tag===30)e.stateNode.paired=null,qa(e.child,!1),Sh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Eu(e),e=e.sibling;else Sh(e)}function U_(e){for(e=e.child;e!==null;)e.tag===30?qa(e.child,!1):(e.subtreeFlags&33554432)!==0&&U_(e),e=e.sibling}function bh(e,n,a,o,u,f,T){for(var B=!1;n!==null;){if(n.tag===5){var J=n.stateNode;if(f!==null&&Oi<f.length){var pt=f[Oi],wt=ep(J);(pt.view||wt.view)&&(B=!0);var zt;if(zt=(e.flags&4)===0)if(wt.clip)zt=!0;else{zt=pt.rect;var ut=wt.rect;zt=zt.y!==ut.y||zt.x!==ut.x||zt.height!==ut.height||zt.width!==ut.width}zt&&(e.flags|=4),wt.abs?wt=!pt.abs:(pt=pt.rect,wt=wt.rect,wt=pt.height!==wt.height||pt.width!==wt.width),wt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Dv(J,Oi===0?a:a+"_"+Oi,u),B&&(e.flags&4)!==0||(Xa===null&&(Xa=[]),Xa.push(J,Oi===0?o:o+"_"+Oi,n.memoizedProps)),Oi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&T?e.flags|=n.flags&32:bh(e,n.child,a,o,u,f,T)&&(B=!0));n=n.sibling}return B}function O_(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,u=cs(a,o),f=us(a.default,a.update),T;T=e.memoizedState,e.memoizedState=null,o=e;var B=e.child;Oi=0,u=bh(o,B,u,u,f,T,!1),(e.flags&4)!==0&&u&&Lo(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&O_(e);e=e.sibling}}var ni=!1,dn=!1,Ya=!1,Eh=!1,P_=typeof WeakSet=="function"?WeakSet:Set,ii=null,ja=!1,Vl=!1,Tu=!1,Th=!1;function $y(e,n,a){if(e=e.containerInfo,Kh=Vo,e=F0(e),fd(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,T=u.focusNode;u=u.focusOffset;try{o.nodeType,T.nodeType}catch{o=null;break t}var B=0,J=-1,pt=-1,wt=0,zt=0,ut=e,Et=null;e:for(;;){for(var ie;ut!==o||f!==0&&ut.nodeType!==3||(J=B+f),ut!==T||u!==0&&ut.nodeType!==3||(pt=B+u),ut.nodeType===3&&(B+=ut.nodeValue.length),(ie=ut.firstChild)!==null;)Et=ut,ut=ie;for(;;){if(ut===e)break e;if(Et===o&&++wt===f&&(J=B),Et===T&&++zt===u&&(pt=B),(ie=ut.nextSibling)!==null)break;ut=Et,Et=ut.parentNode}ut=ie}o=J===-1||pt===-1?null:{start:J,end:pt}}else o=null}o=o||{start:0,end:0}}else o=null;for(Qh={focusedElem:e,selectionRange:o},Vo=!1,a=(a&335544064)===a,ii=n,n=a?9270:1024;ii!==null;){if(e=ii,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&yh(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&C_(e),Au(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&yh(o),Au(a);continue}else if(o!==null&&o.memoizedState!==null){a&&C_(e),Au(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,ii=o):(a&&L_(e),Au(a))}}Xi=null}function Au(e){for(;ii!==null;){var n=ii,a=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var T=kr(n.type,u);a=f.getSnapshotBeforeUpdate(T,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(B){gn(n,n.return,B)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)ap(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":ap(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=cs(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=us(u.default,u.update),u!=="none"&&Eo(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,ii=o;break}ii=n.return}}function I_(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Za(e,a),o&4&&Hl(5,a);break;case 1:if(Za(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(T){gn(a,a.return,T)}else{var u=kr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(T){gn(a,a.return,T)}}o&64&&E_(a),o&512&&Wa(a,a.return);break;case 3:if(Za(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(e,n)}catch(T){gn(a,a.return,T)}}break;case 27:n===null&&o&4&&w_(a);case 26:case 5:Za(e,a),n===null&&o&4&&mh(a),o&512&&Wa(a,a.return);break;case 12:Za(e,a);break;case 31:Za(e,a),o&4&&H_(e,a);break;case 13:Za(e,a),o&4&&G_(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=fS.bind(null,a),qS(e,a))));break;case 22:if(o=a.memoizedState!==null||ni,!o){var f=n!==null&&n.memoizedState!==null||dn;n=ni,u=dn,ni=o,(dn=f)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Ta(e,a,o)):Za(e,a),ni=n,dn=u}break;case 30:Za(e,a),o&512&&Wa(a,a.return);break;case 7:o&512&&Wa(a,a.return);default:Za(e,a)}}function Ah(e,n){for(e=e.child;e!==null;)z_(e,n),e=e.sibling}function z_(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,T=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(J){gn(e,e.return,J)}Rh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Te=!0}catch(J){gn(e,e.return,J)}break;case 18:try{var B=e.stateNode;n?Cv(B,!0):Cv(e.stateNode,!1)}catch(J){gn(e,e.return,J)}break;case 22:case 23:e.memoizedState===null&&Ah(e,n);break;default:Ah(e,n)}}function Rh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:z_(a,o);break t;case 22:a.memoizedState===null&&Rh(a,o);break t;default:Rh(a,o)}}e=e.sibling}}function B_(e){var n=e.alternate;n!==null&&(e.alternate=null,B_(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Qt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Un=null,Pi=!1;function ba(e,n,a){for(a=a.child;a!==null;)F_(e,n,a),a=a.sibling}function F_(e,n,a){if(pe&&typeof pe.onCommitFiberUnmount=="function")try{pe.onCommitFiberUnmount(ne,a)}catch{}switch(a.tag){case 26:dn||fi(a,n),ba(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!dn&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:dn||fi(a,n),Gl(a);var o=Un,u=Pi;Js(a.type)&&(Un=a.stateNode,Pi=!1),ba(e,n,a),kv(a.stateNode,a.type,a.memoizedProps),Un=o,Pi=u;break;case 5:dn||fi(a,n),Gl(a);case 6:if(a.tag===6&&Gl(a),o=Un,u=Pi,Un=null,ba(e,n,a),Un=o,Pi=u,Un!==null)if(Pi)try{(Un.nodeType===9?Un.body:Un.nodeName==="HTML"?Un.ownerDocument.body:Un).removeChild(a.stateNode),Te=!0}catch(f){gn(a,n,f)}else try{Un.removeChild(a.stateNode),Te=!0}catch(f){gn(a,n,f)}break;case 18:Un!==null&&(Pi?(e=Un,wv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ko(e)):wv(Un,a.stateNode));break;case 4:o=Un,u=Pi,Un=a.stateNode.containerInfo,Pi=!0,ba(e,n,a),Un=o,Pi=u;break;case 0:case 11:case 14:case 15:Xs(2,a,n),dn||Xs(4,a,n),ba(e,n,a);break;case 1:dn||(fi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&T_(a,n,o)),ba(e,n,a);break;case 21:ba(e,n,a);break;case 22:dn=(o=dn)||a.memoizedState!==null,ba(e,n,a),dn=o;break;case 30:fi(a,n),ba(e,n,a);break;case 7:dn||fi(a,n),ba(e,n,a);break;default:ba(e,n,a)}}function H_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ko(e)}catch(a){gn(n,n.return,a)}}}function G_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ko(e)}catch(a){gn(n,n.return,a)}}function tS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new P_),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new P_),n;default:throw Error(s(435,e.tag))}}function Ru(e,n){var a=tS(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=dS.bind(null,e,o);o.then(u,u)}})}function Ri(e,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],T=e,B=n,J=B;t:for(;J!==null;){switch(J.tag){case 27:if(Js(J.type)){Un=J.stateNode,Pi=!1;break t}break;case 5:Un=J.stateNode,Pi=!1;break t;case 3:case 4:Un=J.stateNode.containerInfo,Pi=!0;break t}J=J.return}if(Un===null)throw Error(s(160));F_(T,B,f),Un=null,Pi=!1,T=f.alternate,T!==null&&(T.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)V_(n,e,a),n=n.sibling}var Ea=null;function V_(e,n,a){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var T=o[f];T.ref.impl=T.nextImpl}Ri(n,e,a),wi(e),u&4&&(Xs(3,e,e.return),Hl(3,e),Xs(5,e,e.return));break;case 1:Ri(n,e,a),wi(e),u&512&&(dn||o===null||fi(o,o.return)),u&64&&ni&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ea,Ri(n,e,a),wi(e),u&512&&(dn||o===null||fi(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(ni)e.stateNode=Tv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Kt]||o[zn]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),di(o,n,a),o[zn]=e,Jt(o),n=o;break t;case"link":if(f=Zv("link","href",u).get(n+(a.href||""))){for(T=0;T<f.length;T++)if(o=f[T],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(T,1);break e}}o=u.createElement(n),di(o,n,a),u.head.appendChild(o);break;case"meta":if(f=Zv("meta","content",u).get(n+(a.content||""))){for(T=0;T<f.length;T++)if(o=f[T],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(T,1);break e}}o=u.createElement(n),di(o,n,a),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[zn]=e,Jt(o),n=o}e.stateNode=n}else ni||fp(f,e.type,e.stateNode);else e.stateNode=jv(f,a,e.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||dn||n.parentNode.removeChild(n)):u.count--,a===null?ni||fp(f,e.type,e.stateNode):jv(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&gh(e,e.memoizedProps,o.memoizedProps);break;case 27:Ri(n,e,a),wi(e),u&512&&(dn||o===null||fi(o,o.return)),o!==null&&u&4&&gh(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=Ya,Ya=!1,Ri(n,e,a),Ya=f,wi(e),u&512&&(dn||o===null||fi(o,o.return)),e.flags&32){n=e.stateNode;try{Ha(n,""),Te=!0}catch(wt){gn(e,e.return,wt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,gh(e,n,o!==null?o.memoizedProps:n)),u&1024&&(Eh=!0);break;case 6:if(Ri(n,e,a),wi(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Te=!0}catch(wt){gn(e,e.return,wt)}}break;case 3:if(Te=!1,Vu=null,f=Ea,Ea=Ql(n.containerInfo),Ri(n,e,a),Ea=f,wi(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{ko(n.containerInfo)}catch(wt){gn(e,e.return,wt)}Eh&&(Eh=!1,k_(e)),Te=!1;break;case 4:u=Ya,Ya=ni,o=ya(),f=Ea,Ea=Ql(e.stateNode.containerInfo),Ri(n,e,a),wi(e),Ea=f,Te&&Vl&&(Tu=!0),Te=o,Ya=u;break;case 12:Ri(n,e,a),wi(e);break;case 31:Ri(n,e,a),wi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ru(e,n)));break;case 13:Ri(n,e,a),wi(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Du=mt()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ru(e,n)));break;case 22:f=e.memoizedState!==null,T=o!==null&&o.memoizedState!==null;var B=ni,J=dn,pt=Ya;ni=B||f,Ya=pt||f,dn=J||T,Ri(n,e,a),dn=J,Ya=pt,ni=B,wi(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||T||ni||dn||(n=T||dn,a=ni,o=dn,ni=f||ni,dn=n,qs(e,2),ni=a,dn=o),!f&&Ya||Ah(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ru(e,a))));break;case 19:Ri(n,e,a),wi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ru(e,n)));break;case 30:u&512&&(dn||o===null||fi(o,o.return)),u=ya(),f=Vl,T=(a&335544064)===a,B=e.memoizedProps,Vl=T&&us(B.default,B.update)!=="none",Ri(n,e,a),wi(e),T&&o!==null&&Te&&(e.flags|=4),Vl=f,Te=u;break;case 21:break;case 7:u&512&&(dn||o===null||fi(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:Ri(n,e,a),wi(e)}}function wi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(R_(o)){a=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(ph(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(hh(u))break;u=u.return}var T=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var B=a.stateNode,J=_h(e);yu(e,J,B,T);break;case 5:var pt=a.stateNode;a.flags&32&&(Ha(pt,""),a.flags&=-33);var wt=_h(e);yu(e,wt,pt,T);break;case 3:case 4:var zt=a.stateNode.containerInfo,ut=_h(e);vh(e,ut,zt,T);break;default:throw Error(s(161))}}catch(Et){gn(e,e.return,Et)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function k_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;k_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vo=!0,n.reset(),Vo=!1),e=e.sibling}}function To(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)W_(n,e),n=n.sibling;else O_(n)}function W_(e,n){var a=e.alternate;if(a===null)xh(e,!1);else switch(e.tag){case 3:if(Th=ja=!1,D_(),To(n,e),!ja&&!Tu){if(e=Xa,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var u=e[o+1];Nv(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}Xa=null;break;case 5:To(n,e);break;case 4:o=ja,ja=!1,To(n,e),ja&&(Tu=!0),ja=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?xh(e,!1):To(n,e));break;case 30:o=ja,u=D_(),ja=!1,To(n,e),ja&&(e.flags|=4);var f=e.memoizedProps,T=e.stateNode;n=cs(f,T),T=cs(a.memoizedProps,T);var B=us(f.default,f.update);B==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Oi=0,n=bh(e,a,n,T,B,f,!0),Oi!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Lo(e,e.memoizedProps.onUpdate),Xa=u):u!==null&&(u.push.apply(u,Xa),Xa=u),ja=(e.flags&32)!==0?!0:o;break;default:To(n,e)}}function Za(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I_(e,n.alternate,n),n=n.sibling}function qs(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Xs(4,a,a.return),qs(a,o);break;case 1:fi(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&T_(a,a.return,u),qs(a,o);break;case 27:(o&2)!==0&&kv(a.stateNode,a.type,a.memoizedProps);case 5:fi(a,a.return),a.tag!==5&&a.tag!==27||Gl(a),qs(a,o);break;case 6:Gl(a);break;case 26:fi(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||dn||u.parentNode.removeChild(u),qs(a,o);break;case 22:a.memoizedState===null&&qs(a,o);break;case 30:fi(a,a.return),qs(a,o);break;case 7:fi(a,a.return);default:qs(a,o)}e=e.sibling}}function Ta(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,T=f.flags,B=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ta(u,f,a),Hl(4,f);break;case 1:if(Ta(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(wt){gn(o,o.return,wt)}if(o=f,u=o.updateQueue,u!==null){var J=o.stateNode;try{var pt=u.shared.hiddenCallbacks;if(pt!==null)for(u.shared.hiddenCallbacks=null,u=0;u<pt.length;u++)dg(pt[u],J)}catch(wt){gn(o,o.return,wt)}}B&&T&64&&E_(f),Wa(f,f.return);break;case 27:(a&2)!==0&&w_(f);case 5:f.tag!==5&&f.tag!==27||A_(f),Ta(u,f,a),B&&o===null&&T&4&&mh(f),Wa(f,f.return);break;case 6:A_(f);break;case 26:J=f.stateNode,f.memoizedState!==null||J===null||ni||fp(Ql(J.ownerDocument),f.type,J),Ta(u,f,a),B&&o===null&&T&4&&mh(f),Wa(f,f.return);break;case 12:Ta(u,f,a);break;case 31:Ta(u,f,a),B&&T&4&&H_(u,f);break;case 13:Ta(u,f,a),B&&T&4&&G_(u,f);break;case 22:f.memoizedState===null&&Ta(u,f,a),Wa(f,f.return);break;case 30:Ta(u,f,a),Wa(f,f.return);break;case 7:Wa(f,f.return);default:Ta(u,f,a)}n=n.sibling}}function wh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Rl(a))}function Ch(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Rl(e))}function ha(e,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)X_(e,n,a,o),n=n.sibling;else u&&U_(n)}function X_(e,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Eu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:ha(e,n,a,o),f&2048&&Hl(9,n);break;case 1:ha(e,n,a,o);break;case 3:ha(e,n,a,o),u&&Th&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Rl(f)));break;case 12:if(f&2048){ha(e,n,a,o),f=n.stateNode;try{var T=n.memoizedProps,B=T.id,J=T.onPostCommit;typeof J=="function"&&J(B,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(pt){gn(n,n.return,pt)}}else ha(e,n,a,o);break;case 31:ha(e,n,a,o);break;case 13:ha(e,n,a,o);break;case 23:break;case 22:T=n.stateNode,B=n.alternate,n.memoizedState!==null?(u&&B!==null&&B.memoizedState===null&&Eu(B),T._visibility&2?ha(e,n,a,o):kl(e,n)):(u&&B!==null&&B.memoizedState!==null&&Eu(n),T._visibility&2?ha(e,n,a,o):(T._visibility|=2,Ao(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&wh(B,n);break;case 24:ha(e,n,a,o),f&2048&&Ch(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(qa(f.child,!0),qa(n.child,!0))),ha(e,n,a,o);break;default:ha(e,n,a,o)}}function Ao(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,T=n,B=a,J=o,pt=T.flags;switch(T.tag){case 0:case 11:case 15:Ao(f,T,B,J,u),Hl(8,T);break;case 23:break;case 22:var wt=T.stateNode;T.memoizedState!==null?wt._visibility&2?Ao(f,T,B,J,u):kl(f,T):(wt._visibility|=2,Ao(f,T,B,J,u)),u&&pt&2048&&wh(T.alternate,T);break;case 24:Ao(f,T,B,J,u),u&&pt&2048&&Ch(T.alternate,T);break;default:Ao(f,T,B,J,u)}n=n.sibling}}function kl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:kl(a,o),u&2048&&wh(o.alternate,o);break;case 24:kl(a,o),u&2048&&Ch(o.alternate,o);break;default:kl(a,o)}n=n.sibling}}var Wr=8192;function Xr(e,n,a){if(e.subtreeFlags&Wr)for(e=e.child;e!==null;)q_(e,n,a),e=e.sibling}function q_(e,n,a){switch(e.tag){case 26:Xr(e,n,a),e.flags&Wr&&(e.memoizedState!==null?rb(a,Ea,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&$v(a,e)));break;case 5:Xr(e,n,a),e.flags&Wr&&(e=e.stateNode,(n&335544128)===n&&$v(a,e));break;case 3:case 4:var o=Ea;Ea=Ql(e.stateNode.containerInfo),Xr(e,n,a),Ea=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Wr,Wr=16777216,Xr(e,n,a),Wr=o):Xr(e,n,a));break;case 30:if((e.flags&Wr)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,Xi===null&&(Xi=new Map),Xi.set(o,u)}Xr(e,n,a);break;default:Xr(e,n,a)}}function Y_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Wl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];ii=o,Z_(o,e)}Y_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)j_(e),e=e.sibling}function j_(e){switch(e.tag){case 0:case 11:case 15:Wl(e),e.flags&2048&&Xs(9,e,e.return);break;case 3:Wl(e);break;case 12:Wl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,wu(e)):Wl(e);break;default:Wl(e)}}function wu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];ii=o,Z_(o,e)}Y_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Xs(8,n,n.return),wu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,wu(n));break;default:wu(n)}e=e.sibling}}function Z_(e,n){for(;ii!==null;){var a=ii;switch(a.tag){case 0:case 11:case 15:Xs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Rl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,ii=o;else t:for(a=e;ii!==null;){o=ii;var u=o.sibling,f=o.return;if(B_(o),o===a){ii=null;break t}if(u!==null){u.return=f,ii=u;break t}ii=f}}}var eS={getCacheForType:function(e){var n=li(Wn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return li(Wn).controller.signal}},nS=typeof WeakMap=="function"?WeakMap:Map,un=0,Tn=null,Qe=null,tn=0,mn=0,qi=null,Ys=!1,Ro=!1,Dh=!1,xs=0,Hn=0,js=0,qr=0,Cu=0,Yi=0,wo=0,Xl=null,Ii=null,Nh=!1,Du=0,K_=0,Nu=1/0,Lu=null,Zs=null,Pn=0,Aa=null,Yr=null,Ka=0,Lh=0,Uh=null,Q_=null,Co=null,Do=null,No=null,ql=0,Uu=null;function ji(){return(un&2)!==0&&tn!==0?tn&-tn:At.T!==null?kh():br()}function J_(){if(Yi===0)if((tn&536870912)===0||Ye){var e=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),Yi=e}else Yi=536870912;return e=ci.current,e!==null&&(e.flags|=32),Yi}function Lo(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=Lv(cs(e.memoizedProps,a))),Do===null&&(Do=[]),Do.push(n.bind(null,o))}}function zi(e,n,a){(e===Tn&&(mn===2||mn===9)||e.cancelPendingCommit!==null)&&(Uo(e,0),Ks(e,tn,Yi,!1)),Si(e,a),((un&2)===0||e!==Tn)&&(e===Tn&&((un&2)===0&&(qr|=a),Hn===4&&Ks(e,tn,Yi,!1)),Qa(e))}function $_(e,n,a){if((un&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||mi(e,n),u=o?sS(e,n):Ph(e,n,!0),f=o;do{if(u===0){Ro&&!o&&Ks(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!iS(a)){u=Ph(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var T=0;else T=e.pendingLanes&-536870913,T=T!==0?T:T&536870912?536870912:0;if(T!==0){n=T;t:{var B=e;u=Xl;var J=B.current.memoizedState.isDehydrated;if(J&&(Uo(B,T).flags|=256),T=Ph(B,T,!1),T!==2&&T!==6){if(Dh&&!J){B.errorRecoveryDisabledLanes|=f,qr|=f,u=4;break t}f=Ii,Ii=u,f!==null&&(Ii===null?Ii=f:Ii.push.apply(Ii,f))}u=T}if(f=!1,u!==2)continue}}if(u===1){Uo(e,0),Ks(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ks(o,n,Yi,!Ys);break t;case 2:Ii=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Du+300-mt(),10<u)){if(Ks(o,n,Yi,!Ys),Fi(o,0,!0)!==0)break t;Ka=n,o.timeoutHandle=tp(tv.bind(null,o,a,Ii,Lu,Nh,n,Yi,qr,wo,Ys,f,"Throttled",-0,0),u);break t}tv(o,a,Ii,Lu,Nh,n,Yi,qr,wo,Ys,f,null,-0,0)}}break}while(!0);Qa(e)}function tv(e,n,a,o,u,f,T,B,J,pt,wt,zt,ut,Et){e.timeoutHandle=-1;var ie=n.subtreeFlags,me=(f&335544064)===f;if(zt=null,(me||ie&8192||(ie&16785408)===16785408)&&(zt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Li},Xi=null,q_(n,f,zt),me&&(ie=zt,me=e.containerInfo,me=(me.nodeType===9?me:me.ownerDocument).__reactViewTransition,me!=null&&(ie.count++,ie.waitingForViewTransition=!0,ie=tc.bind(ie),me.finished.then(ie,ie))),ie=(f&62914560)===f?Du-mt():(f&4194048)===f?K_-mt():0,ie=ob(zt,ie),ie!==null)){Ka=f,e.cancelPendingCommit=ie(lv.bind(null,e,n,f,a,o,u,T,B,J,pt,wt,zt,null,ut,Et)),Ks(e,f,T,!pt);return}lv(e,n,f,a,o,u,T,B,J,pt,wt,zt)}function iS(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!ki(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ks(e,n,a,o){n=Ns(e,n),n&=~Cu,n&=~qr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-oe(u),T=1<<f;o[f]=-1,u&=~T}a!==0&&ss(e,a,n)}function Ou(){return(un&6)===0?(Yl(0),!1):!0}function Oh(){if(Qe!==null){if(mn===0)var e=Qe.return;else e=Qe,hs=Or=null,Vd(e),xo=null,Dl=0,e=Qe;for(;e!==null;)b_(e.alternate,e),e=e.return;Qe=null}}function Uo(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,RS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ka=0,Oh(),Tn=e,Qe=a=fs(e.current,null),tn=n,mn=0,qi=null,Ys=!1,Ro=mi(e,n),Dh=!1,wo=Yi=Cu=qr=js=Hn=0,Ii=Xl=null,Nh=!1,xs=Ns(e,n),Vc(),a}function ev(e,n){He=null,At.H=hu,n===vo||n===$c?(n=lg(),mn=3):n===Cd?(n=lg(),mn=4):mn=n===ih?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qi=n,Qe===null&&(Hn=1,pu(e,ca(n,e.current)))}function nv(){var e=ci.current;return e===null?!0:(tn&4194048)===tn?_i===null:(tn&62914560)===tn||(tn&536870912)!==0?e===_i:!1}function iv(){var e=At.H;return At.H=hu,e===null?hu:e}function av(){var e=At.A;return At.A=eS,e}function Pu(){Hn=4,Ys||(tn&4194048)!==tn&&ci.current!==null||(Ro=!0),(js&134217727)===0&&(qr&134217727)===0||Tn===null||Ks(Tn,tn,Yi,!1)}function Ph(e,n,a){var o=un;un|=2;var u=iv(),f=av();(Tn!==e||tn!==n)&&(Lu=null,Uo(e,n)),n=!1;var T=Hn;t:do try{if(mn!==0&&Qe!==null){var B=Qe,J=qi;switch(mn){case 8:Oh(),T=6;break t;case 3:case 2:case 9:case 6:ci.current===null&&(n=!0);var pt=mn;if(mn=0,qi=null,Oo(e,B,J,pt),a&&Ro){T=0;break t}break;default:pt=mn,mn=0,qi=null,Oo(e,B,J,pt)}}aS(),T=Hn;break}catch(wt){ev(e,wt)}while(!0);return n&&e.shellSuspendCounter++,hs=Or=null,un=o,At.H=u,At.A=f,Qe===null&&(Tn=null,tn=0,Vc()),T}function aS(){for(;Qe!==null;)sv(Qe)}function sS(e,n){var a=un;un|=2;var o=iv(),u=av();Tn!==e||tn!==n?(Lu=null,Nu=mt()+500,Uo(e,n)):Ro=mi(e,n);t:do try{if(mn!==0&&Qe!==null){n=Qe;var f=qi;e:switch(mn){case 1:mn=0,qi=null,Oo(e,n,f,1);break;case 2:case 9:if(rg(f)){mn=0,qi=null,rv(n);break}n=function(){mn!==2&&mn!==9||Tn!==e||(mn=7),Qa(e)},f.then(n,n);break t;case 3:mn=7;break t;case 4:mn=5;break t;case 7:rg(f)?(mn=0,qi=null,rv(n)):(mn=0,qi=null,Oo(e,n,f,7));break;case 5:var T=null;switch(Qe.tag){case 26:T=Qe.memoizedState;case 5:case 27:var B=Qe;if(T?Qv(T):B.stateNode.complete){mn=0,qi=null;var J=B.sibling;if(J!==null)Qe=J;else{var pt=B.return;pt!==null?(Qe=pt,Iu(pt)):Qe=null}break e}}mn=0,qi=null,Oo(e,n,f,5);break;case 6:mn=0,qi=null,Oo(e,n,f,6);break;case 8:Oh(),Hn=6;break t;default:throw Error(s(462))}}rS();break}catch(wt){ev(e,wt)}while(!0);return hs=Or=null,At.H=o,At.A=u,un=a,Qe!==null?0:(Tn=null,tn=0,Vc(),Hn)}function rS(){for(;Qe!==null&&!Rt();)sv(Qe)}function sv(e){var n=y_(e.alternate,e,xs);e.memoizedProps=e.pendingProps,n===null?Iu(e):Qe=n}function rv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=p_(a,n,n.pendingProps,n.type,void 0,tn);break;case 11:n=p_(a,n,n.pendingProps,n.type.render,n.ref,tn);break;case 5:Vd(n);var o=n;o===ei&&(Ye?(jc(o),o.tag===5&&o.stateNode!=null&&(wn=o.stateNode)):(jc(o),Ye=!0));default:b_(a,n),n=Qe=Z0(n,xs),n=y_(a,n,xs)}e.memoizedProps=e.pendingProps,n===null?Iu(e):Qe=n}function Oo(e,n,a,o){hs=Or=null,Vd(n),xo=null,Dl=0;var u=n.return;try{if(Yy(e,u,n,a,tn)){Hn=1,pu(e,ca(a,e.current)),Qe=null;return}}catch(f){if(u!==null)throw Qe=u,f;Hn=1,pu(e,ca(a,e.current)),Qe=null;return}n.flags&32768?(Ye||o===1?e=!0:Ro||(tn&536870912)!==0?e=!1:(Ys=e=!0,(o===2||o===9||o===3||o===6)&&(o=ci.current,o!==null&&o.tag===13&&(o.flags|=16384))),ov(n,e)):Iu(n)}function Iu(e){var n=e;do{if((n.flags&32768)!==0){ov(n,Ys);return}e=n.return;var a=Qy(n.alternate,n,xs);if(a!==null){Qe=a;return}if(n=n.sibling,n!==null){Qe=n;return}Qe=n=e}while(n!==null);Hn===0&&(Hn=5)}function ov(e,n){do{var a=Jy(e.alternate,e);if(a!==null){a.flags&=32767,Qe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Qe=e;return}Qe=e=a}while(e!==null);Hn=6,Qe=null}function lv(e,n,a,o,u,f,T,B,J,pt,wt,zt){e.cancelPendingCommit=null;do zu();while(Pn!==0);if((un&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Tn&&(Qe=Tn=null,tn=0),Yr=n,Aa=e,Ka=a,Uh=u,Q_=o,oS(e,n,a,T,B,J,zt)}}function oS(e,n,a,o,u,f,T){var B=n.lanes|n.childLanes;if(Lh=B,B|=gd,sa(e,a,B,o,u,f),Do=null,(a&335544064)===a?(No=Py(e),o=10262):(No=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,hS(Dt,function(){return Fh(),null})):(e.callbackNode=null,e.callbackPriority=0),Su=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=At.T,At.T=null,u=Ot.p,Ot.p=2,f=un,un|=4;try{$y(e,n,a)}finally{un=f,Ot.p=u,At.T=o}}Pn=1,Su?Co=US(T,e.containerInfo,No,Ih,zh,cS,Bh,Fh,lS):(Ih(),zh(),Bh())}function lS(e){if(Pn!==0){var n=Aa.onRecoverableError;n(e,{componentStack:null})}}function cS(){Pn===3&&(Pn=0,W_(Yr,Aa),Pn=4)}function Ih(){if(Pn===1){Pn=0;var e=Aa,n=Yr,a=Ka,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=At.T,At.T=null;var u=Ot.p;Ot.p=2;var f=un;un|=4;try{Vl=Tu=!1,V_(n,e,a),a=Qh;var T=F0(e.containerInfo),B=a.focusedElem,J=a.selectionRange;if(T!==B&&B&&B.ownerDocument&&B0(B.ownerDocument.documentElement,B)){if(J!==null&&fd(B)){var pt=J.start,wt=J.end;if(wt===void 0&&(wt=pt),"selectionStart"in B)B.selectionStart=pt,B.selectionEnd=Math.min(wt,B.value.length);else{var zt=B.ownerDocument||document,ut=zt&&zt.defaultView||window;if(ut.getSelection){var Et=ut.getSelection(),ie=B.textContent.length,me=Math.min(J.start,ie),Ge=J.end===void 0?me:Math.min(J.end,ie);!Et.extend&&me>Ge&&(T=Ge,Ge=me,me=T);var dt=z0(B,me),rt=z0(B,Ge);if(dt&&rt&&(Et.rangeCount!==1||Et.anchorNode!==dt.node||Et.anchorOffset!==dt.offset||Et.focusNode!==rt.node||Et.focusOffset!==rt.offset)){var yt=zt.createRange();yt.setStart(dt.node,dt.offset),Et.removeAllRanges(),me>Ge?(Et.addRange(yt),Et.extend(rt.node,rt.offset)):(yt.setEnd(rt.node,rt.offset),Et.addRange(yt))}}}}for(zt=[],Et=B;Et=Et.parentNode;)Et.nodeType===1&&zt.push({element:Et,left:Et.scrollLeft,top:Et.scrollTop});for(typeof B.focus=="function"&&B.focus(),B=0;B<zt.length;B++){var It=zt[B];It.element.scrollLeft=It.left,It.element.scrollTop=It.top}}Vo=!!Kh,Qh=Kh=null}finally{un=f,Ot.p=u,At.T=o}}e.current=n,Pn=2}}function zh(){if(Pn===2){Pn=0;var e=Aa,n=Yr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var o=Ot.p;Ot.p=2;var u=un;un|=4;try{I_(e,n.alternate,n)}finally{un=u,Ot.p=o,At.T=a}}Pn=3}}function Bh(){if(Pn===4||Pn===3){Pn=0;var e=Co;Co=null,Ut();var n=Aa,a=Yr,o=Ka,u=Q_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Pn=5:(Pn=0,Yr=Aa=null,cv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Zs=null),rs(o),a=a.stateNode,pe&&typeof pe.onCommitFiberRoot=="function")try{pe.onCommitFiberRoot(ne,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=Ot.p,Ot.p=2,At.T=null;try{for(var T=n.onRecoverableError,B=0;B<u.length;B++){var J=u[B];T(J.value,{componentStack:J.stack})}}finally{At.T=a,Ot.p=f}}if(u=Do,T=No,No=null,u!==null&&(Do=null,T===null&&(T=[]),e!==null))for(J=0;J<u.length;J++)a=(0,u[J])(T),a!==void 0&&e.finished.finally(a);(Ka&3)!==0&&zu(),Qa(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Uu?ql++:(ql=0,Uu=n):(ql=0,Uu=null),Yl(0)}}function cv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Rl(n)))}function zu(){return Co!==null&&(Co.skipTransition(),Co=null),Ih(),zh(),Bh(),Fh()}function Fh(){if(Pn!==5)return!1;var e=Aa,n=Lh;Lh=0;var a=rs(Ka),o=At.T,u=Ot.p;try{Ot.p=32>a?32:a,At.T=null,a=Uh,Uh=null;var f=Aa,T=Ka;if(Pn=0,Yr=Aa=null,Ka=0,(un&6)!==0)throw Error(s(331));var B=un;if(un|=4,j_(f.current),X_(f,f.current,T,a),un=B,Yl(0,!1),pe&&typeof pe.onPostCommitFiberRoot=="function")try{pe.onPostCommitFiberRoot(ne,f)}catch{}return!0}finally{Ot.p=u,At.T=o,cv(e,n)}}function uv(e,n,a){n=ca(a,n),n=nh(e.stateNode,n,2),e=Gs(e,n,2),e!==null&&(Si(e,2),Qa(e))}function gn(e,n,a){if(e.tag===3)uv(e,e,a);else for(;n!==null;){if(n.tag===3){uv(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Zs===null||!Zs.has(o))){e=ca(a,e),a=r_(2),o=Gs(n,a,2),o!==null&&(o_(a,o,n,e),Si(o,2),Qa(o));break}}n=n.return}}function Hh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new nS;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Dh=!0,u.add(a),e=uS.bind(null,e,n,a),n.then(e,e))}function uS(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Tn===e&&(tn&a)===a&&((Hn===4||Hn===3&&(tn&62914560)===tn&&300>mt()-Du)&&(un&2)===0?Uo(e,0):Cu|=a,wo===tn&&(wo=0)),Qa(e)}function fv(e,n){n===0&&(n=Ls()),e=Nr(e,n),e!==null&&(Si(e,n),Qa(e))}function fS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),fv(e,a)}function dS(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),fv(e,a)}function hS(e,n){return lt(e,n)}var Po=null,Io=null,Gh=!1,Bu=!1,Vh=!1,Qs=0;function Qa(e){e!==Io&&e.next===null&&(Io===null?Po=Io=e:Io=Io.next=e),Bu=!0,Gh||(Gh=!0,mS())}function Yl(e,n){if(!Vh&&Bu){Vh=!0;do for(var a=!1,o=Po;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var T=o.suspendedLanes,B=o.pingedLanes;f=(1<<31-oe(42|e)+1)-1,f&=u&~(T&~B),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,mv(o,f))}else f=tn,f=Fi(o,o===Tn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||mi(o,f)||(a=!0,mv(o,f));o=o.next}while(a);Vh=!1}}function pS(){dv()}function dv(){Bu=Gh=!1;var e=0;Qs!==0&&AS()&&(e=Qs);for(var n=mt(),a=null,o=Po;o!==null;){var u=o.next,f=hv(o,n);f===0?(o.next=null,a===null?Po=u:a.next=u,u===null&&(Io=a)):(a=o,(e!==0||(f&3)!==0)&&(Bu=!0)),o=u}Pn!==0&&Pn!==5||Yl(e),Qs!==0&&(Qs=0)}function hv(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var T=31-oe(f),B=1<<T,J=u[T];J===-1?((B&a)===0||(B&o)!==0)&&(u[T]=Ma(B,n)):J<=n&&(e.expiredLanes|=B),f&=~B}if(n=Tn,a=tn,a=Fi(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(mn===2||mn===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&ct(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||mi(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&ct(o),rs(a)){case 2:case 8:a=q;break;case 32:a=Dt;break;case 268435456:a=qt;break;default:a=Dt}return o=pv.bind(null,e),a=lt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&ct(o),e.callbackPriority=2,e.callbackNode=null,2}function pv(e,n){if(Pn!==0&&Pn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(zu()&&e.callbackNode!==a)return null;var o=tn;return o=Fi(e,e===Tn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:($_(e,o,n),hv(e,mt()),e.callbackNode!=null&&e.callbackNode===a?pv.bind(null,e):null)}function mv(e,n){if(zu())return null;$_(e,n,!0)}function mS(){wS(function(){(un&6)!==0?lt(Ht,pS):dv()})}function kh(){if(Qs===0){var e=zr;e===0&&(e=yn,yn<<=1,(yn&261888)===0&&(yn=256)),Qs=e}return Qs}function gv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Rr(e)}function gS(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=gv((u[Zn]||null).action),T=o.submitter;T&&(n=(n=T[Zn]||null)?gv(n.formAction):T.getAttribute("formAction"),n!==null&&(f=n,T=null));var B=new Ga("action","action",null,o,u);e.push({event:B,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Qs!==0){var J=new FormData(u,T);Qd(a,{pending:!0,data:J,method:u.method,action:f},null,J)}}else typeof f=="function"&&(B.preventDefault(),J=new FormData(u,T),Qd(a,{pending:!0,data:J,method:u.method,action:f},f,J))},currentTarget:u}]})}}for(var Wh=0;Wh<md.length;Wh++){var Xh=md[Wh],_S=Xh.toLowerCase(),vS=Xh[0].toUpperCase()+Xh.slice(1);Sa(_S,"on"+vS)}Sa(V0,"onAnimationEnd"),Sa(k0,"onAnimationIteration"),Sa(W0,"onAnimationStart"),Sa("dblclick","onDoubleClick"),Sa("focusin","onFocus"),Sa("focusout","onBlur"),Sa(Ry,"onTransitionRun"),Sa(wy,"onTransitionStart"),Sa(Cy,"onTransitionCancel"),Sa(X0,"onTransitionEnd"),hn("onMouseEnter",["mouseout","mouseover"]),hn("onMouseLeave",["mouseout","mouseover"]),hn("onPointerEnter",["pointerout","pointerover"]),hn("onPointerLeave",["pointerout","pointerover"]),Oe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Oe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Oe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Oe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jl));function _v(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var T=o.length-1;0<=T;T--){var B=o[T],J=B.instance,pt=B.currentTarget;if(B=B.listener,J!==f&&u.isPropagationStopped())break t;f=B,u.currentTarget=pt;try{f(u)}catch(wt){Gc(wt)}u.currentTarget=null,f=J}else for(T=0;T<o.length;T++){if(B=o[T],J=B.instance,pt=B.currentTarget,B=B.listener,J!==f&&u.isPropagationStopped())break t;f=B,u.currentTarget=pt;try{f(u)}catch(wt){Gc(wt)}u.currentTarget=null,f=J}}}}function Je(e,n){var a=n[st];a===void 0&&(a=n[st]=new Set);var o=e+"__bubble";a.has(o)||(vv(n,e,2,!1),a.add(o))}function qh(e,n,a){var o=0;n&&(o|=4),vv(a,e,o,n)}var Fu="_reactListening"+Math.random().toString(36).slice(2);function Yh(e){if(!e[Fu]){e[Fu]=!0,de.forEach(function(a){a!=="selectionchange"&&(xS.has(a)||qh(a,!1,e),qh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Fu]||(n[Fu]=!0,qh("selectionchange",!1,n))}}function vv(e,n,a,o){switch(ox(n)){case 2:var u=fb;break;case 8:u=db;break;default:u=hp}a=u.bind(null,n,a,e),u=void 0,!On||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function jh(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var T=o.tag;if(T===3||T===4){var B=o.stateNode.containerInfo;if(B===u)break;if(T===4)for(T=o.return;T!==null;){var J=T.tag;if((J===3||J===4)&&T.stateNode.containerInfo===u)return;T=T.return}for(;B!==null;){if(T=$t(B),T===null)return;if(J=T.tag,J===5||J===6||J===26||J===27){o=f=T;continue t}B=B.parentNode}}o=o.return}be(function(){var pt=f,wt=Gi(a),zt=[];t:{var ut=q0.get(e);if(ut!==void 0){var Et=Ga,ie=e;switch(e){case"keypress":if(Ee(a)===0)break t;case"keydown":case"keyup":Et=iy;break;case"focusin":ie="focus",Et=sd;break;case"focusout":ie="blur",Et=sd;break;case"beforeblur":case"afterblur":Et=sd;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Et=y0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Et=XM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Et=ly;break;case V0:case k0:case W0:Et=jM;break;case X0:Et=uy;break;case"scroll":case"scrollend":Et=Bc;break;case"wheel":Et=dy;break;case"copy":case"cut":case"paste":Et=KM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Et=b0;break;case"submit":Et=ry;break;case"toggle":case"beforetoggle":Et=py}var me=(n&4)!==0,Ge=!me&&(e==="scroll"||e==="scrollend"),dt=me?ut!==null?ut+"Capture":null:ut;me=[];for(var rt=pt,yt;rt!==null;){var It=rt;if(yt=It.stateNode,It=It.tag,It!==5&&It!==26&&It!==27||yt===null||dt===null||(It=sn(rt,dt),It!=null&&me.push(Zl(rt,It,yt))),Ge)break;rt=rt.return}0<me.length&&(ut=new Et(ut,ie,null,a,wt),zt.push({event:ut,listeners:me}))}}if((n&7)===0){t:{if(Et=e==="mouseover"||e==="pointerover",ut=e==="mouseout"||e==="pointerout",Et&&a!==wr&&(ie=a.relatedTarget||a.fromElement)&&($t(ie)||ie[H]))break t;(ut||Et)&&(ie=wt.window===wt?wt:(Et=wt.ownerDocument)?Et.defaultView||Et.parentWindow:window,ut?(Et=a.relatedTarget||a.toElement,ut=pt,Et=Et?$t(Et):null,Et!==null&&(Ge=c(Et),me=Et.tag,Et!==Ge||me!==5&&me!==27&&me!==6)&&(Et=null)):(ut=null,Et=pt),ut!==Et&&(me=y0,It="onMouseLeave",dt="onMouseEnter",rt="mouse",(e==="pointerout"||e==="pointerover")&&(me=b0,It="onPointerLeave",dt="onPointerEnter",rt="pointer"),Ge=ut==null?ie:Se(ut),yt=Et==null?ie:Se(Et),ie=new me(It,rt+"leave",ut,a,wt),ie.target=Ge,ie.relatedTarget=yt,It=null,$t(wt)===pt&&(me=new me(dt,rt+"enter",Et,a,wt),me.target=yt,me.relatedTarget=Ge,It=me),Ge=It,me=ut&&Et?D(ut,Et,MS):null,ut!==null&&xv(zt,ie,ut,me,!1),Et!==null&&Ge!==null&&xv(zt,Ge,Et,me,!0)))}t:{if(ut=pt?Se(pt):window,Et=ut.nodeName&&ut.nodeName.toLowerCase(),Et==="select"||Et==="input"&&ut.type==="file")var he=N0;else if(C0(ut))if(L0)he=Ey;else{he=Sy;var en=yy}else Et=ut.nodeName,!Et||Et.toLowerCase()!=="input"||ut.type!=="checkbox"&&ut.type!=="radio"?pt&&Tr(pt.elementType)&&(he=N0):he=by;if(he&&(he=he(e,pt))){D0(zt,he,a,wt);break t}en&&en(e,ut,pt)}switch(en=pt?Se(pt):window,e){case"focusin":(C0(en)||en.contentEditable==="true")&&(co=en,dd=pt,El=null);break;case"focusout":El=dd=co=null;break;case"mousedown":hd=!0;break;case"contextmenu":case"mouseup":case"dragend":hd=!1,H0(zt,a,wt);break;case"selectionchange":if(Ay)break;case"keydown":case"keyup":H0(zt,a,wt)}var xe;if(od)t:{switch(e){case"compositionstart":var Re="onCompositionStart";break t;case"compositionend":Re="onCompositionEnd";break t;case"compositionupdate":Re="onCompositionUpdate";break t}Re=void 0}else lo?R0(e,a)&&(Re="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Re="onCompositionStart");Re&&(E0&&a.locale!=="ko"&&(lo||Re!=="onCompositionStart"?Re==="onCompositionEnd"&&lo&&(xe=ue()):(Ke=wt,Bn="value"in Ke?Ke.value:Ke.textContent,lo=!0)),en=Hu(pt,Re),0<en.length&&(Re=new S0(Re,e,null,a,wt),zt.push({event:Re,listeners:en}),xe?Re.data=xe:(xe=w0(a),xe!==null&&(Re.data=xe)))),(xe=gy?_y(e,a):vy(e,a))&&(Re=Hu(pt,"onBeforeInput"),0<Re.length&&(en=new S0("onBeforeInput","beforeinput",null,a,wt),zt.push({event:en,listeners:Re}),en.data=xe)),gS(zt,e,pt,a,wt)}_v(zt,n)})}function Zl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Hu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=sn(e,a),u!=null&&o.unshift(Zl(e,u,f)),u=sn(e,n),u!=null&&o.push(Zl(e,u,f))),e.tag===3)return o;e=e.return}return[]}function MS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function xv(e,n,a,o,u){for(var f=n._reactName,T=[];a!==null&&a!==o;){var B=a,J=B.alternate,pt=B.stateNode;if(B=B.tag,J!==null&&J===o)break;B!==5&&B!==26&&B!==27||pt===null||(J=pt,u?(pt=sn(a,f),pt!=null&&T.unshift(Zl(a,pt,J))):u||(pt=sn(a,f),pt!=null&&T.push(Zl(a,pt,J)))),a=a.return}T.length!==0&&e.push({event:n,listeners:T})}var yS=/\r\n?/g,SS=/\u0000|\uFFFD/g;function Mv(e){return(typeof e=="string"?e:""+e).replace(yS,`
`).replace(SS,"")}function yv(e,n){return n=Mv(n),Mv(e)===n}function _n(e,n,a,o,u,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Ha(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Ha(e,""+o);else return;break;case"className":Kn(e,"class",o);break;case"tabIndex":Kn(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Kn(e,a,o);break;case"style":oo(e,o,f);return;case"data":if(n!=="object"){Kn(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Rr(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&_n(e,n,"name",u.name,u,null),_n(e,n,"formEncType",u.formEncType,u,null),_n(e,n,"formMethod",u.formMethod,u,null),_n(e,n,"formTarget",u.formTarget,u,null)):(_n(e,n,"encType",u.encType,u,null),_n(e,n,"method",u.method,u,null),_n(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Rr(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Li);return;case"onScroll":o!=null&&Je("scroll",e);return;case"onScrollEnd":o!=null&&Je("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Rr(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Je("beforetoggle",e),Je("toggle",e),bi(e,"popover",o);break;case"xlinkActuate":Pe(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Pe(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Pe(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Pe(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Pe(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Pe(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Pe(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Pe(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Pe(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":bi(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ar.get(a)||a,bi(e,a,o);else return}Te=!0}function Zh(e,n,a,o,u,f){switch(a){case"style":oo(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")Ha(e,o);else if(typeof o=="number"||typeof o=="bigint")Ha(e,""+o);else return;break;case"onScroll":o!=null&&Je("scroll",e);return;case"onScrollEnd":o!=null&&Je("scrollend",e);return;case"onClick":o!=null&&(e.onclick=Li);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gt.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[Zn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,u);break t}Te=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):bi(e,a,o)}return}Te=!0}function di(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Je("error",e),Je("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var T=a[f];if(T!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:_n(e,n,f,T,a,null)}}u&&_n(e,n,"srcSet",a.srcSet,a,null),o&&_n(e,n,"src",a.src,a,null);return;case"input":Je("invalid",e);var B=f=T=u=null,J=null,pt=null;for(o in a)if(a.hasOwnProperty(o)){var wt=a[o];if(wt!=null)switch(o){case"name":u=wt;break;case"type":T=wt;break;case"checked":J=wt;break;case"defaultChecked":pt=wt;break;case"value":f=wt;break;case"defaultValue":B=wt;break;case"children":case"dangerouslySetInnerHTML":if(wt!=null)throw Error(s(137,n));break;default:_n(e,n,o,wt,a,null)}}Uc(e,f,B,J,pt,T,u,!1);return;case"select":Je("invalid",e),o=T=f=null;for(u in a)if(a.hasOwnProperty(u)&&(B=a[u],B!=null))switch(u){case"value":f=B;break;case"defaultValue":T=B;break;case"multiple":o=B;default:_n(e,n,u,B,a,null)}n=f,a=T,e.multiple=!!o,n!=null?Fa(e,!!o,n,!1):a!=null&&Fa(e,!!o,a,!0);return;case"textarea":Je("invalid",e),f=u=o=null;for(T in a)if(a.hasOwnProperty(T)&&(B=a[T],B!=null))switch(T){case"value":o=B;break;case"defaultValue":u=B;break;case"children":f=B;break;case"dangerouslySetInnerHTML":if(B!=null)throw Error(s(91));break;default:_n(e,n,T,B,a,null)}Pc(e,o,u,f);return;case"option":for(J in a)if(a.hasOwnProperty(J)&&(o=a[J],o!=null))switch(J){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:_n(e,n,J,o,a,null)}return;case"dialog":Je("beforetoggle",e),Je("toggle",e),Je("cancel",e),Je("close",e);break;case"iframe":case"object":Je("load",e);break;case"video":case"audio":for(o=0;o<jl.length;o++)Je(jl[o],e);break;case"image":Je("error",e),Je("load",e);break;case"details":Je("toggle",e);break;case"embed":case"source":case"link":Je("error",e),Je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(pt in a)if(a.hasOwnProperty(pt)&&(o=a[pt],o!=null))switch(pt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:_n(e,n,pt,o,a,null)}return;default:if(Tr(n)){for(wt in a)a.hasOwnProperty(wt)&&(o=a[wt],o!==void 0&&Zh(e,n,wt,o,a,void 0));return}}for(B in a)a.hasOwnProperty(B)&&(o=a[B],o!=null&&_n(e,n,B,o,a,null))}var bS={};function ES(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,T=null,B=null,J=null,pt=null,wt=null;for(Et in a){var zt=a[Et];if(a.hasOwnProperty(Et)&&zt!=null)switch(Et){case"checked":break;case"value":break;case"defaultValue":J=zt;default:o.hasOwnProperty(Et)||_n(e,n,Et,null,o,zt)}}for(var ut in o){var Et=o[ut];if(zt=a[ut],o.hasOwnProperty(ut)&&(Et!=null||zt!=null))switch(ut){case"type":Et!==zt&&(Te=!0),f=Et;break;case"name":Et!==zt&&(Te=!0),u=Et;break;case"checked":Et!==zt&&(Te=!0),pt=Et;break;case"defaultChecked":Et!==zt&&(Te=!0),wt=Et;break;case"value":Et!==zt&&(Te=!0),T=Et;break;case"defaultValue":Et!==zt&&(Te=!0),B=Et;break;case"children":case"dangerouslySetInnerHTML":if(Et!=null)throw Error(s(137,n));break;default:Et!==zt&&_n(e,n,ut,Et,o,zt)}}_l(e,T,B,J,pt,wt,f,u);return;case"select":Et=T=B=ut=null;for(f in a)if(J=a[f],a.hasOwnProperty(f)&&J!=null)switch(f){case"value":break;case"multiple":Et=J;default:o.hasOwnProperty(f)||_n(e,n,f,null,o,J)}for(u in o)if(f=o[u],J=a[u],o.hasOwnProperty(u)&&(f!=null||J!=null))switch(u){case"value":f!==J&&(Te=!0),ut=f;break;case"defaultValue":f!==J&&(Te=!0),B=f;break;case"multiple":f!==J&&(Te=!0),T=f;default:f!==J&&_n(e,n,u,f,o,J)}n=B,a=T,o=Et,ut!=null?Fa(e,!!a,ut,!1):!!o!=!!a&&(n!=null?Fa(e,!!a,n,!0):Fa(e,!!a,a?[]:"",!1));return;case"textarea":Et=ut=null;for(B in a)if(u=a[B],a.hasOwnProperty(B)&&u!=null&&!o.hasOwnProperty(B))switch(B){case"value":break;case"children":break;default:_n(e,n,B,null,o,u)}for(T in o)if(u=o[T],f=a[T],o.hasOwnProperty(T)&&(u!=null||f!=null))switch(T){case"value":u!==f&&(Te=!0),ut=u;break;case"defaultValue":u!==f&&(Te=!0),Et=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&_n(e,n,T,u,o,f)}Oc(e,ut,Et);return;case"option":for(var ie in a)if(ut=a[ie],a.hasOwnProperty(ie)&&ut!=null&&!o.hasOwnProperty(ie))switch(ie){case"selected":e.selected=!1;break;default:_n(e,n,ie,null,o,ut)}for(J in o)if(ut=o[J],Et=a[J],o.hasOwnProperty(J)&&ut!==Et&&(ut!=null||Et!=null))switch(J){case"selected":ut!==Et&&(Te=!0),e.selected=ut&&typeof ut!="function"&&typeof ut!="symbol";break;default:_n(e,n,J,ut,o,Et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var me in a)ut=a[me],a.hasOwnProperty(me)&&ut!=null&&!o.hasOwnProperty(me)&&_n(e,n,me,null,o,ut);for(pt in o)if(ut=o[pt],Et=a[pt],o.hasOwnProperty(pt)&&ut!==Et&&(ut!=null||Et!=null))switch(pt){case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:_n(e,n,pt,ut,o,Et)}return;default:if(Tr(n)){for(var Ge in a)ut=a[Ge],a.hasOwnProperty(Ge)&&ut!==void 0&&!o.hasOwnProperty(Ge)&&Zh(e,n,Ge,void 0,o,ut);for(wt in o)ut=o[wt],Et=a[wt],!o.hasOwnProperty(wt)||ut===Et||ut===void 0&&Et===void 0||Zh(e,n,wt,ut,o,Et);return}}for(var dt in a)ut=a[dt],a.hasOwnProperty(dt)&&ut!=null&&!o.hasOwnProperty(dt)&&_n(e,n,dt,null,o,ut);for(zt in o)ut=o[zt],Et=a[zt],!o.hasOwnProperty(zt)||ut===Et||ut==null&&Et==null||_n(e,n,zt,ut,o,Et)}function Sv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function TS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,T=u.initiatorType,B=u.duration;if(f&&B&&Sv(T)){for(T=0,B=u.responseEnd,o+=1;o<a.length;o++){var J=a[o],pt=J.startTime;if(pt>B)break;var wt=J.transferSize,zt=J.initiatorType;wt&&Sv(zt)&&(J=J.responseEnd,T+=wt*(J<B?1:(B-pt)/(J-pt)))}if(--o,n+=8*(f+T)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kh=null,Qh=null;function Kl(e){return e.nodeType===9?e:e.ownerDocument}function bv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ev(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Tv(e,n,a,o){return a=Kl(a).createElement(e),a[zn]=o,a[Zn]=n,di(a,e,n),Jt(a),a}function Jh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $h=null;function AS(){var e=window.event;return e&&e.type==="popstate"?e===$h?!1:($h=e,!0):($h=null,!1)}var tp=typeof setTimeout=="function"?setTimeout:void 0,RS=typeof clearTimeout=="function"?clearTimeout:void 0,Av=typeof Promise=="function"?Promise:void 0,Rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:tp,wS=typeof queueMicrotask=="function"?queueMicrotask:typeof Av<"u"?function(e){return Av.resolve(null).then(e).catch(CS)}:tp;function CS(e){setTimeout(function(){throw e})}function Js(e){return e==="head"}function wv(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),ko(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")lp(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,lp(a);for(var f=a.firstChild;f;){var T=f.nextSibling,B=f.nodeName;f[Kt]||B==="SCRIPT"||B==="STYLE"||B==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=T}}else a==="body"&&lp(e.ownerDocument.body);a=u}while(a);ko(n)}function Cv(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Dv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Nv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function DS(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function ep(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return DS(n,a,e)}function NS(e){return e.documentElement.clientHeight}function LS(e){this.addEventListener("load",e),this.addEventListener("error",e)}function US(e,n,a,o,u,f,T,B,J){var pt=n.nodeType===9?n:n.ownerDocument;try{var wt=pt.startViewTransition({update:function(){var ut=pt.defaultView,Et=ut.navigation&&ut.navigation.transition,ie=pt.fonts.status;o();var me=[];if(ie==="loaded"&&(NS(pt),pt.fonts.status==="loading"&&me.push(pt.fonts.ready)),ie=me.length,e!==null)for(var Ge=e.suspenseyImages,dt=0,rt=0;rt<Ge.length;rt++){var yt=Ge[rt];if(!yt.complete){var It=yt.getBoundingClientRect();if(0<It.bottom&&0<It.right&&It.top<ut.innerHeight&&It.left<ut.innerWidth){if(dt+=Jv(yt),dt>ku){me.length=ie;break}yt=new Promise(LS.bind(yt)),me.push(yt)}}}if(0<me.length)return ut=Promise.race([Promise.all(me),new Promise(function(he){return setTimeout(he,500)})]).then(u,u),(Et?Promise.allSettled([Et.finished,ut]):ut).then(f,f);if(u(),Et)return Et.finished.then(f,f);f()},types:a});pt.__reactViewTransition=wt;var zt=[];return wt.ready.then(function(){for(var ut=pt.documentElement.getAnimations({subtree:!0}),Et=0;Et<ut.length;Et++){var ie=ut[Et],me=ie.effect,Ge=me.pseudoElement;if(Ge!=null&&Ge.startsWith("::view-transition")){zt.push(ie),ie=me.getKeyframes();for(var dt=Ge=void 0,rt=!0,yt=0;yt<ie.length;yt++){var It=ie[yt],he=It.width;if(Ge===void 0)Ge=he;else if(Ge!==he){rt=!1;break}if(he=It.height,dt===void 0)dt=he;else if(dt!==he){rt=!1;break}delete It.width,delete It.height,It.transform==="none"&&delete It.transform}rt&&Ge!==void 0&&dt!==void 0&&(me.setKeyframes(ie),rt=getComputedStyle(me.target,me.pseudoElement),rt.width!==Ge||rt.height!==dt)&&(rt=ie[0],rt.width=Ge,rt.height=dt,rt=ie[ie.length-1],rt.width=Ge,rt.height=dt,me.setKeyframes(ie))}}T()},function(ut){pt.__reactViewTransition===wt&&(pt.__reactViewTransition=null);try{if(typeof ut=="object"&&ut!==null)switch(ut.name){case"InvalidStateError":(ut.message==="View transition was skipped because document visibility state is hidden."||ut.message==="Skipping view transition because document visibility state has become hidden."||ut.message==="Skipping view transition because viewport size changed."||ut.message==="Transition was aborted because of invalid state")&&(ut=null)}ut!==null&&J(ut)}finally{o(),u(),T()}}),wt.finished.finally(function(){for(var ut=0;ut<zt.length;ut++)zt[ut].cancel();pt.__reactViewTransition===wt&&(pt.__reactViewTransition=null),B()}),wt}catch{return o(),u(),T(),null}}function jr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}jr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:x({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},jr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[u])}return o},jr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Lv(e){return{name:e,group:new jr("group",e),imagePair:new jr("image-pair",e),old:new jr("old",e),new:new jr("new",e)}}function Zi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Zi.prototype.addEventListener=function(e,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ov(f,e,n,a)===-1){var T=this,B=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(B=function(J){T.removeEventListener(e,n,a),typeof n=="function"?n.call(this,J):n.handleEvent(J)}),o!==null&&(u=T.removeEventListener.bind(T,e,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=zo(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:B,cleanup:u}),g(this._fragmentFiber.child,!1,OS,e,B,o)}this._eventListeners=f}};function OS(e,n,a,o){return y(e).addEventListener(n,a,o),!1}Zi.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=Ov(o,e,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var f=u.cleanup;u=zo(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,PS,e,a,u),o.splice(n,1),f!==null&&f()}};function PS(e,n,a,o){return y(e).removeEventListener(n,a,o),!1}function zo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Uv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ov(e,n,a,o){if(e.length===0)return-1;o=Uv(o);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&Uv(f.optionsOrUseCapture)===o)return u}return-1}Zi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];o.addEventListener(f.type,f.attachedListener,zo(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],o.removeEventListener(f.type,f.attachedListener,zo(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Zi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Pv,e,void 0,void 0)};function Pv(e,n){return e.tag===6?!1:(e=y(e),YS(e,n))}Zi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,np,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Pv(n[a],e);a--);};function np(e,n){return n.push(e),!1}Zi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=y(e),e=Kl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,IS,e,void 0,void 0))};function IS(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Zi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,zS,e,void 0,void 0)};function zS(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}Zi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,BS,e,void 0,void 0);for(var a=n=0;a<Ra.length;a++){var o=Ra[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Ra[n++]=o}Ra.length=n}};function BS(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var Ra=[],ip=!1;function FS(e,n,a){Ra.push({fragmentInstance:e,observer:n,instance:a}),ip||(ip=!0,jS(function(){ip=!1;var o=Ra;Ra=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}Zi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,HS,e,void 0,void 0),e};function HS(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}Zi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},Zi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,np,a,void 0,void 0);var o=y(n);if(a.length===0){if(a=o,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=S(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var T=n.compareDocumentPosition(e),B=u.compareDocumentPosition(e),J=T&Node.DOCUMENT_POSITION_CONTAINED_BY||B&Node.DOCUMENT_POSITION_CONTAINED_BY;return B=o&&f&&T&Node.DOCUMENT_POSITION_FOLLOWING&&B&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&u===e||J||B?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:T,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GS(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GS(e,n,a,o,u){var f=$t(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=D(a,f,C),n===null?n=!1:(g(n,!0,N,f,a),f=b,b=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=D(o,f,C),n===null?n=!1:(g(n,!0,A,f,o),f=b,R=b=null,n=f!==null)),n):!1}function Iv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Zi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,np,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=S(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=y(o),Iv(e,a);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=y(u),Iv(u,a)):y(u).scrollIntoView(e),o+=a?-1:1}};function VS(e,n){return e=y(e),zv(e,n),!1}function zv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Bv(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.addEventListener(u.type,u.attachedListener,zo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var T=0,B=0;B<Ra.length;B++){var J=Ra[B];(J.fragmentInstance!==n||J.observer!==f||J.instance!==e)&&(Ra[T++]=J)}Ra.length=T,f.observe(e)}),zv(e,n))}function kS(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.removeEventListener(u.type,u.attachedListener,zo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?FS(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ap(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ap(a),Qt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function WS(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Kt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=pa(e.nextSibling),e===null)break}return null}function XS(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=pa(e.nextSibling),e===null))return null;return e}function Fv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=pa(e.nextSibling),e===null))return null;return e}function sp(e){return e.data==="$?"||e.data==="$~"}function rp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function pa(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var op=null;function Hv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return pa(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Gv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function YS(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function jS(e){Rv(function(){Rv(function(n){return e(n)})})}function Vv(e,n,a){switch(n=Kl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function kv(e,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&_n(e,n,o,null,bS,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Li&&(e.onclick=null),Qt(e)}function lp(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Qt(e)}var ma=new Map,Wv=new Set;function Ql(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ms=Ot.d;Ot.d={f:ZS,r:KS,D:QS,C:JS,L:$S,m:tb,X:nb,S:eb,M:ib};function ZS(){var e=Ms.f(),n=Ou();return e||n}function KS(e){var n=fe(e);n!==null&&n.tag===5&&n.type==="form"?qg(n):Ms.r(e)}var Bo=typeof document>"u"?null:document;function Xv(e,n,a){var o=Bo;if(o&&typeof n=="string"&&n){var u=Ti(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Wv.has(u)||(Wv.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),di(n,"link",e),Jt(n),o.head.appendChild(n)))}}function QS(e){Ms.D(e),Xv("dns-prefetch",e,null)}function JS(e,n){Ms.C(e,n),Xv("preconnect",e,n)}function $S(e,n,a){Ms.L(e,n,a);var o=Bo;if(o&&e&&n){var u='link[rel="preload"][as="'+Ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ti(a.imageSizes)+'"]')):u+='[href="'+Ti(e)+'"]';var f=u;switch(n){case"style":f=Fo(e);break;case"script":f=Ho(e)}if(!(ma.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ma.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Jl(f))||n==="script"&&o.querySelector($l(f))))){var T=o.createElement("link");di(T,"link",e),n==="style"&&(T[le]=!0,T.onload=T.onerror=function(){ge(T)}),Jt(T),o.head.appendChild(T)}}}function tb(e,n){Ms.m(e,n);var a=Bo;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ti(o)+'"][href="'+Ti(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Ho(e)}if(!ma.has(f)&&(e=x({rel:"modulepreload",href:e},n),ma.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($l(f)))return}o=a.createElement("link"),di(o,"link",e),Jt(o),a.head.appendChild(o)}}}function eb(e,n,a){Ms.S(e,n,a);var o=Bo;if(o&&e){var u=De(o).hoistableStyles,f=Fo(e);n=n||"default";var T=u.get(f);if(!T){var B={loading:0,preload:null};if(T=o.querySelector(Jl(f)))B.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ma.get(f))&&cp(e,a);var J=T=o.createElement("link");Jt(J),di(J,"link",e),J._p=new Promise(function(pt,wt){J.onload=pt,J.onerror=wt}),J.addEventListener("load",function(){B.loading|=1}),J.addEventListener("error",function(){B.loading|=2}),B.loading|=4,Gu(T,n,o)}T={type:"stylesheet",instance:T,count:1,state:B},u.set(f,T)}}}function nb(e,n){Ms.X(e,n);var a=Bo;if(a&&e){var o=De(a).hoistableScripts,u=Ho(e),f=o.get(u);f||(f=a.querySelector($l(u)),f||(e=x({src:e,async:!0},n),(n=ma.get(u))&&up(e,n),f=a.createElement("script"),Jt(f),di(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function ib(e,n){Ms.M(e,n);var a=Bo;if(a&&e){var o=De(a).hoistableScripts,u=Ho(e),f=o.get(u);f||(f=a.querySelector($l(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=ma.get(u))&&up(e,n),f=a.createElement("script"),Jt(f),di(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function qv(e,n,a,o){var u=(u=Vt.current)?Ql(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Fo(a.href),n=De(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Fo(a.href);var f=De(u).hoistableStyles,T=f.get(e);if(T||(u=u.ownerDocument||u,T={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,T),(f=u.querySelector(Jl(e)))?f._p||(T.instance=f,T.state.loading=5):(f=ma.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ma.set(e,f)),ab(u,e,f,T.state))),n&&o===null)throw Error(s(528,""));return T}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ho(a),n=De(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Fo(e){return'href="'+Ti(e)+'"'}function Jl(e){return'link[rel="stylesheet"]['+e+"]"}function Yv(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function ab(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[le]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[le]=!0,n.onload=n.onerror=ge.bind(null,n),di(n,"link",a),Jt(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Ho(e){return'[src="'+Ti(e)+'"]'}function $l(e){return"script[async]"+e}function jv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Ti(a.href)+'"]');if(o)return n.instance=o,Jt(o),o;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Jt(o),di(o,"style",u),Gu(o,a.precedence,e),n.instance=o;case"stylesheet":u=Fo(a.href);var f=e.querySelector(Jl(u));if(f)return n.state.loading|=4,n.instance=f,Jt(f),f;o=Yv(a),(u=ma.get(u))&&cp(o,u),f=(e.ownerDocument||e).createElement("link"),Jt(f);var T=f;return T._p=new Promise(function(B,J){T.onload=B,T.onerror=J}),di(f,"link",o),n.state.loading|=4,Gu(f,a.precedence,e),n.instance=f;case"script":return f=Ho(a.src),(u=e.querySelector($l(f)))?(n.instance=u,Jt(u),u):(o=a,(u=ma.get(f))&&(o=x({},a),up(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Jt(u),di(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Gu(o,a.precedence,e));return n.instance}function Gu(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,T=0;T<o.length;T++){var B=o[T];if(B.dataset.precedence===n)f=B;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function cp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function up(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Vu=null;function Zv(e,n,a){if(Vu===null){var o=new Map,u=Vu=new Map;u.set(a,o)}else u=Vu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Kt]||f[zn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var T=f.getAttribute(n)||"";T=e+T;var B=o.get(T);B?B.push(f):o.set(T,[f])}}return o}function fp(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function sb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Kv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Qv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Jv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $v(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Jv(n),e.suspenseyImages.push(n)),e=lb.bind(e),n.decode().then(e,e))}function rb(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Fo(o.href),f=n.querySelector(Jl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=tc.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Jt(f);return}f=n.ownerDocument||n,o=Yv(o),(u=ma.get(u))&&cp(o,u),f=f.createElement("link"),Jt(f);var T=f;T._p=new Promise(function(B,J){T.onload=B,T.onerror=J}),di(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=tc.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var ku=0;function ob(e,n){return e.stylesheets&&e.count===0&&Xu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&ku===0&&(ku=62500*TS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>ku?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function tx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function tc(){this.count--,tx(this)}function lb(){this.imgCount--,tx(this)}var Wu=null;function Xu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Wu=new Map,n.forEach(cb,e),Wu=null,tc.call(e))}function cb(e,n){if(!(n.state.loading&4)){var a=Wu.get(e);if(a)var o=a.get(null);else{a=new Map,Wu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var T=u[f];(T.nodeName==="LINK"||T.getAttribute("media")!=="not all")&&(a.set(T.dataset.precedence,T),o=T)}o&&a.set(null,o)}u=n.instance,T=u.getAttribute("data-precedence"),f=a.get(T)||o,f===o&&a.set(null,u),a.set(T,u),this.count++,o=tc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Go={$$typeof:X,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function ub(e,n,a,o,u,f,T,B,J){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gi(0),this.hiddenUpdates=gi(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=T,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=J,this.transitionTypes=null,this.incompleteTransitions=new Map}function ex(e,n,a,o,u,f,T,B,J,pt,wt,zt){return e=new ub(e,n,a,T,J,pt,wt,zt,B),n=1,f===!0&&(n|=24),f=Ui(3,null,null,n),e.current=f,f.stateNode=e,n=Ad(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Dd(f),e}function nx(e){return e?(e=ho,e):ho}function ix(e,n,a,o,u,f){u=nx(u),o.context===null?o.context=u:o.pendingContext=u,o=Hs(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Gs(e,o,n),a!==null&&(zi(a,e,n),Nl(a,e,n))}function ax(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function dp(e,n){ax(e,n),(e=e.alternate)&&ax(e,n)}function sx(e){if(e.tag===13||e.tag===31){var n=Nr(e,67108864);n!==null&&zi(n,e,67108864),dp(e,67108864)}}function rx(e){if(e.tag===13||e.tag===31){var n=ji();n=Ba(n);var a=Nr(e,n);a!==null&&zi(a,e,n),dp(e,n)}}var Vo=!0;function fb(e,n,a,o){var u=At.T;At.T=null;var f=Ot.p;try{Ot.p=2,hp(e,n,a,o)}finally{Ot.p=f,At.T=u}}function db(e,n,a,o){var u=At.T;At.T=null;var f=Ot.p;try{Ot.p=8,hp(e,n,a,o)}finally{Ot.p=f,At.T=u}}function hp(e,n,a,o){if(Vo){var u=pp(o);if(u===null)jh(e,n,o,qu,a),lx(e,o);else if(pb(u,e,n,a,o))o.stopPropagation();else if(lx(e,o),n&4&&-1<hb.indexOf(e)){for(;u!==null;){var f=fe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var T=Ni(f.pendingLanes);if(T!==0){var B=f;for(B.pendingLanes|=2,B.entangledLanes|=2;T;){var J=1<<31-oe(T);B.entanglements[1]|=J,T&=~J}Qa(f),(un&6)===0&&(Nu=mt()+500,Yl(0))}}break;case 31:case 13:B=Nr(f,2),B!==null&&zi(B,f,2),Ou(),dp(f,2)}if(f=pp(o),f===null&&jh(e,n,o,qu,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else jh(e,n,o,null,a)}}function pp(e){return e=Gi(e),mp(e)}var qu=null;function mp(e){if(qu=null,e=$t(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return qu=e,null}function ox(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case Ht:return 2;case q:return 8;case Dt:case Tt:return 32;case qt:return 268435456;default:return 32}default:return 32}}var gp=!1,$s=null,tr=null,er=null,ec=new Map,nc=new Map,nr=[],hb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lx(e,n){switch(e){case"focusin":case"focusout":$s=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":ec.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nc.delete(n.pointerId)}}function ic(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=fe(n),n!==null&&sx(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function pb(e,n,a,o,u){switch(n){case"focusin":return $s=ic($s,e,n,a,o,u),!0;case"dragenter":return tr=ic(tr,e,n,a,o,u),!0;case"mouseover":return er=ic(er,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return ec.set(f,ic(ec.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,nc.set(f,ic(nc.get(f)||null,e,n,a,o,u)),!0}return!1}function cx(e){var n=$t(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Hi(e.priority,function(){rx(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Hi(e.priority,function(){rx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=pp(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);wr=o,a.target.dispatchEvent(o),wr=null}else return n=fe(a),n!==null&&sx(n),e.blockedOn=a,!1;n.shift()}return!0}function ux(e,n,a){Yu(e)&&a.delete(n)}function mb(){gp=!1,$s!==null&&Yu($s)&&($s=null),tr!==null&&Yu(tr)&&(tr=null),er!==null&&Yu(er)&&(er=null),ec.forEach(ux),nc.forEach(ux)}function ju(e,n){e.blockedOn===n&&(e.blockedOn=null,gp||(gp=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,mb)))}var Zu=null;function fx(e){Zu!==e&&(Zu=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Zu===e&&(Zu=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(mp(o||a)===null)continue;break}var f=fe(a);f!==null&&(e.splice(n,3),n-=3,Qd(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function ko(e){function n(J){return ju(J,e)}$s!==null&&ju($s,e),tr!==null&&ju(tr,e),er!==null&&ju(er,e),ec.forEach(n),nc.forEach(n);for(var a=0;a<nr.length;a++){var o=nr[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<nr.length&&(a=nr[0],a.blockedOn===null);)cx(a),a.blockedOn===null&&nr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],T=u[Zn]||null;if(typeof f=="function")T||fx(a);else if(T){var B=null;if(f&&f.hasAttribute("formAction")){if(u=f,T=f[Zn]||null)B=T.formAction;else if(mp(u)!==null)continue}else B=T.action;typeof B=="function"?a[o+1]=B:(a.splice(o,3),o-=3),fx(a)}}}function dx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(T){return u=T})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function _p(e){this._internalRoot=e}Ku.prototype.render=_p.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=ji();ix(a,o,e,n,null,null)},Ku.prototype.unmount=_p.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ix(e.current,2,null,e,null,null),Ou(),n[H]=null}};function Ku(e){this._internalRoot=e}Ku.prototype.unstable_scheduleHydration=function(e){if(e){var n=br();e={blockedOn:null,target:e,priority:n};for(var a=0;a<nr.length&&n!==0&&n<nr[a].priority;a++);nr.splice(a,0,e),a===0&&cx(e)}};var hx=t.version;if(hx!=="19.3.1")throw Error(s(527,hx,"19.3.1"));Ot.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var gb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{ne=Qu.inject(gb),pe=Qu}catch{}}return sc.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=n_,f=i_,T=a_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(T=n.onRecoverableError)),n=ex(e,1,!1,null,null,a,o,null,u,f,T,dx),e[H]=n.current,Yh(e),new _p(n)},sc.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=n_,T=i_,B=a_,J=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(T=a.onCaughtError),a.onRecoverableError!==void 0&&(B=a.onRecoverableError),a.formState!==void 0&&(J=a.formState)),n=ex(e,1,!0,n,a??null,o,u,J,f,T,B,dx),n.context=nx(null),a=n.current,o=ji(),o=Ba(o),u=Hs(o),u.callback=null,Gs(a,u,o),a=o,n.current.lanes=a,Si(n,a),Qa(n),e[H]=n.current,Yh(e),new Ku(n)},sc.version="19.3.1",sc}var bx;function Rb(){if(bx)return Mp.exports;bx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Mp.exports=Ab(),Mp.exports}var wb=Rb();const Cb=P1(wb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Nb=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),Ex=r=>{const t=Nb(r);return t.charAt(0).toUpperCase()+t.slice(1)},I1=(...r)=>r.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),Lb=r=>{for(const t in r)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ub={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=ye.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},m)=>ye.createElement("svg",{ref:m,...Ub,width:t,height:t,stroke:r,strokeWidth:s?Number(i)*24/Number(t):i,className:I1("lucide",l),...!c&&!Lb(h)&&{"aria-hidden":"true"},...h},[...d.map(([p,v])=>ye.createElement(p,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=(r,t)=>{const i=ye.forwardRef(({className:s,...l},c)=>ye.createElement(Ob,{ref:c,iconNode:t,className:I1(`lucide-${Db(Ex(r))}`,`lucide-${r}`,s),...l}));return i.displayName=Ex(r),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Ib=Ln("book-open",Pb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],Bb=Ln("building-2",zb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Hb=Ln("check",Fb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Vb=Ln("chevron-left",Gb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Wb=Ln("chevron-right",kb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],qb=Ln("clock",Xb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],jb=Ln("cloud",Yb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Kb=Ln("compass",Zb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Jb=Ln("copy",Qb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],t2=Ln("download",$b);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]],n2=Ln("git-fork",e2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],a2=Ln("globe",i2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],r2=Ln("image-plus",s2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],l2=Ln("layers",o2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],u2=Ln("map-pin",c2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],d2=Ln("mountain",f2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],p2=Ln("network",h2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],g2=Ln("pause",m2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],v2=Ln("play",_2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],M2=Ln("search",x2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],S2=Ln("shield-alert",y2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],E2=Ln("sparkles",b2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],A2=Ln("swords",T2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],w2=Ln("user-check",R2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],D2=Ln("users",C2);function z1(r,t){const i=new Map;for(let h=0;h<r.length;h++)i.set(r[h].node_id,[]);for(let h=0;h<r.length;h++){const m=r[h],p=i.get(m.node_id),v=m.connected_nodes||[];for(let g=0;g<v.length;g++){const _=v[g],M=Math.max(.5,Number(_.travel_hours)||4);p.push({to:_.target_id,hours:M});const S=i.get(_.target_id);S&&!S.some(L=>L.to===m.node_id)&&S.push({to:m.node_id,hours:M})}}const s=new Map;for(let h=0;h<r.length;h++)s.set(r[h].node_id,1/0);if(!s.has(t))return s;s.set(t,0);const l=[[0,t]],c=h=>{l.push(h);let m=l.length-1;for(;m>0;){const p=m-1>>1;if(l[p][0]<=l[m][0])break;const v=l[p];l[p]=l[m],l[m]=v,m=p}},d=()=>{if(l.length===0)return;const h=l[0],m=l.pop();if(l.length>0){l[0]=m;let p=0;const v=l.length;for(;;){let g=p;const _=p*2+1,M=p*2+2;if(_<v&&l[_][0]<l[g][0]&&(g=_),M<v&&l[M][0]<l[g][0]&&(g=M),g===p)break;const S=l[p];l[p]=l[g],l[g]=S,p=g}}return h};for(;l.length>0;){const h=d(),[m,p]=h;if(m>(s.get(p)??1/0))continue;const v=i.get(p)||[];for(let g=0;g<v.length;g++){const _=v[g],M=m+_.hours;M<(s.get(_.to)??1/0)&&(s.set(_.to,M),c([M,_.to]))}}return s}function B1(r,t,i,s){var A,C,D,x;const l=r.timeline,c=Math.max(0,Math.min(l.length-1,t)),d=((A=l[c])==null?void 0:A.tick_id)||"T1",h=Math.max(0,c-1),m=((C=r.map_nodes[0])==null?void 0:C.node_id)||"LOC_1",p=new Set(r.map_nodes.map(E=>E.node_id)),v=(E,I)=>{var W,z;const U=E.trajectory_plan||[],O=(W=l[I])==null?void 0:W.tick_id,G=U.find(X=>X.tick_id===O);if(G)return G;for(let X=I;X>=0;X--){const k=(z=l[X])==null?void 0:z.tick_id,Z=U.find(Y=>Y.tick_id===k);if(Z)return Z}return U[0]||{tick_id:d,location:E.current_location||m,action:"驻留原地"}},g=r.characters.find(E=>E.char_id===i)||r.characters.find(E=>E.role_tier==="protagonist")||r.characters[0],_=g?v(g,c):null,M=_&&p.has(_.location)?_.location:m,S=z1(r.map_nodes,M),L=new Map,y=new Map;for(let E=0;E<r.map_nodes.length;E++)y.set(r.map_nodes[E].node_id,[]);for(const E of r.characters){const I=v(E,c),U=v(E,h),O=p.has(I.location)?I.location:p.has(E.current_location)?E.current_location:m,G=p.has(U.location)?U.location:O,W=I.status_override||E.status||"awakened",z=S.get(O)??1/0;let X="isolated";O===M?X="colocated":z<=s&&(X="reachable");const k={character:E,locationId:O,prevLocationId:G,action:I.action||"按既有目标行动",mood:I.mood||"",status:W,distanceHoursFromProtagonist:z,isolationZone:X};L.set(E.char_id,k),(D=y.get(O))==null||D.push(k)}const b=new Map;for(const E of r.relationships)b.set(`${E.source_id}__${E.target_id}`,E),b.set(`${E.target_id}__${E.source_id}`,E);const R=new Map(r.map_nodes.map(E=>[E.node_id,E])),N=[];for(const[E,I]of y.entries()){const U=I.filter(z=>z.status!=="deceased");if(U.length<2)continue;let O=35,G=null;for(let z=0;z<U.length;z++)for(let X=z+1;X<U.length;X++){const k=b.get(`${U[z].character.char_id}__${U[X].character.char_id}`);if(k){const Z=Math.round(k.objective_layer.conflict_potential*.6+k.subjective_layer.asymmetry_score*.4);Z>O&&(O=Z,G=k)}}const W=((x=R.get(E))==null?void 0:x.name)||E;(O>=60||E===M)&&N.push({title:`${W} · 轨迹交汇 (${U.length}人在场)`,location_id:E,involved_chars:U.slice(0,8).map(z=>z.character.char_id),drama_score:O,event_type:O>=75?"conflict":"encounter",description:G?`同节点汇聚触发【${G.objective_layer.relation_type}】张力：${G.objective_layer.truth_summary}`:`${U.slice(0,4).map(z=>z.character.name).join("、")}在同一地标相遇。`})}return N.sort((E,I)=>I.drama_score-E.drama_score),{tickId:d,protagonistLocationId:M,hoursFromProtagonist:S,charStates:L,nodeOccupants:y,autoCollisions:N.slice(0,12)}}function F1(r,t,i){var c,d;let s=r.subjective_layer.source_perception,l=r.subjective_layer.target_perception;for(let h=0;h<=i&&h<t.length;h++){const m=t[h].tick_id;(c=r.subjective_layer.source_perception_by_tick)!=null&&c[m]&&(s=r.subjective_layer.source_perception_by_tick[m]),(d=r.subjective_layer.target_perception_by_tick)!=null&&d[m]&&(l=r.subjective_layer.target_perception_by_tick[m])}return{sourcePerception:s,targetPerception:l}}function N2(r,t,i,s,l){const c=B1(r,t,s,l),d=r.timeline[t],h=r.map_nodes.find(_=>_.node_id===i)||r.map_nodes[0],m=(c.nodeOccupants.get(h.node_id)||[]).filter(_=>_.status!=="deceased"),p=new Set(m.map(_=>_.character.char_id)),v=r.relationships.filter(_=>p.has(_.source_id)&&p.has(_.target_id)).map(_=>{var b,R;const{sourcePerception:M,targetPerception:S}=F1(_,r.timeline,t),L=((b=r.characters.find(N=>N.char_id===_.source_id))==null?void 0:b.name)||_.source_id,y=((R=r.characters.find(N=>N.char_id===_.target_id))==null?void 0:R.name)||_.target_id;return{pair:`${L} → ${y}`,objective_truth:`${_.objective_layer.relation_type}（${_.objective_layer.truth_summary}）`,source_thinks:M,target_thinks:S,asymmetry_score:_.subjective_layer.asymmetry_score}}),g=Array.from(c.charStates.values()).filter(_=>_.locationId!==h.node_id).length;return{_hook_note:"【预留写小说接口数据包】仅包含当前碰撞地标与在场角色的双层认知差，远端无关角色已被物理空间隔离自动屏蔽",world_title:r.meta.title,tick:{id:d==null?void 0:d.tick_id,label:d==null?void 0:d.label,time_span:d==null?void 0:d.time_span},scene_location:{node_id:h.node_id,name:h.name,super_domain:h.super_domain,province:h.province_name,ruling_faction:h.ruling_faction,tier_level:h.tier_level,environment:h.description,active_resources:h.active_resources},present_characters:m.map(_=>({name:_.character.name,role_tier:_.character.role_tier,faction:_.character.faction,power_level:_.character.power_level,core_desire:_.character.core_desire,current_action:_.action,mood:_.mood})),dual_layer_tension_matrix:v,spatial_isolation_audit:{total_world_characters:r.characters.length,present_in_scene:m.length,filtered_out_by_distance:g,context_compression_ratio:`${Math.round(g/Math.max(1,r.characters.length)*100)}% 远端角色已物理隔离`}}}function L2(r,t,i,s){const l=i*s,c=new Float32Array(l),d=new Float32Array(l),h=new Uint8Array(l),m=new Uint8Array(l),p=new Uint8Array(l),v=new Float32Array(l),g=[];let _=r.seed>>>0||2654435769;const M=()=>(_=Math.imul(_,1664525)+1013904223>>>0,_/4294967296),S=new Float32Array(12),L=new Float32Array(12),y=new Float32Array(12);for(let _t=0;_t<12;_t++)S[_t]=(M()-.5)*89.7,L[_t]=(M()-.5)*89.7,y[_t]=(M()-.5)*89.7;const b=r.seed>>>0^2246822507,R=(_t,Vt,jt)=>{let Ft=Math.imul(_t,374761393)^Math.imul(Vt,668265263)^Math.imul(jt,1442695041)^b;return Ft=Math.imul(Ft^Ft>>>13,1274126177),((Ft^Ft>>>16)>>>0)/4294967296},N=(_t,Vt,jt)=>{const Ft=Math.floor(_t),Q=Math.floor(Vt),Yt=Math.floor(jt),Wt=_t-Ft,Nt=Vt-Q,ft=jt-Yt,at=Wt*Wt*(3-2*Wt),et=Nt*Nt*(3-2*Nt),it=ft*ft*(3-2*ft),P=R(Ft,Q,Yt),w=R(Ft+1,Q,Yt),$=R(Ft,Q+1,Yt),lt=R(Ft+1,Q+1,Yt),ct=R(Ft,Q,Yt+1),Rt=R(Ft+1,Q,Yt+1),Ut=R(Ft,Q+1,Yt+1),mt=R(Ft+1,Q+1,Yt+1),Mt=P+(w-P)*at,Ht=$+(lt-$)*at,q=ct+(Rt-ct)*at,Dt=Ut+(mt-Ut)*at;return Mt+(Ht-Mt)*et+(q+(Dt-q)*et-(Mt+(Ht-Mt)*et))*it},A=(_t,Vt,jt,Ft,Q=0)=>{let Yt=0,Wt=.53,Nt=1;for(let ft=0;ft<Ft;ft++){const at=(Q+ft)%12;Yt+=Wt*N(_t*Nt+S[at],Vt*Nt+L[at],jt*Nt+y[at]),Nt*=2.08,Wt*=.5}return Yt},C=(_t,Vt,jt,Ft,Q=4)=>{let Yt=0,Wt=.56,Nt=1,ft=1;for(let at=0;at<Ft;at++){const et=(Q+at)%12;let it=1-Math.abs(N(_t*Nt+S[et],Vt*Nt+L[et],jt*Nt+y[et])*2-1);it=it*it*ft,ft=Math.max(.22,Math.min(1,it*1.85)),Yt+=it*Wt,Nt*=2.15,Wt*=.48}return Yt},D=Math.max(128,i>>1),x=Math.max(64,s>>1),E=new Float32Array(D*x),I=new Float32Array(D*x),U=new Float32Array(D*x),O=-112+(M()-.5)*32,G=134+(M()-.5)*30;for(let _t=0;_t<x;_t++){const Vt=90-(_t+.5)*180/x,jt=Vt*Math.PI/180,Ft=Math.cos(jt),Q=Math.sin(jt),Yt=Vt<-62?Math.max(0,(Vt+72)/10):Vt>74?Math.max(.2,(86-Vt)/12):1;for(let Wt=0;Wt<D;Wt++){const Nt=(Wt+.5)*360/D-180,ft=Nt*Math.PI/180,at=Ft*Math.cos(ft),et=Q,it=-Ft*Math.sin(ft),P=A(at*1.85,et*1.85,it*1.85,3,0)-.5,w=A(at*1.85+6.7,et*1.85-4.2,it*1.85+3.9,3,2)-.5,$=A(at*1.85-5.1,et*1.85+5.8,it*1.85-3.3,3,5)-.5,lt=at+P*.72,ct=et+w*.72,Rt=it+$*.72,Ut=A(lt*1.95,ct*1.95,Rt*1.95,5,1),mt=C(lt*5.4,ct*5.4,Rt*5.4,3,8),Mt=Math.hypot((Nt-2+P*55)/64,(Vt-16+w*42)/48),Ht=Math.max(-.22,.24-Mt*.34),q=Math.exp(-Math.pow(((Nt-84-P*18+540)%360-180)/22,2))*.44,Dt=Math.hypot(((Nt-O+P*38+540)%360-180)/36,(Vt-8+w*30)/58),Tt=Math.max(-.22,.22-Dt*.34),qt=Math.hypot(((Nt-G+P*32+540)%360-180)/36,(Vt+26+w*22)/28),Xt=Math.max(-.22,.19-qt*.36),Zt=Math.max(Ht,Tt,Xt)-q;let ne=(Ut-.485)*1.18+Zt;ne>-.14&&ne<.02&&mt>.66&&(ne+=(mt-.66)*.55),ne=ne*Yt-(1-Yt)*.42;const pe=C(lt*2.8+8.3,ct*2.8-4.1,Rt*2.8+2.7,3,3),kt=Math.pow(Math.max(0,pe-.36)/.64,1.55),oe=_t*D+Wt;E[oe]=ne,I[oe]=kt,U[oe]=P*22+w*18}}const W=(_t,Vt,jt)=>{const Ft=(Vt+.5)/i*D-.5,Q=Math.max(0,Math.min(x-1.001,(jt+.5)/s*x-.5)),Yt=(Math.floor(Ft)%D+D)%D,Wt=(Yt+1)%D,Nt=Math.floor(Q),ft=Math.min(x-1,Nt+1),at=Ft-Math.floor(Ft),et=Q-Nt,it=_t[Nt*D+Yt]*(1-at)+_t[Nt*D+Wt]*at,P=_t[ft*D+Yt]*(1-at)+_t[ft*D+Wt]*at;return it*(1-et)+P*et},z=new Float32Array(l);for(let _t=0;_t<s;_t++){const jt=(90-(_t+.5)*180/s)*Math.PI/180,Ft=Math.cos(jt),Q=Math.sin(jt);for(let Yt=0;Yt<i;Yt++){const Nt=((Yt+.5)*360/i-180)*Math.PI/180,ft=Ft*Math.cos(Nt),at=Q,et=-Ft*Math.sin(Nt),it=_t*i+Yt,P=W(E,Yt,_t),w=W(I,Yt,_t);z[it]=W(U,Yt,_t);const $=A(ft*14.5,at*14.5,et*14.5,3,6)-.5,lt=P+$*.14;if(lt>0){const ct=C(ft*11.2+$*.8,at*11.2,et*11.2+$*.8,3,4),Rt=C(ft*26,at*26,et*26,2,7),Ut=Math.min(.14,lt*.32),mt=Math.max(0,lt-.22)*.42,Mt=w*(.34+ct*.62)*Math.min(1,lt*5);let Ht=Ut+mt+Mt;const q=Math.max(0,Ht-.12)*(1-Rt)*.46;Ht=Math.max(.006,Ht-q),c[it]=Math.min(.96,Ht)}else{let ct=lt<-.09?-.09+(lt+.09)*1.45:lt*.85;if(ct<-.15){const Rt=w*.16+$*.04;ct=Math.min(-.05,ct+Rt)}c[it]=Math.max(-.88,ct)}}}const X=new Map(t.map(_t=>[_t.name,_t])),k=_t=>({x:Math.max(2,Math.min(i-3,Math.floor((148+_t.x/2e3*74)*i/360))),y:Math.max(2,Math.min(s-3,Math.floor((56+_t.y/1200*52)*s/180)))}),Z=r.genres.some(_t=>_t==="都市"||_t==="赛博"),Y=new Map;for(const _t of r.clues)Y.has(_t.place)||Y.set(_t.place,new Set),Y.get(_t.place).add(_t.kind);for(const _t of t){const Vt=Y.get(_t.name)??new Set;/(?:雪山|神山|剑峰|高峰|山脉|灵山|方寸山)/.test(_t.name)&&!Vt.has("island")&&Vt.add("mountain"),/(?:密林|森林|雨林|林海|毒瘴)/.test(_t.name)&&Vt.add("forest"),/(?:沙漠|戈壁|沙海|瀚海|荒漠)/.test(_t.name)&&Vt.add("desert"),/(?:大泽|仙湖|圣湖|天池|镜湖|青海)/.test(_t.name)&&Vt.add("lake"),/(?:裂渊|深渊|海眼|大峡谷|绝谷)/.test(_t.name)&&Vt.add("canyon"),/(?:仙岛|海岛|群岛)/.test(_t.name)&&Vt.add("island"),Y.set(_t.name,Vt)}const V=new Float32Array(l);for(const[_t,Vt]of Y.entries()){const jt=X.get(_t);if(!jt)continue;const Ft=k(jt),Q=(_t.charCodeAt(0)*37+(_t.charCodeAt(1)||13))%360*(Math.PI/180),Yt=Math.cos(Q),Wt=Math.sin(Q);if(!Vt.has("island")){const Nt=Math.max(7,Math.round(i/38));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<2||at>=s-2))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=at*i+it,w=(N(it*.16,at*.16,6.1)-.5)*.45,$=Math.max(0,1-Math.hypot(et,ft)/Nt+w);$>0&&c[P]<.08*$&&(c[P]=c[P]*(1-$)+.09*$)}}}if(Vt.has("island")){const Nt=Math.max(8,Math.round(i/34));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=at*i+it,w=Math.hypot(et,ft)/Nt;if(w>1)continue;const $=w+(N(it*.22,at*.22,3.7)-.5)*.28;if($<.28)c[P]=Math.max(c[P],.36*(1-$/.28)+.08);else if($<.9){const lt=Math.sin(($-.28)/.62*Math.PI);c[P]=Math.min(c[P],-.15*lt-.02)}}}}if(Vt.has("coast")){const Nt=Math.max(6,Math.round(i/42));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=2;et<=Nt*1.4;et++){const it=(Ft.x+et+i)%i,P=Math.max(0,1-Math.hypot(et-Nt*.5,ft)/Nt);P>.15&&(c[at*i+it]=Math.min(c[at*i+it],-.09*P))}}}if(Vt.has("mountain")){const Nt=Math.max(8,Math.round(i/30));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=Math.sin((et*Yt+ft*Wt)*.18)*(Nt*.16),w=(et*Yt+ft*Wt)/(Nt*1.05),$=(-et*Wt+ft*Yt+P)/(Nt*.46),lt=Math.hypot(w,$);if(lt>=1.15)continue;const ct=C(it*.15,at*.15,5.1,3,4),Rt=Math.max(0,1-lt),Ut=(.38+.36*ct)*Rt*Rt+.2*Math.pow(Rt,3),mt=at*i+it;c[mt]=Math.min(.95,Math.max(.06,c[mt])+Ut)}}}if(Vt.has("basin")){const Nt=Math.max(6,Math.round(i/42));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=Math.max(0,1-Math.hypot(et,ft)/Nt);if(P>0){const w=at*i+it;c[w]=c[w]*(1-P*.75)+.07*(P*.75)}}}}if(Vt.has("canyon")){const Nt=Math.max(6,Math.round(i/48));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=(et*Yt+ft*Wt)/Nt,w=(-et*Wt+ft*Yt+Math.sin(P*4.2)*1.5)/(Nt*.25),$=Math.exp(-w*w*2.2)*Math.max(0,1-Math.abs(P));if($>.05){const lt=at*i+it;c[lt]=Math.max(.015,c[lt]*(1-$*.75))}}}}if(Vt.has("lake")){const Nt=Math.max(4,Math.round(i/78));for(let ft=-Nt;ft<=Nt;ft++){const at=Ft.y+ft;if(!(at<1||at>=s-1))for(let et=-Nt;et<=Nt;et++){const it=(Ft.x+et+i)%i,P=(N(it*.32,at*.32,9.2)-.5)*.48;if(Math.hypot(et*.85,ft*1.15)/Nt+P<.76&&(et!==0||ft!==0)){const w=at*i+it;c[w]>0&&(h[w]=1,c[w]=Math.max(.02,c[w]*.65))}}}}if(Vt.has("forest")||Vt.has("desert")){const Nt=Vt.has("forest")?.52:-.58,ft=Math.max(10,Math.round(i/22));for(let at=-ft;at<=ft;at++){const et=Ft.y+at;if(!(et<1||et>=s-1))for(let it=-ft;it<=ft;it++){const P=(Ft.x+it+i)%i,w=(A(P*.08,et*.08,2.4,2,1)-.5)*.55,$=Math.max(0,Math.min(1,1-Math.hypot(it,at)/ft+w));if($>0){const lt=$*$*(3-2*$);V[et*i+P]+=Nt*lt}}}}}const j=t.map(k),nt=new Set;for(let _t=0;_t<t.length;_t++){const Vt=j[_t];nt.add(Vt.y*i+Vt.x);for(let jt=-1;jt<=1;jt++)for(let Ft=-1;Ft<=1;Ft++){const Q=Math.max(0,Math.min(s-1,Vt.y+jt))*i+(Vt.x+Ft+i)%i;c[Q]=Math.max(.048,c[Q]),h[Q]=0}if(Z){const jt=Math.max(2,Math.round(i/170));for(let Ft=-jt;Ft<=jt;Ft++)for(let Q=-jt;Q<=jt;Q++)Math.hypot(Q,Ft)<=jt+.4&&(m[Math.max(0,Math.min(s-1,Vt.y+Ft))*i+(Vt.x+Q+i)%i]=1)}}const ht=new Uint8Array(l),Lt=new Int32Array(l),F=Math.floor(s/2)*i;let tt=F;for(let _t=F+1;_t<F+i;_t++)c[_t]<c[tt]&&(tt=_t);c[tt]>-.05&&(c[tt]=-.45);let St=0;const gt=_t=>{_t<0||_t>=l||c[_t]>0||ht[_t]||(ht[_t]=1,Lt[St++]=_t)};gt(tt);for(let _t=0;_t<St;_t++){const Vt=Lt[_t],jt=Vt%i;gt(jt===0?Vt+i-1:Vt-1),gt(jt===i-1?Vt-i+1:Vt+1),gt(Vt-i),gt(Vt+i)}for(let _t=0;_t<l;_t++)c[_t]<=0&&!ht[_t]&&(c[_t]=.035,h[_t]=1);const vt=new Float32Array(l),Bt=Array.from({length:64},()=>[]);for(let _t=0;_t<l;_t++)c[_t]>.01&&(Bt[Math.min(63,Math.max(0,Math.floor(c[_t]*63)))].push(_t),vt[_t]=c[_t]>.38?2.6:c[_t]>.18?1.1:.35);const Pt=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(let _t=63;_t>=0;_t--){const Vt=Bt[_t];for(let jt=0;jt<Vt.length;jt++){const Ft=Vt[jt],Q=Ft%i,Yt=Ft/i|0;if(Yt<=1||Yt>=s-2)continue;let Wt=-1,Nt=c[Ft];for(let ft=0;ft<8;ft++){const at=(Q+Pt[ft][0]+i)%i,it=(Yt+Pt[ft][1])*i+at;c[it]<Nt&&!nt.has(it)&&(Nt=c[it],Wt=it)}Wt>=0?vt[Wt]+=vt[Ft]:vt[Ft]>32&&!nt.has(Ft)&&c[Ft]<.42&&(h[Ft]=1)}}const At=new Set(r.clues.filter(_t=>_t.kind==="outlet").map(_t=>_t.place));for(const _t of At){const Vt=X.get(_t);if(!Vt)continue;const jt=k(Vt);let Ft=[],Q=!1,Yt=jt.y+1;const Wt=M()*Math.PI*2;for(let it=jt.x;it<i-1;it++){const P=jt.y+1+Math.round(2.5*Math.sin((it-jt.x)*.08+Wt)-2.5*Math.sin(Wt));let w=Yt,$=1e9;for(const ct of[Yt-1,Yt,Yt+1]){if(ct<2||ct>=s-2)continue;const Rt=ct*i+it;if(nt.has(Rt))continue;const Ut=c[Rt]*3.2+Math.abs(ct-P)*.08;Ut<$&&($=Ut,w=ct)}if(nt.has(w*i+it))break;Yt=w;const lt=Yt*i+it;if(ht[lt]){Q=!0;break}Ft.push(lt)}if(!Q){Ft=[],Yt=jt.y+1;for(let it=jt.x;it>1;it--){const P=Yt*i+it;if(nt.has(P))if(!nt.has((Yt+1)*i+it))Yt=Yt+1;else break;const w=Yt*i+it;if(ht[w]){Q=!0;break}Ft.push(w)}}if(!Q){g.push(_t+" 的水路未能接到海面");continue}for(let it=0;it<Ft.length;it++){const P=Ft[it],w=it/Math.max(1,Ft.length);c[P]=-(.012+.055*w),p[P]=1,w>.7&&P+i<l&&!nt.has(P+i)&&(c[P+i]=Math.min(c[P+i],-.018),p[P+i]=1)}const Nt=Ft[Ft.length-1]??jt.y*i+jt.x,ft=Nt%i,at=Nt/i|0,et=Math.max(5,Math.round(i/64));for(let it=-et;it<=et;it++){const P=at+it;if(!(P<1||P>=s-1))for(let w=-2;w<=et*1.5;w++){const $=(ft+w+i)%i,lt=P*i+$;(ht[lt]||p[lt])&&(v[lt]=Math.max(v[lt],Math.max(0,1-Math.hypot(w*.75,it)/et)))}}}const Ot=new Float32Array(l),se=new Float32Array(l);for(let _t=0;_t<i;_t++){const Vt=i-1-_t,jt=(Vt+1)%i;for(let Yt=0;Yt<s;Yt++){const Wt=Yt*i+Vt;if(ht[Wt]||c[Wt]<=0||h[Wt])Ot[Wt]=1;else{const Nt=Ot[Yt*i+jt],ft=Ot[Math.max(0,Yt-1)*i+jt],at=Ot[Math.min(s-1,Yt+1)*i+jt],et=Nt*.6+(ft+at)*.2,it=Math.max(0,c[Wt]-Math.max(0,c[Yt*i+jt])),P=512/i;Ot[Wt]=Math.max(.04,et-.0055*P-it*1.45-(c[Wt]>.38?.024*P:0))}}const Ft=_t,Q=(Ft-1+i)%i;for(let Yt=0;Yt<s;Yt++){const Wt=Yt*i+Ft;if(ht[Wt]||c[Wt]<=0||h[Wt])se[Wt]=1;else{const Nt=se[Yt*i+Q],ft=se[Math.max(0,Yt-1)*i+Q],at=se[Math.min(s-1,Yt+1)*i+Q],et=Nt*.6+(ft+at)*.2,it=Math.max(0,c[Wt]-Math.max(0,c[Yt*i+Q])),P=512/i;se[Wt]=Math.max(.04,et-.0055*P-it*1.45-(c[Wt]>.38?.024*P:0))}}}const te=new Float32Array(l);for(let _t=0;_t<s;_t++){const Vt=90-(_t+.5)*180/s;for(let jt=0;jt<i;jt++){const Ft=_t*i+jt,Q=Math.max(0,Math.abs(Vt+z[Ft]*.65)),Yt=Math.max(0,Math.min(1,(Q-22)/22)),Wt=Yt*Yt*(3-2*Yt),Nt=Ot[Ft]*(1-Wt)+se[Ft]*Wt,ft=Math.exp(-Math.pow(Q/15,2))*.34,at=Math.exp(-Math.pow((Q-25)/10.5,2))*.34,et=Math.exp(-Math.pow((Q-50)/16,2))*.22,it=Math.min(.24,vt[Ft]*.01),P=Nt*.72+.22+ft+et-at+it+V[Ft];te[Ft]=Math.max(.02,Math.min(1,P))}}const Fe=new Float32Array(l),_e=Math.max(2,Math.round(i/180));for(let _t=0;_t<s;_t++){const Vt=_t*i;for(let jt=0;jt<i;jt++){let Ft=0;for(let Q=-_e;Q<=_e;Q++)Ft+=te[Vt+(jt+Q+i)%i];Fe[Vt+jt]=Ft/(_e*2+1)}}for(let _t=0;_t<s;_t++)for(let Vt=0;Vt<i;Vt++){let jt=0;for(let Ft=-_e;Ft<=_e;Ft++)jt+=Fe[Math.max(0,Math.min(s-1,_t+Ft))*i+Vt];d[_t*i+Vt]=jt/(_e*2+1)}const Ae=new Uint8ClampedArray(l*4),ve=40,Ze=(_t,Vt,jt)=>{const Ft=Math.max(0,Math.min(1,jt));return[_t[0]+(Vt[0]-_t[0])*Ft,_t[1]+(Vt[1]-_t[1])*Ft,_t[2]+(Vt[2]-_t[2])*Ft]};for(let _t=0;_t<s;_t++){const Vt=90-(_t+.5)*180/s,jt=Math.abs(Vt),Ft=Math.max(0,1-Math.pow(jt/78,1.45)),Q=Math.max(0,_t-1),Yt=Math.min(s-1,_t+1);for(let Wt=0;Wt<i;Wt++){const Nt=_t*i+Wt,ft=c[Nt],at=Wt===0?i-1:Wt-1,et=Wt===i-1?0:Wt+1,it=(c[_t*i+et]-c[_t*i+at])*(i/512),P=(c[Yt*i+Wt]-c[Q*i+Wt])*(s/256),w=Math.hypot(it,P),$=(-it*.72-P*.55)*3.2,lt=ft<=0?1+Math.max(-.07,Math.min(.07,$*.32)):.96+Math.max(-.24,Math.min(.2,$));let ct=0,Rt=0,Ut=0;if(ft<=0)if(p[Nt]){const Mt=v[Nt]*.55;ct=40+Mt*80,Rt=108+Mt*30,Ut=148-Mt*28}else{const Mt=Math.exp(ft*12),Ht=Math.max(0,Math.min(1,(-ft-.16)*1.7));if(ct=32+Mt*46-Ht*10,Rt=78+Mt*68-Ht*20,Ut=158+Mt*52-Ht*26,v[Nt]>.01){const q=Math.min(.76,v[Nt]*.76);ct=ct*(1-q)+148*q,Rt=Rt*(1-q)+136*q,Ut=Ut*(1-q)+108*q}}else if(h[Nt])ct=30,Rt=114,Ut=148;else if(vt[Nt]>=ve&&ft<.44&&!nt.has(Nt))ct=40,Rt=104,Ut=140;else if(m[Nt]){const Mt=(N(Wt*.7,_t*.7,4.1)-.5)*18;ct=126+Mt,Rt=130+Mt,Ut=136+Mt}else{const Mt=d[Nt],Ht=(N(Wt*.35,_t*.35,1.9)-.5)*14,q=.44+Ft*.32,Dt=w>.065&&ft>.22;let Tt;if(Mt<.24?Tt=Ze([226,198,166],[194,164,128],Mt/.24):Mt<.42?Tt=Ze([194,164,128],[134,134,92],(Mt-.24)/.18):Mt<.66?Tt=Ze([134,134,92],[72,108,68],(Mt-.42)/.24):Tt=Ze([72,108,68],[38,78,48],(Mt-.66)/.34),ft>.28){const ne=Math.min(.85,(ft-.28)*2.1);Tt=Ze(Tt,[132,118,104],ne)}if(jt>78&&w<.08)Tt=[226,235,243];else if(ft>q&&!Dt){const ne=Math.min(1,(ft-q)*8);Tt=Ze([126,118,110],[242,246,250],ne)}else Dt&&(Tt=Ze(Tt,[106,98,92],Math.min(.9,(w-.065)*12)));const qt=Tt[0]+Ht*.75,Xt=Tt[1]+Ht*.7,Zt=Tt[2]+Ht*.55;if(ft<.018){const ne=Math.max(0,Math.min(1,ft/.018)),pe=ne*ne*(3-2*ne);ct=74*(1-pe)+qt*pe,Rt=138*(1-pe)+Xt*pe,Ut=188*(1-pe)+Zt*pe}else ct=qt,Rt=Xt,Ut=Zt}const mt=Nt*4;Ae[mt]=Math.max(0,Math.min(255,Math.round(ct*lt))),Ae[mt+1]=Math.max(0,Math.min(255,Math.round(Rt*lt))),Ae[mt+2]=Math.max(0,Math.min(255,Math.round(Ut*lt))),Ae[mt+3]=255}}return{height:c,pixels:Ae,issues:g,channels:p}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Km="187",U2=0,Tx=1,O2=2,Uf=1,P2=2,gc=3,yr=0,yi=1,ta=2,sl=0,vc=1,rl=2,Ax=3,Rx=4,I2=5,al=100,z2=101,B2=102,F2=103,H2=104,G2=200,V2=201,k2=202,W2=203,H1=204,G1=205,X2=206,q2=207,Y2=208,j2=209,Z2=210,K2=211,Q2=212,J2=213,$2=214,rm=0,om=1,lm=2,bc=3,cm=4,um=5,fm=6,dm=7,V1=0,tE=1,eE=2,Rs=0,k1=1,W1=2,X1=3,q1=4,Y1=5,j1=6,Z1=7,K1=300,cl=301,Ec=302,Ep=303,Tp=304,Pa=1e3,na=1001,hm=1002,pi=1003,nE=1004,Ju=1005,si=1006,Ap=1007,ia=1008,ea=1009,Q1=1010,J1=1011,Tc=1012,Qm=1013,ns=1014,Ua=1015,is=1016,Jm=1017,$m=1018,ul=1020,$1=35902,tM=35899,eM=1021,nM=1022,Bi=1023,Sr=1026,_r=1027,t0=1028,e0=1029,eo=1030,n0=1031,i0=1033,Of=33776,Pf=33777,If=33778,zf=33779,pm=35840,mm=35841,gm=35842,_m=35843,vm=36196,xm=37492,Mm=37496,ym=37488,Sm=37489,Vf=37490,bm=37491,Em=37808,Tm=37809,Am=37810,Rm=37811,wm=37812,Cm=37813,Dm=37814,Nm=37815,Lm=37816,Um=37817,Om=37818,Pm=37819,Im=37820,zm=37821,Bm=36492,Fm=36494,Hm=36495,Gm=36283,Vm=36284,kf=36285,km=36286,iE=3200,Wm=0,aE=1,mr="",Mi="srgb",Wf="srgb-linear",Xf="linear",vn="srgb",Rp=7680,sE=519,rE=512,oE=513,lE=514,iM=515,cE=516,uE=517,aM=518,sM=519,fE=35044,dE=35048,wx="300 es",Oa=2e3,Ac=2001;function hE(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Rc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pE(){const r=Rc("canvas");return r.style.display="block",r}const Cx={};function Dx(...r){const t="THREE."+r.shift();console.log(t,...r)}function rM(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function we(...r){r=rM(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...r)}}function fn(...r){r=rM(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...r)}}function Bf(...r){const t=r.join(" ");t in Cx||(Cx[t]=!0,we(...r))}function mE(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const gE={[rm]:rm,[lm]:fm,[cm]:cm,[bc]:um,[om]:om,[fm]:lm,[dm]:dm,[um]:bc};class no{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nx=1234567;const xc=Math.PI/180,wc=180/Math.PI;function ml(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(vi[r&255]+vi[r>>8&255]+vi[r>>16&255]+vi[r>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[i&63|128]+vi[i>>8&255]+"-"+vi[i>>16&255]+vi[i>>24&255]+vi[s&255]+vi[s>>8&255]+vi[s>>16&255]+vi[s>>24&255]).toLowerCase()}function je(r,t,i){return Math.max(t,Math.min(i,r))}function a0(r,t){return(r%t+t)%t}function _E(r,t,i,s,l){return s+(r-t)*(l-s)/(i-t)}function vE(r,t,i){return r!==t?(i-r)/(t-r):0}function Mc(r,t,i){return(1-i)*r+i*t}function xE(r,t,i,s){return Mc(r,t,1-Math.exp(-i*s))}function ME(r,t=1){return t-Math.abs(a0(r,t*2)-t)}function yE(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*(3-2*r))}function SE(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*r*(r*(r*6-15)+10))}function bE(r,t){return r+Math.floor(Math.random()*(t-r+1))}function EE(r,t){return r+Math.random()*(t-r)}function TE(r){return r*(.5-Math.random())}function AE(r){r!==void 0&&(Nx=r);let t=Nx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function RE(r){return r*xc}function wE(r){return r*wc}function CE(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function DE(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function oM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function NE(r,t,i,s,l){const c=Math.cos,d=Math.sin,h=c(i/2),m=d(i/2),p=c((t+s)/2),v=d((t+s)/2),g=c((t-s)/2),_=d((t-s)/2),M=c((s-t)/2),S=d((s-t)/2);switch(l){case"XYX":r.set(h*v,m*g,m*_,h*p);break;case"YZY":r.set(m*_,h*v,m*g,h*p);break;case"ZXZ":r.set(m*g,m*_,h*v,h*p);break;case"XZX":r.set(h*v,m*S,m*M,h*p);break;case"YXY":r.set(m*M,h*v,m*S,h*p);break;case"ZYZ":r.set(m*S,m*M,h*v,h*p);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function s0(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lM(r,t){if(t.constructor===Float32Array)return r;const i=s0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function cM(r,t){if(t.constructor===Float32Array)return r;const i=s0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const on={DEG2RAD:xc,RAD2DEG:wc,generateUUID:ml,clamp:je,euclideanModulo:a0,mapLinear:_E,inverseLerp:vE,lerp:Mc,damp:xE,pingpong:ME,smoothstep:yE,smootherstep:SE,randInt:bE,randFloat:EE,randFloatSpread:TE,seededRandom:AE,degToRad:RE,radToDeg:wE,isPowerOfTwo:CE,ceilPowerOfTwo:DE,floorPowerOfTwo:oM,setQuaternionFromProperEuler:NE,normalize:cM,denormalize:lM},_0=class _0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=je(this.x,t.x,i.x),this.y=je(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=je(this.x,t,i),this.y=je(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(je(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(je(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*s-d*l+t.x,this.y=c*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_0.prototype.isVector2=!0;let ke=_0;class va{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,d,h){let m=s[l+0],p=s[l+1],v=s[l+2],g=s[l+3],_=c[d+0],M=c[d+1],S=c[d+2],L=c[d+3];if(g!==L||m!==_||p!==M||v!==S){let y=m*_+p*M+v*S+g*L;y<0&&(_=-_,M=-M,S=-S,L=-L,y=-y);let b=1-h;if(y<.9995){const R=Math.acos(y),N=Math.sin(R);b=Math.sin(b*R)/N,h=Math.sin(h*R)/N,m=m*b+_*h,p=p*b+M*h,v=v*b+S*h,g=g*b+L*h}else{m=m*b+_*h,p=p*b+M*h,v=v*b+S*h,g=g*b+L*h;const R=1/Math.sqrt(m*m+p*p+v*v+g*g);m*=R,p*=R,v*=R,g*=R}}t[i]=m,t[i+1]=p,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,d){const h=s[l],m=s[l+1],p=s[l+2],v=s[l+3],g=c[d],_=c[d+1],M=c[d+2],S=c[d+3];return t[i]=h*S+v*g+m*M-p*_,t[i+1]=m*S+v*_+p*g-h*M,t[i+2]=p*S+v*M+h*_-m*g,t[i+3]=v*S-h*g-m*_-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,m=Math.sin,p=h(s/2),v=h(l/2),g=h(c/2),_=m(s/2),M=m(l/2),S=m(c/2);switch(d){case"XYZ":this._x=_*v*g+p*M*S,this._y=p*M*g-_*v*S,this._z=p*v*S+_*M*g,this._w=p*v*g-_*M*S;break;case"YXZ":this._x=_*v*g+p*M*S,this._y=p*M*g-_*v*S,this._z=p*v*S-_*M*g,this._w=p*v*g+_*M*S;break;case"ZXY":this._x=_*v*g-p*M*S,this._y=p*M*g+_*v*S,this._z=p*v*S+_*M*g,this._w=p*v*g-_*M*S;break;case"ZYX":this._x=_*v*g-p*M*S,this._y=p*M*g+_*v*S,this._z=p*v*S-_*M*g,this._w=p*v*g+_*M*S;break;case"YZX":this._x=_*v*g+p*M*S,this._y=p*M*g+_*v*S,this._z=p*v*S-_*M*g,this._w=p*v*g-_*M*S;break;case"XZY":this._x=_*v*g-p*M*S,this._y=p*M*g-_*v*S,this._z=p*v*S+_*M*g,this._w=p*v*g+_*M*S;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],p=i[2],v=i[6],g=i[10],_=s+h+g;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(v-m)*M,this._y=(c-p)*M,this._z=(d-l)*M}else if(s>h&&s>g){const M=2*Math.sqrt(1+s-h-g);this._w=(v-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+p)/M}else if(h>g){const M=2*Math.sqrt(1+h-s-g);this._w=(c-p)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+g-s-h);this._w=(d-l)/M,this._x=(c+p)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,d=t._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+d*h+l*p-c*m,this._y=l*v+d*m+c*h-s*p,this._z=c*v+d*p+s*m-l*h,this._w=d*v-s*h-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,c=-c,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const v0=class v0{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Lx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Lx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,d=t.y,h=t.z,m=t.w,p=2*(d*l-h*s),v=2*(h*i-c*l),g=2*(c*s-d*i);return this.x=i+m*p+d*g-h*v,this.y=s+m*v+h*p-c*g,this.z=l+m*g+c*v-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=je(this.x,t.x,i.x),this.y=je(this.y,t.y,i.y),this.z=je(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=je(this.x,t,i),this.y=je(this.y,t,i),this.z=je(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(je(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-s*m,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return wp.copy(this).projectOnVector(t),this.sub(wp)}reflect(t){return this.sub(wp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(je(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};v0.prototype.isVector3=!0;let ot=v0;const wp=new ot,Lx=new va,x0=class x0{constructor(t,i,s,l,c,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,m,p)}set(t,i,s,l,c,d,h,m,p){const v=this.elements;return v[0]=t,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],v=s[4],g=s[7],_=s[2],M=s[5],S=s[8],L=l[0],y=l[3],b=l[6],R=l[1],N=l[4],A=l[7],C=l[2],D=l[5],x=l[8];return c[0]=d*L+h*R+m*C,c[3]=d*y+h*N+m*D,c[6]=d*b+h*A+m*x,c[1]=p*L+v*R+g*C,c[4]=p*y+v*N+g*D,c[7]=p*b+v*A+g*x,c[2]=_*L+M*R+S*C,c[5]=_*y+M*N+S*D,c[8]=_*b+M*A+S*x,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],v=t[8];return i*d*v-i*h*p-s*c*v+s*h*m+l*c*p-l*d*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],v=t[8],g=v*d-h*p,_=h*m-v*c,M=p*c-d*m,S=i*g+s*_+l*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/S;return t[0]=g*L,t[1]=(l*p-v*s)*L,t[2]=(h*s-l*d)*L,t[3]=_*L,t[4]=(v*i-l*m)*L,t[5]=(l*c-h*i)*L,t[6]=M*L,t[7]=(s*m-p*i)*L,t[8]=(d*i-s*c)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,d,h){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*d+p*h)+d+t,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(t,i){return Bf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cp.makeScale(t,i)),this}rotate(t){return Bf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cp.makeRotation(-t)),this}translate(t,i){return Bf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};x0.prototype.isMatrix3=!0;let Be=x0;const Cp=new Be,Ux=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ox=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LE(){const r={enabled:!0,workingColorSpace:Wf,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===vn&&(l.r=ws(l.r),l.g=ws(l.g),l.b=ws(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===vn&&(l.r=ol(l.r),l.g=ol(l.g),l.b=ol(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===mr?Xf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Wf]:{primaries:t,whitePoint:s,transfer:Xf,toXYZ:Ux,fromXYZ:Ox,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:s,transfer:vn,toXYZ:Ux,fromXYZ:Ox,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),r}const an=LE();function ws(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ol(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Wo;class UE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Wo===void 0&&(Wo=Rc("canvas")),Wo.width=t.width,Wo.height=t.height;const l=Wo.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Wo}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Rc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=ws(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ws(i[s]/255)*255):i[s]=ws(i[s]);return{data:i,width:t.width,height:t.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let OE=0;class r0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=ml(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Dp(l[d].image)):c.push(Dp(l[d]))}else c=Dp(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Dp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?UE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}let PE=0;const Np=new ot;class ri extends no{constructor(t=ri.DEFAULT_IMAGE,i=ri.DEFAULT_MAPPING,s=na,l=na,c=si,d=ia,h=Bi,m=ea,p=ri.DEFAULT_ANISOTROPY,v=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=ml(),this.name="",this.source=new r0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Np).x}get height(){return this.source.getSize(Np).y}get depth(){return this.source.getSize(Np).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){we(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){we(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==K1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case hm:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case hm:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=K1;ri.DEFAULT_ANISOTROPY=1;const M0=class M0{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,p=m[0],v=m[4],g=m[8],_=m[1],M=m[5],S=m[9],L=m[2],y=m[6],b=m[10];if(Math.abs(v-_)<.01&&Math.abs(g-L)<.01&&Math.abs(S-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+L)<.1&&Math.abs(S+y)<.1&&Math.abs(p+M+b-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,A=(M+1)/2,C=(b+1)/2,D=(v+_)/4,x=(g+L)/4,E=(S+y)/4;return N>A&&N>C?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=D/s,c=x/s):A>C?A<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(A),s=D/l,c=E/l):C<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(C),s=x/c,l=E/c),this.set(s,l,c,i),this}let R=Math.sqrt((y-S)*(y-S)+(g-L)*(g-L)+(_-v)*(_-v));return Math.abs(R)<.001&&(R=1),this.x=(y-S)/R,this.y=(g-L)/R,this.z=(_-v)/R,this.w=Math.acos((p+M+b-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=je(this.x,t.x,i.x),this.y=je(this.y,t.y,i.y),this.z=je(this.z,t.z,i.z),this.w=je(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=je(this.x,t,i),this.y=je(this.y,t,i),this.z=je(this.z,t,i),this.w=je(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(je(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};M0.prototype.isVector4=!0;let In=M0;class IE extends no{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new In(0,0,t,i),this.scissorTest=!1,this.viewport=new In(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new ri({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new r0(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends IE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class uM extends ri{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zE extends ri{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Qf=class Qf{constructor(t,i,s,l,c,d,h,m,p,v,g,_,M,S,L,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,m,p,v,g,_,M,S,L,y)}set(t,i,s,l,c,d,h,m,p,v,g,_,M,S,L,y){const b=this.elements;return b[0]=t,b[4]=i,b[8]=s,b[12]=l,b[1]=c,b[5]=d,b[9]=h,b[13]=m,b[2]=p,b[6]=v,b[10]=g,b[14]=_,b[3]=M,b[7]=S,b[11]=L,b[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Xo.setFromMatrixColumn(t,0).length(),c=1/Xo.setFromMatrixColumn(t,1).length(),d=1/Xo.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const _=d*v,M=d*g,S=h*v,L=h*g;i[0]=m*v,i[4]=-m*g,i[8]=p,i[1]=M+S*p,i[5]=_-L*p,i[9]=-h*m,i[2]=L-_*p,i[6]=S+M*p,i[10]=d*m}else if(t.order==="YXZ"){const _=m*v,M=m*g,S=p*v,L=p*g;i[0]=_+L*h,i[4]=S*h-M,i[8]=d*p,i[1]=d*g,i[5]=d*v,i[9]=-h,i[2]=M*h-S,i[6]=L+_*h,i[10]=d*m}else if(t.order==="ZXY"){const _=m*v,M=m*g,S=p*v,L=p*g;i[0]=_-L*h,i[4]=-d*g,i[8]=S+M*h,i[1]=M+S*h,i[5]=d*v,i[9]=L-_*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const _=d*v,M=d*g,S=h*v,L=h*g;i[0]=m*v,i[4]=S*p-M,i[8]=_*p+L,i[1]=m*g,i[5]=L*p+_,i[9]=M*p-S,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const _=d*m,M=d*p,S=h*m,L=h*p;i[0]=m*v,i[4]=L-_*g,i[8]=S*g+M,i[1]=g,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=M*g+S,i[10]=_-L*g}else if(t.order==="XZY"){const _=d*m,M=d*p,S=h*m,L=h*p;i[0]=m*v,i[4]=-g,i[8]=p*v,i[1]=_*g+L,i[5]=d*v,i[9]=M*g-S,i[2]=S*g-M,i[6]=h*v,i[10]=L*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(BE,t,FE)}lookAt(t,i,s){const l=this.elements;return Ki.subVectors(t,i),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),ar.crossVectors(s,Ki),ar.lengthSq()===0&&(Math.abs(s.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),ar.crossVectors(s,Ki)),ar.normalize(),$u.crossVectors(Ki,ar),l[0]=ar.x,l[4]=$u.x,l[8]=Ki.x,l[1]=ar.y,l[5]=$u.y,l[9]=Ki.y,l[2]=ar.z,l[6]=$u.z,l[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],v=s[1],g=s[5],_=s[9],M=s[13],S=s[2],L=s[6],y=s[10],b=s[14],R=s[3],N=s[7],A=s[11],C=s[15],D=l[0],x=l[4],E=l[8],I=l[12],U=l[1],O=l[5],G=l[9],W=l[13],z=l[2],X=l[6],k=l[10],Z=l[14],Y=l[3],V=l[7],j=l[11],nt=l[15];return c[0]=d*D+h*U+m*z+p*Y,c[4]=d*x+h*O+m*X+p*V,c[8]=d*E+h*G+m*k+p*j,c[12]=d*I+h*W+m*Z+p*nt,c[1]=v*D+g*U+_*z+M*Y,c[5]=v*x+g*O+_*X+M*V,c[9]=v*E+g*G+_*k+M*j,c[13]=v*I+g*W+_*Z+M*nt,c[2]=S*D+L*U+y*z+b*Y,c[6]=S*x+L*O+y*X+b*V,c[10]=S*E+L*G+y*k+b*j,c[14]=S*I+L*W+y*Z+b*nt,c[3]=R*D+N*U+A*z+C*Y,c[7]=R*x+N*O+A*X+C*V,c[11]=R*E+N*G+A*k+C*j,c[15]=R*I+N*W+A*Z+C*nt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],d=t[1],h=t[5],m=t[9],p=t[13],v=t[2],g=t[6],_=t[10],M=t[14],S=t[3],L=t[7],y=t[11],b=t[15],R=m*M-p*_,N=h*M-p*g,A=h*_-m*g,C=d*M-p*v,D=d*_-m*v,x=d*g-h*v;return i*(L*R-y*N+b*A)-s*(S*R-y*C+b*D)+l*(S*N-L*C+b*x)-c*(S*A-L*D+y*x)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],d=t[5],h=t[9],m=t[2],p=t[6],v=t[10];return i*(d*v-h*p)-s*(c*v-h*m)+l*(c*p-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],v=t[8],g=t[9],_=t[10],M=t[11],S=t[12],L=t[13],y=t[14],b=t[15],R=i*h-s*d,N=i*m-l*d,A=i*p-c*d,C=s*m-l*h,D=s*p-c*h,x=l*p-c*m,E=v*L-g*S,I=v*y-_*S,U=v*b-M*S,O=g*y-_*L,G=g*b-M*L,W=_*b-M*y,z=R*W-N*G+A*O+C*U-D*I+x*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/z;return t[0]=(h*W-m*G+p*O)*X,t[1]=(l*G-s*W-c*O)*X,t[2]=(L*x-y*D+b*C)*X,t[3]=(_*D-g*x-M*C)*X,t[4]=(m*U-d*W-p*I)*X,t[5]=(i*W-l*U+c*I)*X,t[6]=(y*A-S*x-b*N)*X,t[7]=(v*x-_*A+M*N)*X,t[8]=(d*G-h*U+p*E)*X,t[9]=(s*U-i*G-c*E)*X,t[10]=(S*D-L*A+b*R)*X,t[11]=(g*A-v*D-M*R)*X,t[12]=(h*I-d*O-m*E)*X,t[13]=(i*O-s*I+l*E)*X,t[14]=(L*N-S*C-y*R)*X,t[15]=(v*C-g*N+_*R)*X,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=t.x,h=t.y,m=t.z,p=c*d,v=c*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+s,v*m-l*d,0,p*m-l*h,v*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,d){return this.set(1,s,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,p=c+c,v=d+d,g=h+h,_=c*p,M=c*v,S=c*g,L=d*v,y=d*g,b=h*g,R=m*p,N=m*v,A=m*g,C=s.x,D=s.y,x=s.z;return l[0]=(1-(L+b))*C,l[1]=(M+A)*C,l[2]=(S-N)*C,l[3]=0,l[4]=(M-A)*D,l[5]=(1-(_+b))*D,l[6]=(y+R)*D,l[7]=0,l[8]=(S+N)*x,l[9]=(y-R)*x,l[10]=(1-(_+L))*x,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let d=Xo.set(l[0],l[1],l[2]).length();const h=Xo.set(l[4],l[5],l[6]).length(),m=Xo.set(l[8],l[9],l[10]).length();c<0&&(d=-d),wa.copy(this);const p=1/d,v=1/h,g=1/m;return wa.elements[0]*=p,wa.elements[1]*=p,wa.elements[2]*=p,wa.elements[4]*=v,wa.elements[5]*=v,wa.elements[6]*=v,wa.elements[8]*=g,wa.elements[9]*=g,wa.elements[10]*=g,i.setFromRotationMatrix(wa),s.x=d,s.y=h,s.z=m,this}makePerspective(t,i,s,l,c,d,h=Oa,m=!1){const p=this.elements,v=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),M=(s+l)/(s-l);let S,L;if(m)S=c/(d-c),L=d*c/(d-c);else if(h===Oa)S=-(d+c)/(d-c),L=-2*d*c/(d-c);else if(h===Ac)S=-d/(d-c),L=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=L,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,d,h=Oa,m=!1){const p=this.elements,v=2/(i-t),g=2/(s-l),_=-(i+t)/(i-t),M=-(s+l)/(s-l);let S,L;if(m)S=1/(d-c),L=d/(d-c);else if(h===Oa)S=-2/(d-c),L=-(d+c)/(d-c);else if(h===Ac)S=-1/(d-c),L=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=g,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=S,p[14]=L,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Qf.prototype.isMatrix4=!0;let Mn=Qf;const Xo=new ot,wa=new Mn,BE=new ot(0,0,0),FE=new ot(1,1,1),ar=new ot,$u=new ot,Ki=new ot,Px=new Mn,Ix=new va;class as{constructor(t=0,i=0,s=0,l=as.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],m=l[1],p=l[5],v=l[9],g=l[2],_=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-je(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(je(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-je(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(je(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Px.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Px,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ix.setFromEuler(this),this.setFromQuaternion(Ix,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}as.DEFAULT_ORDER="XYZ";class fM{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let HE=0;const zx=new ot,qo=new va,ys=new Mn,tf=new ot,rc=new ot,GE=new ot,VE=new va,Bx=new ot(1,0,0),Fx=new ot(0,1,0),Hx=new ot(0,0,1),Gx={type:"added"},kE={type:"removed"},Yo={type:"childadded",child:null},Lp={type:"childremoved",child:null};class kn extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const t=new ot,i=new as,s=new va,l=new ot(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Mn},normalMatrix:{value:new Be}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qo.setFromAxisAngle(t,i),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,i){return qo.setFromAxisAngle(t,i),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(Bx,t)}rotateY(t){return this.rotateOnAxis(Fx,t)}rotateZ(t){return this.rotateOnAxis(Hx,t)}translateOnAxis(t,i){return zx.copy(t).applyQuaternion(this.quaternion),this.position.add(zx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Bx,t)}translateY(t){return this.translateOnAxis(Fx,t)}translateZ(t){return this.translateOnAxis(Hx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?tf.copy(t):tf.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),rc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(rc,tf,this.up):ys.lookAt(tf,rc,this.up),this.quaternion.setFromRotationMatrix(ys),l&&(ys.extractRotation(l.matrixWorld),qo.setFromRotationMatrix(ys),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(fn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gx),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):fn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(kE),Lp.child=t,this.dispatchEvent(Lp),Lp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gx),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rc,t,GE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rc,VE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let d=0,h=c.length;d<h;d++)c[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const g=m[p];c(t.shapes,g)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),p=d(t.textures),v=d(t.images),g=d(t.shapes),_=d(t.skeletons),M=d(t.animations),S=d(t.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),S.length>0&&(s.nodes=S)}return s.object=l,s;function d(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kn.DEFAULT_UP=new ot(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class aa extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WE={type:"move"};class Up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new aa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new aa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new aa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const L of t.hand.values()){const y=i.getJointPose(L,s),b=this._getHandJoint(p,L);y!==null&&(b.matrix.fromArray(y.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=y.radius),b.visible=y!==null}const v=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],_=v.position.distanceTo(g.position),M=.02,S=.005;p.inputState.pinching&&_>M+S?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&_<=M-S&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(WE)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new aa;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const dM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ef={h:0,s:0,l:0};function Op(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class ae{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,an.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=an.workingColorSpace){return this.r=t,this.g=i,this.b=s,an.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=an.workingColorSpace){if(t=a0(t,1),i=je(i,0,1),s=je(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Op(d,c,t+1/3),this.g=Op(d,c,t),this.b=Op(d,c,t-1/3)}return an.colorSpaceToWorking(this,l),this}setStyle(t,i=Mi){function s(c){c!==void 0&&parseFloat(c)<1&&we("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:we("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);we("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Mi){const s=dM[t.toLowerCase()];return s!==void 0?this.setHex(s,i):we("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=ol(t.r),this.g=ol(t.g),this.b=ol(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return an.workingToColorSpace(xi.copy(this),t),Math.round(je(xi.r*255,0,255))*65536+Math.round(je(xi.g*255,0,255))*256+Math.round(je(xi.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=an.workingColorSpace){an.workingToColorSpace(xi.copy(this),i);const s=xi.r,l=xi.g,c=xi.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let m,p;const v=(h+d)/2;if(h===d)m=0,p=0;else{const g=d-h;switch(p=v<=.5?g/(d+h):g/(2-d-h),d){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return t.h=m,t.s=p,t.l=v,t}getRGB(t,i=an.workingColorSpace){return an.workingToColorSpace(xi.copy(this),i),t.r=xi.r,t.g=xi.g,t.b=xi.b,t}getStyle(t=Mi){an.workingToColorSpace(xi.copy(this),t);const i=xi.r,s=xi.g,l=xi.b;return t!==Mi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+i,sr.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(sr),t.getHSL(ef);const s=Mc(sr.h,ef.h,i),l=Mc(sr.s,ef.s,i),c=Mc(sr.l,ef.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xi=new ae;ae.NAMES=dM;class XE extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ca=new ot,Ss=new ot,Pp=new ot,bs=new ot,jo=new ot,Zo=new ot,Vx=new ot,Ip=new ot,zp=new ot,Bp=new ot,Fp=new In,Hp=new In,Gp=new In;class La{constructor(t=new ot,i=new ot,s=new ot){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ca.subVectors(t,i),l.cross(Ca);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ca.subVectors(l,i),Ss.subVectors(s,i),Pp.subVectors(t,i);const d=Ca.dot(Ca),h=Ca.dot(Ss),m=Ca.dot(Pp),p=Ss.dot(Ss),v=Ss.dot(Pp),g=d*p-h*h;if(g===0)return c.set(0,0,0),null;const _=1/g,M=(p*m-h*v)*_,S=(d*v-h*m)*_;return c.set(1-M-S,S,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,i,s,l,c,d,h,m){return this.getBarycoord(t,i,s,l,bs)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,bs.x),m.addScaledVector(d,bs.y),m.addScaledVector(h,bs.z),m)}static getInterpolatedAttribute(t,i,s,l,c,d){return Fp.setScalar(0),Hp.setScalar(0),Gp.setScalar(0),Fp.fromBufferAttribute(t,i),Hp.fromBufferAttribute(t,s),Gp.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Fp,c.x),d.addScaledVector(Hp,c.y),d.addScaledVector(Gp,c.z),d}static isFrontFacing(t,i,s,l){return Ca.subVectors(s,i),Ss.subVectors(t,i),Ca.cross(Ss).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ca.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Ca.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return La.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return La.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return La.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return La.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return La.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let d,h;jo.subVectors(l,s),Zo.subVectors(c,s),Ip.subVectors(t,s);const m=jo.dot(Ip),p=Zo.dot(Ip);if(m<=0&&p<=0)return i.copy(s);zp.subVectors(t,l);const v=jo.dot(zp),g=Zo.dot(zp);if(v>=0&&g<=v)return i.copy(l);const _=m*g-v*p;if(_<=0&&m>=0&&v<=0&&m-v>0)return d=m/(m-v),i.copy(s).addScaledVector(jo,d);Bp.subVectors(t,c);const M=jo.dot(Bp),S=Zo.dot(Bp);if(S>=0&&M<=S)return i.copy(c);const L=M*p-m*S;if(L<=0&&p>=0&&S<=0)return h=p/(p-S),i.copy(s).addScaledVector(Zo,h);const y=v*S-M*g;if(y<=0&&g-v>=0&&M-S>=0)return Vx.subVectors(c,l),h=(g-v)/(g-v+(M-S)),i.copy(l).addScaledVector(Vx,h);const b=1/(y+L+_);return d=L*b,h=_*b,i.copy(s).addScaledVector(jo,d).addScaledVector(Zo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class io{constructor(t=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Da.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Da.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Da.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Da):Da.fromBufferAttribute(c,d),Da.applyMatrix4(t.matrixWorld),this.expandByPoint(Da);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nf.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nf.copy(s.boundingBox)),nf.applyMatrix4(t.matrixWorld),this.union(nf)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Da),Da.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oc),af.subVectors(this.max,oc),Ko.subVectors(t.a,oc),Qo.subVectors(t.b,oc),Jo.subVectors(t.c,oc),rr.subVectors(Qo,Ko),or.subVectors(Jo,Qo),Zr.subVectors(Ko,Jo);let i=[0,-rr.z,rr.y,0,-or.z,or.y,0,-Zr.z,Zr.y,rr.z,0,-rr.x,or.z,0,-or.x,Zr.z,0,-Zr.x,-rr.y,rr.x,0,-or.y,or.x,0,-Zr.y,Zr.x,0];return!Vp(i,Ko,Qo,Jo,af)||(i=[1,0,0,0,1,0,0,0,1],!Vp(i,Ko,Qo,Jo,af))?!1:(sf.crossVectors(rr,or),i=[sf.x,sf.y,sf.z],Vp(i,Ko,Qo,Jo,af))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Da).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Da).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Es=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Da=new ot,nf=new io,Ko=new ot,Qo=new ot,Jo=new ot,rr=new ot,or=new ot,Zr=new ot,oc=new ot,af=new ot,sf=new ot,Kr=new ot;function Vp(r,t,i,s,l){for(let c=0,d=r.length-3;c<=d;c+=3){Kr.fromArray(r,c);const h=l.x*Math.abs(Kr.x)+l.y*Math.abs(Kr.y)+l.z*Math.abs(Kr.z),m=t.dot(Kr),p=i.dot(Kr),v=s.dot(Kr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const jn=new ot,rf=new ke;let qE=0;class Gn extends no{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=fE,this.updateRanges=[],this.gpuType=Ua,this.version=0,this._normalizationScale=t!==void 0?s0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)rf.fromBufferAttribute(this,i),rf.applyMatrix3(t),this.setXY(i,rf.x,rf.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)jn.fromBufferAttribute(this,i),jn.applyMatrix3(t),this.setXYZ(i,jn.x,jn.y,jn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)jn.fromBufferAttribute(this,i),jn.applyMatrix4(t),this.setXYZ(i,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)jn.fromBufferAttribute(this,i),jn.applyNormalMatrix(t),this.setXYZ(i,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)jn.fromBufferAttribute(this,i),jn.transformDirection(t),this.setXYZ(i,jn.x,jn.y,jn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):lM(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):cM(t,this.array)}}class hM extends Gn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class pM extends Gn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class ln extends Gn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const YE=new io,lc=new ot,kp=new ot;class ao{constructor(t=new ot,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):YE.setFromPoints(t).getCenter(s);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lc.subVectors(t,this.center);const i=lc.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(lc,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lc.copy(t.center).add(kp)),this.expandByPoint(lc.copy(t.center).sub(kp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let jE=0;const ga=new Mn,Wp=new kn,$o=new ot,Qi=new io,cc=new io,ai=new ot;class Nn extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hE(t)?pM:hM)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Be().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ga.makeRotationFromQuaternion(t),this.applyMatrix4(ga),this}rotateX(t){return ga.makeRotationX(t),this.applyMatrix4(ga),this}rotateY(t){return ga.makeRotationY(t),this.applyMatrix4(ga),this}rotateZ(t){return ga.makeRotationZ(t),this.applyMatrix4(ga),this}translate(t,i,s){return ga.makeTranslation(t,i,s),this.applyMatrix4(ga),this}scale(t,i,s){return ga.makeScale(t,i,s),this.applyMatrix4(ga),this}lookAt(t){return Wp.lookAt(t),Wp.updateMatrix(),this.applyMatrix4(Wp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new io);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Qi.setFromBufferAttribute(c),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Qi.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){const s=this.boundingSphere.center;if(Qi.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];cc.setFromBufferAttribute(h),this.morphTargetsRelative?(ai.addVectors(Qi.min,cc.min),Qi.expandByPoint(ai),ai.addVectors(Qi.max,cc.max),Qi.expandByPoint(ai)):(Qi.expandByPoint(cc.min),Qi.expandByPoint(cc.max))}Qi.getCenter(s);let l=0;for(let c=0,d=t.count;c<d;c++)ai.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(ai));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)ai.fromBufferAttribute(h,p),m&&($o.fromBufferAttribute(t,p),ai.add($o)),l=Math.max(l,s.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&fn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){fn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Gn(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(s.count);for(let I=0;I<s.count;I++)h[I]=new ot,m[I]=new ot;const v=new ot,g=new ot,_=new ot,M=new ke,S=new ke,L=new ke,y=new ot,b=new ot;function R(I,U,O){p[I]=p[U]=p[O]=1,v.fromBufferAttribute(s,I),g.fromBufferAttribute(s,U),_.fromBufferAttribute(s,O),M.fromBufferAttribute(c,I),S.fromBufferAttribute(c,U),L.fromBufferAttribute(c,O),g.sub(v),_.sub(v),S.sub(M),L.sub(M);const G=1/(S.x*L.y-L.x*S.y);isFinite(G)&&(y.copy(g).multiplyScalar(L.y).addScaledVector(_,-S.y).multiplyScalar(G),b.copy(_).multiplyScalar(S.x).addScaledVector(g,-L.x).multiplyScalar(G),h[I].add(y),h[U].add(y),h[O].add(y),m[I].add(b),m[U].add(b),m[O].add(b))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let I=0,U=N.length;I<U;++I){const O=N[I],G=O.start,W=O.count;for(let z=G,X=G+W;z<X;z+=3)R(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const A=new ot,C=new ot,D=new ot,x=new ot;function E(I){D.fromBufferAttribute(l,I),x.copy(D);const U=h[I];A.copy(U),A.sub(D.multiplyScalar(D.dot(U))).normalize(),C.crossVectors(x,U);const G=C.dot(m[I])<0?-1:1;d.setXYZW(I,A.x,A.y,A.z,G)}for(let I=0,U=s.count;I<U;++I)p[I]&&E(I);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Gn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const l=new ot,c=new ot,d=new ot,h=new ot,m=new ot,p=new ot,v=new ot,g=new ot;if(t)for(let _=0,M=t.count;_<M;_+=3){const S=t.getX(_+0),L=t.getX(_+1),y=t.getX(_+2);l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,y),v.subVectors(d,c),g.subVectors(l,c),v.cross(g),h.fromBufferAttribute(s,S),m.fromBufferAttribute(s,L),p.fromBufferAttribute(s,y),h.add(v),m.add(v),p.add(v),s.setXYZ(S,h.x,h.y,h.z),s.setXYZ(L,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let _=0,M=i.count;_<M;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,c),g.subVectors(l,c),v.cross(g),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)ai.fromBufferAttribute(t,i),ai.normalize(),t.setXYZ(i,ai.x,ai.y,ai.z)}toNonIndexed(){function t(h,m){const p=h.array,v=h.itemSize,g=h.normalized,_=new p.constructor(m.length*v);let M=0,S=0;for(let L=0,y=m.length;L<y;L++){h.isInterleavedBufferAttribute?M=m[L]*h.data.stride+h.offset:M=m[L]*v;for(let b=0;b<v;b++)_[S++]=p[M++]}return new Gn(_,v,g)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Nn,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=t(m,s);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let v=0,g=p.length;v<g;v++){const _=p[v],M=t(_,s);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let g=0,_=p.length;g<_;g++){const M=p[g];v.push(M.toJSON(t.data))}v.length>0&&(l[m]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=t.morphAttributes;for(const p in c){const v=[],g=c[p];for(let _=0,M=g.length;_<M;_++)v.push(g[_].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,v=d.length;p<v;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xp=new ot,ZE=new ot,KE=new Be;class dr{constructor(t=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Xp.subVectors(s,i).cross(ZE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Xp),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||KE.getNormalMatrix(t),l=this.coplanarPoint(Xp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let QE=0;class so extends no{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=ml(),this.name="",this.type="Material",this.blending=vc,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H1,this.blendDst=G1,this.blendEquation=al,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=bc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rp,this.stencilZFail=Rp,this.stencilZPass=Rp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){we(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){we(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new dr().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ke().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ts=new ot,qp=new ot,of=new ot,lf=new ot;class o0{constructor(t=new ot,i=new ot(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ts.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,i),Ts.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){qp.copy(t).add(i).multiplyScalar(.5),of.copy(i).sub(t).normalize(),lf.copy(this.origin).sub(qp);const c=t.distanceTo(i)*.5,d=-this.direction.dot(of),h=lf.dot(this.direction),m=-lf.dot(of),p=lf.lengthSq(),v=Math.abs(1-d*d);let g,_,M,S;if(v>0)if(g=d*m-h,_=d*h-m,S=c*v,g>=0)if(_>=-S)if(_<=S){const L=1/v;g*=L,_*=L,M=g*(g+d*_+2*h)+_*(d*g+_+2*m)+p}else _=c,g=Math.max(0,-(d*_+h)),M=-g*g+_*(_+2*m)+p;else _=-c,g=Math.max(0,-(d*_+h)),M=-g*g+_*(_+2*m)+p;else _<=-S?(g=Math.max(0,-(-d*c+h)),_=g>0?-c:Math.min(Math.max(-c,-m),c),M=-g*g+_*(_+2*m)+p):_<=S?(g=0,_=Math.min(Math.max(-c,-m),c),M=_*(_+2*m)+p):(g=Math.max(0,-(d*c+h)),_=g>0?c:Math.min(Math.max(-c,-m),c),M=-g*g+_*(_+2*m)+p);else _=d>0?-c:c,g=Math.max(0,-(d*_+h)),M=-g*g+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(qp).addScaledVector(of,_),M}intersectSphere(t,i){if(t.radius<0)return null;Ts.subVectors(t.center,this.origin);const s=Ts.dot(this.direction),l=Ts.dot(Ts)-s*s,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,d,h,m;const p=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return p>=0?(s=(t.min.x-_.x)*p,l=(t.max.x-_.x)*p):(s=(t.max.x-_.x)*p,l=(t.min.x-_.x)*p),v>=0?(c=(t.min.y-_.y)*v,d=(t.max.y-_.y)*v):(c=(t.max.y-_.y)*v,d=(t.min.y-_.y)*v),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),g>=0?(h=(t.min.z-_.z)*g,m=(t.max.z-_.z)*g):(h=(t.max.z-_.z)*g,m=(t.min.z-_.z)*g),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,i,s,l,c){const d=this.origin,h=this.direction,m=h.x,p=h.y,v=h.z,g=t.x-d.x,_=t.y-d.y,M=t.z-d.z,S=i.x-d.x,L=i.y-d.y,y=i.z-d.z,b=s.x-d.x,R=s.y-d.y,N=s.z-d.z,A=Math.abs(m),C=Math.abs(p),D=Math.abs(v);let x,E,I,U,O,G,W,z,X,k,Z,Y;if(A>=C&&A>=D?(I=m,G=g,X=S,Y=b,m>=0?(x=p,E=v,U=_,O=M,W=L,z=y,k=R,Z=N):(x=v,E=p,U=M,O=_,W=y,z=L,k=N,Z=R)):C>=D?(I=p,G=_,X=L,Y=R,p>=0?(x=v,E=m,U=M,O=g,W=y,z=S,k=N,Z=b):(x=m,E=v,U=g,O=M,W=S,z=y,k=b,Z=N)):(I=v,G=M,X=y,Y=N,v>=0?(x=m,E=p,U=g,O=_,W=S,z=L,k=b,Z=R):(x=p,E=m,U=_,O=g,W=L,z=S,k=R,Z=b)),I===0)return null;const V=x/I,j=E/I,nt=1/I,ht=U-V*G,Lt=O-j*G,F=W-V*X,tt=z-j*X,St=k-V*Y,gt=Z-j*Y,vt=St*tt-gt*F,Bt=ht*gt-Lt*St,Pt=F*Lt-tt*ht;if(l){if(vt<0||Bt<0||Pt<0)return null}else if((vt<0||Bt<0||Pt<0)&&(vt>0||Bt>0||Pt>0))return null;const At=vt+Bt+Pt;if(At===0)return null;const Ot=nt*(vt*G+Bt*X+Pt*Y);return(At>0?Ot<0:Ot>0)?null:this.at(Ot/At,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vr extends so{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=V1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const kx=new Mn,Qr=new o0,cf=new ao,Wx=new ot,uf=new ot,ff=new ot,df=new ot,Yp=new ot,hf=new ot,Xx=new ot,pf=new ot;class xn extends kn{constructor(t=new Nn,i=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){hf.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=h[m],g=c[m];v!==0&&(Yp.fromBufferAttribute(g,t),d?hf.addScaledVector(Yp,v):hf.addScaledVector(Yp.sub(i),v))}i.add(hf)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cf.copy(s.boundingSphere),cf.applyMatrix4(c),Qr.copy(t.ray).recast(t.near),!(cf.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(cf,Wx)===null||Qr.origin.distanceToSquared(Wx)>(t.far-t.near)**2))&&(kx.copy(c).invert(),Qr.copy(t.ray).applyMatrix4(kx),!(s.boundingBox!==null&&Qr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Qr)))}_computeIntersections(t,i,s){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,_=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let S=0,L=_.length;S<L;S++){const y=_[S],b=d[y.materialIndex],R=Math.max(y.start,M.start),N=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let A=R,C=N;A<C;A+=3){const D=h.getX(A),x=h.getX(A+1),E=h.getX(A+2);l=mf(this,b,t,s,p,v,g,D,x,E),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const S=Math.max(0,M.start),L=Math.min(h.count,M.start+M.count);for(let y=S,b=L;y<b;y+=3){const R=h.getX(y),N=h.getX(y+1),A=h.getX(y+2);l=mf(this,d,t,s,p,v,g,R,N,A),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let S=0,L=_.length;S<L;S++){const y=_[S],b=d[y.materialIndex],R=Math.max(y.start,M.start),N=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let A=R,C=N;A<C;A+=3){const D=A,x=A+1,E=A+2;l=mf(this,b,t,s,p,v,g,D,x,E),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const S=Math.max(0,M.start),L=Math.min(m.count,M.start+M.count);for(let y=S,b=L;y<b;y+=3){const R=y,N=y+1,A=y+2;l=mf(this,d,t,s,p,v,g,R,N,A),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function JE(r,t,i,s,l,c,d,h){let m;if(t.side===yi?m=s.intersectTriangle(d,c,l,!0,h):m=s.intersectTriangle(l,c,d,t.side===yr,h),m===null)return null;pf.copy(h),pf.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(pf);return p<i.near||p>i.far?null:{distance:p,point:pf.clone(),object:r}}function mf(r,t,i,s,l,c,d,h,m,p){r.getVertexPosition(h,uf),r.getVertexPosition(m,ff),r.getVertexPosition(p,df);const v=JE(r,t,i,s,uf,ff,df,Xx);if(v){const g=new ot;La.getBarycoord(Xx,uf,ff,df,g),l&&(v.uv=La.getInterpolatedAttribute(l,h,m,p,g,new ke)),c&&(v.uv1=La.getInterpolatedAttribute(c,h,m,p,g,new ke)),d&&(v.normal=La.getInterpolatedAttribute(d,h,m,p,g,new ot),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:m,c:p,normal:new ot,materialIndex:0};La.getNormal(uf,ff,df,_.normal),v.face=_,v.barycoord=g}return v}class fl extends ri{constructor(t=null,i=1,s=1,l,c,d,h,m,p=pi,v=pi,g,_){super(null,d,h,m,p,v,l,c,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qx extends Gn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const tl=new Mn,Yx=new Mn,gf=[],jx=new io,$E=new Mn,uc=new xn,fc=new ao;class yc extends xn{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new qx(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,$E)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new io),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,tl),jx.copy(t.boundingBox).applyMatrix4(tl),this.boundingBox.union(jx)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,tl),fc.copy(t.boundingSphere).applyMatrix4(tl),this.boundingSphere.union(fc)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,d=t*c+1;for(let h=0;h<s.length;h++)s[h]=l[d+h]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(uc.geometry=this.geometry,uc.material=this.material,uc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(s),t.ray.intersectsSphere(fc)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,tl),Yx.multiplyMatrices(s,tl),uc.matrixWorld=Yx,uc.raycast(t,gf);for(let d=0,h=gf.length;d<h;d++){const m=gf[d];m.instanceId=c,m.object=this,i.push(m)}gf.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new qx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(l*this.count),l,this.count,t0,Ua));const c=this.morphTexture.source.data.data;let d=0;for(let p=0;p<s.length;p++)d+=s[p];const h=this.geometry.morphTargetsRelative?1:1-d,m=l*t;return c[m]=h,c.set(s,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jr=new ao,tT=new ke(.5,.5),_f=new ot;class Cc{constructor(t=new dr,i=new dr,s=new dr,l=new dr,c=new dr,d=new dr){this.planes=[t,i,s,l,c,d]}set(t,i,s,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Oa,s=!1){const l=this.planes,c=t.elements,d=c[0],h=c[1],m=c[2],p=c[3],v=c[4],g=c[5],_=c[6],M=c[7],S=c[8],L=c[9],y=c[10],b=c[11],R=c[12],N=c[13],A=c[14],C=c[15];if(l[0].setComponents(p-d,M-v,b-S,C-R).normalize(),l[1].setComponents(p+d,M+v,b+S,C+R).normalize(),l[2].setComponents(p+h,M+g,b+L,C+N).normalize(),l[3].setComponents(p-h,M-g,b-L,C-N).normalize(),s)l[4].setComponents(m,_,y,A).normalize(),l[5].setComponents(p-m,M-_,b-y,C-A).normalize();else if(l[4].setComponents(p-m,M-_,b-y,C-A).normalize(),i===Oa)l[5].setComponents(p+m,M+_,b+y,C+A).normalize();else if(i===Ac)l[5].setComponents(m,_,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(t){Jr.center.set(0,0,0);const i=tT.distanceTo(t.center);return Jr.radius=.7071067811865476+i,Jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(_f.x=l.normal.x>0?t.max.x:t.min.x,_f.y=l.normal.y>0?t.max.y:t.min.y,_f.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(_f)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zx=new Mn;class l0{constructor(){this.coordinateSystem=Oa,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];Zx.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Cc),s[l].setFromProjectionMatrix(Zx,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Cc),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new l0().copy(this)}}class Dc extends so{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qf=new ot,Yf=new ot,Kx=new Mn,dc=new o0,vf=new ao,jp=new ot,Qx=new ot;class Xm extends kn{constructor(t=new Nn,i=new Dc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)qf.fromBufferAttribute(i,l-1),Yf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=qf.distanceTo(Yf);t.setAttribute("lineDistance",new ln(s,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vf.copy(s.boundingSphere),vf.applyMatrix4(l),vf.radius+=c,t.ray.intersectsSphere(vf)===!1)return;Kx.copy(l).invert(),dc.copy(t.ray).applyMatrix4(Kx);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const M=Math.max(0,d.start),S=Math.min(v.count,d.start+d.count);for(let L=M,y=S-1;L<y;L+=p){const b=v.getX(L),R=v.getX(L+1),N=xf(this,t,dc,m,b,R,L);N&&i.push(N)}if(this.isLineLoop){const L=v.getX(S-1),y=v.getX(M),b=xf(this,t,dc,m,L,y,S-1);b&&i.push(b)}}else{const M=Math.max(0,d.start),S=Math.min(_.count,d.start+d.count);for(let L=M,y=S-1;L<y;L+=p){const b=xf(this,t,dc,m,L,L+1,L);b&&i.push(b)}if(this.isLineLoop){const L=xf(this,t,dc,m,S-1,M,S-1);L&&i.push(L)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function xf(r,t,i,s,l,c,d){const h=r.geometry.attributes.position;if(qf.fromBufferAttribute(h,l),Yf.fromBufferAttribute(h,c),i.distanceSqToSegment(qf,Yf,jp,Qx)>s)return;jp.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(jp);if(!(p<t.near||p>t.far))return{distance:p,point:Qx.clone().applyMatrix4(r.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:r}}const Jx=new ot,$x=new ot;class mM extends Xm{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)Jx.fromBufferAttribute(i,l),$x.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+Jx.distanceTo($x);t.setAttribute("lineDistance",new ln(s,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class c0 extends so{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const t1=new Mn,qm=new o0,Mf=new ao,yf=new ot;class gM extends kn{constructor(t=new Nn,i=new c0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Mf.copy(s.boundingSphere),Mf.applyMatrix4(l),Mf.radius+=c,t.ray.intersectsSphere(Mf)===!1)return;t1.copy(l).invert(),qm.copy(t.ray).applyMatrix4(t1);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=s.index,g=s.attributes.position;if(p!==null){const _=Math.max(0,d.start),M=Math.min(p.count,d.start+d.count);for(let S=_,L=M;S<L;S++){const y=p.getX(S);yf.fromBufferAttribute(g,y),e1(yf,y,m,l,t,i,this)}}else{const _=Math.max(0,d.start),M=Math.min(g.count,d.start+d.count);for(let S=_,L=M;S<L;S++)yf.fromBufferAttribute(g,S),e1(yf,S,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function e1(r,t,i,s,l,c,d){const h=qm.distanceSqToPoint(r);if(h<i){const m=new ot;qm.closestPointToPoint(r,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class _M extends ri{constructor(t=[],i=cl,s,l,c,d,h,m,p,v){super(t,i,s,l,c,d,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vM extends ri{constructor(t,i,s,l,c,d,h,m,p){super(t,i,s,l,c,d,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dl extends ri{constructor(t,i,s=ns,l,c,d,h=pi,m=pi,p,v=Sr,g=1){if(v!==Sr&&v!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:g};super(_,l,c,d,h,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new r0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class xM extends dl{constructor(t,i=ns,s=cl,l,c,d=pi,h=pi,m,p=Sr){const v={width:t,height:t,depth:1},g=[v,v,v,v,v,v];super(t,t,i,s,l,c,d,h,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class MM extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ds extends Nn{constructor(t=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],p=[],v=[],g=[];let _=0,M=0;S("z","y","x",-1,-1,s,i,t,d,c,0),S("z","y","x",1,-1,s,i,-t,d,c,1),S("x","z","y",1,1,t,s,i,l,d,2),S("x","z","y",1,-1,t,s,-i,l,d,3),S("x","y","z",1,-1,t,i,s,l,c,4),S("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(v,3)),this.setAttribute("uv",new ln(g,2));function S(L,y,b,R,N,A,C,D,x,E,I){const U=A/x,O=C/E,G=A/2,W=C/2,z=D/2,X=x+1,k=E+1;let Z=0,Y=0;const V=new ot;for(let j=0;j<k;j++){const nt=j*O-W;for(let ht=0;ht<X;ht++){const Lt=ht*U-G;V[L]=Lt*R,V[y]=nt*N,V[b]=z,p.push(V.x,V.y,V.z),V[L]=0,V[y]=0,V[b]=D>0?1:-1,v.push(V.x,V.y,V.z),g.push(ht/x),g.push(1-j/E),Z+=1}}for(let j=0;j<E;j++)for(let nt=0;nt<x;nt++){const ht=_+nt+X*j,Lt=_+nt+X*(j+1),F=_+(nt+1)+X*(j+1),tt=_+(nt+1)+X*j;m.push(ht,Lt,tt),m.push(Lt,F,tt),Y+=6}h.addGroup(M,Y,I),M+=Y,_+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class u0 extends Nn{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],d=[],h=[],m=[],p=new ot,v=new ke;d.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const M=s+g/i*l;p.x=t*Math.cos(M),p.y=t*Math.sin(M),d.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(d[_]/t+1)/2,v.y=(d[_+1]/t+1)/2,m.push(v.x,v.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Cs extends Nn{constructor(t=1,i=1,s=1,l=32,c=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],_=[],M=[];let S=0;const L=[],y=s/2;let b=0;R(),d===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(_,3)),this.setAttribute("uv",new ln(M,2));function R(){const A=new ot,C=new ot;let D=0;const x=(i-t)/s;for(let E=0;E<=c;E++){const I=[],U=E/c,O=U*(i-t)+t;for(let G=0;G<=l;G++){const W=G/l,z=W*m+h,X=Math.sin(z),k=Math.cos(z);C.x=O*X,C.y=-U*s+y,C.z=O*k,g.push(C.x,C.y,C.z),A.set(X,x,k).normalize(),_.push(A.x,A.y,A.z),M.push(W,1-U),I.push(S++)}L.push(I)}for(let E=0;E<l;E++)for(let I=0;I<c;I++){const U=L[I][E],O=L[I+1][E],G=L[I+1][E+1],W=L[I][E+1];(t>0||I!==0)&&(v.push(U,O,W),D+=3),(i>0||I!==c-1)&&(v.push(O,G,W),D+=3)}p.addGroup(b,D,0),b+=D}function N(A){const C=S,D=new ke,x=new ot;let E=0;const I=A===!0?t:i,U=A===!0?1:-1;for(let G=1;G<=l;G++)g.push(0,y*U,0),_.push(0,U,0),M.push(.5,.5),S++;const O=S;for(let G=0;G<=l;G++){const z=G/l*m+h,X=Math.cos(z),k=Math.sin(z);x.x=I*k,x.y=y*U,x.z=I*X,g.push(x.x,x.y,x.z),_.push(0,U,0),D.x=X*.5+.5,D.y=k*.5*U+.5,M.push(D.x,D.y),S++}for(let G=0;G<l;G++){const W=C+G,z=O+G;A===!0?v.push(z,z+1,W):v.push(z+1,z,W),E+=3}p.addGroup(b,E,A===!0?1:2),b+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class f0 extends Cs{constructor(t=1,i=1,s=32,l=1,c=!1,d=0,h=Math.PI*2){super(0,t,i,s,l,c,d,h),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h}}static fromJSON(t){return new f0(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nc extends Nn{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],d=[];h(l),p(s),v(),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(c.slice(),3)),this.setAttribute("uv",new ln(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(R){const N=new ot,A=new ot,C=new ot;for(let D=0;D<i.length;D+=3)M(i[D+0],N),M(i[D+1],A),M(i[D+2],C),m(N,A,C,R)}function m(R,N,A,C){const D=C+1,x=[];for(let E=0;E<=D;E++){x[E]=[];const I=R.clone().lerp(A,E/D),U=N.clone().lerp(A,E/D),O=D-E;for(let G=0;G<=O;G++)G===0&&E===D?x[E][G]=I:x[E][G]=I.clone().lerp(U,G/O)}for(let E=0;E<D;E++)for(let I=0;I<2*(D-E)-1;I++){const U=Math.floor(I/2);I%2===0?(_(x[E][U+1]),_(x[E+1][U]),_(x[E][U])):(_(x[E][U+1]),_(x[E+1][U+1]),_(x[E+1][U]))}}function p(R){const N=new ot;for(let A=0;A<c.length;A+=3)N.x=c[A+0],N.y=c[A+1],N.z=c[A+2],N.normalize().multiplyScalar(R),c[A+0]=N.x,c[A+1]=N.y,c[A+2]=N.z}function v(){const R=new ot;for(let N=0;N<c.length;N+=3){R.x=c[N+0],R.y=c[N+1],R.z=c[N+2];const A=y(R)/2/Math.PI+.5,C=b(R)/Math.PI+.5;d.push(A,1-C)}S(),g()}function g(){for(let R=0;R<d.length;R+=6){const N=d[R+0],A=d[R+2],C=d[R+4],D=Math.max(N,A,C),x=Math.min(N,A,C);D>.9&&x<.1&&(N<.2&&(d[R+0]+=1),A<.2&&(d[R+2]+=1),C<.2&&(d[R+4]+=1))}}function _(R){c.push(R.x,R.y,R.z)}function M(R,N){const A=R*3;N.x=t[A+0],N.y=t[A+1],N.z=t[A+2]}function S(){const R=new ot,N=new ot,A=new ot,C=new ot,D=new ke,x=new ke,E=new ke;for(let I=0,U=0;I<c.length;I+=9,U+=6){R.set(c[I+0],c[I+1],c[I+2]),N.set(c[I+3],c[I+4],c[I+5]),A.set(c[I+6],c[I+7],c[I+8]),D.set(d[U+0],d[U+1]),x.set(d[U+2],d[U+3]),E.set(d[U+4],d[U+5]),C.copy(R).add(N).add(A).divideScalar(3);const O=y(C);L(D,U+0,R,O),L(x,U+2,N,O),L(E,U+4,A,O)}}function L(R,N,A,C){C<0&&R.x===1&&(d[N]=R.x-1),A.x===0&&A.z===0&&(d[N]=C/2/Math.PI+.5)}function y(R){return Math.atan2(R.z,-R.x)}function b(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.vertices,t.indices,t.radius,t.detail)}}class Jf extends Nc{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],d=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,d,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Jf(t.radius,t.detail)}}class eT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let d=1;d<=t;d++)s=this.getPoint(d/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let d;i?d=i:d=t*s[c-1];let h=0,m=c-1,p;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),p=s[l]-d,p<0)h=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,s[l]===d)return l/(c-1);const v=s[l],_=s[l+1]-v,M=(d-v)/_;return(l+M)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const d=this.getPoint(l),h=this.getPoint(c),m=i||(d.isVector2?new ke:new ot);return m.copy(h).sub(d).normalize(),m}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new ot,l=[],c=[],d=[],h=new ot,m=new Mn;for(let M=0;M<=t;M++){const S=M/t;l[M]=this.getTangentAt(S,new ot)}c[0]=new ot,d[0]=new ot;let p=Number.MAX_VALUE;const v=Math.abs(l[0].x),g=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=p&&(p=v,s.set(1,0,0)),g<=p&&(p=g,s.set(0,1,0)),_<=p&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],h),d[0].crossVectors(l[0],c[0]);for(let M=1;M<=t;M++){if(c[M]=c[M-1].clone(),d[M]=d[M-1].clone(),h.crossVectors(l[M-1],l[M]),h.length()>Number.EPSILON){h.normalize();const S=Math.acos(je(l[M-1].dot(l[M]),-1,1));c[M].applyMatrix4(m.makeRotationAxis(h,S))}d[M].crossVectors(l[M],c[M])}if(i===!0){let M=Math.acos(je(c[0].dot(c[t]),-1,1));M/=t,l[0].dot(h.crossVectors(c[0],c[t]))>0&&(M=-M);for(let S=1;S<=t;S++)c[S].applyMatrix4(m.makeRotationAxis(l[S],M*S)),d[S].crossVectors(l[S],c[S])}return{tangents:l,normals:c,binormals:d}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function nT(r,t){const i=1-r;return i*i*t}function iT(r,t){return 2*(1-r)*r*t}function aT(r,t){return r*r*t}function Zp(r,t,i,s){return nT(r,t)+iT(r,i)+aT(r,s)}class sT extends eT{constructor(t=new ot,i=new ot,s=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new ot){const s=i,l=this.v0,c=this.v1,d=this.v2;return s.set(Zp(t,l.x,c.x,d.x),Zp(t,l.y,c.y,d.y),Zp(t,l.z,c.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class d0 extends Nc{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new d0(t.radius,t.detail)}}class $f extends Nc{constructor(t=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new $f(t.radius,t.detail)}}class hl extends Nn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,v=m+1,g=t/h,_=i/m,M=[],S=[],L=[],y=[];for(let b=0;b<v;b++){const R=b*_-d;for(let N=0;N<p;N++){const A=N*g-c;S.push(A,-R,0),L.push(0,0,1),y.push(N/h),y.push(1-b/m)}}for(let b=0;b<m;b++)for(let R=0;R<h;R++){const N=R+p*b,A=R+p*(b+1),C=R+1+p*(b+1),D=R+1+p*b;M.push(N,A,D),M.push(A,C,D)}this.setIndex(M),this.setAttribute("position",new ln(S,3)),this.setAttribute("normal",new ln(L,3)),this.setAttribute("uv",new ln(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.width,t.height,t.widthSegments,t.heightSegments)}}class jf extends Nn{constructor(t=.5,i=1,s=32,l=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:d},s=Math.max(3,s),l=Math.max(1,l);const h=[],m=[],p=[],v=[];let g=t;const _=(i-t)/l,M=new ot,S=new ke;for(let L=0;L<=l;L++){for(let y=0;y<=s;y++){const b=c+y/s*d;M.x=g*Math.cos(b),M.y=g*Math.sin(b),m.push(M.x,M.y,M.z),p.push(0,0,1),S.x=(M.x/i+1)/2,S.y=(M.y/i+1)/2,v.push(S.x,S.y)}g+=_}for(let L=0;L<l;L++){const y=L*(s+1);for(let b=0;b<s;b++){const R=b+y,N=R,A=R+s+1,C=R+s+2,D=R+1;h.push(N,A,D),h.push(A,C,D)}}this.setIndex(h),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(p,3)),this.setAttribute("uv",new ln(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class As extends Nn{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const v=[],g=new ot,_=new ot,M=[],S=[],L=[],y=[];for(let b=0;b<=s;b++){const R=[],N=b/s,A=d+N*h,C=t*Math.cos(A),D=Math.sqrt(t*t-C*C);let x=0;b===0&&d===0?x=.5/i:b===s&&m===Math.PI&&(x=-.5/i);for(let E=0;E<=i;E++){const I=E/i,U=l+I*c;g.x=-D*Math.cos(U),g.y=C,g.z=D*Math.sin(U),S.push(g.x,g.y,g.z),_.copy(g).normalize(),L.push(_.x,_.y,_.z),y.push(I+x,1-N),R.push(p++)}v.push(R)}for(let b=0;b<s;b++)for(let R=0;R<i;R++){const N=v[b][R+1],A=v[b][R],C=v[b+1][R],D=v[b+1][R+1];(b!==0||d>0)&&M.push(N,A,D),(b!==s-1||m<Math.PI)&&M.push(A,C,D)}this.setIndex(M),this.setAttribute("position",new ln(S,3)),this.setAttribute("normal",new ln(L,3)),this.setAttribute("uv",new ln(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function pl(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];if(n1(l))l.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(n1(l[0])){const c=[];for(let d=0,h=l.length;d<h;d++)c[d]=l[d].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Ci(r){const t={};for(let i=0;i<r.length;i++){const s=pl(r[i]);for(const l in s)t[l]=s[l]}return t}function n1(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function rT(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function yM(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}const SM={clone:pl,merge:Ci};var oT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xa extends so{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oT,this.fragmentShader=lT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pl(t.uniforms),this.uniformsGroups=rT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new ae().setHex(l.value);break;case"v2":this.uniforms[s].value=new ke().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ot().fromArray(l.value);break;case"v4":this.uniforms[s].value=new In().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Be().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Mn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class cT extends xa{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $i extends so{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wm,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uT extends so{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fT extends so{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kp={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(i1(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!i1(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function i1(r){try{const t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class dT{constructor(t,i,s){const l=this;let c=!1,d=0,h=0,m;const p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this._abortController=null,this.itemStart=function(v){h++,c===!1&&l.onStart!==void 0&&l.onStart(v,d,h),c=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return v=v.normalize("NFC"),m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,g){return p.push(v,g),this},this.removeHandler=function(v){const g=p.indexOf(v);return g!==-1&&p.splice(g,2),this},this.getHandler=function(v){for(let g=0,_=p.length;g<_;g+=2){const M=p[g],S=p[g+1];if(M.global&&(M.lastIndex=0),M.test(v))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const hT=new dT;class h0{constructor(t){this.manager=t!==void 0?t:hT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){const s=this;return new Promise(function(l,c){s.load(t,l,i,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}h0.DEFAULT_MATERIAL_NAME="__DEFAULT";const el=new WeakMap;class pT extends h0{constructor(t){super(t)}load(t,i,s,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,d=Kp.get(`image:${t}`);if(d!==void 0){if(d.complete===!0)c.manager.itemStart(t),setTimeout(function(){i&&i(d),c.manager.itemEnd(t)},0);else{let g=el.get(d);g===void 0&&(g=[],el.set(d,g)),g.push({onLoad:i,onError:l})}return d}const h=Rc("img");function m(){v(),i&&i(this);const g=el.get(this)||[];for(let _=0;_<g.length;_++){const M=g[_];M.onLoad&&M.onLoad(this)}el.delete(this),c.manager.itemEnd(t)}function p(g){v(),l&&l(g),Kp.remove(`image:${t}`);const _=el.get(this)||[];for(let M=0;M<_.length;M++){const S=_[M];S.onError&&S.onError(g)}el.delete(this),c.manager.itemError(t),c.manager.itemEnd(t)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",p,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Kp.add(`image:${t}`,h),c.manager.itemStart(t),h.fetchPriority=this.priority,h.src=t,h}}class mT extends h0{constructor(t){super(t)}load(t,i,s,l){const c=new ri,d=new pT(this.manager);return d.setPriority(this.priority),d.setCache(this.cache),d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(t,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},s,l),c}}class bM extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Qp=new Mn,a1=new ot,s1=new ot;class gT{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new In(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;a1.setFromMatrixPosition(t.matrixWorld),i.position.copy(a1),s1.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(s1),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Qp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Qp,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,d=l?l.z/c.x:1,h=l?l.w/c.y:1,m=l?l.x/c.x:0,p=l?l.y/c.y:0;t.coordinateSystem===Ac||t.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),i.multiply(Qp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sf=new ot,bf=new va,Ja=new ot;class EM extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=Oa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sf,bf,Ja),Ja.x===1&&Ja.y===1&&Ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,bf,Ja.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Sf,bf,Ja),Ja.x===1&&Ja.y===1&&Ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,bf,Ja.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const lr=new ot,r1=new ke,o1=new ke;class Na extends EM{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=wc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wc*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,i){return this.getViewBounds(t,r1,o1),i.subVectors(o1,r1)}setViewOffset(t,i,s,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(xc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class TM extends EM{constructor(t=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,d=s+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,d=c+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class _T extends gT{constructor(){super(new TM(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vT extends bM{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new _T}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class xT extends bM{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const nl=-90,il=1;class Ym extends kn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Na(nl,il,t,i);l.layers=this.layers,this.add(l);const c=new Na(nl,il,t,i);c.layers=this.layers,this.add(c);const d=new Na(nl,il,t,i);d.layers=this.layers,this.add(d);const h=new Na(nl,il,t,i);h.layers=this.layers,this.add(h);const m=new Na(nl,il,t,i);m.layers=this.layers,this.add(m);const p=new Na(nl,il,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,m]=i;for(const p of i)this.remove(p);if(t===Oa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ac)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,p,v]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),s.texture.mipmapsAutoUpdate=L,t.setRenderTarget(s,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(g,_,M),t.xr.enabled=S,s.texture.needsPMREMUpdate=!0}}class MT extends Na{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function l1(r,t,i,s){const l=yT(s);switch(i){case eM:return r*t;case t0:return r*t/l.components*l.byteLength;case e0:return r*t/l.components*l.byteLength;case eo:return r*t*2/l.components*l.byteLength;case n0:return r*t*2/l.components*l.byteLength;case nM:return r*t*3/l.components*l.byteLength;case Bi:return r*t*4/l.components*l.byteLength;case i0:return r*t*4/l.components*l.byteLength;case Of:case Pf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case If:case zf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case mm:case _m:return Math.max(r,16)*Math.max(t,8)/4;case pm:case gm:return Math.max(r,8)*Math.max(t,8)/2;case vm:case xm:case ym:case Sm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Mm:case Vf:case bm:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Em:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Tm:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Am:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Rm:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wm:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Cm:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Dm:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Nm:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Lm:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Um:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Om:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Pm:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Im:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case zm:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Bm:case Fm:case Hm:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Gm:case Vm:return Math.ceil(r/4)*Math.ceil(t/4)*8;case kf:case km:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yT(r){switch(r){case ea:case Q1:return{byteLength:1,components:1};case Tc:case J1:case is:return{byteLength:2,components:1};case Jm:case $m:return{byteLength:2,components:4};case ns:case Qm:case Ua:return{byteLength:4,components:1};case $1:case tM:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Km}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Km);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function AM(){let r=null,t=!1,i=null,s=null;function l(c,d){s=r.requestAnimationFrame(l),i(c,d)}return{start:function(){t!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function ST(r){const t=new WeakMap;function i(h,m){const p=h.array,v=h.usage,g=p.byteLength,_=r.createBuffer();r.bindBuffer(m,_),r.bufferData(m,p,v),h.onUploadCallback();let M;if(p instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=r.SHORT;else if(p instanceof Uint32Array)M=r.UNSIGNED_INT;else if(p instanceof Int32Array)M=r.INT;else if(p instanceof Int8Array)M=r.BYTE;else if(p instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,m,p){const v=m.array,g=m.updateRanges;if(r.bindBuffer(p,h),g.length===0)r.bufferSubData(p,0,v);else{g.sort((M,S)=>M.start-S.start);let _=0;for(let M=1;M<g.length;M++){const S=g[_],L=g[M];L.start<=S.start+S.count+1?S.count=Math.max(S.count,L.start+L.count-S.start):(++_,g[_]=L)}g.length=_+1;for(let M=0,S=g.length;M<S;M++){const L=g[M];r.bufferSubData(p,L.start*v.BYTES_PER_ELEMENT,v,L.start,L.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(r.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=t.get(h);(!v||v.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:d}}var bT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ET=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,TT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,DT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,IT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,WT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,YT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JT="gl_FragColor = linearToOutputTexel( gl_FragColor );",$T=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,p3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,S3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,J3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_A=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,CA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,DA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,NA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,GA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,WA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:bT,alphahash_pars_fragment:ET,alphamap_fragment:TT,alphamap_pars_fragment:AT,alphatest_fragment:RT,alphatest_pars_fragment:wT,aomap_fragment:CT,aomap_pars_fragment:DT,batching_pars_vertex:NT,batching_vertex:LT,begin_vertex:UT,beginnormal_vertex:OT,bsdfs:PT,iridescence_fragment:IT,bumpmap_pars_fragment:zT,clipping_planes_fragment:BT,clipping_planes_pars_fragment:FT,clipping_planes_pars_vertex:HT,clipping_planes_vertex:GT,color_fragment:VT,color_pars_fragment:kT,color_pars_vertex:WT,color_vertex:XT,common:qT,defaultnormal_vertex:YT,displacementmap_pars_vertex:jT,displacementmap_vertex:ZT,emissivemap_fragment:KT,emissivemap_pars_fragment:QT,colorspace_fragment:JT,colorspace_pars_fragment:$T,envmap_fragment:t3,envmap_common_pars_fragment:e3,envmap_pars_fragment:n3,envmap_pars_vertex:i3,envmap_physical_pars_fragment:p3,envmap_vertex:a3,fog_vertex:s3,fog_pars_vertex:r3,fog_fragment:o3,fog_pars_fragment:l3,gradientmap_pars_fragment:c3,lightmap_pars_fragment:u3,lights_lambert_fragment:f3,lights_lambert_pars_fragment:d3,lights_pars_begin:h3,lights_toon_fragment:m3,lights_toon_pars_fragment:g3,lights_phong_fragment:_3,lights_phong_pars_fragment:v3,lights_physical_fragment:x3,lights_physical_pars_fragment:M3,lights_fragment_begin:y3,lights_fragment_maps:S3,lights_fragment_end:b3,lightprobes_pars_fragment:E3,logdepthbuf_fragment:T3,logdepthbuf_pars_fragment:A3,logdepthbuf_pars_vertex:R3,logdepthbuf_vertex:w3,map_fragment:C3,map_pars_fragment:D3,map_particle_fragment:N3,map_particle_pars_fragment:L3,metalnessmap_fragment:U3,metalnessmap_pars_fragment:O3,morphinstance_vertex:P3,morphcolor_vertex:I3,morphnormal_vertex:z3,morphtarget_pars_vertex:B3,morphtarget_vertex:F3,normal_fragment_begin:H3,normal_fragment_maps:G3,normal_pars_fragment:V3,normal_pars_vertex:k3,normal_vertex:W3,normalmap_pars_fragment:X3,clearcoat_normal_fragment_begin:q3,clearcoat_normal_fragment_maps:Y3,clearcoat_pars_fragment:j3,iridescence_pars_fragment:Z3,opaque_fragment:K3,packing:Q3,premultiplied_alpha_fragment:J3,project_vertex:$3,dithering_fragment:tA,dithering_pars_fragment:eA,roughnessmap_fragment:nA,roughnessmap_pars_fragment:iA,shadowmap_pars_fragment:aA,shadowmap_pars_vertex:sA,shadowmap_vertex:rA,shadowmask_pars_fragment:oA,skinbase_vertex:lA,skinning_pars_vertex:cA,skinning_vertex:uA,skinnormal_vertex:fA,specularmap_fragment:dA,specularmap_pars_fragment:hA,tonemapping_fragment:pA,tonemapping_pars_fragment:mA,transmission_fragment:gA,transmission_pars_fragment:_A,uv_pars_fragment:vA,uv_pars_vertex:xA,uv_vertex:MA,worldpos_vertex:yA,background_vert:SA,background_frag:bA,backgroundCube_vert:EA,backgroundCube_frag:TA,cube_vert:AA,cube_frag:RA,depth_vert:wA,depth_frag:CA,distance_vert:DA,distance_frag:NA,equirect_vert:LA,equirect_frag:UA,linedashed_vert:OA,linedashed_frag:PA,meshbasic_vert:IA,meshbasic_frag:zA,meshlambert_vert:BA,meshlambert_frag:FA,meshmatcap_vert:HA,meshmatcap_frag:GA,meshnormal_vert:VA,meshnormal_frag:kA,meshphong_vert:WA,meshphong_frag:XA,meshphysical_vert:qA,meshphysical_frag:YA,meshtoon_vert:jA,meshtoon_frag:ZA,points_vert:KA,points_frag:QA,shadow_vert:JA,shadow_frag:$A,sprite_vert:tR,sprite_frag:eR},re={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ts={basic:{uniforms:Ci([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ci([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ci([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ci([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ci([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ae(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ci([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ci([re.points,re.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ci([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ci([re.common,re.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ci([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ci([re.sprite,re.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Ci([re.common,re.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Ci([re.lights,re.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ts.physical={uniforms:Ci([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ef={r:0,b:0,g:0},nR=new Mn,RM=new Be;RM.set(-1,0,0,0,1,0,0,0,1);function iR(r,t,i,s,l,c){const d=new ae(0);let h=l===!0?0:1,m,p,v=null,g=0,_=null;function M(R){let N=R.isScene===!0?R.background:null;if(N&&N.isTexture){const A=R.backgroundBlurriness>0;N=t.get(N,A)}return N}function S(R){let N=!1;const A=M(R);A===null?y(d,h):A&&A.isColor&&(y(A,1),N=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,c):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(r.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function L(R,N){const A=M(N);A&&A.isCubeTexture?(p===void 0&&(p=new xn(new Ds(1,1,1),new xa({name:"BackgroundCubeMaterial",uniforms:pl(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,D,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(nR.makeRotationFromEuler(N.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(RM),p.material.toneMapped=an.getTransfer(A.colorSpace)!==vn,(v!==A||g!==A.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,v=A,g=A.version,_=r.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new xn(new hl(2,2),new xa({name:"BackgroundMaterial",uniforms:pl(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=an.getTransfer(A.colorSpace)!==vn,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||g!==A.version||_!==r.toneMapping)&&(m.material.needsUpdate=!0,v=A,g=A.version,_=r.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function y(R,N){R.getRGB(Ef,yM(r)),i.buffers.color.setClear(Ef.r,Ef.g,Ef.b,N,c)}function b(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(R,N=1){d.set(R),h=N,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(R){h=R,y(d,h)},render:S,addToRenderList:L,dispose:b}}function aR(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,d=!1;function h(O,G,W,z,X){let k=!1;const Z=g(O,z,W,G);c!==Z&&(c=Z,p(c.object)),k=M(O,z,W,X),k&&S(O,z,W,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(k||d)&&(d=!1,A(O,G,W,z),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function m(){return r.createVertexArray()}function p(O){return r.bindVertexArray(O)}function v(O){return r.deleteVertexArray(O)}function g(O,G,W,z){const X=z.wireframe===!0;let k=s[G.id];k===void 0&&(k={},s[G.id]=k);const Z=O.isInstancedMesh===!0?O.id:0;let Y=k[Z];Y===void 0&&(Y={},k[Z]=Y);let V=Y[W.id];V===void 0&&(V={},Y[W.id]=V);let j=V[X];return j===void 0&&(j=_(m()),V[X]=j),j}function _(O){const G=[],W=[],z=[];for(let X=0;X<i;X++)G[X]=0,W[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:z,object:O,attributes:{},index:null}}function M(O,G,W,z){const X=c.attributes,k=G.attributes;let Z=0;const Y=W.getAttributes();for(const V in Y)if(Y[V].location>=0){const nt=X[V];let ht=k[V];if(ht===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(ht=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(ht=O.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;Z++}return c.attributesNum!==Z||c.index!==z}function S(O,G,W,z){const X={},k=G.attributes;let Z=0;const Y=W.getAttributes();for(const V in Y)if(Y[V].location>=0){let nt=k[V];nt===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(nt=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(nt=O.instanceColor));const ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),X[V]=ht,Z++}c.attributes=X,c.attributesNum=Z,c.index=z}function L(){const O=c.newAttributes;for(let G=0,W=O.length;G<W;G++)O[G]=0}function y(O){b(O,0)}function b(O,G){const W=c.newAttributes,z=c.enabledAttributes,X=c.attributeDivisors;W[O]=1,z[O]===0&&(r.enableVertexAttribArray(O),z[O]=1),X[O]!==G&&(r.vertexAttribDivisor(O,G),X[O]=G)}function R(){const O=c.newAttributes,G=c.enabledAttributes;for(let W=0,z=G.length;W<z;W++)G[W]!==O[W]&&(r.disableVertexAttribArray(W),G[W]=0)}function N(O,G,W,z,X,k,Z){Z===!0?r.vertexAttribIPointer(O,G,W,X,k):r.vertexAttribPointer(O,G,W,z,X,k)}function A(O,G,W,z){L();const X=z.attributes,k=W.getAttributes(),Z=G.defaultAttributeValues;for(const Y in k){const V=k[Y];if(V.location>=0){let j=X[Y];if(j===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){const nt=j.normalized,ht=j.itemSize,Lt=t.get(j);if(Lt===void 0)continue;const F=Lt.buffer,tt=Lt.type,St=Lt.bytesPerElement,gt=tt===r.INT||tt===r.UNSIGNED_INT||j.gpuType===Qm;if(j.isInterleavedBufferAttribute){const vt=j.data,Bt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Pt=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let At=0;At<V.locationSize;At++)b(V.location+At,vt.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let At=0;At<V.locationSize;At++)y(V.location+At);r.bindBuffer(r.ARRAY_BUFFER,F);for(let At=0;At<V.locationSize;At++)N(V.location+At,ht/V.locationSize,tt,nt,Bt*St,(Pt+ht/V.locationSize*At)*St,gt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)b(V.location+vt,j.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<V.locationSize;vt++)y(V.location+vt);r.bindBuffer(r.ARRAY_BUFFER,F);for(let vt=0;vt<V.locationSize;vt++)N(V.location+vt,ht/V.locationSize,tt,nt,ht*St,ht/V.locationSize*vt*St,gt)}}else if(Z!==void 0){const nt=Z[Y];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(V.location,nt);break;case 3:r.vertexAttrib3fv(V.location,nt);break;case 4:r.vertexAttrib4fv(V.location,nt);break;default:r.vertexAttrib1fv(V.location,nt)}}}}R()}function C(){I();for(const O in s){const G=s[O];for(const W in G){const z=G[W];for(const X in z){const k=z[X];for(const Z in k)v(k[Z].object),delete k[Z];delete z[X]}}delete s[O]}}function D(O){if(s[O.id]===void 0)return;const G=s[O.id];for(const W in G){const z=G[W];for(const X in z){const k=z[X];for(const Z in k)v(k[Z].object),delete k[Z];delete z[X]}}delete s[O.id]}function x(O){for(const G in s){const W=s[G];for(const z in W){const X=W[z];if(X[O.id]===void 0)continue;const k=X[O.id];for(const Z in k)v(k[Z].object),delete k[Z];delete X[O.id]}}}function E(O){for(const G in s){const W=s[G],z=O.isInstancedMesh===!0?O.id:0,X=W[z];if(X!==void 0){for(const k in X){const Z=X[k];for(const Y in Z)v(Z[Y].object),delete Z[Y];delete X[k]}delete W[z],Object.keys(W).length===0&&delete s[G]}}}function I(){U(),d=!0,c!==l&&(c=l,p(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:L,enableAttribute:y,disableUnusedAttributes:R}}function sR(r,t,i){let s;function l(m){s=m}function c(m,p){r.drawArrays(s,m,p),i.update(p,s,1)}function d(m,p,v){v!==0&&(r.drawArraysInstanced(s,m,p,v),i.update(p,s,v))}function h(m,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,v);let _=0;for(let M=0;M<v;M++)_+=p[M];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h}function rR(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(x){return!(x!==Bi&&s.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){const E=x===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ea&&x!==Ua&&!E&&s.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function m(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(we("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),b=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=r.getParameter(r.MAX_SAMPLES),D=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:S,maxTextureSize:L,maxCubemapSize:y,maxAttributes:b,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:A,maxSamples:C,samples:D}}function oR(r){const t=this;let i=null,s=0,l=!1,c=!1;const d=new dr,h=new Be,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const M=g.length!==0||_||s!==0||l;return l=_,s=g.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,M){const S=g.clippingPlanes,L=g.clipIntersection,y=g.clipShadows,b=r.get(g);if(!l||S===null||S.length===0||c&&!y)c?v(null):p();else{const R=c?0:s,N=R*4;let A=b.clippingState||null;m.value=A,A=v(S,_,N,M);for(let C=0;C!==N;++C)A[C]=i[C];b.clippingState=A,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=R}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(g,_,M,S){const L=g!==null?g.length:0;let y=null;if(L!==0){if(y=m.value,S!==!0||y===null){const b=M+L*4,R=_.matrixWorldInverse;h.getNormalMatrix(R),(y===null||y.length<b)&&(y=new Float32Array(b));for(let N=0,A=M;N!==L;++N,A+=4)d.copy(g[N]).applyMatrix4(R,h),d.normal.toArray(y,A),y[A+3]=d.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,y}}class p0 extends es{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new _M(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Ds(5,5,5),c=new xa({name:"CubemapFromEquirect",uniforms:pl(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:yi,blending:sl});c.uniforms.tEquirect.value=i;const d=new xn(l,c),h=i.minFilter;return i.minFilter===ia&&(i.minFilter=si),new Ym(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(c)}}const c1=256,lR=3,cR=20,wM=256,CM=16,uR=3,fR=new ot,dR=new ae;class Zf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ym(1,10,null),this._boxMesh=new xn(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=fR}=c,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=m.autoClear,_=m.autoClearColor,M=m.autoClearDepth,S=m.autoClearStencil,L=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,L===null&&(t.background=m.getClearColor(dR));const y=new Ym(s,l,v);return y.position.copy(h),y.update(m,t),m.autoClear=g,m.autoClearColor=_,m.autoClearDepth=M,m.autoClearStencil=S,t.background=L,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(c1,oM(t))}_fromTexture(t,i){t.mapping===cl||t.mapping===Ec?this._setSize(t.image.length===0?c1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=u1(t,!1,!1),s=Math.log2(t)-lR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=u1(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===cl||t.mapping===Ec?(this._cubemapMaterial===null&&(this._cubemapMaterial=d1()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f1()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hR(),this._integrationMaterial=pR());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/CM);for(let d=0;d<=s;d++){const h=Zf.lodToRoughness(d,s);if(d>s-uR)c.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(wM*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=mR());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function u1(r,t,i){return new p0(r,{minFilter:ia,generateMipmaps:t,type:is,colorSpace:Wf,depthBuffer:i})}function Lc(r,t,i){return new xa({name:r,uniforms:t,vertexShader:We.cube_vert,fragmentShader:i,side:yi,blending:sl,depthTest:!1,depthWrite:!1})}function hR(){return Lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pR(){return Lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:CM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mR(){return Lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cR}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function f1(){return Lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function d1(){return Lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gR(r){let t=new WeakMap,i=new WeakMap,s=null;function l(_,M=!1){return _==null?null:M?d(_):c(_)}function c(_){if(_&&_.isTexture){const M=_.mapping;if(M===Ep||M===Tp)if(t.has(_)){const S=t.get(_).texture;return h(S,_.mapping)}else{const S=_.image;if(S&&S.height>0){const L=new p0(S.height);return L.fromEquirectangularTexture(r,_),t.set(_,L),_.addEventListener("dispose",p),h(L.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,S=M===Ep||M===Tp,L=M===cl||M===Ec;if(S||L){let y=i.get(_);const b=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==b)return s===null&&(s=new Zf(r)),y=S?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const R=_.image;return S&&R&&R.height>0||L&&R&&m(R)?(s===null&&(s=new Zf(r)),y=S?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",v),y.texture):null}}}return _}function h(_,M){return M===Ep?_.mapping=cl:M===Tp&&(_.mapping=Ec),_}function m(_){let M=0;const S=6;for(let L=0;L<S;L++)_[L]!==void 0&&M++;return M===S}function p(_){const M=_.target;M.removeEventListener("dispose",p);const S=t.get(M);S!==void 0&&(t.delete(M),S.dispose())}function v(_){const M=_.target;M.removeEventListener("dispose",v);const S=i.get(M);S!==void 0&&(i.delete(M),S.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function _R(r){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=r.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Bf("WebGLRenderer: "+s+" extension not supported."),l}}}function vR(r,t,i,s){const l={},c=new WeakMap,d=new FinalizationRegistry(S=>delete l[S]);function h(S){m(S.target)}function m(S){S.index!==null&&t.remove(S.index);for(const y in S.attributes)t.remove(S.attributes[y]);S.removeEventListener("dispose",h),delete l[S.id],d.unregister(S);const L=c.get(S);L&&(t.remove(L),c.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function p(S,L){return l[L.id]!==void 0||(L.addEventListener("dispose",h),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function v(S){const L=S.attributes;for(const y in L)t.update(L[y],r.ARRAY_BUFFER)}function g(S){const L=S.index,y=S.attributes.position;let b=0;if(y===void 0)return;const R=L!==null?L.array.length:y.array.length/3-1,N=y.count>=65535?pM:hM,A=new N(Math.ceil(R/3)*6,1),C=A.array;if(L!==null){const x=L.array;b=L.version;for(let E=0,I=0;E<R;E+=3){const U=x[E+0],O=x[E+1],G=x[E+2];C[I++]=U,C[I++]=O,C[I++]=O,C[I++]=G,C[I++]=G,C[I++]=U}}else{b=y.version;for(let x=0,E=0;x<R;x+=3){const I=x+0,U=x+1,O=x+2;C[E++]=I,C[E++]=U,C[E++]=U,C[E++]=O,C[E++]=O,C[E++]=I}}A.version=b;const D=c.get(S);D&&t.remove(D),c.set(S,A)}function _(S){const L=c.get(S);if(L){const y=S.index;y!==null&&L.version<y.version&&g(S)}else g(S);return c.get(S)}function M(){for(const S in l){const L=l[S].deref();L!==void 0&&m(L)}}return{get:p,update:v,getWireframeAttribute:_,dispose:M}}function xR(r,t,i){let s;function l(g){s=g}let c,d;function h(g){c=g.type,d=g.bytesPerElement}function m(g,_){r.drawElements(s,_,c,g*d),i.update(_,s,1)}function p(g,_,M){M!==0&&(r.drawElementsInstanced(s,_,c,g*d,M),i.update(_,s,M))}function v(g,_,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,g,0,M);let L=0;for(let y=0;y<M;y++)L+=_[y];i.update(L,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function MR(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:fn("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function yR(r,t,i){const s=new WeakMap,l=new In;function c(d,h,m){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==g){let U=function(){E.dispose(),s.delete(h),h.removeEventListener("dispose",U)};var M=U;_!==void 0&&_.texture.dispose();const S=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let A=0;S===!0&&(A=1),L===!0&&(A=2),y===!0&&(A=3);let C=h.attributes.position.count*A,D=1;C>t.maxTextureSize&&(D=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const x=new Float32Array(C*D*4*g),E=new uM(x,C,D,g);E.type=Ua,E.needsUpdate=!0;const I=A*4;for(let O=0;O<g;O++){const G=b[O],W=R[O],z=N[O],X=C*D*4*O;for(let k=0;k<G.count;k++){const Z=k*I;S===!0&&(l.fromBufferAttribute(G,k),x[X+Z+0]=l.x,x[X+Z+1]=l.y,x[X+Z+2]=l.z,x[X+Z+3]=0),L===!0&&(l.fromBufferAttribute(W,k),x[X+Z+4]=l.x,x[X+Z+5]=l.y,x[X+Z+6]=l.z,x[X+Z+7]=0),y===!0&&(l.fromBufferAttribute(z,k),x[X+Z+8]=l.x,x[X+Z+9]=l.y,x[X+Z+10]=l.z,x[X+Z+11]=z.itemSize===4?l.w:1)}}_={count:g,texture:E,size:new ke(C,D)},s.set(h,_),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let S=0;for(let y=0;y<p.length;y++)S+=p[y];const L=h.morphTargetsRelative?1:1-S;m.getUniforms().setValue(r,"morphTargetBaseInfluence",L),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function SR(r,t,i,s,l){let c=new WeakMap;function d(p){const v=l.render.frame,g=p.geometry,_=t.get(p,g);if(c.get(_)!==v&&(t.update(_),c.set(_,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==v&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return _}function h(){c=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:h}}const bR={[k1]:"LINEAR_TONE_MAPPING",[W1]:"REINHARD_TONE_MAPPING",[X1]:"CINEON_TONE_MAPPING",[q1]:"ACES_FILMIC_TONE_MAPPING",[j1]:"AGX_TONE_MAPPING",[Z1]:"NEUTRAL_TONE_MAPPING",[Y1]:"CUSTOM_TONE_MAPPING"};function ER(r,t,i,s,l,c){const d=new es(t,i,{type:r,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const v=new Nn;v.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new ln([0,2,0,0,2,0],2));const g=new cT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new xn(v,g),M=new TM(-1,1,1,-1,0,1);let S=null,L=null,y=!1,b,R=null,N=[],A=!1;this.setSize=function(C,D){d.setSize(C,D),h!==null&&h.setSize(C,D),m!==null&&m.setSize(C,D);for(let x=0;x<N.length;x++){const E=N[x];E.setSize&&E.setSize(C,D)}},this.setEffects=function(C){N=C,A=N.length>0&&N[0].isRenderPass===!0;const D=d.width,x=d.height;N.length>0&&h===null&&(h=new es(D,x,{type:is,depthBuffer:!1,stencilBuffer:!1}),m=new es(D,x,{type:is,depthBuffer:!1,stencilBuffer:!1}));const E=l===!0&&N.some(I=>I.needsDepthTexture===!0);E!==(d.depthTexture!==null)&&(E===!0&&p===null&&(p=new dl(D,x),c===!0&&(p.format=_r,p.type=ul)),d.dispose(),d.depthTexture=E?p:null,d.resolveDepthBuffer=E,d.storeMultisampledDepthBuffer=E);for(let I=0;I<N.length;I++){const U=N[I];U.setSize&&U.setSize(D,x),E&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(p)}},this.begin=function(C,D){if(y||C.toneMapping===Rs&&N.length===0)return!1;if(R=D,D!==null){const x=D.width,E=D.height;(d.width!==x||d.height!==E)&&this.setSize(x,E)}return A===!1&&C.setRenderTarget(d),b=C.toneMapping,C.toneMapping=Rs,!0},this.hasRenderPass=function(){return A},this.end=function(C,D){C.toneMapping=b,y=!0;let x=d,E=h;for(let I=0;I<N.length;I++){const U=N[I];U.enabled!==!1&&(U.render(C,E,x,D),U.needsSwap!==!1&&(x=E,E=E===h?m:h))}if(S!==C.outputColorSpace||L!==C.toneMapping){S=C.outputColorSpace,L=C.toneMapping,g.defines={},an.getTransfer(S)===vn&&(g.defines.SRGB_TRANSFER="");const I=bR[L];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(R),C.render(_,M),R=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),v.dispose(),g.dispose()}}const DM=new ri,NM=new dl(1,1),LM=new xM(1),UM=new uM,OM=new zE,PM=new _M,h1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),_1=new Float32Array(4);function gl(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=h1[l];if(c===void 0&&(c=new Float32Array(l),h1[l]=c),t!==0){s.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,r[d].toArray(c,h)}return c}function Jn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function $n(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function td(r,t){let i=p1[t];i===void 0&&(i=new Int32Array(t),p1[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function TR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function AR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jn(i,t))return;r.uniform2fv(this.addr,t),$n(i,t)}}function RR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Jn(i,t))return;r.uniform3fv(this.addr,t),$n(i,t)}}function wR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jn(i,t))return;r.uniform4fv(this.addr,t),$n(i,t)}}function CR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Jn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),$n(i,t)}else{if(Jn(i,s))return;_1.set(s),r.uniformMatrix2fv(this.addr,!1,_1),$n(i,s)}}function DR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Jn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),$n(i,t)}else{if(Jn(i,s))return;g1.set(s),r.uniformMatrix3fv(this.addr,!1,g1),$n(i,s)}}function NR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Jn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),$n(i,t)}else{if(Jn(i,s))return;m1.set(s),r.uniformMatrix4fv(this.addr,!1,m1),$n(i,s)}}function LR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function UR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jn(i,t))return;r.uniform2iv(this.addr,t),$n(i,t)}}function OR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Jn(i,t))return;r.uniform3iv(this.addr,t),$n(i,t)}}function PR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jn(i,t))return;r.uniform4iv(this.addr,t),$n(i,t)}}function IR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function zR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jn(i,t))return;r.uniform2uiv(this.addr,t),$n(i,t)}}function BR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Jn(i,t))return;r.uniform3uiv(this.addr,t),$n(i,t)}}function FR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jn(i,t))return;r.uniform4uiv(this.addr,t),$n(i,t)}}function ed(r){return r.version===0&&(r.compareFunction=sM,r.needsUpdate=!0),r}function HR(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?c=ed(NM):c=DM,i.setTexture2D(t||c,l)}function GR(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||OM,l)}function VR(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_CUBE_SHADOW?c=ed(LM):c=PM,i.setTextureCube(t||c,l)}function kR(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||UM,l)}function WR(r){switch(r){case 5126:return TR;case 35664:return AR;case 35665:return RR;case 35666:return wR;case 35674:return CR;case 35675:return DR;case 35676:return NR;case 5124:case 35670:return LR;case 35667:case 35671:return UR;case 35668:case 35672:return OR;case 35669:case 35673:return PR;case 5125:return IR;case 36294:return zR;case 36295:return BR;case 36296:return FR;case 35678:case 36198:case 36298:case 36306:case 35682:return HR;case 35679:case 36299:case 36307:return GR;case 35680:case 36300:case 36308:case 36293:return VR;case 36289:case 36303:case 36311:case 36292:return kR}}function XR(r,t){r.uniform1fv(this.addr,t)}function qR(r,t){const i=gl(t,this.size,2);r.uniform2fv(this.addr,i)}function YR(r,t){const i=gl(t,this.size,3);r.uniform3fv(this.addr,i)}function jR(r,t){const i=gl(t,this.size,4);r.uniform4fv(this.addr,i)}function ZR(r,t){const i=gl(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function KR(r,t){const i=gl(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function QR(r,t){const i=gl(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function JR(r,t){r.uniform1iv(this.addr,t)}function $R(r,t){r.uniform2iv(this.addr,t)}function tw(r,t){r.uniform3iv(this.addr,t)}function ew(r,t){r.uniform4iv(this.addr,t)}function nw(r,t){r.uniform1uiv(this.addr,t)}function iw(r,t){r.uniform2uiv(this.addr,t)}function aw(r,t){r.uniform3uiv(this.addr,t)}function sw(r,t){r.uniform4uiv(this.addr,t)}function rw(r,t,i){const s=this.cache,l=t.length,c=td(i,l);Jn(s,c)||(r.uniform1iv(this.addr,c),$n(s,c));let d;this.type===r.SAMPLER_2D_SHADOW?d=ed(NM):d=DM;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,c[h])}function ow(r,t,i){const s=this.cache,l=t.length,c=td(i,l);Jn(s,c)||(r.uniform1iv(this.addr,c),$n(s,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||OM,c[d])}function lw(r,t,i){const s=this.cache,l=t.length,c=td(i,l);Jn(s,c)||(r.uniform1iv(this.addr,c),$n(s,c));let d;this.type===r.SAMPLER_CUBE_SHADOW?d=ed(LM):d=PM;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,c[h])}function cw(r,t,i){const s=this.cache,l=t.length,c=td(i,l);Jn(s,c)||(r.uniform1iv(this.addr,c),$n(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||UM,c[d])}function uw(r){switch(r){case 5126:return XR;case 35664:return qR;case 35665:return YR;case 35666:return jR;case 35674:return ZR;case 35675:return KR;case 35676:return QR;case 5124:case 35670:return JR;case 35667:case 35671:return $R;case 35668:case 35672:return tw;case 35669:case 35673:return ew;case 5125:return nw;case 36294:return iw;case 36295:return aw;case 36296:return sw;case 35678:case 36198:case 36298:case 36306:case 35682:return rw;case 35679:case 36299:case 36307:return ow;case 35680:case 36300:case 36308:case 36293:return lw;case 36289:case 36303:case 36311:case 36292:return cw}}class fw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=WR(i.type)}}class dw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=uw(i.type)}}class hw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const Jp=/(\w+)(\])?(\[|\.)?/g;function v1(r,t){r.seq.push(t),r.map[t.id]=t}function pw(r,t,i){const s=r.name,l=s.length;for(Jp.lastIndex=0;;){const c=Jp.exec(s),d=Jp.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){v1(i,p===void 0?new fw(h,r,t):new dw(h,r,t));break}else{let g=i.map[h];g===void 0&&(g=new hw(h),v1(i,g)),i=g}}}class Ff{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);pw(h,m,this)}const l=[],c=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function x1(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const mw=37297;let gw=0;function _w(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const M1=new Be;function vw(r){an._getMatrix(M1,an.workingColorSpace,r);const t=`mat3( ${M1.elements.map(i=>i.toFixed(4))} )`;switch(an.getTransfer(r)){case Xf:return[t,"LinearTransferOETF"];case vn:return[t,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function y1(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+_w(r.getShaderSource(t),h)}else return c}function xw(r,t){const i=vw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mw={[k1]:"Linear",[W1]:"Reinhard",[X1]:"Cineon",[q1]:"ACESFilmic",[j1]:"AgX",[Z1]:"Neutral",[Y1]:"Custom"};function yw(r,t){const i=Mw[t];return i===void 0?(we("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tf=new ot;function Sw(){an.getLuminanceCoefficients(Tf);const r=Tf.x.toFixed(4),t=Tf.y.toFixed(4),i=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_c).join(`
`)}function Ew(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function Tw(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),d=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:r.getAttribLocation(t,d),locationSize:h}}return i}function _c(r){return r!==""}function S1(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b1(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function jm(r){return r.replace(Aw,Rw)}function Rw(r,t){const i=We[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jm(i)}const ww=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E1(r){return r.replace(ww,Cw)}function Cw(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function T1(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Dw={[Uf]:"SHADOWMAP_TYPE_PCF",[gc]:"SHADOWMAP_TYPE_VSM"};function Nw(r){return Dw[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lw={[Ec]:"ENVMAP_MODE_REFRACTION"};function Uw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ow={[V1]:"ENVMAP_BLENDING_MULTIPLY",[tE]:"ENVMAP_BLENDING_MIX",[eE]:"ENVMAP_BLENDING_ADD"};function Pw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ow[r.combine]||"ENVMAP_BLENDING_NONE"}function Iw(r,t,i,s){const l=r.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=Nw(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=Uw(i),g=Pw(i),_=bw(i),M=Ew(c),S=l.createProgram();let L,y,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(_c).join(`
`),L.length>0&&(L+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(_c).join(`
`),y.length>0&&(y+=`
`)):(L=[T1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_c).join(`
`),y=[T1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Rs?"#define TONE_MAPPING":"",i.toneMapping!==Rs?We.tonemapping_pars_fragment:"",i.toneMapping!==Rs?yw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,xw("linearToOutputTexel",i.outputColorSpace),Sw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_c).join(`
`)),d=jm(d),d=S1(d,i),d=b1(d,i),h=jm(h),h=S1(h,i),h=b1(h,i),d=E1(d),h=E1(h),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,L=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,y=["#define varying in",i.glslVersion===wx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===wx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=b+L+d,N=b+y+h,A=x1(l,l.VERTEX_SHADER,R),C=x1(l,l.FRAGMENT_SHADER,N);l.attachShader(S,A),l.attachShader(S,C),i.index0AttributeName!==void 0?l.bindAttribLocation(S,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(S,0,"position"),l.linkProgram(S);function D(U){if(r.debug.checkShaderErrors){const O=l.getProgramInfoLog(S)||"",G=l.getShaderInfoLog(A)||"",W=l.getShaderInfoLog(C)||"",z=O.trim(),X=G.trim(),k=W.trim();let Z=!0,Y=!0;if(l.getProgramParameter(S,l.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,S,A,C);else{const V=y1(l,A,"vertex"),j=y1(l,C,"fragment");fn("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(S,l.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+z+`
`+V+`
`+j)}else z!==""?we("WebGLProgram: Program Info Log:",z):(X===""||k==="")&&(Y=!1);Y&&(U.diagnostics={runnable:Z,programLog:z,vertexShader:{log:X,prefix:L},fragmentShader:{log:k,prefix:y}})}l.deleteShader(A),l.deleteShader(C),x=new Ff(l,S),E=Tw(l,S)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=l.getProgramParameter(S,mw)),I},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(S),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=gw++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=A,this.fragmentShader=C,this}let zw=0;class Bw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new Fw(t),i.set(t,s)),s}}class Fw{constructor(t){this.id=zw++,this.code=t,this.usedTimes=0}}function Hw(r){return r===eo||r===Vf||r===kf}function Gw(r,t,i,s,l,c){const d=new fM,h=new Bw,m=new Set,p=[],v=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return m.add(x),x===0?"uv":`uv${x}`}function S(x,E,I,U,O,G){const W=U.fog,z=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||X,k),Y=_[x.type];let V=s.precision;x.precision!==null&&(V=s.getMaxPrecision(x.precision),V!==x.precision&&we("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));const j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=j!==void 0?j.length:0;let ht=0;z.morphAttributes.position!==void 0&&(ht=1),z.morphAttributes.normal!==void 0&&(ht=2),z.morphAttributes.color!==void 0&&(ht=3);let Lt,F,tt,St;if(Y){const ee=ts[Y];Lt=ee.vertexShader,F=ee.fragmentShader}else{Lt=x.vertexShader,F=x.fragmentShader;const ee=h.getVertexShaderStage(x),nn=h.getFragmentShaderStage(x);h.update(x,ee,nn),tt=ee.id,St=nn.id}const gt=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Bt=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,At=!!x.map,Ot=!!x.matcap,se=!!Z,te=se&&Z.isPMREMTexture===!0,Fe=!!x.aoMap,_e=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Ze=!!x.displacementMap,_t=!!x.emissiveMap,Vt=!!x.metalnessMap,jt=!!x.roughnessMap,Ft=x.anisotropy>0,Q=x.clearcoat>0,Yt=x.diffuseRoughness>0,Wt=x.dispersion>0,Nt=x.retroreflectivity>0,ft=x.iridescence>0,at=x.sheen>0,et=x.transmission>0,it=Ft&&!!x.anisotropyMap,P=Q&&!!x.clearcoatMap,w=Q&&!!x.clearcoatNormalMap,$=Q&&!!x.clearcoatRoughnessMap,lt=Yt&&!!x.diffuseRoughnessMap,ct=ft&&!!x.iridescenceMap,Rt=ft&&!!x.iridescenceThicknessMap,Ut=at&&!!x.sheenColorMap,mt=at&&!!x.sheenRoughnessMap,Mt=!!x.specularMap,Ht=!!x.specularColorMap,q=!!x.specularIntensityMap,Dt=et&&!!x.transmissionMap,Tt=et&&!!x.thicknessMap,qt=!!x.gradientMap,Xt=!!x.alphaMap,Zt=x.alphaTest>0,ne=!!x.alphaHash,pe=!!x.extensions;let kt=Rs;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(kt=r.toneMapping);const oe=te?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Le={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:F,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&O.instanceColor!==null,instancingMorph:Bt&&O.morphTexture!==null,outputColorSpace:gt===null?r.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Ot,envMap:se,envMapMode:se&&Z.mapping,envMapPMREM:te,envMapMaxLod:te?oe.length-1:null,envMapSize:te?oe[0].width:null,aoMap:Fe,lightMap:_e,bumpMap:Ae,normalMap:ve,displacementMap:Ze,emissiveMap:_t,normalMapObjectSpace:ve&&x.normalMapType===aE,normalMapTangentSpace:ve&&x.normalMapType===Wm,packedNormalMap:ve&&x.normalMapType===Wm&&Hw(x.normalMap.format),metalnessMap:Vt,roughnessMap:jt,anisotropy:Ft,anisotropyMap:it,clearcoat:Q,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:Yt,diffuseRoughnessMap:lt,dispersion:Wt,retroreflection:Nt,iridescence:ft,iridescenceMap:ct,iridescenceThicknessMap:Rt,sheen:at,sheenColorMap:Ut,sheenRoughnessMap:mt,specularMap:Mt,specularColorMap:Ht,specularIntensityMap:q,transmission:et,transmissionMap:Dt,thicknessMap:Tt,gradientMap:qt,opaque:x.transparent===!1&&x.blending===vc&&x.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Zt,alphaHash:ne,combine:x.combine,mapUv:At&&M(x.map.channel),aoMapUv:Fe&&M(x.aoMap.channel),lightMapUv:_e&&M(x.lightMap.channel),bumpMapUv:Ae&&M(x.bumpMap.channel),normalMapUv:ve&&M(x.normalMap.channel),displacementMapUv:Ze&&M(x.displacementMap.channel),emissiveMapUv:_t&&M(x.emissiveMap.channel),metalnessMapUv:Vt&&M(x.metalnessMap.channel),roughnessMapUv:jt&&M(x.roughnessMap.channel),anisotropyMapUv:it&&M(x.anisotropyMap.channel),clearcoatMapUv:P&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&M(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&M(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:mt&&M(x.sheenRoughnessMap.channel),specularMapUv:Mt&&M(x.specularMap.channel),specularColorMapUv:Ht&&M(x.specularColorMap.channel),specularIntensityMapUv:q&&M(x.specularIntensityMap.channel),transmissionMapUv:Dt&&M(x.transmissionMap.channel),thicknessMapUv:Tt&&M(x.thicknessMap.channel),alphaMapUv:Xt&&M(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||Ft),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(At||Xt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:vt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ht,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.filter(ee=>ee.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&an.getTransfer(x.map.colorSpace)===vn,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&an.getTransfer(x.emissiveMap.colorSpace)===vn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ta,flipSided:x.side===yi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=m.has(1),Le.vertexUv2s=m.has(2),Le.vertexUv3s=m.has(3),m.clear(),Le}function L(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(y(E,x),b(E,x),E.push(r.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function y(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function b(x,E){d.disableAll(),E.instancing&&d.enable(0),E.instancingColor&&d.enable(1),E.instancingMorph&&d.enable(2),E.matcap&&d.enable(3),E.envMap&&d.enable(4),E.normalMapObjectSpace&&d.enable(5),E.normalMapTangentSpace&&d.enable(6),E.clearcoat&&d.enable(7),E.iridescence&&d.enable(8),E.alphaTest&&d.enable(9),E.vertexColors&&d.enable(10),E.vertexAlphas&&d.enable(11),E.vertexUv1s&&d.enable(12),E.vertexUv2s&&d.enable(13),E.vertexUv3s&&d.enable(14),E.vertexTangents&&d.enable(15),E.anisotropy&&d.enable(16),E.alphaHash&&d.enable(17),E.batching&&d.enable(18),E.dispersion&&d.enable(19),E.retroreflection&&d.enable(24),E.diffuseRoughness&&d.enable(25),E.batchingColor&&d.enable(20),E.gradientMap&&d.enable(21),E.packedNormalMap&&d.enable(22),E.vertexNormals&&d.enable(23),x.push(d.mask),d.disableAll(),E.fog&&d.enable(0),E.useFog&&d.enable(1),E.flatShading&&d.enable(2),E.logarithmicDepthBuffer&&d.enable(3),E.reversedDepthBuffer&&d.enable(4),E.skinning&&d.enable(5),E.morphTargets&&d.enable(6),E.morphNormals&&d.enable(7),E.morphColors&&d.enable(8),E.premultipliedAlpha&&d.enable(9),E.shadowMapEnabled&&d.enable(10),E.doubleSided&&d.enable(11),E.flipSided&&d.enable(12),E.useDepthPacking&&d.enable(13),E.dithering&&d.enable(14),E.transmission&&d.enable(15),E.sheen&&d.enable(16),E.opaque&&d.enable(17),E.pointsUvs&&d.enable(18),E.decodeVideoTexture&&d.enable(19),E.decodeVideoTextureEmissive&&d.enable(20),E.alphaToCoverage&&d.enable(21),E.numLightProbeGrids>0&&d.enable(22),E.hasPositionAttribute&&d.enable(23),x.push(d.mask)}function R(x){const E=_[x.type];let I;if(E){const U=ts[E];I=SM.clone(U.uniforms)}else I=x.uniforms;return I}function N(x,E){let I=v.get(E);return I!==void 0?++I.usedTimes:(I=new Iw(r,E,x,l),p.push(I),v.set(E,I)),I}function A(x){if(--x.usedTimes===0){const E=p.indexOf(x);p[E]=p[p.length-1],p.pop(),v.delete(x.cacheKey),x.destroy()}}function C(x){h.remove(x)}function D(){h.dispose()}return{getParameters:S,getProgramCacheKey:L,getUniforms:R,acquireProgram:N,releaseProgram:A,releaseShaderCache:C,programs:p,dispose:D}}function Vw(){let r=new WeakMap;function t(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function kw(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function A1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function R1(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function d(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function h(_,M,S,L,y,b){let R=r[t];return R===void 0?(R={id:_.id,object:_,geometry:M,material:S,materialVariant:d(_),groupOrder:L,renderOrder:_.renderOrder,z:y,group:b},r[t]=R):(R.id=_.id,R.object=_,R.geometry=M,R.material=S,R.materialVariant=d(_),R.groupOrder=L,R.renderOrder=_.renderOrder,R.z=y,R.group=b),t++,R}function m(_,M,S,L,y,b,R){R.reversedDepth===!0&&(y=-y);const N=h(_,M,S,L,y,b);S.transmission>0?s.push(N):S.transparent===!0?l.push(N):i.push(N)}function p(_,M,S,L,y,b){const R=h(_,M,S,L,y,b);S.transmission>0?s.unshift(R):S.transparent===!0?l.unshift(R):i.unshift(R)}function v(_,M){i.length>1&&i.sort(_||kw),s.length>1&&s.sort(M||A1),l.length>1&&l.sort(M||A1)}function g(){for(let _=t,M=r.length;_<M;_++){const S=r[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:p,finish:g,sort:v}}function Ww(){let r=new WeakMap;function t(s,l){const c=r.get(s);let d;return c===void 0?(d=new R1,r.set(s,[d])):l>=c.length?(d=new R1,c.push(d)):d=c[l],d}function i(){r=new WeakMap}return{get:t,dispose:i}}function Xw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ot,color:new ae};break;case"SpotLight":i={position:new ot,direction:new ot,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new ae,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":i={color:new ae,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return r[t.id]=i,i}}}function qw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let Yw=0;function jw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Zw(r){const t=new Xw,i=qw(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new ot);const l=new ot,c=new Mn,d=new Mn;function h(p){let v=0,g=0,_=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let M=0,S=0,L=0,y=0,b=0,R=0,N=0,A=0,C=0,D=0,x=0,E=0,I=0,U=0;p.sort(jw);for(let G=0,W=p.length;G<W;G++){const z=p[G],X=z.color,k=z.intensity,Z=z.distance;let Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===eo?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=X.r*k,g+=X.g*k,_+=X.b*k;else if(z.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(z.sh.coefficients[V],k);U++}else if(z.isSunLight){const V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const j=z.shadow,nt=i.get(z);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),s.sunShadow[S]=nt,s.sunShadowMap[S]=Y;const ht=j.getViewportCount();for(let Lt=0;Lt<ht;Lt++)s.sunShadowMatrix[L+Lt]=j.getMatrix(Lt),s.sunShadowCascade[L+Lt]=j._cascadeData[Lt];L+=ht,S++}s.sun[M]=V,M++}else if(z.isDirectionalLight){const V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const j=z.shadow,nt=i.get(z);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,s.directionalShadow[y]=nt,s.directionalShadowMap[y]=Y,s.directionalShadowMatrix[y]=z.shadow.matrix,C++}s.directional[y]=V,y++}else if(z.isSpotLight){const V=t.get(z);V.position.setFromMatrixPosition(z.matrixWorld),V.color.copy(X).multiplyScalar(k),V.distance=Z,V.coneCos=Math.cos(z.angle),V.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),V.decay=z.decay,s.spot[R]=V;const j=z.shadow;if(z.map&&(s.spotLightMap[E]=z.map,E++,j.updateMatrices(z),z.castShadow&&I++),s.spotLightMatrix[R]=j.matrix,z.castShadow){const nt=i.get(z);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,s.spotShadow[R]=nt,s.spotShadowMap[R]=Y,x++}R++}else if(z.isRectAreaLight){const V=t.get(z);V.color.copy(X).multiplyScalar(k),V.halfWidth.set(z.width*.5,0,0),V.halfHeight.set(0,z.height*.5,0),s.rectArea[N]=V,N++}else if(z.isPointLight){const V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),V.distance=z.distance,V.decay=z.decay,z.castShadow){const j=z.shadow,nt=i.get(z);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,s.pointShadow[b]=nt,s.pointShadowMap[b]=Y,s.pointShadowMatrix[b]=z.shadow.matrix,D++}s.point[b]=V,b++}else if(z.isHemisphereLight){const V=t.get(z);V.skyColor.copy(z.color).multiplyScalar(k),V.groundColor.copy(z.groundColor).multiplyScalar(k),s.hemi[A]=V,A++}}N>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=re.LTC_FLOAT_1,s.rectAreaLTC2=re.LTC_FLOAT_2):(s.rectAreaLTC1=re.LTC_HALF_1,s.rectAreaLTC2=re.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=_;const O=s.hash;(O.sunLength!==M||O.directionalLength!==y||O.pointLength!==b||O.spotLength!==R||O.rectAreaLength!==N||O.hemiLength!==A||O.numSunShadows!==S||O.numDirectionalShadows!==C||O.numPointShadows!==D||O.numSpotShadows!==x||O.numSpotMaps!==E||O.numLightProbes!==U)&&(s.sun.length=M,s.directional.length=y,s.spot.length=R,s.rectArea.length=N,s.point.length=b,s.hemi.length=A,s.sunShadow.length=S,s.sunShadowMap.length=S,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=C,s.directionalShadowMap.length=C,s.directionalShadowMatrix.length=C,s.pointShadow.length=D,s.pointShadowMap.length=D,s.pointShadowMatrix.length=D,s.spotShadow.length=x,s.spotShadowMap.length=x,s.spotLightMatrix.length=x+E-I,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=U,O.sunLength=M,O.directionalLength=y,O.pointLength=b,O.spotLength=R,O.rectAreaLength=N,O.hemiLength=A,O.numSunShadows=S,O.numDirectionalShadows=C,O.numPointShadows=D,O.numSpotShadows=x,O.numSpotMaps=E,O.numLightProbes=U,s.version=Yw++)}function m(p,v){let g=0,_=0,M=0,S=0,L=0,y=0;const b=v.matrixWorldInverse;for(let R=0,N=p.length;R<N;R++){const A=p[R];if(A.isSunLight){const C=s.sun[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(b),g++}else if(A.isDirectionalLight){const C=s.directional[_];C.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(b),_++}else if(A.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(b),C.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(b),S++}else if(A.isRectAreaLight){const C=s.rectArea[L];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(b),d.identity(),c.copy(A.matrixWorld),c.premultiply(b),d.extractRotation(c),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),L++}else if(A.isPointLight){const C=s.point[M];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(b),M++}else if(A.isHemisphereLight){const C=s.hemi[y];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(b),y++}}}return{setup:h,setupView:m,state:s}}function w1(r){const t=new Zw(r),i=[],s=[],l=[];function c(g){v.camera=g,i.length=0,s.length=0,l.length=0}function d(g){g.isLightProbeGrid?l.push(g):i.push(g)}function h(g){s.push(g)}function m(){t.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function p(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function Kw(r){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new w1(r),t.set(l,[h])):c>=d.length?(h=new w1(r),d.push(h)):h=d[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const Qw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$w=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],tC=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],C1=new Mn,hc=new ot,$p=new ot;function eC(r,t,i){let s=new Cc;const l=new ke,c=new ke,d=new In,h=new uT,m=new fT,p={},v=i.maxTextureSize,g={[yr]:yi,[yi]:yr,[ta]:ta},_=new xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Qw,fragmentShader:Jw}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const S=new Nn;S.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new xn(S,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let b=this.type;this.render=function(D,x,E){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===P2&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uf);const I=r.getRenderTarget(),U=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),G=r.state;G.setBlending(sl),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=b!==this.type;W&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(X=>X.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,X=D.length;z<X;z++){const k=D[z],Z=k.shadow;if(Z===void 0){we("WebGLShadowMap:",k,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const Y=Z.getFrameExtents();l.multiply(Y),c.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Y.x),l.x=c.x*Y.x,Z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Y.y),l.y=c.y*Y.y,Z.mapSize.y=c.y));const V=r.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=V,Z.map===null||W===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===gc){if(k.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new es(l.x,l.y,{format:eo,type:is,minFilter:si,magFilter:si,generateMipmaps:!1}),Z.map.texture.name=k.name+".shadowMap",Z.map.depthTexture=new dl(l.x,l.y,Ua),Z.map.depthTexture.name=k.name+".shadowMapDepth",Z.map.depthTexture.format=Sr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pi,Z.map.depthTexture.magFilter=pi}else k.isPointLight?(Z.map=new p0(l.x),Z.map.depthTexture=new xM(l.x,ns)):(Z.map=new es(l.x,l.y),Z.map.depthTexture=new dl(l.x,l.y,ns)),Z.map.depthTexture.name=k.name+".shadowMap",Z.map.depthTexture.format=Sr,this.type===Uf?(Z.map.depthTexture.compareFunction=V?aM:iM,Z.map.depthTexture.minFilter=si,Z.map.depthTexture.magFilter=si):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pi,Z.map.depthTexture.magFilter=pi);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==l.x||Z.map.height!==l.y)&&Z.map.setSize(l.x,l.y);const j=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();k.isPointLight!==!0&&Z.updateMatrices(k,E);const nt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:E.layers;for(let ht=0;ht<j;ht++){const Lt=Z.getCamera(ht);if(k.isPointLight){const F=Z.camera,tt=Z.matrix,St=k.distance||F.far;St!==F.far&&(F.far=St,F.updateProjectionMatrix()),hc.setFromMatrixPosition(k.matrixWorld),F.position.copy(hc),$p.copy(F.position),$p.add($w[ht]),F.up.copy(tC[ht]),F.lookAt($p),F.updateMatrixWorld(),tt.makeTranslation(-hc.x,-hc.y,-hc.z),C1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(C1,F.coordinateSystem,F.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)r.setRenderTarget(Z.map,ht),r.clear();else{ht===0&&(r.setRenderTarget(Z.map),r.clear());const F=Z.getViewport(ht);d.set(c.x*F.x,c.y*F.y,c.x*F.z,c.y*F.w),G.viewport(d)}s=Z.getFrustum(ht),A(x,E,Lt,k,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===gc&&R(Z,E),Z.needsUpdate=!1}b=this.type,y.needsUpdate=!1,r.setRenderTarget(I,U,O)};function R(D,x){const E=t.update(L);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null?D.mapPass=new es(l.x,l.y,{format:eo,type:is}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),_.uniforms.shadow_pass.value=D.map.depthTexture,_.uniforms.resolution.value.set(D.map.width,D.map.height),_.uniforms.radius.value=D.radius,r.setRenderTarget(D.mapPass),r.clear(),r.renderBufferDirect(x,null,E,_,L,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value.set(D.map.width,D.map.height),M.uniforms.radius.value=D.radius,r.setRenderTarget(D.map),r.clear(),r.renderBufferDirect(x,null,E,M,L,null)}function N(D,x,E,I){let U=null;const O=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(O!==void 0)U=O;else if(U=E.isPointLight===!0?m:h,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const G=U.uuid,W=x.uuid;let z=p[G];z===void 0&&(z={},p[G]=z);let X=z[W];X===void 0&&(X=U.clone(),z[W]=X,x.addEventListener("dispose",C)),U=X}if(U.visible=x.visible,U.wireframe=x.wireframe,I===gc?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:g[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const G=r.properties.get(U);G.light=E}return U}function A(D,x,E,I,U,O){if(D.visible===!1)return;if(D.layers.test(U)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&O===gc)&&(!D.frustumCulled||D.intersectsFrustum(s))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);const z=t.update(D),X=D.material;if(Array.isArray(X)){const k=z.groups;for(let Z=0,Y=k.length;Z<Y;Z++){const V=k[Z],j=X[V.materialIndex];if(j&&j.visible){const nt=N(D,j,I,O);D.onBeforeShadow(r,D,x,E,z,nt,V),r.renderBufferDirect(E,null,z,nt,D,V),D.onAfterShadow(r,D,x,E,z,nt,V)}}}else if(X.visible){const k=N(D,X,I,O);D.onBeforeShadow(r,D,x,E,z,k,null),r.renderBufferDirect(E,null,z,k,D,null),D.onAfterShadow(r,D,x,E,z,k,null)}}const W=D.children;for(let z=0,X=W.length;z<X;z++)A(W[z],x,E,I,U,O)}function C(D){D.target.removeEventListener("dispose",C);for(const E in p){const I=p[E],U=D.target.uuid;U in I&&(I[U].dispose(),delete I[U])}}}function nC(r,t){function i(){let q=!1;const Dt=new In;let Tt=null;const qt=new In(0,0,0,0);return{setMask:function(Xt){Tt!==Xt&&!q&&(r.colorMask(Xt,Xt,Xt,Xt),Tt=Xt)},setLocked:function(Xt){q=Xt},setClear:function(Xt,Zt,ne,pe,kt){kt===!0&&(Xt*=pe,Zt*=pe,ne*=pe),Dt.set(Xt,Zt,ne,pe),qt.equals(Dt)===!1&&(r.clearColor(Xt,Zt,ne,pe),qt.copy(Dt))},reset:function(){q=!1,Tt=null,qt.set(-1,0,0,0)}}}function s(){let q=!1,Dt=!1,Tt=null,qt=null,Xt=null;return{setReversed:function(Zt){if(Dt!==Zt){const ne=t.get("EXT_clip_control");Zt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Dt=Zt;const pe=Xt;Xt=null,this.setClear(pe)}},getReversed:function(){return Dt},setTest:function(Zt){Zt?vt(r.DEPTH_TEST):Bt(r.DEPTH_TEST)},setMask:function(Zt){Tt!==Zt&&!q&&(r.depthMask(Zt),Tt=Zt)},setFunc:function(Zt){if(Dt&&(Zt=gE[Zt]),qt!==Zt){switch(Zt){case rm:r.depthFunc(r.NEVER);break;case om:r.depthFunc(r.ALWAYS);break;case lm:r.depthFunc(r.LESS);break;case bc:r.depthFunc(r.LEQUAL);break;case cm:r.depthFunc(r.EQUAL);break;case um:r.depthFunc(r.GEQUAL);break;case fm:r.depthFunc(r.GREATER);break;case dm:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}qt=Zt}},setLocked:function(Zt){q=Zt},setClear:function(Zt){Xt!==Zt&&(Xt=Zt,Dt&&(Zt=1-Zt),r.clearDepth(Zt))},reset:function(){q=!1,Tt=null,qt=null,Xt=null,Dt=!1}}}function l(){let q=!1,Dt=null,Tt=null,qt=null,Xt=null,Zt=null,ne=null,pe=null,kt=null;return{setTest:function(oe){q||(oe?vt(r.STENCIL_TEST):Bt(r.STENCIL_TEST))},setMask:function(oe){Dt!==oe&&!q&&(r.stencilMask(oe),Dt=oe)},setFunc:function(oe,Le,ee){(Tt!==oe||qt!==Le||Xt!==ee)&&(r.stencilFunc(oe,Le,ee),Tt=oe,qt=Le,Xt=ee)},setOp:function(oe,Le,ee){(Zt!==oe||ne!==Le||pe!==ee)&&(r.stencilOp(oe,Le,ee),Zt=oe,ne=Le,pe=ee)},setLocked:function(oe){q=oe},setClear:function(oe){kt!==oe&&(r.clearStencil(oe),kt=oe)},reset:function(){q=!1,Dt=null,Tt=null,qt=null,Xt=null,Zt=null,ne=null,pe=null,kt=null}}}const c=new i,d=new s,h=new l;let m={};const p=new WeakMap;let v={},g={},_={},M=new WeakMap,S=[],L=null,y=!1,b=null,R=null,N=null,A=null,C=null,D=null,x=null,E=new ae(0,0,0),I=0,U=!1,O=null,G=null,W=null,z=null,X=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Y=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=Y>=2);let j=null,nt={};const ht=r.getParameter(r.SCISSOR_BOX),Lt=r.getParameter(r.VIEWPORT),F=new In().fromArray(ht),tt=new In().fromArray(Lt);function St(q,Dt,Tt,qt){const Xt=new Uint8Array(4),Zt=r.createTexture();r.bindTexture(q,Zt),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<Tt;ne++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Dt,0,r.RGBA,1,1,qt,0,r.RGBA,r.UNSIGNED_BYTE,Xt):r.texImage2D(Dt+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Xt);return Zt}const gt={};gt[r.TEXTURE_2D]=St(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=St(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=St(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=St(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),vt(r.DEPTH_TEST),d.setFunc(bc),Ae(!1),ve(Tx),vt(r.CULL_FACE),Fe(sl);function vt(q){v[q]!==!0&&(r.enable(q),v[q]=!0)}function Bt(q){v[q]!==!1&&(r.disable(q),v[q]=!1)}function Pt(q,Dt){return _[q]!==Dt?(r.bindFramebuffer(q,Dt),_[q]=Dt,q===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Dt),q===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Dt),!0):!1}function At(q,Dt){let Tt=S,qt=!1;if(q){Tt=M.get(Dt),Tt===void 0&&(Tt=[],M.set(Dt,Tt));const Xt=q.textures;if(Tt.length!==Xt.length||Tt[0]!==r.COLOR_ATTACHMENT0){for(let Zt=0,ne=Xt.length;Zt<ne;Zt++)Tt[Zt]=r.COLOR_ATTACHMENT0+Zt;Tt.length=Xt.length,qt=!0}}else Tt[0]!==r.BACK&&(Tt[0]=r.BACK,qt=!0);qt&&r.drawBuffers(Tt)}function Ot(q){return L!==q?(r.useProgram(q),L=q,!0):!1}const se={[al]:r.FUNC_ADD,[z2]:r.FUNC_SUBTRACT,[B2]:r.FUNC_REVERSE_SUBTRACT};se[F2]=r.MIN,se[H2]=r.MAX;const te={[G2]:r.ZERO,[V2]:r.ONE,[k2]:r.SRC_COLOR,[H1]:r.SRC_ALPHA,[Z2]:r.SRC_ALPHA_SATURATE,[Y2]:r.DST_COLOR,[X2]:r.DST_ALPHA,[W2]:r.ONE_MINUS_SRC_COLOR,[G1]:r.ONE_MINUS_SRC_ALPHA,[j2]:r.ONE_MINUS_DST_COLOR,[q2]:r.ONE_MINUS_DST_ALPHA,[K2]:r.CONSTANT_COLOR,[Q2]:r.ONE_MINUS_CONSTANT_COLOR,[J2]:r.CONSTANT_ALPHA,[$2]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(q,Dt,Tt,qt,Xt,Zt,ne,pe,kt,oe){if(q===sl){y===!0&&(Bt(r.BLEND),y=!1);return}if(y===!1&&(vt(r.BLEND),y=!0),q!==I2){if(q!==b||oe!==U){if((R!==al||C!==al)&&(r.blendEquation(r.FUNC_ADD),R=al,C=al),oe)switch(q){case vc:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rl:r.blendFunc(r.ONE,r.ONE);break;case Ax:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rx:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:fn("WebGLState: Invalid blending: ",q);break}else switch(q){case vc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ax:fn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rx:fn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fn("WebGLState: Invalid blending: ",q);break}N=null,A=null,D=null,x=null,E.set(0,0,0),I=0,b=q,U=oe}return}Xt=Xt||Dt,Zt=Zt||Tt,ne=ne||qt,(Dt!==R||Xt!==C)&&(r.blendEquationSeparate(se[Dt],se[Xt]),R=Dt,C=Xt),(Tt!==N||qt!==A||Zt!==D||ne!==x)&&(r.blendFuncSeparate(te[Tt],te[qt],te[Zt],te[ne]),N=Tt,A=qt,D=Zt,x=ne),(pe.equals(E)===!1||kt!==I)&&(r.blendColor(pe.r,pe.g,pe.b,kt),E.copy(pe),I=kt),b=q,U=!1}function _e(q,Dt){q.side===ta?Bt(r.CULL_FACE):vt(r.CULL_FACE);let Tt=q.side===yi;Dt&&(Tt=!Tt),Ae(Tt),q.blending===vc&&q.transparent===!1?Fe(sl):Fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),c.setMask(q.colorWrite);const qt=q.stencilWrite;h.setTest(qt),qt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),_t(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(q){O!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),O=q)}function ve(q){q!==U2?(vt(r.CULL_FACE),q!==G&&(q===Tx?r.cullFace(r.BACK):q===O2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Bt(r.CULL_FACE),G=q}function Ze(q){q!==W&&(Z&&r.lineWidth(q),W=q)}function _t(q,Dt,Tt){q?(vt(r.POLYGON_OFFSET_FILL),(z!==Dt||X!==Tt)&&(z=Dt,X=Tt,d.getReversed()&&(Dt=-Dt,Tt=-Tt),r.polygonOffset(Dt,Tt))):Bt(r.POLYGON_OFFSET_FILL)}function Vt(q){q?vt(r.SCISSOR_TEST):Bt(r.SCISSOR_TEST)}function jt(q){q===void 0&&(q=r.TEXTURE0+k-1),j!==q&&(r.activeTexture(q),j=q)}function Ft(q,Dt,Tt){Tt===void 0&&(j===null?Tt=r.TEXTURE0+k-1:Tt=j);let qt=nt[Tt];qt===void 0&&(qt={type:void 0,texture:void 0},nt[Tt]=qt),(qt.type!==q||qt.texture!==Dt)&&(j!==Tt&&(r.activeTexture(Tt),j=Tt),r.bindTexture(q,Dt||gt[q]),qt.type=q,qt.texture=Dt)}function Q(){const q=nt[j];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Yt(){try{r.compressedTexImage2D(...arguments)}catch(q){fn("WebGLState:",q)}}function Wt(){try{r.compressedTexImage3D(...arguments)}catch(q){fn("WebGLState:",q)}}function Nt(){try{r.texSubImage2D(...arguments)}catch(q){fn("WebGLState:",q)}}function ft(){try{r.texSubImage3D(...arguments)}catch(q){fn("WebGLState:",q)}}function at(){try{r.compressedTexSubImage2D(...arguments)}catch(q){fn("WebGLState:",q)}}function et(){try{r.compressedTexSubImage3D(...arguments)}catch(q){fn("WebGLState:",q)}}function it(){try{r.texStorage2D(...arguments)}catch(q){fn("WebGLState:",q)}}function P(){try{r.texStorage3D(...arguments)}catch(q){fn("WebGLState:",q)}}function w(){try{r.texImage2D(...arguments)}catch(q){fn("WebGLState:",q)}}function $(){try{r.texImage3D(...arguments)}catch(q){fn("WebGLState:",q)}}function lt(q){return g[q]!==void 0?g[q]:r.getParameter(q)}function ct(q,Dt){g[q]!==Dt&&(r.pixelStorei(q,Dt),g[q]=Dt)}function Rt(q){F.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),F.copy(q))}function Ut(q){tt.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),tt.copy(q))}function mt(q,Dt){let Tt=p.get(Dt);Tt===void 0&&(Tt=new WeakMap,p.set(Dt,Tt));let qt=Tt.get(q);qt===void 0&&(qt=r.getUniformBlockIndex(Dt,q.name),r.uniformBlockBinding(Dt,qt,qt),Tt.set(q,qt))}function Mt(q,Dt,Tt){const Xt=p.get(Dt).get(q);m[Xt]!==Tt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Xt,Tt),m[Xt]=Tt)}function Ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},g={},j=null,nt={},_={},m={},M=new WeakMap,S=[],L=null,y=!1,b=null,R=null,N=null,A=null,C=null,D=null,x=null,E=new ae(0,0,0),I=0,U=!1,O=null,G=null,W=null,z=null,X=null,F.set(0,0,r.canvas.width,r.canvas.height),tt.set(0,0,r.canvas.width,r.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:vt,disable:Bt,bindFramebuffer:Pt,drawBuffers:At,useProgram:Ot,setBlending:Fe,setMaterial:_e,setFlipSided:Ae,setCullFace:ve,setLineWidth:Ze,setPolygonOffset:_t,setScissorTest:Vt,activeTexture:jt,bindTexture:Ft,unbindTexture:Q,compressedTexImage2D:Yt,compressedTexImage3D:Wt,texImage2D:w,texImage3D:$,pixelStorei:ct,getParameter:lt,updateUBOMapping:mt,uniformBlockBinding:Mt,texStorage2D:it,texStorage3D:P,texSubImage2D:Nt,texSubImage3D:ft,compressedTexSubImage2D:at,compressedTexSubImage3D:et,scissor:Rt,viewport:Ut,reset:Ht}}function iC(r,t,i,s,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ke,v=new WeakMap,g=new Set;let _;const M=new WeakMap,S=new Set,L=new FinalizationRegistry(P=>S.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,w){return y?new OffscreenCanvas(P,w):Rc("canvas")}function R(P,w,$){let lt=1;const ct=it(P);if((ct.width>$||ct.height>$)&&(lt=$/Math.max(ct.width,ct.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Rt=Math.floor(lt*ct.width),Ut=Math.floor(lt*ct.height);_===void 0&&(_=b(Rt,Ut));const mt=w?b(Rt,Ut):_;return mt.width=Rt,mt.height=Ut,mt.getContext("2d").drawImage(P,0,0,Rt,Ut),we("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Rt+"x"+Ut+")."),mt}else return"data"in P&&we("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function N(P){return P.generateMipmaps}function A(P){r.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(P,w,$,lt,ct,Rt=!1){if(P!==null){if(r[P]!==void 0)return r[P];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;lt&&(Ut=t.get("EXT_texture_norm16"),Ut||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=w;if(w===r.RED&&($===r.FLOAT&&(mt=r.R32F),$===r.HALF_FLOAT&&(mt=r.R16F),$===r.UNSIGNED_BYTE&&(mt=r.R8),$===r.UNSIGNED_SHORT&&Ut&&(mt=Ut.R16_EXT),$===r.SHORT&&Ut&&(mt=Ut.R16_SNORM_EXT)),w===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(mt=r.R8UI),$===r.UNSIGNED_SHORT&&(mt=r.R16UI),$===r.UNSIGNED_INT&&(mt=r.R32UI),$===r.BYTE&&(mt=r.R8I),$===r.SHORT&&(mt=r.R16I),$===r.INT&&(mt=r.R32I)),w===r.RG&&($===r.FLOAT&&(mt=r.RG32F),$===r.HALF_FLOAT&&(mt=r.RG16F),$===r.UNSIGNED_BYTE&&(mt=r.RG8),$===r.UNSIGNED_SHORT&&Ut&&(mt=Ut.RG16_EXT),$===r.SHORT&&Ut&&(mt=Ut.RG16_SNORM_EXT)),w===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(mt=r.RG8UI),$===r.UNSIGNED_SHORT&&(mt=r.RG16UI),$===r.UNSIGNED_INT&&(mt=r.RG32UI),$===r.BYTE&&(mt=r.RG8I),$===r.SHORT&&(mt=r.RG16I),$===r.INT&&(mt=r.RG32I)),w===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(mt=r.RGB8UI),$===r.UNSIGNED_SHORT&&(mt=r.RGB16UI),$===r.UNSIGNED_INT&&(mt=r.RGB32UI),$===r.BYTE&&(mt=r.RGB8I),$===r.SHORT&&(mt=r.RGB16I),$===r.INT&&(mt=r.RGB32I)),w===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(mt=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(mt=r.RGBA16UI),$===r.UNSIGNED_INT&&(mt=r.RGBA32UI),$===r.BYTE&&(mt=r.RGBA8I),$===r.SHORT&&(mt=r.RGBA16I),$===r.INT&&(mt=r.RGBA32I)),w===r.RGB&&($===r.UNSIGNED_SHORT&&Ut&&(mt=Ut.RGB16_EXT),$===r.SHORT&&Ut&&(mt=Ut.RGB16_SNORM_EXT),$===r.UNSIGNED_INT_5_9_9_9_REV&&(mt=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(mt=r.R11F_G11F_B10F)),w===r.RGBA){const Mt=Rt?Xf:an.getTransfer(ct);$===r.FLOAT&&(mt=r.RGBA32F),$===r.HALF_FLOAT&&(mt=r.RGBA16F),$===r.UNSIGNED_BYTE&&(mt=Mt===vn?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT&&Ut&&(mt=Ut.RGBA16_EXT),$===r.SHORT&&Ut&&(mt=Ut.RGBA16_SNORM_EXT),$===r.UNSIGNED_SHORT_4_4_4_4&&(mt=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(mt=r.RGB5_A1)}return(mt===r.R16F||mt===r.R32F||mt===r.RG16F||mt===r.RG32F||mt===r.RGBA16F||mt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function x(P,w){let $;return P?w===null||w===ns||w===ul?$=r.DEPTH24_STENCIL8:w===Ua?$=r.DEPTH32F_STENCIL8:w===Tc&&($=r.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ns||w===ul?$=r.DEPTH_COMPONENT24:w===Ua?$=r.DEPTH_COMPONENT32F:w===Tc&&($=r.DEPTH_COMPONENT16),$}function E(P,w){return N(P)===!0||P.isFramebufferTexture&&P.minFilter!==pi&&P.minFilter!==si?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){const w=new WeakRef(P);s.get(P).__ref=w,S.add(w),L.register(P,w,w)}function U(P){const w=s.get(P).__ref;w!==void 0&&(S.delete(w),L.unregister(w))}function O(P){W(P.target)}function G(P){z(P.target)}function W(P){P.removeEventListener("dispose",O),U(P),k(P),P.isVideoTexture&&v.delete(P),P.isHTMLTexture&&g.delete(P)}function z(P){P.removeEventListener("dispose",G),U(P),Y(P)}function X(){for(const P of S){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):W(w))}S.clear(),g.clear()}function k(P){const w=s.get(P);if(w.__webglInit===void 0)return;const $=P.source,lt=M.get($);if(lt){const ct=lt[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&Z(P),Object.keys(lt).length===0&&M.delete($)}s.remove(P)}function Z(P){const w=s.get(P);r.deleteTexture(w.__webglTexture);const $=P.source,lt=M.get($);delete lt[w.__cacheKey],d.memory.textures--}function Y(P){const w=s.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const $=P.depthTexture;if($&&$.renderTarget===P&&W($),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let Rt=0;Rt<w.__webglFramebuffer[ct].length;Rt++)r.deleteFramebuffer(w.__webglFramebuffer[ct][Rt]);else r.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)r.deleteFramebuffer(w.__webglFramebuffer[ct]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const lt=P.textures;for(let ct=0,Rt=lt.length;ct<Rt;ct++){const Ut=s.get(lt[ct]);Ut.__webglTexture&&(r.deleteTexture(Ut.__webglTexture),d.memory.textures--),s.remove(lt[ct])}s.remove(P)}let V=0;function j(){V=0}function nt(){return V}function ht(P){V=P}function Lt(){const P=V;return P>=l.maxTextures&&we("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),V+=1,P}function F(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function tt(P,w){const $=s.get(P);if(P.isVideoTexture&&at(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const lt=P.image;if(lt===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{_e($,P,w);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+w)}function St(P,w){const $=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,w);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+w)}function gt(P,w){const $=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,w);return}i.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+w)}function vt(P,w){const $=s.get(P);if(P.version>0&&$.__version!==P.version){Ae($,P,w);return}i.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+w)}const Bt={[Pa]:r.REPEAT,[na]:r.CLAMP_TO_EDGE,[hm]:r.MIRRORED_REPEAT},Pt={[pi]:r.NEAREST,[nE]:r.NEAREST_MIPMAP_NEAREST,[Ju]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[Ap]:r.LINEAR_MIPMAP_NEAREST,[ia]:r.LINEAR_MIPMAP_LINEAR},At={[rE]:r.NEVER,[sM]:r.ALWAYS,[oE]:r.LESS,[iM]:r.LEQUAL,[lE]:r.EQUAL,[aM]:r.GEQUAL,[cE]:r.GREATER,[uE]:r.NOTEQUAL};function Ot(P,w){if(w.type===Ua&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===si||w.magFilter===Ap||w.magFilter===Ju||w.magFilter===ia||w.minFilter===si||w.minFilter===Ap||w.minFilter===Ju||w.minFilter===ia)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Bt[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Bt[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Bt[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Pt[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Pt[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pi||w.minFilter!==Ju&&w.minFilter!==ia||w.type===Ua&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function se(P,w){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",O),I(w));const lt=w.source;let ct=M.get(lt);ct===void 0&&(ct={},M.set(lt,ct));const Rt=F(w);if(Rt!==P.__cacheKey){ct[Rt]===void 0&&(ct[Rt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,$=!0),ct[Rt].usedTimes++;const Ut=ct[P.__cacheKey];Ut!==void 0&&(ct[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&Z(w)),P.__cacheKey=Rt,P.__webglTexture=ct[Rt].texture}return $}function te(P,w,$){return Math.floor(Math.floor(P/$)/w)}function Fe(P,w,$,lt){const Rt=P.updateRanges;if(Rt.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,$,lt,w.data);else{Rt.sort((q,Dt)=>q.start-Dt.start);let Ut=0;for(let q=1;q<Rt.length;q++){const Dt=Rt[Ut],Tt=Rt[q],qt=Dt.start+Dt.count,Xt=te(Tt.start,w.width,4),Zt=te(Dt.start,w.width,4);Tt.start<=qt+1&&Xt===Zt&&te(Tt.start+Tt.count-1,w.width,4)===Xt?Dt.count=Math.max(Dt.count,Tt.start+Tt.count-Dt.start):(++Ut,Rt[Ut]=Tt)}Rt.length=Ut+1;const mt=i.getParameter(r.UNPACK_ROW_LENGTH),Mt=i.getParameter(r.UNPACK_SKIP_PIXELS),Ht=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let q=0,Dt=Rt.length;q<Dt;q++){const Tt=Rt[q],qt=Math.floor(Tt.start/4),Xt=Math.ceil(Tt.count/4),Zt=qt%w.width,ne=Math.floor(qt/w.width),pe=Xt,kt=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(r.UNPACK_SKIP_ROWS,ne),i.texSubImage2D(r.TEXTURE_2D,0,Zt,ne,pe,kt,$,lt,w.data)}P.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,mt),i.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(r.UNPACK_SKIP_ROWS,Ht)}}function _e(P,w,$){let lt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=r.TEXTURE_3D);const ct=se(P,w),Rt=w.source;i.bindTexture(lt,P.__webglTexture,r.TEXTURE0+$);const Ut=s.get(Rt);if(Rt.version!==Ut.__version||ct===!0){if(i.activeTexture(r.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const kt=an.getPrimaries(an.workingColorSpace),oe=w.colorSpace===mr?null:an.getPrimaries(w.colorSpace),Le=w.colorSpace===mr||kt===oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}i.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let Mt=R(w.image,!1,l.maxTextureSize);Mt=et(w,Mt);const Ht=c.convert(w.format,w.colorSpace),q=c.convert(w.type);let Dt=D(w.internalFormat,Ht,q,w.normalized,w.colorSpace,w.isVideoTexture);Ot(lt,w);let Tt;const qt=w.mipmaps,Xt=w.isVideoTexture!==!0,Zt=Ut.__version===void 0||ct===!0,ne=Rt.dataReady,pe=E(w,Mt);if(w.isDepthTexture)Dt=x(w.format===_r,w.type),Zt&&(Xt?i.texStorage2D(r.TEXTURE_2D,1,Dt,Mt.width,Mt.height):i.texImage2D(r.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,Ht,q,null));else if(w.isDataTexture)if(qt.length>0){Xt&&Zt&&i.texStorage2D(r.TEXTURE_2D,pe,Dt,qt[0].width,qt[0].height);for(let kt=0,oe=qt.length;kt<oe;kt++)Tt=qt[kt],Xt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Ht,q,Tt.data):i.texImage2D(r.TEXTURE_2D,kt,Dt,Tt.width,Tt.height,0,Ht,q,Tt.data);w.generateMipmaps=!1}else Xt?(Zt&&i.texStorage2D(r.TEXTURE_2D,pe,Dt,Mt.width,Mt.height),ne&&Fe(w,Mt,Ht,q)):i.texImage2D(r.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,Ht,q,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&Zt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,pe,Dt,qt[0].width,qt[0].height,Mt.depth);for(let kt=0,oe=qt.length;kt<oe;kt++)if(Tt=qt[kt],w.format!==Bi)if(Ht!==null)if(Xt){if(ne)if(w.layerUpdates.size>0){const Le=l1(Tt.width,Tt.height,w.format,w.type);for(const ee of w.layerUpdates){const nn=Tt.data.subarray(ee*Le/Tt.data.BYTES_PER_ELEMENT,(ee+1)*Le/Tt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,ee,Tt.width,Tt.height,1,Ht,nn)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,0,Tt.width,Tt.height,Mt.depth,Ht,Tt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,kt,Dt,Tt.width,Tt.height,Mt.depth,0,Tt.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?ne&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,0,Tt.width,Tt.height,Mt.depth,Ht,q,Tt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,kt,Dt,Tt.width,Tt.height,Mt.depth,0,Ht,q,Tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Xt&&Zt&&i.texStorage2D(r.TEXTURE_2D,pe,Dt,qt[0].width,qt[0].height);for(let kt=0,oe=qt.length;kt<oe;kt++)Tt=qt[kt],w.format!==Bi?Ht!==null?Xt?ne&&i.compressedTexSubImage2D(r.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Ht,Tt.data):i.compressedTexImage2D(r.TEXTURE_2D,kt,Dt,Tt.width,Tt.height,0,Tt.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Ht,q,Tt.data):i.texImage2D(r.TEXTURE_2D,kt,Dt,Tt.width,Tt.height,0,Ht,q,Tt.data)}else if(w.isDataArrayTexture)if(Xt){if(Zt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,pe,Dt,Mt.width,Mt.height,Mt.depth),ne)if(w.layerUpdates.size>0){const kt=l1(Mt.width,Mt.height,w.format,w.type);for(const oe of w.layerUpdates){const Le=Mt.data.subarray(oe*kt/Mt.data.BYTES_PER_ELEMENT,(oe+1)*kt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,oe,Mt.width,Mt.height,1,Ht,q,Le)}w.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,q,Mt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,Mt.width,Mt.height,Mt.depth,0,Ht,q,Mt.data);else if(w.isData3DTexture)Xt?(Zt&&i.texStorage3D(r.TEXTURE_3D,pe,Dt,Mt.width,Mt.height,Mt.depth),ne&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,q,Mt.data)):i.texImage3D(r.TEXTURE_3D,0,Dt,Mt.width,Mt.height,Mt.depth,0,Ht,q,Mt.data);else if(w.isFramebufferTexture){if(Zt)if(Xt)i.texStorage2D(r.TEXTURE_2D,pe,Dt,Mt.width,Mt.height);else{let kt=Mt.width,oe=Mt.height;for(let Le=0;Le<pe;Le++)i.texImage2D(r.TEXTURE_2D,Le,Dt,kt,oe,0,Ht,q,null),kt>>=1,oe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){const kt=r.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),Mt.parentNode!==kt){kt.appendChild(Mt),g.add(w),kt.onpaint=oe=>{const Le=oe.changedElements;for(const ee of g)Le.includes(ee.image)&&(ee.needsUpdate=!0)},kt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Mt);else{const Le=r.RGBA,ee=r.RGBA,nn=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Le,ee,nn,Mt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(qt.length>0){if(Xt&&Zt){const kt=it(qt[0]);i.texStorage2D(r.TEXTURE_2D,pe,Dt,kt.width,kt.height)}for(let kt=0,oe=qt.length;kt<oe;kt++)Tt=qt[kt],Xt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,Ht,q,Tt):i.texImage2D(r.TEXTURE_2D,kt,Dt,Ht,q,Tt);w.generateMipmaps=!1}else if(Xt){if(Zt){const kt=it(Mt);i.texStorage2D(r.TEXTURE_2D,pe,Dt,kt.width,kt.height)}ne&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ht,q,Mt)}else i.texImage2D(r.TEXTURE_2D,0,Dt,Ht,q,Mt);N(w)&&w.mipmapsAutoUpdate===!0&&A(lt),Ut.__version=Rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ae(P,w,$){if(w.image.length!==6)return;const lt=se(P,w),ct=w.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+$);const Rt=s.get(ct);if(ct.version!==Rt.__version||lt===!0){i.activeTexture(r.TEXTURE0+$);const Ut=an.getPrimaries(an.workingColorSpace),mt=w.colorSpace===mr?null:an.getPrimaries(w.colorSpace),Mt=w.colorSpace===mr||Ut===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Ht=w.isCompressedTexture||w.image[0].isCompressedTexture,q=w.image[0]&&w.image[0].isDataTexture,Dt=[];for(let ee=0;ee<6;ee++)!Ht&&!q?Dt[ee]=R(w.image[ee],!0,l.maxCubemapSize):Dt[ee]=q?w.image[ee].image:w.image[ee],Dt[ee]=et(w,Dt[ee]);const Tt=Dt[0],qt=c.convert(w.format,w.colorSpace),Xt=c.convert(w.type);let Zt=D(w.internalFormat,qt,Xt,w.normalized,w.colorSpace);const ne=w.isVideoTexture!==!0,pe=Rt.__version===void 0||lt===!0,kt=ct.dataReady;let oe=E(w,Tt);Ot(r.TEXTURE_CUBE_MAP,w);let Le;if(w.isDepthTexture){if(Zt=x(w.format===_r,w.type),pe)if(ne)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,Zt,Tt.width,Tt.height);else for(let ee=0;ee<6;ee++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Zt,Tt.width,Tt.height,0,qt,Xt,null)}else if(Ht){ne&&pe&&i.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Zt,Tt.width,Tt.height);for(let ee=0;ee<6;ee++){Le=Dt[ee].mipmaps;for(let nn=0;nn<Le.length;nn++){const yn=Le[nn];w.format!==Bi?qt!==null?ne?kt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn,0,0,yn.width,yn.height,qt,yn.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn,Zt,yn.width,yn.height,0,yn.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn,0,0,yn.width,yn.height,qt,Xt,yn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn,Zt,yn.width,yn.height,0,qt,Xt,yn.data)}}}else{if(Le=w.mipmaps,ne&&pe){Le.length>0&&oe++;const ee=it(Dt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Zt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(q){ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Dt[ee].width,Dt[ee].height,qt,Xt,Dt[ee].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Zt,Dt[ee].width,Dt[ee].height,0,qt,Xt,Dt[ee].data);for(let nn=0;nn<Le.length;nn++){const oi=Le[nn].image[ee].image;ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn+1,0,0,oi.width,oi.height,qt,Xt,oi.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn+1,Zt,oi.width,oi.height,0,qt,Xt,oi.data)}}else{ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,qt,Xt,Dt[ee]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Zt,qt,Xt,Dt[ee]);for(let nn=0;nn<Le.length;nn++){const yn=Le[nn];ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn+1,0,0,qt,Xt,yn.image[ee]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,nn+1,Zt,qt,Xt,yn.image[ee])}}}N(w)&&w.mipmapsAutoUpdate===!0&&A(r.TEXTURE_CUBE_MAP),Rt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,$,lt,ct,Rt){const Ut=c.convert($.format,$.colorSpace),mt=c.convert($.type),Mt=D($.internalFormat,Ut,mt,$.normalized,$.colorSpace),Ht=s.get(w),q=s.get($);if(q.__renderTarget=w,!Ht.__hasExternalTextures){const Dt=Math.max(1,w.width>>Rt),Tt=Math.max(1,w.height>>Rt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?i.texImage3D(ct,Rt,Mt,Dt,Tt,w.depth,0,Ut,mt,null):i.texImage2D(ct,Rt,Mt,Dt,Tt,0,Ut,mt,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),ft(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,ct,q.__webglTexture,0,Nt(w)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,lt,ct,q.__webglTexture,Rt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(P,w,$){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){const lt=w.depthTexture,ct=lt&&lt.isDepthTexture?lt.type:null,Rt=x(w.stencilBuffer,ct),Ut=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ft(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Nt(w),Rt,w.width,w.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt(w),Rt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Rt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ut,r.RENDERBUFFER,P)}else{const lt=w.textures;for(let ct=0;ct<lt.length;ct++){const Rt=lt[ct],Ut=c.convert(Rt.format,Rt.colorSpace),mt=c.convert(Rt.type),Mt=D(Rt.internalFormat,Ut,mt,Rt.normalized,Rt.colorSpace);ft(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Nt(w),Mt,w.width,w.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt(w),Mt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _t(P,w,$){const lt=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ct=s.get(w.depthTexture);ct.__renderTarget=w;const Rt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!ct.__webglTexture||Rt.width!==w.width||Rt.height!==w.height)&&(Rt.width=w.width,Rt.height=w.height,w.depthTexture.needsUpdate=!0),lt?vt(w.depthTexture,0):tt(w.depthTexture,0);const Ut=ct.__webglTexture,mt=Nt(w),Mt=lt?r.TEXTURE_CUBE_MAP_POSITIVE_X+$:r.TEXTURE_2D,Ht=w.depthTexture.format===_r?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Sr)ft(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ht,Mt,Ut,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,Ht,Mt,Ut,0);else if(w.depthTexture.format===_r)ft(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ht,Mt,Ut,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,Ht,Mt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(P){const w=s.get(P),$=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const lt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){const ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",ct)};lt.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=lt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let lt=0;lt<6;lt++)_t(w.__webglFramebuffer[lt],P,lt);else P.texture.mipmaps.length>0?_t(w.__webglFramebuffer[0],P,0):_t(w.__webglFramebuffer,P,0);else if($){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=r.createRenderbuffer(),Ze(w.__webglDepthbuffer[lt],P,!1);else{const ct=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=w.__webglDepthbuffer[lt];r.bindRenderbuffer(r.RENDERBUFFER,Rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,Rt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Ze(w.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,Rt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(P,w,$){const lt=s.get(P);w!==void 0&&ve(lt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Vt(P)}function Ft(P){const w=P.texture,$=s.get(P),lt=s.get(w);P.addEventListener("dispose",G),I(P);const ct=P.textures,Rt=P.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture()),lt.__version=w.version,d.memory.textures++),Rt){$.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps.length>0){$.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)$.__webglFramebuffer[mt][Mt]=r.createFramebuffer()}else $.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)$.__webglFramebuffer[mt]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Ut)for(let mt=0,Mt=ct.length;mt<Mt;mt++){const Ht=s.get(ct[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=r.createTexture(),d.memory.textures++)}if(P.samples>0&&ft(P)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let mt=0;mt<ct.length;mt++){const Mt=ct[mt];$.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[mt]);const Ht=c.convert(Mt.format,Mt.colorSpace),q=c.convert(Mt.type),Dt=D(Mt.internalFormat,Ht,q,Mt.normalized,Mt.colorSpace,P.isXRRenderTarget===!0),Tt=Nt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,Dt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,$.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),Ze($.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Rt){i.bindTexture(r.TEXTURE_CUBE_MAP,lt.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ve($.__webglFramebuffer[mt][Mt],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else ve($.__webglFramebuffer[mt],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);N(w)?A(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(Ut){for(let mt=0,Mt=ct.length;mt<Mt;mt++){const Ht=ct[mt],q=s.get(Ht);let Dt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Dt,q.__webglTexture),Ot(Dt,Ht),ve($.__webglFramebuffer,P,Ht,r.COLOR_ATTACHMENT0+mt,Dt,0),N(Ht)&&A(Dt)}i.unbindTexture()}else{let mt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(mt,lt.__webglTexture),Ot(mt,w),w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ve($.__webglFramebuffer[Mt],P,w,r.COLOR_ATTACHMENT0,mt,Mt);else ve($.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,mt,0);N(w)?A(mt):w.mipmaps.length>0&&r.texParameteri(mt,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&Vt(P)}function Q(P){const w=P.textures;for(let $=0,lt=w.length;$<lt;$++){const ct=w[$];if(N(ct)&&ct.mipmapsAutoUpdate===!0){const Rt=C(P),Ut=s.get(ct).__webglTexture;i.bindTexture(Rt,Ut),A(Rt),i.unbindTexture()}}}const Yt=[];function Wt(P){if(P.samples>0){if(ft(P)===!1){const w=P.textures,$=P.width,lt=P.height;let ct=r.COLOR_BUFFER_BIT;const Rt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=s.get(P),mt=w.length>1;if(mt)for(let Ht=0;Ht<w.length;Ht++)i.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ht,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ht,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ht=0;Ht<w.length;Ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ht]);const q=s.get(w[Ht]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,q,0)}r.blitFramebuffer(0,0,$,lt,0,0,$,lt,ct,r.NEAREST),m===!0&&(Yt.length=0,Yt.push(r.COLOR_ATTACHMENT0+Ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Yt.push(Rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Yt))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let Ht=0;Ht<w.length;Ht++){i.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ht,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ht]);const q=s.get(w[Ht]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ht,r.TEXTURE_2D,q,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Nt(P){return Math.min(l.maxSamples,P.samples)}function ft(P){const w=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function at(P){const w=d.render.frame;v.get(P)!==w&&(v.set(P,w),P.update())}function et(P,w){const $=P.colorSpace,lt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Wf&&$!==mr&&(an.getTransfer($)===vn?(lt!==Bi||ct!==ea)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fn("WebGLTextures: Unsupported texture color space:",$)),w}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=Lt,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=ht,this.setTexture2D=tt,this.setTexture2DArray=St,this.setTexture3D=gt,this.setTextureCube=vt,this.rebindTextures=jt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ft,this.dispose=X}function aC(r,t){function i(s,l=mr){let c;const d=an.getTransfer(l);if(s===ea)return r.UNSIGNED_BYTE;if(s===Jm)return r.UNSIGNED_SHORT_4_4_4_4;if(s===$m)return r.UNSIGNED_SHORT_5_5_5_1;if(s===$1)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===tM)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Q1)return r.BYTE;if(s===J1)return r.SHORT;if(s===Tc)return r.UNSIGNED_SHORT;if(s===Qm)return r.INT;if(s===ns)return r.UNSIGNED_INT;if(s===Ua)return r.FLOAT;if(s===is)return r.HALF_FLOAT;if(s===eM)return r.ALPHA;if(s===nM)return r.RGB;if(s===Bi)return r.RGBA;if(s===Sr)return r.DEPTH_COMPONENT;if(s===_r)return r.DEPTH_STENCIL;if(s===t0)return r.RED;if(s===e0)return r.RED_INTEGER;if(s===eo)return r.RG;if(s===n0)return r.RG_INTEGER;if(s===i0)return r.RGBA_INTEGER;if(s===Of||s===Pf||s===If||s===zf)if(d===vn)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Of)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Pf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===If)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===zf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Of)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Pf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===If)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===zf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===pm||s===mm||s===gm||s===_m)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===pm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===mm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===gm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_m)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vm||s===xm||s===Mm||s===ym||s===Sm||s===Vf||s===bm)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===vm||s===xm)return d===vn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Mm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===ym)return c.COMPRESSED_R11_EAC;if(s===Sm)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Vf)return c.COMPRESSED_RG11_EAC;if(s===bm)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Em||s===Tm||s===Am||s===Rm||s===wm||s===Cm||s===Dm||s===Nm||s===Lm||s===Um||s===Om||s===Pm||s===Im||s===zm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Em)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Am)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Rm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Cm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Nm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Lm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Um)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Om)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Pm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Im)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zm)return d===vn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Bm||s===Fm||s===Hm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Bm)return d===vn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Gm||s===Vm||s===kf||s===km)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Gm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Vm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===kf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===km)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ul?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const sC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class oC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new MM(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new xa({vertexShader:sC,fragmentShader:rC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new xn(new hl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lC extends no{constructor(t,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",m=1,p=null,v=null,g=null,_=null,M=null,S=null;const L=typeof XRWebGLBinding<"u",y=new oC,b={},R=i.getContextAttributes();let N=null,A=null;const C=[],D=[],x=new ke;let E=null,I=null;const U=new Na;U.viewport=new In;const O=new Na;O.viewport=new In;const G=[U,O],W=new MT;let z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let tt=C[F];return tt===void 0&&(tt=new Up,C[F]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(F){let tt=C[F];return tt===void 0&&(tt=new Up,C[F]=tt),tt.getGripSpace()},this.getHand=function(F){let tt=C[F];return tt===void 0&&(tt=new Up,C[F]=tt),tt.getHandSpace()};function k(F){const tt=D.indexOf(F.inputSource);if(tt===-1)return;const St=C[tt];St!==void 0&&(St.update(F.inputSource,F.frame,p||d),St.dispatchEvent({type:F.type,data:F.inputSource}))}function Z(){l.removeEventListener("select",k),l.removeEventListener("selectstart",k),l.removeEventListener("selectend",k),l.removeEventListener("squeeze",k),l.removeEventListener("squeezestart",k),l.removeEventListener("squeezeend",k),l.removeEventListener("end",Z),l.removeEventListener("inputsourceschange",Y);for(let F=0;F<C.length;F++){const tt=D[F];tt!==null&&(D[F]=null,C[F].disconnect(tt))}z=null,X=null,y.reset();for(const F in b)delete b[F];if(t.setRenderTarget(N),M=null,_=null,g=null,l=null,A=null,Lt.stop(),s.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),I!==null){const F=I.camera;F.fov=I.fov,F.zoom=I.zoom,F.updateProjectionMatrix(),I=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){c=F,s.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){h=F,s.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(F){p=F},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return g===null&&L&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return S},this.getSession=function(){return l},this.setSession=async function(F){if(l=F,l!==null){if(N=t.getRenderTarget(),l.addEventListener("select",k),l.addEventListener("selectstart",k),l.addEventListener("selectend",k),l.addEventListener("squeeze",k),l.addEventListener("squeezestart",k),l.addEventListener("squeezeend",k),l.addEventListener("end",Z),l.addEventListener("inputsourceschange",Y),R.xrCompatible!==!0&&await i.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,gt=null,vt=null;R.depth&&(vt=R.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=R.stencil?_r:Sr,gt=R.stencil?ul:ns);const Bt={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:c};g=this.getBinding(),_=g.createProjectionLayer(Bt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),A=new es(_.textureWidth,_.textureHeight,{format:Bi,type:ea,depthTexture:new dl(_.textureWidth,_.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const St={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,St),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),A=new es(M.framebufferWidth,M.framebufferHeight,{format:Bi,type:ea,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),Lt.setContext(l),Lt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(F){for(let tt=0;tt<F.removed.length;tt++){const St=F.removed[tt],gt=D.indexOf(St);gt>=0&&(D[gt]=null,C[gt].disconnect(St))}for(let tt=0;tt<F.added.length;tt++){const St=F.added[tt];let gt=D.indexOf(St);if(gt===-1){for(let Bt=0;Bt<C.length;Bt++)if(Bt>=D.length){D.push(St),gt=Bt;break}else if(D[Bt]===null){D[Bt]=St,gt=Bt;break}if(gt===-1)break}const vt=C[gt];vt&&vt.connect(St)}}function V(F,tt){tt===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(tt.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(l===null)return;let tt=F.near,St=F.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(St=y.depthFar)),W.near=O.near=U.near=tt,W.far=O.far=U.far=St,(z!==W.near||X!==W.far)&&(l.updateRenderState({depthNear:W.near,depthFar:W.far}),z=W.near,X=W.far),W.layers.mask=F.layers.mask|6,U.layers.mask=W.layers.mask&-5,O.layers.mask=W.layers.mask&-3;const gt=F.parent,vt=W.cameras;V(W,gt);for(let Bt=0;Bt<vt.length;Bt++)V(vt[Bt],gt);W.projectionMatrix.copy(U.projectionMatrix),W.projectionMatrixInverse.copy(U.projectionMatrixInverse),I===null&&F.isPerspectiveCamera&&(I={camera:F,fov:F.fov,zoom:F.zoom}),j(F,W,gt)};function j(F,tt,St){St===null?F.matrix.copy(tt.matrixWorld):(F.matrix.copy(St.matrixWorld),F.matrix.invert(),F.matrix.multiply(tt.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(tt.projectionMatrix),F.projectionMatrixInverse.copy(tt.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=wc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(_===null&&M===null))return m},this.setFoveation=function(F){m=F,_!==null&&(_.fixedFoveation=F),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=F)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(F){return b[F]};let nt=null;function ht(F,tt){if(v=tt.getViewerPose(p||d),S=tt,v!==null){const St=v.views;M!==null&&(t.setRenderTargetFramebuffer(A,M.framebuffer),t.setRenderTarget(A));let gt=!1;St.length!==W.cameras.length&&(W.cameras.length=0,gt=!0);for(let At=0;At<St.length;At++){const Ot=St[At];let se=null;if(M!==null)se=M.getViewport(Ot);else{const Fe=g.getViewSubImage(_,Ot);se=Fe.viewport,At===0&&(t.setRenderTargetTextures(A,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(A))}let te=G[At];te===void 0&&(te=new Na,te.layers.enable(At),te.viewport=new In,G[At]=te),te.matrix.fromArray(Ot.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ot.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(se.x,se.y,se.width,se.height),At===0&&(W.matrix.copy(te.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),gt===!0&&W.cameras.push(te)}const vt=l.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){g=s.getBinding();const At=g.getDepthInformation(St[0]);At&&At.isValid&&At.texture&&y.init(At,l.renderState)}if(vt&&vt.includes("camera-access")&&L){t.state.unbindTexture(),g=s.getBinding();for(let At=0;At<St.length;At++){const Ot=St[At].camera;if(Ot){let se=b[Ot];se||(se=new MM,b[Ot]=se);const te=g.getCameraImage(Ot);se.sourceTexture=te}}}}for(let St=0;St<C.length;St++){const gt=D[St],vt=C[St];gt!==null&&vt!==void 0&&vt.update(gt,tt,p||d)}nt&&nt(F,tt),tt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:tt}),S=null}const Lt=new AM;Lt.setAnimationLoop(ht),this.setAnimationLoop=function(F){nt=F},this.dispose=function(){}}}const cC=new Mn,IM=new Be;IM.set(-1,0,0,0,1,0,0,0,1);function uC(r,t){function i(y,b){y.matrixAutoUpdate===!0&&y.updateMatrix(),b.value.copy(y.matrix)}function s(y,b){b.color.getRGB(y.fogColor.value,yM(r)),b.isFog?(y.fogNear.value=b.near,y.fogFar.value=b.far):b.isFogExp2&&(y.fogDensity.value=b.density)}function l(y,b,R,N,A){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?c(y,b):b.isMeshLambertMaterial?(c(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(c(y,b),g(y,b)):b.isMeshPhongMaterial?(c(y,b),v(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(c(y,b),_(y,b),b.isMeshPhysicalMaterial&&M(y,b,A)):b.isMeshMatcapMaterial?(c(y,b),S(y,b)):b.isMeshDepthMaterial?c(y,b):b.isMeshDistanceMaterial?(c(y,b),L(y,b)):b.isMeshNormalMaterial?c(y,b):b.isLineBasicMaterial?(d(y,b),b.isLineDashedMaterial&&h(y,b)):b.isPointsMaterial?m(y,b,R,N):b.isSpriteMaterial?p(y,b):b.isShadowMaterial?(y.color.value.copy(b.color),y.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function c(y,b){y.opacity.value=b.opacity,b.color&&y.diffuse.value.copy(b.color),b.emissive&&y.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(y.map.value=b.map,i(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.bumpMap&&(y.bumpMap.value=b.bumpMap,i(b.bumpMap,y.bumpMapTransform),y.bumpScale.value=b.bumpScale,b.side===yi&&(y.bumpScale.value*=-1)),b.normalMap&&(y.normalMap.value=b.normalMap,i(b.normalMap,y.normalMapTransform),y.normalScale.value.copy(b.normalScale),b.side===yi&&y.normalScale.value.negate()),b.displacementMap&&(y.displacementMap.value=b.displacementMap,i(b.displacementMap,y.displacementMapTransform),y.displacementScale.value=b.displacementScale,y.displacementBias.value=b.displacementBias),b.emissiveMap&&(y.emissiveMap.value=b.emissiveMap,i(b.emissiveMap,y.emissiveMapTransform)),b.specularMap&&(y.specularMap.value=b.specularMap,i(b.specularMap,y.specularMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest);const R=t.get(b),N=R.envMap,A=R.envMapRotation;N&&(y.envMap.value=N,y.envMapRotation.value.setFromMatrix4(cC.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(IM),y.reflectivity.value=b.reflectivity,y.ior.value=b.ior,y.refractionRatio.value=b.refractionRatio),b.lightMap&&(y.lightMap.value=b.lightMap,y.lightMapIntensity.value=b.lightMapIntensity,i(b.lightMap,y.lightMapTransform)),b.aoMap&&(y.aoMap.value=b.aoMap,y.aoMapIntensity.value=b.aoMapIntensity,i(b.aoMap,y.aoMapTransform))}function d(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,b.map&&(y.map.value=b.map,i(b.map,y.mapTransform))}function h(y,b){y.dashSize.value=b.dashSize,y.totalSize.value=b.dashSize+b.gapSize,y.scale.value=b.scale}function m(y,b,R,N){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.size.value=b.size*R,y.scale.value=N*.5,b.map&&(y.map.value=b.map,i(b.map,y.uvTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function p(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.rotation.value=b.rotation,b.map&&(y.map.value=b.map,i(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function v(y,b){y.specular.value.copy(b.specular),y.shininess.value=Math.max(b.shininess,1e-4)}function g(y,b){b.gradientMap&&(y.gradientMap.value=b.gradientMap)}function _(y,b){y.metalness.value=b.metalness,b.metalnessMap&&(y.metalnessMap.value=b.metalnessMap,i(b.metalnessMap,y.metalnessMapTransform)),y.roughness.value=b.roughness,b.roughnessMap&&(y.roughnessMap.value=b.roughnessMap,i(b.roughnessMap,y.roughnessMapTransform)),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)}function M(y,b,R){y.ior.value=b.ior,b.diffuseRoughness>0&&(y.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=b.diffuseRoughnessMap,i(b.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),b.sheen>0&&(y.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),y.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(y.sheenColorMap.value=b.sheenColorMap,i(b.sheenColorMap,y.sheenColorMapTransform)),b.sheenRoughnessMap&&(y.sheenRoughnessMap.value=b.sheenRoughnessMap,i(b.sheenRoughnessMap,y.sheenRoughnessMapTransform))),b.clearcoat>0&&(y.clearcoat.value=b.clearcoat,y.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(y.clearcoatMap.value=b.clearcoatMap,i(b.clearcoatMap,y.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,i(b.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(y.clearcoatNormalMap.value=b.clearcoatNormalMap,i(b.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===yi&&y.clearcoatNormalScale.value.negate())),b.dispersion>0&&(y.dispersion.value=b.dispersion),b.retroreflectivity>0&&(y.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(y.iridescence.value=b.iridescence,y.iridescenceIOR.value=b.iridescenceIOR,y.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(y.iridescenceMap.value=b.iridescenceMap,i(b.iridescenceMap,y.iridescenceMapTransform)),b.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=b.iridescenceThicknessMap,i(b.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),b.transmission>0&&(y.transmission.value=b.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),b.transmissionMap&&(y.transmissionMap.value=b.transmissionMap,i(b.transmissionMap,y.transmissionMapTransform)),y.thickness.value=b.thickness,b.thicknessMap&&(y.thicknessMap.value=b.thicknessMap,i(b.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=b.attenuationDistance,y.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(y.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(y.anisotropyMap.value=b.anisotropyMap,i(b.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=b.specularIntensity,y.specularColor.value.copy(b.specularColor),b.specularColorMap&&(y.specularColorMap.value=b.specularColorMap,i(b.specularColorMap,y.specularColorMapTransform)),b.specularIntensityMap&&(y.specularIntensityMap.value=b.specularIntensityMap,i(b.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,b){b.matcap&&(y.matcap.value=b.matcap)}function L(y,b){const R=t.get(b).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function fC(r,t,i,s){let l={},c={};function d(R,N){const A=N.program;s.uniformBlockBinding(R,A,l[R.id])}function h(R,N){let A=l[R.id];A===void 0&&(S(R),A=m(R),l[R.id]=A,R.addEventListener("dispose",y));const C=N.program;s.updateUBOMapping(R,C);const D=t.render.frame;c[R.id]!==D&&(p(R),c[R.id]=D)}function m(R){const N=r.createBuffer(),A=R.__size,C=R.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,A,C),r.bindBuffer(r.UNIFORM_BUFFER,null),N}function p(R){const N=l[R.id],A=R.uniforms,C=R.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let D=0,x=A.length;D<x;D++){const E=A[D];if(Array.isArray(E))for(let I=0,U=E.length;I<U;I++)v(E[I],D,I,C);else v(E,D,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(R,N,A,C){if(_(R,N,A,C)===!0){const D=R.__offset,x=R.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){const U=x[I],O=L(U,!0);g(U,R.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,R.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,D,R.__data)}}function g(R,N,A){typeof R=="number"||typeof R=="boolean"?N[A]=R:R.isMatrix3?(N[A]=R.elements[0],N[A+1]=R.elements[1],N[A+2]=R.elements[2],N[A+3]=0,N[A+4]=R.elements[3],N[A+5]=R.elements[4],N[A+6]=R.elements[5],N[A+7]=0,N[A+8]=R.elements[6],N[A+9]=R.elements[7],N[A+10]=R.elements[8],N[A+11]=0):ArrayBuffer.isView(R)?N.set(R.subarray(0,N.length-A),A):R.toArray(N,A)}function _(R,N,A,C){const D=R.value,x=N+"_"+A;if(Array.isArray(D)){C[x]===void 0&&(C[x]=[]);const E=C[x];let I=!1;for(let U=0;U<D.length;U++)M(D[U],E,U)===!0&&(I=!0);return I}return M(D,C,x)}function M(R,N,A){if(N[A]===void 0)return typeof R=="number"||typeof R=="boolean"?N[A]=R:ArrayBuffer.isView(R)?N[A]=R.slice():N[A]=R.clone(),!0;{const C=N[A];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return N[A]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(C.equals(R)===!1)return C.copy(R),!0}}return!1}function S(R){const N=R.uniforms;let A=0;const C=16;for(let x=0,E=N.length;x<E;x++){const I=Array.isArray(N[x])?N[x]:[N[x]];for(let U=0,O=I.length;U<O;U++){const G=I[U],W=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(N[x])||Array.isArray(G.value);let X=A;for(let Z=0,Y=W.length;Z<Y;Z++){const V=W[Z],j=L(V,z),nt=A%C,ht=nt%j.boundary,Lt=nt+ht;A+=ht,Lt!==0&&C-Lt<j.storage&&(A+=C-Lt),Z===0&&(X=A),A+=j.storage}const k=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new k((A-X)/Float32Array.BYTES_PER_ELEMENT),G.__offset=X}}const D=A%C;return D>0&&(A+=C-D),R.__size=A,R.__cache={},this}function L(R,N){const A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=16,A.storage=48):R.isMatrix4?(A.boundary=16,A.storage=64):R.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(A.boundary=16,A.storage=R.byteLength):we("WebGLRenderer: Unsupported uniform value type.",R),N===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function y(R){const N=R.target;N.removeEventListener("dispose",y),r.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function b(){for(const R in l)r.deleteBuffer(l[R]);l={},c={}}return{bind:d,update:h,dispose:b}}const dC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $a=null;function hC(){return $a===null&&($a=new fl(dC,16,16,eo,is),$a.name="DFG_LUT",$a.minFilter=si,$a.magFilter=si,$a.wrapS=na,$a.wrapT=na,$a.generateMipmaps=!1,$a.needsUpdate=!0),$a}class pC{constructor(t={}){const{canvas:i=pE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:M=ea}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const L=M,y=new Set([i0,n0,e0]),b=new Set([ea,ns,Tc,ul,Jm,$m]),R=new Uint32Array(4),N=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]};let C=null,D=null;const x=[],E=[];let I=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let O=!1,G=null,W=null,z=null,X=null;this._outputColorSpace=Mi;let k=0,Z=0,Y=null,V=-1,j=null;const nt=new In,ht=new In;let Lt=null;const F=new ae(0);let tt=0,St=i.width,gt=i.height,vt=1,Bt=null,Pt=null;const At=new In(0,0,St,gt),Ot=new In(0,0,St,gt);let se=!1;const te=new Cc,Fe=new l0;let _e=!1,Ae=!1;const ve=new Mn,Ze=new ot,_t=new In,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Ft(){return Y===null?vt:1}let Q=s;function Yt(H,st){return i.getContext(H,st)}let Wt,Nt,ft,at,et,it,P,w,$,lt,ct,Rt,Ut,mt,Mt,Ht,q,Dt,Tt,qt,Xt,Zt,ne;try{const H={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Km}`),i.addEventListener("webglcontextlost",oe,!1),i.addEventListener("webglcontextrestored",Le,!1),i.addEventListener("webglcontextcreationerror",ee,!1),Q===null){const st="webgl2";if(Q=Yt(st,H),Q===null)throw Yt(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(H){throw i.removeEventListener("webglcontextlost",oe,!1),i.removeEventListener("webglcontextrestored",Le,!1),i.removeEventListener("webglcontextcreationerror",ee,!1),fn("WebGLRenderer: "+H.message),H}function pe(){Wt=new _R(Q),Wt.init(),Xt=new aC(Q,Wt),Nt=new rR(Q,Wt,t,Xt),ft=new nC(Q,Wt),Nt.reversedDepthBuffer&&_&&ft.buffers.depth.setReversed(!0),W=Q.createFramebuffer(),z=Q.createFramebuffer(),X=Q.createFramebuffer(),at=new MR(Q),et=new Vw,it=new iC(Q,Wt,ft,et,Nt,Xt,at),P=new gR(U),w=new ST(Q),Zt=new aR(Q,w),$=new vR(Q,w,at,Zt),lt=new SR(Q,$,w,Zt,at),Dt=new yR(Q,Nt,it),Mt=new oR(et),ct=new Gw(U,P,Wt,Nt,Zt,Mt),Rt=new uC(U,et),Ut=new Ww,mt=new Kw(Wt),q=new iR(U,P,ft,lt,S,m),Ht=new eC(U,lt,Nt),ne=new fC(Q,at,Nt,ft),Tt=new sR(Q,Wt,at),qt=new xR(Q,Wt,at),at.programs=ct.programs,U.capabilities=Nt,U.extensions=Wt,U.properties=et,U.renderLists=Ut,U.shadowMap=Ht,U.state=ft,U.info=at}L!==ea&&(I=new ER(L,i.width,i.height,h,l,c));const kt=new lC(U,Q);this.xr=kt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const H=Wt.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){const H=Wt.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(H){H!==void 0&&(vt=H,this.setSize(St,gt,!1))},this.getSize=function(H){return H.set(St,gt)},this.setSize=function(H,st,Ct=!0){if(kt.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}St=H,gt=st,i.width=Math.floor(H*vt),i.height=Math.floor(st*vt),Ct===!0&&(i.style.width=H+"px",i.style.height=st+"px"),I!==null&&I.setSize(i.width,i.height),this.setViewport(0,0,H,st)},this.getDrawingBufferSize=function(H){return H.set(St*vt,gt*vt).floor()},this.setDrawingBufferSize=function(H,st,Ct){St=H,gt=st,vt=Ct,i.width=Math.floor(H*Ct),i.height=Math.floor(st*Ct),this.setViewport(0,0,H,st)},this.setEffects=function(H){if(L===ea){fn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(H){for(let st=0;st<H.length;st++)if(H[st].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(H||[])},this.getCurrentViewport=function(H){return H.copy(nt)},this.getViewport=function(H){return H.copy(At)},this.setViewport=function(H,st,Ct,xt){H.isVector4?At.set(H.x,H.y,H.z,H.w):At.set(H,st,Ct,xt),ft.viewport(nt.copy(At).multiplyScalar(Ft()).round())},this.getScissor=function(H){return H.copy(Ot)},this.setScissor=function(H,st,Ct,xt){H.isVector4?Ot.set(H.x,H.y,H.z,H.w):Ot.set(H,st,Ct,xt),ft.scissor(ht.copy(Ot).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(H){ft.setScissorTest(se=H)},this.setOpaqueSort=function(H){Bt=H},this.setTransparentSort=function(H){Pt=H},this.getClearColor=function(H){return H.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(H=!0,st=!0,Ct=!0){let xt=0;if(H){let bt=!1;if(Y!==null){const Kt=Y.texture.format;bt=y.has(Kt)}if(bt){const Kt=Y.texture.type,le=b.has(Kt),Qt=q.getClearColor(),$t=q.getClearAlpha(),fe=Qt.r,Se=Qt.g,De=Qt.b;le?(R[0]=fe,R[1]=Se,R[2]=De,R[3]=$t,Q.clearBufferuiv(Q.COLOR,0,R)):(N[0]=fe,N[1]=Se,N[2]=De,N[3]=$t,Q.clearBufferiv(Q.COLOR,0,N))}else xt|=Q.COLOR_BUFFER_BIT}st&&(xt|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ct&&(xt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xt!==0&&Q.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(H){H.setRenderer(this),G=H},this.dispose=function(){i.removeEventListener("webglcontextlost",oe,!1),i.removeEventListener("webglcontextrestored",Le,!1),i.removeEventListener("webglcontextcreationerror",ee,!1),q.dispose(),Ut.dispose(),mt.dispose(),it.dispose(),et.dispose(),P.dispose(),lt.dispose(),$.dispose(),Zt.dispose(),ne.dispose(),ct.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",mi),kt.removeEventListener("sessionend",Ns),Ma.stop()};function oe(H){H.preventDefault(),Dx("WebGLRenderer: Context Lost."),O=!0}function Le(){Dx("WebGLRenderer: Context Restored."),O=!1;const H=at.autoReset,st=Ht.enabled,Ct=Ht.autoUpdate,xt=Ht.needsUpdate,bt=Ht.type;pe(),at.autoReset=H,Ht.enabled=st,Ht.autoUpdate=Ct,Ht.needsUpdate=xt,Ht.type=bt}function ee(H){fn("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function nn(H){const st=H.target;st.removeEventListener("dispose",nn),yn(st)}function yn(H){oi(H),et.remove(H)}function oi(H){const st=et.get(H).programs;st!==void 0&&(st.forEach(function(Ct){ct.releaseProgram(Ct)}),H.isShaderMaterial&&ct.releaseShaderCache(H))}this.renderBufferDirect=function(H,st,Ct,xt,bt,Kt){st===null&&(st=Vt);const le=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,Qt=Hi(H,st,Ct,xt,bt);ft.setMaterial(xt,le);let $t=Ct.index,fe=1;if(xt.wireframe===!0){if($t=$.getWireframeAttribute(Ct),$t===void 0)return;fe=2}const Se=Ct.drawRange,De=Ct.attributes.position;let Jt=Se.start*fe,ge=(Se.start+Se.count)*fe;Kt!==null&&(Jt=Math.max(Jt,Kt.start*fe),ge=Math.min(ge,(Kt.start+Kt.count)*fe)),$t!==null?(Jt=Math.max(Jt,0),ge=Math.min(ge,$t.count)):De!=null&&(Jt=Math.max(Jt,0),ge=Math.min(ge,De.count));const de=ge-Jt;if(de<0||de===1/0)return;Zt.setup(bt,xt,Qt,Ct,$t);let Gt,Oe=Tt;if($t!==null&&(Gt=w.get($t),Oe=qt,Oe.setIndex(Gt)),bt.isMesh)xt.wireframe===!0?(ft.setLineWidth(xt.wireframeLinewidth*Ft()),Oe.setMode(Q.LINES)):Oe.setMode(Q.TRIANGLES);else if(bt.isLine){let hn=xt.linewidth;hn===void 0&&(hn=1),ft.setLineWidth(hn*Ft()),bt.isLineSegments?Oe.setMode(Q.LINES):bt.isLineLoop?Oe.setMode(Q.LINE_LOOP):Oe.setMode(Q.LINE_STRIP)}else bt.isPoints?Oe.setMode(Q.POINTS):bt.isSprite&&Oe.setMode(Q.TRIANGLES);if(bt.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{const hn=bt._multiDrawStarts,ce=bt._multiDrawCounts,Sn=bt._multiDrawCount,Xe=$t?w.get($t).bytesPerElement:1,oa=et.get(xt).currentProgram.getUniforms();for(let Te=0;Te<Sn;Te++)oa.setValue(Q,"_gl_DrawID",Te),Oe.render(hn[Te]/Xe,ce[Te])}else if(bt.isInstancedMesh)Oe.renderInstances(Jt,de,bt.count);else if(Ct.isInstancedBufferGeometry){const hn=Ct._maxInstanceCount!==void 0?Ct._maxInstanceCount:1/0,ce=Math.min(Ct.instanceCount,hn);Oe.renderInstances(Jt,de,ce)}else Oe.render(Jt,de)};function Ia(H,st,Ct,xt){G!==null&&H.isNodeMaterial&&G.setObject(xt,H),_e===!0&&Mt.setState(H,Ct,!1),H.transparent===!0&&H.side===ta&&H.forceSinglePass===!1?(H.side=yi,H.needsUpdate=!0,ra(H,st,xt),H.side=yr,H.needsUpdate=!0,ra(H,st,xt),H.side=ta):ra(H,st,xt)}this.compile=function(H,st,Ct=null){Ct===null&&(Ct=H),G!==null&&G.renderStart(H,st,Ct),D=mt.get(Ct),D.init(st),E.push(D),Ct.traverseVisible(function(bt){bt.isLight&&bt.layers.test(st.layers)&&(D.pushLight(bt),bt.castShadow&&D.pushShadow(bt))}),H!==Ct&&H.traverseVisible(function(bt){bt.isLight&&bt.layers.test(st.layers)&&(D.pushLight(bt),bt.castShadow&&D.pushShadow(bt))}),D.setupLights(),G!==null&&G.updateLights(D.state.lightsArray),Ae=this.localClippingEnabled,_e=Mt.init(this.clippingPlanes,Ae),_e===!0&&Mt.setGlobalState(this.clippingPlanes,st),G!==null&&Ht.render(D.state.shadowsArray,Ct,st);const xt=new Set;return H.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;const Kt=bt.material;if(Kt)if(Array.isArray(Kt))for(let le=0;le<Kt.length;le++){const Qt=Kt[le];Ia(Qt,Ct,st,bt),xt.add(Qt)}else Ia(Kt,Ct,st,bt),xt.add(Kt)}),D=E.pop(),G!==null&&G.renderEnd(),xt},this.compileAsync=function(H,st,Ct=null){const xt=this.compile(H,st,Ct);return new Promise(bt=>{function Kt(){if(xt.forEach(function(le){const $t=et.get(le).currentProgram;($t===void 0||$t.isReady())&&xt.delete(le)}),xt.size===0){bt(H);return}setTimeout(Kt,10)}Wt.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Ni=null;function Fi(H){Ni&&Ni(H)}function mi(){Ma.stop()}function Ns(){Ma.start()}const Ma=new AM;Ma.setAnimationLoop(Fi),typeof self<"u"&&Ma.setContext(self),this.setAnimationLoop=function(H){Ni=H,kt.setAnimationLoop(H),H===null?Ma.stop():Ma.start()},kt.addEventListener("sessionstart",mi),kt.addEventListener("sessionend",Ns),this.render=function(H,st){if(st!==void 0&&st.isCamera!==!0){fn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;G!==null&&G.renderStart(H,st);const Ct=kt.enabled===!0&&kt.isPresenting===!0,xt=I!==null&&(Y===null||Ct)&&I.begin(U,Y);if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(st),st=kt.getCamera()),H.isScene===!0&&H.onBeforeRender(U,H,st,Y),D=mt.get(H,E.length),D.init(st),D.state.textureUnits=it.getTextureUnits(),E.push(D),ve.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?Fe.setFromArrayCamera(st):te.setFromProjectionMatrix(ve,Oa,st.reversedDepth),Ae=this.localClippingEnabled,_e=Mt.init(this.clippingPlanes,Ae),C=Ut.get(H,x.length),C.init(),x.push(C),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){const le=U.xr.getDepthSensingMesh();le!==null&&Ls(le,st,-1/0,U.sortObjects)}Ls(H,st,0,U.sortObjects),C.finish(),G!==null&&G.updateLights(D.state.lightsArray),U.sortObjects===!0&&C.sort(Bt,Pt),jt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,jt&&q.addToRenderList(C,H),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Mt.beginShadows();const bt=D.state.shadowsArray;if(Ht.render(bt,H,st),_e===!0&&Mt.endShadows(),(xt&&I.hasRenderPass())===!1){const le=C.opaque,Qt=C.transmissive;if(D.setupLights(),st.isArrayCamera){const $t=st.cameras;if(Qt.length>0)for(let fe=0,Se=$t.length;fe<Se;fe++){const De=$t[fe];Si(le,Qt,H,De)}jt&&q.render(H);for(let fe=0,Se=$t.length;fe<Se;fe++){const De=$t[fe];gi(C,H,De,De.viewport)}}else Qt.length>0&&Si(le,Qt,H,st),jt&&q.render(H),gi(C,H,st)}Y!==null&&Z===0&&(it.updateMultisampleRenderTarget(Y),it.updateRenderTargetMipmap(Y)),xt&&I.end(U),H.isScene===!0&&H.onAfterRender(U,H,st),Zt.resetDefaultState(),V=-1,j=null,E.pop(),E.length>0?(D=E[E.length-1],it.setTextureUnits(D.state.textureUnits),_e===!0&&Mt.setGlobalState(U.clippingPlanes,D.state.camera)):D=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,G!==null&&G.renderEnd()};function Ls(H,st,Ct,xt){if(H.visible===!1)return;if(H.layers.test(st.layers)){if(H.isGroup)Ct=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(st);else if(H.isLight)D.pushLight(H),H.castShadow&&D.pushShadow(H);else if(H.isSprite){const le=st.isArrayCamera?Fe:te;if(!H.frustumCulled||H.intersectsFrustum(le)){xt&&_t.setFromMatrixPosition(H.matrixWorld).applyMatrix4(ve);const Qt=lt.update(H),$t=H.material;$t.visible&&C.push(H,Qt,$t,Ct,_t.z,null,st)}}else if(H.isMesh||H.isLine||H.isPoints){const le=st.isArrayCamera?Fe:te;if(!H.frustumCulled||H.intersectsFrustum(le)){const Qt=lt.update(H),$t=H.material;if(xt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),_t.copy(H.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),_t.copy(Qt.boundingSphere.center)),_t.applyMatrix4(H.matrixWorld).applyMatrix4(ve)),Array.isArray($t)){const fe=Qt.groups;for(let Se=0,De=fe.length;Se<De;Se++){const Jt=fe[Se],ge=$t[Jt.materialIndex];ge&&ge.visible&&C.push(H,Qt,ge,Ct,_t.z,Jt,st)}}else $t.visible&&C.push(H,Qt,$t,Ct,_t.z,null,st)}}}const Kt=H.children;for(let le=0,Qt=Kt.length;le<Qt;le++)Ls(Kt[le],st,Ct,xt)}function gi(H,st,Ct,xt){const{opaque:bt,transmissive:Kt,transparent:le}=H;D.setupLightsView(Ct),_e===!0&&Mt.setGlobalState(U.clippingPlanes,Ct),xt&&ft.viewport(nt.copy(xt)),bt.length>0&&sa(bt,st,Ct),Kt.length>0&&sa(Kt,st,Ct),le.length>0&&sa(le,st,Ct),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Si(H,st,Ct,xt){if((Ct.isScene===!0?Ct.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[xt.id]===void 0){const Jt=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[xt.id]=new es(1,1,{generateMipmaps:!0,type:Jt?is:ea,minFilter:ia,samples:Math.max(4,Nt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}const Kt=D.state.transmissionRenderTarget[xt.id],le=xt.viewport||nt;Kt.setSize(le.z*U.transmissionResolutionScale,le.w*U.transmissionResolutionScale);const Qt=U.getRenderTarget(),$t=U.getActiveCubeFace(),fe=U.getActiveMipmapLevel();U.setRenderTarget(Kt),U.getClearColor(F),tt=U.getClearAlpha(),tt<1&&U.setClearColor(16777215,.5),U.clear(),jt&&q.render(Ct);const Se=U.toneMapping;U.toneMapping=Rs;const De=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),D.setupLightsView(xt),_e===!0&&Mt.setGlobalState(U.clippingPlanes,xt),sa(H,Ct,xt),it.updateMultisampleRenderTarget(Kt),it.updateRenderTargetMipmap(Kt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ge=0,de=st.length;ge<de;ge++){const Gt=st[ge],{object:Oe,geometry:hn,material:ce,group:Sn}=Gt;if(ce.side===ta&&Oe.layers.test(xt.layers)){const Xe=ce.side;ce.side=yi,ce.needsUpdate=!0,ss(Oe,Ct,xt,hn,ce,Sn),ce.side=Xe,ce.needsUpdate=!0,Jt=!0}}Jt===!0&&(it.updateMultisampleRenderTarget(Kt),it.updateRenderTargetMipmap(Kt))}U.setRenderTarget(Qt,$t,fe),U.setClearColor(F,tt),De!==void 0&&(xt.viewport=De),U.toneMapping=Se}function sa(H,st,Ct){const xt=st.isScene===!0?st.overrideMaterial:null;for(let bt=0,Kt=H.length;bt<Kt;bt++){const le=H[bt],{object:Qt,geometry:$t,group:fe}=le;let Se=le.material;Se.allowOverride===!0&&xt!==null&&(Se=xt),Qt.layers.test(Ct.layers)&&ss(Qt,st,Ct,$t,Se,fe)}}function ss(H,st,Ct,xt,bt,Kt){G!==null&&bt.isNodeMaterial&&G.setObject(H,bt),H.onBeforeRender(U,st,Ct,xt,bt,Kt),H.modelViewMatrix.multiplyMatrices(Ct.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),bt.onBeforeRender(U,st,Ct,xt,H,Kt),bt.transparent===!0&&bt.side===ta&&bt.forceSinglePass===!1?(bt.side=yi,bt.needsUpdate=!0,U.renderBufferDirect(Ct,st,xt,bt,H,Kt),bt.side=yr,bt.needsUpdate=!0,U.renderBufferDirect(Ct,st,xt,bt,H,Kt),bt.side=ta):U.renderBufferDirect(Ct,st,xt,bt,H,Kt),H.onAfterRender(U,st,Ct,xt,bt,Kt)}function za(H){let st=0;for(const Ct of H)Ct.texture!==null&&st++;return st}function ra(H,st,Ct){st.isScene!==!0&&(st=Vt);const xt=et.get(H),bt=D.state.lights,Kt=D.state.shadowsArray,le=bt.state.version,Qt=ct.getParameters(H,bt.state,Kt,st,Ct,D.state.lightProbeGridArray),$t=ct.getProgramCacheKey(Qt);let fe=xt.programs;xt.environment=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?st.environment:null,xt.fog=st.fog;const Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap;xt.envMap=P.get(H.envMap||xt.environment,Se),xt.envMapRotation=xt.environment!==null&&H.envMap===null?st.environmentRotation:H.envMapRotation,fe===void 0&&(H.addEventListener("dispose",nn),fe=new Map,xt.programs=fe,xt.programVariants=new Map);let De=fe.get($t);if(De!==void 0){if(xt.currentProgram===De&&xt.lightsStateVersion===le)return br(H,Qt),De}else Qt.uniforms=ct.getUniforms(H),G!==null&&H.isNodeMaterial&&G.build(H,Ct,Qt),H.onBeforeCompile(Qt,U),De=ct.acquireProgram(Qt,$t),fe.set($t,De),xt.uniforms=Qt.uniforms;const Jt=xt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Jt.clippingPlanes=Mt.uniform),br(H,Qt),xt.needsLights=zn(H),xt.lightsStateVersion=le,xt.needsLights&&(Jt.ambientLightColor.value=bt.state.ambient,Jt.lightProbe.value=bt.state.probe,Jt.sunLights.value=bt.state.sun,Jt.sunLightShadows.value=bt.state.sunShadow,Jt.directionalLights.value=bt.state.directional,Jt.directionalLightShadows.value=bt.state.directionalShadow,Jt.spotLights.value=bt.state.spot,Jt.spotLightShadows.value=bt.state.spotShadow,Jt.rectAreaLights.value=bt.state.rectArea,Jt.ltc_1.value=bt.state.rectAreaLTC1,Jt.ltc_2.value=bt.state.rectAreaLTC2,Jt.pointLights.value=bt.state.point,Jt.pointLightShadows.value=bt.state.pointShadow,Jt.hemisphereLights.value=bt.state.hemi,Jt.sunShadowMatrix.value=bt.state.sunShadowMatrix,Jt.sunShadowCascade.value=bt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=bt.state.spotLightMatrix,Jt.spotLightMap.value=bt.state.spotLightMap,Jt.pointShadowMatrix.value=bt.state.pointShadowMatrix),xt.numLightProbeGrids=za(D.state.lightProbeGridArray),xt.currentProgram=De,xt.uniformsList=null,De}function Ba(H,st,Ct,xt,bt){const Kt=et.get(H),le=Kt.currentProgram.id+","+xt+","+bt;let Qt=Kt.programVariants.get(le);return Qt===void 0?(Qt=ra(H,st,Ct),Kt.programVariants.set(le,Qt)):(Kt.currentProgram=Qt,Kt.uniformsList=null,Kt.outputColorSpace=xt,Kt.toneMapping=bt),Qt}function rs(H){if(H.uniformsList===null){const st=H.currentProgram.getUniforms();H.uniformsList=Ff.seqWithValue(st.seq,H.uniforms)}return H.uniformsList}function br(H,st){const Ct=et.get(H);Ct.outputColorSpace=st.outputColorSpace,Ct.batching=st.batching,Ct.batchingColor=st.batchingColor,Ct.instancing=st.instancing,Ct.instancingColor=st.instancingColor,Ct.instancingMorph=st.instancingMorph,Ct.skinning=st.skinning,Ct.morphTargets=st.morphTargets,Ct.morphNormals=st.morphNormals,Ct.morphColors=st.morphColors,Ct.morphTargetsCount=st.morphTargetsCount,Ct.numClippingPlanes=st.numClippingPlanes,Ct.numIntersection=st.numClipIntersection,Ct.vertexAlphas=st.vertexAlphas,Ct.vertexTangents=st.vertexTangents,Ct.toneMapping=st.toneMapping}function Hi(H,st,Ct,xt,bt){st.isScene!==!0&&(st=Vt),it.resetTextureUnits();const Kt=st.fog,le=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial?st.environment:null,Qt=Y===null?U.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:an.workingColorSpace,$t=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial&&!xt.envMap||xt.isMeshPhongMaterial&&!xt.envMap,fe=P.get(xt.envMap||le,$t),Se=xt.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,De=!!Ct.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),Jt=!!Ct.morphAttributes.position,ge=!!Ct.morphAttributes.normal,de=!!Ct.morphAttributes.color;let Gt=Rs;xt.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Gt=U.toneMapping);const Oe=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,hn=Oe!==void 0?Oe.length:0,ce=et.get(xt),Sn=D.state.lights;if(_e===!0&&(Ae===!0||H!==j)){const pn=H===j&&xt.id===V;Mt.setState(xt,H,pn)}let Xe=!1,oa=!1;xt.version===ce.__version?ce.needsLights&&ce.lightsStateVersion!==Sn.state.version||bt.isBatchedMesh&&ce.batching===!1||!bt.isBatchedMesh&&ce.batching===!0||bt.isBatchedMesh&&ce.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&ce.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&ce.instancing===!1||!bt.isInstancedMesh&&ce.instancing===!0||bt.isSkinnedMesh&&ce.skinning===!1||!bt.isSkinnedMesh&&ce.skinning===!0||bt.isInstancedMesh&&ce.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&ce.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&ce.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&ce.instancingMorph===!1&&bt.morphTexture!==null||ce.envMap!==fe||xt.fog===!0&&ce.fog!==Kt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==Mt.numPlanes||ce.numIntersection!==Mt.numIntersection)||ce.vertexAlphas!==Se||ce.vertexTangents!==De||ce.morphTargets!==Jt||ce.morphNormals!==ge||ce.morphColors!==de||ce.morphTargetsCount!==hn||ce.numLightProbeGrids!==za(D.state.lightProbeGridArray)?Xe=!0:(ce.outputColorSpace!==Qt||ce.toneMapping!==Gt)&&(oa=!0):(Xe=!0,ce.__version=xt.version);let Te=ce.currentProgram;(Xe===!0||oa===!0)&&(Te=oa===!0?Ba(xt,st,bt,Qt,Gt):ra(xt,st,bt),G&&xt.isNodeMaterial&&G.onUpdateProgram(xt,Te,ce));let ya=!1,bi=!1,Kn=!1;const Pe=Te.getUniforms(),$e=ce.uniforms;if(ft.useProgram(Te.program)&&(ya=!0,bi=!0,Kn=!0),xt.id!==V&&(V=xt.id,bi=!0),ya||j!==H){ft.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Pe.setValue(Q,"projectionMatrix",H.projectionMatrix),Pe.setValue(Q,"viewMatrix",H.matrixWorldInverse);const Rn=Pe.map.cameraPosition;Rn!==void 0&&Rn.setValue(Q,Ze.setFromMatrixPosition(H.matrixWorld)),Nt.logarithmicDepthBuffer&&Pe.setValue(Q,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&Pe.setValue(Q,"isOrthographic",H.isOrthographicCamera===!0),j!==H&&(j=H,bi=!0,Kn=!0)}if(ce.needsLights&&(Sn.state.sunShadowMap.length>0&&Pe.setValue(Q,"sunShadowMap",Sn.state.sunShadowMap,it),Sn.state.directionalShadowMap.length>0&&Pe.setValue(Q,"directionalShadowMap",Sn.state.directionalShadowMap,it),Sn.state.spotShadowMap.length>0&&Pe.setValue(Q,"spotShadowMap",Sn.state.spotShadowMap,it),Sn.state.pointShadowMap.length>0&&Pe.setValue(Q,"pointShadowMap",Sn.state.pointShadowMap,it)),bt.isSkinnedMesh){Pe.setOptional(Q,bt,"bindMatrix"),Pe.setOptional(Q,bt,"bindMatrixInverse");const pn=bt.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Pe.setValue(Q,"boneTexture",pn.boneTexture,it))}bt.isBatchedMesh&&(Pe.setOptional(Q,bt,"batchingTexture"),Pe.setValue(Q,"batchingTexture",bt._matricesTexture,it),Pe.setOptional(Q,bt,"batchingIdTexture"),Pe.setValue(Q,"batchingIdTexture",bt._indirectTexture,it),Pe.setOptional(Q,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Pe.setValue(Q,"batchingColorTexture",bt._colorsTexture,it));const ti=Ct.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&Dt.update(bt,Ct,Te),(bi||ce.receiveShadow!==bt.receiveShadow)&&(ce.receiveShadow=bt.receiveShadow,Pe.setValue(Q,"receiveShadow",bt.receiveShadow)),(xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial)&&xt.envMap===null&&st.environment!==null&&($e.envMapIntensity.value=st.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=hC()),bi){if(Pe.setValue(Q,"toneMappingExposure",U.toneMappingExposure),ce.needsLights&&Ue($e,Kn),Kt&&xt.fog===!0&&Rt.refreshFogUniforms($e,Kt),Rt.refreshMaterialUniforms($e,xt,vt,gt,D.state.transmissionRenderTarget[H.id]),ce.needsLights&&ce.numLightProbeGrids>0){const pn=A;let Rn=0;for(const Ei of D.state.lightProbeGridArray)Ei.texture!==null&&(pn.textures[Rn]=Ei.texture,pn.min[Rn]=Ei.boundingBox.min,pn.max[Rn]=Ei.boundingBox.max,pn.resolution[Rn]=Ei.resolution,Rn++);for(const Ei in pn)pn[Ei].length=Rn;$e.probesSH.value=pn.textures,$e.probesMin.value=pn.min,$e.probesMax.value=pn.max,$e.probesResolution.value=pn.resolution}Ff.upload(Q,rs(ce),$e,it)}if(xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(Ff.upload(Q,rs(ce),$e,it),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&Pe.setValue(Q,"center",bt.center),Pe.setValue(Q,"modelViewMatrix",bt.modelViewMatrix),Pe.setValue(Q,"normalMatrix",bt.normalMatrix),Pe.setValue(Q,"modelMatrix",bt.matrixWorld),xt.uniformsGroups!==void 0){const pn=xt.uniformsGroups;for(let Rn=0,Ei=pn.length;Rn<Ei;Rn++){const ro=pn[Rn];ne.update(ro,Te),ne.bind(ro,Te)}}return Te}function Ue(H,st){H.ambientLightColor.needsUpdate=st,H.lightProbe.needsUpdate=st,H.sunLights.needsUpdate=st,H.sunLightShadows.needsUpdate=st,H.directionalLights.needsUpdate=st,H.directionalLightShadows.needsUpdate=st,H.pointLights.needsUpdate=st,H.pointLightShadows.needsUpdate=st,H.spotLights.needsUpdate=st,H.spotLightShadows.needsUpdate=st,H.rectAreaLights.needsUpdate=st,H.hemisphereLights.needsUpdate=st}function zn(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(H,st,Ct){const xt=et.get(H);xt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),et.get(H.texture).__webglTexture=st,et.get(H.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:Ct,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,st){const Ct=et.get(H);Ct.__webglFramebuffer=st,Ct.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(H,st=0,Ct=0){Y=H,k=st,Z=Ct;let xt=null,bt=!1,Kt=!1;if(H){const Qt=et.get(H);if(Qt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(Q.FRAMEBUFFER,Qt.__webglFramebuffer),nt.copy(H.viewport),ht.copy(H.scissor),Lt=H.scissorTest,ft.viewport(nt),ft.scissor(ht),ft.setScissorTest(Lt),V=-1;return}else if(Qt.__webglFramebuffer===void 0)it.setupRenderTarget(H);else if(Qt.__hasExternalTextures)it.rebindTextures(H,et.get(H.texture).__webglTexture,et.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){const Se=H.depthTexture;if(Qt.__boundDepthTexture!==Se){if(Se!==null&&et.has(Se)&&(H.width!==Se.image.width||H.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(H)}}const $t=H.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Kt=!0);const fe=et.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(fe[st])?xt=fe[st][Ct]:xt=fe[st],bt=!0):H.samples>0&&it.useMultisampledRTT(H)===!1?xt=et.get(H).__webglMultisampledFramebuffer:Array.isArray(fe)?xt=fe[Ct]:xt=fe,nt.copy(H.viewport),ht.copy(H.scissor),Lt=H.scissorTest}else nt.copy(At).multiplyScalar(vt).floor(),ht.copy(Ot).multiplyScalar(vt).floor(),Lt=se;if(Ct!==0&&(xt=W),ft.bindFramebuffer(Q.FRAMEBUFFER,xt)&&ft.drawBuffers(H,xt),ft.viewport(nt),ft.scissor(ht),ft.setScissorTest(Lt),bt){const Qt=et.get(H.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+st,Qt.__webglTexture,Ct)}else if(Kt){const Qt=st;for(let $t=0;$t<H.textures.length;$t++){const fe=et.get(H.textures[$t]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+$t,fe.__webglTexture,Ct,Qt)}}else if(H!==null&&Ct!==0){const Qt=et.get(H.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Qt.__webglTexture,Ct)}V=-1};function Zn(H){const st=et.get(H);return(st.__readFormat!==H.format||st.__readType!==H.type)&&(st.__readFormat=H.format,st.__readType=H.type,st.__formatReadable=Nt.textureFormatReadable(H.format),st.__typeReadable=Nt.textureTypeReadable(H.type)),st}this.readRenderTargetPixels=function(H,st,Ct,xt,bt,Kt,le,Qt=0){if(!(H&&H.isWebGLRenderTarget)){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=et.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&le!==void 0&&($t=$t[le],Array.isArray($t)&&($t=$t[0])),$t){ft.bindFramebuffer(Q.FRAMEBUFFER,$t);try{const fe=H.textures[Qt],Se=fe.format,De=fe.type;H.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Qt);const Jt=Zn(fe);if(Jt.__formatReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=H.width-xt&&Ct>=0&&Ct<=H.height-bt&&Q.readPixels(st,Ct,xt,bt,Xt.convert(Se),Xt.convert(De),Kt)}finally{const fe=Y!==null?et.get(Y).__webglFramebuffer:null;ft.bindFramebuffer(Q.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(H,st,Ct,xt,bt,Kt,le,Qt=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=et.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&le!==void 0&&($t=$t[le],Array.isArray($t)&&($t=$t[0])),$t)if(st>=0&&st<=H.width-xt&&Ct>=0&&Ct<=H.height-bt){ft.bindFramebuffer(Q.FRAMEBUFFER,$t);const fe=H.textures[Qt],Se=fe.format,De=fe.type;H.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Qt);const Jt=Zn(fe);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ge),Q.bufferData(Q.PIXEL_PACK_BUFFER,Kt.byteLength,Q.STREAM_READ),Q.readPixels(st,Ct,xt,bt,Xt.convert(Se),Xt.convert(De),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const de=Y!==null?et.get(Y).__webglFramebuffer:null;ft.bindFramebuffer(Q.FRAMEBUFFER,de);const Gt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await mE(Q,Gt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ge),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Kt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ge),Q.deleteSync(Gt),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,st=null,Ct=0){const xt=Math.pow(2,-Ct),bt=Math.floor(H.image.width*xt),Kt=Math.floor(H.image.height*xt),le=st!==null?st.x:0,Qt=st!==null?st.y:0;it.setTexture2D(H,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,Ct,0,0,le,Qt,bt,Kt),ft.unbindTexture()},this.copyTextureToTexture=function(H,st,Ct=null,xt=null,bt=0,Kt=0){let le,Qt,$t,fe,Se,De,Jt,ge,de;const Gt=H.isCompressedTexture?H.mipmaps[Kt]:H.image;if(Ct!==null)le=Ct.max.x-Ct.min.x,Qt=Ct.max.y-Ct.min.y,$t=Ct.isBox3?Ct.max.z-Ct.min.z:1,fe=Ct.min.x,Se=Ct.min.y,De=Ct.isBox3?Ct.min.z:0;else{const Pe=Math.pow(2,-bt);le=Math.floor(Gt.width*Pe),Qt=Math.floor(Gt.height*Pe),H.isDataArrayTexture?$t=Gt.depth:H.isData3DTexture?$t=Math.floor(Gt.depth*Pe):$t=1,fe=0,Se=0,De=0}xt!==null?(Jt=xt.x,ge=xt.y,de=xt.z):(Jt=0,ge=0,de=0);const Oe=Xt.convert(st.format),hn=Xt.convert(st.type);let ce;st.isData3DTexture?(it.setTexture3D(st,0),ce=Q.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(it.setTexture2DArray(st,0),ce=Q.TEXTURE_2D_ARRAY):(it.setTexture2D(st,0),ce=Q.TEXTURE_2D),ft.activeTexture(Q.TEXTURE0),ft.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,st.flipY),ft.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),ft.pixelStorei(Q.UNPACK_ALIGNMENT,st.unpackAlignment);const Sn=ft.getParameter(Q.UNPACK_ROW_LENGTH),Xe=ft.getParameter(Q.UNPACK_IMAGE_HEIGHT),oa=ft.getParameter(Q.UNPACK_SKIP_PIXELS),Te=ft.getParameter(Q.UNPACK_SKIP_ROWS),ya=ft.getParameter(Q.UNPACK_SKIP_IMAGES);ft.pixelStorei(Q.UNPACK_ROW_LENGTH,Gt.width),ft.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Gt.height),ft.pixelStorei(Q.UNPACK_SKIP_PIXELS,fe),ft.pixelStorei(Q.UNPACK_SKIP_ROWS,Se),ft.pixelStorei(Q.UNPACK_SKIP_IMAGES,De);const bi=H.isDataArrayTexture||H.isData3DTexture,Kn=st.isDataArrayTexture||st.isData3DTexture;if(H.isDepthTexture){const Pe=et.get(H),$e=et.get(st),ti=et.get(Pe.__renderTarget),pn=et.get($e.__renderTarget);ft.bindFramebuffer(Q.READ_FRAMEBUFFER,ti.__webglFramebuffer),ft.bindFramebuffer(Q.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Rn=0;Rn<$t;Rn++)bi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,et.get(H).__webglTexture,bt,De+Rn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,et.get(st).__webglTexture,Kt,de+Rn)),Q.blitFramebuffer(fe,Se,fe+le,Se+Qt,Jt,ge,Jt+le,ge+Qt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);ft.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ft.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(bt!==0||H.isRenderTargetTexture||et.has(H)){const Pe=et.get(H),$e=et.get(st);ft.bindFramebuffer(Q.READ_FRAMEBUFFER,z),ft.bindFramebuffer(Q.DRAW_FRAMEBUFFER,X);for(let ti=0;ti<$t;ti++)bi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Pe.__webglTexture,bt,De+ti):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Pe.__webglTexture,bt),Kn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$e.__webglTexture,Kt,de+ti):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,$e.__webglTexture,Kt),bt!==0?Q.blitFramebuffer(fe,Se,fe+le,Se+Qt,Jt,ge,Jt+le,ge+Qt,Q.COLOR_BUFFER_BIT,Q.NEAREST):Kn?Q.copyTexSubImage3D(ce,Kt,Jt,ge,de+ti,fe,Se,le,Qt):Q.copyTexSubImage2D(ce,Kt,Jt,ge,fe,Se,le,Qt);ft.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ft.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Kn?H.isDataTexture||H.isData3DTexture?Q.texSubImage3D(ce,Kt,Jt,ge,de,le,Qt,$t,Oe,hn,Gt.data):st.isCompressedArrayTexture?Q.compressedTexSubImage3D(ce,Kt,Jt,ge,de,le,Qt,$t,Oe,Gt.data):Q.texSubImage3D(ce,Kt,Jt,ge,de,le,Qt,$t,Oe,hn,Gt):H.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Kt,Jt,ge,le,Qt,Oe,hn,Gt.data):H.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Kt,Jt,ge,Gt.width,Gt.height,Oe,Gt.data):Q.texSubImage2D(Q.TEXTURE_2D,Kt,Jt,ge,le,Qt,Oe,hn,Gt);ft.pixelStorei(Q.UNPACK_ROW_LENGTH,Sn),ft.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Xe),ft.pixelStorei(Q.UNPACK_SKIP_PIXELS,oa),ft.pixelStorei(Q.UNPACK_SKIP_ROWS,Te),ft.pixelStorei(Q.UNPACK_SKIP_IMAGES,ya),Kt===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&Q.generateMipmap(ce),ft.unbindTexture()},this.initRenderTarget=function(H){et.get(H).__webglFramebuffer===void 0&&it.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?it.setTextureCube(H,0):H.isData3DTexture?it.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?it.setTexture2DArray(H,0):it.setTexture2D(H,0),ft.unbindTexture()},this.resetState=function(){k=0,Z=0,Y=null,ft.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=an._getDrawingBufferColorSpace(t),i.unpackColorSpace=an._getUnpackColorSpace()}}const hr=-72,pr=78;function tm(r,t,i){const s=Math.max(0,Math.min(1,(i-r)/(t-r||1)));return s*s*(3-2*s)}function mC(r,t=2048,i=1024){const s=r instanceof HTMLImageElement&&r.naturalWidth||r.width,l=r instanceof HTMLImageElement&&r.naturalHeight||r.height,c=document.createElement("canvas");c.width=s,c.height=l;const d=c.getContext("2d");d.drawImage(r,0,0,s,l);const h=d.getImageData(0,0,s,l).data,m=[0,(s-1)*4,(l-1)*s*4,((l-1)*s+(s-1))*4];let p=0;for(const D of m)h[D]<18&&h[D+1]<28&&h[D+2]<40&&p++;const v=((l>>1)*s+6)*4,g=p>=3&&(h[v]>18||h[v+1]>28||h[v+2]>42),_=document.createElement("canvas");_.width=t,_.height=i;const M=_.getContext("2d");if(g){const D=new Float32Array(l),x=new Float32Array(l);for(let G=0;G<l;G++){let W=0,z=s-1;for(let X=0;X<s>>1;X++){const k=(G*s+X)*4;if(h[k]>16||h[k+1]>26||h[k+2]>40){W=X;break}}for(let X=s-1;X>s>>1;X--){const k=(G*s+X)*4;if(h[k]>16||h[k+1]>26||h[k+2]>40){z=X;break}}D[G]=Math.min(s*.42,W+5),x[G]=Math.max(s*.58,z-5)}const E=new Float32Array(l),I=new Float32Array(l);for(let G=0;G<l;G++){let W=0,z=0,X=0;for(let k=-6;k<=6;k++){const Z=Math.max(0,Math.min(l-1,G+k));W+=D[Z],z+=x[Z],X++}E[G]=W/X,I[G]=z/X}const U=M.createImageData(t,i),O=U.data;for(let G=0;G<i;G++){const W=G/(i-1)*(l-1),z=Math.floor(W),X=Math.min(l-1,z+1),k=W-z,Z=E[z]*(1-k)+E[X]*k,Y=I[z]*(1-k)+I[X]*k,V=Math.max(10,Y-Z);for(let j=0;j<t;j++){const nt=Z+j/(t-1)*V,ht=Math.floor(nt),Lt=Math.min(s-1,ht+1),F=nt-ht,tt=(z*s+ht)*4,St=(z*s+Lt)*4,gt=(X*s+ht)*4,vt=(X*s+Lt)*4,Bt=(G*t+j)*4;for(let Pt=0;Pt<3;Pt++){const At=h[tt+Pt]*(1-F)+h[St+Pt]*F,Ot=h[gt+Pt]*(1-F)+h[vt+Pt]*F;O[Bt+Pt]=Math.round(At*(1-k)+Ot*k)}O[Bt+3]=255}}M.putImageData(U,0,0)}else M.imageSmoothingEnabled=!0,M.imageSmoothingQuality="high",M.drawImage(r,0,0,t,i);const S=M.getImageData(0,0,t,i),L=S.data,y=Math.max(8,Math.round(t*.02)),b=new Uint8ClampedArray(t*4);for(let D=0;D<i;D++){const x=D*t*4;b.set(L.subarray(x,x+t*4));for(let E=0;E<y;E++){const I=tm(0,y-1,E),U=E*4,O=(t-1-E)*4,G=Math.min(t-1,y*2-1-E)*4,W=Math.max(0,t-y*2+E)*4,z=x+U,X=x+O;for(let k=0;k<3;k++){const Z=b[U+k]*.72+b[W+k]*.28,Y=b[O+k]*.72+b[G+k]*.28,V=(Z+Y)*.5;L[z+k]=Math.round(V*(1-I)+b[U+k]*I),L[X+k]=Math.round(V*(1-I)+b[O+k]*I)}}}const R=Math.max(12,Math.round(i*.04)),N=[220,232,242];for(let D=0;D<R;D++){const x=tm(R*.18,R-1,D),E=D*t;for(let I=0;I<t;I++){const U=(E+I)*4;L[U]=Math.round(N[0]*(1-x)+L[U]*x),L[U+1]=Math.round(N[1]*(1-x)+L[U+1]*x),L[U+2]=Math.round(N[2]*(1-x)+L[U+2]*x)}}const A=Math.max(12,Math.round(i*.045)),C=[11,34,57];for(let D=0;D<A;D++){const x=i-1-D,E=tm(A*.22,A-1,D),I=x*t;for(let U=0;U<t;U++){const O=(I+U)*4;L[O]=Math.round(C[0]*(1-E)+L[O]*E),L[O+1]=Math.round(C[1]*(1-E)+L[O+1]*E),L[O+2]=Math.round(C[2]*(1-E)+L[O+2]*E)}}return M.putImageData(S,0,0),{canvas:_,imageData:S}}function nd(r,t,i){return r<26&&t<56&&i>34&&i>=t-4||i>r+15&&i>=t-6&&i>48&&!(r>165&&t>170&&i>175)||t>r+28&&i>r+28&&i>82&&i>=t-14}function Hf(r,t,i){const s=((t+180)/360%1+1)%1,l=Math.max(0,Math.min(.9999,(90-i)/180)),c=Math.min(r.width-1,Math.max(0,Math.floor(s*r.width))),h=(Math.min(r.height-1,Math.max(0,Math.floor(l*r.height)))*r.width+c)*4;return[r.data[h],r.data[h+1],r.data[h+2]]}function pc(r,t,i){if(i<hr||i>pr)return!1;for(const s of[-.35,0,.35])for(const l of[-.45,0,.45]){const[c,d,h]=Hf(r,t+l,i+s);if(nd(c,d,h))return!1}return!0}function em(r,t,i,s,l,c){if(c<hr||c>pr)return-999;const d=nd(t,i,s);if(r==="cangming_island")return l<42||c>42||c<-58?-120:d?48-Math.hypot((l-112)*.35,c+6)*.35:112-Math.hypot((l-116)*.35,c+6)*.45;if(d)return-999;switch(r){case"xuanbing_tundra":{if(c<40||l>48)return-140;const h=(t+i+s)/3;return(t>158&&i>165&&s>165?115+h*.08:22)-Math.hypot((l+28)*.35,c-64)*.65}case"yunxing_crater":return c<20||l<12||l>135?-140:(t>=32&&t<=152&&Math.abs(t-i)<30&&t>=s-8&&i<128?118:20)-Math.hypot((l-64)*.45,c-49)*.7;case"dafan_desert":return l>-16||c>42||c<-26?-140:(t>142&&i>102&&t>s+30&&t>=i+6?122:18)-Math.hypot((l+92)*.42,c-8)*.65;case"jianzhong_metal":{if(c>-12||l>-62)return-140;const h=t>148&&i>148&&s>138,m=t>78&&i>68&&t>=s+8;return(h?120:m?92:30)-Math.hypot((l+112)*.45,c+40)*.7}case"lieyuan_abyss":return c>-14||l>-32||l<-102?-140:((t+i+s)/3<96?118:38)-Math.hypot((l+68)*.55,c+43)*.75;case"baizhang_jungle":return c>-12||l<-58||l>48?-140:(i>40&&i>=t+4&&i>=s&&t<108?120:28)-Math.hypot((l+18)*.5,c+45)*.7;case"tianyan_lush":default:return l<-38||l>64||c<-26||c>46?-100:(i>58&&i>=t-16&&i>s+8?118:36)-Math.hypot((l-8)*.48,c-8)*.65}}function gC(r,t){var _,M;if(!!!(r.super_domains&&r.super_domains.length>0))return r;const s=r.map_nodes.filter(S=>!S.parent_node_id),l=r.map_nodes.filter(S=>!!S.parent_node_id),c=new Map,d=s.map(S=>{const L=Dn(S.x,S.y,!0);let y=L.lon,b=Math.max(hr,Math.min(pr,L.lat));const R=(E,I,U)=>{for(const O of c.values()){const G=((E-O.lon+540)%360-180)*Math.cos(I*Math.PI/180);if(Math.hypot(G,I-O.lat)<U)return!1}return!0},[N,A,C]=Hf(t,y,b);if(!(S.biome==="cangming_island"?em(S.biome,N,A,C,y,b)>35&&R(y,b,3.2):pc(t,y,b)&&em(S.biome,N,A,C,y,b)>=72&&R(y,b,3.2))){let E=-99999;const I=2.39996323;for(let U=1;U<=560;U++){const O=.8+U/560*75,G=U*I,W=Math.max(hr,Math.min(pr,b+Math.sin(G)*O*.82)),z=Math.max(.28,Math.cos(W*Math.PI/180));let X=y+Math.cos(G)*O/z;if(X>180&&(X-=360),X<-180&&(X+=360),S.biome!=="cangming_island"&&!pc(t,X,W)||!R(X,W,U<340?3.4:2))continue;const[k,Z,Y]=Hf(t,X,W),V=em(S.biome,k,Z,Y,X,W)-O*.32;if(V>E&&(E=V,y=X,b=W,V>95&&O<20))break}}c.set(S.node_id,{lon:y,lat:b});const x=to(y,b);return{...S,x:x.x,y:x.y}}),h=l.map((S,L)=>{const y=c.get(S.parent_node_id||"")||Dn(S.x,S.y,!0),b=Dn(S.x,S.y,!0);let R=b.lon,N=Math.max(hr,Math.min(pr,b.lat));const A=((R-y.lon+540)%360-180)*Math.cos(y.lat*Math.PI/180);if(Math.hypot(A,N-y.lat)>6.5||S.biome!=="cangming_island"&&!pc(t,R,N)){const E=2.39996323;let I=!1;for(let U=0;U<64;U++){const O=(L+U*.63)*E,G=S.biome==="cangming_island"?3.4:5,W=.65+U%16/16*G,z=Math.max(hr,Math.min(pr,y.lat+Math.sin(O)*W*.85)),X=Math.max(.28,Math.cos(z*Math.PI/180));let k=y.lon+Math.cos(O)*W/X;if(k>180&&(k-=360),k<-180&&(k+=360),S.biome==="cangming_island"){const[Z,Y,V]=Hf(t,k,z);if(!nd(Z,Y,V)||U>28){R=k,N=z,I=!0;break}}else if(pc(t,k,z)){R=k,N=z,I=!0;break}}I||(R=y.lon,N=Math.max(hr,Math.min(pr,y.lat)))}const x=to(R,N);return{...S,x:x.x,y:x.y}}),m=new Map;for(const S of h)S.parent_node_id&&(m.has(S.parent_node_id)||m.set(S.parent_node_id,[]),m.get(S.parent_node_id).push(S));const p=new Map(d.map(S=>[S.node_id,S]));for(const S of d){const L=(S.connected_nodes||[]).filter(y=>{const b=p.get(y.target_id);return b&&b.super_domain!==S.super_domain});S.connected_nodes=[...L]}const v=Array.from(new Set(d.map(S=>S.super_domain)));for(const S of v){const L=d.filter(y=>y.super_domain===S);for(const y of L){const b=c.get(y.node_id),R=L.filter(N=>N.node_id!==y.node_id).map(N=>{const A=c.get(N.node_id),C=((A.lon-b.lon+540)%360-180)*Math.cos(b.lat*Math.PI/180);return{b:N,degDist:Math.hypot(C,A.lat-b.lat)}}).sort((N,A)=>N.degDist-A.degDist).slice(0,2);for(const{b:N,degDist:A}of R){const C=Math.max(24,Math.round(A*4.2)),D=y.province_suffix==="境"||N.province_suffix==="境"?"high":"medium";y.connected_nodes.some(x=>x.target_id===N.node_id)||y.connected_nodes.push({target_id:N.node_id,travel_hours:C,danger_level:D}),N.connected_nodes.some(x=>x.target_id===y.node_id)||N.connected_nodes.push({target_id:y.node_id,travel_hours:C,danger_level:D})}}}for(const S of d){const L=m.get(S.node_id)||[];for(const y of L){const b=Math.hypot(y.x-S.x,y.y-S.y),R=y.scale_type==="village",N=Math.round(R?6+b*.22:14+b*.4),A=((_=y.connected_nodes[0])==null?void 0:_.danger_level)||(R?"safe":"high");y.connected_nodes=[{target_id:S.node_id,travel_hours:N,danger_level:A}],S.connected_nodes.push({target_id:y.node_id,travel_hours:N,danger_level:A})}}const g=(M=r.super_domains)==null?void 0:M.map(S=>{const L=d.filter(D=>D.super_domain===S.name);if(L.length===0)return S;let y=0,b=0,R=0;for(const D of L){const x=c.get(D.node_id),E=x.lon*Math.PI/180;y+=Math.sin(E),b+=Math.cos(E),R+=x.lat}let N=Math.atan2(y/L.length,b/L.length)*180/Math.PI,A=Math.max(hr,Math.min(pr,R/L.length));if(S.biome!=="cangming_island"&&!pc(t,N,A)){let D=c.get(L[0].node_id),x=1/0;for(const E of L){const I=c.get(E.node_id),U=Math.hypot(I.lon-N,I.lat-A);U<x&&(x=U,D=I)}N=D.lon,A=D.lat}const C=to(N,A);return{...S,center_x:Math.round(C.x),center_y:Math.round(C.y)}});return{...r,super_domains:g,map_nodes:[...d,...h]}}function cr(r,t,i){const s=new Uint8Array([r,t,i,128,r,t,i,132,r,t,i,124,r,t,i,128]),l=new fl(s,2,2,Bi);return l.wrapS=Pa,l.wrapT=Pa,l.colorSpace=Mi,l.generateMipmaps=!0,l.minFilter=ia,l.needsUpdate=!0,l}let xr=null,Af=null;function zM(){return xr||(xr={ready:!1,manifest:[],cliff_granite:cr(112,106,100),alpine_scree:cr(130,122,112),glacier_snow:cr(236,242,248),forest_canopy:cr(46,86,52),temperate_meadow:cr(84,118,74),arid_steppe:cr(164,146,114),desert_dunes:cr(214,186,148),alluvial_farmland:cr(118,114,88)},xr)}function _C(){if(xr!=null&&xr.ready)return Promise.resolve(xr);if(Af)return Af;const r=zM(),t=new mT,i=s=>new Promise((l,c)=>{t.load(s,d=>{d.wrapS=Pa,d.wrapT=Pa,d.colorSpace=Mi,d.minFilter=ia,d.magFilter=si,d.generateMipmaps=!0,d.anisotropy=8,d.needsUpdate=!0,l(d)},void 0,c)});return Af=(async()=>{try{const s=await fetch("/world/biomes/manifest.json");if(!s.ok)return r;const l=await s.json();r.manifest=l.biomes||[],await Promise.all(r.manifest.map(async c=>{try{const d=await i("/world/"+c.file.slice(c.file.startsWith("/")?1:0));r[c.id]=d}catch{}})),r.ready=!0}catch{}return r})(),Af}const Sc=100,BM=4.2,vC=2048,xC=1024,FM=5120,HM=2560;function to(r,t){const i=(r+180)/360*FM,s=(90-t)/180*HM;return{x:Math.round(i*10)/10,y:Math.round(s*10)/10}}function Dn(r,t,i=!0){if(!i){const c=-32+Math.max(0,Math.min(2e3,r))/2e3*74,d=34-Math.max(0,Math.min(1200,t))/1200*52;return{lon:c,lat:d}}const s=r/FM*360-180,l=90-t/HM*180;return{lon:Math.max(-179.9,Math.min(179.9,s)),lat:Math.max(-78,Math.min(78,l))}}function An(r,t,i=Sc){const s=on.degToRad(90-t),l=on.degToRad(r+180);return new ot(-i*Math.sin(s)*Math.cos(l),i*Math.cos(s),i*Math.sin(s)*Math.sin(l))}function ur(r,t,i){let s=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(i,1442695041)|0;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function m0(r,t,i){const s=Math.floor(r),l=Math.floor(t),c=Math.floor(i),d=r-s,h=t-l,m=i-c,p=d*d*(3-2*d),v=h*h*(3-2*h),g=m*m*(3-2*m),_=ur(s,l,c),M=ur(s+1,l,c),S=ur(s,l+1,c),L=ur(s+1,l+1,c),y=ur(s,l,c+1),b=ur(s+1,l,c+1),R=ur(s,l+1,c+1),N=ur(s+1,l+1,c+1),A=_+(M-_)*p,C=S+(L-S)*p,D=y+(b-y)*p,x=R+(N-R)*p,E=A+(C-A)*v,I=D+(x-D)*v;return E+(I-E)*g}function $r(r,t,i,s=4){let l=0,c=.52,d=1;for(let h=0;h<s;h++)l+=c*m0(r*d+h*19.3,t*d+h*31.7,i*d+h*47.1),d*=2.07,c*=.5;return l}function GM(r,t,i){let s=0,l=.55,c=1;for(let d=0;d<3;d++){const h=1-Math.abs(m0(r*c+11.2*d,t*c,i*c)*2-1);s+=l*h*h,c*=2.15,l*=.48}return s}const Kf=[{domain_id:"DOM_TIANYAN",name:"天衍域",biome:"tianyan_lush",lon:8,lat:10,spreadDeg:36},{domain_id:"DOM_CANGMING",name:"沧溟域",biome:"cangming_island",lon:112,lat:-6,spreadDeg:40},{domain_id:"DOM_BAIZHANG",name:"百瘴域",biome:"baizhang_jungle",lon:-18,lat:-44,spreadDeg:26},{domain_id:"DOM_JIANZHONG",name:"剑冢域",biome:"jianzhong_metal",lon:-112,lat:-38,spreadDeg:25},{domain_id:"DOM_DAFAN",name:"大梵域",biome:"dafan_desert",lon:-92,lat:10,spreadDeg:32},{domain_id:"DOM_YUNXING",name:"陨星域",biome:"yunxing_crater",lon:64,lat:48,spreadDeg:25},{domain_id:"DOM_XUANBING",name:"玄冰域",biome:"xuanbing_tundra",lon:-28,lat:64,spreadDeg:32},{domain_id:"DOM_LIEYUAN",name:"裂渊域",biome:"lieyuan_abyss",lon:-68,lat:-42,spreadDeg:18}];function D1(r,t,i,s){const l=on.degToRad(t),c=on.degToRad(s),d=on.degToRad(i-r),h=Math.sin(l)*Math.sin(c)+Math.cos(l)*Math.cos(c)*Math.cos(d);return on.radToDeg(Math.acos(Math.max(-1,Math.min(1,h))))}function g0(r,t){if(t<-74)return{elevation:-.65,biome:"cangming_island",craterGlow:0,oasisFactor:0};const i=on.degToRad(90-t),s=on.degToRad(r+180),l=-Math.sin(i)*Math.cos(s),c=Math.cos(i),d=Math.sin(i)*Math.sin(s),h=$r(l*2.6,c*2.6,d*2.6,4),m=GM(l*6.5,c*6.5,d*6.5),p=$r(l*14,c*14,d*14,3);let v=-.34,g="tianyan_lush",_=-999,M=0,S=0;for(let R=0;R<Kf.length;R++){const N=Kf[R],A=D1(r,t,N.lon,N.lat),C=A/N.spreadDeg;if(!(C>1.55))if(N.biome==="cangming_island"){const D=Math.sin(A*.48+h*3.5),x=p*1.15+D*.34-C*.45,E=1.1-C;E>_&&(_=E,g=N.biome),A<9.5?v=Math.max(v,.52-A/9.5*.38+m*.35):x>.62&&(v=Math.max(v,(x-.62)*1.35))}else if(N.biome==="lieyuan_abyss"){const D=(1.15-C)*1.15;D>_&&(_=D,g=N.biome);const x=Math.exp(-Math.pow((r+68)/5.5,2))*Math.exp(-Math.pow((t+42)/13,2)),E=Math.exp(-Math.pow(C,2)*1.6)*.58;v=Math.max(v,E-x*.38+p*.18),x>.45&&(M=Math.max(M,(x-.45)*1.2))}else{const D=Math.exp(-C*C*1.45);D>_&&(_=D,g=N.biome);let x=D*.86;if(N.biome==="jianzhong_metal")x+=D*m*.72;else if(N.biome==="xuanbing_tundra")x+=D*m*.45;else if(N.biome==="yunxing_crater"){const E=Math.abs(A-8.5),I=Math.abs(D1(r,t,N.lon+14,N.lat-7)-6),U=Math.exp(-E*E*.35)*.32+Math.exp(-I*I*.45)*.28,O=(A<6.5?.26:0)+(I<4.5?.2:0);x+=U-O,A<4.2&&(M=Math.max(M,.75))}else N.biome==="dafan_desert"&&D>.42&&p>.68&&(S=(p-.68)*3);v=Math.max(v,x-.28)}}const L=v+(h-.48)*.5+(p-.5)*.16,y=t<-68?Math.max(0,(t+74)/6):1;return{elevation:Math.max(-1,Math.min(1,L*y-(1-y)*.5)),biome:g,craterGlow:M,oasisFactor:Math.min(1,S)}}let Rf,wf=null;function MC(){return Rf!==void 0?Promise.resolve(Rf):wf||(wf=new Promise(r=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{Rf=t,r(t)},t.onerror=()=>{Rf=null,r(null)},t.src="/world/planet_base.webp"}),wf)}function yC(r,t,i,s){const l=r*t,c=new Uint8Array(l*4),d=new Float32Array(l),h=new Float32Array(l),m=new Float32Array(l);let p=2166136261;for(let D=0;D<s.length;D++)p=Math.imul(p^s.charCodeAt(D),16777619);const v=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296),g=(v()-.5)*60,_=(v()-.5)*60,M=(v()-.5)*60,S=[{lon:-26+(v()-.5)*24,lat:36+(v()-.5)*10,radius:28,spin:3.6},{lon:68+(v()-.5)*22,lat:22+(v()-.5)*10,radius:25,spin:4},{lon:146+(v()-.5)*26,lat:42+(v()-.5)*10,radius:27,spin:3.2},{lon:-86+(v()-.5)*28,lat:-36+(v()-.5)*10,radius:29,spin:-3.5},{lon:48+(v()-.5)*28,lat:-32+(v()-.5)*10,radius:26,spin:-3.2}],L=(D,x,E,I)=>{let U=0,O=.54,G=1;for(let W=0;W<I;W++){const z=m0(D*G+W*17.1+g,x*G+W*29.3+_,E*G+W*41.7+M),X=1-Math.abs(z*2-1);U+=O*Math.pow(X,1.3),G*=2.12,O*=.5}return U};for(let D=0;D<t;D++){const x=90-(D+.5)*180/t,E=Math.abs(x),I=Math.max(.22,Math.cos(x*Math.PI/180)),U=E>78?Math.max(0,(87-E)/9):1;for(let O=0;O<r;O++){const G=D*r+O;h[G]=U;const W=i[G];let z=(O+.5)*360/r-180,X=x,k=0;for(const At of S){const Ot=((z-At.lon+540)%360-180)*I,se=x-At.lat,te=Math.hypot(Ot,se);if(te<At.radius&&te>.3){const Fe=1-te/At.radius,_e=Fe*Fe*At.spin,Ae=Math.cos(_e),ve=Math.sin(_e),Ze=Ot*Ae-se*ve,_t=Ot*ve+se*Ae;z=At.lon+Ze/I,X=Math.max(-88,Math.min(88,At.lat+_t));const Vt=te<2.2?Math.pow(te/2.2,2.4):1,jt=.5+.5*Math.sin(Math.atan2(se,Ot)*2-te*.34*Math.sign(At.spin));k=Math.max(k,Fe*(.45+.42*jt)*Vt)}}const Z=on.degToRad(90-X),Y=on.degToRad(z+180),V=-Math.sin(Z)*Math.cos(Y),j=Math.cos(Z),nt=Math.sin(Z)*Math.sin(Y),ht=($r(V*2.2+g,j*3.6+_,nt*2.2+M,3)-.48)*2.4,Lt=($r(V*2.2-M,j*3.6+g,nt*2.2-_,3)-.48)*2.4,F=$r(V*3.6+ht*.65,j*6.4+Lt*.4,nt*3.6-ht*.65,4),tt=L(V*11.5+ht*.85,j*13.5+Lt*.65,nt*11.5-ht*.85,4),St=$r(V*22+Lt,j*26,nt*22-ht,3),gt=Math.exp(-Math.pow(x/11,2))*.085,vt=Math.exp(-Math.pow((E-44)/14,2))*.08,Bt=Math.exp(-Math.pow((E-23)/9.5,2))*.065;let Pt=0;W<=0?Pt=.032:W>.16&&W<.54?Pt=.038:W>.02&&W<=.16&&E>15&&E<36&&(Pt=-.042),d[G]=F*.55+tt*.3+St*.15+gt+vt+k*.24+Pt-Bt}}const y=2048,b=new Float32Array(y),R=Math.max(1,Math.floor(l/y));for(let D=0;D<y;D++)b[D]=d[D*R%l];b.sort();const N=b[Math.floor(y*.6)],A=Math.max(N+.02,b[Math.floor(y*.985)]);for(let D=0;D<l;D++){const x=Math.max(0,Math.min(1,(d[D]-N)/(A-N)));m[D]=x>0?Math.pow(x,.78)*h[D]:0}for(let D=0;D<t;D++){const x=Math.max(0,D-1),E=Math.min(t-1,D+1);for(let I=0;I<r;I++){const U=(I-1+r)%r,O=(I+1)%r,G=m[D*r+I],W=(m[D*r+U]-m[D*r+O])*2.4,z=(m[x*r+I]-m[E*r+I])*2.4,X=(D*r+I)*4;c[X]=Math.round(G*255),c[X+1]=Math.round(Math.max(0,Math.min(1,W*.5+.5))*255),c[X+2]=Math.round(Math.max(0,Math.min(1,z*.5+.5))*255),c[X+3]=Math.round(G*242)}}const C=new fl(c,r,t,Bi);return C.wrapS=Pa,C.wrapT=na,C.magFilter=si,C.minFilter=ia,C.generateMipmaps=!0,C.needsUpdate=!0,C}function SC(r,t,i){const c=document.createElement("canvas");c.width=1024,c.height=512;const d=c.getContext("2d"),h=d.createImageData(1024,512),m=h.data,p=new Float32Array(1024*512);for(let S=0;S<512;S++){const L=90-(S+.5)/512*180;for(let y=0;y<1024;y++){const b=(y+.5)/1024*360-180,{elevation:R,biome:N,craterGlow:A,oasisFactor:C}=g0(b,L),D=S*1024+y;p[D]=R;let x=8,E=26,I=54;if(R<=0){const O=Math.max(0,Math.min(1,-R*2.2));if(R>-.055){const G=(R+.055)/.055;x=Math.round(14+G*36),E=Math.round(68+G*98),I=Math.round(108+G*88)}else x=Math.round(14-O*9),E=Math.round(58-O*40),I=Math.round(98-O*56)}else{const O=Math.min(1,R*1.45);switch(N){case"xuanbing_tundra":x=Math.round(182+O*68),E=Math.round(198+O*52),I=Math.round(214+O*38);break;case"dafan_desert":C>.15?(x=Math.round(46+(1-C)*120),E=Math.round(112+(1-C)*40),I=52):(x=Math.round(198+O*38),E=Math.round(156+O*32),I=Math.round(92+O*26));break;case"yunxing_crater":x=Math.round(58+O*36+A*170),E=Math.round(50+O*30+A*66),I=Math.round(46+O*26);break;case"jianzhong_metal":O>.6?(x=Math.round(212+(O-.6)*100),E=Math.round(216+(O-.6)*90),I=Math.round(220+(O-.6)*85)):(x=Math.round(98+O*76),E=Math.round(88+O*62),I=Math.round(64+O*42));break;case"lieyuan_abyss":x=Math.round(30+O*34+A*105),E=Math.round(22+O*24+A*24),I=Math.round(40+O*42+A*130);break;case"baizhang_jungle":x=Math.round(24+O*28),E=Math.round(68+O*42),I=Math.round(38+O*26);break;case"cangming_island":x=Math.round(48+O*44),E=Math.round(98+O*42),I=Math.round(54+O*26);break;default:O>.72?(x=Math.round(175+(O-.72)*220),E=Math.round(180+(O-.72)*210),I=Math.round(178+(O-.72)*210)):(x=Math.round(50+O*58),E=Math.round(102+O*38),I=Math.round(46+O*28));break}}const U=D*4;m[U]=Math.max(0,Math.min(255,x)),m[U+1]=Math.max(0,Math.min(255,E)),m[U+2]=Math.max(0,Math.min(255,I)),m[U+3]=255}}d.putImageData(h,0,0);const v=document.createElement("canvas");v.width=t,v.height=i;const g=v.getContext("2d");g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high",g.drawImage(c,0,0,t,i);const _=!!(r.super_domains&&r.super_domains.length>0),M=r.map_nodes.filter(S=>!S.parent_node_id);g.save(),g.strokeStyle="rgba(56, 189, 248, 0.58)",g.lineWidth=2,g.lineCap="round";for(let S=0;S<M.length;S+=2){const L=M[S];if(L.biome==="dafan_desert"||L.biome==="cangming_island")continue;let{lon:y,lat:b}=Dn(L.x,L.y,_);g.beginPath();let R=!1;for(let N=0;N<36;N++){const A=Math.min(1023,Math.max(0,Math.floor((y+180)/360*1024))),C=Math.min(511,Math.max(0,Math.floor((90-b)/180*512)));if(p[C*1024+A]<=0)break;const x=(y+180)/360*t,E=(90-b)/180*i;R?g.lineTo(x,E):(g.moveTo(x,E),R=!0),y+=.9+Math.sin(N*1.2+S)*.35,b-=.45-Math.cos(N*1.1+S)*.3}g.stroke()}return g.restore(),v}let Cf=null;function bC(r,t,i="procedural"){const s=!!(r.super_domains&&r.super_domains.length>0);r.geography&&(i="novel_"+r.world_id+"_"+r.geography.seed+"_"+r.geography.genres.join(","));const l=`${t?"img":r.world_id}_${i}_${s}`;if(Cf&&Cf.key===l)return Cf.maps;const c=vC,d=xC,h=1024,m=512,p=r.geography&&L2(r.geography,r.map_nodes,c,d);let v;if(p){const U=document.createElement("canvas");U.width=c,U.height=d;const O=U.getContext("2d"),G=O.createImageData(c,d);G.data.set(p.pixels),O.putImageData(G,0,0),v=U}else v=t??SC(r,c,d);const{canvas:g,imageData:_}=mC(v,c,d),M=_.data,S=new Float32Array(h*m),L=new Uint8Array(h*m),y=new Float32Array(h*m);if(p)for(let U=0;U<m;U++){const O=90-(U+.5)/m*180,G=O>82?Math.max(0,(88-O)/6):1,W=O<-81,z=Math.min(d-1,U*2);for(let X=0;X<h;X++){const k=U*h+X,Z=Math.min(c-1,X*2);if(W)S[k]=-.35,L[k]=255;else{const Y=Math.min(d-1,z+1),V=(Z+1)%c,j=(p.height[z*c+Z]+p.height[z*c+V]+p.height[Y*c+Z]+p.height[Y*c+V])*.25;S[k]=O>82?.16*(1-G)+j*G:j,L[k]=S[k]<=0?255:0}}}else for(let U=0;U<m;U++){const O=90-(U+.5)/m*180,G=on.degToRad(90-O),W=Math.min(d-1,U*2),z=O>82?Math.max(0,(88-O)/6):1,X=O<-81;for(let k=0;k<h;k++){const Z=(k+.5)/h*360-180,Y=Math.min(c-1,k*2),V=(W*c+Y)*4,j=M[V],nt=M[V+1],ht=M[V+2],Lt=U*h+k;if(X||nd(j,nt,ht))S[Lt]=-.35,L[Lt]=255,y[Lt]=0;else{L[Lt]=0;const tt=on.degToRad(Z+180),St=-Math.sin(G)*Math.cos(tt),gt=Math.cos(G),vt=Math.sin(G)*Math.sin(tt),Bt=GM(St*7.2,gt*7.2,vt*7.2),Pt=$r(St*11,gt*11,vt*11,3),At=(j+nt+ht)/765;let Ot=.12;if(j>165&&nt>165&&ht>155){const se=Math.min(1,(At-.6)*2.5);Ot=(O<0?.52+se*.34:.24+se*.22)+Bt*.22*z}else j>140&&nt>100&&j>ht+28?Ot=.16+At*.18+Pt*.14:j<95&&nt<90&&ht<85&&Math.abs(j-nt)<22?Ot=.18+Bt*.28:Ot=.03+At*.08+Pt*.055;S[Lt]=O>82?.16*(1-z)+Ot*z:Math.min(1,Ot),j>195&&nt>80&&ht<75?y[Lt]=Math.min(1,(j-180)/75):j>210&&nt>215&&ht>140&&O<-15&&(y[Lt]=.55)}}}const b=new Float32Array(h*m),R=new Uint8Array(h*m*4);for(let U=0;U<m;U++){const O=Math.max(0,U-1),G=Math.min(m-1,U+1);for(let W=0;W<h;W++){const z=(W-1+h)%h,X=(W+1)%h,k=U*h+W,Z=S[k]*.4+(S[U*h+z]+S[U*h+X]+S[O*h+W]+S[G*h+W])*.15,Y=L[k]>127;b[k]=Y?Math.min(-.015,Z):Math.max(.008,Z);const V=!Y&&b[k]>0?Math.min(1,Math.pow(b[k],1.38)):0,j=k*4;R[j]=Math.round(V*255),R[j+1]=L[k],R[j+2]=Math.round(Math.min(1,y[k])*255),R[j+3]=255}}const N=new Uint8Array(h*m*4),A=5.2;for(let U=0;U<m;U++){const O=90-(U+.5)/m*180,G=Math.abs(O)>82?Math.max(0,(88-Math.abs(O))/6):1,W=Math.max(0,U-1),z=Math.min(m-1,U+1);for(let X=0;X<h;X++){const k=(X-1+h)%h,Z=(X+1)%h,Y=Math.max(0,b[U*h+k]),V=Math.max(0,b[U*h+Z]),j=Math.max(0,b[W*h+X]),nt=Math.max(0,b[z*h+X]),ht=(Y-V)*A*G,Lt=(j-nt)*A*G,F=1,tt=Math.hypot(ht,Lt,F)||1,St=(U*h+X)*4;N[St]=Math.round((ht/tt*.5+.5)*255),N[St+1]=Math.round((Lt/tt*.5+.5)*255),N[St+2]=Math.round((F/tt*.5+.5)*255),N[St+3]=255}}const C=new vM(g);C.wrapS=Pa,C.wrapT=na,C.colorSpace=Mi,C.anisotropy=8;const D=new fl(R,h,m,Bi);D.wrapS=Pa,D.wrapT=na,D.magFilter=si,D.minFilter=ia,D.generateMipmaps=!0,D.needsUpdate=!0;const x=new fl(N,h,m,Bi);x.wrapS=Pa,x.wrapT=na,x.magFilter=si,x.minFilter=ia,x.generateMipmaps=!0,x.needsUpdate=!0;const E=yC(h,m,b,l),I={albedoMap:C,heightMap:D,normalMap:x,cloudMap:E,heightGrid:b,gridW:h,gridH:m,imageData:_,sourceKey:i,issues:p==null?void 0:p.issues};return Cf={key:l,maps:I},I}function Di(r,t,i){const s=((t+180)/360%1+1)%1,l=Math.max(0,Math.min(.9999,(90-i)/180)),c=s*(r.gridW-1),d=l*(r.gridH-1),h=Math.floor(c),m=Math.floor(d),p=(h+1)%r.gridW,v=Math.min(r.gridH-1,m+1),g=c-h,_=d-m,M=Math.max(0,r.heightGrid[m*r.gridW+h]),S=Math.max(0,r.heightGrid[m*r.gridW+p]),L=Math.max(0,r.heightGrid[v*r.gridW+h]),y=Math.max(0,r.heightGrid[v*r.gridW+p]),b=M+(S-M)*g,R=L+(y-L)*g,N=b+(R-b)*_,A=N>0?Math.min(1,Math.pow(N,1.38)):0;return Sc+A*BM}function nm(r,t){r.uniforms.uTexCliff.value=t.cliff_granite,r.uniforms.uTexScree.value=t.alpine_scree,r.uniforms.uTexSnow.value=t.glacier_snow,r.uniforms.uTexForest.value=t.forest_canopy,r.uniforms.uTexMeadow.value=t.temperate_meadow,r.uniforms.uTexSteppe.value=t.arid_steppe,r.uniforms.uTexDesert.value=t.desert_dunes,r.uniforms.uTexFarm.value=t.alluvial_farmland,r.uniforms.uBiomesReady.value=t.ready?1:0}function EC(r){const t=zM();return new xa({uniforms:{uAlbedoMap:{value:r.albedoMap},uHeightMap:{value:r.heightMap},uNormalMap:{value:r.normalMap},uCloudMap:{value:r.cloudMap},uTexCliff:{value:t.cliff_granite},uTexScree:{value:t.alpine_scree},uTexSnow:{value:t.glacier_snow},uTexForest:{value:t.forest_canopy},uTexMeadow:{value:t.temperate_meadow},uTexSteppe:{value:t.arid_steppe},uTexDesert:{value:t.desert_dunes},uTexFarm:{value:t.alluvial_farmland},uBiomesReady:{value:t.ready?1:0},uCloudDriftU:{value:0},uCloudShadowStrength:{value:.44},uTime:{value:0},uDisplacementScale:{value:BM},uSunDir:{value:new ot(.58,.34,.74).normalize()},uCameraAltitude:{value:160},uUseCustomAlbedo:{value:0},uIsLocalPatch:{value:0},uPatchCenterDir:{value:new ot(0,1,0)},uPatchCosRadius:{value:2}},vertexShader:`
      uniform sampler2D uHeightMap;
      uniform float uDisplacementScale;
      uniform float uIsLocalPatch;
      attribute float aLocalRelief;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vModelPos;
      varying vec3 vSphereNormal;
      varying float vDisp;

      void main() {
        vUv = uv;
        vSphereNormal = normalize(mat3(modelMatrix) * normal);
        vec4 hSample = texture2D(uHeightMap, vec2(uv.x, 1.0 - uv.y));
        vDisp = clamp(hSample.r + (uIsLocalPatch > 0.5 ? aLocalRelief : 0.0), 0.0, 1.0);
        vec3 displaced = uIsLocalPatch > 0.5
          ? position
          : position + normal * (hSample.r * uDisplacementScale);
        vModelPos = displaced;
        vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,fragmentShader:`
      uniform sampler2D uAlbedoMap;
      uniform sampler2D uHeightMap;
      uniform sampler2D uNormalMap;
      uniform sampler2D uCloudMap;
      uniform sampler2D uTexCliff;
      uniform sampler2D uTexScree;
      uniform sampler2D uTexSnow;
      uniform sampler2D uTexForest;
      uniform sampler2D uTexMeadow;
      uniform sampler2D uTexSteppe;
      uniform sampler2D uTexDesert;
      uniform sampler2D uTexFarm;
      uniform float uBiomesReady;
      uniform float uCloudDriftU;
      uniform float uCloudShadowStrength;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform float uCameraAltitude;
      uniform float uUseCustomAlbedo;
      uniform float uIsLocalPatch;
      uniform vec3 uPatchCenterDir;
      uniform float uPatchCosRadius;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vModelPos;
      varying vec3 vSphereNormal;
      varying float vDisp;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      float ridgedGully(vec3 p) {
        float sum = 0.0;
        float amp = 0.55;
        for (int i = 0; i < 3; i++) {
          float n = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
          sum += n * n * amp;
          p *= 2.15;
          amp *= 0.48;
        }
        return sum;
      }

      vec2 rot37(vec2 uv) {
        return vec2(uv.x * 0.7986 - uv.y * 0.6018, uv.x * 0.6018 + uv.y * 0.7986);
      }

      vec3 safeNorm(vec3 v, vec3 fallback) {
        float lenSq = dot(v, v);
        return lenSq > 1e-8 ? v * inversesqrt(lenSq) : fallback;
      }

      // Dual-Scale Rotated 3D Triplanar Sampler:
      // High-density world-space tiling eliminates cliff UV stretching, polar pinching, and repeating grids!
      vec4 sampleTriplanarBiome(sampler2D tex, vec3 pos, vec3 triW, float tileScale, out vec3 outRawRGB) {
        vec3 p1 = pos * (1.25 * tileScale);
        vec4 x1 = texture2D(tex, p1.zy);
        vec4 y1 = texture2D(tex, p1.xz);
        vec4 z1 = texture2D(tex, p1.xy);
        vec4 meso = x1 * triW.x + y1 * triW.y + z1 * triW.z;

        // Second rotated ultra-fine octave keeps close-up 5km-500m views razor-sharp!
        vec3 p2 = pos * (4.85 * tileScale) + vec3(13.7, 7.3, 21.9);
        vec4 x2 = texture2D(tex, rot37(p2.zy));
        vec4 y2 = texture2D(tex, rot37(p2.xz));
        vec4 z2 = texture2D(tex, rot37(p2.xy));
        vec4 micro = x2 * triW.x + y2 * triW.y + z2 * triW.z;

        vec4 blended = mix(meso, micro, 0.48);
        outRawRGB = blended.rgb;

        vec3 avgMip = texture2D(tex, p1.xz, 7.0).rgb;
        vec3 detailRatio = clamp(blended.rgb / max(vec3(0.06), avgMip), 0.52, 1.68);
        return vec4(detailRatio, blended.a);
      }

      void main() {
        // Seamlessly hand over inner camera region to the 160x160 sculpted 3D terrain & riverbed patch (zero z-fighting!)
        if (uIsLocalPatch < 0.5 && uPatchCosRadius < 1.0) {
          if (dot(normalize(vModelPos), uPatchCenterDir) > uPatchCosRadius) discard;
        }

        vec3 baseColor = texture2D(uAlbedoMap, vUv).rgb;
        vec4 hData = texture2D(uHeightMap, vec2(vUv.x, 1.0 - vUv.y));
        float waterMask = hData.g;
        float lavaGlow = hData.b;

        vec3 radialUp = normalize(vWorldPos);
        vec3 N = uIsLocalPatch > 0.5 ? radialUp : normalize(vSphereNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);

        vec3 mapN = texture2D(uNormalMap, vec2(vUv.x, 1.0 - vUv.y)).xyz * 2.0 - 1.0;
        vec3 worldN = uIsLocalPatch > 0.5
          ? normalize(normalize(vSphereNormal) + (T * mapN.x + B * mapN.y) * 0.28)
          : normalize(T * mapN.x + B * mapN.y + N * mapN.z);

        float distToPixel = length(cameraPosition - vWorldPos);
        float mesoWeight = (1.0 - waterMask) * smoothstep(82.0, 22.0, distToPixel);
        float closeWeight = (1.0 - waterMask) * smoothstep(28.0, 4.0, distToPixel);

        // Meso 3D dendritic mountain gully carving
        if (mesoWeight > 0.005) {
          vec3 pMeso = vModelPos * 1.55;
          float e = 0.032;
          float hc = ridgedGully(pMeso);
          float hx = ridgedGully(pMeso + T * e);
          float hy = ridgedGully(pMeso + B * e);
          vec3 mesoGrad = T * ((hc - hx) / e) + B * ((hc - hy) / e);
          worldN = normalize(worldN + mesoGrad * (0.20 * mesoWeight));
        }

        float slope = 1.0 - max(0.0, dot(worldN, radialUp));

        // Unconditional screen-space position derivatives (safe outside dynamic branches on D3D11/ANGLE!)
        vec3 dpdx = dFdx(vWorldPos);
        vec3 dpdy = dFdy(vWorldPos);

        // ====== 8-LAYER TAGGED CC0 SCANNED PBR TRIPLANAR BIOME SPLATTING ======
        // Branch ONLY on uniform conditions (uBiomesReady, uCameraAltitude) so dFdx/dFdy(scannedMicroH) never hit quad NaNs!
        if (uBiomesReady > 0.5 && uCameraAltitude < 96.0) {
          float landMask = 1.0 - smoothstep(0.26, 0.52, waterMask);
          float landMeso = landMask * smoothstep(82.0, 22.0, distToPixel);
          float landClose = landMask * smoothstep(28.0, 4.0, distToPixel);

          vec3 rawCross = cross(dpdx, dpdy);
          vec3 geomN = safeNorm(rawCross, radialUp);
          if (dot(geomN, radialUp) < 0.0) geomN = -geomN;
          vec3 projN = safeNorm(mix(worldN, geomN, 0.65), radialUp);
          vec3 triW = pow(abs(projN), vec3(7.0));
          triW /= max(0.0001, triW.x + triW.y + triW.z);

          // Infer continuous physical biome drivers from elevation, slope, latitude & macro satellite chromaticity
          float greenDom = clamp((baseColor.g - max(baseColor.r, baseColor.b) * 0.85) * 4.2 + 0.45, 0.0, 1.0);
          float riverHumid = clamp((baseColor.b - baseColor.r) * 2.4, 0.0, 1.0);
          float warmArid = clamp((baseColor.r - baseColor.b) * 2.6, 0.0, 1.0);
          float brightSnow = smoothstep(0.62, 0.82, min(baseColor.r, min(baseColor.g, baseColor.b)));
          float moistureEst = clamp(greenDom * 0.78 + riverHumid * 0.65 - warmArid * 0.45 + 0.25, 0.0, 1.0);

          // Tag trigger weights matching /biomes/manifest.json:
          float wCliff = smoothstep(0.18, 0.46, slope);
          float wSnow = brightSnow * (1.0 - wCliff * 0.88);
          float wScree = smoothstep(0.22, 0.52, vDisp) * (1.0 - wSnow) * (1.0 - wCliff * 0.5);
          float remLow = max(0.0, 1.0 - wCliff - wSnow - wScree);

          float wDesert = remLow * (1.0 - smoothstep(0.16, 0.34, moistureEst));
          float wSteppe = remLow * smoothstep(0.16, 0.32, moistureEst) * (1.0 - smoothstep(0.40, 0.56, moistureEst));
          float wFarm = remLow * (1.0 - smoothstep(0.02, 0.16, vDisp)) * smoothstep(0.32, 0.52, moistureEst) * 0.55;
          float wForest = remLow * smoothstep(0.62, 0.82, moistureEst) * (1.0 - wFarm);
          float wMeadow = max(0.0, remLow - wDesert - wSteppe - wForest - wFarm);

          vec3 rawCliff, rawScree, rawSnow, rawForest, rawMeadow, rawSteppe, rawDesert, rawFarm;
          vec4 sCliff = sampleTriplanarBiome(uTexCliff, vModelPos, triW, 2.6, rawCliff);
          vec4 sScree = sampleTriplanarBiome(uTexScree, vModelPos, triW, 2.2, rawScree);
          vec4 sSnow = sampleTriplanarBiome(uTexSnow, vModelPos, triW, 2.8, rawSnow);
          vec4 sForest = sampleTriplanarBiome(uTexForest, vModelPos, triW, 3.0, rawForest);
          vec4 sMeadow = sampleTriplanarBiome(uTexMeadow, vModelPos, triW, 2.4, rawMeadow);
          vec4 sSteppe = sampleTriplanarBiome(uTexSteppe, vModelPos, triW, 2.3, rawSteppe);
          vec4 sDesert = sampleTriplanarBiome(uTexDesert, vModelPos, triW, 2.6, rawDesert);
          vec4 sFarm = sampleTriplanarBiome(uTexFarm, vModelPos, triW, 3.2, rawFarm);

          // Height-biased crevice splat weights (sharp rocks poke through snow & grass hollows!)
          float hCliff = wCliff * (0.65 + sCliff.a * 0.75);
          float hScree = wScree * (0.65 + sScree.a * 0.70);
          float hSnow = wSnow * (0.75 + sSnow.a * 0.50);
          float hForest = wForest * (0.70 + sForest.a * 0.60);
          float hMeadow = wMeadow * (0.70 + sMeadow.a * 0.60);
          float hSteppe = wSteppe * (0.70 + sSteppe.a * 0.60);
          float hDesert = wDesert * (0.70 + sDesert.a * 0.60);
          float hFarm = wFarm * (0.70 + sFarm.a * 0.60);

          float hSum = max(0.0001, hCliff + hScree + hSnow + hForest + hMeadow + hSteppe + hDesert + hFarm);
          hCliff /= hSum; hScree /= hSum; hSnow /= hSum; hForest /= hSum;
          hMeadow /= hSum; hSteppe /= hSum; hDesert /= hSum; hFarm /= hSum;

          vec3 detailRatio =
            sCliff.rgb * hCliff + sScree.rgb * hScree + sSnow.rgb * hSnow + sForest.rgb * hForest +
            sMeadow.rgb * hMeadow + sSteppe.rgb * hSteppe + sDesert.rgb * hDesert + sFarm.rgb * hFarm;

          vec3 trueScannedRGB =
            rawCliff * hCliff + rawScree * hScree + rawSnow * hSnow + rawForest * hForest +
            rawMeadow * hMeadow + rawSteppe * hSteppe + rawDesert * hDesert + rawFarm * hFarm;

          float scannedMicroH =
            sCliff.a * hCliff + sScree.a * hScree + sSnow.a * hSnow + sForest.a * hForest +
            sMeadow.a * hMeadow + sSteppe.a * hSteppe + sDesert.a * hDesert + sFarm.a * hFarm;

          // Evaluate screen-space height derivatives in uniform flow control -> ZERO NaN black dots!
          float dhdx = dFdx(scannedMicroH);
          float dhdy = dFdy(scannedMicroH);

          if (landMeso > 0.002) {
            vec3 macroGuided = baseColor * mix(vec3(1.0), detailRatio, landMeso * 0.86);
            float directScanMix = landClose * (0.20 + 0.28 * hCliff);
            baseColor = mix(macroGuided, trueScannedRGB, directScanMix);

            vec3 r1 = cross(dpdy, worldN);
            vec3 r2 = cross(worldN, dpdx);
            float det = dot(dpdx, r1);
            if (abs(det) > 1e-6) {
              vec3 surfGrad = sign(det) * (dhdx * r1 + dhdy * r2) / abs(det);
              float bumpAmp = (0.030 + 0.045 * hCliff) * landMeso * smoothstep(0.8, 5.5, distToPixel);
              worldN = safeNorm(worldN - clamp(surfGrad * bumpAmp, vec3(-0.65), vec3(0.65)), worldN);
            }
          }
        } else if (waterMask < 0.5 && slope > 0.22 && mesoWeight > 0.04) {
          vec3 graniteCliff = vec3(0.38, 0.35, 0.32);
          baseColor = mix(baseColor, graniteCliff, smoothstep(0.22, 0.56, slope) * mesoWeight * 0.75);
        }

        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotl = dot(N, uSunDir);
        float sunDiff = max(0.0, dot(worldN, uSunDir));

        // Google-Earth High-Key Sunlit Satellite Albedo + Smooth Solar Terminator on Night Limb!
        float dayTerminator = smoothstep(-0.22, 0.28, ndotl);
        float nightFloor = mix(0.16, 0.34, smoothstep(140.0, 28.0, uCameraAltitude));
        float solarLight = mix(nightFloor, 1.06, dayTerminator);
        float hillShade = mix(1.0, 0.62 + 0.54 * sunDiff, (1.0 - waterMask * 0.82) * (0.45 + 0.55 * dayTerminator));

        // Real-Time Cloud Drop-Shadow projected from the floating cloud deck onto ocean & continents below!
        float sunEast = dot(T, uSunDir);
        float sunNorth = dot(B, uSunDir);
        vec2 shadowUv = vec2(
          fract(vUv.x - uCloudDriftU + sunEast * 0.0085),
          clamp(1.0 - vUv.y - sunNorth * 0.0085, 0.002, 0.998)
        );
        float cloudCoverAbove = texture2D(uCloudMap, shadowUv).a;
        float shadowFactor = 1.0 - cloudCoverAbove * uCloudShadowStrength * dayTerminator;

        vec3 color = baseColor * solarLight * hillShade * shadowFactor;

        // Broad Orbital Ocean Sun Glint + Close-Up Animated Coastal Wave Ripples & Shoreline Surf!
        if (waterMask > 0.5 && uUseCustomAlbedo < 0.5) {
          float closeWater = smoothstep(58.0, 12.0, distToPixel);
          vec3 waterN = N;
          if (closeWater > 0.01) {
            float wA = vnoise(vModelPos * 18.0 + vec3(uTime * 0.65, 0.0, uTime * 0.45));
            float wB = vnoise(vModelPos * 38.0 - vec3(uTime * 0.50, uTime * 0.35, 0.0));
            waterN = normalize(N + T * (wA - 0.5) * 0.22 * closeWater + B * (wB - 0.5) * 0.22 * closeWater);
            float fresnelW = pow(1.0 - max(0.0, dot(waterN, V)), 3.0);
            color = mix(color, vec3(0.45, 0.74, 0.98) * solarLight, fresnelW * closeWater * 0.48);
          }
          vec3 H = normalize(uSunDir + V);
          float glintMask = dayTerminator * (1.0 - cloudCoverAbove * 0.85);
          float broadSpec = pow(max(0.0, dot(waterN, H)), 22.0) * glintMask;
          float tightSpec = pow(max(0.0, dot(waterN, H)), 96.0) * glintMask;
          color += vec3(0.20, 0.38, 0.62) * broadSpec * 0.38 + vec3(0.55, 0.75, 0.95) * tightSpec * (0.35 + 0.45 * closeWater);
        }

        if (lavaGlow > 0.05 && uUseCustomAlbedo < 0.5) {
          color += vec3(0.95, 0.35, 0.20) * (lavaGlow * 0.48);
        }

        // Orbital Rayleigh Atmospheric Scattering Veil
        float orbitalFactor = smoothstep(24.0, 105.0, uCameraAltitude);
        float viewAngle = 1.0 - max(0.0, dot(N, V));
        float rayleigh = (0.09 + 0.42 * pow(viewAngle, 2.3)) * orbitalFactor * (0.22 + 0.78 * dayTerminator);
        vec3 rayleighSky = vec3(0.28, 0.56, 0.96);
        color = mix(color, rayleighSky, clamp(rayleigh, 0.0, 0.58));

        // Close-up Oblique Horizon Atmospheric Perspective Haze (matches skyDome horizonDay = vec3(0.60, 0.81, 0.98) when < 28 alt!)
        float inTroposphere = smoothstep(28.0, 11.0, uCameraAltitude);
        float distFog = smoothstep(14.0, 62.0, distToPixel);
        float limbBlend = pow(viewAngle, 2.0);
        float obliqueHaze = inTroposphere * clamp(distFog * 0.62 + limbBlend * 0.75, 0.0, 0.96);
        vec3 horizonMistCol = mix(vec3(0.08, 0.15, 0.28), vec3(0.60, 0.81, 0.98), dayTerminator);
        color = mix(color, horizonMistCol, obliqueHaze);

        gl_FragColor = vec4(color, 1.0);
      }
    `})}function TC(r){return new xa({uniforms:{uCloudMap:{value:r},uSunDir:{value:new ot(.58,.34,.74).normalize()},uOpacity:{value:.92},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uCloudMap;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      float fbmCloudDetail(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p *= 2.15;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec4 c = texture2D(uCloudMap, vec2(vUv.x, 1.0 - vUv.y));
        if (c.a < 0.01) discard;

        // Live GPU micro-cumulus billowing so cloud fringes boil gently & stay sharp at close zoom!
        vec3 pDetail = vLocalPos * 0.62 + vec3(uTime * 0.035, -uTime * 0.015, uTime * 0.025);
        float microWisp = fbmCloudDetail(pDetail);
        float sculptedAlpha = clamp(c.a * (0.76 + microWisp * 0.48) - (1.0 - c.a) * (1.0 - microWisp) * 0.18, 0.0, 1.0);
        if (sculptedAlpha < 0.015) discard;

        // Reconstruct 3D billowing cloud-top normal for crisp cumulus self-shadowing!
        vec3 N = normalize(vNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);
        vec2 grad = c.gb * 2.0 - 1.0;
        vec3 cloudN = normalize(N + T * grad.x * 0.55 + B * grad.y * 0.55);

        float ndotl = dot(N, uSunDir);
        float bumpDiff = clamp(dot(cloudN, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
        float day = smoothstep(-0.24, 0.25, ndotl);
        float sunsetBand = smoothstep(-0.22, 0.02, ndotl) * (1.0 - smoothstep(0.02, 0.28, ndotl));

        // Sunlit snow-white cumulus crowns vs cool atmospheric blue-grey cloud undersides
        vec3 cloudShadowTone = vec3(0.68, 0.77, 0.90);
        vec3 cloudBrightTop = vec3(1.0, 1.0, 1.0);
        vec3 dayCloud = mix(cloudShadowTone, cloudBrightTop, smoothstep(0.28, 0.82, bumpDiff * (0.65 + 0.35 * c.r)));

        // Subtle warm golden-rose tint right along the sunset/sunrise terminator!
        dayCloud = mix(dayCloud, vec3(1.0, 0.84, 0.72), sunsetBand * 0.38);

        // Mie silver-lining rim boost near horizon
        vec3 V = normalize(cameraPosition - vWorldPos);
        float rim = 1.0 - max(0.0, dot(N, V));
        dayCloud += vec3(0.08, 0.12, 0.18) * pow(rim, 2.5) * day;

        vec3 finalCloud = mix(vec3(0.08, 0.12, 0.22), dayCloud, day);
        gl_FragColor = vec4(finalCloud, sculptedAlpha * uOpacity);
      }
    `,transparent:!0,depthWrite:!1})}function AC(){return new xa({uniforms:{uSunDir:{value:new ot(.58,.34,.74).normalize()}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float rim = dot(vNormal, V);
        float intensity = pow(clamp(0.58 + rim, 0.0, 1.0), 5.4);
        float daySide = 0.18 + 0.82 * smoothstep(-0.25, 0.45, dot(-vNormal, uSunDir));
        vec3 glow = mix(vec3(0.16, 0.48, 0.94), vec3(0.52, 0.80, 1.0), intensity) * daySide;
        gl_FragColor = vec4(glow, intensity * 0.65 * daySide);
      }
    `,side:yi,blending:rl,transparent:!0,depthWrite:!1})}const mc=[{domain_id:"DOM_TIANYAN",name:"天衍域",subtitle:"中枢灵脉大陆（15版图）",category:"human_prosperous",biome:"tianyan_lush",ecology_summary:"人类修仙文明最鼎盛的腹地，名门大派林立，凡人国度与修仙州交错，沃野万里。",dominant_factions:["天衍道盟","太华剑宗","紫阳仙朝","镜州七玄盟","丹鼎阁"],center_x:2680,center_y:1380,radius_x:620,radius_y:560,tier_range:[1,3],provinces:["镜州","岚州","云梦州","青冥州","落霞州","太华州","白鹭州","玉京州","苍梧州","天元国","大周国","紫阳国","长宁国","听雨境","丹鼎境"],factions_pool:["七玄门/惊蛟盟","岚州墨氏商会","云梦泽大派","青冥宗","落霞仙宗","太华剑派","白鹭书院","玉京皇族供奉院","苍梧灵木宗","天元皇室仙监","大周镇武司","紫阳宗","长宁世家联盟","听雨仙宫","丹鼎丹师盟"]},{domain_id:"DOM_CANGMING",name:"沧溟域",subtitle:"无尽海疆群岛（10版图）",category:"human_prosperous",biome:"cangming_island",ecology_summary:"汪洋分隔出大小岛屿，海族与人族散修混居，跨海商路与海盗并存。",dominant_factions:["越国七派盟","归墟海皇殿","千帆海商盟","蓬莱散修盟"],center_x:4100,center_y:1680,radius_x:680,radius_y:720,tier_range:[2,4],provinces:["越国","归墟国","珊瑚国","潮音国","碧波州","流火州","千帆州","蓬莱境","万鲨境","溟渊境"],factions_pool:["越国黄枫谷/掩月宗","归墟海盟","珊瑚鲛人国师府","潮音听涛阁","碧波水府","流火熔岩岛盟","千帆远洋商会","蓬莱仙岛遗脉","万鲨海盗王庭","溟渊深海妖殿"]},{domain_id:"DOM_BAIZHANG",name:"百瘴域",subtitle:"南荒十万大山（8版图）",category:"human_prosperous",biome:"baizhang_jungle",ecology_summary:"毒瘴与原始雨林交织，普通凡人极难存活，蛊修、毒宗与妖虫部落占主导。",dominant_factions:["南荒五仙蛊教","万毒神宗","血藤巫族","千虫妖母殿"],center_x:2350,center_y:2320,radius_x:560,radius_y:340,tier_range:[2,4],provinces:["万毒州","血藤州","赤蟒州","蛊神国","迷雾国","黑水境","千虫境","蛮荒境"],factions_pool:["万毒神宗","血藤大巫寨","赤蟒化形族","蛊神祭司殿","迷雾沼泽隐宗","黑水玄蛇殿","千虫噬灵巢盟","蛮荒古巫遗族"]},{domain_id:"DOM_JIANZHONG",name:"剑冢域",subtitle:"西南金铁群峰（7版图）",category:"alien_perilous",biome:"jianzhong_metal",ecology_summary:"锐金之气割裂空气，本土多为金系灵兽、剑灵与狂热剑修，民风极其好战。",dominant_factions:["万剑冢圣地","铸兵神山","白帝金皇阁","西凉铁剑盟"],center_x:840,center_y:2280,radius_x:460,radius_y:340,tier_range:[3,5],provinces:["断剑州","铸兵州","千刃州","西凉国","孤云国","藏锋境","白帝境"],factions_pool:["断剑崖剑修盟","铸兵神炉宗","千刃庚金族","西凉铁血剑朝","孤云独行剑庐","藏锋古剑灵窟","白帝锐金圣殿"]},{domain_id:"DOM_DAFAN",name:"大梵域",subtitle:"西极黄沙戈壁（6版图）",category:"alien_perilous",biome:"dafan_desert",ecology_summary:"水源稀缺，仅绿洲可住人；大漠深处盘踞着沙妖、古佛遗族与苦行体修。",dominant_factions:["大梵苦行金刚寺","楼兰绿洲遗族","赤炎沙妖王庭","菩提古佛宗"],center_x:1260,center_y:1460,radius_x:680,radius_y:420,tier_range:[3,5],provinces:["赤炎州","金刚州","沙海国","楼兰国","菩提境","流沙境"],factions_pool:["赤炎焚天谷","不坏金刚禅院","沙海绿洲王庭","楼兰古国祭坛","菩提舍利秘寺","流沙蝎皇魔窟"]},{domain_id:"DOM_YUNXING",name:"陨星域",subtitle:"东北天坑焦土（5版图）",category:"alien_perilous",biome:"yunxing_crater",ecology_summary:"灵气狂暴异变，凡人绝迹；星骸异兽、雷灵与疯癫阵法师在此挖上古残片。",dominant_factions:["天机疯阵盟","雷泽真灵族","碎星猎骸团"],center_x:3520,center_y:540,radius_x:560,radius_y:360,tier_range:[4,6],provinces:["荒芜州","雷泽州","焦土国","碎星境","磁暴境"],factions_pool:["荒芜拾荒阵盟","雷泽紫电灵族","焦土铁堡遗民","碎星天坑星骸殿","磁暴元磁古阵宗"]},{domain_id:"DOM_XUANBING",name:"玄冰域",subtitle:"北冥极寒冻土（5版图）",category:"alien_perilous",biome:"xuanbing_tundra",ecology_summary:"终年极夜暴雪，普通修士灵力都会冻结；冰霜巨兽、雪妖与寒魄古族的领地。",dominant_factions:["寒魄古族王庭","雪妖皇宫","极夜冰神殿"],center_x:1840,center_y:390,radius_x:780,radius_y:320,tier_range:[4,6],provinces:["寒渊州","极夜国","霜狼国","凛冬境","雪妖境"],factions_pool:["寒魄古族冰城","极夜永冻皇族","霜狼骑兵部落","凛冬万年冰川殿","雪妖女皇冰宫"]},{domain_id:"DOM_LIEYUAN",name:"裂渊域",subtitle:"幽冥地底深渊（4版图）",category:"alien_perilous",biome:"lieyuan_abyss",ecology_summary:"地底万丈无光，活人阳气迅速流逝；完全是鬼修、魔族与地底盲眼异种的天下。",dominant_factions:["黄泉森罗鬼殿","白骨魔宗","无光暗影异族"],center_x:1440,center_y:2240,radius_x:280,radius_y:360,tier_range:[4,6],provinces:["白骨州","幽冥国","黄泉境","无光境"],factions_pool:["白骨魔君坛","幽冥鬼朝阴司","黄泉冥河渡口","无光盲眼魔渊"]}],RC=["五里","七里","十里","青牛","狗子","老槐","白水","黑石","柳树","杏花","芦苇","牛角","马蹄","黄泥","铁匠","乱葬","野猪","落雁","清水","石桥","葫芦","苦水","望山","太平","长丰","瓦罐","草鞋","铜锣","白羊","枣林"],wC=["沟","村","屯","镇","庄","岗","渡","集","坪","湾","店","寨","坡","堡"],CC=["饮马","断魂","铁壁","残阳","枯井","骆驼","篝火","碎石","避风","苦泉"],DC=["绿洲","驿堡","石寨","边屯","矿营","哨所"],NC=["九幽冥螭","太古雷鹏","万年玄冰蟾","吞天血蟒","裂海玄鲸","噬魂魔蛛","赤瞳金猊","千目妖母","白骨尸王","紫电狂龙","寒霜巨龙","沙海毒蝎王"],LC=["巢穴","妖窟","王庭","母巢","盘踞渊","栖骨地"],UC=["上古剑仙","太初丹圣","虚天残破","真魔封印","陨神天坑","大梵古佛","玄牝洞天","岁星坠落","九转仙墟","幽冥轮回","太古星辰","无名古修"],OC=["秘境入口","古洞府","传承残阵","封魔井","遗迹裂隙","试炼天门"],PC=["韩","厉","墨","陆","林","萧","苏","楚","叶","顾","白","沈","秦","魏","南宫","慕容","司马","独孤","宇文","燕","宁","宋","裴","谢","温","洛","玄","苍"],IC=["立","玄","尘","长","清","沧","寒","凌","子","无","千","景","星","青","浮","明","怀","断","孤","惊"],zC=["风","雪","河","霄","渊","霜","崖","舟","月","辰","锋","澜","鹤","冥","川","羽","山","骨","歌",""],BC=[{type:"师徒授业 · 暗藏夺舍",secret:"top_secret",conflict:95,asymmetry:96,truth:"表面传授功法庇护成长，实则待其突破瓶颈后将其作为夺舍续命容器",srcP:"虽是伪灵根却韧性极佳，正是老夫千挑万选的完美躯壳",tgtP:"恩师待我虽严厉古怪，但授业之恩不可忘，唯需暗留一手底牌"},{type:"生死至交 · 互托后背",secret:"low",conflict:18,asymmetry:15,truth:"微末之时于底层聚落以丹药武学互换，历经截杀结为过命兄弟",srcP:"此人重诺狠辣不矫情，修仙界尔虞我诈中唯一可信之友",tgtP:"看似平平无奇实则深不可测，与他结善缘乃毕生幸事"},{type:"跨州血仇 · 潜伏卧底",secret:"high",conflict:93,asymmetry:89,truth:"当年家族覆灭唯一幸存者，改换姓名混入仇敌势力静待反戈一击",srcP:"血债必以血偿，今日越是恭顺听命，他日出剑越是必杀",tgtP:"近来新提拔的外门执事颇为机敏得力，可派往险地打前站"},{type:"域界争霸 · 灵脉死敌",secret:"public",conflict:88,asymmetry:32,truth:"两大主宰势力围绕州界高阶灵矿与秘境入口征战百年，势同水火",srcP:"此獠不除，本宗永无宁日，必在下次秘境开启前将其围杀",tgtP:"对方蠢蠢欲动暗调高手，须抢先联合盟友设伏断其羽翼"},{type:"秘境同盟 · 各怀鬼胎",secret:"medium",conflict:72,asymmetry:68,truth:"为破开境级上古禁制临时联手，实则双方都准备在宝物出土瞬间杀人夺宝",srcP:"破阵还需借他几分蛮力，等进了主殿第一个便祭旗除之",tgtP:"老狐狸定然没安好心，我已备好遁符随时反抢脱身"},{type:"凡俗旧亲 · 仙凡隔绝",secret:"medium",conflict:24,asymmetry:76,truth:"远隔亿万里州域的故乡亲眷，因行星广袤信息断绝，长年不知彼此生死",srcP:"仙途凶险仇家众多，唯有彻底隐瞒行踪方能护故土亲族平安",tgtP:"自他当年离开村子拜入仙门已过数载，不知如今是死是活"}];function FC(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function HC(r,t,i,s,l){if(i<=0)return[];const c=r.province_suffix||r.name.slice(-1),d=[],h=_=>_[Math.floor(s()*_.length)];let m=0,p=0;c==="境"?(m=0,p=i):t==="human_prosperous"?(m=Math.max(1,Math.round(i*.92)),p=Math.max(0,i-m)):(m=Math.max(1,Math.round(i*.35)),p=Math.max(1,i-m));const v=m+p,g=2.39996323;for(let _=0;_<v;_++){const M=_<m;let S=r.x,L=r.y;const y=Dn(r.x,r.y,!0);for(let D=0;D<32;D++){const x=(_+D*.41)*g+s()*.3,E=r.biome==="cangming_island"?3.6:5.2,I=1.1+Math.sqrt((_+1)/v)*E+(s()-.5)*.5,U=Math.max(-72,Math.min(78,y.lat+Math.sin(x)*I)),O=Math.max(.28,Math.cos(U*Math.PI/180));let G=y.lon+Math.cos(x)*I/O;if(G>180&&(G-=360),G<-180&&(G+=360),g0(G,U).elevation>.02||r.biome==="lieyuan_abyss"){const z=to(G,U);S=z.x,L=z.y;break}if(D===31){const z=Math.max(-72,Math.min(78,y.lat+Math.sin(x)*.8)),X=to(y.lon+Math.cos(x)*1,z);S=X.x,L=X.y}}let b="";for(let D=0;D<40;D++){M?b=t==="human_prosperous"?`${h(RC)}${h(wC)}`:`${h(CC)}${h(DC)}`:b=s()<.52?`${h(NC)}${h(LC)}`:`${h(UC)}${h(OC)}`;const x=`${r.node_id}_${b}`;if(!l.has(x)){l.add(x);break}}const R=`${r.node_id}_SUB_${String(_+1).padStart(2,"0")}`,N=Math.hypot(S-r.x,L-r.y),A=Math.round(M?6+N*.25:14+N*.45),C=M?t==="human_prosperous"?"safe":"medium":r.tier_level>=5?"extreme":"high";d.push({node_id:R,name:b,super_domain:r.super_domain,province_name:r.name,province_suffix:c,ruling_faction:M?`${r.ruling_faction}·辖下凡俗`:"高阶异兽 / 上古禁制",biome:r.biome,parent_node_id:r.node_id,region:`${r.super_domain} · ${r.name}`,tier_level:M?Math.max(1,r.tier_level-1):Math.min(6,r.tier_level+1),scale_type:M?"village":"lair_dungeon",description:M?`【后缀“${c}”自动生成凡人聚落】隶属${r.super_domain}${r.name}的基层烟火聚落，受「${r.ruling_faction}」外围庇护。`:`【后缀“${c}”自动生成险地】位于${r.super_domain}${r.name}深处，凡人绝迹，盘踞着恐怖妖兽或上古修士遗留禁制。`,x:S,y:L,connected_nodes:[{target_id:r.node_id,travel_hours:A,danger_level:C}],active_resources:M?["凡俗烟火人口","粗浅草药","民间流言"]:["高阶妖丹","上古残片","天地灵物"]})}return d}function GC(r={}){var Y;const t=r.seed??Date.now(),i=FC(t),s=V=>V[Math.floor(i()*V.length)],l=r.subNodesPerProvince??18,c=Math.max(30,Math.min(800,r.characterCount??180)),d=[],h=[],m=new Set;mc.forEach((V,j)=>{const nt=Kf.find(gt=>gt.domain_id===V.domain_id),ht=to(nt.lon,nt.lat);V.center_x=ht.x,V.center_y=ht.y;const Lt=[],F=nt.spreadDeg*.86;for(let gt=-F*.78;gt<=F*.78;gt+=2.2)for(let vt=-F;vt<=F;vt+=2.4){const Bt=Math.max(-72,Math.min(78,nt.lat+gt));let Pt=nt.lon+vt/Math.max(.32,Math.cos(Bt*Math.PI/180));Pt>180&&(Pt-=360),Pt<-180&&(Pt+=360);const At=g0(Pt,Bt);(At.elevation>.04||V.biome==="lieyuan_abyss"&&At.elevation>-.15)&&Lt.push({lon:Pt,lat:Bt})}const tt=Lt.length>0?[Lt[Math.floor((i()*.4+.3)*Lt.length)]]:[{lon:nt.lon,lat:nt.lat}];for(;tt.length<V.provinces.length&&Lt.length>0;){let gt=Lt[0],vt=-1;for(let Bt=0;Bt<Lt.length;Bt+=2){const Pt=Lt[Bt];let At=1/0;for(const Ot of tt){const se=Math.hypot((Pt.lon-Ot.lon)*Math.cos(Pt.lat*Math.PI/180),Pt.lat-Ot.lat);se<At&&(At=se)}At>vt&&(vt=At,gt=Pt)}tt.push(gt)}const St=[];V.provinces.forEach((gt,vt)=>{const Bt=["州","国","境"].includes(gt.slice(-1))?gt.slice(-1):"州",Pt=tt[vt%tt.length],{x:At,y:Ot}=to(Pt.lon,Pt.lat),se=Bt==="境"?V.tier_range[1]:Math.round((V.tier_range[0]+V.tier_range[1])/2),te=V.factions_pool[vt%V.factions_pool.length],Fe=vt===0,_e={node_id:`PROV_${j+1}_${String(vt+1).padStart(2,"0")}`,name:gt,super_domain:V.name,province_name:gt,province_suffix:Bt,ruling_faction:te,biome:V.biome,region:`${V.name} · ${gt}`,tier_level:Bt==="境"?Math.min(6,se+1):se,scale_type:Fe?"domain_capital":"continent_hub",description:Bt==="境"?`【${V.name}·绝险秘境版图】${V.ecology_summary} 此境凡人绝迹，由「${te}」与高阶异种盘踞，遍布妖兽巢穴与上古遗迹。`:`【${V.name}·${Bt==="国"?"修仙国度":"浩瀚大州"}】主宰势力为「${te}」。辖境广袤远超世俗地球洲陆，底层散布众多凡人村镇或边塞绿洲。`,x:At,y:Ot,connected_nodes:[],active_resources:Bt==="境"?["上古法则残片","高阶妖兽王内丹","绝品天材地宝"]:Bt==="国"?["仙朝气运龙脉","亿万凡俗香火","坊市灵石税赋"]:["大型宗门灵脉","仙苗选拔源地","九州商道枢纽"]};St.push(_e),h.push(_e),d.push(_e)});for(let gt=0;gt<St.length;gt++){const vt=St[gt],Bt=St.filter(Pt=>Pt.node_id!==vt.node_id).map(Pt=>({b:Pt,dist:Math.hypot(Pt.x-vt.x,Pt.y-vt.y)})).sort((Pt,At)=>Pt.dist-At.dist).slice(0,2);for(const{b:Pt,dist:At}of Bt){const Ot=Math.max(24,Math.round(At*.28)),se=vt.province_suffix==="境"||Pt.province_suffix==="境"||V.category==="alien_perilous"?"high":"medium";vt.connected_nodes.some(te=>te.target_id===Pt.node_id)||vt.connected_nodes.push({target_id:Pt.node_id,travel_hours:Ot,danger_level:se}),Pt.connected_nodes.some(te=>te.target_id===vt.node_id)||Pt.connected_nodes.push({target_id:vt.node_id,travel_hours:Ot,danger_level:se})}}});const p=(V,j,nt,ht)=>{const Lt=h.find(tt=>tt.name===V),F=h.find(tt=>tt.name===j);!Lt||!F||(Lt.connected_nodes.push({target_id:F.node_id,travel_hours:nt,danger_level:ht,route_note:"跨超级域远征通道"}),F.connected_nodes.push({target_id:Lt.node_id,travel_hours:nt,danger_level:ht,route_note:"跨超级域远征通道"}))};p("岚州","越国",240,"high"),p("白鹭州","碧波州",280,"high"),p("苍梧州","万毒州",210,"high"),p("落霞州","断剑州",230,"high"),p("青冥州","赤炎州",260,"high"),p("玉京州","荒芜州",300,"extreme"),p("太华州","寒渊州",320,"extreme"),p("青冥州","白骨州",360,"extreme"),p("赤炎州","白骨州",290,"extreme"),p("断剑州","血藤州",250,"high"),p("寒渊州","荒芜州",270,"extreme");for(const V of mc){const j=h.filter(nt=>nt.super_domain===V.name);for(const nt of j){const ht=HC(nt,V.category,l,i,m);for(const Lt of ht)d.push(Lt),nt.connected_nodes.push({target_id:Lt.node_id,travel_hours:Lt.connected_nodes[0].travel_hours,danger_level:Lt.connected_nodes[0].danger_level})}}const v=h.find(V=>V.name==="镜州")||h[0],g=d.filter(V=>V.parent_node_id===v.node_id&&V.scale_type==="village");g[0]&&(g[0].name="青牛镇"),g[1]&&(g[1].name="五里沟"),g[2]&&(g[2].name="七里村"),g[3]&&(g[3].name="乱葬岗");const _=[],M=new Set,S=()=>{for(let V=0;V<60;V++){const j=`${s(PC)}${s(IC)}${s(zC)}`;if(!M.has(j))return M.add(j),j}return`修士${_.length+1}`},L=g[1]||g[0]||v,y=((Y=r.protagonistName)==null?void 0:Y.trim())||S();M.add(y);const b=[{id:"T1",label:"T1 · 凡村微末",span:"纪元第 1 年"},{id:"T2",label:"T2 · 入州拜门",span:"纪元第 3 年"},{id:"T3",label:"T3 · 州境暗涌",span:"纪元第 6 年"},{id:"T4",label:"T4 · 秘境夺宝",span:"纪元第 12 年"},{id:"T5",label:"T5 · 跨州扬名",span:"纪元第 25 年"},{id:"T6",label:"T6 · 远渡沧溟",span:"纪元第 50 年"}],R=h.find(V=>V.name==="岚州")||v,N=h.find(V=>V.name==="丹鼎境")||R,A=d.find(V=>V.parent_node_id===N.node_id)||N,C=h.find(V=>V.name==="越国")||R,D=[L.node_id,(g[0]||v).node_id,v.node_id,A.node_id,R.node_id,C.node_id],x=[`降生于天衍域镜州辖下的${L.name}，偶得神秘机缘踏上修途`,`走出山沟抵达${(g[0]||v).name}，初识江湖与底层散修险恶`,`进入镜州修仙势力「${v.ruling_faction}」潜心苦修，识破同门算计`,`冒险深入凡人绝迹的「丹鼎境·${A.name}」，九死一生夺取筑基灵物`,"横跨州界抵达天衍域重镇「岚州」，卷入世家与宗门博弈","跨越万里海疆踏足沧溟域「越国」，正式迈向更广阔的八域舞台"];_.push({char_id:"CHAR_PROT",name:y,alias:`${L.name}走出的少年`,faction:v.ruling_faction||"天衍域散修",role_tier:"protagonist",status:"awakened",power_level:"凡胎引气 → 筑基初期",current_location:L.node_id,core_desire:"从镜州底层凡人村落一步步横跨八大超级域，证道长生大道",summary:`出身于天衍域·镜州·${L.name}的草根主角，受严格行星空间隔离约束，前期只能在镜州村镇历练，绝不可能无故撞见玄冰域或裂渊域的高阶老怪。`,tags:["天命主角","草根崛起",v.name],trajectory_plan:b.map((V,j)=>({tick_id:V.id,location:D[j],action:x[j],status_override:"awakened",mood:"沉稳果决"}))});const E={1:"凡俗武者 / 炼气初期",2:"炼气圆满 / 筑基修士",3:"筑基长老 / 假丹真人",4:"结丹宗主 / 妖王",5:"元婴老怪 / 大妖皇",6:"化神尊者 / 绝域古祖"};for(let V=1;V<c;V++){let j;if(V<=8){const Ot=mc[(V-1)%mc.length].name,se=h.filter(te=>te.super_domain===Ot);j=s(se)}else if(V<26){const Ot=h.filter(se=>se.super_domain==="天衍域");j=V<16?v:s(Ot)}else j=s(h);const nt=d.filter(Ot=>Ot.parent_node_id===j.node_id),ht=nt.length>0&&i()<.68?s(nt):j,Lt=V<=22,F=!Lt&&V<=65,tt=V<=8?"faction_leader":V<=16?"major_antagonist":V<=22?"hidden_antagonist":F?"supporting":"minor",gt=j.name==="镜州"||j.name==="岚州"||Lt?"awakened":"skeleton",vt=S();let Bt=ht.node_id;const Pt=b.map((Ot,se)=>{if(se>0&&i()<.6){const _e=d.find(ve=>ve.node_id===Bt),Ae=(_e==null?void 0:_e.connected_nodes)||[];Ae.length>0&&(Bt=s(Ae).target_id)}const te=d.find(_e=>_e.node_id===Bt),Fe=te.scale_type==="lair_dungeon"?`深入【${te.name}】猎杀高阶异兽、探寻上古禁制残片`:te.scale_type==="village"?`巡行至${te.province_name}基层聚落「${te.name}」搜寻仙苗与线索`:`坐镇${te.super_domain}「${te.name}」统筹「${te.ruling_faction}」大局`;return{tick_id:Ot.id,location:Bt,action:Fe,status_override:gt==="awakened"||Bt===D[se]?"awakened":"skeleton"}}),At=tt==="faction_leader"?`${j.super_domain}·一方巨擘`:tt==="major_antagonist"?`${j.name}·枭雄强敌`:tt==="supporting"?`${j.name}·核心人物`:`${j.name}·底层修士`;_.push({char_id:`CHAR_${String(V+1).padStart(4,"0")}`,name:vt,alias:At,faction:j.ruling_faction||`${j.super_domain}修士`,role_tier:tt,status:gt,power_level:E[j.tier_level]||"炼气修士",current_location:ht.node_id,core_desire:j.province_suffix==="境"?`独占${j.name}内的上古秘境传承，晋升更高大境界`:`在${j.super_domain}乱局中壮大「${j.ruling_faction}」并夺取长生机缘`,summary:`${At}，活跃于${j.super_domain}·${j.name}一带（主宰势力：${j.ruling_faction}）。`,tags:[j.super_domain||"八域",j.name,gt==="awakened"?"已唤醒":"远景骨架"],trajectory_plan:Pt})}const I=[],U=new Set,O=(V,j)=>{if(V.char_id===j.char_id)return;const nt=V.char_id<j.char_id?`${V.char_id}_${j.char_id}`:`${j.char_id}_${V.char_id}`;if(U.has(nt))return;U.add(nt);const ht=s(BC);I.push({edge_id:`REL_${String(I.length+1).padStart(4,"0")}`,source_id:V.char_id,target_id:j.char_id,objective_layer:{relation_type:ht.type,secret_level:ht.secret,conflict_potential:Math.min(100,Math.max(12,ht.conflict+Math.floor(i()*12-6))),truth_summary:ht.truth},subjective_layer:{source_perception:ht.srcP,target_perception:ht.tgtP,asymmetry_score:Math.min(100,Math.max(12,ht.asymmetry+Math.floor(i()*12-6)))},info_delay_hours:36+Math.floor(i()*180)})},G=_.filter((V,j)=>j>0&&V.tags[0]==="天衍域");for(let V=0;V<Math.min(9,G.length);V++)O(_[0],G[V]);const W=Math.min(Math.round(c*2.1),1500);let z=0;for(;I.length<W&&z<W*10;){z++;const V=s(_),j=_.filter(ht=>ht.tags[0]===V.tags[0]&&ht.char_id!==V.char_id),nt=i()<.84&&j.length>0?s(j):s(_);O(V,nt)}const X=d.filter(V=>V.scale_type==="village").length,k=d.filter(V=>V.scale_type==="lair_dungeon").length,Z=b.map((V,j)=>{var ht;const nt=d.find(Lt=>Lt.node_id===D[j]);return{tick_id:V.id,label:V.label,time_span:V.span,summary:`主角「${y}」当前位于【${nt==null?void 0:nt.super_domain}·${nt==null?void 0:nt.province_name}·${nt==null?void 0:nt.name}】；全星球 8 大超级域、60 州/国/境、${X} 个凡人聚落与 ${k} 处妖巢秘境中，${c} 名角色正携随身关系网同步演化。`,highlight_events:[{title:`${(ht=V.label.split("·")[1])==null?void 0:ht.trim()}：${nt==null?void 0:nt.name}`,location_id:D[j],involved_chars:["CHAR_PROT"],drama_score:76+j%3*7,event_type:(nt==null?void 0:nt.scale_type)==="lair_dungeon"?"conflict":"discovery",description:x[j]}]}});return{world_id:"eight_domains_globe_v4",meta:{title:"八域六十州 · 浩瀚修仙界",subtitle:`8大超级域 · 60州/国/境 · ${X}凡人村镇 · ${k}妖巢秘境 · ${c}名角色`,genre:"超巨型行星修仙沙盘（后缀规则驱动）",source_type:"procedural",description:"按“域 > 州/国/境 > 基层点”构建的超巨型修仙星球：带“州/国”后缀自动刷出五里沟、青牛镇等烟火凡人聚落；带“境”后缀自动清空凡人村落，刷出高阶妖兽巢穴与上古秘境入口。",updated_at:new Date().toISOString()},super_domains:mc.map(({tier_range:V,provinces:j,factions_pool:nt,...ht})=>ht),map_nodes:d,characters:_,relationships:I,timeline:Z}}const VC={place:"地点",north:"位于北面",south:"位于南面",east:"位于东面",west:"位于西面",belongs:"隶属",outlet:"沿河入海",mountain:"山脉雪峰",forest:"森林密林",desert:"荒漠戈壁",lake:"湖泊大泽",river:"江河流域",coast:"临海海岸",island:"海中岛屿",basin:"盆地平原",canyon:"峡谷深渊",route:"通路"},kC=["修仙","赛博","都市","奇幻","科幻","历史","其他"];function WC({geography:r,issues:t,change:i}){var l;const s=[...r.warnings,...t];return K.jsxs("details",{className:"novel-geography",children:[K.jsxs("summary",{children:["世界地理 · ",r.genres.join(" / ")||"题材待定"," · ",r.clues.length," 条线索"]}),K.jsxs("div",{className:"geography-content",children:[K.jsxs("p",{children:["原文范围 · ",r.scope||"区域","　已读取 ",r.chunks," 个文本段"]}),K.jsx("p",{children:"题材判定"}),kC.map(c=>K.jsxs("label",{children:[K.jsx("input",{type:"checkbox",checked:r.genres.includes(c),onChange:d=>i({...r,genres:d.target.checked?[...r.genres,c]:r.genres.filter(h=>h!==c)})}),c," "]},c)),!!((l=r.genreEvidence)!=null&&l.length)&&K.jsxs("details",{children:[K.jsx("summary",{children:"题材依据"}),r.genreEvidence.map((c,d)=>K.jsxs("p",{children:[c.tag," · ",c.chapter,"「",c.quote,"」"]},d))]}),K.jsxs("p",{children:["地形种子 ",r.seed,"　",K.jsx("button",{className:"btn",onClick:()=>i({...r,seed:crypto.getRandomValues(new Uint32Array(1))[0]}),children:"重生成地形"})]}),K.jsx("small",{children:"地点方位随原文固定，山形和海岸由种子补全。修改后可使用顶部保存按钮。"}),K.jsx("p",{children:s.length?"需要复核":r.clues.some(c=>["north","south","east","west","outlet"].includes(c.kind))?"方位与出海路线检查通过":"原文未指定方位或出海路线"}),s.map((c,d)=>K.jsx("div",{children:c},d)),r.clues.map((c,d)=>K.jsxs("details",{children:[K.jsxs("summary",{children:[c.place," · ",VC[c.kind]," ",c.target]}),K.jsxs("small",{children:[c.chapter," · 第 ",c.offset+1," 字"]}),K.jsx("p",{children:c.quote})]},d))]})]})}function ll(r){if(r.scale_type)return r.scale_type;if(r.province_suffix==="境"&&r.parent_node_id)return"lair_dungeon";const t=r.name||"";return/皇城|圣城|大洲|中枢/.test(t)||!r.parent_node_id&&r.province_suffix?"continent_hub":/城|总坛|山门|内殿|大营|关|港|堡|坊/.test(t)||r.tier_level>=3?"town":/巢|窟|秘境|遗迹|封魔|禁地/.test(t)?"lair_dungeon":"village"}const Df=new Map;function XC(r){let t=2166136261;for(let s=0;s<r.length;s++)t^=r.charCodeAt(s),t=Math.imul(t,16777619);let i=t>>>0;return function(){i|=0,i=i+1831565813|0;let s=Math.imul(i^i>>>15,1|i);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}const qC=["村正老宅","铁匠铺","草药庐","村口茶棚","土地祠","老槐酒肆","杂货铺","晒谷大院"],im=["镇域主殿","万宝拍卖阁","百草丹坊","天工炼器楼","跨州传送殿","迎仙大客栈","藏经高阁","执事巡防司","灵石钱庄","演武擂台"];function YC(r){switch(r){case"xuanbing_tundra":return["#cbd5e1","#94a3b8"];case"dafan_desert":return["#4d7c0f","#65a30d"];case"baizhang_jungle":return["#14532d","#4c1d95"];case"yunxing_crater":return["#44403c","#78350f"];case"lieyuan_abyss":return["#3b0764","#581c87"];case"jianzhong_metal":return["#57534e","#ca8a04"];default:return["#15803d","#166534"]}}function jC(r){const t=Df.get(r.node_id);if(t)return t;const i=XC(`${r.node_id}_${r.name}`),s=ll(r),l=/乱葬|白骨|坟|冢/.test(r.name),c=s==="lair_dungeon"&&/巢|窟|渊|母|王庭|骨/.test(r.name),[d,h]=YC(r.biome),m=[],p=[],v=[],g=[],_=[];if(s==="lair_dungeon"){if(c){p.push({dx:0,dy:0,w:9.5,h:7.5,angle:i()*Math.PI,roofColor:"#450a0a",ridgeColor:"#f43f5e",kind:"bone",label:"妖王主巢窟"});for(let C=0;C<9;C++){const D=C/9*Math.PI*2+i()*.3,x=8+i()*11;p.push({dx:Math.cos(D)*x,dy:Math.sin(D)*x,w:4.2,h:1.5,angle:D+Math.PI/2,roofColor:"#e2e8f0",ridgeColor:"#94a3b8",kind:"bone",label:C===0?"巨兽骸骨群":void 0})}}else{p.push({dx:0,dy:0,w:8,h:8,angle:Math.PI/4,roofColor:"#3b0764",ridgeColor:"#c084fc",kind:"altar",label:"上古秘境阵心"});const C=8;for(let D=0;D<C;D++){const x=D/C*Math.PI*2,E=11.5;p.push({dx:Math.cos(x)*E,dy:Math.sin(x)*E,w:2.6,h:2.6,angle:x,roofColor:"#475569",ridgeColor:"#38bdf8",kind:"ruin",label:D===0?"断龙石柱":D===4?"残破天门":void 0})}g.push([[-16,0],[16,0]],[[0,-16],[0,16]])}for(let C=0;C<14;C++){const D=i()*Math.PI*2,x=13+i()*12;v.push({dx:Math.cos(D)*x,dy:Math.sin(D)*x,r:1.4+i()*1.4,color:i()>.5?d:h})}const A={scaleType:s,outerRadius:26,wallRadius:0,isGraveyard:!1,isBeastLair:c,streamPoints:_,roads:g,fields:m,buildings:p,trees:v};return Df.set(r.node_id,A),A}if(s==="domain_capital"||s==="continent_hub"||s==="town"){const N=s!=="town",A=N?34:24,C=A+24;g.push([[-A*1.25,0],[A*1.25,0]],[[0,-A*1.25],[0,A*1.25]],[[-A*.52,-A*.85],[-A*.52,A*.85]],[[A*.52,-A*.85],[A*.52,A*.85]]),p.push({dx:0,dy:-2.5,w:N?11.5:8.5,h:N?7.5:5.8,angle:0,roofColor:r.province_suffix==="国"?"#b45309":"#0f4c81",ridgeColor:"#fde047",kind:"hall",label:im[0]});const D=[[0,-A,0,"北玄门"],[0,A,0,"南朱雀门"],[-A,0,Math.PI/2,"西白虎门"],[A,0,Math.PI/2,"东青龙门"]];for(const[U,O,G,W]of D)p.push({dx:U,dy:O,w:5.6,h:3.2,angle:G,roofColor:"#334155",ridgeColor:"#94a3b8",kind:"tower",label:W});const x=N?34:20;let E=1;for(let U=0;U<x;U++){const O=U*2.39996+.4,G=8+Math.sqrt((U+1)/x)*(A-10),W=Math.cos(O)*G,z=Math.sin(O)*G;if(Math.abs(W)<3.2||Math.abs(z)<3.2)continue;const X=U<9;p.push({dx:W,dy:z,w:X?4.6+i()*1.8:3.2+i()*1.6,h:X?3.2+i()*1.2:2.4+i()*1.1,angle:i()<.85?0:Math.PI/2,roofColor:X?"#1e3a5f":"#334155",ridgeColor:X?"#7dd3fc":"#94a3b8",kind:X?"shop":"house",label:E<im.length&&X?im[E++]:void 0})}if(r.province_suffix!=="境"&&r.biome!=="xuanbing_tundra"&&r.biome!=="lieyuan_abyss")for(let U=0;U<14;U++){const O=U/14*Math.PI*2+i()*.2;if(Math.abs(Math.cos(O))>.92||Math.abs(Math.sin(O))>.92)continue;const G=A+8+i()*10,W=(U+Math.floor(i()*3))%2===0;m.push({dx:Math.cos(O)*G,dy:Math.sin(O)*G,w:7+i()*4,h:5+i()*3,angle:O,fillColor:W?"rgba(161, 98, 7, 0.42)":"rgba(21, 128, 61, 0.40)",stripeColor:W?"rgba(234, 179, 8, 0.35)":"rgba(74, 222, 128, 0.28)"})}for(let U=0;U<20;U++){const O=i()*Math.PI*2,G=A+4+i()*16;v.push({dx:Math.cos(O)*G,dy:Math.sin(O)*G,r:1.5+i()*1.5,color:i()>.45?d:h})}const I={scaleType:s,outerRadius:C,wallRadius:A,isGraveyard:!1,isBeastLair:!1,streamPoints:_,roads:g,fields:m,buildings:p,trees:v};return Df.set(r.node_id,I),I}const M=24,S=i()*Math.PI,L=Math.cos(S),y=Math.sin(S);for(let N=-4;N<=4;N++){const A=N*5.5,C=Math.sin(N*.9+i())*3.5+7.5;_.push([A*L-C*y,A*y+C*L])}if(g.push([[-16,-2],[16,2]],[[-2,-14],[3,15]]),!l&&r.biome!=="xuanbing_tundra")for(let A=0;A<9;A++){const C=A/9*Math.PI*2+.25,D=11.5+A%2*4.5,x=A%2===0;m.push({dx:Math.cos(C)*D,dy:Math.sin(C)*D,w:6.2+i()*2.5,h:4.2+i()*2,angle:C+.15,fillColor:x?"rgba(146, 100, 18, 0.45)":"rgba(22, 101, 52, 0.45)",stripeColor:x?"rgba(250, 204, 21, 0.32)":"rgba(74, 222, 128, 0.28)"})}const b=l?12:13;for(let N=0;N<b;N++){const A=N*2.39996,C=N===0?1.5:3.5+Math.sqrt(N)*2.6;p.push({dx:Math.cos(A)*C,dy:Math.sin(A)*C,w:l?1.8:N===0?4.4:2.8+i()*1.4,h:l?1.8:N===0?3.2:2.1+i()*.9,angle:(i()-.5)*.5,roofColor:l?"#475569":N<3?"#57534e":"#78350f",ridgeColor:l?"#94a3b8":"#d6d3d1",kind:l?"ruin":N===0?"hall":"house",label:l?N===0?"荒冢孤碑":void 0:N<5?qC[N]:void 0})}for(let N=0;N<16;N++){const A=i()*Math.PI*2,C=6+i()*14;v.push({dx:Math.cos(A)*C,dy:Math.sin(A)*C,r:1.1+i()*1.2,color:i()>.5?d:h})}const R={scaleType:s,outerRadius:M,wallRadius:0,isGraveyard:l,isBeastLair:!1,streamPoints:_,roads:g,fields:m,buildings:p,trees:v};return Df.set(r.node_id,R),R}function Gf(r,t=!1){const i=r[0].index!==null,s=new Set(Object.keys(r[0].attributes)),l=new Set(Object.keys(r[0].morphAttributes)),c={},d={},h=r[0].morphTargetsRelative,m=new Nn;m.morphTargetsRelative=h;let p=0;for(let v=0;v<r.length;++v){const g=r[v];let _=0,M=0;if(i!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in g.attributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;c[S]===void 0&&(c[S]=[]),c[S].push(g.attributes[S]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(h!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in g.morphAttributes){if(!l.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[S].length!==r[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;d[S]===void 0&&(d[S]=[]),d[S].push(g.morphAttributes[S]),M++}if(M!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of morph attributes."),null;if(t){let S;if(i)S=g.index.count;else if(g.attributes.position!==void 0)S=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;m.addGroup(p,S,v),p+=S}}if(i){let v=0;const g=[];for(let _=0;_<r.length;++_){const M=r[_].index;for(let S=0;S<M.count;++S)g.push(M.getX(S)+v);v+=r[_].attributes.position.count}m.setIndex(g)}for(const v in c){const g=N1(c[v]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;m.setAttribute(v,g)}for(const v in d){const g=d[v][0].length;if(g!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[v]=[];for(let _=0;_<g;++_){const M=[];for(let L=0;L<d[v].length;++L)M.push(d[v][L][_]);const S=N1(M);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;m.morphAttributes[v].push(S)}}}return m}function N1(r){let t,i,s,l=-1,c=0;for(let p=0;p<r.length;++p){const v=r[p];if(t===void 0&&(t=v.array.constructor),t!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=v.itemSize),i!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=v.normalized),s!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=v.gpuType),l!==v.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=v.count*i}const d=new t(c),h=new Gn(d,i,s);let m=0;for(let p=0;p<r.length;++p){const v=r[p];if(v.isInterleavedBufferAttribute){const g=m/i;for(let _=0,M=v.count;_<M;_++)for(let S=0;S<i;S++){const L=v.getComponent(_,S);h.setComponent(_+g,S,L)}}else d.set(v.array,m);m+=v.count*i}return l!==void 0&&(h.gpuType=l),h}function fr(r,t,i){let s=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(i,1442695041)|0;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function Mr(r,t,i){const s=Math.floor(r),l=Math.floor(t),c=Math.floor(i),d=r-s,h=t-l,m=i-c,p=d*d*(3-2*d),v=h*h*(3-2*h),g=m*m*(3-2*m),_=fr(s,l,c),M=fr(s+1,l,c),S=fr(s,l+1,c),L=fr(s+1,l+1,c),y=fr(s,l,c+1),b=fr(s+1,l,c+1),R=fr(s,l+1,c+1),N=fr(s+1,l+1,c+1),A=_+(M-_)*p,C=S+(L-S)*p,D=y+(b-y)*p,x=R+(N-R)*p;return A+(C-A)*v+(D+(x-D)*v-(A+(C-A)*v))*g}function L1(r,t,i){let s=0,l=.56,c=1,d=1;for(let h=0;h<3;h++){let m=1-Math.abs(Mr(r*c+h*13.7,t*c+h*27.1,i*c+h*39.4)*2-1);m=m*m*d,d=Math.max(.25,Math.min(1,m*1.8)),s+=m*l,c*=2.18,l*=.48}return s}function Ji(r,t,i){const s=Math.max(0,Math.min(1,(i-r)/(t-r||1)));return s*s*(3-2*s)}const ZC=13,KC=4.5;function QC(r,t,i){const s=r.imageData.width,l=r.imageData.height,c=r.imageData.data,d=t*(s-1),h=i*(l-1),m=Math.floor(d),p=Math.floor(h),v=(m+1)%s,g=Math.min(l-1,p+1),_=d-m,M=h-p,S=(N,A)=>{const C=(A*s+N)*4,D=c[C],x=c[C+1],E=c[C+2];return E>D+22&&x>D+14&&E>92&&D<115?1:0},L=S(m,p),y=S(v,p),b=S(m,g),R=S(v,g);return(L*(1-_)+y*_)*(1-M)+(b*(1-_)+R*_)*M}function _a(r,t,i,s,l,c){const d=Di(r,t,i),h=((t+180)/360%1+1)%1,m=Math.max(0,Math.min(.9999,(90-i)/180)),p=Math.min(r.gridW-1,Math.floor(h*r.gridW)),v=Math.min(r.gridH-1,Math.floor(m*r.gridH)),g=r.heightGrid[v*r.gridW+p];if(g<=.003)return{radius:d,waterLevelR:d+.02,riverFactor:0,hillOffset:0,isOcean:!0};let _=1;if(l!==void 0&&c!==void 0){const St=on.degToRad(i),gt=on.degToRad(c),vt=on.degToRad(t-l),Bt=Math.sin(St)*Math.sin(gt)+Math.cos(St)*Math.cos(gt)*Math.cos(vt),Pt=on.radToDeg(Math.acos(Math.max(-1,Math.min(1,Bt))));if(_=1-Ji(4.7,6.1,Pt),_<=.001)return{radius:d,waterLevelR:d-.1,riverFactor:0,hillOffset:0,isOcean:!1}}const M=Math.max(.25,Math.cos(i*Math.PI/180));let S=999,L=999,y=null,b=999;for(let St=0;St<s.length;St++){const gt=s[St],vt=Math.hypot(((t-gt.lon+540)%360-180)*M,i-gt.lat);vt<S&&(S=vt),!gt.isSub&&vt<L&&(L=vt),gt.hasRiver!==!1&&vt<b&&(b=vt,y=gt)}const R=L<1.3?1.15:.48,N=L<1.3?.28:.16,A=Ji(N,R,S),C=on.degToRad(90-i),D=on.degToRad(t+180),x=-Math.sin(C)*Math.cos(D),E=Math.cos(C),I=Math.sin(C)*Math.sin(D),U=Mr(x*9.5+3.1,E*9.5-5.4,I*9.5+8.2),O=Mr(x*42,E*42,I*42)*.65+Mr(x*98,E*98,I*98)*.35,G=L1(x*30,E*30,I*30),W=1-L1(x*54+9.2,E*54-4.1,I*54+3.7),z=Ji(.004,.055,g),X=(O-.5)*.1,k=Ji(.46,.72,U)*Ji(.08,.22,g)+Ji(.18,.34,g)*.65,Z=(O-.36)*.62*Math.min(1,k),Y=Math.min(1,Ji(.28,.54,g)+Ji(.7,.9,U)*Ji(.16,.34,g)*.85),V=(Math.pow(G,1.5)*1.45-W*.26)*(.85+Math.min(1.6,g*1.9))*Y;let j=(X+Z+V)*z*A;const nt=Ji(.56,.7,S);let ht=QC(r,h,m)*nt*z;const Lt=Math.abs(Mr(x*19+4.2,E*19-1.8,I*19+7.1)-.5);if(g<.36&&S>.85){const St=1-Ji(0,.034,Lt);ht=Math.max(ht,St*z*nt)}if(y&&b<4.5&&g<.52){const St=((t-y.lon+540)%360-180)*M,gt=i-y.lat,vt=Math.sin(St*2+y.lon*.3)*.14+.78,Bt=Math.abs(gt-vt),Pt=1-Ji(.072,.21,Bt);ht=Math.max(ht,Pt*z*nt)}if(ht>.001){const St=Ji(.04,.42,ht),gt=Math.sin(Math.min(1,ht*2.4)*Math.PI)*.038*(1-St);j=j*(1-St)+gt-St*(.095+ht*.22)}const F=j*_,tt=d-.055*_;return{radius:d+F,waterLevelR:tt,riverFactor:ht*_,hillOffset:F,isOcean:!1}}function JC(){const r=new As(900,64,40),t=new xa({uniforms:{uSunDir:{value:new ot(.58,.34,.74).normalize()},uUpVec:{value:new ot(0,1,0)},uAtmosphereAlpha:{value:0},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uUpVec;
      uniform float uAtmosphereAlpha;
      uniform float uTime;
      varying vec3 vDir;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }
      float fbmSky(vec3 p) {
        float s = 0.0, a = 0.54;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p);
          p *= 2.12;
          a *= 0.5;
        }
        return s;
      }

      void main() {
        if (uAtmosphereAlpha < 0.005) discard;
        vec3 dir = normalize(vDir);
        vec3 up = normalize(uUpVec);
        float elev = dot(dir, up);

        float sunHeight = dot(up, uSunDir);
        float dayFactor = smoothstep(-0.18, 0.24, sunHeight);
        float goldenHour = smoothstep(-0.20, 0.04, sunHeight) * (1.0 - smoothstep(0.04, 0.30, sunHeight));

        vec3 zenithDay = vec3(0.14, 0.43, 0.86);
        vec3 horizonDay = vec3(0.60, 0.81, 0.98);
        vec3 zenithNight = vec3(0.02, 0.05, 0.13);
        vec3 horizonNight = vec3(0.08, 0.15, 0.28);

        float hCurve = pow(clamp(1.0 - max(0.0, elev), 0.0, 1.0), 2.3);
        vec3 skyCol = mix(
          mix(zenithNight, horizonNight, hCurve),
          mix(zenithDay, horizonDay, hCurve),
          dayFactor
        );
        skyCol = mix(skyCol, vec3(0.96, 0.64, 0.42), goldenHour * hCurve * 0.55);

        // Warm Mie solar aureole & sun disc
        float sunCos = max(0.0, dot(dir, uSunDir));
        skyCol += vec3(1.0, 0.88, 0.68) * pow(sunCos, 10.0) * 0.36 * dayFactor;
        skyCol += vec3(1.0, 0.97, 0.90) * smoothstep(0.9985, 0.9996, sunCos) * 0.9 * dayFactor;

        // No-Man's-Sky Crescent Sister-Moon softly scattered in upper horizon sky!
        vec3 tangentRef = abs(up.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 azim = normalize(cross(up, tangentRef));
        vec3 moonDir = normalize(up * 0.36 + azim * 0.93);
        float moonAng = acos(clamp(dot(dir, moonDir), -1.0, 1.0));
        if (moonAng < 0.125 && elev > -0.02) {
          vec3 mNorm = normalize(dir - moonDir * cos(moonAng) + moonDir * sqrt(max(0.0, 0.0156 - moonAng * moonAng)) * 6.4);
          float mLit = smoothstep(-0.12, 0.68, dot(mNorm, uSunDir));
          float crater = fbmSky(dir * 36.0);
          vec3 moonSurf = mix(vec3(0.36, 0.56, 0.80), vec3(0.90, 0.95, 1.0), mLit) * (0.84 + 0.26 * crater);
          float edgeFade = 1.0 - smoothstep(0.114, 0.125, moonAng);
          skyCol = mix(skyCol, moonSurf, edgeFade * 0.44 * (0.35 + 0.65 * dayFactor));
        }

        // Drifting sunlit volumetric-look cumulus clouds overhead!
        if (elev > -0.03) {
          vec3 skyPos = dir / max(0.15, elev + 0.16) * 1.55 + vec3(uTime * 0.016, 0.0, uTime * 0.011);
          float cNoise = fbmSky(skyPos);
          float cMask = smoothstep(0.49, 0.75, cNoise) * smoothstep(-0.03, 0.16, elev);
          vec3 cloudShadow = vec3(0.72, 0.82, 0.94);
          vec3 cloudBright = vec3(1.0, 0.99, 0.98);
          vec3 cloudCol = mix(cloudShadow, cloudBright, smoothstep(0.50, 0.76, cNoise)) * (0.24 + 0.80 * dayFactor);
          skyCol = mix(skyCol, cloudCol, cMask * 0.84);
        }

        // Seamless lower-hemisphere horizon mist skirt so there is NEVER a black gap below horizon!
        if (elev < 0.0) {
          vec3 mistFloor = mix(horizonNight, horizonDay, dayFactor);
          skyCol = mix(skyCol, mistFloor, smoothstep(0.0, -0.18, elev));
        }

        gl_FragColor = vec4(skyCol, uAtmosphereAlpha);
      }
    `,side:yi,transparent:!0,depthWrite:!1}),i=new xn(r,t);return i.frustumCulled=!1,i.renderOrder=-1,i}function $C(r,t,i,s,l){const d=ZC,h=37249,m=new Float32Array(h*3),p=new Float32Array(h*3),v=new Float32Array(h*2),g=new Float32Array(h),_=new Float32Array(h*3),M=new Float32Array(h*3),S=new Float32Array(h*2),L=new Float32Array(h),y=[];for(let x=0;x<=192;x++){const E=x/192,I=Math.max(-84,Math.min(84,t+(.5-E)*d)),U=Math.max(.18,Math.cos(I*Math.PI/180));for(let O=0;O<=192;O++){const G=O/192;let W=r+(G-.5)*d/U;W>180&&(W-=360),W<-180&&(W+=360);const z=x*193+O,X=_a(i,W,I,s,r,t),k=X.radius+.025,Z=An(W,I,k),Y=Z.clone().normalize();m[z*3]=Z.x,m[z*3+1]=Z.y,m[z*3+2]=Z.z,p[z*3]=Y.x,p[z*3+1]=Y.y,p[z*3+2]=Y.z;const V=((W+180)/360%1+1)%1,j=1-(90-I)/180;v[z*2]=V,v[z*2+1]=j,g[z]=Math.max(0,X.hillOffset*.22);const nt=X.waterLevelR+.025,ht=An(W,I,nt);_[z*3]=ht.x,_[z*3+1]=ht.y,_[z*3+2]=ht.z,M[z*3]=Y.x,M[z*3+1]=Y.y,M[z*3+2]=Y.z,S[z*2]=G*32,S[z*2+1]=E*32;const Lt=nt-k;L[z]=X.isOcean?.35:X.riverFactor>.08?Math.max(.02,Lt):-.08}}for(let x=0;x<192;x++)for(let E=0;E<192;E++){const I=x*193+E,U=I+1,O=I+193,G=O+1;y.push(I,O,U,U,O,G)}const b=new Nn;b.setAttribute("position",new Gn(m,3)),b.setAttribute("normal",new Gn(p,3)),b.setAttribute("uv",new Gn(v,2)),b.setAttribute("aLocalRelief",new Gn(g,1)),b.setIndex(y),b.computeVertexNormals();const R=l.clone();R.uniforms=SM.clone(l.uniforms);for(const x of Object.keys(l.uniforms))l.uniforms[x].value instanceof ri&&(R.uniforms[x].value=l.uniforms[x].value);R.uniforms.uIsLocalPatch.value=1,R.uniforms.uDisplacementScale.value=0,R.polygonOffset=!0,R.polygonOffsetFactor=-1,R.polygonOffsetUnits=-1;const N=new xn(b,R),A=new Nn;A.setAttribute("position",new Gn(_,3)),A.setAttribute("normal",new Gn(M,3)),A.setAttribute("uv",new Gn(S,2)),A.setAttribute("aWaterDepth",new Gn(L,1)),A.setIndex(y);const C=new xa({uniforms:{uTime:{value:0},uSunDir:{value:new ot(.58,.34,.74).normalize()}},vertexShader:`
      attribute float aWaterDepth;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vDepth;
      void main() {
        vUv = uv;
        vDepth = aWaterDepth;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vDepth;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float wnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
          mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x),
          f.y
        );
      }

      // 4-Cascade non-repeating wave normal perturbation (inspired by three/examples/jsm/objects/Water.js)
      vec2 getCascadeWaveGrad(vec2 p, float t) {
        float n0 = wnoise(p * 4.7 + vec2(t * 0.55, t * 0.23));
        float n1 = wnoise(p * 9.3 - vec2(t * 0.41, -t * 0.37));
        float n2 = wnoise(p * 19.7 + vec2(-t * 0.29, t * 0.61));
        float n3 = wnoise(p * 37.1 + vec2(t * 0.73, -t * 0.31));
        return vec2((n0 + n2) - 1.0, (n1 + n3) - 1.0);
      }

      void main() {
        // Organic micro-noise shoreline curve + soft alpha feathering -> zero boxy grid edges!
        float shoreJitter = (wnoise(vUv * 14.0) - 0.5) * 0.018;
        float effDepth = vDepth + shoreJitter;
        if (effDepth <= 0.001) discard;

        vec3 N = normalize(vNormal);
        vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(upRef, N));
        vec3 B = cross(N, T);

        vec2 grad = getCascadeWaveGrad(vUv, uTime);
        vec3 surfaceNormal = normalize(N + T * grad.x * 0.26 + B * grad.y * 0.26);

        vec3 V = normalize(cameraPosition - vWorldPos);
        float theta = max(0.0, dot(V, surfaceNormal));
        // Schlick Fresnel (rf0 = 0.02 for water)
        float rf0 = 0.02;
        float reflectance = rf0 + (1.0 - rf0) * pow(1.0 - theta, 5.0);

        // Beer-Lambert Depth Absorption: shallow sandy turquoise -> deep emerald/cobalt channel
        float depthNorm = clamp(effDepth * 5.2, 0.0, 1.0);
        vec3 shallowAqua = vec3(0.16, 0.58, 0.64);
        vec3 deepChannel = vec3(0.04, 0.24, 0.42);
        vec3 scatterCol = mix(shallowAqua, deepChannel, depthNorm);

        float dayLit = 0.35 + 0.65 * smoothstep(-0.2, 0.35, dot(N, uSunDir));
        vec3 skyReflect = vec3(0.52, 0.79, 0.98) * dayLit;
        vec3 waterCol = mix(scatterCol * dayLit, skyReflect, clamp(reflectance * 0.92 + 0.14, 0.0, 0.90));

        // Crisp sun glints on flowing ripples (reflect(-sunDir, surfaceNormal))
        vec3 refl = normalize(reflect(-uSunDir, surfaceNormal));
        float spec = pow(max(0.0, dot(V, refl)), 96.0) * dayLit;
        waterCol += vec3(1.0, 0.98, 0.92) * spec * 1.35;

        // Delicate white shoreline foam where water laps the shallow pebble bank!
        float foam = (1.0 - smoothstep(0.004, 0.042, effDepth)) * (0.55 + 0.45 * grad.x);
        waterCol = mix(waterCol, vec3(0.92, 0.97, 1.0) * dayLit, clamp(foam * 0.72, 0.0, 0.78));

        float shoreAlpha = smoothstep(0.001, 0.032, effDepth);
        float alpha = shoreAlpha * clamp(0.68 + depthNorm * 0.28 + foam * 0.20, 0.0, 0.95);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,transparent:!0,depthWrite:!1}),D=new xn(A,C);return{terrainMesh:N,localMat:R,waterMesh:D,waterMat:C}}function gr(r,t,i=.48){const s=r.index?r.toNonIndexed():r.clone();s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const l=s.attributes.position.count,c=new Float32Array(l*3),d=typeof t=="string"?new ae(t):new ae().setRGB(t[0],t[1],t[2]);for(let h=0;h<l;h++){const m=s.attributes.position.getY(h),p=Math.max(.68,Math.min(1.26,.8+m*i));c[h*3]=Math.min(1,d.r*p),c[h*3+1]=Math.min(1,d.g*p),c[h*3+2]=Math.min(1,d.b*p)}return s.setAttribute("color",new Gn(c,3)),s}function Nf(r){let t=r.seed>>>0||1234567;const i=(M=0,S=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,M+t/4294967296*(S-M)),s=[],l=[],c=[],d=[],h=[{origin:new ot(0,-.055,0),orientation:new as(0,0,0),length:r.lengths[0]+.04,radius:r.radii[0],level:0}],m=new ot(0,1,0),p=new va().setFromUnitVectors(m,r.forceDir.clone().normalize());for(;h.length>0;){const M=h.shift(),S=M.level,L=r.sections[S],y=r.segments[S],b=s.length/3,R=M.orientation.clone(),N=M.origin.clone(),A=M.length/L,C=[];for(let E=0;E<=L;E++){const I=E/L;let U=M.radius*(r.evergreen?1-I*.92:1-r.tapers[S]*I);E===L&&S===r.levels&&(U=Math.max(.002,U*.35));for(let O=0;O<=y;O++){const G=2*Math.PI*(O%y)/y,W=new ot(Math.cos(G)*U,0,Math.sin(G)*U).applyEuler(R).add(N),z=new ot(Math.cos(G),0,Math.sin(G)).applyEuler(R).normalize();s.push(W.x,W.y,W.z),l.push(z.x,z.y,z.z)}if(C.push({origin:N.clone(),orientation:R.clone(),radius:U}),E<L){N.add(new ot(0,A,0).applyEuler(R));const O=r.gnarliness[S]*Math.min(2.4,.25/Math.sqrt(Math.max(.004,U)));R.x+=i(-O,O),R.z+=i(-O,O);const G=new va().setFromEuler(R);G.rotateTowards(p,Math.min(.42,r.forceStrength/Math.max(.012,U))),R.setFromQuaternion(G)}}const D=y+1;for(let E=0;E<L;E++)for(let I=0;I<y;I++){const U=b+E*D+I,O=U+1,G=U+D,W=O+D;c.push(U,G,O,O,G,W)}const x=C[C.length-1];if(S===r.levels){if(d.push({pos:x.origin.clone(),radius:r.foliageSize*i(.82,1.22),level:S}),!r.evergreen&&C.length>=3){const E=C[Math.floor(C.length*.55)];d.push({pos:E.origin.clone(),radius:r.foliageSize*i(.68,.95),level:S})}}else{r.evergreen?d.push({pos:x.origin.clone(),radius:r.foliageSize*.58,level:S+1}):h.push({origin:x.origin.clone(),orientation:x.orientation.clone(),length:r.lengths[S+1]*.85,radius:x.radius*.88,level:S+1});const E=r.children[S],I=i(0,1);for(let U=0;U<E;U++){const O=r.starts[S+1]+(1-r.starts[S+1])*((U+i(.1,.9))/E),G=Math.min(C.length-1.001,Math.max(0,O*(C.length-1))),W=Math.floor(G),z=G-W,X=C[W],k=C[Math.min(C.length-1,W+1)],Z=new ot().lerpVectors(X.origin,k.origin,z),Y=((1-z)*X.radius+z*k.radius)*r.radii[S+1],V=new va().setFromEuler(X.orientation),j=new va().setFromEuler(k.orientation);V.slerp(j,z);const nt=2*Math.PI*(I+U/E+i(-.08,.08)),ht=new va().setFromAxisAngle(new ot(1,0,0),on.degToRad(r.anglesDeg[S+1]+i(-7,7))),Lt=new va().setFromAxisAngle(m,nt),F=V.multiply(Lt.multiply(ht)),tt=r.evergreen?1.08-O*.72:i(.85,1.15);h.push({origin:Z,orientation:new as().setFromQuaternion(F),length:r.lengths[S+1]*Math.max(.28,tt),radius:Math.max(.004,Y),level:S+1})}}}const v=new Nn;v.setAttribute("position",new ln(s,3)),v.setAttribute("normal",new ln(l,3)),v.setIndex(c);const g=[gr(v,r.barkHex,.25)],_=r.foliageStretchY??.82;return d.forEach((M,S)=>{const L=new d0(M.radius,1),y=L.attributes.position;for(let R=0;R<y.count;R++){const N=y.getX(R),A=y.getY(R),C=y.getZ(R),D=.84+.32*Mr(N*18+S,A*18,C*18);y.setXYZ(R,N*D,A*D*_,C*D)}L.computeVertexNormals(),L.translate(M.pos.x,M.pos.y,M.pos.z);const b=r.foliagePalette[S%r.foliagePalette.length];g.push(gr(L,b,.65))}),Gf(g)}let Lf=null;function VM(){if(Lf)return Lf;const r=Nf({seed:35729,barkHex:"#5c4033",levels:2,lengths:[.22,.16,.11],radii:[.028,.65,.62],sections:[5,4,3],segments:[6,5,4],children:[5,3],anglesDeg:[0,52,46],starts:[0,.42,.25],tapers:[.58,.55,.65],gnarliness:[.08,.14,.16],forceDir:new ot(0,1,0),forceStrength:.002,foliagePalette:["#2d6a3e","#3b8246","#549f48","#255c36"],foliageSize:.088,foliageStretchY:.78}),t=Nf({seed:13977,evergreen:!0,barkHex:"#4a3324",levels:1,lengths:[.52,.19],radii:[.026,.45],sections:[7,3],segments:[6,4],children:[14],anglesDeg:[0,104],starts:[0,.22],tapers:[.85,.75],gnarliness:[.03,.06],forceDir:new ot(0,1,0),forceStrength:.001,foliagePalette:["#1b4d38","#256346","#317852"],foliageSize:.068,foliageStretchY:.58}),i=Nf({seed:88241,barkHex:"#462c28",levels:2,lengths:[.19,.15,.1],radii:[.025,.64,.6],sections:[5,4,3],segments:[6,5,4],children:[5,3],anglesDeg:[0,58,48],starts:[0,.38,.22],tapers:[.58,.55,.65],gnarliness:[.12,.18,.18],forceDir:new ot(0,1,0),forceStrength:.0015,foliagePalette:["#f472b6","#fbcfe8","#fb7185","#f9a8d4"],foliageSize:.082,foliageStretchY:.75}),s=Nf({seed:61409,barkHex:"#574435",levels:2,lengths:[.24,.18,.19],radii:[.028,.58,.45],sections:[5,5,5],segments:[6,5,4],children:[6,3],anglesDeg:[0,48,62],starts:[0,.48,.25],tapers:[.55,.6,.75],gnarliness:[.09,.12,.1],forceDir:new ot(0,-1,0),forceStrength:.0052,foliagePalette:["#4d9144","#6bb54e","#84cc16","#3f7d3a"],foliageSize:.072,foliageStretchY:1.45}),l=[];for(let v=0;v<7;v++){const g=v/7*Math.PI*2+v%2*.22,_=.055+v%3*.015,M=.0075,S=.022+v%2*.01,L=3,y=[],b=[],R=[];for(let A=0;A<=L;A++){const C=A/L,D=M*(1-C*.92),x=_*C*(1-C*.12),E=S*C*C;if(y.push(-D,x,E,D,x,E),b.push(-.25,.35,.9,.25,.35,.9),A<L){const I=A*2;R.push(I,I+1,I+2,I+1,I+3,I+2)}}const N=new Nn;N.setAttribute("position",new ln(y,3)),N.setAttribute("normal",new ln(b,3)),N.setIndex(R),N.rotateY(g),N.translate(Math.cos(g)*.012,0,Math.sin(g)*.012),l.push(gr(N,v%2===0?"#4a8f37":"#6ec247",2.6))}const c=Gf(l),d=[];for(let v=0;v<5;v++){const g=v/5*Math.PI*2+.35,_=.016+v%2*.012,M=Math.cos(g)*_,S=Math.sin(g)*_,L=.042+v%3*.011,y=new Cs(.0018,.0028,L,4);y.translate(M,L*.5,S),d.push(gr(y,"#3d7a35",.5));const b=new Jf(.0095,0);b.scale(1.3,.52,1.3),b.translate(M,L+.003,S),d.push(gr(b,"#ffffff",.3))}const h=Gf(d),m=[];for(let v=0;v<5;v++){const g=v/5*Math.PI*2,_=Math.cos(g)*.015,M=Math.sin(g)*.015,S=.095+v%2*.024,L=new Cs(.0024,.0038,S,4);if(L.rotateZ((v%2===0?1:-1)*.09),L.translate(_,S*.5,M),m.push(gr(L,"#658c42",.6)),v<3){const y=new Cs(.0052,.0052,.024,5);y.translate(_,S*.86,M),m.push(gr(y,"#7c5333",.2))}}const p=Gf(m);return Lf={oakTree:r,pineTree:t,peachTree:i,willowTree:s,grassTuft:c,flowerCluster:h,riverReed:p},Lf}function tD(r){const t=VM();return r==="pine"?t.pineTree:r==="peach"?t.peachTree:r==="willow"?t.willowTree:t.oakTree}function eD(r=.045,t=.8,i=!1){const s=new $i({vertexColors:!0,roughness:t,metalness:.02,side:i?ta:yr,emissive:new ae("#1e3a1a"),emissiveIntensity:i?.18:.08});return s.userData.uWindTime={value:0},s.onBeforeCompile=l=>{l.uniforms.uWindTime=s.userData.uWindTime,l.vertexShader=`uniform float uWindTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 wInst = instanceMatrix[3].xyz;
          float hWeight = pow(clamp(position.y * 3.8, 0.0, 1.45), 1.35);
          // Multi-harmonic spatial wind wave (adapted from @dgreenheck/ez-tree)
          float phase = wInst.x * 1.6 + wInst.z * 1.6 + wInst.y * 1.2;
          float gust = 0.55 * sin(uWindTime * 2.1 + phase)
                     + 0.30 * sin(uWindTime * 3.9 + phase * 1.35)
                     + 0.15 * cos(uWindTime * 6.4 - phase * 1.7);
          transformed.x += gust * hWeight * ${r.toFixed(4)};
          transformed.z += gust * hWeight * ${(r*.75).toFixed(4)};
        #endif
        `)},s}function nD(r,t,i,s,l,c,d,h){const m=new aa,p=r*4,v=t*4;if(Math.abs(v)>76)return m;let g=(r*73856093^t*19349663^2246822507)>>>0;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296),M=VM(),S=i.imageData.width,L=i.imageData.height,y=i.imageData.data,b=[],R=[],N=[],A=[],C=[],D=[],x=[],E=[],I=[new ae("#fef08a"),new ae("#ffffff"),new ae("#d946ef"),new ae("#fb7185"),new ae("#38bdf8")],U=[];for(const z of s)if(z.hasRiver!==!1&&Math.abs(z.lon-p)<=2.2&&Math.abs(z.lat-v)<=2.2){const X=z.lat+.78,k=_a(i,z.lon,X,s,d,h);!k.isOcean&&k.riverFactor>.25&&U.push(An(z.lon,X,k.waterLevelR+.03))}for(let z=0;z<1650;z++){const X=p+(_()-.5)*4.05,k=Math.max(-75,Math.min(75,v+(_()-.5)*4.05));if(X<-180||X>180)continue;if(d!==void 0&&h!==void 0){const Nt=Math.max(.22,Math.cos(h*Math.PI/180));if(Math.hypot(((X-d+540)%360-180)*Nt,k-h)>5.6)continue}const Z=((X+180)/360%1+1)%1,Y=Math.max(0,Math.min(.9999,(90-k)/180)),V=Math.min(i.gridW-1,Math.floor(Z*i.gridW)),j=Math.min(i.gridH-1,Math.floor(Y*i.gridH)),nt=i.heightGrid[j*i.gridW+V];if(nt<=.014)continue;const ht=(V-1+i.gridW)%i.gridW,Lt=(V+1)%i.gridW,F=Math.max(0,j-1),tt=Math.min(i.gridH-1,j+1);if(Math.hypot(i.heightGrid[j*i.gridW+Lt]-i.heightGrid[j*i.gridW+ht],i.heightGrid[tt*i.gridW+V]-i.heightGrid[F*i.gridW+V])>.045)continue;const gt=_a(i,X,k,s,d,h);if(gt.isOcean)continue;const vt=_a(i,X+.045,k,s,d,h).radius,Bt=_a(i,X-.045,k,s,d,h).radius,Pt=_a(i,X,k+.045,s,d,h).radius,At=_a(i,X,k-.045,s,d,h).radius,Ot=Math.hypot(vt-Bt,Pt-At);if(Ot>.072)continue;const se=gt.radius+.016,te=An(X,k,se);let Fe=999;for(let Nt=0;Nt<U.length;Nt++){const ft=te.distanceToSquared(U[Nt]);ft<Fe&&(Fe=ft)}if(gt.riverFactor>.14&&gt.riverFactor<.36){Fe>.16&&_()<.52&&C.push({pos:An(X,k,se-.012),scale:.78+_()*.45,rot:_()*Math.PI*2,col:new ae().setRGB(.88+_()*.2,.95+_()*.15,.8)});continue}if(gt.riverFactor>=.36)continue;let _e=999;for(let Nt=0;Nt<l.length;Nt++){const ft=te.distanceToSquared(l[Nt]);ft<_e&&(_e=ft)}if(_e<.55)continue;const Ae=Math.min(S-1,Math.floor(Z*S)),Ze=(Math.min(L-1,Math.floor(Y*L))*S+Ae)*4,_t=y[Ze],Vt=y[Ze+1],jt=y[Ze+2],Ft=Vt>=_t*.82&&Vt>jt+4&&_t<188,Q=_t>202&&Vt>205&&jt>208,Yt=_t>Vt+18&&_t>jt+32,Wt=gt.riverFactor>.02&&gt.riverFactor<=.14;if(Ft&&!Q){const Nt=.8+_()*.42;D.push({pos:te,scale:(Wt?1.25:.9)+_()*.55,rot:_()*Math.PI*2,col:new ae().setRGB(.82*Nt,1.06*Nt,.74*Nt)});const ft=Mr(X*3.8,k*3.8,11.4);if(ft>.52||Wt&&_()<.65){const it=Math.floor((ft*17+_()*1.5)%I.length);x.push({pos:te,scale:.8+_()*.55,rot:_()*Math.PI*2,col:I[it]})}const at=Mr(X*2.8,k*2.8,5.7);if(_e>2.35&&Fe>.36&&Ot<.095&&gt.riverFactor<.08&&(at>.54&&_()<.36||Wt&&_()<.22)){const it=.84+_()*.34,P=.42+_()*.28;Wt?A.push({pos:te,scale:P*1.08,rot:_()*Math.PI*2,col:new ae().setRGB(.88*it,it*1.04,.8*it)}):_e<8.5&&_()<.42?N.push({pos:te,scale:P,rot:_()*Math.PI*2,col:new ae().setRGB(it,it*.92,it*.96)}):nt>.2||gt.hillOffset>.42||Math.abs(k)>38?R.push({pos:te,scale:P*1.12,rot:_()*Math.PI*2,col:new ae().setRGB(.85*it,it,.9*it)}):b.push({pos:te,scale:P,rot:_()*Math.PI*2,col:new ae().setRGB(.9*it,it,.82*it)})}}else Q&&_e>1.8&&Ot<.09&&_()<.26?_()<.58?R.push({pos:te,scale:.38+_()*.26,rot:_()*Math.PI*2,col:new ae("#dbeafe")}):x.push({pos:te,scale:.85+_()*.45,rot:_()*Math.PI*2,col:new ae("#c026d3")}):Yt&&_e>1.5&&Ot<.095&&_()<.3&&(D.push({pos:te,scale:.75+_()*.45,rot:_()*Math.PI*2,col:new ae("#d4a359")}),Ot<.075&&_()<.32&&E.push({pos:An(X,k,se-.035),scale:.45+_()*.48,rot:_()*Math.PI*2,col:new ae("#a8896c")}));!Yt&&_e>1.8&&Ot<.075&&_()<.045&&E.push({pos:An(X,k,se-.035),scale:.42+_()*.48,rot:_()*Math.PI*2,col:new ae(Ft?"#576858":"#78716c")})}const O=new kn,G=new ot(0,1,0),W=(z,X,k,Z=.84,Y=!1)=>{if(X.length===0)return;const V=k>0?eD(k,Z,Y):new $i({vertexColors:!0,roughness:Z});k>0&&c.push(V);const j=new yc(z,V,X.length);for(let nt=0;nt<X.length;nt++){const ht=X[nt];O.position.copy(ht.pos),O.quaternion.setFromUnitVectors(G,ht.pos.clone().normalize()),O.rotateY(ht.rot),O.scale.setScalar(ht.scale),O.updateMatrix(),j.setMatrixAt(nt,O.matrix),j.setColorAt(nt,ht.col)}j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),m.add(j)};if(W(M.oakTree,b,.018),W(M.pineTree,R,.013),W(M.peachTree,N,.02),W(M.willowTree,A,.028),W(M.riverReed,C,.042,.78),W(M.grassTuft,D,.058,.74,!0),W(M.flowerCluster,x,.048,.7),E.length>0){const z=gr(new Jf(.088,0),"#ffffff",.2);W(z,E,0,.92)}for(const z of s)if(z.hasRiver!==!1&&Math.abs(z.lon-p)<=2&&Math.abs(z.lat-v)<=2){const X=z.lat+.78,k=_a(i,z.lon,X,s,d,h);if(!k.isOcean&&k.riverFactor>.25){const Z=An(z.lon,X,k.waterLevelR+.03),Y=new aa;Y.position.copy(Z),Y.quaternion.setFromUnitVectors(G,Z.clone().normalize());const V=new $i({color:"#e2e8f0",roughness:.72}),j=new $i({color:"#9a6b3b",roughness:.82});for(let nt=-4;nt<=4;nt++){const ht=nt*.088,Lt=Math.cos(nt/4.5*(Math.PI*.5))*.105,F=new xn(new Ds(.16,.028,.096),j);F.position.set(0,Lt+.016,ht),F.rotation.x=Math.sin(nt/4.5*(Math.PI*.5))*.22,Y.add(F);const tt=new xn(new Ds(.02,.062,.022),V);tt.position.set(-.068,Lt+.052,ht);const St=tt.clone();St.position.set(.068,Lt+.052,ht),Y.add(tt,St)}m.add(Y)}}return m}function iD(r,t,i,s,l){const c=!!(r.super_domains&&r.super_domains.length>0),d=new Map(r.map_nodes.map(x=>[x.node_id,x])),h=[],m=[],p=[],v=[],g=[],_=[],M=new Set,S=new ae("#fbbf24"),L=new ae("#38bdf8"),y=new ae("#e7cfa1"),b=(x,E,I)=>{const U=_a(t,x,E,i,s,l),O=Math.max(U.radius+.025,U.riverFactor>.08||U.isOcean?U.waterLevelR+.045:0),W=Math.hypot((x-s+540)%360-180,E-l)>4.5?.15:0,z=_a(t,x,E+.035,i,s,l).radius+.025,X=_a(t,x+.035,E,i,s,l).radius+.025;return Math.max(O,(O+Math.max(z,X))*.5)+I+W},R=(x,E,I,U,O,G,W,z)=>{const X=An(I,U,1).normalize(),k=An(O,G,1).normalize(),Z=on.radToDeg(Math.acos(Math.max(-1,Math.min(1,X.dot(k))))),Y=Math.max(12,Math.min(360,Math.ceil(Z/.085)));let V=null;for(let j=0;j<=Y;j++){const nt=j/Y,ht=new ot().lerpVectors(X,k,nt).normalize(),Lt=90-on.radToDeg(Math.acos(Math.max(-1,Math.min(1,ht.y)))),F=on.radToDeg(Math.atan2(ht.z,-ht.x))-180;if(Math.hypot((F-s+540)%360-180,Lt-l)>36){V=null;continue}const St=b(F,Lt,z),gt=An(F,Lt,St);V&&(x.push(V.x,V.y,V.z,gt.x,gt.y,gt.z),E.push(W.r,W.g,W.b,W.r,W.g,W.b)),V=gt}};for(const x of r.map_nodes){const E=Dn(x.x,x.y,c);for(const I of x.connected_nodes||[]){const U=d.get(I.target_id);if(!U)continue;const O=x.node_id<U.node_id?`${x.node_id}__${U.node_id}`:`${U.node_id}__${x.node_id}`;if(M.has(O))continue;M.add(O);const G=Dn(U.x,U.y,c),W=Math.hypot((E.lon-s+540)%360-180,E.lat-l),z=Math.hypot((G.lon-s+540)%360-180,G.lat-l);if(W>48&&z>48)continue;if(!!(x.parent_node_id||U.parent_node_id))R(p,v,E.lon,E.lat,G.lon,G.lat,y,.085);else{const k=x.biome==="cangming_island"||U.biome==="cangming_island"||I.travel_hours>=200;R(h,m,E.lon,E.lat,G.lon,G.lat,k?L:S,.115)}}}const N=r.geography?[]:r.map_nodes.filter(x=>!x.parent_node_id),A=new ae("#7dd3fc"),C=new ae("#fda4af");for(const x of N){const E=Dn(x.x,x.y,c);if(Math.hypot((E.lon-s+540)%360-180,E.lat-l)>26)continue;const I=64,U=x.biome==="cangming_island"?3.8:5.4,O=x.province_suffix==="境"?C:A;let G=null,W=!0;for(let z=0;z<=I;z++){const X=z/I*Math.PI*2,k=Math.max(-72,Math.min(78,E.lat+Math.sin(X)*U*.85)),Z=Math.max(.28,Math.cos(k*Math.PI/180)),Y=E.lon+Math.cos(X)*U/Z,V=((Y+180)/360%1+1)%1,j=Math.max(0,Math.min(.9999,(90-k)/180)),nt=Math.min(t.gridW-1,Math.floor(V*t.gridW)),ht=Math.min(t.gridH-1,Math.floor(j*t.gridH)),Lt=x.biome==="cangming_island"||t.heightGrid[ht*t.gridW+nt]>0,F=b(Y,k,.095),tt=An(Y,k,F);G&&z%2===1&&Lt&&W&&(g.push(G.x,G.y,G.z,tt.x,tt.y,tt.z),_.push(O.r,O.g,O.b,O.r,O.g,O.b)),G=tt,W=Lt}}const D=(x,E,I)=>{const U=new Nn;U.setAttribute("position",new ln(x,3)),U.setAttribute("color",new ln(E,3));const O=new Dc({vertexColors:!0,transparent:!0,opacity:I,depthWrite:!1}),G=new mM(U,O);return G.renderOrder=2,G};return{localMajorRoads:D(h,m,.86),localFeederRoads:D(p,v,.62),localBorders:D(g,_,.42)}}function aD(r=900){const i=new Float32Array(11400),s=new Float32Array(3800*3);let l=918273;const c=()=>(l=l*1664525+1013904223>>>0,l/4294967296),d=[new ae("#ffffff"),new ae("#bae6fd"),new ae("#fde68a"),new ae("#c7d2fe"),new ae("#fbcfe8")];for(let p=0;p<3800;p++){const v=c(),g=c(),_=v*Math.PI*2,M=Math.acos(2*g-1),S=r*(.78+c()*.42);i[p*3]=S*Math.sin(M)*Math.cos(_),i[p*3+1]=S*Math.cos(M),i[p*3+2]=S*Math.sin(M)*Math.sin(_);const L=d[Math.floor(c()*d.length)],y=.45+c()*.55;s[p*3]=L.r*y,s[p*3+1]=L.g*y,s[p*3+2]=L.b*y}const h=new Nn;h.setAttribute("position",new Gn(i,3)),h.setAttribute("color",new Gn(s,3));const m=new c0({size:1.85,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1});return new gM(h,m)}function kM(r,t,i){const s=Di(r,t,i),l=.14,c=Di(r,t+l,i),d=Di(r,t-l,i),h=Di(r,t,Math.min(85,i+l)),m=Di(r,t,Math.max(-85,i-l));return Math.max(s,(s+Math.max(c,d,h,m))*.5)}function U1(r,t,i,s,l,c,d,h,m=.24,p=18,v=!1){const g=An(s,l,1).normalize(),_=An(c,d,1).normalize(),M=Math.max(-1,Math.min(1,g.dot(_))),S=on.radToDeg(Math.acos(M)),L=Math.max(p,Math.min(240,Math.ceil(S*3.1))),y=new Float32Array(L+1),b=new Float32Array(L+1);for(let N=0;N<=L;N++){const A=N/L,C=new ot().lerpVectors(g,_,A).normalize();b[N]=90-on.radToDeg(Math.acos(Math.max(-1,Math.min(1,C.y)))),y[N]=on.radToDeg(Math.atan2(C.z,-C.x))-180}if(v&&L>=6&&S<38){const N=(A,C)=>{const D=((A+180)/360%1+1)%1,x=Math.max(0,Math.min(.9999,(90-C)/180)),E=Math.min(i.gridW-1,Math.floor(D*i.gridW)),I=Math.min(i.gridH-1,Math.floor(x*i.gridH));return i.heightGrid[I*i.gridW+E]};for(let A=0;A<2;A++)for(let C=1;C<L;C++){if(N(y[C],b[C])<=.14)continue;const x=N(y[C]+.5,b[C]),E=N(y[C]-.5,b[C]),I=N(y[C],b[C]+.45),U=N(y[C],b[C]-.45),O=y[C]-(x-E)*.95,G=b[C]-(I-U)*.85;if(N(O,G)>.005){const W=y[C-1]+((y[C+1]-y[C-1]+540)%360-180)*.5,z=(O-W+540)%360-180;y[C]=W+z*.65,b[C]=G*.65+(b[C-1]+b[C+1])*.5*.35}}}let R=null;for(let N=0;N<=L;N++){const A=kM(i,y[N],b[N])+m,C=An(y[N],b[N],A);R&&(r.push(R.x,R.y,R.z,C.x,C.y,C.z),t.push(h.r,h.g,h.b,h.r,h.g,h.b)),R=C}}function sD(r,t){const i=!!(r.super_domains&&r.super_domains.length>0),s=new Map(r.map_nodes.map(R=>[R.node_id,R])),l=[],c=[],d=[],h=[],m=new Set,p=new ae("#fbbf24"),v=new ae("#38bdf8"),g=new ae("#d6be94");for(const R of r.map_nodes){const N=Dn(R.x,R.y,i);for(const A of R.connected_nodes||[]){const C=s.get(A.target_id);if(!C)continue;const D=R.node_id<C.node_id?`${R.node_id}__${C.node_id}`:`${C.node_id}__${R.node_id}`;if(m.has(D))continue;m.add(D);const x=Dn(C.x,C.y,i);if(!!(R.parent_node_id||C.parent_node_id))U1(d,h,t,N.lon,N.lat,x.lon,x.lat,g,.18,14,!0);else{const I=R.biome==="cangming_island"||C.biome==="cangming_island"||A.travel_hours>=200;U1(l,c,t,N.lon,N.lat,x.lon,x.lat,I?v:p,.26,28,!I)}}}const _=[],M=[],S=r.geography?[]:r.map_nodes.filter(R=>!R.parent_node_id),L=new ae("#7dd3fc"),y=new ae("#fda4af");for(const R of S){const N=Dn(R.x,R.y,i),A=48,C=R.biome==="cangming_island"?3.8:5.4,D=R.province_suffix==="境"?y:L;let x=null,E=!0;for(let I=0;I<=A;I++){const U=I/A*Math.PI*2,O=Math.max(-72,Math.min(78,N.lat+Math.sin(U)*C*.85)),G=Math.max(.28,Math.cos(O*Math.PI/180)),W=N.lon+Math.cos(U)*C/G,z=((W+180)/360%1+1)%1,X=Math.max(0,Math.min(.9999,(90-O)/180)),k=Math.min(t.gridW-1,Math.floor(z*t.gridW)),Z=Math.min(t.gridH-1,Math.floor(X*t.gridH)),Y=R.biome==="cangming_island"||t.heightGrid[Z*t.gridW+k]>0,V=kM(t,W,O)+.22,j=An(W,O,V);x&&I%2===1&&Y&&E&&(_.push(x.x,x.y,x.z,j.x,j.y,j.z),M.push(D.r,D.g,D.b,D.r,D.g,D.b)),x=j,E=Y}}const b=(R,N,A)=>{const C=new Nn;C.setAttribute("position",new ln(R,3)),C.setAttribute("color",new ln(N,3));const D=new Dc({vertexColors:!0,transparent:!0,opacity:A,depthWrite:!1});return new mM(C,D)};return{majorRoadsMesh:b(l,c,.78),feederRoadsMesh:b(d,h,.45),bordersMesh:b(_,M,.36)}}function rD(r,t){const i=!!(r.super_domains&&r.super_domains.length>0),s=new aa,l=new aa,c=new Map,d=r.map_nodes.filter(g=>!g.parent_node_id),h=r.map_nodes.filter(g=>g.parent_node_id&&ll(g)!=="lair_dungeon"),m=r.map_nodes.filter(g=>g.parent_node_id&&ll(g)==="lair_dungeon"),p=new kn,v=new ot(0,1,0);if(d.length>0){const g=new Cs(.42,.68,.85,8),_=new $i({roughness:.3,metalness:.4,emissive:new ae("#1e293b")}),M=new yc(g,_,d.length);d.forEach((S,L)=>{const{lon:y,lat:b}=Dn(S.x,S.y,i),R=Di(t,y,b),N=An(y,b,R+.35);c.set(S.node_id,An(y,b,R)),p.position.copy(N),p.quaternion.setFromUnitVectors(v,N.clone().normalize());const A=S.scale_type==="domain_capital"?1.35:1;p.scale.set(A,A,A),p.updateMatrix(),M.setMatrixAt(L,p.matrix);const C=S.province_suffix==="境"?new ae("#c084fc"):S.province_suffix==="国"?new ae("#fbbf24"):new ae("#38bdf8");M.setColorAt(L,C)}),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),s.add(M)}if(h.length>0){const g=new As(.24,6,6),_=new vr({color:"#f1f5f9"}),M=new yc(g,_,h.length);h.forEach((S,L)=>{const{lon:y,lat:b}=Dn(S.x,S.y,i),R=Di(t,y,b),N=An(y,b,R+.12);c.set(S.node_id,An(y,b,R)),p.position.copy(N),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),M.setMatrixAt(L,p.matrix)}),M.instanceMatrix.needsUpdate=!0,l.add(M)}if(m.length>0){const g=new $f(.3,0),_=new vr({color:"#f43f5e"}),M=new yc(g,_,m.length);m.forEach((S,L)=>{const{lon:y,lat:b}=Dn(S.x,S.y,i),R=Di(t,y,b),N=An(y,b,R+.2);c.set(S.node_id,An(y,b,R)),p.position.copy(N),p.quaternion.setFromUnitVectors(v,N.clone().normalize()),p.scale.set(1,1.3,1),p.updateMatrix(),M.setMatrixAt(L,p.matrix)}),M.instanceMatrix.needsUpdate=!0,l.add(M)}return s.add(l),{group:s,subGroup:l,nodeWorldVectors:c}}function oD(r,t,i){const{lon:s,lat:l}=Dn(r.x,r.y,i),c=Di(t,s,l),d=An(s,l,c+.028),h=((s+180)/360%1+1)%1,m=Math.max(0,Math.min(.9999,(90-l)/180)),p=Math.min(t.gridW-1,Math.floor(h*t.gridW)),v=Math.min(t.gridH-1,Math.floor(m*t.gridH)),g=(p-1+t.gridW)%t.gridW,_=(p+1)%t.gridW,M=Math.max(0,v-1),S=Math.min(t.gridH-1,v+1),y=Math.hypot(t.heightGrid[v*t.gridW+_]-t.heightGrid[v*t.gridW+g],t.heightGrid[S*t.gridW+p]-t.heightGrid[M*t.gridW+p])>.032,b=new aa;b.position.copy(d);const R=d.clone().normalize();b.quaternion.setFromUnitVectors(new ot(0,1,0),R);const N=jC(r),A=y?.055:.085;if(!y)for(const C of N.fields){const D=new hl(C.w*A,C.h*A),x=C.fillColor.includes("161")||C.fillColor.includes("146"),E=new $i({color:x?"#b47b26":"#2d6a3e",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1}),I=new xn(D,E);I.rotation.x=-Math.PI/2,I.rotation.z=C.angle,I.position.set(C.dx*A,.015,C.dy*A),b.add(I)}for(const[C,D]of N.roads){const x=(D[0]-C[0])*A,E=(D[1]-C[1])*A,I=Math.hypot(x,E),U=new hl(I,N.wallRadius>0?.14:.08),O=new vr({color:N.wallRadius>0?"#64748b":"#9c7c54"}),G=new xn(U,O);G.rotation.x=-Math.PI/2,G.rotation.z=-Math.atan2(E,x),G.position.set((C[0]+D[0])/2*A,.02,(C[1]+D[1])/2*A),b.add(G)}if(N.wallRadius>0){const C=N.wallRadius*A,D=new Cs(C,C*1.02,.28,32,1,!0),x=new $i({color:"#64748b",roughness:.75,side:ta}),E=new xn(D,x);E.position.y=.14,b.add(E);const I=new jf(C*1.06,C*1.16,36),U=new vr({color:"#0284c7",side:ta}),O=new xn(I,U);O.rotation.x=-Math.PI/2,O.position.y=.012,b.add(O)}if(N.isGraveyard){const C=new u0(N.outerRadius*A*.75,24),D=new vr({color:"#27272a"}),x=new xn(C,D);x.rotation.x=-Math.PI/2,x.position.y=.01,b.add(x);for(const E of N.buildings){const I=new As(E.w*A*.55,8,6,0,Math.PI*2,0,Math.PI/2),U=new $i({color:"#52525b",roughness:.95}),O=new xn(I,U);O.position.set(E.dx*A,0,E.dy*A),b.add(O);const G=new Ds(.05,.18,.02),W=new $i({color:"#94a3b8"}),z=new xn(G,W);z.position.set(E.dx*A+.08,.08,E.dy*A),z.rotation.z=.18,b.add(z)}}else if(N.scaleType==="lair_dungeon"){const C=new jf(.45,.95,28),D=new vr({color:N.isBeastLair?"#991b1b":"#7e22ce",transparent:!0,opacity:.55,side:ta}),x=new xn(C,D);x.rotation.x=-Math.PI/2,x.position.y=.02,b.add(x);for(const E of N.buildings){const I=E.kind==="altar"?.42:.34,U=E.kind==="altar"?new $f(.24,0):new Cs(.06,.09,I,6),O=new $i({color:E.roofColor,emissive:new ae(E.ridgeColor),emissiveIntensity:.45}),G=new xn(U,O);G.position.set(E.dx*A,I*.55,E.dy*A),N.isBeastLair&&E.kind==="bone"&&(G.rotation.z=.55),b.add(G)}}else for(const C of N.buildings){const D=C.w*A,x=C.h*A,E=C.kind==="hall"?.28:C.kind==="tower"?.34:C.kind==="shop"?.18:.13,I=new aa;I.position.set(C.dx*A,0,C.dy*A),I.rotation.y=-C.angle;const U=new Ds(D,E+.14,x),O=new $i({color:"#cbd5e1",roughness:.85}),G=new xn(U,O);G.position.y=(E-.14)/2,I.add(G);const W=new f0(Math.max(D,x)*.76,E*.68,4),z=new $i({color:C.roofColor,roughness:.65}),X=new xn(W,z);X.rotation.y=Math.PI/4,X.position.y=E+E*.68/2,I.add(X),b.add(I)}for(let C=0;C<N.trees.length;C++){const D=N.trees[C],x=C%3===0?"peach":r.biome==="xuanbing_tundra"?"pine":"oak",E=tD(x),I=new $i({vertexColors:!0,roughness:.85}),U=new xn(E,I),O=Math.max(.28,Math.min(.46,D.r*A*2.2));U.scale.setScalar(O),U.rotation.y=C*1.7,U.position.set(D.dx*A,.005,D.dy*A),b.add(U)}return b}function am(r,t,i=36){const s=r.distanceTo(t);if(s<.01)return[r.clone(),t.clone()];const l=r.clone().add(t).multiplyScalar(.5);l.lengthSq()<.001?l.set(0,1,0):l.normalize();const c=(r.length()+t.length())*.5,d=Math.min(34,Math.max(.55,s*.26)),h=l.multiplyScalar(c+d);return new sT(r,h,t).getPoints(i)}function lD(r){return r.objective_layer.conflict_potential>=80?"#f43f5e":r.subjective_layer.asymmetry_score>=75?"#c084fc":r.objective_layer.conflict_potential<=32?"#10b981":"#fbbf24"}function O1(r,t){return t||r.role_tier==="major_antagonist"||r.role_tier==="faction_leader"?"major":r.role_tier==="supporting"||r.role_tier==="hidden_antagonist"?"medium":"minor"}function cD(r,t,i){if(t==="deceased")return"#475569";if(i)return"#38bdf8";switch(r.role_tier){case"major_antagonist":return"#fb7185";case"hidden_antagonist":return"#c084fc";case"faction_leader":return"#fbbf24";case"supporting":return"#34d399";default:return t==="skeleton"?"#94a3b8":"#e2e8f0"}}const uD={domain_capital:"域首府大州",continent_hub:"州 / 国 / 境主城",town:"宗门 / 城镇",village:"凡人聚落 (放大见3D屋舍农田)",lair_dungeon:"妖巢 / 上古秘境 (放大见3D残阵)"};function sm(r,t){let i=(t-r+540)%360-180;return i<-180&&(i+=360),i}const fD=({world:r,tickIndex:t,protagonistId:i,selectedCharId:s,selectedNodeId:l,selectedEdgeId:c,charStates:d,hoursFromProtagonist:h,reachabilityHorizonHours:m,onChangeHorizon:p,relationMode:v,onChangeRelationMode:g,showSkeletons:_,onToggleSkeletons:M,showIsolationZone:S,onToggleIsolationZone:L,onSelectChar:y,onSelectNode:b,onSelectEdge:R,onAutoSnapWorld:N,onChangeGeography:A})=>{const C=ye.useRef(null),D=ye.useRef(null),x=ye.useRef(null),E=ye.useRef(null),[I,U]=ye.useState(null),[O,G]=ye.useState(""),[W,z]=ye.useState(!0),[X,k]=ye.useState(!0),[Z,Y]=ye.useState({alt:165,tiltDeg:0,lon:15,lat:18}),[V,j]=ye.useState(null),[nt,ht]=ye.useState(null),[Lt,F]=ye.useState("painted");ye.useEffect(()=>{let at=!0;return MC().then(et=>{at&&(et?j(et):F("procedural"))}),()=>{at=!1}},[]);const tt=!!(r.super_domains&&r.super_domains.length>0),St=Lt==="custom"&&nt?nt.img:Lt==="painted"&&V?V:null,gt=Lt==="custom"&&nt?nt.key:Lt==="painted"&&V?"planet_base_webp_uv_v4":"procedural_uv_v4",vt=ye.useMemo(()=>bC(r,St,gt),[r.world_id,r.geography,St,gt]),Bt=ye.useRef("");ye.useEffect(()=>{if(!tt||!N||Lt==="painted"&&!V)return;const at=`${r.world_id}_${r.meta.updated_at}_${r.map_nodes.length}_${vt.sourceKey}`;if(Bt.current===at)return;Bt.current=at;const et=gC(r,vt.imageData);N(et)},[r,tt,vt,Lt,V,N]);const Pt=ye.useRef({lon:14,lat:16,altitude:168,targetAltitude:168,heading:0,targetHeading:0,tilt:0,targetTilt:0,velLon:0,velLat:0,flyAnim:null}),At=(at,et,it,P)=>{const w=Pt.current;w.velLon=0,w.velLat=0;const $=Math.abs(sm(w.lon,at)),lt=Math.abs(et-w.lat),ct=Math.hypot($,lt),Rt=Math.min(210,Math.max(w.altitude,it)+ct*.72),Ut=P!==void 0?on.degToRad(P):w.targetTilt;w.flyAnim={startTime:performance.now(),duration:Math.max(680,Math.min(1350,620+ct*6)),fromLon:w.lon,fromLat:w.lat,toLon:at,toLat:et,fromAlt:w.altitude,toAlt:it,peakAlt:Rt,fromTilt:w.tilt,toTilt:Ut},w.targetAltitude=it,w.targetTilt=Ut},Ot=ye.useMemo(()=>{const at=new Map(r.map_nodes.map(P=>[P.node_id,P])),et=new Map;for(const P of d.values()){if(!_&&P.status==="skeleton"&&P.character.char_id!==s)continue;let w=P.locationId;const $=at.get(w);!X&&($!=null&&$.parent_node_id)&&(w=$.parent_node_id),et.has(w)||et.set(w,[]),et.get(w).push(P)}const it=new Map;for(const[P,w]of et.entries()){const $=at.get(P);if(!$)continue;const lt=Dn($.x,$.y,tt);w.forEach((ct,Rt)=>{const Ut=ct.character.char_id===i,mt=O1(ct.character,Ut),Mt=Rt*2.39996,Ht=.08+Math.sqrt(Rt+1)*.11,q=Math.max(-84,Math.min(84,lt.lat+Math.sin(Mt)*Ht)),Dt=Math.max(.25,Math.cos(q*Math.PI/180)),Tt=lt.lon+Math.cos(Mt)*Ht/Dt;it.set(ct.character.char_id,{lon:Tt,lat:q,rank:mt,colorHex:cD(ct.character,ct.status,Ut)})})}return it},[r.map_nodes,d,_,X,s,i,tt]),se=ye.useRef(s);ye.useEffect(()=>{if(s&&s!==se.current){se.current=s;const at=Ot.get(s);if(at&&!Pt.current.flyAnim){const et=Math.min(Pt.current.altitude,34);At(at.lon,at.lat,et)}}},[s]);const te=ye.useMemo(()=>{if(v==="none")return[];const at=(I==null?void 0:I.kind)==="char"?I.id:s||i;if(v==="selected_ego")return r.relationships.filter(et=>et.source_id===at||et.target_id===at);if(v==="protagonist_2hop"){const et=new Set([i]);for(const it of r.relationships)it.source_id===i&&et.add(it.target_id),it.target_id===i&&et.add(it.source_id);return r.relationships.filter(it=>et.has(it.source_id)||et.has(it.target_id))}return v==="high_conflict"?r.relationships.filter(et=>et.objective_layer.conflict_potential>=75||et.subjective_layer.asymmetry_score>=75):r.relationships.slice(0,420)},[r.relationships,v,s,i,I]),Fe=ye.useMemo(()=>{const at=new Map;for(const et of r.map_nodes){if(!et.parent_node_id)continue;const it=at.get(et.parent_node_id)||{villages:0,lairs:0};ll(et)==="lair_dungeon"?it.lairs++:it.villages++,at.set(et.parent_node_id,it)}return at},[r.map_nodes]),_e=ye.useMemo(()=>{const at=O.trim().toLowerCase();if(!at)return[];const et=[];for(const it of r.map_nodes)if((it.name.toLowerCase().includes(at)||(it.super_domain||"").toLowerCase().includes(at)||(it.ruling_faction||"").toLowerCase().includes(at))&&et.push({type:"node",id:it.node_id,label:it.name,sub:it.region}),et.length>=7)break;for(const it of r.characters)if((it.name.toLowerCase().includes(at)||it.faction.toLowerCase().includes(at))&&et.push({type:"char",id:it.char_id,label:it.name,sub:it.faction}),et.length>=12)break;return et.slice(0,9)},[O,r.map_nodes,r.characters]),Ae=ye.useRef({planetMat:null,cloudMesh:null,subSettlementGroup:null,feederRoadsMesh:null,arcsGroup:null,arcPulses:[],pulsePointsMesh:null,charInstancedMesh:null,micro3DGroup:null,builtMicroCache:new Map,liveCharVectors:new Map,prevCharVectors:new Map,nodeWorldVectors:new Map,tickAnimStart:performance.now(),screenProjections:{nodes:new Map,chars:new Map,edges:new Map}});ye.useEffect(()=>{const at=Ae.current,et=new Map;for(const[it,P]of at.liveCharVectors.entries())et.set(it,P.clone());at.prevCharVectors=et,at.tickAnimStart=performance.now()},[t]);const ve=ye.useRef({world:r,protagonistId:i,selectedCharId:s,selectedNodeId:l,selectedEdgeId:c,hoverTarget:I,showClouds:W,showSubLocations:X,targetCharSpherical:Ot,visibleEdges:te,charStates:d,isPlanetary:tt});ve.current={world:r,protagonistId:i,selectedCharId:s,selectedNodeId:l,selectedEdgeId:c,hoverTarget:I,showClouds:W,showSubLocations:X,targetCharSpherical:Ot,visibleEdges:te,charStates:d,isPlanetary:tt},ye.useEffect(()=>{const at=D.current,et=C.current;if(!at||!et)return;const it=new pC({antialias:!0,powerPreference:"high-performance"});it.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),it.setSize(et.clientWidth,et.clientHeight),it.outputColorSpace=Mi,at.innerHTML="",at.appendChild(it.domElement);const P=new XE;P.background=new ae("#020611");const w=new Na(45,et.clientWidth/Math.max(1,et.clientHeight),.15,2200),$=new xT("#cbd5e1",1.15),lt=new vT("#fffbeb",1.85);lt.position.set(260,180,250),P.add($,lt);const ct=aD(950);P.add(ct);const Rt=JC();P.add(Rt);const Ut=new As(Sc,512,256),mt=EC(vt),Mt=new xn(Ut,mt);P.add(Mt);const Ht=new aa;P.add(Ht);let q=null,Dt=null,Tt=null,qt=null,Xt=null,Zt=!1;_C().then(ge=>{Zt||(Xt=ge,nm(mt,ge),Dt&&nm(Dt,ge))});const ne=new As(Sc*1.062,96,64),pe=AC(),kt=new xn(ne,pe);P.add(kt);const oe=new As(Sc+4.35,128,64),Le=TC(vt.cloudMap),ee=new xn(oe,Le);P.add(ee);const{majorRoadsMesh:nn,feederRoadsMesh:yn,bordersMesh:oi}=sD(r,vt);P.add(nn,yn,oi);const{group:Ia,subGroup:Ni,nodeWorldVectors:Fi}=rD(r,vt);P.add(Ia);const mi=new aa;P.add(mi);const Ns=Math.max(16,r.characters.length),Ma=new As(.32,10,10),Ls=new vr({color:"#ffffff"}),gi=new yc(Ma,Ls,Ns);gi.instanceMatrix.setUsage(dE),P.add(gi);const Si=new aa;P.add(Si);const sa=450,ss=new Nn;ss.setAttribute("position",new Gn(new Float32Array(sa*3),3)),ss.setAttribute("color",new Gn(new Float32Array(sa*3),3));const za=document.createElement("canvas");za.width=32,za.height=32;const ra=za.getContext("2d"),Ba=ra.createRadialGradient(16,16,1,16,16,15);Ba.addColorStop(0,"rgba(255,255,255,1)"),Ba.addColorStop(.4,"rgba(255,255,255,0.65)"),Ba.addColorStop(1,"rgba(255,255,255,0)"),ra.fillStyle=Ba,ra.fillRect(0,0,32,32);const rs=new vM(za),br=new c0({size:7.5,sizeAttenuation:!1,map:rs,vertexColors:!0,transparent:!0,opacity:.95,blending:rl,depthWrite:!1}),Hi=new gM(ss,br);Hi.frustumCulled=!1,P.add(Hi);const Ue=Ae.current;Ue.planetMat=mt,Ue.cloudMesh=ee,Ue.subSettlementGroup=Ni,Ue.feederRoadsMesh=yn,Ue.arcsGroup=Si,Ue.pulsePointsMesh=Hi,Ue.charInstancedMesh=gi,Ue.micro3DGroup=mi,Ue.builtMicroCache.clear(),Ue.nodeWorldVectors=Fi;const zn=()=>{if(!et)return;const ge=et.clientWidth,de=Math.max(1,et.clientHeight);w.aspect=ge/de,w.updateProjectionMatrix(),it.setSize(ge,de)};window.addEventListener("resize",zn);const Zn=r.map_nodes.length>80,H=r.map_nodes.map(ge=>{const de=Dn(ge.x,ge.y,tt),Gt=!!ge.parent_node_id;return{lon:de.lon,lat:de.lat,isSub:Gt,hasRiver:!Zn||!Gt}}),st=Array.from(Fi.values()),Ct=new Map;let xt=[];const bt=(ge,de,Gt=15)=>{const Oe=[];for(let hn=0;hn<H.length;hn++){const ce=H[hn],Sn=Math.abs((ce.lon-ge+540)%360-180),Xe=Math.abs(ce.lat-de);Sn<=Gt&&Xe<=Gt&&Oe.push(ce)}return Oe};let Kt="",le="",Qt=0;const $t=new kn;let fe=0;const Se=ge=>{var os,vl;const de=ve.current,Gt=Pt.current,Oe=ge*.001;if(Gt.flyAnim){const Me=Gt.flyAnim,be=Math.min(1,(ge-Me.startTime)/Me.duration),sn=be<.5?4*be*be*be:1-Math.pow(-2*be+2,3)/2,Ce=sm(Me.fromLon,Me.toLon);Gt.lon=Me.fromLon+Ce*sn,Gt.lon>180&&(Gt.lon-=360),Gt.lon<-180&&(Gt.lon+=360),Gt.lat=Me.fromLat+(Me.toLat-Me.fromLat)*sn;const On=4*sn*(1-sn),qe=Me.fromAlt+(Me.toAlt-Me.fromAlt)*sn;Gt.altitude=qe+(Me.peakAlt-Math.max(Me.fromAlt,Me.toAlt))*On,Gt.tilt=Me.fromTilt+(Me.toTilt-Me.fromTilt)*sn,be>=1&&(Gt.altitude=Me.toAlt,Gt.targetAltitude=Me.toAlt,Gt.tilt=Me.toTilt,Gt.targetTilt=Me.toTilt,Gt.flyAnim=null)}else Gt.lon+=Gt.velLon,Gt.lat=Math.max(-83,Math.min(83,Gt.lat+Gt.velLat)),Gt.lon>180&&(Gt.lon-=360),Gt.lon<-180&&(Gt.lon+=360),Gt.velLon*=.91,Gt.velLat*=.91,Math.abs(Gt.velLon)<2e-4&&(Gt.velLon=0),Math.abs(Gt.velLat)<2e-4&&(Gt.velLat=0),Gt.altitude+=(Gt.targetAltitude-Gt.altitude)*.14,Gt.tilt+=(Gt.targetTilt-Gt.tilt)*.14,Gt.heading+=(Gt.targetHeading-Gt.heading)*.15;const hn=Di(vt,Gt.lon,Gt.lat),ce=An(Gt.lon,Gt.lat,hn),Sn=ce.clone().normalize(),Xe=new ot(0,1,0),oa=Xe.clone().sub(Sn.clone().multiplyScalar(Xe.dot(Sn))).normalize(),Te=new ot().crossVectors(oa,Sn).normalize(),ya=oa.clone().multiplyScalar(Math.cos(Gt.heading)).add(Te.clone().multiplyScalar(Math.sin(Gt.heading))).normalize(),bi=Math.min(1,Math.max(0,(125-Gt.altitude)/55)),Kn=Gt.tilt*bi,Pe=Sn.clone().multiplyScalar(Gt.altitude*Math.cos(Kn)).sub(ya.clone().multiplyScalar(Gt.altitude*Math.sin(Kn))),$e=ce.clone().add(Pe),ti=$e.clone().normalize(),pn=90-on.radToDeg(Math.acos(Math.max(-1,Math.min(1,ti.y)))),Rn=on.radToDeg(Math.atan2(ti.z,-ti.x))-180,Ei=Di(vt,Rn,pn),ro=Gt.altitude<34?_a(vt,Rn,pn,bt(Rn,pn,6),q==null?void 0:q.lon,q==null?void 0:q.lat).radius+.025:Ei,Ti=Math.max(Ei,ro)+.48;$e.length()<Ti&&$e.setLength(Ti),w.position.copy($e);const _l=ce.clone().add(ya.clone().multiplyScalar(Gt.altitude*Math.sin(Kn)*.25)),Uc=ya.clone().multiplyScalar(Math.cos(Kn)).add(Sn.clone().multiplyScalar(Math.sin(Kn))).normalize();w.up.copy(Uc),w.lookAt(_l),mt.uniforms.uCameraAltitude.value=Gt.altitude,mt.uniforms.uTime.value=Oe;const Er=Math.max(0,Math.min(1,(28-Gt.altitude)/16)),Fa=Er*Er*(3-2*Er);if(Rt.position.copy(w.position),Rt.visible=Fa>.005,Rt.visible){const Me=Rt.material.uniforms;Me.uUpVec.value.copy(Sn),Me.uAtmosphereAlpha.value=Fa,Me.uTime.value=Oe}kt.visible=Gt.altitude>18;const Oc=Sn.dot(mt.uniforms.uSunDir.value),Pc=Math.max(0,Math.min(1,(Oc+.16)/.4));ct.material.opacity=.92*(1-Fa*Pc*.96);const Ha=de.showClouds?Math.min(1,Math.max(0,(Gt.altitude-20)/40)):0,Ic=ge*18e-6;if(ee.visible=Ha>.01,ee.visible){ee.rotation.y=Ic;const Me=ee.material.uniforms;Me.uOpacity.value=Ha*.92,Me.uTime.value=Oe}if(mt.uniforms.uCloudDriftU.value=Ic/(Math.PI*2)%1,mt.uniforms.uCloudShadowStrength.value=Ha*.44,ct.rotation.y=ge*4e-6,Ia.visible=Gt.altitude>=24,Ni.visible=de.showSubLocations&&Gt.altitude>=24,Gt.altitude<30){nn.visible=!1,yn.visible=!1,oi.visible=!1,Ht.visible=!0;const Me=Math.max(.22,Math.cos(Gt.lat*Math.PI/180));if(!q||Math.hypot(sm(q.lon,Gt.lon)*Me,Gt.lat-q.lat)>1.5){const qe=Math.round(Gt.lon*1)/1,Ke=Math.max(-76,Math.min(76,Math.round(Gt.lat*1)/1));q={lon:qe,lat:Ke};for(const Ee of[...Ht.children])Ee.geometry&&Ee.geometry.dispose(),Ee.material&&Ee.material.dispose(),Ht.remove(Ee);const Bn=bt(qe,Ke,14.5),Ve=$C(qe,Ke,vt,Bn,mt);Xt&&nm(Ve.localMat,Xt),Dt=Ve.localMat,Tt=Ve.waterMat;const ue=iD(r,vt,Bn,qe,Ke);qt=ue.localFeederRoads,Ht.add(Ve.terrainMesh,Ve.waterMesh,ue.localMajorRoads,ue.localFeederRoads,ue.localBorders),mt.uniforms.uPatchCenterDir.value.copy(An(qe,Ke,1).normalize()),mt.uniforms.uPatchCosRadius.value=Math.cos(on.degToRad(KC)),le=""}qt&&(qt.visible=de.showSubLocations),Dt&&(Dt.uniforms.uCameraAltitude.value=Gt.altitude,Dt.uniforms.uCloudDriftU.value=mt.uniforms.uCloudDriftU.value,Dt.uniforms.uCloudShadowStrength.value=mt.uniforms.uCloudShadowStrength.value,Dt.uniforms.uTime.value=Oe),Tt&&(Tt.uniforms.uTime.value=Oe),mi.visible=!0;const sn=Math.round(Gt.lon/4),Ce=Math.round(Gt.lat/4),On=`${sn}_${Ce}_${q==null?void 0:q.lon}_${q==null?void 0:q.lat}_${de.showSubLocations}`;if(On!==le){le=On,mi.clear(),xt=[];const qe=de.world.map_nodes.filter(Ve=>de.showSubLocations||!Ve.parent_node_id).map(Ve=>{const ue=Fi.get(Ve.node_id);return{n:Ve,v:ue,dist:ue?ue.distanceTo(ce):999}}).filter(Ve=>Ve.dist<24).sort((Ve,ue)=>{const Ee=Ve.n.parent_node_id?1:0,Ie=ue.n.parent_node_id?1:0;return Ee!==Ie?Ee-Ie:Ve.dist-ue.dist}),Ke=[];let Bn=0;for(const{n:Ve,v:ue}of qe){if(Bn>=18)break;if(Ve.parent_node_id&&ue){let Ie=!1;for(const En of Ke)if(ue.distanceToSquared(En)<.85){Ie=!0;break}if(Ie)continue}ue&&Ke.push(ue);let Ee=Ue.builtMicroCache.get(Ve.node_id);Ee||(Ee=oD(Ve,vt,de.isPlanetary),Ue.builtMicroCache.set(Ve.node_id,Ee)),mi.add(Ee),Bn++}for(let Ve=-1;Ve<=1;Ve++)for(let ue=-1;ue<=1;ue++){const Ee=sn+ue,Ie=Ce+Ve,En=`FLORA_${Ee}_${Ie}_${q==null?void 0:q.lon}_${q==null?void 0:q.lat}`;let ze=Ct.get(En);if(!ze){const cn=[],Ga=bt(Ee*4,Ie*4,8);if(ze={group:nD(Ee,Ie,vt,Ga,st,cn,q==null?void 0:q.lon,q==null?void 0:q.lat),windMats:cn},Ct.size>36){const Bc=Ct.keys().next().value;Bc&&Ct.delete(Bc)}Ct.set(En,ze)}mi.add(ze.group),xt.push(...ze.windMats)}}for(let qe=0;qe<xt.length;qe++)xt[qe].userData.uWindTime.value=Oe}else nn.visible=!0,oi.visible=!0,yn.visible=de.showSubLocations&&Gt.altitude<48,Ht.visible=!1,mt.uniforms.uPatchCosRadius.value=2,mi.visible=!1,le="";const Us=Math.min(1,(ge-Ue.tickAnimStart)/720),oo=Us<.5?4*Us*Us*Us:1-Math.pow(-2*Us+2,3)/2,Tr=Math.max(.16,Math.min(1.35,Gt.altitude/55));let Ar=0;for(const[Me,be]of de.targetCharSpherical.entries()){const sn=Di(vt,be.lon,be.lat),Ce=An(be.lon,be.lat,sn+.22*Tr),On=Ue.prevCharVectors.get(Me);let qe;if(On&&oo<.999){qe=new ot().lerpVectors(On,Ce,oo);const Ke=qe.clone().normalize(),Bn=90-on.radToDeg(Math.acos(Math.max(-1,Math.min(1,Ke.y)))),Ve=on.radToDeg(Math.atan2(Ke.z,-Ke.x))-180,ue=Di(vt,Ve,Bn)+.25*Tr;qe=Ke.multiplyScalar(ue)}else qe=Ce;if(Ue.liveCharVectors.set(Me,qe),Ar<Ns){const Bn=Me===de.protagonistId?1.85:be.rank==="major"?1.45:be.rank==="medium"?1:.65,Ve=Tr*Bn;$t.position.copy(qe),$t.scale.set(Ve,Ve,Ve),$t.updateMatrix(),gi.setMatrixAt(Ar,$t.matrix),gi.setColorAt(Ar,new ae(be.colorHex)),Ar++}}gi.count=Ar,gi.instanceMatrix.needsUpdate=!0,gi.instanceColor&&(gi.instanceColor.needsUpdate=!0);const zc=de.selectedCharId||de.protagonistId,Rr=`${de.visibleEdges.map(Me=>Me.edge_id).join(",")}|${zc}|${oo<.999?ge.toFixed(0):"settled"}`;if(Rr!==Kt){Kt=Rr;for(const be of[...Si.children])be.geometry&&be.geometry.dispose(),Si.remove(be);Ue.arcPulses=[];for(let be=0;be<de.visibleEdges.length;be++){const sn=de.visibleEdges[be],Ce=Ue.liveCharVectors.get(sn.source_id),On=Ue.liveCharVectors.get(sn.target_id);if(!Ce||!On)continue;const qe=am(Ce,On,32),Ke=lD(sn),Bn=sn.edge_id===de.selectedEdgeId,Ve=new Nn().setFromPoints(qe),ue=new Dc({color:Bn?"#ffffff":Ke,transparent:!0,opacity:Bn?.98:de.visibleEdges.length>60?.42:.78,blending:rl,depthWrite:!1});Si.add(new Xm(Ve,ue)),Ue.arcPulses.length<sa-2&&Ue.arcPulses.push({points:qe,color:new ae(Ke),speed:.42+be%5*.08,phase:be*.23%1})}const Me=de.world.characters.find(be=>be.char_id===zc);if(Me&&Me.trajectory_plan.length>1)for(let be=0;be<Me.trajectory_plan.length-1;be++){const sn=Fi.get(Me.trajectory_plan[be].location),Ce=Fi.get(Me.trajectory_plan[be+1].location);if(!sn||!Ce||sn.distanceTo(Ce)<.2)continue;const On=am(sn,Ce,28),qe=new Nn().setFromPoints(On),Ke=new Dc({color:"#38bdf8",transparent:!0,opacity:.65,blending:rl,depthWrite:!1});Si.add(new Xm(qe,Ke)),Ue.arcPulses.length<sa&&Ue.arcPulses.push({points:On,color:new ae("#7dd3fc"),speed:.65,phase:be*.3})}}const Li=Hi.geometry.getAttribute("position").array,wr=Hi.geometry.getAttribute("color").array;let Gi=0;for(let Me=0;Me<Ue.arcPulses.length&&Gi<sa;Me++){const be=Ue.arcPulses[Me],Ce=((ge*.001*be.speed+be.phase)%1+1)%1*(be.points.length-1),On=Math.floor(Ce),qe=Math.min(be.points.length-1,On+1),Ke=new ot().lerpVectors(be.points[On],be.points[qe],Ce-On);Li[Gi*3]=Ke.x,Li[Gi*3+1]=Ke.y,Li[Gi*3+2]=Ke.z,wr[Gi*3]=be.color.r,wr[Gi*3+1]=be.color.g,wr[Gi*3+2]=be.color.b,Gi++}Hi.geometry.setDrawRange(0,Gi),Hi.geometry.getAttribute("position").needsUpdate=!0,Hi.geometry.getAttribute("color").needsUpdate=!0,it.render(P,w);const Vi=x.current;if(Vi&&et){const Me=et.clientWidth,be=et.clientHeight,sn=window.devicePixelRatio||1;(Vi.width!==Math.floor(Me*sn)||Vi.height!==Math.floor(be*sn))&&(Vi.width=Math.floor(Me*sn),Vi.height=Math.floor(be*sn));const Ce=Vi.getContext("2d");if(Ce){Ce.save(),Ce.scale(sn,sn),Ce.clearRect(0,0,Me,be);const On=w.position,qe=new ot,Ke=ue=>{const Ee=ue.clone().normalize(),Ie=On.clone().sub(ue).normalize();if(Ee.dot(Ie)<.04||(qe.copy(ue).project(w),qe.z<-1||qe.z>1))return null;const En=(qe.x*.5+.5)*Me,ze=(-qe.y*.5+.5)*be;return En<-20||ze<-20||En>Me+20||ze>be+20?null:{sx:En,sy:ze}};Ue.screenProjections.nodes.clear(),Ue.screenProjections.chars.clear(),Ue.screenProjections.edges.clear();const Bn=[];if(de.isPlanetary&&Gt.altitude>52){const ue=de.world.super_domains&&de.world.super_domains.length>0?de.world.super_domains.map(Ee=>{const Ie=Dn(Ee.center_x,Ee.center_y,!0);return{name:Ee.name,lon:Ie.lon,lat:Ie.lat}}):Kf;for(const Ee of ue){const Ie=Di(vt,Ee.lon,Ee.lat),En=An(Ee.lon,Ee.lat,Ie+2.8),ze=Ke(En);ze&&Bn.push({text:`【${Ee.name}】`,x:ze.sx,y:ze.sy,font:'800 16px "Microsoft YaHei", serif',color:["天衍域","沧溟域","百瘴域"].includes(Ee.name)?"#7dd3fc":"#fda4af",bg:"rgba(3, 8, 20, 0.76)",priority:920})}}for(const ue of de.world.map_nodes){if(ue.parent_node_id&&!de.showSubLocations)continue;const Ee=Fi.get(ue.node_id);if(!Ee)continue;const Ie=Ke(Ee);if(!Ie)continue;Ue.screenProjections.nodes.set(ue.node_id,{sx:Ie.sx,sy:Ie.sy,visible:!0});const En=ue.node_id===de.selectedNodeId,ze=((os=de.hoverTarget)==null?void 0:os.kind)==="node"&&de.hoverTarget.id===ue.node_id,cn=!!ue.parent_node_id;!En&&!ze&&(cn&&Gt.altitude>38||!cn&&Gt.altitude>195&&ue.scale_type!=="domain_capital")||Bn.push({text:ue.name,x:Ie.sx,y:Ie.sy+12,font:cn?'500 11px "Microsoft YaHei", sans-serif':'600 12.5px "Microsoft YaHei", sans-serif',color:ue.province_suffix==="境"||ll(ue)==="lair_dungeon"?"#f5d0fe":cn?"#e2e8f0":"#fef3c7",bg:!cn||En||ze?"rgba(5, 10, 22, 0.78)":void 0,priority:ze?1e3:En?950:cn?420:810})}for(const[ue,Ee]of de.targetCharSpherical.entries()){const Ie=Ue.liveCharVectors.get(ue);if(!Ie)continue;const En=Ke(Ie);if(!En)continue;Ue.screenProjections.chars.set(ue,{sx:En.sx,sy:En.sy,visible:!0,rank:Ee.rank});const ze=ue===de.protagonistId,cn=ue===de.selectedCharId,Ga=((vl=de.hoverTarget)==null?void 0:vl.kind)==="char"&&de.hoverTarget.id===ue;if(!ze&&!cn&&!Ga&&(Ee.rank==="minor"&&Gt.altitude>24||Ee.rank==="medium"&&Gt.altitude>65||Ee.rank==="major"&&Gt.altitude>160))continue;const ls=de.charStates.get(ue);ls&&Bn.push({text:ls.character.name,x:En.sx,y:En.sy-12,font:ze?'700 12px "Microsoft YaHei", sans-serif':'600 11px "Microsoft YaHei", sans-serif',color:ze?"#38bdf8":"#ffffff",bg:ze||cn||Ga?"rgba(8, 15, 30, 0.88)":void 0,priority:Ga?995:cn?940:ze?905:Ee.rank==="major"?750:350})}for(const ue of de.visibleEdges){const Ee=Ue.liveCharVectors.get(ue.source_id),Ie=Ue.liveCharVectors.get(ue.target_id);if(!Ee||!Ie)continue;const ze=am(Ee,Ie,4)[2],cn=Ke(ze);cn&&Ue.screenProjections.edges.set(ue.edge_id,{sx:cn.sx,sy:cn.sy,visible:!0})}Bn.sort((ue,Ee)=>Ee.priority-ue.priority);const Ve=[];Ce.textAlign="center",Ce.textBaseline="middle";for(const ue of Bn){Ce.font=ue.font;const Ee=Ce.measureText(ue.text).width,Ie={x1:ue.x-Ee/2-5,y1:ue.y-9,x2:ue.x+Ee/2+5,y2:ue.y+9};let En=!1;for(let ze=0;ze<Ve.length;ze++){const cn=Ve[ze];if(Ie.x1<cn.x2&&Ie.x2>cn.x1&&Ie.y1<cn.y2&&Ie.y2>cn.y1){En=!0;break}}En&&ue.priority<990||(Ve.push(Ie),ue.bg?(Ce.fillStyle=ue.bg,Ce.beginPath(),Ce.roundRect(Ie.x1,Ie.y1,Ie.x2-Ie.x1,Ie.y2-Ie.y1,4),Ce.fill()):(Ce.strokeStyle="rgba(2, 6, 15, 0.95)",Ce.lineWidth=3.2,Ce.lineJoin="round",Ce.strokeText(ue.text,ue.x,ue.y)),Ce.fillStyle=ue.color,Ce.fillText(ue.text,ue.x,ue.y))}Ce.restore()}}Qt++,Qt%12===0&&Y({alt:Math.round(Gt.altitude*10)/10,tiltDeg:Math.round(on.radToDeg(Kn)),lon:Math.round(Gt.lon),lat:Math.round(Gt.lat)}),fe=requestAnimationFrame(Se)};fe=requestAnimationFrame(Se);const De=ge=>{ge.preventDefault();const de=Pt.current;de.flyAnim=null;const Gt=ge.deltaY>0?1.16:.85;de.targetAltitude=Math.max(1.2,Math.min(235,de.targetAltitude*Gt))},Jt=x.current;return Jt==null||Jt.addEventListener("wheel",De,{passive:!1}),()=>{Zt=!0,cancelAnimationFrame(fe),window.removeEventListener("resize",zn),Jt==null||Jt.removeEventListener("wheel",De),rs.dispose(),it.dispose()}},[r,vt]);const Ze=at=>{var w;const et=(w=at.target.files)==null?void 0:w[0];if(!et)return;const it=URL.createObjectURL(et),P=new Image;P.onload=()=>{ht({img:P,key:`custom_${et.name}_${Date.now()}`}),F("custom")},P.src=it,at.target.value=""},_t=()=>{Lt==="custom"?F(V?"painted":"procedural"):Lt==="painted"?F("procedural"):V&&F("painted")},Vt=ye.useRef({button:null,lastX:0,lastY:0,moved:!1}),jt=(at,et)=>{const it=Ae.current.screenProjections;let P=null;for(const[$,lt]of it.chars.entries()){const ct=Math.hypot(at-lt.sx,et-lt.sy),Rt=lt.rank==="major"?13:9;ct<=Rt&&(!P||ct<P.d)&&(P={id:$,d:ct,sx:lt.sx,sy:lt.sy})}if(P)return{kind:"char",id:P.id,sx:P.sx,sy:P.sy};let w=null;for(const[$,lt]of it.nodes.entries()){const ct=Math.hypot(at-lt.sx,et-lt.sy);ct<=13&&(!w||ct<w.d)&&(w={id:$,d:ct,sx:lt.sx,sy:lt.sy})}if(w)return{kind:"node",id:w.id,sx:w.sx,sy:w.sy};for(const[$,lt]of it.edges.entries())if(Math.hypot(at-lt.sx,et-lt.sy)<=13)return{kind:"edge",id:$,sx:lt.sx,sy:lt.sy};return null},Ft=at=>{Pt.current.flyAnim=null;const et=at.button===2||at.shiftKey||at.ctrlKey||at.altKey||at.button===1;Vt.current={button:et?"tilt":"orbit",lastX:at.clientX,lastY:at.clientY,moved:!1}},Q=at=>{var $;const et=($=x.current)==null?void 0:$.getBoundingClientRect();if(!et)return;const it=at.clientX-et.left,P=at.clientY-et.top,w=Vt.current;if(w.button){const lt=at.clientX-w.lastX,ct=at.clientY-w.lastY;w.lastX=at.clientX,w.lastY=at.clientY,Math.hypot(lt,ct)>3&&(w.moved=!0);const Rt=Pt.current;if(w.button==="orbit"){const Ut=Math.max(.0025,Math.min(.32,Rt.altitude*.0018)),mt=Math.cos(Rt.heading),Mt=Math.sin(Rt.heading),Ht=-lt*Ut,q=ct*Ut,Dt=q*mt-Ht*Mt,Tt=Math.max(.28,Math.cos(Rt.lat*Math.PI/180)),qt=(Ht*mt+q*Mt)/Tt;Rt.lon+=qt,Rt.lat=Math.max(-83,Math.min(83,Rt.lat+Dt)),Rt.velLon=qt*.65,Rt.velLat=Dt*.65}else Rt.targetTilt=Math.max(0,Math.min(1.24,Rt.targetTilt-ct*.0065)),Rt.targetHeading=Rt.targetHeading+lt*.0065;U(null);return}U(jt(it,P))},Yt=at=>{var $;const et=Vt.current,it=et.button==="orbit"&&!et.moved;if(et.button=null,!it)return;const P=($=x.current)==null?void 0:$.getBoundingClientRect();if(!P)return;const w=jt(at.clientX-P.left,at.clientY-P.top);if(w)if(w.kind==="char"){y(w.id);const lt=Ot.get(w.id);if(lt){const ct=Math.min(Pt.current.altitude,26);At(lt.lon,lt.lat,ct,ct<20?52:void 0)}}else if(w.kind==="node"){b(w.id);const lt=r.map_nodes.find(ct=>ct.node_id===w.id);if(lt){const ct=Dn(lt.x,lt.y,tt),Rt=lt.parent_node_id?6.2:24;At(ct.lon,ct.lat,Rt,lt.parent_node_id?56:36)}}else w.kind==="edge"&&R(w.id)},Wt=at=>{var P;const et=(P=x.current)==null?void 0:P.getBoundingClientRect();if(!et)return;const it=jt(at.clientX-et.left,at.clientY-et.top);if((it==null?void 0:it.kind)==="node"){const w=r.map_nodes.find($=>$.node_id===it.id);if(w){b(w.node_id);const $=Dn(w.x,w.y,tt);At($.lon,$.lat,3.6,62)}}else if((it==null?void 0:it.kind)==="char"){const w=Ot.get(it.id);w&&(y(it.id),At(w.lon,w.lat,3.8,60))}else Pt.current.targetAltitude=Math.max(1.2,Pt.current.targetAltitude*.48)},Nt=()=>{k(!0);const at=Ot.get(i);at&&(y(i),At(at.lon,at.lat,3.8,60))},ft=()=>{var w,$;if(!I||!C.current)return null;const at=C.current.clientWidth,et=C.current.clientHeight,it=Math.min(at-325,Math.max(12,I.sx+16)),P=Math.min(et-235,Math.max(58,I.sy-12));if(I.kind==="node"){const lt=r.map_nodes.find(Mt=>Mt.node_id===I.id);if(!lt)return null;const ct=ll(lt),Rt=Fe.get(lt.node_id),Ut=Array.from(d.values()).filter(Mt=>Mt.locationId===lt.node_id&&Mt.status!=="deceased").length,mt=Dn(lt.x,lt.y,tt);return K.jsxs("div",{style:{position:"absolute",left:it,top:P,width:312,pointerEvents:"none",background:"rgba(6, 12, 24, 0.95)",backdropFilter:"blur(12px)",border:"1px solid rgba(56, 189, 248, 0.5)",borderRadius:10,padding:"10px 12px",boxShadow:"0 14px 34px rgba(0,0,0,0.75)",zIndex:30,fontSize:12},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[K.jsx("strong",{style:{fontSize:14,color:"#f8fafc"},children:lt.name}),K.jsx("span",{className:`tag ${ct==="lair_dungeon"?"tag-rose":"tag-amber"}`,children:uD[ct]})]}),K.jsxs("div",{style:{color:"#7dd3fc",fontSize:11.5,marginBottom:4},children:[lt.region," · (",mt.lat.toFixed(1),"°, ",mt.lon.toFixed(1),"°)"]}),lt.ruling_faction&&K.jsxs("div",{style:{color:"#fde68a",fontSize:11.5,marginBottom:4},children:["主宰势力：",lt.ruling_faction]}),Rt&&K.jsxs("div",{style:{color:"#6ee7b7",fontSize:11.5,marginBottom:4},children:["后缀「",lt.province_suffix,"」辖下：凡人村镇 ",Rt.villages," 处 · 妖巢/秘境 ",Rt.lairs," 处"]}),K.jsx("p",{style:{color:"#cbd5e1",lineHeight:1.5,marginBottom:5},children:lt.description}),K.jsxs("div",{style:{color:"#38bdf8",fontSize:11},children:["在场角色 ",Ut," 人 · ",K.jsx("strong",{children:"单击飞越聚焦 / 双击贴地斜看 3D 城郭村舍"})]})]})}if(I.kind==="char"){const lt=d.get(I.id);if(!lt)return null;const ct=lt.character.char_id===i,Rt=O1(lt.character,ct),Ut=r.map_nodes.find(mt=>mt.node_id===lt.locationId);return K.jsxs("div",{style:{position:"absolute",left:it,top:P,width:305,pointerEvents:"none",background:"rgba(6, 12, 24, 0.95)",backdropFilter:"blur(12px)",border:"1px solid rgba(168, 85, 247, 0.5)",borderRadius:10,padding:"10px 12px",boxShadow:"0 14px 34px rgba(0,0,0,0.75)",zIndex:30,fontSize:12},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[K.jsx("strong",{style:{fontSize:13.5,color:"#f8fafc"},children:lt.character.name}),K.jsx("span",{className:`tag ${Rt==="major"?"tag-rose":Rt==="medium"?"tag-emerald":"tag-slate"}`,children:ct?"主角":Rt==="major"?"重要角色":Rt==="medium"?"关键配角":"次要角色"})]}),K.jsxs("div",{style:{color:"#93c5fd",fontSize:11.5,marginBottom:5},children:[lt.character.faction," · ",lt.character.power_level]}),K.jsx("p",{style:{color:"#cbd5e1",lineHeight:1.5,marginBottom:5},children:lt.character.summary}),K.jsxs("div",{style:{color:"#fde68a",fontSize:11.5,marginBottom:3},children:["目标：",lt.character.core_desire]}),K.jsxs("div",{style:{color:"#94a3b8",fontSize:11},children:["位置：",Ut==null?void 0:Ut.region," · ",Ut==null?void 0:Ut.name,"（点击自动球面飞行追踪）"]})]})}if(I.kind==="edge"){const lt=r.relationships.find(Ut=>Ut.edge_id===I.id);if(!lt)return null;const ct=((w=r.characters.find(Ut=>Ut.char_id===lt.source_id))==null?void 0:w.name)||lt.source_id,Rt=(($=r.characters.find(Ut=>Ut.char_id===lt.target_id))==null?void 0:$.name)||lt.target_id;return K.jsxs("div",{style:{position:"absolute",left:it,top:P,width:290,pointerEvents:"none",background:"rgba(6, 12, 24, 0.95)",border:"1px solid rgba(244, 63, 94, 0.5)",borderRadius:10,padding:"10px 12px",zIndex:30,fontSize:12},children:[K.jsxs("div",{style:{fontWeight:700,color:"#fda4af",marginBottom:4},children:[ct," ↔ ",Rt," · ",lt.objective_layer.relation_type]}),K.jsx("div",{style:{color:"#e2e8f0",lineHeight:1.5},children:lt.objective_layer.truth_summary})]})}return null};return K.jsxs("div",{ref:C,className:"canvas-stage",onContextMenu:at=>at.preventDefault(),children:[K.jsxs("div",{className:"canvas-hud-top",children:[r.geography&&A&&K.jsx(WC,{geography:r.geography,issues:vt.issues||[],change:A}),K.jsxs("div",{className:"hud-bar",children:[K.jsx(Kb,{size:14,color:"#38bdf8"}),K.jsxs("select",{className:"select-field",style:{width:"auto",padding:"4px 8px",fontSize:12},value:v,onChange:at=>g(at.target.value),children:[K.jsx("option",{value:"selected_ego",children:"3D关系光弧：当前角色"}),K.jsx("option",{value:"protagonist_2hop",children:"3D关系光弧：主角2跳圈"}),K.jsx("option",{value:"high_conflict",children:"3D关系光弧：高冲突暗线"}),K.jsx("option",{value:"all",children:"3D关系光弧：全星球网络"}),K.jsx("option",{value:"none",children:"隐藏关系光弧"})]}),K.jsxs("button",{className:`btn ${W?"btn-emerald":""}`,style:{padding:"4px 9px",fontSize:11.5},onClick:()=>z(at=>!at),title:"一键切换显示/隐藏半透明动态大气云层",children:[K.jsx(jb,{size:13}),W?"大气云层: 开":"大气云层: 关"]}),K.jsxs("button",{className:`btn ${X?"btn-emerald":""}`,style:{padding:"4px 9px",fontSize:11.5},onClick:()=>k(at=>!at),children:[K.jsx(l2,{size:13}),r.geography?X?"显示下属地点":"隐藏下属地点":X?"已显1200+村镇/妖巢":"仅显60州主城"]}),K.jsxs("button",{className:"btn",style:{padding:"4px 9px",fontSize:11.5},onClick:M,children:[K.jsx(D2,{size:13}),_?"全部角色":"仅重要角色"]}),!r.geography&&K.jsxs(K.Fragment,{children:[K.jsx("button",{className:"btn",style:{padding:"4px 9px",fontSize:11.5},onClick:_t,title:"切换原画彩绘八域贴图 / 程序化八域贴图（均经极地与±180°接缝羽化及像素陆海吸附）",children:Lt==="custom"?"恢复内置八域贴图":Lt==="painted"?"地貌: 彩绘原画":"地貌: 程序生成"}),K.jsxs("button",{className:"btn",style:{padding:"4px 9px",fontSize:11.5},onClick:()=>{var at;return(at=E.current)==null?void 0:at.click()},title:"上传自定义星球贴图：自动执行离屏极地/接缝羽化并按RGB重定位大陆坐标",children:[K.jsx(r2,{size:13}),"替换2:1贴图"]}),K.jsx("input",{ref:E,type:"file",accept:"image/*",style:{display:"none"},onChange:Ze})]})]}),K.jsxs("div",{className:"hud-bar",style:{position:"relative"},children:[K.jsxs("button",{className:"btn",style:{padding:"4px 9px",fontSize:11.5},onClick:()=>At(Pt.current.lon,Pt.current.lat,172,0),children:[K.jsx(a2,{size:13,color:"#38bdf8"}),"太空全貌"]}),K.jsxs("button",{className:"btn btn-primary",style:{padding:"4px 10px",fontSize:11.5},onClick:()=>{if(!r.geography)return Nt();const at=r.map_nodes.find(et=>et.node_id===l)||r.map_nodes[0];if(at){const et=Dn(at.x,at.y,!1);At(et.lon,et.lat,8,48)}},title:"平滑飞行俯冲至主角所在村镇，自动倾斜60°俯仰角观察3D屋舍、农田与远山地平线",children:[K.jsx(Bb,{size:13}),r.geography?"飞入小说地点":"飞入主角3D村镇"]}),K.jsxs("button",{className:"btn",style:{padding:"4px 9px",fontSize:11.5},onClick:()=>{var it;if(r.geography){const P=r.geography.clues.find($=>$.kind==="mountain"),w=r.map_nodes.find($=>$.name===(P==null?void 0:P.place))||r.map_nodes[0];if(w){const $=Dn(w.x,w.y,!1);At($.lon,$.lat,32,40)}return}const at=(it=r.super_domains)==null?void 0:it.find(P=>P.name==="剑冢域"),et=at?Dn(at.center_x,at.center_y,!0):{lon:-112,lat:-38};At(et.lon,et.lat,16,65)},title:"飞越至西南剑冢域雪峰，65°斜视体验3D立体山脉起伏与大气散射弧度",children:[K.jsx(d2,{size:13,color:"#fbbf24"}),r.geography?"俯瞰小说区域":"斜看剑冢雪峰"]}),K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},title:"俯仰倾角 (右键上下拖拽也可自由调节)",children:[K.jsxs("span",{style:{color:"#94a3b8",fontSize:11},children:["倾角 ",Z.tiltDeg,"°"]}),K.jsx("input",{type:"range",min:0,max:70,step:2,value:Math.round(on.radToDeg(Pt.current.targetTilt)),onChange:at=>{Pt.current.flyAnim=null,Pt.current.targetTilt=on.degToRad(Number(at.target.value))},style:{width:56,accentColor:"#38bdf8"}})]}),K.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center"},children:[K.jsx(M2,{size:13,color:"#64748b",style:{position:"absolute",left:8}}),K.jsx("input",{className:"input-field",style:{width:150,padding:"4px 8px 4px 26px",fontSize:12},placeholder:"飞行搜索州/村镇/角色...",value:O,onChange:at=>G(at.target.value)}),_e.length>0&&K.jsx("div",{style:{position:"absolute",top:32,right:0,width:245,background:"#0d1424",border:"1px solid rgba(56,189,248,0.35)",borderRadius:8,padding:4,zIndex:40,boxShadow:"0 10px 28px rgba(0,0,0,0.65)"},children:_e.map(at=>K.jsxs("div",{onClick:()=>{if(G(""),at.type==="node"){const et=r.map_nodes.find(it=>it.node_id===at.id);if(et){k(!0),b(at.id);const it=Dn(et.x,et.y,tt);At(it.lon,it.lat,et.parent_node_id?4.2:20,56)}}else{const et=Ot.get(at.id);et&&(y(at.id),At(et.lon,et.lat,5,56))}},style:{padding:"6px 8px",borderRadius:6,cursor:"pointer",display:"flex",justifyContent:"space-between",fontSize:12},children:[K.jsx("span",{style:{color:"#f1f5f9",fontWeight:600},children:at.label}),K.jsx("span",{style:{color:"#64748b",fontSize:11},children:at.sub})]},`${at.type}_${at.id}`))})]})]})]}),K.jsx("div",{ref:D,style:{position:"absolute",inset:0,zIndex:1}}),K.jsx("canvas",{ref:x,style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:5,cursor:I?"pointer":"grab"},onMouseDown:Ft,onMouseMove:Q,onMouseUp:Yt,onDoubleClick:Wt,onMouseLeave:()=>{Vt.current.button=null,U(null)}}),ft(),K.jsxs("div",{className:"hud-legend",style:{justifyContent:"space-between",right:12},children:[K.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"},children:[K.jsxs("span",{style:{color:"#7dd3fc",fontWeight:600},children:["经纬 (",Z.lat,"°, ",Z.lon,"°) · 视距高度 ",Z.alt," · 俯仰 ",Z.tiltDeg,"°"]}),K.jsx("span",{style:{color:"#475569"},children:"|"}),K.jsx("span",{children:"左键拨动旋转地球(带惯性)"}),K.jsx("span",{children:"滚轮无级俯冲缩放"}),K.jsx("span",{style:{color:"#fde68a"},children:"右键拖拽(或Shift+左键)：倾斜俯仰斜看3D山脉与地平线"}),K.jsx("span",{children:"单击目标：平滑飞行(Fly-To)"})]}),K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[K.jsx(S2,{size:13,color:"#10b981"}),K.jsxs("span",{children:["可达阈值 ",m,"h"]}),K.jsx("input",{type:"range",min:12,max:360,step:12,value:m,onChange:at=>p(Number(at.target.value)),style:{width:58,accentColor:"#10b981"}})]})]})]})},dD=({world:r,tickIndex:t,protagonistId:i,onSetProtagonist:s,selectedCharId:l,selectedNodeId:c,selectedEdgeId:d,onSelectChar:h,onSelectEdge:m,charStates:p,nodeOccupants:v,reachabilityHorizonHours:g,autoCollisions:_})=>{var z,X,k,Z;const[M,S]=ye.useState("entity"),[L,y]=ye.useState(null),[b,R]=ye.useState(!1);ye.useEffect(()=>{d&&S("dual_edge")},[d]),ye.useEffect(()=>{(l||c)&&S("entity")},[l,c]);const N=r.timeline[t]||r.timeline[0],A=l||i,C=p.get(A),D=c?r.map_nodes.find(Y=>Y.node_id===c):null,x=r.relationships.find(Y=>Y.edge_id===d)||r.relationships.find(Y=>Y.source_id===A||Y.target_id===A)||r.relationships[0],E=new Set,I=r.relationships.filter(Y=>{if(Y.source_id!==A&&Y.target_id!==A)return!1;const V=Y.source_id<Y.target_id?`${Y.source_id}__${Y.target_id}`:`${Y.target_id}__${Y.source_id}`;return E.has(V)?!1:(E.add(V),!0)});let U=(x==null?void 0:x.info_delay_hours)??0;if(x){const Y=(z=p.get(x.source_id))==null?void 0:z.locationId,V=(X=p.get(x.target_id))==null?void 0:X.locationId;if(Y&&V)if(Y===V)U=0;else{const nt=z1(r.map_nodes,Y).get(V);nt!==void 0&&nt<1/0&&(U=Math.round(nt))}}const O=[...(N==null?void 0:N.highlight_events)||[],..._.filter(Y=>!((N==null?void 0:N.highlight_events)||[]).some(V=>V.location_id===Y.location_id))],G=L?N2(r,t,L,i,g):null,W=()=>{G&&(navigator.clipboard.writeText(JSON.stringify(G,null,2)),R(!0),setTimeout(()=>R(!1),1800))};return K.jsxs("aside",{className:"inspector-sidebar",children:[K.jsxs("div",{className:"inspector-tabs",children:[K.jsxs("button",{className:`inspector-tab ${M==="entity"?"active":""}`,onClick:()=>S("entity"),children:[K.jsx(w2,{size:14}),"角色 / 地标"]}),K.jsxs("button",{className:`inspector-tab ${M==="dual_edge"?"active":""}`,onClick:()=>S("dual_edge"),children:[K.jsx(n2,{size:14}),"双层关系差"]}),K.jsxs("button",{className:`inspector-tab ${M==="events"?"active":""}`,onClick:()=>S("events"),children:[K.jsx(A2,{size:14}),"交汇 & 写作口"]})]}),K.jsxs("div",{className:"inspector-content",children:[M==="entity"&&K.jsxs(K.Fragment,{children:[D&&K.jsxs("div",{className:"card",style:{borderColor:"rgba(56, 189, 248, 0.4)"},children:[K.jsxs("div",{className:"card-title",children:[K.jsxs("span",{children:[K.jsx(u2,{size:14,color:"#38bdf8",style:{verticalAlign:-2,marginRight:5}}),D.name]}),K.jsxs("span",{className:"tag",children:["Tier ",D.tier_level," 地标"]})]}),K.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginBottom:6},children:["所属疆域：",D.region,D.ruling_faction?K.jsxs("div",{style:{color:"#fde68a",marginTop:3},children:["本土主宰势力：",D.ruling_faction]}):null]}),K.jsx("p",{style:{fontSize:12.5,lineHeight:1.55,color:"#cbd5e1",marginBottom:8},children:D.description}),((k=D.active_resources)==null?void 0:k.length)>0&&K.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:5,marginBottom:10},children:D.active_resources.map((Y,V)=>K.jsx("span",{className:"tag tag-amber",children:Y},V))}),K.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginBottom:5},children:["当前在场角色（",(v.get(D.node_id)||[]).length," 人）："]}),K.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:(v.get(D.node_id)||[]).slice(0,24).map(Y=>K.jsx("button",{className:"btn",style:{padding:"3px 8px",fontSize:11.5},onClick:()=>h(Y.character.char_id),children:Y.character.name},Y.character.char_id))})]}),C&&K.jsxs(K.Fragment,{children:[K.jsxs("div",{className:"card",children:[K.jsxs("div",{className:"card-title",children:[K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[K.jsx("span",{style:{fontSize:15,fontWeight:700},children:C.character.name}),C.character.alias&&K.jsxs("span",{style:{fontSize:11.5,color:"#94a3b8"},children:["(",C.character.alias,")"]})]}),K.jsx("span",{className:`tag ${C.status==="awakened"?"tag-emerald":C.status==="deceased"?"tag-rose":"tag-slate"}`,children:C.status==="awakened"?"近景唤醒态":C.status==="deceased"?"已殒命":"远景骨架态"})]}),K.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8},children:[K.jsx("span",{className:"tag",children:C.character.faction}),K.jsx("span",{className:"tag tag-amber",children:C.character.power_level}),C.character.char_id!==i?K.jsx("button",{className:"btn",style:{padding:"2px 7px",fontSize:11},onClick:()=>s(C.character.char_id),title:"将该角色切换为空间隔离计算的主角视角中心",children:"设为主角视角"}):K.jsx("span",{className:"tag",style:{background:"rgba(56,189,248,0.22)",color:"#fff"},children:"★ 当前主角视角"})]}),K.jsx("p",{style:{fontSize:12.5,color:"#cbd5e1",lineHeight:1.55,marginBottom:10},children:C.character.summary}),K.jsxs("div",{style:{background:"rgba(6, 9, 17, 0.55)",borderRadius:8,padding:"8px 10px",fontSize:12,display:"flex",flexDirection:"column",gap:5},children:[K.jsxs("div",{children:[K.jsx("span",{style:{color:"#94a3b8"},children:"核心欲望："}),K.jsx("span",{style:{color:"#fde68a"},children:C.character.core_desire})]}),K.jsxs("div",{children:[K.jsx("span",{style:{color:"#94a3b8"},children:"当前坐标："}),K.jsx("span",{style:{color:"#7dd3fc"},children:((Z=r.map_nodes.find(Y=>Y.node_id===C.locationId))==null?void 0:Z.name)||C.locationId}),K.jsxs("span",{style:{color:"#64748b",marginLeft:6},children:["(",C.distanceHoursFromProtagonist===0?"与主角同地":C.distanceHoursFromProtagonist<1/0?`距主角 ${C.distanceHoursFromProtagonist}h · ${C.isolationZone==="isolated"?"物理隔离":"可达圈内"}`:"物理隔绝",")"]})]}),K.jsxs("div",{children:[K.jsx("span",{style:{color:"#94a3b8"},children:"本步行动："}),K.jsx("span",{style:{color:"#e2e8f0"},children:C.action})]})]})]}),K.jsxs("div",{className:"card",children:[K.jsx("div",{className:"card-title",children:K.jsxs("span",{children:["随身关系丝线（",I.length," 条随人迁移）"]})}),I.length===0?K.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"暂无已登记关系连线"}):K.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:I.map(Y=>{var Lt,F;const V=Y.source_id===A?Y.target_id:Y.source_id,j=r.characters.find(tt=>tt.char_id===V),nt=(Lt=p.get(V))==null?void 0:Lt.locationId,ht=((F=r.map_nodes.find(tt=>tt.node_id===nt))==null?void 0:F.name)||nt;return K.jsxs("div",{onClick:()=>{m(Y.edge_id),S("dual_edge")},style:{padding:"8px 10px",borderRadius:8,background:"rgba(15, 23, 42, 0.7)",border:"1px solid rgba(148, 163, 184, 0.16)",cursor:"pointer"},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[K.jsxs("span",{style:{fontSize:12.5,fontWeight:600,color:"#f1f5f9"},children:["↔ ",(j==null?void 0:j.name)||V,K.jsxs("span",{style:{fontSize:11,color:"#64748b",marginLeft:5},children:["@",ht]})]}),K.jsx("span",{className:`tag ${Y.objective_layer.conflict_potential>=75?"tag-rose":"tag-emerald"}`,children:Y.objective_layer.relation_type})]}),K.jsxs("div",{style:{fontSize:11.5,color:"#94a3b8"},children:["冲突势能 ",Y.objective_layer.conflict_potential," · 信息差张力"," ",Y.subjective_layer.asymmetry_score]})]},Y.edge_id)})})]}),K.jsxs("div",{className:"card",children:[K.jsx("div",{className:"card-title",children:K.jsxs("span",{children:["时间轴移动轨迹（",C.character.trajectory_plan.length," 步）"]})}),K.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:C.character.trajectory_plan.map((Y,V)=>{var ht;const j=V===t,nt=((ht=r.map_nodes.find(Lt=>Lt.node_id===Y.location))==null?void 0:ht.name)||Y.location;return K.jsxs("div",{style:{padding:"6px 9px",borderRadius:7,borderLeft:`3px solid ${j?"#38bdf8":"#334155"}`,background:j?"rgba(56, 189, 248, 0.1)":"rgba(6, 9, 17, 0.4)",fontSize:12},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"#94a3b8"},children:[K.jsx("strong",{style:{color:j?"#38bdf8":"#cbd5e1"},children:Y.tick_id}),K.jsx("span",{children:nt})]}),K.jsx("div",{style:{color:"#cbd5e1",marginTop:2},children:Y.action})]},`${Y.tick_id}_${V}`)})})]})]})]}),M==="dual_edge"&&x&&K.jsx(K.Fragment,{children:(()=>{const Y=r.characters.find(ht=>ht.char_id===x.source_id),V=r.characters.find(ht=>ht.char_id===x.target_id),{sourcePerception:j,targetPerception:nt}=F1(x,r.timeline,t);return K.jsxs(K.Fragment,{children:[K.jsxs("div",{className:"card",style:{borderColor:"rgba(168, 85, 247, 0.45)"},children:[K.jsxs("div",{className:"card-title",children:[K.jsxs("span",{children:[(Y==null?void 0:Y.name)||x.source_id," ↔ ",(V==null?void 0:V.name)||x.target_id]}),K.jsx("span",{className:"tag tag-rose",children:x.objective_layer.secret_level})]}),K.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginBottom:10},children:[K.jsx(qb,{size:12,style:{verticalAlign:-2,marginRight:4}}),"当前两地实时传信延迟：",K.jsx("strong",{style:{color:"#38bdf8",marginLeft:4},children:U===0?"0 小时（当前同处一地，零延迟当面博弈）":`${U} 小时（消息需沿地图路径传播）`})]}),K.jsxs("div",{style:{background:"rgba(244, 63, 94, 0.09)",border:"1px solid rgba(244, 63, 94, 0.3)",borderRadius:8,padding:10,marginBottom:10},children:[K.jsxs("div",{style:{fontSize:11.5,fontWeight:700,color:"#fda4af",marginBottom:4},children:["【客观事实层 · 上帝真相】",x.objective_layer.relation_type]}),K.jsx("div",{style:{fontSize:12.5,color:"#f1f5f9",lineHeight:1.55},children:x.objective_layer.truth_summary})]}),K.jsxs("div",{style:{background:"rgba(56, 189, 248, 0.08)",border:"1px solid rgba(56, 189, 248, 0.28)",borderRadius:8,padding:10,marginBottom:8},children:[K.jsxs("div",{style:{fontSize:11.5,fontWeight:700,color:"#7dd3fc",marginBottom:4},children:["【主观认知 A】",Y==null?void 0:Y.name," 对 ",V==null?void 0:V.name," 的当前看法（",N==null?void 0:N.tick_id,"）"]}),K.jsxs("div",{style:{fontSize:12.5,color:"#e2e8f0",lineHeight:1.55},children:["“",j,"”"]})]}),K.jsxs("div",{style:{background:"rgba(16, 185, 129, 0.08)",border:"1px solid rgba(16, 185, 129, 0.28)",borderRadius:8,padding:10},children:[K.jsxs("div",{style:{fontSize:11.5,fontWeight:700,color:"#6ee7b7",marginBottom:4},children:["【主观认知 B】",V==null?void 0:V.name," 对 ",Y==null?void 0:Y.name," 的当前看法（",N==null?void 0:N.tick_id,"）"]}),K.jsxs("div",{style:{fontSize:12.5,color:"#e2e8f0",lineHeight:1.55},children:["“",nt,"”"]})]})]}),K.jsxs("div",{className:"card",children:[K.jsx("div",{className:"card-title",children:"切换查看其他关系边"}),K.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6,maxHeight:220,overflowY:"auto"},children:r.relationships.slice(0,50).map(ht=>{var tt,St;const Lt=((tt=r.characters.find(gt=>gt.char_id===ht.source_id))==null?void 0:tt.name)||ht.source_id,F=((St=r.characters.find(gt=>gt.char_id===ht.target_id))==null?void 0:St.name)||ht.target_id;return K.jsxs("button",{className:"btn",style:{justifyContent:"space-between",borderColor:ht.edge_id===x.edge_id?"#a855f7":void 0},onClick:()=>m(ht.edge_id),children:[K.jsxs("span",{children:[Lt," ↔ ",F]}),K.jsxs("span",{style:{fontSize:11,color:"#94a3b8"},children:["信息差 ",ht.subjective_layer.asymmetry_score]})]},ht.edge_id)})})]})]})})()}),M==="events"&&K.jsxs(K.Fragment,{children:[K.jsxs("div",{className:"card",children:[K.jsxs("div",{className:"card-title",children:[K.jsxs("span",{children:[N==null?void 0:N.label," · 态势总览"]}),K.jsx("span",{className:"tag",children:N==null?void 0:N.time_span})]}),K.jsx("p",{style:{fontSize:12.5,color:"#cbd5e1",lineHeight:1.6},children:N==null?void 0:N.summary})]}),(N==null?void 0:N.info_packets)&&N.info_packets.length>0&&K.jsxs("div",{className:"card",children:[K.jsx("div",{className:"card-title",children:"信息传递延迟队列（防上帝视角剧透）"}),K.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:N.info_packets.map(Y=>K.jsxs("div",{style:{padding:8,borderRadius:7,background:"rgba(6, 9, 17, 0.5)",fontSize:12},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:3},children:[K.jsx("span",{className:`tag ${Y.status==="delivered"?"tag-emerald":Y.status==="concealed"?"tag-rose":"tag-amber"}`,children:Y.status==="delivered"?"已送达刷新认知":Y.status==="concealed"?"秘密封锁中":`在途传播 (${Y.delay_hours}h)`}),K.jsxs("span",{style:{color:"#64748b",fontSize:11},children:["路途延迟 ",Y.delay_hours,"h"]})]}),K.jsx("div",{style:{color:"#e2e8f0"},children:Y.fact})]},Y.packet_id))})]}),K.jsxs("div",{className:"card",children:[K.jsxs("div",{className:"card-title",children:[K.jsx("span",{children:"高张力轨迹交汇事件"}),K.jsx("span",{className:"tag tag-amber",children:"导演捕获"})]}),K.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:O.map((Y,V)=>K.jsxs("div",{style:{padding:10,borderRadius:8,background:"rgba(15, 23, 42, 0.72)",border:"1px solid rgba(245, 158, 11, 0.25)"},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[K.jsx("strong",{style:{fontSize:12.5,color:"#fde68a"},children:Y.title}),K.jsxs("span",{className:"tag tag-rose",children:["张力 ",Y.drama_score]})]}),K.jsx("p",{style:{fontSize:12,color:"#cbd5e1",lineHeight:1.5,marginBottom:8},children:Y.description}),K.jsxs("button",{className:"btn btn-violet",style:{width:"100%",padding:"5px 10px",fontSize:11.5},onClick:()=>y(Y.location_id),children:[K.jsx(Ib,{size:13}),"生成【写小说预留口】局部世界切片包"]})]},V))})]}),G&&K.jsxs("div",{className:"card",style:{borderColor:"rgba(168, 85, 247, 0.55)"},children:[K.jsxs("div",{className:"card-title",children:[K.jsxs("span",{children:[K.jsx(E2,{size:13,color:"#c084fc",style:{verticalAlign:-2,marginRight:4}}),"写小说预留接口 · 局部地图上下文包"]}),K.jsxs("button",{className:"btn",style:{padding:"2px 8px",fontSize:11},onClick:W,children:[b?K.jsx(Hb,{size:12,color:"#10b981"}):K.jsx(Jb,{size:12}),b?"已复制":"复制 JSON"]})]}),K.jsxs("div",{style:{fontSize:11.5,color:"#c4b5fd",marginBottom:6},children:["空间隔离成效：全图 ",G.spatial_isolation_audit.total_world_characters," 人中仅提取在场"," ",G.spatial_isolation_audit.present_in_scene," 人（",G.spatial_isolation_audit.context_compression_ratio,"），后续接写作模型时直接喂此切片即可杜绝乱入与吃书。"]}),K.jsx("pre",{style:{background:"#060911",padding:9,borderRadius:7,fontSize:11,color:"#93c5fd",maxHeight:220,overflow:"auto",lineHeight:1.45},children:JSON.stringify(G,null,2)})]})]})]})]})},hD=()=>{const[r,t]=ye.useState([]),[i,s]=ye.useState(null),[l,c]=ye.useState(0),[d,h]=ye.useState(!1),[m,p]=ye.useState("CHAR_PROT"),[v,g]=ye.useState(null),[_,M]=ye.useState(null),[S,L]=ye.useState(null),[y,b]=ye.useState("selected_ego"),[R,N]=ye.useState(84),[A,C]=ye.useState(!0),[D,x]=ye.useState(!0),E=ye.useCallback(W=>{s(W),c(0),h(!1);const z=W.characters.find(X=>X.role_tier==="protagonist");z&&(p(z.char_id),g(z.char_id))},[]);ye.useEffect(()=>{const W=GC({subNodesPerProvince:20,characterCount:220,seed:20261127});E(W)},[E]);const I=W=>{};ye.useEffect(()=>{if(!d||!i)return;const W=setInterval(()=>{c(z=>z+1>=i.timeline.length?(h(!1),z):z+1)},1850);return()=>clearInterval(W)},[d,i]);const U=ye.useMemo(()=>i?B1(i,l,m,R):null,[i,l,m,R]),O=()=>{if(!i)return;const W=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),z=URL.createObjectURL(W),X=document.createElement("a");X.href=z,X.download=`${i.world_id}.json`,X.click(),URL.revokeObjectURL(z)},G=ye.useCallback(W=>s(W),[]);return!i||!U?K.jsx("div",{style:{height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#94a3b8"},children:"正在构建八大超级域六十州星球沙盘..."}):K.jsxs("div",{className:"app-shell",children:[K.jsxs("header",{className:"topbar",children:[K.jsxs("div",{className:"brand-group",children:[K.jsx("div",{className:"brand-badge",children:K.jsx(p2,{size:18})}),K.jsxs("div",{children:[K.jsx("div",{style:{fontSize:14,fontWeight:700,letterSpacing:.3},children:"世界模拟器"}),K.jsx("div",{style:{fontSize:11,color:"#64748b"},children:"八大超级域 × 后缀规则地图 × 随身双层关系网"})]}),K.jsxs("select",{className:"world-selector",value:i.world_id,onChange:W=>I(W.target.value),children:[r.map(W=>K.jsxs("option",{value:W.id,children:[W.builtin?"★ ":"",W.name," (",W.stats.nodes,"点/",W.stats.characters,"人)"]},W.id)),!r.some(W=>W.id===i.world_id)&&K.jsx("option",{value:i.world_id,children:i.meta.title})]}),K.jsxs("div",{className:"stat-pills",children:[i.super_domains&&K.jsxs("span",{className:"stat-pill",children:[i.super_domains.length,"超级域"]}),K.jsxs("span",{className:"stat-pill",children:["总地标 ",i.map_nodes.length]}),K.jsxs("span",{className:"stat-pill",children:["角色 ",i.characters.length]}),K.jsxs("span",{className:"stat-pill",children:["关系线 ",i.relationships.length]})]})]}),K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[K.jsx("a",{className:"btn",href:"/",children:"返回个人项目站"}),K.jsx("button",{className:"btn",onClick:O,title:"导出当前世界模型 JSON",children:K.jsx(t2,{size:14})})]})]}),K.jsxs("div",{className:"workspace-body",children:[K.jsx(fD,{world:i,tickIndex:l,protagonistId:m,selectedCharId:v,selectedNodeId:_,selectedEdgeId:S,charStates:U.charStates,hoursFromProtagonist:U.hoursFromProtagonist,reachabilityHorizonHours:R,onChangeHorizon:N,relationMode:y,onChangeRelationMode:b,showSkeletons:A,onToggleSkeletons:()=>C(W=>!W),showIsolationZone:D,onToggleIsolationZone:()=>x(W=>!W),onSelectChar:W=>{g(W),M(null)},onSelectNode:W=>M(W),onSelectEdge:W=>L(W),onAutoSnapWorld:G,onChangeGeography:W=>s(z=>z&&{...z,geography:W})}),K.jsx(dD,{world:i,tickIndex:l,protagonistId:m,onSetProtagonist:W=>p(W),selectedCharId:v,selectedNodeId:_,selectedEdgeId:S,onSelectChar:W=>g(W),onSelectEdge:W=>L(W),charStates:U.charStates,nodeOccupants:U.nodeOccupants,reachabilityHorizonHours:R,autoCollisions:U.autoCollisions})]}),K.jsxs("footer",{className:"timeline-bar",children:[K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[K.jsx("button",{className:"btn",style:{padding:"7px 9px"},disabled:l<=0,onClick:()=>{h(!1),c(W=>Math.max(0,W-1))},children:K.jsx(Vb,{size:15})}),K.jsxs("button",{className:"btn btn-primary",style:{padding:"7px 14px"},onClick:()=>{!d&&l>=i.timeline.length-1&&c(0),h(W=>!W)},children:[d?K.jsx(g2,{size:14}):K.jsx(v2,{size:14}),d?"暂停演化":"播放轨迹"]}),K.jsx("button",{className:"btn",style:{padding:"7px 9px"},disabled:l>=i.timeline.length-1,onClick:()=>{h(!1),c(W=>Math.min(i.timeline.length-1,W+1))},children:K.jsx(Wb,{size:15})})]}),K.jsx("div",{className:"tick-Step-pills",children:i.timeline.map((W,z)=>K.jsx("button",{className:`tick-pill ${z===l?"active":""}`,onClick:()=>{h(!1),c(z)},children:W.label},W.tick_id))})]})]})};Cb.createRoot(document.getElementById("root")).render(K.jsx(yb.StrictMode,{children:K.jsx(hD,{})}));
