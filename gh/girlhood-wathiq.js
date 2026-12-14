(()=>{var Q0=Object.create;var Is=Object.defineProperty;var B0=Object.getOwnPropertyDescriptor;var Y0=Object.getOwnPropertyNames;var X0=Object.getPrototypeOf,Z0=Object.prototype.hasOwnProperty;var bd=t=>{throw TypeError(t)};var V0=(t,e,a)=>e in t?Is(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var ua=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var K0=(t,e,a,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of Y0(e))!Z0.call(t,l)&&l!==a&&Is(t,l,{get:()=>e[l],enumerable:!(i=B0(e,l))||i.enumerable});return t};var K=(t,e,a)=>(a=t!=null?Q0(X0(t)):{},K0(e||!t||!t.__esModule?Is(a,"default",{value:t,enumerable:!0}):a,t));var yd=(t,e,a)=>V0(t,typeof e!="symbol"?e+"":e,a),Ps=(t,e,a)=>e.has(t)||bd("Cannot "+a);var h=(t,e,a)=>(Ps(t,e,"read from private field"),a?a.call(t):e.get(t)),L=(t,e,a)=>e.has(t)?bd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,a),O=(t,e,a,i)=>(Ps(t,e,"write to private field"),i?i.call(t,a):e.set(t,a),a),W=(t,e,a)=>(Ps(t,e,"access private method"),a);var Rn=(t,e,a,i)=>({set _(l){O(t,e,l,a)},get _(){return h(t,e,i)}});var qd=ua(Z=>{"use strict";var au=Symbol.for("react.transitional.element"),J0=Symbol.for("react.portal"),F0=Symbol.for("react.fragment"),$0=Symbol.for("react.strict_mode"),W0=Symbol.for("react.profiler"),I0=Symbol.for("react.consumer"),P0=Symbol.for("react.context"),ty=Symbol.for("react.forward_ref"),ey=Symbol.for("react.suspense"),ay=Symbol.for("react.memo"),wd=Symbol.for("react.lazy"),iy=Symbol.for("react.activity"),vd=Symbol.iterator;function ly(t){return t===null||typeof t!="object"?null:(t=vd&&t[vd]||t["@@iterator"],typeof t=="function"?t:null)}var kd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zd=Object.assign,Ed={};function xl(t,e,a){this.props=t,this.context=e,this.refs=Ed,this.updater=a||kd}xl.prototype.isReactComponent={};xl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};xl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Td(){}Td.prototype=xl.prototype;function iu(t,e,a){this.props=t,this.context=e,this.refs=Ed,this.updater=a||kd}var lu=iu.prototype=new Td;lu.constructor=iu;zd(lu,xl.prototype);lu.isPureReactComponent=!0;var _d=Array.isArray;function eu(){}var gt={H:null,A:null,T:null,S:null},Od=Object.prototype.hasOwnProperty;function nu(t,e,a){var i=a.ref;return{$$typeof:au,type:t,key:e,ref:i!==void 0?i:null,props:a}}function ny(t,e){return nu(t.type,e,t.props)}function ru(t){return typeof t=="object"&&t!==null&&t.$$typeof===au}function ry(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var xd=/\/+/g;function tu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?ry(""+t.key):e.toString(36)}function oy(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(eu,eu):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function _l(t,e,a,i,l){var n=typeof t;(n==="undefined"||n==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(n){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case au:case J0:r=!0;break;case wd:return r=t._init,_l(r(t._payload),e,a,i,l)}}if(r)return l=l(t),r=i===""?"."+tu(t,0):i,_d(l)?(a="",r!=null&&(a=r.replace(xd,"$&/")+"/"),_l(l,e,a,"",function(u){return u})):l!=null&&(ru(l)&&(l=ny(l,a+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(xd,"$&/")+"/")+r)),e.push(l)),1;r=0;var o=i===""?".":i+":";if(_d(t))for(var s=0;s<t.length;s++)i=t[s],n=o+tu(i,s),r+=_l(i,e,a,n,l);else if(s=ly(t),typeof s=="function")for(t=s.call(t),s=0;!(i=t.next()).done;)i=i.value,n=o+tu(i,s++),r+=_l(i,e,a,n,l);else if(n==="object"){if(typeof t.then=="function")return _l(oy(t),e,a,i,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Ir(t,e,a){if(t==null)return t;var i=[],l=0;return _l(t,i,"","",function(n){return e.call(a,n,l++)}),i}function sy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Sd=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},uy={map:Ir,forEach:function(t,e,a){Ir(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Ir(t,function(){e++}),e},toArray:function(t){return Ir(t,function(e){return e})||[]},only:function(t){if(!ru(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Z.Activity=iy;Z.Children=uy;Z.Component=xl;Z.Fragment=F0;Z.Profiler=W0;Z.PureComponent=iu;Z.StrictMode=$0;Z.Suspense=ey;Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=gt;Z.__COMPILER_RUNTIME={__proto__:null,c:function(t){return gt.H.useMemoCache(t)}};Z.cache=function(t){return function(){return t.apply(null,arguments)}};Z.cacheSignal=function(){return null};Z.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=zd({},t.props),l=t.key;if(e!=null)for(n in e.key!==void 0&&(l=""+e.key),e)!Od.call(e,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&e.ref===void 0||(i[n]=e[n]);var n=arguments.length-2;if(n===1)i.children=a;else if(1<n){for(var r=Array(n),o=0;o<n;o++)r[o]=arguments[o+2];i.children=r}return nu(t.type,l,i)};Z.createContext=function(t){return t={$$typeof:P0,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:I0,_context:t},t};Z.createElement=function(t,e,a){var i,l={},n=null;if(e!=null)for(i in e.key!==void 0&&(n=""+e.key),e)Od.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(l[i]=e[i]);var r=arguments.length-2;if(r===1)l.children=a;else if(1<r){for(var o=Array(r),s=0;s<r;s++)o[s]=arguments[s+2];l.children=o}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)l[i]===void 0&&(l[i]=r[i]);return nu(t,n,l)};Z.createRef=function(){return{current:null}};Z.forwardRef=function(t){return{$$typeof:ty,render:t}};Z.isValidElement=ru;Z.lazy=function(t){return{$$typeof:wd,_payload:{_status:-1,_result:t},_init:sy}};Z.memo=function(t,e){return{$$typeof:ay,type:t,compare:e===void 0?null:e}};Z.startTransition=function(t){var e=gt.T,a={};gt.T=a;try{var i=t(),l=gt.S;l!==null&&l(a,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(eu,Sd)}catch(n){Sd(n)}finally{e!==null&&a.types!==null&&(e.types=a.types),gt.T=e}};Z.unstable_useCacheRefresh=function(){return gt.H.useCacheRefresh()};Z.use=function(t){return gt.H.use(t)};Z.useActionState=function(t,e,a){return gt.H.useActionState(t,e,a)};Z.useCallback=function(t,e){return gt.H.useCallback(t,e)};Z.useContext=function(t){return gt.H.useContext(t)};Z.useDebugValue=function(){};Z.useDeferredValue=function(t,e){return gt.H.useDeferredValue(t,e)};Z.useEffect=function(t,e){return gt.H.useEffect(t,e)};Z.useEffectEvent=function(t){return gt.H.useEffectEvent(t)};Z.useId=function(){return gt.H.useId()};Z.useImperativeHandle=function(t,e,a){return gt.H.useImperativeHandle(t,e,a)};Z.useInsertionEffect=function(t,e){return gt.H.useInsertionEffect(t,e)};Z.useLayoutEffect=function(t,e){return gt.H.useLayoutEffect(t,e)};Z.useMemo=function(t,e){return gt.H.useMemo(t,e)};Z.useOptimistic=function(t,e){return gt.H.useOptimistic(t,e)};Z.useReducer=function(t,e,a){return gt.H.useReducer(t,e,a)};Z.useRef=function(t){return gt.H.useRef(t)};Z.useState=function(t){return gt.H.useState(t)};Z.useSyncExternalStore=function(t,e,a){return gt.H.useSyncExternalStore(t,e,a)};Z.useTransition=function(){return gt.H.useTransition()};Z.version="19.2.8"});var Kt=ua((B_,Ad)=>{"use strict";Ad.exports=qd()});var jd=ua(St=>{"use strict";function cu(t,e){var a=t.length;t.push(e);t:for(;0<a;){var i=a-1>>>1,l=t[i];if(0<Pr(l,e))t[i]=e,t[a]=l,a=i;else break t}}function ca(t){return t.length===0?null:t[0]}function eo(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var i=0,l=t.length,n=l>>>1;i<n;){var r=2*(i+1)-1,o=t[r],s=r+1,u=t[s];if(0>Pr(o,a))s<l&&0>Pr(u,o)?(t[i]=u,t[s]=a,i=s):(t[i]=o,t[r]=a,i=r);else if(s<l&&0>Pr(u,a))t[i]=u,t[s]=a,i=s;else break t}}return e}function Pr(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}St.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Md=performance,St.unstable_now=function(){return Md.now()}):(ou=Date,Dd=ou.now(),St.unstable_now=function(){return ou.now()-Dd});var Md,ou,Dd,Ea=[],Wa=[],cy=1,Be=null,oe=3,pu=!1,Ln=!1,Un=!1,du=!1,Rd=typeof setTimeout=="function"?setTimeout:null,Ld=typeof clearTimeout=="function"?clearTimeout:null,Nd=typeof setImmediate!="undefined"?setImmediate:null;function to(t){for(var e=ca(Wa);e!==null;){if(e.callback===null)eo(Wa);else if(e.startTime<=t)eo(Wa),e.sortIndex=e.expirationTime,cu(Ea,e);else break;e=ca(Wa)}}function fu(t){if(Un=!1,to(t),!Ln)if(ca(Ea)!==null)Ln=!0,wl||(wl=!0,Sl());else{var e=ca(Wa);e!==null&&hu(fu,e.startTime-t)}}var wl=!1,Hn=-1,Ud=5,Hd=-1;function Gd(){return du?!0:!(St.unstable_now()-Hd<Ud)}function su(){if(du=!1,wl){var t=St.unstable_now();Hd=t;var e=!0;try{t:{Ln=!1,Un&&(Un=!1,Ld(Hn),Hn=-1),pu=!0;var a=oe;try{e:{for(to(t),Be=ca(Ea);Be!==null&&!(Be.expirationTime>t&&Gd());){var i=Be.callback;if(typeof i=="function"){Be.callback=null,oe=Be.priorityLevel;var l=i(Be.expirationTime<=t);if(t=St.unstable_now(),typeof l=="function"){Be.callback=l,to(t),e=!0;break e}Be===ca(Ea)&&eo(Ea),to(t)}else eo(Ea);Be=ca(Ea)}if(Be!==null)e=!0;else{var n=ca(Wa);n!==null&&hu(fu,n.startTime-t),e=!1}}break t}finally{Be=null,oe=a,pu=!1}e=void 0}}finally{e?Sl():wl=!1}}}var Sl;typeof Nd=="function"?Sl=function(){Nd(su)}:typeof MessageChannel!="undefined"?(uu=new MessageChannel,Cd=uu.port2,uu.port1.onmessage=su,Sl=function(){Cd.postMessage(null)}):Sl=function(){Rd(su,0)};var uu,Cd;function hu(t,e){Hn=Rd(function(){t(St.unstable_now())},e)}St.unstable_IdlePriority=5;St.unstable_ImmediatePriority=1;St.unstable_LowPriority=4;St.unstable_NormalPriority=3;St.unstable_Profiling=null;St.unstable_UserBlockingPriority=2;St.unstable_cancelCallback=function(t){t.callback=null};St.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ud=0<t?Math.floor(1e3/t):5};St.unstable_getCurrentPriorityLevel=function(){return oe};St.unstable_next=function(t){switch(oe){case 1:case 2:case 3:var e=3;break;default:e=oe}var a=oe;oe=e;try{return t()}finally{oe=a}};St.unstable_requestPaint=function(){du=!0};St.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=oe;oe=t;try{return e()}finally{oe=a}};St.unstable_scheduleCallback=function(t,e,a){var i=St.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?i+a:i):a=i,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,t={id:cy++,callback:e,priorityLevel:t,startTime:a,expirationTime:l,sortIndex:-1},a>i?(t.sortIndex=a,cu(Wa,t),ca(Ea)===null&&t===ca(Wa)&&(Un?(Ld(Hn),Hn=-1):Un=!0,hu(fu,a-i))):(t.sortIndex=l,cu(Ea,t),Ln||pu||(Ln=!0,wl||(wl=!0,Sl()))),t};St.unstable_shouldYield=Gd;St.unstable_wrapCallback=function(t){var e=oe;return function(){var a=oe;oe=e;try{return t.apply(this,arguments)}finally{oe=a}}}});var Bd=ua((X_,Qd)=>{"use strict";Qd.exports=jd()});var Xd=ua(de=>{"use strict";var py=Kt();function Yd(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ia(){}var pe={d:{f:Ia,r:function(){throw Error(Yd(522))},D:Ia,C:Ia,L:Ia,m:Ia,X:Ia,S:Ia,M:Ia},p:0,findDOMNode:null},dy=Symbol.for("react.portal");function fy(t,e,a){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dy,key:i==null?null:""+i,children:t,containerInfo:e,implementation:a}}var Gn=py.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ao(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}de.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pe;de.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Yd(299));return fy(t,e,null,a)};de.flushSync=function(t){var e=Gn.T,a=pe.p;try{if(Gn.T=null,pe.p=2,t)return t()}finally{Gn.T=e,pe.p=a,pe.d.f()}};de.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,pe.d.C(t,e))};de.prefetchDNS=function(t){typeof t=="string"&&pe.d.D(t)};de.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,i=ao(a,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,n=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?pe.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:l,fetchPriority:n}):a==="script"&&pe.d.X(t,{crossOrigin:i,integrity:l,fetchPriority:n,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};de.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=ao(e.as,e.crossOrigin);pe.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&pe.d.M(t)};de.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,i=ao(a,e.crossOrigin);pe.d.L(t,a,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};de.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=ao(e.as,e.crossOrigin);pe.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else pe.d.m(t)};de.requestFormReset=function(t){pe.d.r(t)};de.unstable_batchedUpdates=function(t,e){return t(e)};de.useFormState=function(t,e,a){return Gn.H.useFormState(t,e,a)};de.useFormStatus=function(){return Gn.H.useHostTransitionStatus()};de.version="19.2.8"});var Kd=ua((V_,Vd)=>{"use strict";function Zd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zd)}catch(t){console.error(t)}}Zd(),Vd.exports=Xd()});var rb=ua(Os=>{"use strict";var Ft=Bd(),_h=Kt(),hy=Kd();function x(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function zr(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function Sh(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function wh(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Jd(t){if(zr(t)!==t)throw Error(x(188))}function gy(t){var e=t.alternate;if(!e){if(e=zr(t),e===null)throw Error(x(188));return e!==t?null:t}for(var a=t,i=e;;){var l=a.return;if(l===null)break;var n=l.alternate;if(n===null){if(i=l.return,i!==null){a=i;continue}break}if(l.child===n.child){for(n=l.child;n;){if(n===a)return Jd(l),t;if(n===i)return Jd(l),e;n=n.sibling}throw Error(x(188))}if(a.return!==i.return)a=l,i=n;else{for(var r=!1,o=l.child;o;){if(o===a){r=!0,a=l,i=n;break}if(o===i){r=!0,i=l,a=n;break}o=o.sibling}if(!r){for(o=n.child;o;){if(o===a){r=!0,a=n,i=l;break}if(o===i){r=!0,i=n,a=l;break}o=o.sibling}if(!r)throw Error(x(189))}}if(a.alternate!==i)throw Error(x(190))}if(a.tag!==3)throw Error(x(188));return a.stateNode.current===a?t:e}function kh(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=kh(t),e!==null)return e;t=t.sibling}return null}var yt=Object.assign,my=Symbol.for("react.element"),io=Symbol.for("react.transitional.element"),Kn=Symbol.for("react.portal"),ql=Symbol.for("react.fragment"),zh=Symbol.for("react.strict_mode"),Ju=Symbol.for("react.profiler"),Eh=Symbol.for("react.consumer"),Ca=Symbol.for("react.context"),Yc=Symbol.for("react.forward_ref"),Fu=Symbol.for("react.suspense"),$u=Symbol.for("react.suspense_list"),Xc=Symbol.for("react.memo"),Pa=Symbol.for("react.lazy"),Wu=Symbol.for("react.activity"),by=Symbol.for("react.memo_cache_sentinel"),Fd=Symbol.iterator;function jn(t){return t===null||typeof t!="object"?null:(t=Fd&&t[Fd]||t["@@iterator"],typeof t=="function"?t:null)}var yy=Symbol.for("react.client.reference");function Iu(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yy?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ql:return"Fragment";case Ju:return"Profiler";case zh:return"StrictMode";case Fu:return"Suspense";case $u:return"SuspenseList";case Wu:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Kn:return"Portal";case Ca:return t.displayName||"Context";case Eh:return(t._context.displayName||"Context")+".Consumer";case Yc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Xc:return e=t.displayName||null,e!==null?e:Iu(t.type)||"Memo";case Pa:e=t._payload,t=t._init;try{return Iu(t(e))}catch{}}return null}var Jn=Array.isArray,B=_h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rt=hy.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vi={pending:!1,data:null,method:null,action:null},Pu=[],Al=-1;function ga(t){return{current:t}}function Pt(t){0>Al||(t.current=Pu[Al],Pu[Al]=null,Al--)}function ht(t,e){Al++,Pu[Al]=t.current,t.current=e}var ha=ga(null),pr=ga(null),ci=ga(null),Uo=ga(null);function Ho(t,e){switch(ht(ci,e),ht(pr,t),ht(ha,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?ih(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=ih(e),t=Vm(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(ha),ht(ha,t)}function Jl(){Pt(ha),Pt(pr),Pt(ci)}function tc(t){t.memoizedState!==null&&ht(Uo,t);var e=ha.current,a=Vm(e,t.type);e!==a&&(ht(pr,t),ht(ha,a))}function Go(t){pr.current===t&&(Pt(ha),Pt(pr)),Uo.current===t&&(Pt(Uo),Sr._currentValue=Vi)}var gu,$d;function Bi(t){if(gu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);gu=e&&e[1]||"",$d=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gu+t+$d}var mu=!1;function bu(t,e){if(!t||mu)return"";mu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(d){var f=d}Reflect.construct(t,[],b)}else{try{b.call()}catch(d){f=d}t.call(b.prototype)}}else{try{throw Error()}catch(d){f=d}(b=t())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(d){if(d&&f&&typeof d.stack=="string")return[d.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=i.DetermineComponentFrameRoot(),r=n[0],o=n[1];if(r&&o){var s=r.split(`
`),u=o.split(`
`);for(l=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(i===s.length||l===u.length)for(i=s.length-1,l=u.length-1;1<=i&&0<=l&&s[i]!==u[l];)l--;for(;1<=i&&0<=l;i--,l--)if(s[i]!==u[l]){if(i!==1||l!==1)do if(i--,l--,0>l||s[i]!==u[l]){var g=`
`+s[i].replace(" at new "," at ");return t.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",t.displayName)),g}while(1<=i&&0<=l);break}}}finally{mu=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bi(a):""}function vy(t,e){switch(t.tag){case 26:case 27:case 5:return Bi(t.type);case 16:return Bi("Lazy");case 13:return t.child!==e&&e!==null?Bi("Suspense Fallback"):Bi("Suspense");case 19:return Bi("SuspenseList");case 0:case 15:return bu(t.type,!1);case 11:return bu(t.type.render,!1);case 1:return bu(t.type,!0);case 31:return Bi("Activity");default:return""}}function Wd(t){try{var e="",a=null;do e+=vy(t,a),a=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ec=Object.prototype.hasOwnProperty,Zc=Ft.unstable_scheduleCallback,yu=Ft.unstable_cancelCallback,_y=Ft.unstable_shouldYield,xy=Ft.unstable_requestPaint,De=Ft.unstable_now,Sy=Ft.unstable_getCurrentPriorityLevel,Th=Ft.unstable_ImmediatePriority,Oh=Ft.unstable_UserBlockingPriority,jo=Ft.unstable_NormalPriority,wy=Ft.unstable_LowPriority,qh=Ft.unstable_IdlePriority,ky=Ft.log,zy=Ft.unstable_setDisableYieldValue,Er=null,Ne=null;function ni(t){if(typeof ky=="function"&&zy(t),Ne&&typeof Ne.setStrictMode=="function")try{Ne.setStrictMode(Er,t)}catch{}}var Ce=Math.clz32?Math.clz32:Oy,Ey=Math.log,Ty=Math.LN2;function Oy(t){return t>>>=0,t===0?32:31-(Ey(t)/Ty|0)|0}var lo=256,no=262144,ro=4194304;function Yi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ds(t,e,a){var i=t.pendingLanes;if(i===0)return 0;var l=0,n=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~n,i!==0?l=Yi(i):(r&=o,r!==0?l=Yi(r):a||(a=o&~t,a!==0&&(l=Yi(a))))):(o=i&~n,o!==0?l=Yi(o):r!==0?l=Yi(r):a||(a=i&~t,a!==0&&(l=Yi(a)))),l===0?0:e!==0&&e!==l&&(e&n)===0&&(n=l&-l,a=e&-e,n>=a||n===32&&(a&4194048)!==0)?e:l}function Tr(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function qy(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ah(){var t=ro;return ro<<=1,(ro&62914560)===0&&(ro=4194304),t}function vu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Or(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ay(t,e,a,i,l,n){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,s=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var g=31-Ce(a),b=1<<g;o[g]=0,s[g]=-1;var f=u[g];if(f!==null)for(u[g]=null,g=0;g<f.length;g++){var d=f[g];d!==null&&(d.lane&=-536870913)}a&=~b}i!==0&&Mh(t,i,0),n!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=n&~(r&~e))}function Mh(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Ce(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|a&261930}function Dh(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var i=31-Ce(a),l=1<<i;l&e|t[i]&e&&(t[i]|=e),a&=~l}}function Nh(t,e){var a=e&-e;return a=(a&42)!==0?1:Vc(a),(a&(t.suspendedLanes|e))!==0?0:a}function Vc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Kc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ch(){var t=rt.p;return t!==0?t:(t=window.event,t===void 0?32:ib(t.type))}function Id(t,e){var a=rt.p;try{return rt.p=t,e()}finally{rt.p=a}}var wi=Math.random().toString(36).slice(2),ee="__reactFiber$"+wi,ke="__reactProps$"+wi,rn="__reactContainer$"+wi,ac="__reactEvents$"+wi,My="__reactListeners$"+wi,Dy="__reactHandles$"+wi,Pd="__reactResources$"+wi,qr="__reactMarker$"+wi;function Jc(t){delete t[ee],delete t[ke],delete t[ac],delete t[My],delete t[Dy]}function Ml(t){var e=t[ee];if(e)return e;for(var a=t.parentNode;a;){if(e=a[rn]||a[ee]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=sh(t);t!==null;){if(a=t[ee])return a;t=sh(t)}return e}t=a,a=t.parentNode}return null}function on(t){if(t=t[ee]||t[rn]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Fn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(x(33))}function Ql(t){var e=t[Pd];return e||(e=t[Pd]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function It(t){t[qr]=!0}var Rh=new Set,Lh={};function al(t,e){Fl(t,e),Fl(t+"Capture",e)}function Fl(t,e){for(Lh[t]=e,t=0;t<e.length;t++)Rh.add(e[t])}var Ny=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tf={},ef={};function Cy(t){return ec.call(ef,t)?!0:ec.call(tf,t)?!1:Ny.test(t)?ef[t]=!0:(tf[t]=!0,!1)}function So(t,e,a){if(Cy(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function oo(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Ta(t,e,a,i){if(i===null)t.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+i)}}function Xe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Uh(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ry(t,e,a){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var l=i.get,n=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(r){a=""+r,n.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ic(t){if(!t._valueTracker){var e=Uh(t)?"checked":"value";t._valueTracker=Ry(t,e,""+t[e])}}function Hh(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),i="";return t&&(i=Uh(t)?t.checked?"true":"false":t.value),t=i,t!==a?(e.setValue(t),!0):!1}function Qo(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch{return t.body}}var Ly=/[\n"\\]/g;function Ke(t){return t.replace(Ly,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function lc(t,e,a,i,l,n,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Xe(e)):t.value!==""+Xe(e)&&(t.value=""+Xe(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?nc(t,r,Xe(e)):a!=null?nc(t,r,Xe(a)):i!=null&&t.removeAttribute("value"),l==null&&n!=null&&(t.defaultChecked=!!n),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Xe(o):t.removeAttribute("name")}function Gh(t,e,a,i,l,n,r,o){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(t.type=n),e!=null||a!=null){if(!(n!=="submit"&&n!=="reset"||e!=null)){ic(t);return}a=a!=null?""+Xe(a):"",e=e!=null?""+Xe(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:l,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),ic(t)}function nc(t,e,a){e==="number"&&Qo(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Bl(t,e,a,i){if(t=t.options,e){e={};for(var l=0;l<a.length;l++)e["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=e.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&i&&(t[a].defaultSelected=!0)}else{for(a=""+Xe(a),e=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,i&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function jh(t,e,a){if(e!=null&&(e=""+Xe(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Xe(a):""}function Qh(t,e,a,i){if(e==null){if(i!=null){if(a!=null)throw Error(x(92));if(Jn(i)){if(1<i.length)throw Error(x(93));i=i[0]}a=i}a==null&&(a=""),e=a}a=Xe(e),t.defaultValue=a,i=t.textContent,i===a&&i!==""&&i!==null&&(t.value=i),ic(t)}function $l(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var Uy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function af(t,e,a){var i=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,a):typeof a!="number"||a===0||Uy.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Bh(t,e,a){if(e!=null&&typeof e!="object")throw Error(x(62));if(t=t.style,a!=null){for(var i in a)!a.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var l in e)i=e[l],e.hasOwnProperty(l)&&a[l]!==i&&af(t,l,i)}else for(var n in e)e.hasOwnProperty(n)&&af(t,n,e[n])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wo(t){return Gy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ra(){}var rc=null;function $c(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Dl=null,Yl=null;function lf(t){var e=on(t);if(e&&(t=e.stateNode)){var a=t[ke]||null;t:switch(t=e.stateNode,e.type){case"input":if(lc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ke(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var i=a[e];if(i!==t&&i.form===t.form){var l=i[ke]||null;if(!l)throw Error(x(90));lc(i,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<a.length;e++)i=a[e],i.form===t.form&&Hh(i)}break t;case"textarea":jh(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Bl(t,!!a.multiple,e,!1)}}}var _u=!1;function Yh(t,e,a){if(_u)return t(e,a);_u=!0;try{var i=t(e);return i}finally{if(_u=!1,(Dl!==null||Yl!==null)&&(ks(),Dl&&(e=Dl,t=Yl,Yl=Dl=null,lf(e),t)))for(e=0;e<t.length;e++)lf(t[e])}}function dr(t,e){var a=t.stateNode;if(a===null)return null;var i=a[ke]||null;if(i===null)return null;a=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(x(231,e,typeof a));return a}var ja=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),oc=!1;if(ja)try{kl={},Object.defineProperty(kl,"passive",{get:function(){oc=!0}}),window.addEventListener("test",kl,kl),window.removeEventListener("test",kl,kl)}catch{oc=!1}var kl,ri=null,Wc=null,ko=null;function Xh(){if(ko)return ko;var t,e=Wc,a=e.length,i,l="value"in ri?ri.value:ri.textContent,n=l.length;for(t=0;t<a&&e[t]===l[t];t++);var r=a-t;for(i=1;i<=r&&e[a-i]===l[n-i];i++);return ko=l.slice(t,1<i?1-i:void 0)}function zo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function so(){return!0}function nf(){return!1}function ze(t){function e(a,i,l,n,r){this._reactName=a,this._targetInst=l,this.type=i,this.nativeEvent=n,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(n):n[o]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?so:nf,this.isPropagationStopped=nf,this}return yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=so)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=so)},persist:function(){},isPersistent:so}),e}var il={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fs=ze(il),Ar=yt({},il,{view:0,detail:0}),jy=ze(Ar),xu,Su,Qn,hs=yt({},Ar,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ic,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Qn&&(Qn&&t.type==="mousemove"?(xu=t.screenX-Qn.screenX,Su=t.screenY-Qn.screenY):Su=xu=0,Qn=t),xu)},movementY:function(t){return"movementY"in t?t.movementY:Su}}),rf=ze(hs),Qy=yt({},hs,{dataTransfer:0}),By=ze(Qy),Yy=yt({},Ar,{relatedTarget:0}),wu=ze(Yy),Xy=yt({},il,{animationName:0,elapsedTime:0,pseudoElement:0}),Zy=ze(Xy),Vy=yt({},il,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ky=ze(Vy),Jy=yt({},il,{data:0}),of=ze(Jy),Fy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Wy[t])?!!e[t]:!1}function Ic(){return Iy}var Py=yt({},Ar,{key:function(t){if(t.key){var e=Fy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=zo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$y[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ic,charCode:function(t){return t.type==="keypress"?zo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),tv=ze(Py),ev=yt({},hs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sf=ze(ev),av=yt({},Ar,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ic}),iv=ze(av),lv=yt({},il,{propertyName:0,elapsedTime:0,pseudoElement:0}),nv=ze(lv),rv=yt({},hs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ov=ze(rv),sv=yt({},il,{newState:0,oldState:0}),uv=ze(sv),cv=[9,13,27,32],Pc=ja&&"CompositionEvent"in window,In=null;ja&&"documentMode"in document&&(In=document.documentMode);var pv=ja&&"TextEvent"in window&&!In,Zh=ja&&(!Pc||In&&8<In&&11>=In),uf=" ",cf=!1;function Vh(t,e){switch(t){case"keyup":return cv.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kh(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Nl=!1;function dv(t,e){switch(t){case"compositionend":return Kh(e);case"keypress":return e.which!==32?null:(cf=!0,uf);case"textInput":return t=e.data,t===uf&&cf?null:t;default:return null}}function fv(t,e){if(Nl)return t==="compositionend"||!Pc&&Vh(t,e)?(t=Xh(),ko=Wc=ri=null,Nl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zh&&e.locale!=="ko"?null:e.data;default:return null}}var hv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!hv[t.type]:e==="textarea"}function Jh(t,e,a,i){Dl?Yl?Yl.push(i):Yl=[i]:Dl=i,e=ns(e,"onChange"),0<e.length&&(a=new fs("onChange","change",null,a,i),t.push({event:a,listeners:e}))}var Pn=null,fr=null;function gv(t){Ym(t,0)}function gs(t){var e=Fn(t);if(Hh(e))return t}function df(t,e){if(t==="change")return e}var Fh=!1;ja&&(ja?(co="oninput"in document,co||(ku=document.createElement("div"),ku.setAttribute("oninput","return;"),co=typeof ku.oninput=="function"),uo=co):uo=!1,Fh=uo&&(!document.documentMode||9<document.documentMode));var uo,co,ku;function ff(){Pn&&(Pn.detachEvent("onpropertychange",$h),fr=Pn=null)}function $h(t){if(t.propertyName==="value"&&gs(fr)){var e=[];Jh(e,fr,t,$c(t)),Yh(gv,e)}}function mv(t,e,a){t==="focusin"?(ff(),Pn=e,fr=a,Pn.attachEvent("onpropertychange",$h)):t==="focusout"&&ff()}function bv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return gs(fr)}function yv(t,e){if(t==="click")return gs(e)}function vv(t,e){if(t==="input"||t==="change")return gs(e)}function _v(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Le=typeof Object.is=="function"?Object.is:_v;function hr(t,e){if(Le(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),i=Object.keys(e);if(a.length!==i.length)return!1;for(i=0;i<a.length;i++){var l=a[i];if(!ec.call(e,l)||!Le(t[l],e[l]))return!1}return!0}function hf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gf(t,e){var a=hf(t);t=0;for(var i;a;){if(a.nodeType===3){if(i=t+a.textContent.length,t<=e&&i>=e)return{node:a,offset:e-t};t=i}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=hf(a)}}function Wh(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Wh(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ih(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Qo(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Qo(t.document)}return e}function tp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var xv=ja&&"documentMode"in document&&11>=document.documentMode,Cl=null,sc=null,tr=null,uc=!1;function mf(t,e,a){var i=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uc||Cl==null||Cl!==Qo(i)||(i=Cl,"selectionStart"in i&&tp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),tr&&hr(tr,i)||(tr=i,i=ns(sc,"onSelect"),0<i.length&&(e=new fs("onSelect","select",null,e,a),t.push({event:e,listeners:i}),e.target=Cl)))}function Qi(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Rl={animationend:Qi("Animation","AnimationEnd"),animationiteration:Qi("Animation","AnimationIteration"),animationstart:Qi("Animation","AnimationStart"),transitionrun:Qi("Transition","TransitionRun"),transitionstart:Qi("Transition","TransitionStart"),transitioncancel:Qi("Transition","TransitionCancel"),transitionend:Qi("Transition","TransitionEnd")},zu={},Ph={};ja&&(Ph=document.createElement("div").style,"AnimationEvent"in window||(delete Rl.animationend.animation,delete Rl.animationiteration.animation,delete Rl.animationstart.animation),"TransitionEvent"in window||delete Rl.transitionend.transition);function ll(t){if(zu[t])return zu[t];if(!Rl[t])return t;var e=Rl[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Ph)return zu[t]=e[a];return t}var tg=ll("animationend"),eg=ll("animationiteration"),ag=ll("animationstart"),Sv=ll("transitionrun"),wv=ll("transitionstart"),kv=ll("transitioncancel"),ig=ll("transitionend"),lg=new Map,cc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cc.push("scrollEnd");function la(t,e){lg.set(t,e),al(e,[t])}var Bo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ye=[],Ll=0,ep=0;function ms(){for(var t=Ll,e=ep=Ll=0;e<t;){var a=Ye[e];Ye[e++]=null;var i=Ye[e];Ye[e++]=null;var l=Ye[e];Ye[e++]=null;var n=Ye[e];if(Ye[e++]=null,i!==null&&l!==null){var r=i.pending;r===null?l.next=l:(l.next=r.next,r.next=l),i.pending=l}n!==0&&ng(a,l,n)}}function bs(t,e,a,i){Ye[Ll++]=t,Ye[Ll++]=e,Ye[Ll++]=a,Ye[Ll++]=i,ep|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function ap(t,e,a,i){return bs(t,e,a,i),Yo(t)}function nl(t,e){return bs(t,null,null,e),Yo(t)}function ng(t,e,a){t.lanes|=a;var i=t.alternate;i!==null&&(i.lanes|=a);for(var l=!1,n=t.return;n!==null;)n.childLanes|=a,i=n.alternate,i!==null&&(i.childLanes|=a),n.tag===22&&(t=n.stateNode,t===null||t._visibility&1||(l=!0)),t=n,n=n.return;return t.tag===3?(n=t.stateNode,l&&e!==null&&(l=31-Ce(a),t=n.hiddenUpdates,i=t[l],i===null?t[l]=[e]:i.push(e),e.lane=a|536870912),n):null}function Yo(t){if(50<ur)throw ur=0,Mc=null,Error(x(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ul={};function zv(t,e,a,i){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ae(t,e,a,i){return new zv(t,e,a,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ua(t,e){var a=t.alternate;return a===null?(a=Ae(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function rg(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Eo(t,e,a,i,l,n){var r=0;if(i=t,typeof t=="function")ip(t)&&(r=1);else if(typeof t=="string")r=O1(t,a,ha.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Wu:return t=Ae(31,a,e,l),t.elementType=Wu,t.lanes=n,t;case ql:return Ki(a.children,l,n,e);case zh:r=8,l|=24;break;case Ju:return t=Ae(12,a,e,l|2),t.elementType=Ju,t.lanes=n,t;case Fu:return t=Ae(13,a,e,l),t.elementType=Fu,t.lanes=n,t;case $u:return t=Ae(19,a,e,l),t.elementType=$u,t.lanes=n,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ca:r=10;break t;case Eh:r=9;break t;case Yc:r=11;break t;case Xc:r=14;break t;case Pa:r=16,i=null;break t}r=29,a=Error(x(130,t===null?"null":typeof t,"")),i=null}return e=Ae(r,a,e,l),e.elementType=t,e.type=i,e.lanes=n,e}function Ki(t,e,a,i){return t=Ae(7,t,i,e),t.lanes=a,t}function Eu(t,e,a){return t=Ae(6,t,null,e),t.lanes=a,t}function og(t){var e=Ae(18,null,null,0);return e.stateNode=t,e}function Tu(t,e,a){return e=Ae(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var bf=new WeakMap;function Je(t,e){if(typeof t=="object"&&t!==null){var a=bf.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Wd(e)},bf.set(t,e),e)}return{value:t,source:e,stack:Wd(e)}}var Hl=[],Gl=0,Xo=null,gr=0,Ze=[],Ve=0,vi=null,pa=1,da="";function Da(t,e){Hl[Gl++]=gr,Hl[Gl++]=Xo,Xo=t,gr=e}function sg(t,e,a){Ze[Ve++]=pa,Ze[Ve++]=da,Ze[Ve++]=vi,vi=t;var i=pa;t=da;var l=32-Ce(i)-1;i&=~(1<<l),a+=1;var n=32-Ce(e)+l;if(30<n){var r=l-l%5;n=(i&(1<<r)-1).toString(32),i>>=r,l-=r,pa=1<<32-Ce(e)+l|a<<l|i,da=n+t}else pa=1<<n|a<<l|i,da=t}function lp(t){t.return!==null&&(Da(t,1),sg(t,1,0))}function np(t){for(;t===Xo;)Xo=Hl[--Gl],Hl[Gl]=null,gr=Hl[--Gl],Hl[Gl]=null;for(;t===vi;)vi=Ze[--Ve],Ze[Ve]=null,da=Ze[--Ve],Ze[Ve]=null,pa=Ze[--Ve],Ze[Ve]=null}function ug(t,e){Ze[Ve++]=pa,Ze[Ve++]=da,Ze[Ve++]=vi,pa=e.id,da=e.overflow,vi=t}var ae=null,bt=null,et=!1,pi=null,Fe=!1,pc=Error(x(519));function _i(t){var e=Error(x(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mr(Je(e,t)),pc}function yf(t){var e=t.stateNode,a=t.type,i=t.memoizedProps;switch(e[ee]=t,e[ke]=i,a){case"dialog":I("cancel",e),I("close",e);break;case"iframe":case"object":case"embed":I("load",e);break;case"video":case"audio":for(a=0;a<_r.length;a++)I(_r[a],e);break;case"source":I("error",e);break;case"img":case"image":case"link":I("error",e),I("load",e);break;case"details":I("toggle",e);break;case"input":I("invalid",e),Gh(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":I("invalid",e);break;case"textarea":I("invalid",e),Qh(e,i.value,i.defaultValue,i.children)}a=i.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||i.suppressHydrationWarning===!0||Zm(e.textContent,a)?(i.popover!=null&&(I("beforetoggle",e),I("toggle",e)),i.onScroll!=null&&I("scroll",e),i.onScrollEnd!=null&&I("scrollend",e),i.onClick!=null&&(e.onclick=Ra),e=!0):e=!1,e||_i(t,!0)}function vf(t){for(ae=t.return;ae;)switch(ae.tag){case 5:case 31:case 13:Fe=!1;return;case 27:case 3:Fe=!0;return;default:ae=ae.return}}function zl(t){if(t!==ae)return!1;if(!et)return vf(t),et=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Lc(t.type,t.memoizedProps)),a=!a),a&&bt&&_i(t),vf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));bt=oh(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));bt=oh(t)}else e===27?(e=bt,ki(t.type)?(t=jc,jc=null,bt=t):bt=e):bt=ae?We(t.stateNode.nextSibling):null;return!0}function Wi(){bt=ae=null,et=!1}function Ou(){var t=pi;return t!==null&&(Se===null?Se=t:Se.push.apply(Se,t),pi=null),t}function mr(t){pi===null?pi=[t]:pi.push(t)}var dc=ga(null),rl=null,La=null;function ei(t,e,a){ht(dc,e._currentValue),e._currentValue=a}function Ha(t){t._currentValue=dc.current,Pt(dc)}function fc(t,e,a){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===a)break;t=t.return}}function hc(t,e,a,i){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var n=l.dependencies;if(n!==null){var r=l.child;n=n.firstContext;t:for(;n!==null;){var o=n;n=l;for(var s=0;s<e.length;s++)if(o.context===e[s]){n.lanes|=a,o=n.alternate,o!==null&&(o.lanes|=a),fc(n.return,a,t),i||(r=null);break t}n=o.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(x(341));r.lanes|=a,n=r.alternate,n!==null&&(n.lanes|=a),fc(r,a,t),r=null}else r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===t){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function sn(t,e,a,i){t=null;for(var l=e,n=!1;l!==null;){if(!n){if((l.flags&524288)!==0)n=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(x(387));if(r=r.memoizedProps,r!==null){var o=l.type;Le(l.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(l===Uo.current){if(r=l.alternate,r===null)throw Error(x(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Sr):t=[Sr])}l=l.return}t!==null&&hc(e,t,a,i),e.flags|=262144}function Zo(t){for(t=t.firstContext;t!==null;){if(!Le(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ii(t){rl=t,La=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ie(t){return cg(rl,t)}function po(t,e){return rl===null&&Ii(t),cg(t,e)}function cg(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},La===null){if(t===null)throw Error(x(308));La=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else La=La.next=e;return a}var Ev=typeof AbortController!="undefined"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},Tv=Ft.unstable_scheduleCallback,Ov=Ft.unstable_NormalPriority,jt={$$typeof:Ca,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rp(){return{controller:new Ev,data:new Map,refCount:0}}function Mr(t){t.refCount--,t.refCount===0&&Tv(Ov,function(){t.controller.abort()})}var er=null,gc=0,Wl=0,Xl=null;function qv(t,e){if(er===null){var a=er=[];gc=0,Wl=Mp(),Xl={status:"pending",value:void 0,then:function(i){a.push(i)}}}return gc++,e.then(_f,_f),e}function _f(){if(--gc===0&&er!==null){Xl!==null&&(Xl.status="fulfilled");var t=er;er=null,Wl=0,Xl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Av(t,e){var a=[],i={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var l=0;l<a.length;l++)(0,a[l])(e)},function(l){for(i.status="rejected",i.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),i}var xf=B.S;B.S=function(t,e){km=De(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&qv(t,e),xf!==null&&xf(t,e)};var Ji=ga(null);function op(){var t=Ji.current;return t!==null?t:ft.pooledCache}function To(t,e){e===null?ht(Ji,Ji.current):ht(Ji,e.pool)}function pg(){var t=op();return t===null?null:{parent:jt._currentValue,pool:t}}var un=Error(x(460)),sp=Error(x(474)),ys=Error(x(542)),Vo={then:function(){}};function Sf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function dg(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Ra,Ra),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,kf(t),t;default:if(typeof e.status=="string")e.then(Ra,Ra);else{if(t=ft,t!==null&&100<t.shellSuspendCounter)throw Error(x(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=i}},function(i){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,kf(t),t}throw Fi=e,un}}function Xi(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fi=a,un):a}}var Fi=null;function wf(){if(Fi===null)throw Error(x(459));var t=Fi;return Fi=null,t}function kf(t){if(t===un||t===ys)throw Error(x(483))}var Zl=null,br=0;function fo(t){var e=br;return br+=1,Zl===null&&(Zl=[]),dg(Zl,t,e)}function Bn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ho(t,e){throw e.$$typeof===my?Error(x(525)):(t=Object.prototype.toString.call(e),Error(x(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function fg(t){function e(p,c){if(t){var m=p.deletions;m===null?(p.deletions=[c],p.flags|=16):m.push(c)}}function a(p,c){if(!t)return null;for(;c!==null;)e(p,c),c=c.sibling;return null}function i(p){for(var c=new Map;p!==null;)p.key!==null?c.set(p.key,p):c.set(p.index,p),p=p.sibling;return c}function l(p,c){return p=Ua(p,c),p.index=0,p.sibling=null,p}function n(p,c,m){return p.index=m,t?(m=p.alternate,m!==null?(m=m.index,m<c?(p.flags|=67108866,c):m):(p.flags|=67108866,c)):(p.flags|=1048576,c)}function r(p){return t&&p.alternate===null&&(p.flags|=67108866),p}function o(p,c,m,y){return c===null||c.tag!==6?(c=Eu(m,p.mode,y),c.return=p,c):(c=l(c,m),c.return=p,c)}function s(p,c,m,y){var v=m.type;return v===ql?g(p,c,m.props.children,y,m.key):c!==null&&(c.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Pa&&Xi(v)===c.type)?(c=l(c,m.props),Bn(c,m),c.return=p,c):(c=Eo(m.type,m.key,m.props,null,p.mode,y),Bn(c,m),c.return=p,c)}function u(p,c,m,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=Tu(m,p.mode,y),c.return=p,c):(c=l(c,m.children||[]),c.return=p,c)}function g(p,c,m,y,v){return c===null||c.tag!==7?(c=Ki(m,p.mode,y,v),c.return=p,c):(c=l(c,m),c.return=p,c)}function b(p,c,m){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=Eu(""+c,p.mode,m),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case io:return m=Eo(c.type,c.key,c.props,null,p.mode,m),Bn(m,c),m.return=p,m;case Kn:return c=Tu(c,p.mode,m),c.return=p,c;case Pa:return c=Xi(c),b(p,c,m)}if(Jn(c)||jn(c))return c=Ki(c,p.mode,m,null),c.return=p,c;if(typeof c.then=="function")return b(p,fo(c),m);if(c.$$typeof===Ca)return b(p,po(p,c),m);ho(p,c)}return null}function f(p,c,m,y){var v=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return v!==null?null:o(p,c,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case io:return m.key===v?s(p,c,m,y):null;case Kn:return m.key===v?u(p,c,m,y):null;case Pa:return m=Xi(m),f(p,c,m,y)}if(Jn(m)||jn(m))return v!==null?null:g(p,c,m,y,null);if(typeof m.then=="function")return f(p,c,fo(m),y);if(m.$$typeof===Ca)return f(p,c,po(p,m),y);ho(p,m)}return null}function d(p,c,m,y,v){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return p=p.get(m)||null,o(c,p,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case io:return p=p.get(y.key===null?m:y.key)||null,s(c,p,y,v);case Kn:return p=p.get(y.key===null?m:y.key)||null,u(c,p,y,v);case Pa:return y=Xi(y),d(p,c,m,y,v)}if(Jn(y)||jn(y))return p=p.get(m)||null,g(c,p,y,v,null);if(typeof y.then=="function")return d(p,c,m,fo(y),v);if(y.$$typeof===Ca)return d(p,c,m,po(c,y),v);ho(c,y)}return null}function w(p,c,m,y){for(var v=null,T=null,E=c,M=c=0,A=null;E!==null&&M<m.length;M++){E.index>M?(A=E,E=null):A=E.sibling;var C=f(p,E,m[M],y);if(C===null){E===null&&(E=A);break}t&&E&&C.alternate===null&&e(p,E),c=n(C,c,M),T===null?v=C:T.sibling=C,T=C,E=A}if(M===m.length)return a(p,E),et&&Da(p,M),v;if(E===null){for(;M<m.length;M++)E=b(p,m[M],y),E!==null&&(c=n(E,c,M),T===null?v=E:T.sibling=E,T=E);return et&&Da(p,M),v}for(E=i(E);M<m.length;M++)A=d(E,p,M,m[M],y),A!==null&&(t&&A.alternate!==null&&E.delete(A.key===null?M:A.key),c=n(A,c,M),T===null?v=A:T.sibling=A,T=A);return t&&E.forEach(function(j){return e(p,j)}),et&&Da(p,M),v}function z(p,c,m,y){if(m==null)throw Error(x(151));for(var v=null,T=null,E=c,M=c=0,A=null,C=m.next();E!==null&&!C.done;M++,C=m.next()){E.index>M?(A=E,E=null):A=E.sibling;var j=f(p,E,C.value,y);if(j===null){E===null&&(E=A);break}t&&E&&j.alternate===null&&e(p,E),c=n(j,c,M),T===null?v=j:T.sibling=j,T=j,E=A}if(C.done)return a(p,E),et&&Da(p,M),v;if(E===null){for(;!C.done;M++,C=m.next())C=b(p,C.value,y),C!==null&&(c=n(C,c,M),T===null?v=C:T.sibling=C,T=C);return et&&Da(p,M),v}for(E=i(E);!C.done;M++,C=m.next())C=d(E,p,M,C.value,y),C!==null&&(t&&C.alternate!==null&&E.delete(C.key===null?M:C.key),c=n(C,c,M),T===null?v=C:T.sibling=C,T=C);return t&&E.forEach(function(Rt){return e(p,Rt)}),et&&Da(p,M),v}function N(p,c,m,y){if(typeof m=="object"&&m!==null&&m.type===ql&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case io:t:{for(var v=m.key;c!==null;){if(c.key===v){if(v=m.type,v===ql){if(c.tag===7){a(p,c.sibling),y=l(c,m.props.children),y.return=p,p=y;break t}}else if(c.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Pa&&Xi(v)===c.type){a(p,c.sibling),y=l(c,m.props),Bn(y,m),y.return=p,p=y;break t}a(p,c);break}else e(p,c);c=c.sibling}m.type===ql?(y=Ki(m.props.children,p.mode,y,m.key),y.return=p,p=y):(y=Eo(m.type,m.key,m.props,null,p.mode,y),Bn(y,m),y.return=p,p=y)}return r(p);case Kn:t:{for(v=m.key;c!==null;){if(c.key===v)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){a(p,c.sibling),y=l(c,m.children||[]),y.return=p,p=y;break t}else{a(p,c);break}else e(p,c);c=c.sibling}y=Tu(m,p.mode,y),y.return=p,p=y}return r(p);case Pa:return m=Xi(m),N(p,c,m,y)}if(Jn(m))return w(p,c,m,y);if(jn(m)){if(v=jn(m),typeof v!="function")throw Error(x(150));return m=v.call(m),z(p,c,m,y)}if(typeof m.then=="function")return N(p,c,fo(m),y);if(m.$$typeof===Ca)return N(p,c,po(p,m),y);ho(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,c!==null&&c.tag===6?(a(p,c.sibling),y=l(c,m),y.return=p,p=y):(a(p,c),y=Eu(m,p.mode,y),y.return=p,p=y),r(p)):a(p,c)}return function(p,c,m,y){try{br=0;var v=N(p,c,m,y);return Zl=null,v}catch(E){if(E===un||E===ys)throw E;var T=Ae(29,E,null,p.mode);return T.lanes=y,T.return=p,T}}}var Pi=fg(!0),hg=fg(!1),ti=!1;function up(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function di(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function fi(t,e,a){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(nt&2)!==0){var l=i.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),i.pending=e,e=Yo(t),ng(t,null,a),e}return bs(t,i,e,a),Yo(t)}function ar(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,a|=i,e.lanes=a,Dh(t,a)}}function qu(t,e){var a=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,a===i)){var l=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};n===null?l=n=r:n=n.next=r,a=a.next}while(a!==null);n===null?l=n=e:n=n.next=e}else l=n=e;a={baseState:i.baseState,firstBaseUpdate:l,lastBaseUpdate:n,shared:i.shared,callbacks:i.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var bc=!1;function ir(){if(bc){var t=Xl;if(t!==null)throw t}}function lr(t,e,a,i){bc=!1;var l=t.updateQueue;ti=!1;var n=l.firstBaseUpdate,r=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var s=o,u=s.next;s.next=null,r===null?n=u:r.next=u,r=s;var g=t.alternate;g!==null&&(g=g.updateQueue,o=g.lastBaseUpdate,o!==r&&(o===null?g.firstBaseUpdate=u:o.next=u,g.lastBaseUpdate=s))}if(n!==null){var b=l.baseState;r=0,g=u=s=null,o=n;do{var f=o.lane&-536870913,d=f!==o.lane;if(d?(tt&f)===f:(i&f)===f){f!==0&&f===Wl&&(bc=!0),g!==null&&(g=g.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var w=t,z=o;f=e;var N=a;switch(z.tag){case 1:if(w=z.payload,typeof w=="function"){b=w.call(N,b,f);break t}b=w;break t;case 3:w.flags=w.flags&-65537|128;case 0:if(w=z.payload,f=typeof w=="function"?w.call(N,b,f):w,f==null)break t;b=yt({},b,f);break t;case 2:ti=!0}}f=o.callback,f!==null&&(t.flags|=64,d&&(t.flags|=8192),d=l.callbacks,d===null?l.callbacks=[f]:d.push(f))}else d={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},g===null?(u=g=d,s=b):g=g.next=d,r|=f;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;d=o,o=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);g===null&&(s=b),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=g,n===null&&(l.shared.lanes=0),Si|=r,t.lanes=r,t.memoizedState=b}}function gg(t,e){if(typeof t!="function")throw Error(x(191,t));t.call(e)}function mg(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)gg(a[t],e)}var Il=ga(null),Ko=ga(0);function zf(t,e){t=Xa,ht(Ko,t),ht(Il,e),Xa=t|e.baseLanes}function yc(){ht(Ko,Xa),ht(Il,Il.current)}function cp(){Xa=Ko.current,Pt(Il),Pt(Ko)}var Ue=ga(null),$e=null;function ai(t){var e=t.alternate;ht(Mt,Mt.current&1),ht(Ue,t),$e===null&&(e===null||Il.current!==null||e.memoizedState!==null)&&($e=t)}function vc(t){ht(Mt,Mt.current),ht(Ue,t),$e===null&&($e=t)}function bg(t){t.tag===22?(ht(Mt,Mt.current),ht(Ue,t),$e===null&&($e=t)):ii(t)}function ii(){ht(Mt,Mt.current),ht(Ue,Ue.current)}function qe(t){Pt(Ue),$e===t&&($e=null),Pt(Mt)}var Mt=ga(0);function Jo(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Hc(a)||Gc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qa=0,V=null,dt=null,Ht=null,Fo=!1,Vl=!1,tl=!1,$o=0,yr=0,Kl=null,Mv=0;function Tt(){throw Error(x(321))}function pp(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Le(t[a],e[a]))return!1;return!0}function dp(t,e,a,i,l,n){return Qa=n,V=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,B.H=t===null||t.memoizedState===null?Jg:wp,tl=!1,n=a(i,l),tl=!1,Vl&&(n=vg(e,a,i,l)),yg(t),n}function yg(t){B.H=vr;var e=dt!==null&&dt.next!==null;if(Qa=0,Ht=dt=V=null,Fo=!1,yr=0,Kl=null,e)throw Error(x(300));t===null||Qt||(t=t.dependencies,t!==null&&Zo(t)&&(Qt=!0))}function vg(t,e,a,i){V=t;var l=0;do{if(Vl&&(Kl=null),yr=0,Vl=!1,25<=l)throw Error(x(301));if(l+=1,Ht=dt=null,t.updateQueue!=null){var n=t.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}B.H=Fg,n=e(a,i)}while(Vl);return n}function Dv(){var t=B.H,e=t.useState()[0];return e=typeof e.then=="function"?Dr(e):e,t=t.useState()[0],(dt!==null?dt.memoizedState:null)!==t&&(V.flags|=1024),e}function fp(){var t=$o!==0;return $o=0,t}function hp(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function gp(t){if(Fo){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Fo=!1}Qa=0,Ht=dt=V=null,Vl=!1,yr=$o=0,Kl=null}function fe(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?V.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function Dt(){if(dt===null){var t=V.alternate;t=t!==null?t.memoizedState:null}else t=dt.next;var e=Ht===null?V.memoizedState:Ht.next;if(e!==null)Ht=e,dt=t;else{if(t===null)throw V.alternate===null?Error(x(467)):Error(x(310));dt=t,t={memoizedState:dt.memoizedState,baseState:dt.baseState,baseQueue:dt.baseQueue,queue:dt.queue,next:null},Ht===null?V.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function vs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Dr(t){var e=yr;return yr+=1,Kl===null&&(Kl=[]),t=dg(Kl,t,e),e=V,(Ht===null?e.memoizedState:Ht.next)===null&&(e=e.alternate,B.H=e===null||e.memoizedState===null?Jg:wp),t}function _s(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Dr(t);if(t.$$typeof===Ca)return ie(t)}throw Error(x(438,String(t)))}function mp(t){var e=null,a=V.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var i=V.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=vs(),V.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),i=0;i<t;i++)a[i]=by;return e.index++,a}function Ba(t,e){return typeof e=="function"?e(t):e}function Oo(t){var e=Dt();return bp(e,dt,t)}function bp(t,e,a){var i=t.queue;if(i===null)throw Error(x(311));i.lastRenderedReducer=a;var l=t.baseQueue,n=i.pending;if(n!==null){if(l!==null){var r=l.next;l.next=n.next,n.next=r}e.baseQueue=l=n,i.pending=null}if(n=t.baseState,l===null)t.memoizedState=n;else{e=l.next;var o=r=null,s=null,u=e,g=!1;do{var b=u.lane&-536870913;if(b!==u.lane?(tt&b)===b:(Qa&b)===b){var f=u.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),b===Wl&&(g=!0);else if((Qa&f)===f){u=u.next,f===Wl&&(g=!0);continue}else b={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=b,r=n):s=s.next=b,V.lanes|=f,Si|=f;b=u.action,tl&&a(n,b),n=u.hasEagerState?u.eagerState:a(n,b)}else f={lane:b,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=f,r=n):s=s.next=f,V.lanes|=b,Si|=b;u=u.next}while(u!==null&&u!==e);if(s===null?r=n:s.next=o,!Le(n,t.memoizedState)&&(Qt=!0,g&&(a=Xl,a!==null)))throw a;t.memoizedState=n,t.baseState=r,t.baseQueue=s,i.lastRenderedState=n}return l===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Au(t){var e=Dt(),a=e.queue;if(a===null)throw Error(x(311));a.lastRenderedReducer=t;var i=a.dispatch,l=a.pending,n=e.memoizedState;if(l!==null){a.pending=null;var r=l=l.next;do n=t(n,r.action),r=r.next;while(r!==l);Le(n,e.memoizedState)||(Qt=!0),e.memoizedState=n,e.baseQueue===null&&(e.baseState=n),a.lastRenderedState=n}return[n,i]}function _g(t,e,a){var i=V,l=Dt(),n=et;if(n){if(a===void 0)throw Error(x(407));a=a()}else a=e();var r=!Le((dt||l).memoizedState,a);if(r&&(l.memoizedState=a,Qt=!0),l=l.queue,yp(wg.bind(null,i,l,t),[t]),l.getSnapshot!==e||r||Ht!==null&&Ht.memoizedState.tag&1){if(i.flags|=2048,Pl(9,{destroy:void 0},Sg.bind(null,i,l,a,e),null),ft===null)throw Error(x(349));n||(Qa&127)!==0||xg(i,e,a)}return a}function xg(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=V.updateQueue,e===null?(e=vs(),V.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Sg(t,e,a,i){e.value=a,e.getSnapshot=i,kg(e)&&zg(t)}function wg(t,e,a){return a(function(){kg(e)&&zg(t)})}function kg(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Le(t,a)}catch{return!0}}function zg(t){var e=nl(t,2);e!==null&&we(e,t,2)}function _c(t){var e=fe();if(typeof t=="function"){var a=t;if(t=a(),tl){ni(!0);try{a()}finally{ni(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:t},e}function Eg(t,e,a,i){return t.baseState=a,bp(t,dt,typeof i=="function"?i:Ba)}function Nv(t,e,a,i,l){if(Ss(t))throw Error(x(485));if(t=e.action,t!==null){var n={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){n.listeners.push(r)}};B.T!==null?a(!0):n.isTransition=!1,i(n),a=e.pending,a===null?(n.next=e.pending=n,Tg(e,n)):(n.next=a.next,e.pending=a.next=n)}}function Tg(t,e){var a=e.action,i=e.payload,l=t.state;if(e.isTransition){var n=B.T,r={};B.T=r;try{var o=a(l,i),s=B.S;s!==null&&s(r,o),Ef(t,e,o)}catch(u){xc(t,e,u)}finally{n!==null&&r.types!==null&&(n.types=r.types),B.T=n}}else try{n=a(l,i),Ef(t,e,n)}catch(u){xc(t,e,u)}}function Ef(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(i){Tf(t,e,i)},function(i){return xc(t,e,i)}):Tf(t,e,a)}function Tf(t,e,a){e.status="fulfilled",e.value=a,Og(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Tg(t,a)))}function xc(t,e,a){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=a,Og(e),e=e.next;while(e!==i)}t.action=null}function Og(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function qg(t,e){return e}function Of(t,e){if(et){var a=ft.formState;if(a!==null){t:{var i=V;if(et){if(bt){e:{for(var l=bt,n=Fe;l.nodeType!==8;){if(!n){l=null;break e}if(l=We(l.nextSibling),l===null){l=null;break e}}n=l.data,l=n==="F!"||n==="F"?l:null}if(l){bt=We(l.nextSibling),i=l.data==="F!";break t}}_i(i)}i=!1}i&&(e=a[0])}}return a=fe(),a.memoizedState=a.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qg,lastRenderedState:e},a.queue=i,a=Zg.bind(null,V,i),i.dispatch=a,i=_c(!1),n=Sp.bind(null,V,!1,i.queue),i=fe(),l={state:e,dispatch:null,action:t,pending:null},i.queue=l,a=Nv.bind(null,V,l,n,a),l.dispatch=a,i.memoizedState=t,[e,a,!1]}function qf(t){var e=Dt();return Ag(e,dt,t)}function Ag(t,e,a){if(e=bp(t,e,qg)[0],t=Oo(Ba)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Dr(e)}catch(r){throw r===un?ys:r}else i=e;e=Dt();var l=e.queue,n=l.dispatch;return a!==e.memoizedState&&(V.flags|=2048,Pl(9,{destroy:void 0},Cv.bind(null,l,a),null)),[i,n,t]}function Cv(t,e){t.action=e}function Af(t){var e=Dt(),a=dt;if(a!==null)return Ag(e,a,t);Dt(),e=e.memoizedState,a=Dt();var i=a.queue.dispatch;return a.memoizedState=t,[e,i,!1]}function Pl(t,e,a,i){return t={tag:t,create:a,deps:i,inst:e,next:null},e=V.updateQueue,e===null&&(e=vs(),V.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(i=a.next,a.next=t,t.next=i,e.lastEffect=t),t}function Mg(){return Dt().memoizedState}function qo(t,e,a,i){var l=fe();V.flags|=t,l.memoizedState=Pl(1|e,{destroy:void 0},a,i===void 0?null:i)}function xs(t,e,a,i){var l=Dt();i=i===void 0?null:i;var n=l.memoizedState.inst;dt!==null&&i!==null&&pp(i,dt.memoizedState.deps)?l.memoizedState=Pl(e,n,a,i):(V.flags|=t,l.memoizedState=Pl(1|e,n,a,i))}function Mf(t,e){qo(8390656,8,t,e)}function yp(t,e){xs(2048,8,t,e)}function Rv(t){V.flags|=4;var e=V.updateQueue;if(e===null)e=vs(),V.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Dg(t){var e=Dt().memoizedState;return Rv({ref:e,nextImpl:t}),function(){if((nt&2)!==0)throw Error(x(440));return e.impl.apply(void 0,arguments)}}function Ng(t,e){return xs(4,2,t,e)}function Cg(t,e){return xs(4,4,t,e)}function Rg(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Lg(t,e,a){a=a!=null?a.concat([t]):null,xs(4,4,Rg.bind(null,e,t),a)}function vp(){}function Ug(t,e){var a=Dt();e=e===void 0?null:e;var i=a.memoizedState;return e!==null&&pp(e,i[1])?i[0]:(a.memoizedState=[t,e],t)}function Hg(t,e){var a=Dt();e=e===void 0?null:e;var i=a.memoizedState;if(e!==null&&pp(e,i[1]))return i[0];if(i=t(),tl){ni(!0);try{t()}finally{ni(!1)}}return a.memoizedState=[i,e],i}function _p(t,e,a){return a===void 0||(Qa&1073741824)!==0&&(tt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Em(),V.lanes|=t,Si|=t,a)}function Gg(t,e,a,i){return Le(a,e)?a:Il.current!==null?(t=_p(t,a,i),Le(t,e)||(Qt=!0),t):(Qa&42)===0||(Qa&1073741824)!==0&&(tt&261930)===0?(Qt=!0,t.memoizedState=a):(t=Em(),V.lanes|=t,Si|=t,e)}function jg(t,e,a,i,l){var n=rt.p;rt.p=n!==0&&8>n?n:8;var r=B.T,o={};B.T=o,Sp(t,!1,e,a);try{var s=l(),u=B.S;if(u!==null&&u(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=Av(s,i);nr(t,e,g,Re(t))}else nr(t,e,i,Re(t))}catch(b){nr(t,e,{then:function(){},status:"rejected",reason:b},Re())}finally{rt.p=n,r!==null&&o.types!==null&&(r.types=o.types),B.T=r}}function Lv(){}function Sc(t,e,a,i){if(t.tag!==5)throw Error(x(476));var l=Qg(t).queue;jg(t,l,e,Vi,a===null?Lv:function(){return Bg(t),a(i)})}function Qg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Vi,baseState:Vi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:Vi},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Bg(t){var e=Qg(t);e.next===null&&(e=t.alternate.memoizedState),nr(t,e.next.queue,{},Re())}function xp(){return ie(Sr)}function Yg(){return Dt().memoizedState}function Xg(){return Dt().memoizedState}function Uv(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Re();t=di(a);var i=fi(e,t,a);i!==null&&(we(i,e,a),ar(i,e,a)),e={cache:rp()},t.payload=e;return}e=e.return}}function Hv(t,e,a){var i=Re();a={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ss(t)?Vg(e,a):(a=ap(t,e,a,i),a!==null&&(we(a,t,i),Kg(a,e,i)))}function Zg(t,e,a){var i=Re();nr(t,e,a,i)}function nr(t,e,a,i){var l={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ss(t))Vg(e,l);else{var n=t.alternate;if(t.lanes===0&&(n===null||n.lanes===0)&&(n=e.lastRenderedReducer,n!==null))try{var r=e.lastRenderedState,o=n(r,a);if(l.hasEagerState=!0,l.eagerState=o,Le(o,r))return bs(t,e,l,0),ft===null&&ms(),!1}catch{}if(a=ap(t,e,l,i),a!==null)return we(a,t,i),Kg(a,e,i),!0}return!1}function Sp(t,e,a,i){if(i={lane:2,revertLane:Mp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Ss(t)){if(e)throw Error(x(479))}else e=ap(t,a,i,2),e!==null&&we(e,t,2)}function Ss(t){var e=t.alternate;return t===V||e!==null&&e===V}function Vg(t,e){Vl=Fo=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Kg(t,e,a){if((a&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,a|=i,e.lanes=a,Dh(t,a)}}var vr={readContext:ie,use:_s,useCallback:Tt,useContext:Tt,useEffect:Tt,useImperativeHandle:Tt,useLayoutEffect:Tt,useInsertionEffect:Tt,useMemo:Tt,useReducer:Tt,useRef:Tt,useState:Tt,useDebugValue:Tt,useDeferredValue:Tt,useTransition:Tt,useSyncExternalStore:Tt,useId:Tt,useHostTransitionStatus:Tt,useFormState:Tt,useActionState:Tt,useOptimistic:Tt,useMemoCache:Tt,useCacheRefresh:Tt};vr.useEffectEvent=Tt;var Jg={readContext:ie,use:_s,useCallback:function(t,e){return fe().memoizedState=[t,e===void 0?null:e],t},useContext:ie,useEffect:Mf,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,qo(4194308,4,Rg.bind(null,e,t),a)},useLayoutEffect:function(t,e){return qo(4194308,4,t,e)},useInsertionEffect:function(t,e){qo(4,2,t,e)},useMemo:function(t,e){var a=fe();e=e===void 0?null:e;var i=t();if(tl){ni(!0);try{t()}finally{ni(!1)}}return a.memoizedState=[i,e],i},useReducer:function(t,e,a){var i=fe();if(a!==void 0){var l=a(e);if(tl){ni(!0);try{a(e)}finally{ni(!1)}}}else l=e;return i.memoizedState=i.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},i.queue=t,t=t.dispatch=Hv.bind(null,V,t),[i.memoizedState,t]},useRef:function(t){var e=fe();return t={current:t},e.memoizedState=t},useState:function(t){t=_c(t);var e=t.queue,a=Zg.bind(null,V,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:vp,useDeferredValue:function(t,e){var a=fe();return _p(a,t,e)},useTransition:function(){var t=_c(!1);return t=jg.bind(null,V,t.queue,!0,!1),fe().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var i=V,l=fe();if(et){if(a===void 0)throw Error(x(407));a=a()}else{if(a=e(),ft===null)throw Error(x(349));(tt&127)!==0||xg(i,e,a)}l.memoizedState=a;var n={value:a,getSnapshot:e};return l.queue=n,Mf(wg.bind(null,i,n,t),[t]),i.flags|=2048,Pl(9,{destroy:void 0},Sg.bind(null,i,n,a,e),null),a},useId:function(){var t=fe(),e=ft.identifierPrefix;if(et){var a=da,i=pa;a=(i&~(1<<32-Ce(i)-1)).toString(32)+a,e="_"+e+"R_"+a,a=$o++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=Mv++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:xp,useFormState:Of,useActionState:Of,useOptimistic:function(t){var e=fe();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Sp.bind(null,V,!0,a),a.dispatch=e,[t,e]},useMemoCache:mp,useCacheRefresh:function(){return fe().memoizedState=Uv.bind(null,V)},useEffectEvent:function(t){var e=fe(),a={impl:t};return e.memoizedState=a,function(){if((nt&2)!==0)throw Error(x(440));return a.impl.apply(void 0,arguments)}}},wp={readContext:ie,use:_s,useCallback:Ug,useContext:ie,useEffect:yp,useImperativeHandle:Lg,useInsertionEffect:Ng,useLayoutEffect:Cg,useMemo:Hg,useReducer:Oo,useRef:Mg,useState:function(){return Oo(Ba)},useDebugValue:vp,useDeferredValue:function(t,e){var a=Dt();return Gg(a,dt.memoizedState,t,e)},useTransition:function(){var t=Oo(Ba)[0],e=Dt().memoizedState;return[typeof t=="boolean"?t:Dr(t),e]},useSyncExternalStore:_g,useId:Yg,useHostTransitionStatus:xp,useFormState:qf,useActionState:qf,useOptimistic:function(t,e){var a=Dt();return Eg(a,dt,t,e)},useMemoCache:mp,useCacheRefresh:Xg};wp.useEffectEvent=Dg;var Fg={readContext:ie,use:_s,useCallback:Ug,useContext:ie,useEffect:yp,useImperativeHandle:Lg,useInsertionEffect:Ng,useLayoutEffect:Cg,useMemo:Hg,useReducer:Au,useRef:Mg,useState:function(){return Au(Ba)},useDebugValue:vp,useDeferredValue:function(t,e){var a=Dt();return dt===null?_p(a,t,e):Gg(a,dt.memoizedState,t,e)},useTransition:function(){var t=Au(Ba)[0],e=Dt().memoizedState;return[typeof t=="boolean"?t:Dr(t),e]},useSyncExternalStore:_g,useId:Yg,useHostTransitionStatus:xp,useFormState:Af,useActionState:Af,useOptimistic:function(t,e){var a=Dt();return dt!==null?Eg(a,dt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:mp,useCacheRefresh:Xg};Fg.useEffectEvent=Dg;function Mu(t,e,a,i){e=t.memoizedState,a=a(i,e),a=a==null?e:yt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var wc={enqueueSetState:function(t,e,a){t=t._reactInternals;var i=Re(),l=di(i);l.payload=e,a!=null&&(l.callback=a),e=fi(t,l,i),e!==null&&(we(e,t,i),ar(e,t,i))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var i=Re(),l=di(i);l.tag=1,l.payload=e,a!=null&&(l.callback=a),e=fi(t,l,i),e!==null&&(we(e,t,i),ar(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Re(),i=di(a);i.tag=2,e!=null&&(i.callback=e),e=fi(t,i,a),e!==null&&(we(e,t,a),ar(e,t,a))}};function Df(t,e,a,i,l,n,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,n,r):e.prototype&&e.prototype.isPureReactComponent?!hr(a,i)||!hr(l,n):!0}function Nf(t,e,a,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,i),e.state!==t&&wc.enqueueReplaceState(e,e.state,null)}function el(t,e){var a=e;if("ref"in e){a={};for(var i in e)i!=="ref"&&(a[i]=e[i])}if(t=t.defaultProps){a===e&&(a=yt({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function $g(t){Bo(t)}function Wg(t){console.error(t)}function Ig(t){Bo(t)}function Wo(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Cf(t,e,a){try{var i=t.onCaughtError;i(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kc(t,e,a){return a=di(a),a.tag=3,a.payload={element:null},a.callback=function(){Wo(t,e)},a}function Pg(t){return t=di(t),t.tag=3,t}function tm(t,e,a,i){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var n=i.value;t.payload=function(){return l(n)},t.callback=function(){Cf(e,a,i)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Cf(e,a,i),typeof l!="function"&&(hi===null?hi=new Set([this]):hi.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Gv(t,e,a,i,l){if(a.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=a.alternate,e!==null&&sn(e,a,l,!0),a=Ue.current,a!==null){switch(a.tag){case 31:case 13:return $e===null?as():a.alternate===null&&Ot===0&&(Ot=3),a.flags&=-257,a.flags|=65536,a.lanes=l,i===Vo?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([i]):e.add(i),Bu(t,i,l)),!1;case 22:return a.flags|=65536,i===Vo?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([i]):a.add(i)),Bu(t,i,l)),!1}throw Error(x(435,a.tag))}return Bu(t,i,l),as(),!1}if(et)return e=Ue.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,i!==pc&&(t=Error(x(422),{cause:i}),mr(Je(t,a)))):(i!==pc&&(e=Error(x(423),{cause:i}),mr(Je(e,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,i=Je(i,a),l=kc(t.stateNode,i,l),qu(t,l),Ot!==4&&(Ot=2)),!1;var n=Error(x(520),{cause:i});if(n=Je(n,a),sr===null?sr=[n]:sr.push(n),Ot!==4&&(Ot=2),e===null)return!0;i=Je(i,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=kc(a.stateNode,i,t),qu(a,t),!1;case 1:if(e=a.type,n=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(hi===null||!hi.has(n))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Pg(l),tm(l,t,a,i),qu(a,l),!1}a=a.return}while(a!==null);return!1}var kp=Error(x(461)),Qt=!1;function te(t,e,a,i){e.child=t===null?hg(e,null,a,i):Pi(e,t.child,a,i)}function Rf(t,e,a,i,l){a=a.render;var n=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ii(e),i=dp(t,e,a,r,n,l),o=fp(),t!==null&&!Qt?(hp(t,e,l),Ya(t,e,l)):(et&&o&&lp(e),e.flags|=1,te(t,e,i,l),e.child)}function Lf(t,e,a,i,l){if(t===null){var n=a.type;return typeof n=="function"&&!ip(n)&&n.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=n,em(t,e,n,i,l)):(t=Eo(a.type,null,i,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(n=t.child,!zp(t,l)){var r=n.memoizedProps;if(a=a.compare,a=a!==null?a:hr,a(r,i)&&t.ref===e.ref)return Ya(t,e,l)}return e.flags|=1,t=Ua(n,i),t.ref=e.ref,t.return=e,e.child=t}function em(t,e,a,i,l){if(t!==null){var n=t.memoizedProps;if(hr(n,i)&&t.ref===e.ref)if(Qt=!1,e.pendingProps=i=n,zp(t,l))(t.flags&131072)!==0&&(Qt=!0);else return e.lanes=t.lanes,Ya(t,e,l)}return zc(t,e,a,i,l)}function am(t,e,a,i){var l=i.children,n=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(n=n!==null?n.baseLanes|a:a,t!==null){for(i=e.child=t.child,l=0;i!==null;)l=l|i.lanes|i.childLanes,i=i.sibling;i=l&~n}else i=0,e.child=null;return Uf(t,e,n,a,i)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&To(e,n!==null?n.cachePool:null),n!==null?zf(e,n):yc(),bg(e);else return i=e.lanes=536870912,Uf(t,e,n!==null?n.baseLanes|a:a,a,i)}else n!==null?(To(e,n.cachePool),zf(e,n),ii(e),e.memoizedState=null):(t!==null&&To(e,null),yc(),ii(e));return te(t,e,l,a),e.child}function $n(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Uf(t,e,a,i,l){var n=op();return n=n===null?null:{parent:jt._currentValue,pool:n},e.memoizedState={baseLanes:a,cachePool:n},t!==null&&To(e,null),yc(),bg(e),t!==null&&sn(t,e,i,!0),e.childLanes=l,null}function Ao(t,e){return e=Io({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Hf(t,e,a){return Pi(e,t.child,null,a),t=Ao(e,e.pendingProps),t.flags|=2,qe(e),e.memoizedState=null,t}function jv(t,e,a){var i=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(et){if(i.mode==="hidden")return t=Ao(e,i),e.lanes=536870912,$n(null,t);if(vc(e),(t=bt)?(t=Jm(t,Fe),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:vi!==null?{id:pa,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=e,e.child=a,ae=e,bt=null)):t=null,t===null)throw _i(e);return e.lanes=536870912,null}return Ao(e,i)}var n=t.memoizedState;if(n!==null){var r=n.dehydrated;if(vc(e),l)if(e.flags&256)e.flags&=-257,e=Hf(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(x(558));else if(Qt||sn(t,e,a,!1),l=(a&t.childLanes)!==0,Qt||l){if(i=ft,i!==null&&(r=Nh(i,a),r!==0&&r!==n.retryLane))throw n.retryLane=r,nl(t,r),we(i,t,r),kp;as(),e=Hf(t,e,a)}else t=n.treeContext,bt=We(r.nextSibling),ae=e,et=!0,pi=null,Fe=!1,t!==null&&ug(e,t),e=Ao(e,i),e.flags|=4096;return e}return t=Ua(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Mo(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(x(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function zc(t,e,a,i,l){return Ii(e),a=dp(t,e,a,i,void 0,l),i=fp(),t!==null&&!Qt?(hp(t,e,l),Ya(t,e,l)):(et&&i&&lp(e),e.flags|=1,te(t,e,a,l),e.child)}function Gf(t,e,a,i,l,n){return Ii(e),e.updateQueue=null,a=vg(e,i,a,l),yg(t),i=fp(),t!==null&&!Qt?(hp(t,e,n),Ya(t,e,n)):(et&&i&&lp(e),e.flags|=1,te(t,e,a,n),e.child)}function jf(t,e,a,i,l){if(Ii(e),e.stateNode===null){var n=Ul,r=a.contextType;typeof r=="object"&&r!==null&&(n=ie(r)),n=new a(i,n),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=wc,e.stateNode=n,n._reactInternals=e,n=e.stateNode,n.props=i,n.state=e.memoizedState,n.refs={},up(e),r=a.contextType,n.context=typeof r=="object"&&r!==null?ie(r):Ul,n.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Mu(e,a,r,i),n.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(r=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),r!==n.state&&wc.enqueueReplaceState(n,n.state,null),lr(e,i,n,l),ir(),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){n=e.stateNode;var o=e.memoizedProps,s=el(a,o);n.props=s;var u=n.context,g=a.contextType;r=Ul,typeof g=="object"&&g!==null&&(r=ie(g));var b=a.getDerivedStateFromProps;g=typeof b=="function"||typeof n.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,g||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(o||u!==r)&&Nf(e,n,i,r),ti=!1;var f=e.memoizedState;n.state=f,lr(e,i,n,l),ir(),u=e.memoizedState,o||f!==u||ti?(typeof b=="function"&&(Mu(e,a,b,i),u=e.memoizedState),(s=ti||Df(e,a,s,i,f,u,r))?(g||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(e.flags|=4194308)):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=u),n.props=i,n.state=u,n.context=r,i=s):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{n=e.stateNode,mc(t,e),r=e.memoizedProps,g=el(a,r),n.props=g,b=e.pendingProps,f=n.context,u=a.contextType,s=Ul,typeof u=="object"&&u!==null&&(s=ie(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(r!==b||f!==s)&&Nf(e,n,i,s),ti=!1,f=e.memoizedState,n.state=f,lr(e,i,n,l),ir();var d=e.memoizedState;r!==b||f!==d||ti||t!==null&&t.dependencies!==null&&Zo(t.dependencies)?(typeof o=="function"&&(Mu(e,a,o,i),d=e.memoizedState),(g=ti||Df(e,a,g,i,f,d,s)||t!==null&&t.dependencies!==null&&Zo(t.dependencies))?(u||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(i,d,s),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(i,d,s)),typeof n.componentDidUpdate=="function"&&(e.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof n.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=d),n.props=i,n.state=d,n.context=s,i=g):(typeof n.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return n=i,Mo(t,e),i=(e.flags&128)!==0,n||i?(n=e.stateNode,a=i&&typeof a.getDerivedStateFromError!="function"?null:n.render(),e.flags|=1,t!==null&&i?(e.child=Pi(e,t.child,null,l),e.child=Pi(e,null,a,l)):te(t,e,a,l),e.memoizedState=n.state,t=e.child):t=Ya(t,e,l),t}function Qf(t,e,a,i){return Wi(),e.flags|=256,te(t,e,a,i),e.child}var Du={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nu(t){return{baseLanes:t,cachePool:pg()}}function Cu(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Me),t}function im(t,e,a){var i=e.pendingProps,l=!1,n=(e.flags&128)!==0,r;if((r=n)||(r=t!==null&&t.memoizedState===null?!1:(Mt.current&2)!==0),r&&(l=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(et){if(l?ai(e):ii(e),(t=bt)?(t=Jm(t,Fe),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:vi!==null?{id:pa,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=e,e.child=a,ae=e,bt=null)):t=null,t===null)throw _i(e);return Gc(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;return i=i.fallback,l?(ii(e),l=e.mode,o=Io({mode:"hidden",children:o},l),i=Ki(i,l,a,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Nu(a),i.childLanes=Cu(t,r,a),e.memoizedState=Du,$n(null,i)):(ai(e),Ec(e,o))}var s=t.memoizedState;if(s!==null&&(o=s.dehydrated,o!==null)){if(n)e.flags&256?(ai(e),e.flags&=-257,e=Ru(t,e,a)):e.memoizedState!==null?(ii(e),e.child=t.child,e.flags|=128,e=null):(ii(e),o=i.fallback,l=e.mode,i=Io({mode:"visible",children:i.children},l),o=Ki(o,l,a,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,Pi(e,t.child,null,a),i=e.child,i.memoizedState=Nu(a),i.childLanes=Cu(t,r,a),e.memoizedState=Du,e=$n(null,i));else if(ai(e),Gc(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,i=Error(x(419)),i.stack="",i.digest=r,mr({value:i,source:null,stack:null}),e=Ru(t,e,a)}else if(Qt||sn(t,e,a,!1),r=(a&t.childLanes)!==0,Qt||r){if(r=ft,r!==null&&(i=Nh(r,a),i!==0&&i!==s.retryLane))throw s.retryLane=i,nl(t,i),we(r,t,i),kp;Hc(o)||as(),e=Ru(t,e,a)}else Hc(o)?(e.flags|=192,e.child=t.child,e=null):(t=s.treeContext,bt=We(o.nextSibling),ae=e,et=!0,pi=null,Fe=!1,t!==null&&ug(e,t),e=Ec(e,i.children),e.flags|=4096);return e}return l?(ii(e),o=i.fallback,l=e.mode,s=t.child,u=s.sibling,i=Ua(s,{mode:"hidden",children:i.children}),i.subtreeFlags=s.subtreeFlags&65011712,u!==null?o=Ua(u,o):(o=Ki(o,l,a,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,$n(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Nu(a):(l=o.cachePool,l!==null?(s=jt._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=pg(),o={baseLanes:o.baseLanes|a,cachePool:l}),i.memoizedState=o,i.childLanes=Cu(t,r,a),e.memoizedState=Du,$n(t.child,i)):(ai(e),a=t.child,t=a.sibling,a=Ua(a,{mode:"visible",children:i.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Ec(t,e){return e=Io({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Io(t,e){return t=Ae(22,t,null,e),t.lanes=0,t}function Ru(t,e,a){return Pi(e,t.child,null,a),t=Ec(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Bf(t,e,a){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),fc(t.return,e,a)}function Lu(t,e,a,i,l,n){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:a,tailMode:l,treeForkCount:n}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=a,r.tailMode=l,r.treeForkCount=n)}function lm(t,e,a){var i=e.pendingProps,l=i.revealOrder,n=i.tail;i=i.children;var r=Mt.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,ht(Mt,r),te(t,e,i,a),i=et?gr:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bf(t,a,e);else if(t.tag===19)Bf(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":for(a=e.child,l=null;a!==null;)t=a.alternate,t!==null&&Jo(t)===null&&(l=a),a=a.sibling;a=l,a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null),Lu(e,!1,l,a,n,i);break;case"backwards":case"unstable_legacy-backwards":for(a=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Jo(t)===null){e.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Lu(e,!0,a,null,n,i);break;case"together":Lu(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Ya(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Si|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(sn(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(x(153));if(e.child!==null){for(t=e.child,a=Ua(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ua(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function zp(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Zo(t)))}function Qv(t,e,a){switch(e.tag){case 3:Ho(e,e.stateNode.containerInfo),ei(e,jt,t.memoizedState.cache),Wi();break;case 27:case 5:tc(e);break;case 4:Ho(e,e.stateNode.containerInfo);break;case 10:ei(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,vc(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(ai(e),e.flags|=128,null):(a&e.child.childLanes)!==0?im(t,e,a):(ai(e),t=Ya(t,e,a),t!==null?t.sibling:null);ai(e);break;case 19:var l=(t.flags&128)!==0;if(i=(a&e.childLanes)!==0,i||(sn(t,e,a,!1),i=(a&e.childLanes)!==0),l){if(i)return lm(t,e,a);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ht(Mt,Mt.current),i)break;return null;case 22:return e.lanes=0,am(t,e,a,e.pendingProps);case 24:ei(e,jt,t.memoizedState.cache)}return Ya(t,e,a)}function nm(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Qt=!0;else{if(!zp(t,a)&&(e.flags&128)===0)return Qt=!1,Qv(t,e,a);Qt=(t.flags&131072)!==0}else Qt=!1,et&&(e.flags&1048576)!==0&&sg(e,gr,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=Xi(e.elementType),e.type=t,typeof t=="function")ip(t)?(i=el(t,i),e.tag=1,e=jf(null,e,t,i,a)):(e.tag=0,e=zc(null,e,t,i,a));else{if(t!=null){var l=t.$$typeof;if(l===Yc){e.tag=11,e=Rf(null,e,t,i,a);break t}else if(l===Xc){e.tag=14,e=Lf(null,e,t,i,a);break t}}throw e=Iu(t)||t,Error(x(306,e,""))}}return e;case 0:return zc(t,e,e.type,e.pendingProps,a);case 1:return i=e.type,l=el(i,e.pendingProps),jf(t,e,i,l,a);case 3:t:{if(Ho(e,e.stateNode.containerInfo),t===null)throw Error(x(387));i=e.pendingProps;var n=e.memoizedState;l=n.element,mc(t,e),lr(e,i,null,a);var r=e.memoizedState;if(i=r.cache,ei(e,jt,i),i!==n.cache&&hc(e,[jt],a,!0),ir(),i=r.element,n.isDehydrated)if(n={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=n,e.memoizedState=n,e.flags&256){e=Qf(t,e,i,a);break t}else if(i!==l){l=Je(Error(x(424)),e),mr(l),e=Qf(t,e,i,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,bt=We(t.firstChild),ae=e,et=!0,pi=null,Fe=!0,a=hg(e,null,i,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Wi(),i===l){e=Ya(t,e,a);break t}te(t,e,i,a)}e=e.child}return e;case 26:return Mo(t,e),t===null?(a=ch(e.type,null,e.pendingProps,null))?e.memoizedState=a:et||(a=e.type,t=e.pendingProps,i=rs(ci.current).createElement(a),i[ee]=e,i[ke]=t,le(i,a,t),It(i),e.stateNode=i):e.memoizedState=ch(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return tc(e),t===null&&et&&(i=e.stateNode=Fm(e.type,e.pendingProps,ci.current),ae=e,Fe=!0,l=bt,ki(e.type)?(jc=l,bt=We(i.firstChild)):bt=l),te(t,e,e.pendingProps.children,a),Mo(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&et&&((l=i=bt)&&(i=g1(i,e.type,e.pendingProps,Fe),i!==null?(e.stateNode=i,ae=e,bt=We(i.firstChild),Fe=!1,l=!0):l=!1),l||_i(e)),tc(e),l=e.type,n=e.pendingProps,r=t!==null?t.memoizedProps:null,i=n.children,Lc(l,n)?i=null:r!==null&&Lc(l,r)&&(e.flags|=32),e.memoizedState!==null&&(l=dp(t,e,Dv,null,null,a),Sr._currentValue=l),Mo(t,e),te(t,e,i,a),e.child;case 6:return t===null&&et&&((t=a=bt)&&(a=m1(a,e.pendingProps,Fe),a!==null?(e.stateNode=a,ae=e,bt=null,t=!0):t=!1),t||_i(e)),null;case 13:return im(t,e,a);case 4:return Ho(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Pi(e,null,i,a):te(t,e,i,a),e.child;case 11:return Rf(t,e,e.type,e.pendingProps,a);case 7:return te(t,e,e.pendingProps,a),e.child;case 8:return te(t,e,e.pendingProps.children,a),e.child;case 12:return te(t,e,e.pendingProps.children,a),e.child;case 10:return i=e.pendingProps,ei(e,e.type,i.value),te(t,e,i.children,a),e.child;case 9:return l=e.type._context,i=e.pendingProps.children,Ii(e),l=ie(l),i=i(l),e.flags|=1,te(t,e,i,a),e.child;case 14:return Lf(t,e,e.type,e.pendingProps,a);case 15:return em(t,e,e.type,e.pendingProps,a);case 19:return lm(t,e,a);case 31:return jv(t,e,a);case 22:return am(t,e,a,e.pendingProps);case 24:return Ii(e),i=ie(jt),t===null?(l=op(),l===null&&(l=ft,n=rp(),l.pooledCache=n,n.refCount++,n!==null&&(l.pooledCacheLanes|=a),l=n),e.memoizedState={parent:i,cache:l},up(e),ei(e,jt,l)):((t.lanes&a)!==0&&(mc(t,e),lr(e,null,null,a),ir()),l=t.memoizedState,n=e.memoizedState,l.parent!==i?(l={parent:i,cache:i},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),ei(e,jt,i)):(i=n.cache,ei(e,jt,i),i!==l.cache&&hc(e,[jt],a,!0))),te(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(x(156,e.tag))}function Oa(t){t.flags|=4}function Uu(t,e,a,i,l){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(qm())t.flags|=8192;else throw Fi=Vo,sp}else t.flags&=-16777217}function Yf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Im(e))if(qm())t.flags|=8192;else throw Fi=Vo,sp}function go(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Ah():536870912,t.lanes|=e,tn|=e)}function Yn(t,e){if(!et)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function mt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,i=0;if(e)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,i|=l.subtreeFlags&65011712,i|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,i|=l.subtreeFlags,i|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=i,t.childLanes=a,e}function Bv(t,e,a){var i=e.pendingProps;switch(np(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mt(e),null;case 1:return mt(e),null;case 3:return a=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Ha(jt),Jl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(zl(e)?Oa(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ou())),mt(e),null;case 26:var l=e.type,n=e.memoizedState;return t===null?(Oa(e),n!==null?(mt(e),Yf(e,n)):(mt(e),Uu(e,l,null,i,a))):n?n!==t.memoizedState?(Oa(e),mt(e),Yf(e,n)):(mt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Oa(e),mt(e),Uu(e,l,t,i,a)),null;case 27:if(Go(e),a=ci.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oa(e);else{if(!i){if(e.stateNode===null)throw Error(x(166));return mt(e),null}t=ha.current,zl(e)?yf(e,t):(t=Fm(l,i,a),e.stateNode=t,Oa(e))}return mt(e),null;case 5:if(Go(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oa(e);else{if(!i){if(e.stateNode===null)throw Error(x(166));return mt(e),null}if(n=ha.current,zl(e))yf(e,n);else{var r=rs(ci.current);switch(n){case 1:n=r.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:n=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":n=r.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":n=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":n=r.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?n.multiple=!0:i.size&&(n.size=i.size);break;default:n=typeof i.is=="string"?r.createElement(l,{is:i.is}):r.createElement(l)}}n[ee]=e,n[ke]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)n.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=n;t:switch(le(n,l,i),l){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Oa(e)}}return mt(e),Uu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Oa(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(x(166));if(t=ci.current,zl(e)){if(t=e.stateNode,a=e.memoizedProps,i=null,l=ae,l!==null)switch(l.tag){case 27:case 5:i=l.memoizedProps}t[ee]=e,t=!!(t.nodeValue===a||i!==null&&i.suppressHydrationWarning===!0||Zm(t.nodeValue,a)),t||_i(e,!0)}else t=rs(t).createTextNode(i),t[ee]=e,e.stateNode=t}return mt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(i=zl(e),a!==null){if(t===null){if(!i)throw Error(x(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(557));t[ee]=e}else Wi(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;mt(e),t=!1}else a=Ou(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qe(e),e):(qe(e),null);if((e.flags&128)!==0)throw Error(x(558))}return mt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=zl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!l)throw Error(x(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(x(317));l[ee]=e}else Wi(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;mt(e),l=!1}else l=Ou(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(qe(e),e):(qe(e),null)}return qe(e),(e.flags&128)!==0?(e.lanes=a,e):(a=i!==null,t=t!==null&&t.memoizedState!==null,a&&(i=e.child,l=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(l=i.alternate.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==l&&(i.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),go(e,e.updateQueue),mt(e),null);case 4:return Jl(),t===null&&Dp(e.stateNode.containerInfo),mt(e),null;case 10:return Ha(e.type),mt(e),null;case 19:if(Pt(Mt),i=e.memoizedState,i===null)return mt(e),null;if(l=(e.flags&128)!==0,n=i.rendering,n===null)if(l)Yn(i,!1);else{if(Ot!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(n=Jo(t),n!==null){for(e.flags|=128,Yn(i,!1),t=n.updateQueue,e.updateQueue=t,go(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)rg(a,t),a=a.sibling;return ht(Mt,Mt.current&1|2),et&&Da(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&De()>ts&&(e.flags|=128,l=!0,Yn(i,!1),e.lanes=4194304)}else{if(!l)if(t=Jo(n),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,go(e,t),Yn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!n.alternate&&!et)return mt(e),null}else 2*De()-i.renderingStartTime>ts&&a!==536870912&&(e.flags|=128,l=!0,Yn(i,!1),e.lanes=4194304);i.isBackwards?(n.sibling=e.child,e.child=n):(t=i.last,t!==null?t.sibling=n:e.child=n,i.last=n)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=De(),t.sibling=null,a=Mt.current,ht(Mt,l?a&1|2:a&1),et&&Da(e,i.treeForkCount),t):(mt(e),null);case 22:case 23:return qe(e),cp(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(a&536870912)!==0&&(e.flags&128)===0&&(mt(e),e.subtreeFlags&6&&(e.flags|=8192)):mt(e),a=e.updateQueue,a!==null&&go(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==a&&(e.flags|=2048),t!==null&&Pt(Ji),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ha(jt),mt(e),null;case 25:return null;case 30:return null}throw Error(x(156,e.tag))}function Yv(t,e){switch(np(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ha(jt),Jl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Go(e),null;case 31:if(e.memoizedState!==null){if(qe(e),e.alternate===null)throw Error(x(340));Wi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(x(340));Wi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Pt(Mt),null;case 4:return Jl(),null;case 10:return Ha(e.type),null;case 22:case 23:return qe(e),cp(),t!==null&&Pt(Ji),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ha(jt),null;case 25:return null;default:return null}}function rm(t,e){switch(np(e),e.tag){case 3:Ha(jt),Jl();break;case 26:case 27:case 5:Go(e);break;case 4:Jl();break;case 31:e.memoizedState!==null&&qe(e);break;case 13:qe(e);break;case 19:Pt(Mt);break;case 10:Ha(e.type);break;case 22:case 23:qe(e),cp(),t!==null&&Pt(Ji);break;case 24:Ha(jt)}}function Nr(t,e){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&t)===t){i=void 0;var n=a.create,r=a.inst;i=n(),r.destroy=i}a=a.next}while(a!==l)}}catch(o){ct(e,e.return,o)}}function xi(t,e,a){try{var i=e.updateQueue,l=i!==null?i.lastEffect:null;if(l!==null){var n=l.next;i=n;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,l=e;var s=a,u=o;try{u()}catch(g){ct(l,s,g)}}}i=i.next}while(i!==n)}}catch(g){ct(e,e.return,g)}}function om(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{mg(e,a)}catch(i){ct(t,t.return,i)}}}function sm(t,e,a){a.props=el(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(i){ct(t,e,i)}}function rr(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof a=="function"?t.refCleanup=a(i):a.current=i}}catch(l){ct(t,e,l)}}function fa(t,e){var a=t.ref,i=t.refCleanup;if(a!==null)if(typeof i=="function")try{i()}catch(l){ct(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ct(t,e,l)}else a.current=null}function um(t){var e=t.type,a=t.memoizedProps,i=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&i.focus();break t;case"img":a.src?i.src=a.src:a.srcSet&&(i.srcset=a.srcSet)}}catch(l){ct(t,t.return,l)}}function Hu(t,e,a){try{var i=t.stateNode;u1(i,t.type,a,e),i[ke]=e}catch(l){ct(t,t.return,l)}}function cm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ki(t.type)||t.tag===4}function Gu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||cm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ki(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Tc(t,e,a){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Ra));else if(i!==4&&(i===27&&ki(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Tc(t,e,a),t=t.sibling;t!==null;)Tc(t,e,a),t=t.sibling}function Po(t,e,a){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(i!==4&&(i===27&&ki(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Po(t,e,a),t=t.sibling;t!==null;)Po(t,e,a),t=t.sibling}function pm(t){var e=t.stateNode,a=t.memoizedProps;try{for(var i=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);le(e,i,a),e[ee]=t,e[ke]=a}catch(n){ct(t,t.return,n)}}var Na=!1,Gt=!1,ju=!1,Xf=typeof WeakSet=="function"?WeakSet:Set,Wt=null;function Xv(t,e){if(t=t.containerInfo,Cc=cs,t=Ih(t),tp(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var l=i.anchorOffset,n=i.focusNode;i=i.focusOffset;try{a.nodeType,n.nodeType}catch{a=null;break t}var r=0,o=-1,s=-1,u=0,g=0,b=t,f=null;e:for(;;){for(var d;b!==a||l!==0&&b.nodeType!==3||(o=r+l),b!==n||i!==0&&b.nodeType!==3||(s=r+i),b.nodeType===3&&(r+=b.nodeValue.length),(d=b.firstChild)!==null;)f=b,b=d;for(;;){if(b===t)break e;if(f===a&&++u===l&&(o=r),f===n&&++g===i&&(s=r),(d=b.nextSibling)!==null)break;b=f,f=b.parentNode}b=d}a=o===-1||s===-1?null:{start:o,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(Rc={focusedElem:t,selectionRange:a},cs=!1,Wt=e;Wt!==null;)if(e=Wt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Wt=t;else for(;Wt!==null;){switch(e=Wt,n=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)l=t[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&n!==null){t=void 0,a=e,l=n.memoizedProps,n=n.memoizedState,i=a.stateNode;try{var w=el(a.type,l);t=i.getSnapshotBeforeUpdate(w,n),i.__reactInternalSnapshotBeforeUpdate=t}catch(z){ct(a,a.return,z)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Uc(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Uc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(x(163))}if(t=e.sibling,t!==null){t.return=e.return,Wt=t;break}Wt=e.return}}function dm(t,e,a){var i=a.flags;switch(a.tag){case 0:case 11:case 15:Aa(t,a),i&4&&Nr(5,a);break;case 1:if(Aa(t,a),i&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){ct(a,a.return,r)}else{var l=el(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ct(a,a.return,r)}}i&64&&om(a),i&512&&rr(a,a.return);break;case 3:if(Aa(t,a),i&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{mg(t,e)}catch(r){ct(a,a.return,r)}}break;case 27:e===null&&i&4&&pm(a);case 26:case 5:Aa(t,a),e===null&&i&4&&um(a),i&512&&rr(a,a.return);break;case 12:Aa(t,a);break;case 31:Aa(t,a),i&4&&gm(t,a);break;case 13:Aa(t,a),i&4&&mm(t,a),i&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Pv.bind(null,a),b1(t,a))));break;case 22:if(i=a.memoizedState!==null||Na,!i){e=e!==null&&e.memoizedState!==null||Gt,l=Na;var n=Gt;Na=i,(Gt=e)&&!n?Ma(t,a,(a.subtreeFlags&8772)!==0):Aa(t,a),Na=l,Gt=n}break;case 30:break;default:Aa(t,a)}}function fm(t){var e=t.alternate;e!==null&&(t.alternate=null,fm(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Jc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var wt=null,xe=!1;function qa(t,e,a){for(a=a.child;a!==null;)hm(t,e,a),a=a.sibling}function hm(t,e,a){if(Ne&&typeof Ne.onCommitFiberUnmount=="function")try{Ne.onCommitFiberUnmount(Er,a)}catch{}switch(a.tag){case 26:Gt||fa(a,e),qa(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Gt||fa(a,e);var i=wt,l=xe;ki(a.type)&&(wt=a.stateNode,xe=!1),qa(t,e,a),cr(a.stateNode),wt=i,xe=l;break;case 5:Gt||fa(a,e);case 6:if(i=wt,l=xe,wt=null,qa(t,e,a),wt=i,xe=l,wt!==null)if(xe)try{(wt.nodeType===9?wt.body:wt.nodeName==="HTML"?wt.ownerDocument.body:wt).removeChild(a.stateNode)}catch(n){ct(a,e,n)}else try{wt.removeChild(a.stateNode)}catch(n){ct(a,e,n)}break;case 18:wt!==null&&(xe?(t=wt,nh(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),nn(t)):nh(wt,a.stateNode));break;case 4:i=wt,l=xe,wt=a.stateNode.containerInfo,xe=!0,qa(t,e,a),wt=i,xe=l;break;case 0:case 11:case 14:case 15:xi(2,a,e),Gt||xi(4,a,e),qa(t,e,a);break;case 1:Gt||(fa(a,e),i=a.stateNode,typeof i.componentWillUnmount=="function"&&sm(a,e,i)),qa(t,e,a);break;case 21:qa(t,e,a);break;case 22:Gt=(i=Gt)||a.memoizedState!==null,qa(t,e,a),Gt=i;break;default:qa(t,e,a)}}function gm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{nn(t)}catch(a){ct(e,e.return,a)}}}function mm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{nn(t)}catch(a){ct(e,e.return,a)}}function Zv(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Xf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Xf),e;default:throw Error(x(435,t.tag))}}function mo(t,e){var a=Zv(t);e.forEach(function(i){if(!a.has(i)){a.add(i);var l=t1.bind(null,t,i);i.then(l,l)}})}function ve(t,e){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var l=a[i],n=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(ki(o.type)){wt=o.stateNode,xe=!1;break t}break;case 5:wt=o.stateNode,xe=!1;break t;case 3:case 4:wt=o.stateNode.containerInfo,xe=!0;break t}o=o.return}if(wt===null)throw Error(x(160));hm(n,r,l),wt=null,xe=!1,n=l.alternate,n!==null&&(n.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)bm(e,t),e=e.sibling}var ia=null;function bm(t,e){var a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ve(e,t),_e(t),i&4&&(xi(3,t,t.return),Nr(3,t),xi(5,t,t.return));break;case 1:ve(e,t),_e(t),i&512&&(Gt||a===null||fa(a,a.return)),i&64&&Na&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?i:a.concat(i))));break;case 26:var l=ia;if(ve(e,t),_e(t),i&512&&(Gt||a===null||fa(a,a.return)),i&4){var n=a!==null?a.memoizedState:null;if(i=t.memoizedState,a===null)if(i===null)if(t.stateNode===null){t:{i=t.type,a=t.memoizedProps,l=l.ownerDocument||l;e:switch(i){case"title":n=l.getElementsByTagName("title")[0],(!n||n[qr]||n[ee]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(i),l.head.insertBefore(n,l.querySelector("head > title"))),le(n,i,a),n[ee]=t,It(n),i=n;break t;case"link":var r=dh("link","href",l).get(i+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(n=r[o],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break e}}n=l.createElement(i),le(n,i,a),l.head.appendChild(n);break;case"meta":if(r=dh("meta","content",l).get(i+(a.content||""))){for(o=0;o<r.length;o++)if(n=r[o],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break e}}n=l.createElement(i),le(n,i,a),l.head.appendChild(n);break;default:throw Error(x(468,i))}n[ee]=t,It(n),i=n}t.stateNode=i}else fh(l,t.type,t.stateNode);else t.stateNode=ph(l,i,t.memoizedProps);else n!==i?(n===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):n.count--,i===null?fh(l,t.type,t.stateNode):ph(l,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Hu(t,t.memoizedProps,a.memoizedProps)}break;case 27:ve(e,t),_e(t),i&512&&(Gt||a===null||fa(a,a.return)),a!==null&&i&4&&Hu(t,t.memoizedProps,a.memoizedProps);break;case 5:if(ve(e,t),_e(t),i&512&&(Gt||a===null||fa(a,a.return)),t.flags&32){l=t.stateNode;try{$l(l,"")}catch(w){ct(t,t.return,w)}}i&4&&t.stateNode!=null&&(l=t.memoizedProps,Hu(t,l,a!==null?a.memoizedProps:l)),i&1024&&(ju=!0);break;case 6:if(ve(e,t),_e(t),i&4){if(t.stateNode===null)throw Error(x(162));i=t.memoizedProps,a=t.stateNode;try{a.nodeValue=i}catch(w){ct(t,t.return,w)}}break;case 3:if(Co=null,l=ia,ia=os(e.containerInfo),ve(e,t),ia=l,_e(t),i&4&&a!==null&&a.memoizedState.isDehydrated)try{nn(e.containerInfo)}catch(w){ct(t,t.return,w)}ju&&(ju=!1,ym(t));break;case 4:i=ia,ia=os(t.stateNode.containerInfo),ve(e,t),_e(t),ia=i;break;case 12:ve(e,t),_e(t);break;case 31:ve(e,t),_e(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 13:ve(e,t),_e(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ws=De()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 22:l=t.memoizedState!==null;var s=a!==null&&a.memoizedState!==null,u=Na,g=Gt;if(Na=u||l,Gt=g||s,ve(e,t),Gt=g,Na=u,_e(t),i&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(a===null||s||Na||Gt||Zi(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){s=a=e;try{if(n=s.stateNode,l)r=n.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=s.stateNode;var b=s.memoizedProps.style,f=b!=null&&b.hasOwnProperty("display")?b.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(w){ct(s,s.return,w)}}}else if(e.tag===6){if(a===null){s=e;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(w){ct(s,s.return,w)}}}else if(e.tag===18){if(a===null){s=e;try{var d=s.stateNode;l?rh(d,!0):rh(s.stateNode,!1)}catch(w){ct(s,s.return,w)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(a=i.retryQueue,a!==null&&(i.retryQueue=null,mo(t,a))));break;case 19:ve(e,t),_e(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 30:break;case 21:break;default:ve(e,t),_e(t)}}function _e(t){var e=t.flags;if(e&2){try{for(var a,i=t.return;i!==null;){if(cm(i)){a=i;break}i=i.return}if(a==null)throw Error(x(160));switch(a.tag){case 27:var l=a.stateNode,n=Gu(t);Po(t,n,l);break;case 5:var r=a.stateNode;a.flags&32&&($l(r,""),a.flags&=-33);var o=Gu(t);Po(t,o,r);break;case 3:case 4:var s=a.stateNode.containerInfo,u=Gu(t);Tc(t,u,s);break;default:throw Error(x(161))}}catch(g){ct(t,t.return,g)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ym(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;ym(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Aa(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)dm(t,e.alternate,e),e=e.sibling}function Zi(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:xi(4,e,e.return),Zi(e);break;case 1:fa(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&sm(e,e.return,a),Zi(e);break;case 27:cr(e.stateNode);case 26:case 5:fa(e,e.return),Zi(e);break;case 22:e.memoizedState===null&&Zi(e);break;case 30:Zi(e);break;default:Zi(e)}t=t.sibling}}function Ma(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,l=t,n=e,r=n.flags;switch(n.tag){case 0:case 11:case 15:Ma(l,n,a),Nr(4,n);break;case 1:if(Ma(l,n,a),i=n,l=i.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(u){ct(i,i.return,u)}if(i=n,l=i.updateQueue,l!==null){var o=i.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)gg(s[l],o)}catch(u){ct(i,i.return,u)}}a&&r&64&&om(n),rr(n,n.return);break;case 27:pm(n);case 26:case 5:Ma(l,n,a),a&&i===null&&r&4&&um(n),rr(n,n.return);break;case 12:Ma(l,n,a);break;case 31:Ma(l,n,a),a&&r&4&&gm(l,n);break;case 13:Ma(l,n,a),a&&r&4&&mm(l,n);break;case 22:n.memoizedState===null&&Ma(l,n,a),rr(n,n.return);break;case 30:break;default:Ma(l,n,a)}e=e.sibling}}function Ep(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Mr(a))}function Tp(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Mr(t))}function aa(t,e,a,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vm(t,e,a,i),e=e.sibling}function vm(t,e,a,i){var l=e.flags;switch(e.tag){case 0:case 11:case 15:aa(t,e,a,i),l&2048&&Nr(9,e);break;case 1:aa(t,e,a,i);break;case 3:aa(t,e,a,i),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Mr(t)));break;case 12:if(l&2048){aa(t,e,a,i),t=e.stateNode;try{var n=e.memoizedProps,r=n.id,o=n.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(s){ct(e,e.return,s)}}else aa(t,e,a,i);break;case 31:aa(t,e,a,i);break;case 13:aa(t,e,a,i);break;case 23:break;case 22:n=e.stateNode,r=e.alternate,e.memoizedState!==null?n._visibility&2?aa(t,e,a,i):or(t,e):n._visibility&2?aa(t,e,a,i):(n._visibility|=2,Tl(t,e,a,i,(e.subtreeFlags&10256)!==0||!1)),l&2048&&Ep(r,e);break;case 24:aa(t,e,a,i),l&2048&&Tp(e.alternate,e);break;default:aa(t,e,a,i)}}function Tl(t,e,a,i,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var n=t,r=e,o=a,s=i,u=r.flags;switch(r.tag){case 0:case 11:case 15:Tl(n,r,o,s,l),Nr(8,r);break;case 23:break;case 22:var g=r.stateNode;r.memoizedState!==null?g._visibility&2?Tl(n,r,o,s,l):or(n,r):(g._visibility|=2,Tl(n,r,o,s,l)),l&&u&2048&&Ep(r.alternate,r);break;case 24:Tl(n,r,o,s,l),l&&u&2048&&Tp(r.alternate,r);break;default:Tl(n,r,o,s,l)}e=e.sibling}}function or(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,i=e,l=i.flags;switch(i.tag){case 22:or(a,i),l&2048&&Ep(i.alternate,i);break;case 24:or(a,i),l&2048&&Tp(i.alternate,i);break;default:or(a,i)}e=e.sibling}}var Wn=8192;function El(t,e,a){if(t.subtreeFlags&Wn)for(t=t.child;t!==null;)_m(t,e,a),t=t.sibling}function _m(t,e,a){switch(t.tag){case 26:El(t,e,a),t.flags&Wn&&t.memoizedState!==null&&q1(a,ia,t.memoizedState,t.memoizedProps);break;case 5:El(t,e,a);break;case 3:case 4:var i=ia;ia=os(t.stateNode.containerInfo),El(t,e,a),ia=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=Wn,Wn=16777216,El(t,e,a),Wn=i):El(t,e,a));break;default:El(t,e,a)}}function xm(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var i=e[a];Wt=i,wm(i,t)}xm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Sm(t),t=t.sibling}function Sm(t){switch(t.tag){case 0:case 11:case 15:Xn(t),t.flags&2048&&xi(9,t,t.return);break;case 3:Xn(t);break;case 12:Xn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Do(t)):Xn(t);break;default:Xn(t)}}function Do(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var i=e[a];Wt=i,wm(i,t)}xm(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:xi(8,e,e.return),Do(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Do(e));break;default:Do(e)}t=t.sibling}}function wm(t,e){for(;Wt!==null;){var a=Wt;switch(a.tag){case 0:case 11:case 15:xi(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var i=a.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Mr(a.memoizedState.cache)}if(i=a.child,i!==null)i.return=a,Wt=i;else t:for(a=t;Wt!==null;){i=Wt;var l=i.sibling,n=i.return;if(fm(i),i===a){Wt=null;break t}if(l!==null){l.return=n,Wt=l;break t}Wt=n}}}var Vv={getCacheForType:function(t){var e=ie(jt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ie(jt).controller.signal}},Kv=typeof WeakMap=="function"?WeakMap:Map,nt=0,ft=null,P=null,tt=0,ut=0,Oe=null,oi=!1,cn=!1,Op=!1,Xa=0,Ot=0,Si=0,$i=0,qp=0,Me=0,tn=0,sr=null,Se=null,Oc=!1,ws=0,km=0,ts=1/0,es=null,hi=null,Jt=0,gi=null,en=null,Ga=0,qc=0,Ac=null,zm=null,ur=0,Mc=null;function Re(){return(nt&2)!==0&&tt!==0?tt&-tt:B.T!==null?Mp():Ch()}function Em(){if(Me===0)if((tt&536870912)===0||et){var t=no;no<<=1,(no&3932160)===0&&(no=262144),Me=t}else Me=536870912;return t=Ue.current,t!==null&&(t.flags|=32),Me}function we(t,e,a){(t===ft&&(ut===2||ut===9)||t.cancelPendingCommit!==null)&&(an(t,0),si(t,tt,Me,!1)),Or(t,a),((nt&2)===0||t!==ft)&&(t===ft&&((nt&2)===0&&($i|=a),Ot===4&&si(t,tt,Me,!1)),ma(t))}function Tm(t,e,a){if((nt&6)!==0)throw Error(x(327));var i=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Tr(t,e),l=i?$v(t,e):Qu(t,e,!0),n=i;do{if(l===0){cn&&!i&&si(t,e,0,!1);break}else{if(a=t.current.alternate,n&&!Jv(a)){l=Qu(t,e,!1),n=!1;continue}if(l===2){if(n=e,t.errorRecoveryDisabledLanes&n)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;l=sr;var s=o.current.memoizedState.isDehydrated;if(s&&(an(o,r).flags|=256),r=Qu(o,r,!1),r!==2){if(Op&&!s){o.errorRecoveryDisabledLanes|=n,$i|=n,l=4;break t}n=Se,Se=l,n!==null&&(Se===null?Se=n:Se.push.apply(Se,n))}l=r}if(n=!1,l!==2)continue}}if(l===1){an(t,0),si(t,e,0,!0);break}t:{switch(i=t,n=l,n){case 0:case 1:throw Error(x(345));case 4:if((e&4194048)!==e)break;case 6:si(i,e,Me,!oi);break t;case 2:Se=null;break;case 3:case 5:break;default:throw Error(x(329))}if((e&62914560)===e&&(l=ws+300-De(),10<l)){if(si(i,e,Me,!oi),ds(i,0,!0)!==0)break t;Ga=e,i.timeoutHandle=Km(Zf.bind(null,i,a,Se,es,Oc,e,Me,$i,tn,oi,n,"Throttled",-0,0),l);break t}Zf(i,a,Se,es,Oc,e,Me,$i,tn,oi,n,null,-0,0)}}break}while(!0);ma(t)}function Zf(t,e,a,i,l,n,r,o,s,u,g,b,f,d){if(t.timeoutHandle=-1,b=e.subtreeFlags,b&8192||(b&16785408)===16785408){b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ra},_m(e,n,b);var w=(n&62914560)===n?ws-De():(n&4194048)===n?km-De():0;if(w=A1(b,w),w!==null){Ga=n,t.cancelPendingCommit=w(Kf.bind(null,t,e,n,a,i,l,r,o,s,g,b,null,f,d)),si(t,n,r,!u);return}}Kf(t,e,n,a,i,l,r,o,s)}function Jv(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var i=0;i<a.length;i++){var l=a[i],n=l.getSnapshot;l=l.value;try{if(!Le(n(),l))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function si(t,e,a,i){e&=~qp,e&=~$i,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var l=e;0<l;){var n=31-Ce(l),r=1<<n;i[n]=-1,l&=~r}a!==0&&Mh(t,a,e)}function ks(){return(nt&6)===0?(Cr(0,!1),!1):!0}function Ap(){if(P!==null){if(ut===0)var t=P.return;else t=P,La=rl=null,gp(t),Zl=null,br=0,t=P;for(;t!==null;)rm(t.alternate,t),t=t.return;P=null}}function an(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,d1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ga=0,Ap(),ft=t,P=a=Ua(t.current,null),tt=e,ut=0,Oe=null,oi=!1,cn=Tr(t,e),Op=!1,tn=Me=qp=$i=Si=Ot=0,Se=sr=null,Oc=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var l=31-Ce(i),n=1<<l;e|=t[l],i&=~n}return Xa=e,ms(),a}function Om(t,e){V=null,B.H=vr,e===un||e===ys?(e=wf(),ut=3):e===sp?(e=wf(),ut=4):ut=e===kp?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Oe=e,P===null&&(Ot=1,Wo(t,Je(e,t.current)))}function qm(){var t=Ue.current;return t===null?!0:(tt&4194048)===tt?$e===null:(tt&62914560)===tt||(tt&536870912)!==0?t===$e:!1}function Am(){var t=B.H;return B.H=vr,t===null?vr:t}function Mm(){var t=B.A;return B.A=Vv,t}function as(){Ot=4,oi||(tt&4194048)!==tt&&Ue.current!==null||(cn=!0),(Si&134217727)===0&&($i&134217727)===0||ft===null||si(ft,tt,Me,!1)}function Qu(t,e,a){var i=nt;nt|=2;var l=Am(),n=Mm();(ft!==t||tt!==e)&&(es=null,an(t,e)),e=!1;var r=Ot;t:do try{if(ut!==0&&P!==null){var o=P,s=Oe;switch(ut){case 8:Ap(),r=6;break t;case 3:case 2:case 9:case 6:Ue.current===null&&(e=!0);var u=ut;if(ut=0,Oe=null,jl(t,o,s,u),a&&cn){r=0;break t}break;default:u=ut,ut=0,Oe=null,jl(t,o,s,u)}}Fv(),r=Ot;break}catch(g){Om(t,g)}while(!0);return e&&t.shellSuspendCounter++,La=rl=null,nt=i,B.H=l,B.A=n,P===null&&(ft=null,tt=0,ms()),r}function Fv(){for(;P!==null;)Dm(P)}function $v(t,e){var a=nt;nt|=2;var i=Am(),l=Mm();ft!==t||tt!==e?(es=null,ts=De()+500,an(t,e)):cn=Tr(t,e);t:do try{if(ut!==0&&P!==null){e=P;var n=Oe;e:switch(ut){case 1:ut=0,Oe=null,jl(t,e,n,1);break;case 2:case 9:if(Sf(n)){ut=0,Oe=null,Vf(e);break}e=function(){ut!==2&&ut!==9||ft!==t||(ut=7),ma(t)},n.then(e,e);break t;case 3:ut=7;break t;case 4:ut=5;break t;case 7:Sf(n)?(ut=0,Oe=null,Vf(e)):(ut=0,Oe=null,jl(t,e,n,7));break;case 5:var r=null;switch(P.tag){case 26:r=P.memoizedState;case 5:case 27:var o=P;if(r?Im(r):o.stateNode.complete){ut=0,Oe=null;var s=o.sibling;if(s!==null)P=s;else{var u=o.return;u!==null?(P=u,zs(u)):P=null}break e}}ut=0,Oe=null,jl(t,e,n,5);break;case 6:ut=0,Oe=null,jl(t,e,n,6);break;case 8:Ap(),Ot=6;break t;default:throw Error(x(462))}}Wv();break}catch(g){Om(t,g)}while(!0);return La=rl=null,B.H=i,B.A=l,nt=a,P!==null?0:(ft=null,tt=0,ms(),Ot)}function Wv(){for(;P!==null&&!_y();)Dm(P)}function Dm(t){var e=nm(t.alternate,t,Xa);t.memoizedProps=t.pendingProps,e===null?zs(t):P=e}function Vf(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Gf(a,e,e.pendingProps,e.type,void 0,tt);break;case 11:e=Gf(a,e,e.pendingProps,e.type.render,e.ref,tt);break;case 5:gp(e);default:rm(a,e),e=P=rg(e,Xa),e=nm(a,e,Xa)}t.memoizedProps=t.pendingProps,e===null?zs(t):P=e}function jl(t,e,a,i){La=rl=null,gp(e),Zl=null,br=0;var l=e.return;try{if(Gv(t,l,e,a,tt)){Ot=1,Wo(t,Je(a,t.current)),P=null;return}}catch(n){if(l!==null)throw P=l,n;Ot=1,Wo(t,Je(a,t.current)),P=null;return}e.flags&32768?(et||i===1?t=!0:cn||(tt&536870912)!==0?t=!1:(oi=t=!0,(i===2||i===9||i===3||i===6)&&(i=Ue.current,i!==null&&i.tag===13&&(i.flags|=16384))),Nm(e,t)):zs(e)}function zs(t){var e=t;do{if((e.flags&32768)!==0){Nm(e,oi);return}t=e.return;var a=Bv(e.alternate,e,Xa);if(a!==null){P=a;return}if(e=e.sibling,e!==null){P=e;return}P=e=t}while(e!==null);Ot===0&&(Ot=5)}function Nm(t,e){do{var a=Yv(t.alternate,t);if(a!==null){a.flags&=32767,P=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){P=t;return}P=t=a}while(t!==null);Ot=6,P=null}function Kf(t,e,a,i,l,n,r,o,s){t.cancelPendingCommit=null;do Es();while(Jt!==0);if((nt&6)!==0)throw Error(x(327));if(e!==null){if(e===t.current)throw Error(x(177));if(n=e.lanes|e.childLanes,n|=ep,Ay(t,a,n,r,o,s),t===ft&&(P=ft=null,tt=0),en=e,gi=t,Ga=a,qc=n,Ac=l,zm=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,e1(jo,function(){return Hm(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=B.T,B.T=null,l=rt.p,rt.p=2,r=nt,nt|=4;try{Xv(t,e,a)}finally{nt=r,rt.p=l,B.T=i}}Jt=1,Cm(),Rm(),Lm()}}function Cm(){if(Jt===1){Jt=0;var t=gi,e=en,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var i=rt.p;rt.p=2;var l=nt;nt|=4;try{bm(e,t);var n=Rc,r=Ih(t.containerInfo),o=n.focusedElem,s=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Wh(o.ownerDocument.documentElement,o)){if(s!==null&&tp(o)){var u=s.start,g=s.end;if(g===void 0&&(g=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(g,o.value.length);else{var b=o.ownerDocument||document,f=b&&b.defaultView||window;if(f.getSelection){var d=f.getSelection(),w=o.textContent.length,z=Math.min(s.start,w),N=s.end===void 0?z:Math.min(s.end,w);!d.extend&&z>N&&(r=N,N=z,z=r);var p=gf(o,z),c=gf(o,N);if(p&&c&&(d.rangeCount!==1||d.anchorNode!==p.node||d.anchorOffset!==p.offset||d.focusNode!==c.node||d.focusOffset!==c.offset)){var m=b.createRange();m.setStart(p.node,p.offset),d.removeAllRanges(),z>N?(d.addRange(m),d.extend(c.node,c.offset)):(m.setEnd(c.node,c.offset),d.addRange(m))}}}}for(b=[],d=o;d=d.parentNode;)d.nodeType===1&&b.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<b.length;o++){var y=b[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}cs=!!Cc,Rc=Cc=null}finally{nt=l,rt.p=i,B.T=a}}t.current=e,Jt=2}}function Rm(){if(Jt===2){Jt=0;var t=gi,e=en,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var i=rt.p;rt.p=2;var l=nt;nt|=4;try{dm(t,e.alternate,e)}finally{nt=l,rt.p=i,B.T=a}}Jt=3}}function Lm(){if(Jt===4||Jt===3){Jt=0,xy();var t=gi,e=en,a=Ga,i=zm;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Jt=5:(Jt=0,en=gi=null,Um(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(hi=null),Kc(a),e=e.stateNode,Ne&&typeof Ne.onCommitFiberRoot=="function")try{Ne.onCommitFiberRoot(Er,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=B.T,l=rt.p,rt.p=2,B.T=null;try{for(var n=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];n(o.value,{componentStack:o.stack})}}finally{B.T=e,rt.p=l}}(Ga&3)!==0&&Es(),ma(t),l=t.pendingLanes,(a&261930)!==0&&(l&42)!==0?t===Mc?ur++:(ur=0,Mc=t):ur=0,Cr(0,!1)}}function Um(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Mr(e)))}function Es(){return Cm(),Rm(),Lm(),Hm()}function Hm(){if(Jt!==5)return!1;var t=gi,e=qc;qc=0;var a=Kc(Ga),i=B.T,l=rt.p;try{rt.p=32>a?32:a,B.T=null,a=Ac,Ac=null;var n=gi,r=Ga;if(Jt=0,en=gi=null,Ga=0,(nt&6)!==0)throw Error(x(331));var o=nt;if(nt|=4,Sm(n.current),vm(n,n.current,r,a),nt=o,Cr(0,!1),Ne&&typeof Ne.onPostCommitFiberRoot=="function")try{Ne.onPostCommitFiberRoot(Er,n)}catch{}return!0}finally{rt.p=l,B.T=i,Um(t,e)}}function Jf(t,e,a){e=Je(a,e),e=kc(t.stateNode,e,2),t=fi(t,e,2),t!==null&&(Or(t,2),ma(t))}function ct(t,e,a){if(t.tag===3)Jf(t,t,a);else for(;e!==null;){if(e.tag===3){Jf(e,t,a);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(hi===null||!hi.has(i))){t=Je(a,t),a=Pg(2),i=fi(e,a,2),i!==null&&(tm(a,i,e,t),Or(i,2),ma(i));break}}e=e.return}}function Bu(t,e,a){var i=t.pingCache;if(i===null){i=t.pingCache=new Kv;var l=new Set;i.set(e,l)}else l=i.get(e),l===void 0&&(l=new Set,i.set(e,l));l.has(a)||(Op=!0,l.add(a),t=Iv.bind(null,t,e,a),e.then(t,t))}function Iv(t,e,a){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ft===t&&(tt&a)===a&&(Ot===4||Ot===3&&(tt&62914560)===tt&&300>De()-ws?(nt&2)===0&&an(t,0):qp|=a,tn===tt&&(tn=0)),ma(t)}function Gm(t,e){e===0&&(e=Ah()),t=nl(t,e),t!==null&&(Or(t,e),ma(t))}function Pv(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Gm(t,a)}function t1(t,e){var a=0;switch(t.tag){case 31:case 13:var i=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(x(314))}i!==null&&i.delete(e),Gm(t,a)}function e1(t,e){return Zc(t,e)}var is=null,Ol=null,Dc=!1,ls=!1,Yu=!1,ui=0;function ma(t){t!==Ol&&t.next===null&&(Ol===null?is=Ol=t:Ol=Ol.next=t),ls=!0,Dc||(Dc=!0,i1())}function Cr(t,e){if(!Yu&&ls){Yu=!0;do for(var a=!1,i=is;i!==null;){if(!e)if(t!==0){var l=i.pendingLanes;if(l===0)var n=0;else{var r=i.suspendedLanes,o=i.pingedLanes;n=(1<<31-Ce(42|t)+1)-1,n&=l&~(r&~o),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(a=!0,Ff(i,n))}else n=tt,n=ds(i,i===ft?n:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(n&3)===0||Tr(i,n)||(a=!0,Ff(i,n));i=i.next}while(a);Yu=!1}}function a1(){jm()}function jm(){ls=Dc=!1;var t=0;ui!==0&&p1()&&(t=ui);for(var e=De(),a=null,i=is;i!==null;){var l=i.next,n=Qm(i,e);n===0?(i.next=null,a===null?is=l:a.next=l,l===null&&(Ol=a)):(a=i,(t!==0||(n&3)!==0)&&(ls=!0)),i=l}Jt!==0&&Jt!==5||Cr(t,!1),ui!==0&&(ui=0)}function Qm(t,e){for(var a=t.suspendedLanes,i=t.pingedLanes,l=t.expirationTimes,n=t.pendingLanes&-62914561;0<n;){var r=31-Ce(n),o=1<<r,s=l[r];s===-1?((o&a)===0||(o&i)!==0)&&(l[r]=qy(o,e)):s<=e&&(t.expiredLanes|=o),n&=~o}if(e=ft,a=tt,a=ds(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,a===0||t===e&&(ut===2||ut===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&yu(i),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Tr(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(i!==null&&yu(i),Kc(a)){case 2:case 8:a=Oh;break;case 32:a=jo;break;case 268435456:a=qh;break;default:a=jo}return i=Bm.bind(null,t),a=Zc(a,i),t.callbackPriority=e,t.callbackNode=a,e}return i!==null&&i!==null&&yu(i),t.callbackPriority=2,t.callbackNode=null,2}function Bm(t,e){if(Jt!==0&&Jt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Es()&&t.callbackNode!==a)return null;var i=tt;return i=ds(t,t===ft?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(Tm(t,i,e),Qm(t,De()),t.callbackNode!=null&&t.callbackNode===a?Bm.bind(null,t):null)}function Ff(t,e){if(Es())return null;Tm(t,e,!0)}function i1(){f1(function(){(nt&6)!==0?Zc(Th,a1):jm()})}function Mp(){if(ui===0){var t=Wl;t===0&&(t=lo,lo<<=1,(lo&261888)===0&&(lo=256)),ui=t}return ui}function $f(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:wo(""+t)}function Wf(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function l1(t,e,a,i,l){if(e==="submit"&&a&&a.stateNode===l){var n=$f((l[ke]||null).action),r=i.submitter;r&&(e=(e=r[ke]||null)?$f(e.formAction):r.getAttribute("formAction"),e!==null&&(n=e,r=null));var o=new fs("action","action",null,i,l);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ui!==0){var s=r?Wf(l,r):new FormData(l);Sc(a,{pending:!0,data:s,method:l.method,action:n},null,s)}}else typeof n=="function"&&(o.preventDefault(),s=r?Wf(l,r):new FormData(l),Sc(a,{pending:!0,data:s,method:l.method,action:n},n,s))},currentTarget:l}]})}}for(bo=0;bo<cc.length;bo++)yo=cc[bo],If=yo.toLowerCase(),Pf=yo[0].toUpperCase()+yo.slice(1),la(If,"on"+Pf);var yo,If,Pf,bo;la(tg,"onAnimationEnd");la(eg,"onAnimationIteration");la(ag,"onAnimationStart");la("dblclick","onDoubleClick");la("focusin","onFocus");la("focusout","onBlur");la(Sv,"onTransitionRun");la(wv,"onTransitionStart");la(kv,"onTransitionCancel");la(ig,"onTransitionEnd");Fl("onMouseEnter",["mouseout","mouseover"]);Fl("onMouseLeave",["mouseout","mouseover"]);Fl("onPointerEnter",["pointerout","pointerover"]);Fl("onPointerLeave",["pointerout","pointerover"]);al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));al("onBeforeInput",["compositionend","keypress","textInput","paste"]);al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _r="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),n1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_r));function Ym(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var i=t[a],l=i.event;i=i.listeners;t:{var n=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==n&&l.isPropagationStopped())break t;n=o,l.currentTarget=u;try{n(l)}catch(g){Bo(g)}l.currentTarget=null,n=s}else for(r=0;r<i.length;r++){if(o=i[r],s=o.instance,u=o.currentTarget,o=o.listener,s!==n&&l.isPropagationStopped())break t;n=o,l.currentTarget=u;try{n(l)}catch(g){Bo(g)}l.currentTarget=null,n=s}}}}function I(t,e){var a=e[ac];a===void 0&&(a=e[ac]=new Set);var i=t+"__bubble";a.has(i)||(Xm(e,t,2,!1),a.add(i))}function Xu(t,e,a){var i=0;e&&(i|=4),Xm(a,t,i,e)}var vo="_reactListening"+Math.random().toString(36).slice(2);function Dp(t){if(!t[vo]){t[vo]=!0,Rh.forEach(function(a){a!=="selectionchange"&&(n1.has(a)||Xu(a,!1,t),Xu(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[vo]||(e[vo]=!0,Xu("selectionchange",!1,e))}}function Xm(t,e,a,i){switch(ib(e)){case 2:var l=N1;break;case 8:l=C1;break;default:l=Lp}a=l.bind(null,e,a,t),l=void 0,!oc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),i?l!==void 0?t.addEventListener(e,a,{capture:!0,passive:l}):t.addEventListener(e,a,!0):l!==void 0?t.addEventListener(e,a,{passive:l}):t.addEventListener(e,a,!1)}function Zu(t,e,a,i,l){var n=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===l)break;if(r===4)for(r=i.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;o!==null;){if(r=Ml(o),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){i=n=r;continue t}o=o.parentNode}}i=i.return}Yh(function(){var u=n,g=$c(a),b=[];t:{var f=lg.get(t);if(f!==void 0){var d=fs,w=t;switch(t){case"keypress":if(zo(a)===0)break t;case"keydown":case"keyup":d=tv;break;case"focusin":w="focus",d=wu;break;case"focusout":w="blur",d=wu;break;case"beforeblur":case"afterblur":d=wu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=rf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=By;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=iv;break;case tg:case eg:case ag:d=Zy;break;case ig:d=nv;break;case"scroll":case"scrollend":d=jy;break;case"wheel":d=ov;break;case"copy":case"cut":case"paste":d=Ky;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=sf;break;case"toggle":case"beforetoggle":d=uv}var z=(e&4)!==0,N=!z&&(t==="scroll"||t==="scrollend"),p=z?f!==null?f+"Capture":null:f;z=[];for(var c=u,m;c!==null;){var y=c;if(m=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||m===null||p===null||(y=dr(c,p),y!=null&&z.push(xr(c,y,m))),N)break;c=c.return}0<z.length&&(f=new d(f,w,null,a,g),b.push({event:f,listeners:z}))}}if((e&7)===0){t:{if(f=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",f&&a!==rc&&(w=a.relatedTarget||a.fromElement)&&(Ml(w)||w[rn]))break t;if((d||f)&&(f=g.window===g?g:(f=g.ownerDocument)?f.defaultView||f.parentWindow:window,d?(w=a.relatedTarget||a.toElement,d=u,w=w?Ml(w):null,w!==null&&(N=zr(w),z=w.tag,w!==N||z!==5&&z!==27&&z!==6)&&(w=null)):(d=null,w=u),d!==w)){if(z=rf,y="onMouseLeave",p="onMouseEnter",c="mouse",(t==="pointerout"||t==="pointerover")&&(z=sf,y="onPointerLeave",p="onPointerEnter",c="pointer"),N=d==null?f:Fn(d),m=w==null?f:Fn(w),f=new z(y,c+"leave",d,a,g),f.target=N,f.relatedTarget=m,y=null,Ml(g)===u&&(z=new z(p,c+"enter",w,a,g),z.target=m,z.relatedTarget=N,y=z),N=y,d&&w)e:{for(z=r1,p=d,c=w,m=0,y=p;y;y=z(y))m++;y=0;for(var v=c;v;v=z(v))y++;for(;0<m-y;)p=z(p),m--;for(;0<y-m;)c=z(c),y--;for(;m--;){if(p===c||c!==null&&p===c.alternate){z=p;break e}p=z(p),c=z(c)}z=null}else z=null;d!==null&&th(b,f,d,z,!1),w!==null&&N!==null&&th(b,N,w,z,!0)}}t:{if(f=u?Fn(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var T=df;else if(pf(f))if(Fh)T=vv;else{T=bv;var E=mv}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&Fc(u.elementType)&&(T=df):T=yv;if(T&&(T=T(t,u))){Jh(b,T,a,g);break t}E&&E(t,f,u),t==="focusout"&&u&&f.type==="number"&&u.memoizedProps.value!=null&&nc(f,"number",f.value)}switch(E=u?Fn(u):window,t){case"focusin":(pf(E)||E.contentEditable==="true")&&(Cl=E,sc=u,tr=null);break;case"focusout":tr=sc=Cl=null;break;case"mousedown":uc=!0;break;case"contextmenu":case"mouseup":case"dragend":uc=!1,mf(b,a,g);break;case"selectionchange":if(xv)break;case"keydown":case"keyup":mf(b,a,g)}var M;if(Pc)t:{switch(t){case"compositionstart":var A="onCompositionStart";break t;case"compositionend":A="onCompositionEnd";break t;case"compositionupdate":A="onCompositionUpdate";break t}A=void 0}else Nl?Vh(t,a)&&(A="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(A="onCompositionStart");A&&(Zh&&a.locale!=="ko"&&(Nl||A!=="onCompositionStart"?A==="onCompositionEnd"&&Nl&&(M=Xh()):(ri=g,Wc="value"in ri?ri.value:ri.textContent,Nl=!0)),E=ns(u,A),0<E.length&&(A=new of(A,t,null,a,g),b.push({event:A,listeners:E}),M?A.data=M:(M=Kh(a),M!==null&&(A.data=M)))),(M=pv?dv(t,a):fv(t,a))&&(A=ns(u,"onBeforeInput"),0<A.length&&(E=new of("onBeforeInput","beforeinput",null,a,g),b.push({event:E,listeners:A}),E.data=M)),l1(b,t,u,a,g)}Ym(b,e)})}function xr(t,e,a){return{instance:t,listener:e,currentTarget:a}}function ns(t,e){for(var a=e+"Capture",i=[];t!==null;){var l=t,n=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||n===null||(l=dr(t,a),l!=null&&i.unshift(xr(t,l,n)),l=dr(t,e),l!=null&&i.push(xr(t,l,n))),t.tag===3)return i;t=t.return}return[]}function r1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function th(t,e,a,i,l){for(var n=e._reactName,r=[];a!==null&&a!==i;){var o=a,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===i)break;o!==5&&o!==26&&o!==27||u===null||(s=u,l?(u=dr(a,n),u!=null&&r.unshift(xr(a,u,s))):l||(u=dr(a,n),u!=null&&r.push(xr(a,u,s)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var o1=/\r\n?/g,s1=/\u0000|\uFFFD/g;function eh(t){return(typeof t=="string"?t:""+t).replace(o1,`
`).replace(s1,"")}function Zm(t,e){return e=eh(e),eh(t)===e}function pt(t,e,a,i,l,n){switch(a){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||$l(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&$l(t,""+i);break;case"className":oo(t,"class",i);break;case"tabIndex":oo(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":oo(t,a,i);break;case"style":Bh(t,i,n);break;case"data":if(e!=="object"){oo(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(a);break}i=wo(""+i),t.setAttribute(a,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(a==="formAction"?(e!=="input"&&pt(t,e,"name",l.name,l,null),pt(t,e,"formEncType",l.formEncType,l,null),pt(t,e,"formMethod",l.formMethod,l,null),pt(t,e,"formTarget",l.formTarget,l,null)):(pt(t,e,"encType",l.encType,l,null),pt(t,e,"method",l.method,l,null),pt(t,e,"target",l.target,l,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(a);break}i=wo(""+i),t.setAttribute(a,i);break;case"onClick":i!=null&&(t.onclick=Ra);break;case"onScroll":i!=null&&I("scroll",t);break;case"onScrollEnd":i!=null&&I("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(x(61));if(a=i.__html,a!=null){if(l.children!=null)throw Error(x(60));t.innerHTML=a}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}a=wo(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,""+i):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":i===!0?t.setAttribute(a,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,i):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(a,i):t.removeAttribute(a);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(a):t.setAttribute(a,i);break;case"popover":I("beforetoggle",t),I("toggle",t),So(t,"popover",i);break;case"xlinkActuate":Ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ta(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ta(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ta(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ta(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":So(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Hy.get(a)||a,So(t,a,i))}}function Nc(t,e,a,i,l,n){switch(a){case"style":Bh(t,i,n);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(x(61));if(a=i.__html,a!=null){if(l.children!=null)throw Error(x(60));t.innerHTML=a}}break;case"children":typeof i=="string"?$l(t,i):(typeof i=="number"||typeof i=="bigint")&&$l(t,""+i);break;case"onScroll":i!=null&&I("scroll",t);break;case"onScrollEnd":i!=null&&I("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Ra);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Lh.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),e=a.slice(2,l?a.length-7:void 0),n=t[ke]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(e,n,l),typeof i=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,i,l);break t}a in t?t[a]=i:i===!0?t.setAttribute(a,""):So(t,a,i)}}}function le(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":I("error",t),I("load",t);var i=!1,l=!1,n;for(n in a)if(a.hasOwnProperty(n)){var r=a[n];if(r!=null)switch(n){case"src":i=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(x(137,e));default:pt(t,e,n,r,a,null)}}l&&pt(t,e,"srcSet",a.srcSet,a,null),i&&pt(t,e,"src",a.src,a,null);return;case"input":I("invalid",t);var o=n=r=l=null,s=null,u=null;for(i in a)if(a.hasOwnProperty(i)){var g=a[i];if(g!=null)switch(i){case"name":l=g;break;case"type":r=g;break;case"checked":s=g;break;case"defaultChecked":u=g;break;case"value":n=g;break;case"defaultValue":o=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(x(137,e));break;default:pt(t,e,i,g,a,null)}}Gh(t,n,o,s,u,r,l,!1);return;case"select":I("invalid",t),i=r=n=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":n=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:pt(t,e,l,o,a,null)}e=n,a=r,t.multiple=!!i,e!=null?Bl(t,!!i,e,!1):a!=null&&Bl(t,!!i,a,!0);return;case"textarea":I("invalid",t),n=l=i=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":l=o;break;case"children":n=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(x(91));break;default:pt(t,e,r,o,a,null)}Qh(t,i,l,n);return;case"option":for(s in a)a.hasOwnProperty(s)&&(i=a[s],i!=null)&&(s==="selected"?t.selected=i&&typeof i!="function"&&typeof i!="symbol":pt(t,e,s,i,a,null));return;case"dialog":I("beforetoggle",t),I("toggle",t),I("cancel",t),I("close",t);break;case"iframe":case"object":I("load",t);break;case"video":case"audio":for(i=0;i<_r.length;i++)I(_r[i],t);break;case"image":I("error",t),I("load",t);break;case"details":I("toggle",t);break;case"embed":case"source":case"link":I("error",t),I("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(i=a[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(x(137,e));default:pt(t,e,u,i,a,null)}return;default:if(Fc(e)){for(g in a)a.hasOwnProperty(g)&&(i=a[g],i!==void 0&&Nc(t,e,g,i,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(i=a[o],i!=null&&pt(t,e,o,i,a,null))}function u1(t,e,a,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,n=null,r=null,o=null,s=null,u=null,g=null;for(d in a){var b=a[d];if(a.hasOwnProperty(d)&&b!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":s=b;default:i.hasOwnProperty(d)||pt(t,e,d,null,i,b)}}for(var f in i){var d=i[f];if(b=a[f],i.hasOwnProperty(f)&&(d!=null||b!=null))switch(f){case"type":n=d;break;case"name":l=d;break;case"checked":u=d;break;case"defaultChecked":g=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(x(137,e));break;default:d!==b&&pt(t,e,f,d,i,b)}}lc(t,r,o,s,u,g,n,l);return;case"select":d=r=o=f=null;for(n in a)if(s=a[n],a.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":d=s;default:i.hasOwnProperty(n)||pt(t,e,n,null,i,s)}for(l in i)if(n=i[l],s=a[l],i.hasOwnProperty(l)&&(n!=null||s!=null))switch(l){case"value":f=n;break;case"defaultValue":o=n;break;case"multiple":r=n;default:n!==s&&pt(t,e,l,n,i,s)}e=o,a=r,i=d,f!=null?Bl(t,!!a,f,!1):!!i!=!!a&&(e!=null?Bl(t,!!a,e,!0):Bl(t,!!a,a?[]:"",!1));return;case"textarea":d=f=null;for(o in a)if(l=a[o],a.hasOwnProperty(o)&&l!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:pt(t,e,o,null,i,l)}for(r in i)if(l=i[r],n=a[r],i.hasOwnProperty(r)&&(l!=null||n!=null))switch(r){case"value":f=l;break;case"defaultValue":d=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(x(91));break;default:l!==n&&pt(t,e,r,l,i,n)}jh(t,f,d);return;case"option":for(var w in a)f=a[w],a.hasOwnProperty(w)&&f!=null&&!i.hasOwnProperty(w)&&(w==="selected"?t.selected=!1:pt(t,e,w,null,i,f));for(s in i)f=i[s],d=a[s],i.hasOwnProperty(s)&&f!==d&&(f!=null||d!=null)&&(s==="selected"?t.selected=f&&typeof f!="function"&&typeof f!="symbol":pt(t,e,s,f,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var z in a)f=a[z],a.hasOwnProperty(z)&&f!=null&&!i.hasOwnProperty(z)&&pt(t,e,z,null,i,f);for(u in i)if(f=i[u],d=a[u],i.hasOwnProperty(u)&&f!==d&&(f!=null||d!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(x(137,e));break;default:pt(t,e,u,f,i,d)}return;default:if(Fc(e)){for(var N in a)f=a[N],a.hasOwnProperty(N)&&f!==void 0&&!i.hasOwnProperty(N)&&Nc(t,e,N,void 0,i,f);for(g in i)f=i[g],d=a[g],!i.hasOwnProperty(g)||f===d||f===void 0&&d===void 0||Nc(t,e,g,f,i,d);return}}for(var p in a)f=a[p],a.hasOwnProperty(p)&&f!=null&&!i.hasOwnProperty(p)&&pt(t,e,p,null,i,f);for(b in i)f=i[b],d=a[b],!i.hasOwnProperty(b)||f===d||f==null&&d==null||pt(t,e,b,f,i,d)}function ah(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function c1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),i=0;i<a.length;i++){var l=a[i],n=l.transferSize,r=l.initiatorType,o=l.duration;if(n&&o&&ah(r)){for(r=0,o=l.responseEnd,i+=1;i<a.length;i++){var s=a[i],u=s.startTime;if(u>o)break;var g=s.transferSize,b=s.initiatorType;g&&ah(b)&&(s=s.responseEnd,r+=g*(s<o?1:(o-u)/(s-u)))}if(--i,e+=8*(n+r)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Cc=null,Rc=null;function rs(t){return t.nodeType===9?t:t.ownerDocument}function ih(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Vm(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Lc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vu=null;function p1(){var t=window.event;return t&&t.type==="popstate"?t===Vu?!1:(Vu=t,!0):(Vu=null,!1)}var Km=typeof setTimeout=="function"?setTimeout:void 0,d1=typeof clearTimeout=="function"?clearTimeout:void 0,lh=typeof Promise=="function"?Promise:void 0,f1=typeof queueMicrotask=="function"?queueMicrotask:typeof lh!="undefined"?function(t){return lh.resolve(null).then(t).catch(h1)}:Km;function h1(t){setTimeout(function(){throw t})}function ki(t){return t==="head"}function nh(t,e){var a=e,i=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(i===0){t.removeChild(l),nn(e);return}i--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")i++;else if(a==="html")cr(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,cr(a);for(var n=a.firstChild;n;){var r=n.nextSibling,o=n.nodeName;n[qr]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&n.rel.toLowerCase()==="stylesheet"||a.removeChild(n),n=r}}else a==="body"&&cr(t.ownerDocument.body);a=l}while(a);nn(e)}function rh(t,e){var a=t;t=0;do{var i=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=i}while(a)}function Uc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Uc(a),Jc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function g1(t,e,a,i){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[qr])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(n=t.getAttribute("rel"),n==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(n!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(n=t.getAttribute("src"),(n!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&n&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var n=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===n)return t}else return t;if(t=We(t.nextSibling),t===null)break}return null}function m1(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=We(t.nextSibling),t===null))return null;return t}function Jm(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=We(t.nextSibling),t===null))return null;return t}function Hc(t){return t.data==="$?"||t.data==="$~"}function Gc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function b1(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var i=function(){e(),a.removeEventListener("DOMContentLoaded",i)};a.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function We(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var jc=null;function oh(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return We(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function sh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Fm(t,e,a){switch(e=rs(a),t){case"html":if(t=e.documentElement,!t)throw Error(x(452));return t;case"head":if(t=e.head,!t)throw Error(x(453));return t;case"body":if(t=e.body,!t)throw Error(x(454));return t;default:throw Error(x(451))}}function cr(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Jc(t)}var Ie=new Map,uh=new Set;function os(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Za=rt.d;rt.d={f:y1,r:v1,D:_1,C:x1,L:S1,m:w1,X:z1,S:k1,M:E1};function y1(){var t=Za.f(),e=ks();return t||e}function v1(t){var e=on(t);e!==null&&e.tag===5&&e.type==="form"?Bg(e):Za.r(t)}var pn=typeof document=="undefined"?null:document;function $m(t,e,a){var i=pn;if(i&&typeof e=="string"&&e){var l=Ke(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),uh.has(l)||(uh.add(l),t={rel:t,crossOrigin:a,href:e},i.querySelector(l)===null&&(e=i.createElement("link"),le(e,"link",t),It(e),i.head.appendChild(e)))}}function _1(t){Za.D(t),$m("dns-prefetch",t,null)}function x1(t,e){Za.C(t,e),$m("preconnect",t,e)}function S1(t,e,a){Za.L(t,e,a);var i=pn;if(i&&t&&e){var l='link[rel="preload"][as="'+Ke(e)+'"]';e==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ke(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ke(a.imageSizes)+'"]')):l+='[href="'+Ke(t)+'"]';var n=l;switch(e){case"style":n=ln(t);break;case"script":n=dn(t)}Ie.has(n)||(t=yt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Ie.set(n,t),i.querySelector(l)!==null||e==="style"&&i.querySelector(Rr(n))||e==="script"&&i.querySelector(Lr(n))||(e=i.createElement("link"),le(e,"link",t),It(e),i.head.appendChild(e)))}}function w1(t,e){Za.m(t,e);var a=pn;if(a&&t){var i=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Ke(i)+'"][href="'+Ke(t)+'"]',n=l;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=dn(t)}if(!Ie.has(n)&&(t=yt({rel:"modulepreload",href:t},e),Ie.set(n,t),a.querySelector(l)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Lr(n)))return}i=a.createElement("link"),le(i,"link",t),It(i),a.head.appendChild(i)}}}function k1(t,e,a){Za.S(t,e,a);var i=pn;if(i&&t){var l=Ql(i).hoistableStyles,n=ln(t);e=e||"default";var r=l.get(n);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Rr(n)))o.loading=5;else{t=yt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Ie.get(n))&&Np(t,a);var s=r=i.createElement("link");It(s),le(s,"link",t),s._p=new Promise(function(u,g){s.onload=u,s.onerror=g}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,No(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},l.set(n,r)}}}function z1(t,e){Za.X(t,e);var a=pn;if(a&&t){var i=Ql(a).hoistableScripts,l=dn(t),n=i.get(l);n||(n=a.querySelector(Lr(l)),n||(t=yt({src:t,async:!0},e),(e=Ie.get(l))&&Cp(t,e),n=a.createElement("script"),It(n),le(n,"link",t),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(l,n))}}function E1(t,e){Za.M(t,e);var a=pn;if(a&&t){var i=Ql(a).hoistableScripts,l=dn(t),n=i.get(l);n||(n=a.querySelector(Lr(l)),n||(t=yt({src:t,async:!0,type:"module"},e),(e=Ie.get(l))&&Cp(t,e),n=a.createElement("script"),It(n),le(n,"link",t),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(l,n))}}function ch(t,e,a,i){var l=(l=ci.current)?os(l):null;if(!l)throw Error(x(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=ln(a.href),a=Ql(l).hoistableStyles,i=a.get(e),i||(i={type:"style",instance:null,count:0,state:null},a.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ln(a.href);var n=Ql(l).hoistableStyles,r=n.get(t);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(t,r),(n=l.querySelector(Rr(t)))&&!n._p&&(r.instance=n,r.state.loading=5),Ie.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ie.set(t,a),n||T1(l,t,a,r.state))),e&&i===null)throw Error(x(528,""));return r}if(e&&i!==null)throw Error(x(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=dn(a),a=Ql(l).hoistableScripts,i=a.get(e),i||(i={type:"script",instance:null,count:0,state:null},a.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(x(444,t))}}function ln(t){return'href="'+Ke(t)+'"'}function Rr(t){return'link[rel="stylesheet"]['+t+"]"}function Wm(t){return yt({},t,{"data-precedence":t.precedence,precedence:null})}function T1(t,e,a,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),le(e,"link",a),It(e),t.head.appendChild(e))}function dn(t){return'[src="'+Ke(t)+'"]'}function Lr(t){return"script[async]"+t}function ph(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Ke(a.href)+'"]');if(i)return e.instance=i,It(i),i;var l=yt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),It(i),le(i,"style",l),No(i,a.precedence,t),e.instance=i;case"stylesheet":l=ln(a.href);var n=t.querySelector(Rr(l));if(n)return e.state.loading|=4,e.instance=n,It(n),n;i=Wm(a),(l=Ie.get(l))&&Np(i,l),n=(t.ownerDocument||t).createElement("link"),It(n);var r=n;return r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),le(n,"link",i),e.state.loading|=4,No(n,a.precedence,t),e.instance=n;case"script":return n=dn(a.src),(l=t.querySelector(Lr(n)))?(e.instance=l,It(l),l):(i=a,(l=Ie.get(n))&&(i=yt({},a),Cp(i,l)),t=t.ownerDocument||t,l=t.createElement("script"),It(l),le(l,"link",i),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(x(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,No(i,a.precedence,t));return e.instance}function No(t,e,a){for(var i=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=i.length?i[i.length-1]:null,n=l,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)n=o;else if(n!==l)break}n?n.parentNode.insertBefore(t,n.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Np(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Cp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Co=null;function dh(t,e,a){if(Co===null){var i=new Map,l=Co=new Map;l.set(a,i)}else l=Co,i=l.get(a),i||(i=new Map,l.set(a,i));if(i.has(t))return i;for(i.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var n=a[l];if(!(n[qr]||n[ee]||t==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var r=n.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(n):i.set(r,[n])}}return i}function fh(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function O1(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Im(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function q1(t,e,a,i){if(a.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=ln(i.href),n=e.querySelector(Rr(l));if(n){e=n._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ss.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=n,It(n);return}n=e.ownerDocument||e,i=Wm(i),(l=Ie.get(l))&&Np(i,l),n=n.createElement("link"),It(n);var r=n;r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),le(n,"link",i),a.instance=n}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ss.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Ku=0;function A1(t,e){return t.stylesheets&&t.count===0&&Ro(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var i=setTimeout(function(){if(t.stylesheets&&Ro(t,t.stylesheets),t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}},6e4+e);0<t.imgBytes&&Ku===0&&(Ku=62500*c1());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ro(t,t.stylesheets),t.unsuspend)){var n=t.unsuspend;t.unsuspend=null,n()}},(t.imgBytes>Ku?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(l)}}:null}function ss(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ro(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var us=null;function Ro(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,us=new Map,e.forEach(M1,t),us=null,ss.call(t))}function M1(t,e){if(!(e.state.loading&4)){var a=us.get(t);if(a)var i=a.get(null);else{a=new Map,us.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<l.length;n++){var r=l[n];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),i=r)}i&&a.set(null,i)}l=e.instance,r=l.getAttribute("data-precedence"),n=a.get(r)||i,n===i&&a.set(null,l),a.set(r,l),this.count++,i=ss.bind(this),l.addEventListener("load",i),l.addEventListener("error",i),n?n.parentNode.insertBefore(l,n.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Sr={$$typeof:Ca,Provider:null,Consumer:null,_currentValue:Vi,_currentValue2:Vi,_threadCount:0};function D1(t,e,a,i,l,n,r,o,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vu(0),this.hiddenUpdates=vu(null),this.identifierPrefix=i,this.onUncaughtError=l,this.onCaughtError=n,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Pm(t,e,a,i,l,n,r,o,s,u,g,b){return t=new D1(t,e,a,r,s,u,g,b,o),e=1,n===!0&&(e|=24),n=Ae(3,null,null,e),t.current=n,n.stateNode=t,e=rp(),e.refCount++,t.pooledCache=e,e.refCount++,n.memoizedState={element:i,isDehydrated:a,cache:e},up(n),t}function tb(t){return t?(t=Ul,t):Ul}function eb(t,e,a,i,l,n){l=tb(l),i.context===null?i.context=l:i.pendingContext=l,i=di(e),i.payload={element:a},n=n===void 0?null:n,n!==null&&(i.callback=n),a=fi(t,i,e),a!==null&&(we(a,t,e),ar(a,t,e))}function hh(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Rp(t,e){hh(t,e),(t=t.alternate)&&hh(t,e)}function ab(t){if(t.tag===13||t.tag===31){var e=nl(t,67108864);e!==null&&we(e,t,67108864),Rp(t,67108864)}}function gh(t){if(t.tag===13||t.tag===31){var e=Re();e=Vc(e);var a=nl(t,e);a!==null&&we(a,t,e),Rp(t,e)}}var cs=!0;function N1(t,e,a,i){var l=B.T;B.T=null;var n=rt.p;try{rt.p=2,Lp(t,e,a,i)}finally{rt.p=n,B.T=l}}function C1(t,e,a,i){var l=B.T;B.T=null;var n=rt.p;try{rt.p=8,Lp(t,e,a,i)}finally{rt.p=n,B.T=l}}function Lp(t,e,a,i){if(cs){var l=Qc(i);if(l===null)Zu(t,e,i,ps,a),mh(t,i);else if(L1(l,t,e,a,i))i.stopPropagation();else if(mh(t,i),e&4&&-1<R1.indexOf(t)){for(;l!==null;){var n=on(l);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var r=Yi(n.pendingLanes);if(r!==0){var o=n;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var s=1<<31-Ce(r);o.entanglements[1]|=s,r&=~s}ma(n),(nt&6)===0&&(ts=De()+500,Cr(0,!1))}}break;case 31:case 13:o=nl(n,2),o!==null&&we(o,n,2),ks(),Rp(n,2)}if(n=Qc(i),n===null&&Zu(t,e,i,ps,a),n===l)break;l=n}l!==null&&i.stopPropagation()}else Zu(t,e,i,null,a)}}function Qc(t){return t=$c(t),Up(t)}var ps=null;function Up(t){if(ps=null,t=Ml(t),t!==null){var e=zr(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Sh(e),t!==null)return t;t=null}else if(a===31){if(t=wh(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ps=t,null}function ib(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Sy()){case Th:return 2;case Oh:return 8;case jo:case wy:return 32;case qh:return 268435456;default:return 32}default:return 32}}var Bc=!1,mi=null,bi=null,yi=null,wr=new Map,kr=new Map,li=[],R1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mh(t,e){switch(t){case"focusin":case"focusout":mi=null;break;case"dragenter":case"dragleave":bi=null;break;case"mouseover":case"mouseout":yi=null;break;case"pointerover":case"pointerout":wr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":kr.delete(e.pointerId)}}function Zn(t,e,a,i,l,n){return t===null||t.nativeEvent!==n?(t={blockedOn:e,domEventName:a,eventSystemFlags:i,nativeEvent:n,targetContainers:[l]},e!==null&&(e=on(e),e!==null&&ab(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function L1(t,e,a,i,l){switch(e){case"focusin":return mi=Zn(mi,t,e,a,i,l),!0;case"dragenter":return bi=Zn(bi,t,e,a,i,l),!0;case"mouseover":return yi=Zn(yi,t,e,a,i,l),!0;case"pointerover":var n=l.pointerId;return wr.set(n,Zn(wr.get(n)||null,t,e,a,i,l)),!0;case"gotpointercapture":return n=l.pointerId,kr.set(n,Zn(kr.get(n)||null,t,e,a,i,l)),!0}return!1}function lb(t){var e=Ml(t.target);if(e!==null){var a=zr(e);if(a!==null){if(e=a.tag,e===13){if(e=Sh(a),e!==null){t.blockedOn=e,Id(t.priority,function(){gh(a)});return}}else if(e===31){if(e=wh(a),e!==null){t.blockedOn=e,Id(t.priority,function(){gh(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Lo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Qc(t.nativeEvent);if(a===null){a=t.nativeEvent;var i=new a.constructor(a.type,a);rc=i,a.target.dispatchEvent(i),rc=null}else return e=on(a),e!==null&&ab(e),t.blockedOn=a,!1;e.shift()}return!0}function bh(t,e,a){Lo(t)&&a.delete(e)}function U1(){Bc=!1,mi!==null&&Lo(mi)&&(mi=null),bi!==null&&Lo(bi)&&(bi=null),yi!==null&&Lo(yi)&&(yi=null),wr.forEach(bh),kr.forEach(bh)}function _o(t,e){t.blockedOn===e&&(t.blockedOn=null,Bc||(Bc=!0,Ft.unstable_scheduleCallback(Ft.unstable_NormalPriority,U1)))}var xo=null;function yh(t){xo!==t&&(xo=t,Ft.unstable_scheduleCallback(Ft.unstable_NormalPriority,function(){xo===t&&(xo=null);for(var e=0;e<t.length;e+=3){var a=t[e],i=t[e+1],l=t[e+2];if(typeof i!="function"){if(Up(i||a)===null)continue;break}var n=on(a);n!==null&&(t.splice(e,3),e-=3,Sc(n,{pending:!0,data:l,method:a.method,action:i},i,l))}}))}function nn(t){function e(s){return _o(s,t)}mi!==null&&_o(mi,t),bi!==null&&_o(bi,t),yi!==null&&_o(yi,t),wr.forEach(e),kr.forEach(e);for(var a=0;a<li.length;a++){var i=li[a];i.blockedOn===t&&(i.blockedOn=null)}for(;0<li.length&&(a=li[0],a.blockedOn===null);)lb(a),a.blockedOn===null&&li.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(i=0;i<a.length;i+=3){var l=a[i],n=a[i+1],r=l[ke]||null;if(typeof n=="function")r||yh(a);else if(r){var o=null;if(n&&n.hasAttribute("formAction")){if(l=n,r=n[ke]||null)o=r.formAction;else if(Up(l)!==null)continue}else o=r.action;typeof o=="function"?a[i+1]=o:(a.splice(i,3),i-=3),yh(a)}}}function nb(){function t(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(r){return l=r})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),i||setTimeout(a,20)}function a(){if(!i&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Hp(t){this._internalRoot=t}Ts.prototype.render=Hp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(x(409));var a=e.current,i=Re();eb(a,i,t,e,null,null)};Ts.prototype.unmount=Hp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;eb(t.current,2,null,t,null,null),ks(),e[rn]=null}};function Ts(t){this._internalRoot=t}Ts.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ch();t={blockedOn:null,target:t,priority:e};for(var a=0;a<li.length&&e!==0&&e<li[a].priority;a++);li.splice(a,0,t),a===0&&lb(t)}};var vh=_h.version;if(vh!=="19.2.8")throw Error(x(527,vh,"19.2.8"));rt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(x(188)):(t=Object.keys(t).join(","),Error(x(268,t)));return t=gy(e),t=t!==null?kh(t):null,t=t===null?null:t.stateNode,t};var H1={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Vn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Vn.isDisabled&&Vn.supportsFiber))try{Er=Vn.inject(H1),Ne=Vn}catch{}var Vn;Os.createRoot=function(t,e){if(!xh(t))throw Error(x(299));var a=!1,i="",l=$g,n=Wg,r=Ig;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(n=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Pm(t,1,!1,null,null,a,i,null,l,n,r,nb),t[rn]=e.current,Dp(t),new Hp(e)};Os.hydrateRoot=function(t,e,a){if(!xh(t))throw Error(x(299));var i=!1,l="",n=$g,r=Wg,o=Ig,s=null;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),e=Pm(t,1,!0,e,a!=null?a:null,i,l,s,n,r,o,nb),e.context=tb(null),a=e.current,i=Re(),i=Vc(i),l=di(i),l.callback=null,fi(a,l,i),a=i,e.current.lanes=a,Or(e,a),ma(e),t[rn]=e.current,Dp(t),new Ts(e)};Os.version="19.2.8"});var ub=ua((J_,sb)=>{"use strict";function ob(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ob)}catch(t){console.error(t)}}ob(),sb.exports=rb()});var pb=ua(qs=>{"use strict";var G1=Symbol.for("react.transitional.element"),j1=Symbol.for("react.fragment");function cb(t,e,a){var i=null;if(a!==void 0&&(i=""+a),e.key!==void 0&&(i=""+e.key),"key"in e){a={};for(var l in e)l!=="key"&&(a[l]=e[l])}else a=e;return e=a.ref,{$$typeof:G1,type:t,key:i,ref:e!==void 0?e:null,props:a}}qs.Fragment=j1;qs.jsx=cb;qs.jsxs=cb});var vt=ua(($_,db)=>{"use strict";db.exports=pb()});var vl=K(Kt()),G0=K(ub());var fn=K(Kt(),1),fb=K(vt(),1),Gp=fn.createContext(void 0),jp=t=>{let e=fn.useContext(Gp);if(t)return t;if(!e)throw new Error("No QueryClient set, use QueryClientProvider to set one");return e},Qp=({client:t,children:e})=>(fn.useEffect(()=>(t.mount(),()=>{t.unmount()}),[t]),(0,fb.jsx)(Gp.Provider,{value:t,children:e}));var Q1={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:t=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:t=>clearInterval(t)},zi,Bp,hb,B1=(hb=class{constructor(){L(this,zi,Q1);L(this,Bp,!1)}setTimeoutProvider(t){O(this,zi,t)}setTimeout(t,e){return h(this,zi).setTimeout(t,e)}clearTimeout(t){h(this,zi).clearTimeout(t)}setInterval(t,e){return h(this,zi).setInterval(t,e)}clearInterval(t){h(this,zi).clearInterval(t)}},zi=new WeakMap,Bp=new WeakMap,hb),ba=new B1;function gb(t){setTimeout(t,0)}var Xp=typeof window=="undefined"||"Deno"in globalThis;function Nt(){}function yb(t,e){return typeof t=="function"?t(e):t}function As(t){return typeof t=="number"&&t>=0&&t!==1/0}function Ms(t,e){return Math.max(t+(e||0)-Date.now(),0)}function _t(t,e){return typeof t=="function"?t(e):t}function Ds(t,e){let{type:a="all",exact:i,fetchStatus:l,predicate:n,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Ur(r,e.options))return!1}else if(!Ei(e.queryKey,r))return!1}if(a!=="all"){let s=e.isActive();if(a==="active"&&!s||a==="inactive"&&s)return!1}return!(typeof o=="boolean"&&e.isStale()!==o||l&&l!==e.state.fetchStatus||n&&!n(e))}function Ns(t,e){let{exact:a,status:i,predicate:l,mutationKey:n}=t;if(n){if(!e.options.mutationKey)return!1;if(a){if(ol(e.options.mutationKey)!==ol(n))return!1}else if(!Ei(e.options.mutationKey,n))return!1}return!(i&&e.state.status!==i||l&&!l(e))}function Ur(t,e){return((e==null?void 0:e.queryKeyHashFn)||ol)(t)}function ol(t){return JSON.stringify(t,(e,a)=>Yp(a)?Object.keys(a).sort().reduce((i,l)=>(i[l]=a[l],i),{}):a)}function Ei(t,e){if(t===e)return!0;if(typeof t!=typeof e)return!1;if(t&&e&&typeof t=="object"&&typeof e=="object"){if(Array.isArray(t)&&Array.isArray(e)){for(let i=0;i<e.length;i++)if(!Ei(t[i],e[i]))return!1;return!0}let a=Object.keys(e);for(let i of a)if(!Ei(t[i],e[i]))return!1;return!0}return!1}var Y1=Object.prototype.hasOwnProperty;function Zp(t,e,a=0){if(t===e)return t;if(a>500)return e;let i=mb(t)&&mb(e);if(!i&&!(Yp(t)&&Yp(e)))return e;let l=(i?t:Object.keys(t)).length,n=i?e:Object.keys(e),r=n.length,o=i?new Array(r):{},s=0;for(let u=0;u<r;u++){let g=i?u:n[u],b=t[g],f=e[g];if(b===f){o[g]=b,(i?u<l:Y1.call(t,g))&&s++;continue}if(b===null||f===null||typeof b!="object"||typeof f!="object"){o[g]=f;continue}let d=Zp(b,f,a+1);o[g]=d,d===b&&s++}return l===r&&s===l?t:o}function Cs(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let a in t)if(t[a]!==e[a])return!1;return!0}function mb(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Yp(t){if(!bb(t))return!1;let e=t.constructor;if(e===void 0)return!0;let a=e.prototype;return!(!bb(a)||!a.hasOwnProperty("isPrototypeOf")||Object.getPrototypeOf(t)!==Object.prototype)}function bb(t){return Object.prototype.toString.call(t)==="[object Object]"}function vb(t){return new Promise(e=>{ba.setTimeout(e,t)})}function Hr(t,e,a){return typeof a.structuralSharing=="function"?a.structuralSharing(t,e):a.structuralSharing!==!1?Zp(t,e):e}function _b(t,e,a=0){let i=[...t,e];return a&&i.length>a?i.slice(1):i}function xb(t,e,a=0){let i=[e,...t];return a&&i.length>a?i.slice(0,-1):i}var hn=Symbol();function Rs(t,e){return!t.queryFn&&(e!=null&&e.initialPromise)?()=>e.initialPromise:!t.queryFn||t.queryFn===hn?()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)):t.queryFn}function Ls(t,e){return typeof t=="function"?t(...e):!!t}function Sb(t,e,a){let i=!1,l;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>(l!=null||(l=e()),i||(i=!0,l.aborted?a():l.addEventListener("abort",a,{once:!0})),l)}),t}var X1=()=>Xp,gn=()=>X1();var ya=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var sl,Ti,mn,wb,Z1=(wb=class extends ya{constructor(){super();L(this,sl);L(this,Ti);L(this,mn);O(this,mn,e=>{if(typeof window!="undefined"&&window.addEventListener){let a=()=>e();return window.addEventListener("visibilitychange",a,!1),()=>{window.removeEventListener("visibilitychange",a)}}})}onSubscribe(){h(this,Ti)||this.setEventListener(h(this,mn))}onUnsubscribe(){var e;this.hasListeners()||((e=h(this,Ti))==null||e.call(this),O(this,Ti,void 0))}setEventListener(e){var a;O(this,mn,e),(a=h(this,Ti))==null||a.call(this),O(this,Ti,e(i=>{typeof i=="boolean"?this.setFocused(i):this.onFocus()}))}setFocused(e){h(this,sl)!==e&&(O(this,sl,e),this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(a=>{a(e)})}isFocused(){var e;return typeof h(this,sl)=="boolean"?h(this,sl):((e=globalThis.document)==null?void 0:e.visibilityState)!=="hidden"}},sl=new WeakMap,Ti=new WeakMap,mn=new WeakMap,wb),bn=new Z1;var kb=gb;function V1(){let t=[],e=0,a=o=>{o()},i=o=>{o()},l=kb,n=o=>{e?t.push(o):l(()=>{a(o)})},r=()=>{let o=t;t=[],o.length&&l(()=>{i(()=>{o.forEach(s=>{a(s)})})})};return{batch:o=>{let s;e++;try{s=o()}finally{e--,e||r()}return s},batchCalls:o=>(...s)=>{n(()=>{o(...s)})},schedule:n,setNotifyFunction:o=>{a=o},setBatchNotifyFunction:o=>{i=o},setScheduler:o=>{l=o}}}var xt=V1();var yn,Oi,vn,zb,K1=(zb=class extends ya{constructor(){super();L(this,yn,!0);L(this,Oi);L(this,vn);O(this,vn,e=>{if(typeof window!="undefined"&&window.addEventListener){let a=()=>e(!0),i=()=>e(!1);return window.addEventListener("online",a,!1),window.addEventListener("offline",i,!1),()=>{window.removeEventListener("online",a),window.removeEventListener("offline",i)}}})}onSubscribe(){h(this,Oi)||this.setEventListener(h(this,vn))}onUnsubscribe(){var e;this.hasListeners()||((e=h(this,Oi))==null||e.call(this),O(this,Oi,void 0))}setEventListener(e){var a;O(this,vn,e),(a=h(this,Oi))==null||a.call(this),O(this,Oi,e(this.setOnline.bind(this)))}setOnline(e){h(this,yn)!==e&&(O(this,yn,e),this.listeners.forEach(a=>{a(e)}))}isOnline(){return h(this,yn)}},yn=new WeakMap,Oi=new WeakMap,vn=new WeakMap,zb),_n=new K1;function J1(t){return Math.min(1e3*2**t,3e4)}function Vp(t){return(t!=null?t:"online")==="online"?_n.isOnline():!0}var Us=class extends Error{constructor(t){super("CancelledError"),this.revert=t==null?void 0:t.revert,this.silent=t==null?void 0:t.silent}};function Hs(t){let e=!1,a=0,i,l="pending",n,r,o=new Promise((c,m)=>{n=c,r=m});o.catch(Nt);let s=()=>l!=="pending",u=c=>{var m;if(!s()){let y=new Us(c);z(y),(m=t.onCancel)==null||m.call(t,y)}},g=()=>{e=!0},b=()=>{e=!1},f=()=>bn.isFocused()&&(t.networkMode==="always"||_n.isOnline())&&t.canRun(),d=()=>Vp(t.networkMode)&&t.canRun(),w=c=>{s()||(i==null||i(),l="resolved",n(c))},z=c=>{s()||(i==null||i(),l="rejected",r(c))},N=()=>new Promise(c=>{var m;i=y=>{(s()||f())&&c(y)},(m=t.onPause)==null||m.call(t)}).then(()=>{var c;i=void 0,s()||(c=t.onContinue)==null||c.call(t)}),p=()=>{if(s())return;let c,m=a===0?t.initialPromise:void 0;try{c=m!=null?m:t.fn()}catch(y){c=Promise.reject(y)}Promise.resolve(c).then(w).catch(y=>{var A,C,j;if(s())return;let v=(A=t.retry)!=null?A:gn()?0:3,T=(C=t.retryDelay)!=null?C:J1,E=typeof T=="function"?T(a,y):T,M=v===!0||typeof v=="number"&&a<v||typeof v=="function"&&v(a,y);if(e||!M){z(y);return}a++,(j=t.onFail)==null||j.call(t,a,y),vb(E).then(()=>f()?void 0:N()).then(()=>{e?z(y):p()})})};return{promise:o,status:()=>l,cancel:u,continue:()=>(i==null||i(),o),cancelRetry:g,continueRetry:b,canStart:d,start:()=>(d()?p():N().then(p),o)}}var ul,Eb,Gs=(Eb=class{constructor(){L(this,ul)}destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),As(this.gcTime)&&O(this,ul,ba.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t!=null?t:gn()?1/0:3e5)}clearGcTimeout(){h(this,ul)!==void 0&&(ba.clearTimeout(h(this,ul)),O(this,ul,void 0))}},ul=new WeakMap,Eb);function Ob(t){return{onFetch:(e,a)=>{var g,b,f,d,w;let i=e.options,l=(f=(b=(g=e.fetchOptions)==null?void 0:g.meta)==null?void 0:b.fetchMore)==null?void 0:f.direction,n=((d=e.state.data)==null?void 0:d.pages)||[],r=((w=e.state.data)==null?void 0:w.pageParams)||[],o={pages:[],pageParams:[]},s=0,u=async()=>{var m;let z=!1,N=y=>{Sb(y,()=>e.signal,()=>z=!0)},p=Rs(e.options,e.fetchOptions),c=async(y,v,T)=>{if(z)return Promise.reject(e.signal.reason);if(v==null&&y.pages.length)return Promise.resolve(y);let M=(()=>{let Rt={client:e.client,queryKey:e.queryKey,pageParam:v,direction:T?"backward":"forward",meta:e.options.meta};return N(Rt),Rt})(),A=await p(M),{maxPages:C}=e.options,j=T?xb:_b;return{pages:j(y.pages,A,C),pageParams:j(y.pageParams,v,C)}};if(l&&n.length){let y=l==="backward",v=y?F1:Tb,T={pages:n,pageParams:r};o=await c(T,v(i,T),y)}else{let y=t!=null?t:n.length;do{let v=s===0?(m=r[0])!=null?m:i.initialPageParam:Tb(i,o);if(s>0&&v==null)break;o=await c(o,v),s++}while(s<y)}return o};e.options.persister?e.fetchFn=()=>{var z,N;return(N=(z=e.options).persister)==null?void 0:N.call(z,u,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},a)}:e.fetchFn=u}}}function Tb(t,{pages:e,pageParams:a}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,a[i],a):void 0}function F1(t,{pages:e,pageParams:a}){var i;return e.length>0?(i=t.getPreviousPageParam)==null?void 0:i.call(t,e[0],e,a[0],a):void 0}var xn,cl,Sn,Pe,pl,$t,Gr,dl,na,Va,Mb,Db=(Mb=class extends Gs{constructor(e){var a;super();L(this,na);L(this,xn);L(this,cl);L(this,Sn);L(this,Pe);L(this,pl);L(this,$t);L(this,Gr);L(this,dl);O(this,dl,!1),O(this,Gr,e.defaultOptions),this.setOptions(e.options),this.observers=[],O(this,pl,e.client),O(this,Pe,h(this,pl).getQueryCache()),this.queryKey=e.queryKey,this.queryHash=e.queryHash,O(this,cl,Ab(this.options)),this.state=(a=e.state)!=null?a:h(this,cl),this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return h(this,xn)}get promise(){var e;return(e=h(this,$t))==null?void 0:e.promise}setOptions(e){if(this.options={...h(this,Gr),...e},e!=null&&e._type&&O(this,xn,e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let a=Ab(this.options);a.data!==void 0&&(this.setState(qb(a.data,a.dataUpdatedAt)),O(this,cl,a))}}optionalRemove(){!this.observers.length&&this.state.fetchStatus==="idle"&&h(this,Pe).remove(this)}setData(e,a){let i=Hr(this.state.data,e,this.options);return W(this,na,Va).call(this,{data:i,type:"success",dataUpdatedAt:a==null?void 0:a.updatedAt,manual:a==null?void 0:a.manual}),i}setState(e){W(this,na,Va).call(this,{type:"setState",state:e})}cancel(e){var i,l;let a=(i=h(this,$t))==null?void 0:i.promise;return(l=h(this,$t))==null||l.cancel(e),a?a.then(Nt).catch(Nt):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return h(this,cl)}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>_t(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===hn||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.getObserversCount()>0?this.observers.some(e=>_t(e.options.staleTime,this)==="static"):!1}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e==="static"?!1:this.state.isInvalidated?!0:!Ms(this.state.dataUpdatedAt,e)}onFocus(){var e,a;(e=this.observers.find(i=>i.shouldFetchOnWindowFocus()))==null||e.refetch({cancelRefetch:!1}),(a=h(this,$t))==null||a.continue()}onOnline(){var e,a;(e=this.observers.find(i=>i.shouldFetchOnReconnect()))==null||e.refetch({cancelRefetch:!1}),(a=h(this,$t))==null||a.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),h(this,Pe).notify({type:"observerAdded",query:this,observer:e}))}removeObserver(e){let a=this.observers.indexOf(e);a!==-1&&(this.observers.splice(a,1),this.observers.length||(h(this,$t)&&(h(this,dl)||this.state.fetchStatus==="paused"&&this.state.status==="pending"?h(this,$t).cancel({revert:!0}):h(this,$t).cancelRetry()),this.scheduleGc()),h(this,Pe).notify({type:"observerRemoved",query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||W(this,na,Va).call(this,{type:"invalidate"})}async fetch(e,a){var u,g,b,f,d,w,z,N,p,c,m,y;if(this.state.fetchStatus!=="idle"&&((u=h(this,$t))==null?void 0:u.status())!=="rejected"){if(this.state.data!==void 0&&(a!=null&&a.cancelRefetch))this.cancel({silent:!0});else if(h(this,$t))return h(this,$t).continueRetry(),h(this,$t).promise}if(e&&this.setOptions(e),!this.options.queryFn){let v=this.observers.find(T=>T.options.queryFn);v&&this.setOptions(v.options)}let i=new AbortController,l=v=>{Object.defineProperty(v,"signal",{enumerable:!0,get:()=>(O(this,dl,!0),i.signal)})},n=()=>{let v=Rs(this.options,a),E=(()=>{let M={client:h(this,pl),queryKey:this.queryKey,meta:this.meta};return l(M),M})();return O(this,dl,!1),this.options.persister?this.options.persister(v,E,this):v(E)},o=(()=>{let v={fetchOptions:a,options:this.options,queryKey:this.queryKey,client:h(this,pl),state:this.state,fetchFn:n};return l(v),v})();(g=h(this,xn)==="infinite"?Ob(this.options.pages):this.options.behavior)==null||g.onFetch(o,this),O(this,Sn,this.state),(this.state.fetchStatus==="idle"||this.state.fetchMeta!==((b=o.fetchOptions)==null?void 0:b.meta))&&W(this,na,Va).call(this,{type:"fetch",meta:(f=o.fetchOptions)==null?void 0:f.meta});let s=O(this,$t,Hs({initialPromise:a==null?void 0:a.initialPromise,fn:o.fetchFn,onCancel:v=>{v instanceof Us&&v.revert&&this.setState({...h(this,Sn),fetchStatus:"idle"}),i.abort()},onFail:(v,T)=>{W(this,na,Va).call(this,{type:"failed",failureCount:v,error:T})},onPause:()=>{W(this,na,Va).call(this,{type:"pause"})},onContinue:()=>{W(this,na,Va).call(this,{type:"continue"})},retry:o.options.retry,retryDelay:o.options.retryDelay,networkMode:o.options.networkMode,canRun:()=>!0}));try{let v=await s.start();if(v===void 0)throw new Error(`${this.queryHash} data is undefined`);return this.setData(v),(w=(d=h(this,Pe).config).onSuccess)==null||w.call(d,v,this),(N=(z=h(this,Pe).config).onSettled)==null||N.call(z,v,this.state.error,this),v}catch(v){if(v instanceof Us){if(v.silent)return h(this,$t).promise;if(v.revert){if(this.state.data===void 0)throw v;return this.state.data}}throw W(this,na,Va).call(this,{type:"error",error:v}),(c=(p=h(this,Pe).config).onError)==null||c.call(p,v,this),(y=(m=h(this,Pe).config).onSettled)==null||y.call(m,this.state.data,v,this),v}finally{h(this,$t)===s&&O(this,$t,void 0),this.scheduleGc()}}},xn=new WeakMap,cl=new WeakMap,Sn=new WeakMap,Pe=new WeakMap,pl=new WeakMap,$t=new WeakMap,Gr=new WeakMap,dl=new WeakMap,na=new WeakSet,Va=function(e){let a=i=>{var l;switch(e.type){case"failed":return{...i,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...i,fetchStatus:"paused"};case"continue":return{...i,fetchStatus:"fetching"};case"fetch":return{...i,...Kp(i.data,this.options),fetchMeta:(l=e.meta)!=null?l:null};case"success":let n={...i,...qb(e.data,e.dataUpdatedAt),dataUpdateCount:i.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return O(this,Sn,e.manual?n:void 0),n;case"error":let r=e.error;return{...i,error:r,errorUpdateCount:i.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:i.fetchFailureCount+1,fetchFailureReason:r,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...i,isInvalidated:!0};case"setState":return{...i,...e.state}}};this.state=a(this.state),xt.batch(()=>{this.observers.slice().forEach(i=>{i.onQueryUpdate()}),h(this,Pe).notify({query:this,type:"updated",action:e})})},Mb);function Kp(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Vp(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function qb(t,e){return{data:t,dataUpdatedAt:e!=null?e:Date.now(),error:null,isInvalidated:!1,status:"success"}}function Ab(t){let e=typeof t.initialData=="function"?t.initialData():t.initialData,a=e!==void 0,i=a?typeof t.initialDataUpdatedAt=="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:a?i!=null?i:Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:a?"success":"pending",fetchStatus:"idle"}}var he,at,Qr,ge,fl,wn,Ka,Br,kn,zn,hl,gl,qi,En,ot,jr,Jp,Fp,$p,Wp,Ip,Pp,td,ed,Rb,id=(Rb=class extends ya{constructor(e,a){super();L(this,ot);L(this,he);L(this,at);L(this,Qr);L(this,ge);L(this,fl);L(this,wn);L(this,Ka);L(this,Br);L(this,kn);L(this,zn);L(this,hl);L(this,gl);L(this,qi);L(this,En,new Set);this.options=a,O(this,he,e),O(this,Ka,null),this.bindMethods(),this.setOptions(a)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(h(this,at).addObserver(this),Nb(h(this,at),this.options)?W(this,ot,jr).call(this):this.updateResult(),W(this,ot,Ip).call(this))}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return ad(h(this,at),this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return ad(h(this,at),this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,W(this,ot,Pp).call(this),W(this,ot,td).call(this),h(this,at).removeObserver(this)}setOptions(e){let a=this.options,i=h(this,at);if(this.options=h(this,he).defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!="boolean"&&typeof this.options.enabled!="function"&&typeof _t(this.options.enabled,h(this,at))!="boolean")throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");W(this,ot,ed).call(this),h(this,at).setOptions(this.options),a._defaulted&&!Cs(this.options,a)&&h(this,he).getQueryCache().notify({type:"observerOptionsUpdated",query:h(this,at),observer:this});let l=this.hasListeners();l&&Cb(h(this,at),i,this.options,a)&&W(this,ot,jr).call(this),this.updateResult(),l&&(h(this,at)!==i||_t(this.options.enabled,h(this,at))!==_t(a.enabled,h(this,at))||_t(this.options.staleTime,h(this,at))!==_t(a.staleTime,h(this,at)))&&W(this,ot,Fp).call(this);let n=W(this,ot,$p).call(this);l&&(h(this,at)!==i||_t(this.options.enabled,h(this,at))!==_t(a.enabled,h(this,at))||n!==h(this,qi))&&W(this,ot,Wp).call(this,n)}getOptimisticResult(e){let a=h(this,he).getQueryCache().build(h(this,he),e),i=this.createResult(a,e);return Cs(this.getCurrentResult(),i)||(O(this,ge,i),O(this,wn,this.options),O(this,fl,h(this,at).state)),i}getCurrentResult(){return h(this,ge)}trackResult(e,a){return new Proxy(e,{get:(i,l)=>(this.trackProp(l),a==null||a(l),Reflect.get(i,l))})}trackProp(e){h(this,En).add(e)}getCurrentQuery(){return h(this,at)}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let a=h(this,he).defaultQueryOptions(e),i=h(this,he).getQueryCache().build(h(this,he),a),l=()=>{},n,r=new Promise(o=>{n=o,l=h(this,he).getQueryCache().subscribe(s=>{s.type==="updated"&&s.query.queryHash===i.queryHash&&i.state.data!==void 0&&(l(),o(this.createResult(i,a)))})});return Promise.race([i.fetch().then(()=>{let o=this.createResult(i,a);return n==null||n(o),o}).finally(()=>{l()}),r])}fetch(e){var a;return W(this,ot,jr).call(this,{...e,cancelRefetch:(a=e.cancelRefetch)!=null?a:!0}).then(()=>(this.updateResult(),h(this,ge)))}createResult(e,a){var T;let i=h(this,at),l=this.options,n=h(this,ge),r=h(this,fl),o=h(this,wn),s=e!==i?e.state:h(this,Qr),{state:u}=e,g={...u},b=!1,f;if(a._optimisticResults){let E=this.hasListeners(),M=!E&&Nb(e,a),A=E&&Cb(e,i,a,l);(M||A)&&(g={...g,...Kp(u.data,e.options)}),a._optimisticResults==="isRestoring"&&(g.fetchStatus="idle")}let{error:d,errorUpdatedAt:w,status:z}=g;f=g.data;let N=!1;if(a.placeholderData!==void 0&&f===void 0&&z==="pending"){let E;n!=null&&n.isPlaceholderData&&a.placeholderData===(o==null?void 0:o.placeholderData)?(E=n.data,N=!0):E=typeof a.placeholderData=="function"?a.placeholderData((T=h(this,zn))==null?void 0:T.state.data,h(this,zn)):a.placeholderData,E!==void 0&&(z="success",f=Hr(n==null?void 0:n.data,E,a),b=!0)}if(a.select&&f!==void 0&&!N)if(n&&f===(r==null?void 0:r.data)&&a.select===h(this,Br))f=h(this,kn);else try{O(this,Br,a.select),f=a.select(f),f=Hr(n==null?void 0:n.data,f,a),O(this,kn,f),O(this,Ka,null)}catch(E){O(this,Ka,E)}else f===void 0&&O(this,Ka,null);h(this,Ka)&&(d=h(this,Ka),f=h(this,kn),w=Date.now(),z="error",b=!1);let p=g.fetchStatus==="fetching",c=z==="pending",m=z==="error",y=c&&p,v=f!==void 0;return{status:z,fetchStatus:g.fetchStatus,isPending:c,isSuccess:z==="success",isError:m,isInitialLoading:y,isLoading:y,data:f,dataUpdatedAt:g.dataUpdatedAt,error:d,errorUpdatedAt:w,failureCount:g.fetchFailureCount,failureReason:g.fetchFailureReason,errorUpdateCount:g.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:g.dataUpdateCount>s.dataUpdateCount||g.errorUpdateCount>s.errorUpdateCount,isFetching:p,isRefetching:p&&!c,isLoadingError:m&&!v,isPaused:g.fetchStatus==="paused",isPlaceholderData:b,isRefetchError:m&&v,isStale:ld(e,a),refetch:this.refetch,isEnabled:_t(a.enabled,e)!==!1}}updateResult(){let e=h(this,ge),a=this.createResult(h(this,at),this.options);if(O(this,fl,h(this,at).state),O(this,wn,this.options),h(this,fl).data!==void 0&&O(this,zn,h(this,at)),Cs(a,e))return;O(this,ge,a);let l=(()=>{if(!e)return!0;let{notifyOnChangeProps:n}=this.options,r=typeof n=="function"?n():n;if(r==="all"||!r&&!h(this,En).size)return!0;let o=new Set(r!=null?r:h(this,En));return this.options.throwOnError&&o.add("error"),Object.keys(h(this,ge)).some(s=>{let u=s;return h(this,ge)[u]!==e[u]&&o.has(u)})})();xt.batch(()=>{l&&this.listeners.forEach(n=>{n(h(this,ge))}),h(this,he).getQueryCache().notify({query:h(this,at),type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&W(this,ot,Ip).call(this)}},he=new WeakMap,at=new WeakMap,Qr=new WeakMap,ge=new WeakMap,fl=new WeakMap,wn=new WeakMap,Ka=new WeakMap,Br=new WeakMap,kn=new WeakMap,zn=new WeakMap,hl=new WeakMap,gl=new WeakMap,qi=new WeakMap,En=new WeakMap,ot=new WeakSet,jr=function(e){W(this,ot,ed).call(this);let a=h(this,at).fetch(this.options,e);return e!=null&&e.throwOnError||(a=a.catch(Nt)),a},Jp=function(e){return!gn()&&_t(this.options.enabled,h(this,at))!==!1&&As(e)},Fp=function(){W(this,ot,Pp).call(this);let e=_t(this.options.staleTime,h(this,at));if(h(this,ge).isStale||!W(this,ot,Jp).call(this,e))return;let a=Ms(h(this,ge).dataUpdatedAt,e)+1;O(this,hl,ba.setTimeout(()=>{h(this,ge).isStale||this.updateResult()},a))},$p=function(){var e;return(e=typeof this.options.refetchInterval=="function"?this.options.refetchInterval(h(this,at)):this.options.refetchInterval)!=null?e:!1},Wp=function(e){W(this,ot,td).call(this),O(this,qi,e),!(h(this,qi)===0||!W(this,ot,Jp).call(this,h(this,qi)))&&O(this,gl,ba.setInterval(()=>{(this.options.refetchIntervalInBackground||bn.isFocused())&&W(this,ot,jr).call(this)},h(this,qi)))},Ip=function(){W(this,ot,Fp).call(this),W(this,ot,Wp).call(this,W(this,ot,$p).call(this))},Pp=function(){h(this,hl)!==void 0&&(ba.clearTimeout(h(this,hl)),O(this,hl,void 0))},td=function(){h(this,gl)!==void 0&&(ba.clearInterval(h(this,gl)),O(this,gl,void 0))},ed=function(){let e=h(this,he).getQueryCache().build(h(this,he),this.options);if(e===h(this,at))return;let a=h(this,at);O(this,at,e),O(this,Qr,e.state),this.hasListeners()&&(a==null||a.removeObserver(this),e.addObserver(this))},Rb);function $1(t,e){return _t(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&_t(e.retryOnMount,t)===!1)}function Nb(t,e){return $1(t,e)||t.state.data!==void 0&&ad(t,e,e.refetchOnMount)}function ad(t,e,a){if(_t(e.enabled,t)!==!1&&_t(e.staleTime,t)!=="static"){let i=typeof a=="function"?a(t):a;return i==="always"||i!==!1&&ld(t,e)}return!1}function Cb(t,e,a,i){return(t!==e||_t(i.enabled,t)===!1)&&(!a.suspense||t.state.status!=="error")&&ld(t,a)}function ld(t,e){return _t(e.enabled,t)!==!1&&t.isStaleByTime(_t(e.staleTime,t))}var Yr,va,se,ml,_a,Ai,Lb,Ub=(Lb=class extends Gs{constructor(e){super();L(this,_a);L(this,Yr);L(this,va);L(this,se);L(this,ml);O(this,Yr,e.client),this.mutationId=e.mutationId,O(this,se,e.mutationCache),O(this,va,[]),this.state=e.state||W1(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){h(this,va).includes(e)||(h(this,va).push(e),this.clearGcTimeout(),h(this,se).notify({type:"observerAdded",mutation:this,observer:e}))}removeObserver(e){O(this,va,h(this,va).filter(a=>a!==e)),this.scheduleGc(),h(this,se).notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){h(this,va).length||(this.state.status==="pending"?this.scheduleGc():h(this,se).remove(this))}continue(){var e,a;return(a=(e=h(this,ml))==null?void 0:e.continue())!=null?a:this.state.status==="pending"?this.execute(this.state.variables):Promise.resolve()}async execute(e){var o,s,u,g,b,f,d,w,z,N,p,c,m,y,v,T,E,M,A;let a=()=>{W(this,_a,Ai).call(this,{type:"continue"})},i={client:h(this,Yr),meta:this.options.meta,mutationKey:this.options.mutationKey},l=O(this,ml,Hs({fn:()=>this.options.mutationFn?this.options.mutationFn(e,i):Promise.reject(new Error("No mutationFn found")),onFail:(C,j)=>{W(this,_a,Ai).call(this,{type:"failed",failureCount:C,error:j})},onPause:()=>{W(this,_a,Ai).call(this,{type:"pause"})},onContinue:a,retry:(o=this.options.retry)!=null?o:0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>h(this,se).canRun(this)})),n=this.state.status==="pending",r=!l.canStart();try{if(n)a();else{W(this,_a,Ai).call(this,{type:"pending",variables:e,isPaused:r}),h(this,se).config.onMutate&&await h(this,se).config.onMutate(e,this,i);let j=await((u=(s=this.options).onMutate)==null?void 0:u.call(s,e,i));j!==this.state.context&&W(this,_a,Ai).call(this,{type:"pending",context:j,variables:e,isPaused:r})}let C=await l.start();return await((b=(g=h(this,se).config).onSuccess)==null?void 0:b.call(g,C,e,this.state.context,this,i)),await((d=(f=this.options).onSuccess)==null?void 0:d.call(f,C,e,this.state.context,i)),await((z=(w=h(this,se).config).onSettled)==null?void 0:z.call(w,C,null,this.state.variables,this.state.context,this,i)),await((p=(N=this.options).onSettled)==null?void 0:p.call(N,C,null,e,this.state.context,i)),W(this,_a,Ai).call(this,{type:"success",data:C}),C}catch(C){try{await((m=(c=h(this,se).config).onError)==null?void 0:m.call(c,C,e,this.state.context,this,i))}catch(j){Promise.reject(j)}try{await((v=(y=this.options).onError)==null?void 0:v.call(y,C,e,this.state.context,i))}catch(j){Promise.reject(j)}try{await((E=(T=h(this,se).config).onSettled)==null?void 0:E.call(T,void 0,C,this.state.variables,this.state.context,this,i))}catch(j){Promise.reject(j)}try{await((A=(M=this.options).onSettled)==null?void 0:A.call(M,void 0,C,e,this.state.context,i))}catch(j){Promise.reject(j)}throw W(this,_a,Ai).call(this,{type:"error",error:C}),C}finally{h(this,ml)===l&&O(this,ml,void 0),h(this,se).runNext(this)}}},Yr=new WeakMap,va=new WeakMap,se=new WeakMap,ml=new WeakMap,_a=new WeakSet,Ai=function(e){let a=i=>{switch(e.type){case"failed":return{...i,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...i,isPaused:!0};case"continue":return{...i,isPaused:!1};case"pending":return{...i,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...i,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...i,data:void 0,error:e.error,failureCount:i.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}};this.state=a(this.state),xt.batch(()=>{h(this,va).forEach(i=>{i.onMutationUpdate(e)}),h(this,se).notify({mutation:this,type:"updated",action:e})})},Lb);function W1(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ja,ra,Xr,Hb,Gb=(Hb=class extends ya{constructor(e={}){super();L(this,Ja);L(this,ra);L(this,Xr);this.config=e,O(this,Ja,new Set),O(this,ra,new Map),O(this,Xr,0)}build(e,a,i){let l=new Ub({client:e,mutationCache:this,mutationId:++Rn(this,Xr)._,options:e.defaultMutationOptions(a),state:i});return this.add(l),l}add(e){h(this,Ja).add(e);let a=js(e);if(typeof a=="string"){let i=h(this,ra).get(a);i?i.push(e):h(this,ra).set(a,[e])}this.notify({type:"added",mutation:e})}remove(e){if(h(this,Ja).delete(e)){let a=js(e);if(typeof a=="string"){let i=h(this,ra).get(a);if(i)if(i.length>1){let l=i.indexOf(e);l!==-1&&i.splice(l,1)}else i[0]===e&&h(this,ra).delete(a)}}this.notify({type:"removed",mutation:e})}canRun(e){var i;let a=js(e);if(typeof a=="string"){let l=(i=h(this,ra).get(a))==null?void 0:i.find(n=>n.state.status==="pending");return!l||l===e}else return!0}runNext(e){var i,l,n;let a=js(e);return typeof a=="string"&&(n=(l=(i=h(this,ra).get(a))==null?void 0:i.find(r=>r!==e&&r.state.isPaused))==null?void 0:l.continue())!=null?n:Promise.resolve()}clear(){xt.batch(()=>{h(this,Ja).forEach(e=>{this.notify({type:"removed",mutation:e})}),h(this,Ja).clear(),h(this,ra).clear()})}getAll(){return Array.from(h(this,Ja))}find(e){let a={exact:!0,...e};return this.getAll().find(i=>Ns(a,i))}findAll(e={}){return this.getAll().filter(a=>Ns(e,a))}notify(e){xt.batch(()=>{this.listeners.forEach(a=>{a(e)})})}resumePausedMutations(){let e=this.getAll().filter(a=>a.state.isPaused);return xt.batch(()=>Promise.all(e.map(a=>a.continue().catch(Nt))))}},Ja=new WeakMap,ra=new WeakMap,Xr=new WeakMap,Hb);function js(t){var e;return(e=t.options.scope)==null?void 0:e.id}var xa,jb,Qb=(jb=class extends ya{constructor(e={}){super();L(this,xa);this.config=e,O(this,xa,new Map)}build(e,a,i){var o;let l=a.queryKey,n=(o=a.queryHash)!=null?o:Ur(l,a),r=this.get(n);return r||(r=new Db({client:e,queryKey:l,queryHash:n,options:e.defaultQueryOptions(a),state:i,defaultOptions:e.getQueryDefaults(l)}),this.add(r)),r}add(e){h(this,xa).has(e.queryHash)||(h(this,xa).set(e.queryHash,e),this.notify({type:"added",query:e}))}remove(e){let a=h(this,xa).get(e.queryHash);a&&(e.destroy(),a===e&&h(this,xa).delete(e.queryHash),this.notify({type:"removed",query:e}))}clear(){xt.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return h(this,xa).get(e)}getAll(){return[...h(this,xa).values()]}find(e){let a={exact:!0,...e};return this.getAll().find(i=>Ds(a,i))}findAll(e={}){let a=this.getAll();return Object.keys(e).length>0?a.filter(i=>Ds(e,i)):a}notify(e){xt.batch(()=>{this.listeners.forEach(a=>{a(e)})})}onFocus(){xt.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){xt.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},xa=new WeakMap,jb);var kt,Mi,Di,Tn,On,Ni,qn,An,Bb,nd=(Bb=class{constructor(t={}){L(this,kt);L(this,Mi);L(this,Di);L(this,Tn);L(this,On);L(this,Ni);L(this,qn);L(this,An);O(this,kt,t.queryCache||new Qb),O(this,Mi,t.mutationCache||new Gb),O(this,Di,t.defaultOptions||{}),O(this,Tn,new Map),O(this,On,new Map),O(this,Ni,0)}mount(){Rn(this,Ni)._++,h(this,Ni)===1&&(O(this,qn,bn.subscribe(async t=>{t&&(await this.resumePausedMutations(),h(this,kt).onFocus())})),O(this,An,_n.subscribe(async t=>{t&&(await this.resumePausedMutations(),h(this,kt).onOnline())})))}unmount(){var t,e;Rn(this,Ni)._--,h(this,Ni)===0&&((t=h(this,qn))==null||t.call(this),O(this,qn,void 0),(e=h(this,An))==null||e.call(this),O(this,An,void 0))}isFetching(t){return h(this,kt).findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return h(this,Mi).findAll({...t,status:"pending"}).length}getQueryData(t){var a;let e=this.defaultQueryOptions({queryKey:t});return(a=h(this,kt).get(e.queryHash))==null?void 0:a.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),a=h(this,kt).build(this,e),i=a.state.data;return i===void 0?this.fetchQuery(t):(t.revalidateIfStale&&a.isStaleByTime(_t(e.staleTime,a))&&this.prefetchQuery(e),Promise.resolve(i))}getQueriesData(t){return h(this,kt).findAll(t).map(({queryKey:e,state:a})=>[e,a.data])}setQueryData(t,e,a){var r;let i=this.defaultQueryOptions({queryKey:t}),l=(r=h(this,kt).get(i.queryHash))==null?void 0:r.state.data,n=yb(e,l);if(n!==void 0)return h(this,kt).build(this,i).setData(n,{...a,manual:!0})}setQueriesData(t,e,a){return xt.batch(()=>h(this,kt).findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,a)]))}getQueryState(t){var a;let e=this.defaultQueryOptions({queryKey:t});return(a=h(this,kt).get(e.queryHash))==null?void 0:a.state}removeQueries(t){let e=h(this,kt);xt.batch(()=>{e.findAll(t).forEach(a=>{e.remove(a)})})}resetQueries(t,e){let a=h(this,kt);return xt.batch(()=>{let i=a.findAll(t),l=new Set(i);return i.forEach(n=>{n.reset()}),this.refetchQueries({type:"active",predicate:n=>l.has(n)},e)})}cancelQueries(t,e={}){let a={revert:!0,...e},i=xt.batch(()=>h(this,kt).findAll(t).map(l=>l.cancel(a)));return Promise.all(i).then(Nt).catch(Nt)}invalidateQueries(t,e={}){return xt.batch(()=>{var a,i;return h(this,kt).findAll(t).forEach(l=>{l.invalidate()}),(t==null?void 0:t.refetchType)==="none"?Promise.resolve():this.refetchQueries({...t,type:(i=(a=t==null?void 0:t.refetchType)!=null?a:t==null?void 0:t.type)!=null?i:"active"},e)})}refetchQueries(t,e={}){var l;let a={...e,cancelRefetch:(l=e.cancelRefetch)!=null?l:!0},i=xt.batch(()=>h(this,kt).findAll(t).filter(n=>!n.isDisabled()&&!n.isStatic()).map(n=>{let r=n.fetch(void 0,a);return a.throwOnError||(r=r.catch(Nt)),n.state.fetchStatus==="paused"?Promise.resolve():r}));return Promise.all(i).then(Nt)}async query(t){let e=this.defaultQueryOptions(t);e.retry===void 0&&(e.retry=!1);let a=h(this,kt).build(this,e),i=a.isStaleByTime(_t(e.staleTime,a))?await a.fetch(e):a.state.data,l=e.select;return l?l(i):i}fetchQuery(t){let e=this.defaultQueryOptions(t);e.retry===void 0&&(e.retry=!1);let a=h(this,kt).build(this,e);return a.isStaleByTime(_t(e.staleTime,a))?a.fetch(e):Promise.resolve(a.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(Nt).catch(Nt)}infiniteQuery(t){return t._type="infinite",this.query(t)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(Nt).catch(Nt)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){return _n.isOnline()?h(this,Mi).resumePausedMutations():Promise.resolve()}getQueryCache(){return h(this,kt)}getMutationCache(){return h(this,Mi)}getDefaultOptions(){return h(this,Di)}setDefaultOptions(t){O(this,Di,t)}setQueryDefaults(t,e){h(this,Tn).set(ol(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...h(this,Tn).values()],a={};return e.forEach(i=>{Ei(t,i.queryKey)&&Object.assign(a,i.defaultOptions)}),a}setMutationDefaults(t,e){h(this,On).set(ol(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...h(this,On).values()],a={};return e.forEach(i=>{Ei(t,i.mutationKey)&&Object.assign(a,i.defaultOptions)}),a}defaultQueryOptions(t){if(t._defaulted)return t;let e={...h(this,Di).queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};return e.queryHash||(e.queryHash=Ur(e.queryKey,e)),e.refetchOnReconnect===void 0&&(e.refetchOnReconnect=e.networkMode!=="always"),e.throwOnError===void 0&&(e.throwOnError=!!e.suspense),!e.networkMode&&e.persister&&(e.networkMode="offlineFirst"),e.queryFn===hn&&(e.enabled=!1),e}defaultMutationOptions(t){return t!=null&&t._defaulted?t:{...h(this,Di).mutations,...(t==null?void 0:t.mutationKey)&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){h(this,kt).clear(),h(this,Mi).clear()}},kt=new WeakMap,Mi=new WeakMap,Di=new WeakMap,Tn=new WeakMap,On=new WeakMap,Ni=new WeakMap,qn=new WeakMap,An=new WeakMap,Bb);var Qs=K(Kt(),1),Yb=Qs.createContext(!1),Xb=()=>Qs.useContext(Yb),A2=Yb.Provider;var Zr=K(Kt(),1),I1=K(vt(),1);function P1(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var t_=Zr.createContext(P1()),Zb=()=>Zr.useContext(t_);var Vb=K(Kt(),1);var Kb=(t,e,a)=>{let i=a!=null&&a.state.error&&typeof t.throwOnError=="function"?Ls(t.throwOnError,[a.state.error,a]):t.throwOnError;(t.suspense||i)&&(e.isReset()||(t.retryOnMount=!1))},Jb=t=>{Vb.useEffect(()=>{t.clearReset()},[t])},Fb=({result:t,errorResetBoundary:e,throwOnError:a,query:i,suspense:l})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(l&&t.data===void 0||Ls(a,[t.error,i]));var $b=t=>{if(t.suspense){let a=l=>l==="static"?l:Math.max(l!=null?l:1e3,1e3),i=t.staleTime;t.staleTime=typeof i=="function"?(...l)=>a(i(...l)):a(i),typeof t.gcTime=="number"&&(t.gcTime=Math.max(t.gcTime,1e3))}},Wb=(t,e)=>(t==null?void 0:t.suspense)&&e.isPending,Ib=(t,e,a)=>e.fetchOptimistic(t).catch(()=>{a.clearReset()});var Ci=K(Kt(),1);function Pb(t,e,a){let i=Xb(),l=Zb(),n=jp(a),r=n.defaultQueryOptions(t),o=n.getQueryCache().get(r.queryHash),s=t.subscribed!==!1;r._optimisticResults=i?"isRestoring":s?"optimistic":void 0,$b(r),Kb(r,l,o),Jb(l);let[u]=Ci.useState(()=>new e(n,r)),g=u.getOptimisticResult(r),b=!i&&s;if(Ci.useSyncExternalStore(Ci.useCallback(f=>{let d=b?u.subscribe(xt.batchCalls(f)):Nt;return u.updateResult(),d},[u,b]),()=>u.getCurrentResult(),()=>u.getCurrentResult()),Ci.useEffect(()=>{u.setOptions(r)},[r,u]),Wb(r,g))throw Ib(r,u,l);if(Fb({result:g,errorResetBoundary:l,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw g.error;return r.notifyOnChangeProps?g:u.trackResult(g)}function He(t,e){return Pb(t,id,e)}var t0=`/* =========================================================
   GIRLHOOD \u2014 \u0625\u0636\u0627\u0641\u0629 \u0645\u0624\u0642\u062A\u0629: \u0634\u0643\u0644 \u062B\u064A\u0645\u0646\u0627 \u0639\u0644\u0649 \u062B\u064A\u0645 \xAB\u0648\u0627\u062B\u0642\xBB
   \u062A\u0646\u0644\u0635\u0642 \u062A\u062D\u062A \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u062D\u0627\u0644\u064A (\u0645\u0627 \u062A\u062D\u0630\u0641 \u0634\u064A) \xB7 \u0644\u0644\u0625\u0644\u063A\u0627\u0621: \u0627\u062D\u0630\u0641 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0633\u0637\u0631 \u0644\u0622\u062E\u0631 \u0627\u0644\u0645\u0644\u0641
   ========================================================= */
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@500;600;700&display=swap');

:root {
  --gh-purple: #664D8F; --gh-lavender: #CBC6EB; --gh-blush: #FEB4C4; --gh-butter: #FFFEC0;
  --gh-serif: 'Cormorant Garamond', 'Amiri', Georgia, serif;
}
body, body .btn, body .s-button-element { font-family: var(--gh-serif) !important; font-variant-numeric: lining-nums; }
body h1, body h2, body h3 { font-family: 'Amiri', 'Cormorant Garamond', serif !important; }

/* ---------- \u0627\u0644\u0647\u064A\u0631\u0648: \u0625\u0637\u0627\u0631 \u0645\u062F\u0648\u0651\u0631 ---------- */
body.index .s-block--hero-slider { padding: 14px 14px 0; }
body.index .s-block--hero-slider .hero-slider {
  overflow: hidden; max-width: 1400px; margin-inline: auto; border-radius: 34px 34px 110px 34px;
}
body.index .s-block--hero-slider h2 { color: var(--gh-butter) !important; text-shadow: 0 2px 24px rgba(30,20,45,.35); }
body.index .s-block--hero-slider .btn:hover { background: var(--gh-butter) !important; color: var(--gh-purple) !important; border-color: var(--gh-butter) !important; }

/* ---------- \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 ---------- */
.s-slider-block__title h2, .s-block__title h2 { color: var(--gh-purple) !important; font-weight: 700 !important; }

/* ---------- \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A: \u062F\u0648\u0627\u0626\u0631 ---------- */
.s-block--categories .swiper-slide img {
  aspect-ratio: 1 / 1; width: 100%; max-width: 150px; margin-inline: auto; object-fit: cover; object-position: 50% 28%;
  border-radius: 50% !important; background: var(--gh-lavender);
  box-shadow: 0 0 0 4px #fff, 0 0 0 5.5px var(--gh-lavender);
}
.s-block--categories .swiper-slide a { text-align: center; padding-block: 8px; }
.s-block--categories .swiper-slide a:hover img { box-shadow: 0 0 0 4px #fff, 0 0 0 5.5px var(--gh-blush); }

.s-block--categories .swiper-slide, .s-block--categories .swiper-slide > * { border: 0 !important; box-shadow: none !important; background: transparent !important; }
.s-block--categories .swiper-slide h2, .s-block--categories .swiper-slide h3, .s-block--categories .swiper-slide h4 { color: #2b2236 !important; }

/* ---------- \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A: \u062E\u0644\u0641\u064A\u0629 \u0628\u0646\u0641\u0633\u062C\u064A\u0629 \u0641\u0627\u062A\u062D\u0629 \u0648\u0635\u0648\u0631 \u0645\u062F\u0648\u0631\u0629 ---------- */
.s-block--fullscreen-features-grid { background: #F4F3FB; padding-block: 38px; }
.s-block--fullscreen-features-grid .info-block__img { border-radius: 24px !important; }
.s-block--fullscreen-features-grid .info-block__content h2 { color: var(--gh-purple) !important; }

/* ---------- \xAB\u0648\u0635\u0644 \u062C\u062F\u064A\u062F\xBB: \u0634\u0631\u064A\u0637 \u0644\u0627\u0641\u0646\u062F\u0631 \u0628\u062D\u0627\u0641\u0629 \u0645\u0645\u0648\u062C\u0629 ---------- */
.s-block.fixed-product { position: relative; max-width: 100% !important; padding-inline: max(16px, calc((100% - 1280px) / 2)) !important; background: var(--gh-lavender); padding-block: 34px 40px !important; }
.s-block.fixed-product::before {
  content: ""; position: absolute; top: -13px; inset-inline: 0; height: 14px;
  background: radial-gradient(circle at 12px 14px, var(--gh-lavender) 13px, transparent 14px) 0 0 / 24px 14px repeat-x;
}
.s-block.fixed-product .s-product-card-content { background: #fff; }

/* ---------- \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0648\u0627\u0644\u0628\u0646\u0631\u0627\u062A ---------- */
.s-product-card-entry { border-radius: 14px !important; }
.s-block--fixed-banner .banner--fixed, .s-block--fixed-banner .banner--fixed img { border-radius: 16px !important; }
.s-block--fixed-banner { margin-top: 14px !important; }

/* ---------- \u0627\u0644\u0641\u0648\u062A\u0631: \u0641\u0627\u062A\u062D \u0628\u062D\u0627\u0641\u0629 \u0645\u0645\u0648\u062C\u0629 ---------- */
.store-footer { background: #F6F5FC !important; position: relative; }
.store-footer::before {
  content: ""; display: block; height: 14px;
  background: radial-gradient(circle at 10px 0, transparent 9px, var(--gh-lavender) 10px) 0 0 / 20px 14px repeat-x;
}
.store-footer .footer-title { color: var(--gh-purple) !important; }

/* ---------- \u0627\u0644\u062C\u0648\u0627\u0644 ---------- */
@media (max-width: 767px) {
  body.index .s-block--hero-slider { padding: 10px 12px 0; }
  body.index .s-block--hero-slider .hero-slider { border-radius: 24px 24px 64px 24px; }
  .s-block--categories .swiper-slide img { max-width: 84px; }
  /* \u0625\u0635\u0644\u0627\u062D: \u0635\u0648\u0631 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A \u0643\u0627\u0646\u062A \u0645\u062E\u062A\u0641\u064A\u0629 \u0628\u0627\u0644\u062C\u0648\u0627\u0644 */
  .s-block--fullscreen-features-grid .info-block__img { display: block !important; flex: none !important; width: calc(100% - 28px) !important; margin-inline: auto; height: auto !important; aspect-ratio: 4 / 5; position: relative; overflow: hidden; }
  .s-block--fullscreen-features-grid .info-block__img img { width: 100% !important; height: 100% !important; object-fit: cover; object-position: 50% 18%; }
}

.gh-app {
  --gh-blush: #FEB4C4;
  --gh-lavender: #CBC6EB;
  --gh-butter: #FFFEC0;
  --gh-purple: #664D8F;
  --gh-purple-d: #4d3a6e;
  --gh-ink: #2b2236;
}

.gh-app .gh-btn {
  display: block;
  width: 100%;
  padding: 14px 18px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 15px;
  text-align: center;
  cursor: pointer;
  border: 1.5px solid var(--gh-purple);
  transition: background 0.2s, color 0.2s;
}
.gh-app .gh-btn--solid {
  background: var(--gh-purple);
  color: #fff;
}
.gh-app .gh-btn--solid:hover {
  background: var(--gh-purple-d);
}
.gh-app .gh-btn--ghost {
  background: #fff;
  color: var(--gh-purple);
}
.gh-app .gh-btn--ghost:hover {
  background: var(--gh-lavender);
}

.gh-app {
  --color-primary: #664D8F !important;
  --color-primary-dark: #4d3a6e !important;
  --color-primary-light: #CBC6EB !important;
  --color-primary-reverse: #ffffff !important;
}

.gh-app .gh-showcase .gh-sc__tabs {
  display: inline-flex;
  gap: 6px;
  margin-top: 14px;
  padding: 4px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid var(--gh-lavender);
}
.gh-app .gh-showcase .gh-sc__tabs button {
  padding: 8px 22px;
  border-radius: 999px;
  font-weight: 700;
  color: var(--gh-purple);
  transition: background 0.2s, color 0.2s;
}
.gh-app .gh-showcase .gh-sc__tabs button.is-active {
  background: var(--gh-purple);
  color: #fff;
}
.gh-app {
  --gh-font-ar: 'Amiri', 'Noto Naskh Arabic', serif;
  --gh-font-en: 'Cormorant Garamond', Georgia, serif;
  --font-main: 'Cormorant Garamond', 'Amiri', Georgia, serif !important;
}

.gh-app {
  font-family: var(--font-main);
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}

.gh-app h1, .gh-app h2, .gh-app h3, .gh-app .gh-title {
  font-family: "Amiri", "Cormorant Garamond", serif;
}

.gh-app .gh-announce {
  background: var(--gh-purple);
  color: var(--gh-butter);
  overflow: hidden;
  white-space: nowrap;
  font-weight: 700;
  font-size: 13.5px;
  line-height: 1;
  padding: 9px 0;
}
.gh-app .gh-announce__track {
  display: inline-flex;
  width: max-content;
  animation: gh-marquee 38s linear infinite;
}
.gh-app .gh-announce span {
  display: inline-flex;
  align-items: center;
  padding-inline: 18px;
}
.gh-app .gh-announce__sep {
  font-style: normal;
  margin-inline-start: 36px;
  opacity: 0.85;
  color: var(--gh-blush);
}
.gh-app .gh-announce:hover .gh-announce__track {
  animation-play-state: paused;
}

@keyframes gh-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(25%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .gh-app .gh-announce__track {
    animation: none;
  }
}
.gh-never .site-header__brand img {
  height: 56px;
  max-width: 200px;
}

.gh-never .site-header__bar.is-scrolled .site-header__brand img {
  height: 40px;
}

@media (max-width: 767px) {
  .gh-never .site-header__brand img {
    height: 44px;
  }
}
.gh-app .gh-btn--light {
  background: #fff;
  color: var(--gh-purple);
  border-color: #fff;
}
.gh-app .gh-btn--light:hover {
  background: var(--gh-butter);
}

.gh-app .gh-btn {
  width: auto;
  display: inline-block;
}

.gh-app .gh-eyebrow {
  font-size: 12px;
  letter-spacing: 0.16em;
  font-weight: 700;
  color: var(--gh-purple);
  opacity: 0.75;
}

.gh-app .gh-section-head {
  text-align: center;
  margin: 0 0 20px;
}
.gh-app .gh-section-head h2 {
  font-size: clamp(26px, 3.4vw, 36px);
  color: var(--gh-purple);
  font-weight: 700;
}
.gh-app .gh-section-head p {
  color: var(--gh-ink);
  opacity: 0.7;
  margin-top: 4px;
}
.gh-app .gh-section-head--row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  text-align: start;
}

.gh-app .gh-more {
  color: var(--gh-purple);
  font-weight: 700;
  text-decoration: underline;
}

.gh-app .gh-hero {
  padding: 18px 0 8px;
}
.gh-app .gh-hero__frame {
  position: relative;
  overflow: hidden;
  margin: 0 auto;
  max-width: 1400px;
  aspect-ratio: 16/7;
  border-radius: 34px 34px 110px 34px;
  background: var(--gh-lavender);
  color: #fff;
}
.gh-app .gh-hero__fallback, .gh-app .gh-hero__video, .gh-app .gh-hero__veil {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.gh-app .gh-hero__fallback img, .gh-app .gh-hero__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.gh-app .gh-hero__veil {
  background: linear-gradient(180deg, transparent 45%, rgba(30, 20, 45, 0.62));
  pointer-events: none;
}
.gh-app .gh-hero__copy {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 0 clamp(20px, 4vw, 52px) clamp(18px, 3vw, 40px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.gh-app .gh-hero__title {
  font-size: clamp(32px, 5vw, 62px);
  color: var(--gh-butter);
  line-height: 1.1;
  text-shadow: 0 2px 24px rgba(30, 20, 45, 0.35);
}
.gh-app .gh-hero__sub {
  font-size: clamp(15px, 1.6vw, 20px);
  opacity: 0.95;
}

@media (max-width: 767px) {
  .gh-app .gh-hero {
    padding-top: 10px;
  }
  .gh-app .gh-hero__frame {
    aspect-ratio: 3/4.3;
    border-radius: 24px 24px 64px 24px;
    margin-inline: 12px;
  }
}
.gh-app .gh-banners {
  padding-block: 22px 8px;
  display: grid;
  gap: 14px;
}

.gh-app .gh-banner {
  display: block;
  border-radius: 16px;
  overflow: hidden;
  background: var(--gh-purple);
  transition: transform 0.25s ease;
}
.gh-app .gh-banner:hover {
  transform: translateY(-2px);
}
.gh-app .gh-banner img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.gh-app .gh-banners__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

@media (max-width: 767px) {
  .gh-app .gh-banners {
    gap: 10px;
  }
  .gh-app .gh-banners__row {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 10px;
    padding-bottom: 4px;
  }
  .gh-app .gh-banners__row .gh-banner {
    flex: 0 0 82%;
    scroll-snap-align: start;
  }
}
.gh-app .gh-cats {
  padding-block: 26px 10px;
}

.gh-app .gh-cats__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 22px;
  justify-content: center;
  flex-wrap: wrap;
}

.gh-app .gh-cat {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 118px;
  text-align: center;
  gap: 6px;
}
.gh-app .gh-cat__media {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--gh-lavender);
  box-shadow: 0 0 0 4px #fff, 0 0 0 5.5px var(--gh-lavender);
  transition: transform 0.25s;
}
.gh-app .gh-cat__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 28%;
  display: block;
}
.gh-app .gh-cat:hover .gh-cat__media {
  transform: scale(1.05);
  box-shadow: 0 0 0 4px #fff, 0 0 0 5.5px var(--gh-blush);
}
.gh-app .gh-cat__name {
  font-weight: 700;
  color: var(--gh-ink);
  font-family: "Amiri", serif;
  font-size: 16px;
  line-height: 1.3;
}
.gh-app .gh-cat__sub {
  font-size: 12px;
  color: var(--gh-purple);
  opacity: 0.8;
}

@media (max-width: 767px) {
  .gh-app .gh-cats__list {
    flex-wrap: nowrap;
    overflow-x: auto;
    justify-content: flex-start;
    gap: 16px;
    padding: 6px 4px 12px;
    scrollbar-width: none;
  }
  .gh-app .gh-cats__list::-webkit-scrollbar {
    display: none;
  }
  .gh-app .gh-cat {
    width: 92px;
    flex: 0 0 auto;
  }
  .gh-app .gh-cat__media {
    width: 84px;
    height: 84px;
  }
}
.gh-app .gh-features {
  background: color-mix(in srgb, var(--gh-lavender) 22%, #fff);
  padding-block: 38px;
  margin-top: 18px;
}

.gh-app .gh-features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  align-items: start;
}

.gh-app .gh-feature {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--gh-ink);
}
.gh-app .gh-feature__media {
  display: block;
  aspect-ratio: 642/900;
  border-radius: 18px;
  overflow: hidden;
  background: var(--gh-lavender);
}
.gh-app .gh-feature__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 18%;
  display: block;
  transition: transform 0.6s ease;
}
.gh-app .gh-feature__media.is-empty {
  display: grid;
  place-items: center;
  background: linear-gradient(160deg, var(--gh-lavender), var(--gh-butter));
}
.gh-app .gh-feature__media.is-empty img {
  width: 38%;
  height: auto;
  opacity: 0.9;
  object-fit: contain;
}
.gh-app .gh-feature:hover .gh-feature__media img {
  transform: scale(1.04);
}
.gh-app .gh-feature__title {
  font-family: "Amiri", serif;
  font-size: 26px;
  font-weight: 700;
  color: var(--gh-purple);
  margin-top: 8px;
}
.gh-app .gh-feature__text {
  color: var(--gh-ink);
  opacity: 0.75;
  font-size: 15px;
  line-height: 1.7;
  max-width: 32ch;
}
.gh-app .gh-feature .gh-btn {
  margin-top: 6px;
  width: fit-content;
}

.gh-app .gh-feature:nth-child(2) {
  margin-top: 44px;
}

@media (max-width: 767px) {
  .gh-app .gh-features__grid {
    display: flex;
    overflow-x: auto;
    gap: 14px;
    scroll-snap-type: x mandatory;
    padding-bottom: 6px;
  }
  .gh-app .gh-feature {
    flex: 0 0 72%;
    scroll-snap-align: start;
  }
  .gh-app .gh-feature:nth-child(2) {
    margin-top: 0;
  }
}
.gh-app .gh-arrivals {
  background: var(--gh-lavender);
  margin-top: 0;
  padding-block: 34px 40px;
  position: relative;
}
.gh-app .gh-arrivals::before {
  content: "";
  position: absolute;
  top: -13px;
  inset-inline: 0;
  height: 14px;
  background: radial-gradient(circle at 12px 14px, var(--gh-lavender) 13px, transparent 14px) 0 0/24px 14px repeat-x;
}
.gh-app .gh-arrivals .gh-section-head h2 {
  color: var(--gh-purple);
}

.gh-app .gh-arrivals__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.gh-app .gh-arrivals__grid > :first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.gh-app .gh-demo-tile {
  background: transparent;
}
.gh-app .gh-demo-tile img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 14px;
  display: block;
}
.gh-app .gh-demo-tile h3 {
  font-family: "Amiri", serif;
  font-size: 16px;
  margin-top: 8px;
  color: var(--gh-ink);
}
.gh-app .gh-demo-tile p {
  color: var(--gh-purple);
  font-weight: 700;
}

.gh-app .gh-demo-tile:first-child img {
  aspect-ratio: 3/4.1;
}

@media (max-width: 900px) {
  .gh-app .gh-arrivals__grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .gh-app .gh-arrivals__grid > :first-child {
    grid-column: span 2;
    grid-row: auto;
  }
}
.gh-app .gh-studio-band {
  padding-block: 40px;
}

.gh-app .gh-studio-band__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
  align-items: center;
}

.gh-app .gh-studio-band__copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}
.gh-app .gh-studio-band__copy h2 {
  font-size: clamp(28px, 3.6vw, 40px);
  color: var(--gh-purple);
}
.gh-app .gh-studio-band__copy p:not(.gh-eyebrow) {
  color: var(--gh-ink);
  opacity: 0.75;
  max-width: 40ch;
}

.gh-app .gh-studio-band__photos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.gh-app .gh-studio-band__photos img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 14px;
  display: block;
  background: var(--gh-lavender);
}
.gh-app .gh-studio-band__photos img:nth-child(2) {
  margin-top: 22px;
}

@media (max-width: 767px) {
  .gh-app .gh-studio-band__inner {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
.gh-never .store-footer {
  background: #fff;
  border-top: 1px solid var(--gh-lavender);
}

.gh-app .gh-mosaic {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: clamp(150px, 17vw, 240px);
}
.gh-app .gh-mosaic__tile {
  margin: 0;
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(160deg, var(--gh-lavender), var(--gh-butter));
}
.gh-app .gh-mosaic__tile--1 {
  grid-column: span 2;
  grid-row: span 2;
  border-radius: 34px 34px 90px 34px;
}
.gh-app .gh-mosaic__tile--2 {
  grid-row: span 2;
}
.gh-app .gh-mosaic__link {
  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  color: #fff;
}
.gh-app .gh-mosaic__link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 22%;
  display: block;
  transition: transform 0.6s ease;
}
.gh-app .gh-mosaic__link img.is-empty {
  width: 36%;
  height: auto;
  object-fit: contain;
  position: absolute;
  inset: 0;
  margin: auto;
}
.gh-app .gh-mosaic__link:hover img:not(.is-empty) {
  transform: scale(1.04);
}
.gh-app .gh-mosaic__link::after {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: 55%;
  background: linear-gradient(to top, rgba(102, 77, 143, 0.78), transparent);
  pointer-events: none;
}
.gh-app .gh-mosaic__name {
  position: absolute;
  inset-inline: 16px;
  bottom: 14px;
  z-index: 1;
  font-family: "Amiri", serif;
  font-weight: 700;
  font-size: clamp(17px, 2vw, 26px);
  line-height: 1.3;
}
.gh-app .gh-mosaic__more {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

.gh-app .gh-pill {
  display: inline-block;
  padding: 8px 20px;
  border-radius: 999px;
  border: 1.5px solid var(--gh-lavender);
  color: var(--gh-purple);
  background: #fff;
  font-weight: 700;
}
.gh-app .gh-pill:hover {
  background: var(--gh-purple);
  color: #fff;
  border-color: var(--gh-purple);
}

.gh-app .gh-mosaic--3 .gh-mosaic__tile--3 {
  grid-column: span 2;
}

@media (max-width: 767px) {
  .gh-app .gh-mosaic {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 44vw;
    gap: 8px;
  }
  .gh-app .gh-mosaic__tile--1 {
    grid-column: span 2;
    grid-row: span 1;
    grid-row: auto;
  }
  .gh-app .gh-mosaic__tile--2 {
    grid-row: auto;
  }
}
.gh-never .store-footer {
  background: color-mix(in srgb, var(--gh-lavender) 18%, #fff);
  border-top: 0;
  position: relative;
}
.gh-never .store-footer::before {
  content: "";
  display: block;
  height: 14px;
  background: radial-gradient(circle at 10px 0, transparent 9px, var(--gh-lavender) 10px) 0 0/20px 14px repeat-x;
  transform: translateY(-1px);
}
.gh-never .store-footer h3 {
  font-family: "Amiri", serif;
  color: var(--gh-purple) !important;
}
.gh-never .store-footer .store-footer__inner {
  background: transparent;
  border-color: var(--gh-lavender);
}
.gh-never .store-footer .s-menu-footer-item, .gh-never .store-footer .store-footer__gh-list a {
  color: var(--gh-ink);
  transition: color 0.2s;
}
.gh-never .store-footer .s-menu-footer-item:hover, .gh-never .store-footer .store-footer__gh-list a:hover {
  color: var(--gh-purple);
}
.gh-never .store-footer .store-footer__gh-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  font-size: 15px;
}
.gh-never .store-footer .social-link {
  border-color: var(--gh-lavender);
  color: var(--gh-purple);
  background: #fff;
}
.gh-never .store-footer .social-link:hover {
  background: var(--gh-purple);
  color: #fff;
  opacity: 1;
}

.gh-never .store-footer, .gh-never .store-footer.text-white {
  color: var(--gh-ink) !important;
}

.gh-never .store-footer .text-white,
.gh-never .store-footer salla-menu a,
.gh-never .store-footer .s-menu-footer-item,
.gh-never .store-footer .s-menu-footer-item a {
  color: var(--gh-ink) !important;
}

.gh-never .store-footer .store-footer__inner {
  background: transparent !important;
}
.gh-app .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.gh-app .gh-sec-head {
  text-align: center;
  margin: 0 0 26px;
}
.gh-app .gh-sec-head h2 {
  font-size: clamp(26px, 3.2vw, 38px);
  color: var(--gh-purple);
  font-weight: 700;
  margin: 0;
}
.gh-app .gh-sec-head__sub {
  color: var(--gh-ink);
  opacity: 0.7;
  margin: 6px 0 0;
}
.gh-app .gh-sec-head--light h2 {
  color: #fff;
}
.gh-app .gh-sec-head--light .gh-sec-head__sub {
  color: #fff;
  opacity: 0.85;
}

.gh-app .gh-hero {
  padding: 0;
}

.gh-app .gh-hero__frame {
  max-width: none;
  aspect-ratio: auto;
  height: 85vh;
  min-height: 480px;
  border-radius: 0;
}

.gh-app .gh-hero__veil {
  background: linear-gradient(180deg, rgba(30, 20, 45, 0.15) 0%, rgba(30, 20, 45, 0.55) 100%);
}

.gh-app .gh-hero__copy {
  inset: 0;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 24px;
  gap: 14px;
}

.gh-app .gh-hero__eyebrow {
  font-size: 13px;
  letter-spacing: 0.18em;
  color: #fff;
  opacity: 0.9;
  margin: 0;
}

.gh-app .gh-hero__title {
  color: #fff;
  text-shadow: 0 2px 24px rgba(30, 20, 45, 0.45);
}

.gh-app .gh-hero__sub {
  max-width: 52ch;
  color: #fff;
}

.gh-app .gh-hero .gh-btn {
  border-radius: 999px;
  background: var(--gh-butter);
  color: var(--gh-purple);
  border-color: var(--gh-butter);
  padding-inline: 34px;
}
.gh-app .gh-hero .gh-btn:hover {
  background: #fff;
}

@media (max-width: 767px) {
  .gh-app .gh-hero__frame {
    height: 78vh;
    margin-inline: 0;
    border-radius: 0;
    aspect-ratio: auto;
  }
}
.gh-app .gh-mosaic {
  gap: 8px;
  grid-auto-rows: clamp(150px, 16vw, 230px);
}

.gh-app .gh-mosaic__tile {
  border-radius: 6px;
}

.gh-app .gh-mosaic__tile--1 {
  border-radius: 6px;
}

.gh-app .gh-mosaic__tile--2 {
  grid-row: auto;
}

.gh-app .gh-mosaic__tile--4 {
  grid-row: span 2;
}

.gh-app .gh-mosaic__link::after {
  height: 42%;
  background: linear-gradient(to top, rgba(40, 25, 60, 0.6), transparent);
}

.gh-app .gh-mosaic__name {
  inset-inline-end: 14px;
  inset-inline-start: auto;
  text-align: end;
  color: #fff;
}

.gh-app .gh-mosaic--3 .gh-mosaic__tile--2, .gh-app .gh-mosaic--3 .gh-mosaic__tile--3 {
  grid-column: span 2;
  grid-row: auto;
}

@media (max-width: 767px) {
  .gh-app .gh-mosaic__tile--4 {
    grid-row: auto;
  }
  .gh-app .gh-mosaic--3 .gh-mosaic__tile--2, .gh-app .gh-mosaic--3 .gh-mosaic__tile--3 {
    grid-column: span 1;
  }
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element {
  border-radius: 4px !important;
  background: #fff !important;
  color: var(--gh-ink) !important;
  border: 1px solid var(--gh-ink) !important;
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element:hover {
  background: var(--gh-purple) !important;
  color: #fff !important;
  border-color: var(--gh-purple) !important;
}

.gh-app .gh-trust {
  background: var(--gh-purple);
  color: #fff;
  padding-block: 34px;
}

.gh-app .gh-trust__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  text-align: center;
}

.gh-app .gh-trust__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--gh-butter);
}
.gh-app .gh-trust__item h3 {
  font-size: 20px;
  margin: 4px 0 0;
  color: #fff;
  font-family: "Amiri", serif;
}
.gh-app .gh-trust__item p {
  margin: 0;
  font-size: 14px;
  color: #fff;
  opacity: 0.78;
}
.gh-app .gh-trust__item .gh-sar {
  font-size: 0.9em;
}

@media (max-width: 767px) {
  .gh-app .gh-trust__grid {
    grid-template-columns: 1fr 1fr;
    row-gap: 26px;
  }
}
.gh-app .gh-fabrics {
  padding-block: 36px 24px;
  background: #fff;
}

.gh-app .gh-fabrics__wrap {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}

.gh-app .gh-fabrics__rail {
  display: flex;
  gap: 28px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  flex: 1;
  padding: 6px 4px 14px;
  justify-content: center;
}
.gh-app .gh-fabrics__rail::-webkit-scrollbar {
  display: none;
}

.gh-app .gh-fabric {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  scroll-snap-align: start;
  color: var(--gh-ink);
  font-weight: 700;
  font-family: "Amiri", serif;
}
.gh-app .gh-fabric img {
  width: 128px;
  height: 128px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 4px #fff, 0 0 0 5.5px var(--gh-lavender);
  transition: transform 0.3s;
}
.gh-app .gh-fabric:hover img {
  transform: scale(1.06);
}

.gh-app .gh-arrow {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--gh-lavender);
  background: #fff;
  color: var(--gh-purple);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}
.gh-app .gh-arrow:hover {
  background: var(--gh-purple);
  color: #fff;
}

@media (max-width: 767px) {
  .gh-app .gh-fabrics__rail {
    justify-content: flex-start;
    gap: 18px;
  }
  .gh-app .gh-fabric img {
    width: 96px;
    height: 96px;
  }
  .gh-app .gh-arrow {
    display: none;
  }
}
.gh-app .gh-bannertext {
  position: relative;
  min-height: 60vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--gh-purple);
  color: #fff;
  text-align: center;
}
.gh-app .gh-bannertext picture, .gh-app .gh-bannertext img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gh-app .gh-bannertext__veil {
  position: absolute;
  inset: 0;
  background: rgba(40, 25, 60, 0.5);
}

.gh-app .gh-bannertext__copy {
  position: relative;
  z-index: 1;
  max-width: 640px;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.gh-app .gh-bannertext__copy h2 {
  font-size: clamp(28px, 4vw, 46px);
  margin: 0;
  color: #fff;
}
.gh-app .gh-bannertext__copy p {
  margin: 0;
  color: #fff;
  opacity: 0.92;
  line-height: 1.8;
}
.gh-app .gh-bannertext__copy .gh-eyebrow {
  color: var(--gh-butter);
  opacity: 1;
}

.gh-app .gh-btn--light {
  border-radius: 999px;
}

.gh-app .gh-sizecalc {
  background: var(--gh-purple);
  padding-block: 44px;
}

.gh-app .gh-sizecalc__card {
  max-width: 640px;
  margin: 0 auto;
  background: #fff;
  border-radius: 8px;
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  text-align: center;
}

.gh-app .gh-sizecalc__row {
  display: flex;
  gap: 10px;
  width: 100%;
  justify-content: center;
  flex-wrap: wrap;
}
.gh-app .gh-sizecalc__row input {
  flex: 1 1 180px;
  max-width: 260px;
  border: 1px solid var(--gh-lavender);
  border-radius: 6px;
  padding: 11px 14px;
  font: inherit;
  text-align: center;
}

.gh-app .gh-sizecalc__hint {
  margin: 0;
  font-size: 13px;
  color: var(--gh-ink);
  opacity: 0.65;
}

.gh-app .gh-sizecalc__result {
  width: 100%;
  border: 1.5px dashed var(--gh-purple);
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--gh-purple);
}
.gh-app .gh-sizecalc__result strong {
  font-size: 20px;
}
.gh-app .gh-sizecalc__result span {
  font-size: 14px;
  opacity: 0.8;
}
.gh-app .gh-sizecalc__result button {
  background: none;
  border: 0;
  color: var(--gh-purple);
  text-decoration: underline;
  cursor: pointer;
  font: inherit;
  margin-top: 4px;
}

.gh-app .gh-reels {
  padding-block: 40px 28px;
  background: #fff;
}

.gh-app .gh-reels__rail {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 4px clamp(12px, 3vw, 40px) 12px;
  scrollbar-width: none;
  scroll-snap-type: x mandatory;
}
.gh-app .gh-reels__rail::-webkit-scrollbar {
  display: none;
}

.gh-app .gh-reel {
  position: relative;
  flex: 0 0 clamp(150px, 19vw, 240px);
  aspect-ratio: 9/16;
  border: 0;
  padding: 0;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  background: var(--gh-lavender);
  scroll-snap-align: start;
}
.gh-app .gh-reel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s;
}
.gh-app .gh-reel:hover img {
  transform: scale(1.04);
}
.gh-app .gh-reel i {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: var(--gh-purple);
  display: grid;
  place-items: center;
  font-style: normal;
  font-size: 16px;
  padding-inline-start: 2px;
}

.gh-app .gh-lightbox {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(15, 10, 25, 0.86);
  display: grid;
  place-items: center;
  padding: 20px;
}
.gh-app .gh-lightbox video {
  max-height: 90vh;
  max-width: min(92vw, 520px);
  border-radius: 10px;
  background: #000;
}
.gh-app .gh-lightbox__close {
  position: absolute;
  top: 14px;
  inset-inline-end: 18px;
  background: none;
  border: 0;
  color: #fff;
  font-size: 34px;
  cursor: pointer;
  line-height: 1;
}

.gh-app .gh-phototext {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 520px;
  background: color-mix(in srgb, var(--gh-lavender) 18%, #fff);
}
.gh-app .gh-phototext__copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 12px;
  padding: clamp(28px, 6vw, 80px);
}
.gh-app .gh-phototext__copy h2 {
  font-size: clamp(28px, 3.6vw, 44px);
  color: var(--gh-purple);
  margin: 0;
}
.gh-app .gh-phototext__copy p {
  margin: 0;
  color: var(--gh-ink);
  opacity: 0.78;
  line-height: 1.9;
  max-width: 46ch;
}
.gh-app .gh-phototext__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.gh-app .gh-phototext__actions .gh-btn {
  border-radius: 999px;
}
.gh-app .gh-phototext__media {
  position: relative;
  min-height: 320px;
  overflow: hidden;
}
.gh-app .gh-phototext__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 25%;
  display: block;
}
.gh-app .gh-phototext--reverse {
  direction: ltr;
}
.gh-app .gh-phototext--reverse > * {
  direction: rtl;
}

@media (max-width: 767px) {
  .gh-app .gh-phototext {
    grid-template-columns: 1fr;
  }
  .gh-app .gh-phototext__media {
    order: -1;
    min-height: 300px;
  }
}
.gh-app .gh-countdown {
  background: var(--gh-purple);
  color: #fff;
  text-align: center;
  padding-block: 56px;
  position: relative;
  overflow: hidden;
}
.gh-app .gh-countdown::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 15% 50%, rgba(254, 180, 196, 0.22), transparent 55%), radial-gradient(ellipse at 85% 50%, rgba(203, 198, 235, 0.2), transparent 55%);
  pointer-events: none;
}
.gh-app .gh-countdown .container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.gh-app .gh-countdown h2 {
  font-size: clamp(28px, 4vw, 44px);
  margin: 0;
  color: #fff;
}
.gh-app .gh-countdown p {
  margin: 0;
  opacity: 0.85;
}
.gh-app .gh-countdown__badge {
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  padding: 5px 18px;
  font-size: 14px;
  color: var(--gh-butter);
}
.gh-app .gh-countdown__timer {
  display: flex;
  gap: 12px;
  margin-block: 8px;
  direction: ltr;
}
.gh-app .gh-countdown__timer div {
  min-width: 74px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.gh-app .gh-countdown__timer b {
  font-size: 28px;
  font-variant-numeric: tabular-nums;
}
.gh-app .gh-countdown__timer small {
  font-size: 12px;
  opacity: 0.8;
}

.gh-app .gh-insta {
  padding-block: 40px 0;
  background: #fff;
}

.gh-app .gh-insta__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}
.gh-app .gh-insta__grid a, .gh-app .gh-insta__grid div {
  display: block;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--gh-lavender);
}
.gh-app .gh-insta__grid img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s;
}
.gh-app .gh-insta__grid a:hover img {
  transform: scale(1.05);
}

.gh-app .gh-psearch {
  background: var(--gh-purple);
  padding-block: 42px;
}

.gh-app .gh-psearch__form {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  background: #fff;
  border-radius: 999px;
  overflow: hidden;
}
.gh-app .gh-psearch__form input {
  flex: 1;
  border: 0;
  padding: 14px 22px;
  font: inherit;
  outline: 0;
  background: transparent;
}
.gh-app .gh-psearch__form button {
  border: 0;
  background: transparent;
  color: var(--gh-purple);
  font-size: 22px;
  padding-inline: 20px;
  cursor: pointer;
}

@media (max-width: 767px) {
  .gh-never .site-header:not(.site-header--product) .site-header__bar {
    height: auto !important;
    overflow: visible !important;
    visibility: visible !important;
  }
  .gh-never .site-header:not(.site-header--product) .site-header__bar-outer {
    min-height: 0 !important;
  }
  .gh-never .site-header:not(.site-header--product) .site-header__actions salla-cart-summary, .gh-never .site-header:not(.site-header--product) .site-header__actions salla-user-menu {
    display: none;
  }
  .gh-app .mobile-page-title {
    display: none;
  }
}
.gh-app .s-product-card-entry {
  position: relative;
}

.gh-app .s-product-card-vertical .s-product-card-wishlist-btn {
  position: absolute !important;
  top: 10px !important;
  left: 10px !important;
  right: auto !important;
  bottom: auto !important;
  z-index: 3;
  width: 34px;
  height: 34px;
  border-radius: 4px;
  background: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 1px 6px rgba(40, 25, 60, 0.18);
}

.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button {
  flex: 1 1 100%;
  width: 100%;
}

.gh-app .s-product-card-vertical .s-product-card-content, .gh-app .s-product-card-vertical .s-product-card-content-footer {
  position: static !important;
}

.gh-app .gh-insta__handle {
  text-align: center;
  margin: -14px 0 22px;
}
.gh-app .gh-insta__handle a {
  unicode-bidi: isolate;
  color: var(--gh-purple);
  font-weight: 700;
  text-decoration: underline;
}

.gh-app .gh-insta__grid img {
  object-position: 50% 28%;
}

@media (max-width: 767px) {
  .gh-app .gh-insta__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.gh-app .gh-rack {
  padding-block: 36px;
  overflow: hidden;
  --rack-h: 430px;
  --rack-w: 84px;
  --rack-open: 260px;
}

.gh-app .gh-rack__head {
  text-align: center;
  margin-bottom: 18px;
}

.gh-app .gh-rack__head h2 {
  font-family: "Amiri", serif;
  color: #664D8F;
  font-size: clamp(24px, 4vw, 34px);
  margin: 0 0 4px;
}

.gh-app .gh-rack__head p {
  color: #6b6275;
  font-size: 14px;
  margin: 0;
}

.gh-app .gh-rack__wrap {
  position: relative;
}

.gh-app .gh-rack__rail {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  cursor: grab;
  user-select: none;
}

.gh-app .gh-rack__rail::-webkit-scrollbar {
  display: none;
}

.gh-app .gh-rack__rail:active {
  cursor: grabbing;
}

.gh-app .gh-rack__track {
  position: relative;
  display: flex;
  gap: 6px;
  width: max-content;
  min-width: 100%;
  justify-content: center;
  padding: 0 48px 8px;
}

.gh-app .gh-rack__track::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  top: 4px;
  height: 9px;
  border-radius: 9px;
  background: linear-gradient(#e0b987, #b4865a 60%, #8f6641);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1333333333);
}

.gh-app .gh-rack__item {
  position: relative;
  flex: 0 0 var(--rack-w);
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  background: none;
  border: 0;
  cursor: inherit;
  transition: flex-basis 0.3s ease;
}

.gh-app .gh-rack__item[data-active=true] {
  flex-basis: var(--rack-open);
  cursor: pointer;
}

.gh-app .gh-rack__hanger {
  width: 56px;
  height: 32px;
  color: #8a8290;
  position: relative;
  z-index: 1;
}

.gh-app .gh-rack__piece {
  direction: ltr;
  display: block;
  width: 100%;
  height: var(--rack-h);
  margin-top: -2px;
  overflow: hidden;
  border-radius: 40px 40px 12px 12px;
  background: #eee9f5;
  box-shadow: 0 10px 22px rgba(43, 34, 54, 0.1215686275);
}

.gh-app .gh-rack__item[data-active=true] .gh-rack__piece {
  border-radius: 130px 130px 18px 18px;
}

.gh-app .gh-rack__piece img {
  display: block;
  width: var(--rack-open);
  max-width: none;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.gh-app .gh-rack__item:not([data-active=true]) .gh-rack__piece img {
  filter: brightness(0.88);
}

.gh-app .gh-rack__item:not([data-active=true]):hover {
  transform: translateY(3px) rotate(0.6deg);
}

.gh-app .gh-rack__tag {
  position: absolute;
  top: 52px;
  inset-inline-start: 8px;
  transform: rotate(-7deg);
  transform-origin: top center;
  padding: 4px 8px;
  border-radius: 4px 4px 8px 8px;
  background: #fffdf6;
  color: #2b2236;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2);
}

.gh-app .gh-rack__tag::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 100%;
  width: 1px;
  height: 18px;
  background: #fff;
  opacity: 0.8;
}

.gh-app .gh-rack__info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: var(--rack-open);
  height: 78px;
  margin-top: 12px;
  visibility: hidden;
}

.gh-app .gh-rack__item:not([data-active=true]) .gh-rack__info {
  width: 0;
  overflow: hidden;
}

.gh-app .gh-rack__item[data-active=true] .gh-rack__info {
  visibility: visible;
}

.gh-app .gh-rack__info strong {
  color: #2b2236;
  font-size: 14px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gh-app .gh-rack__info em {
  font-style: normal;
  font-size: 13px;
  padding: 7px 22px;
  border-radius: 999px;
  background: #664D8F;
  color: #fff;
  white-space: nowrap;
}

.gh-app .gh-rack__arrow {
  position: absolute;
  top: calc(var(--rack-h) / 2);
  z-index: 2;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: #fff;
  color: #664D8F;
  font-size: 26px;
  line-height: 1;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1333333333);
  cursor: pointer;
}

.gh-app .gh-rack__arrow--prev {
  right: 8px;
}

.gh-app .gh-rack__arrow--next {
  left: 8px;
}

.gh-app .gh-rack__all {
  display: flex;
  justify-content: center;
  margin: 6px 0 0;
}

.gh-app .gh-rack__all .gh-btn {
  width: auto;
  min-width: 180px;
  padding-inline: 36px;
  text-decoration: none;
}

@media (max-width: 767px) {
  .gh-app .gh-rack {
    --rack-h: 340px;
    --rack-w: 62px;
    --rack-open: 210px;
    padding-block: 26px;
  }
  .gh-app .gh-rack__hanger {
    width: 44px;
    height: 26px;
  }
  .gh-app .gh-rack__tag {
    top: 44px;
    inset-inline-start: 2px;
    font-size: 11px;
    padding: 3px 5px;
  }
  .gh-app .gh-rack__arrow {
    width: 36px;
    height: 36px;
    font-size: 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gh-app .gh-rack__item {
    transition: none;
  }
}
.gh-app .gh-showcase {
  padding-top: 32px;
  padding-bottom: 32px;
}
.gh-app .gh-showcase .gh-sc__head {
  text-align: center;
  margin-bottom: 22px;
}
.gh-app .gh-showcase .gh-sc__head h2 {
  font-size: 26px;
  font-weight: 800;
  color: var(--gh-purple);
}
.gh-app .gh-showcase .gh-sc__head p {
  color: #7a6f8a;
  margin-top: 6px;
}
.gh-app .gh-showcase .gh-sc__stage {
  display: grid;
  gap: 18px;
  align-items: start;
  grid-template-columns: 1fr;
  padding: 18px;
  border-radius: 28px;
  background: linear-gradient(160deg, #fff 0%, var(--gh-butter) 140%);
  border: 1px solid var(--gh-lavender);
  transition: opacity 0.16s ease;
}
.gh-app .gh-showcase .gh-sc__stage.is-swapping {
  opacity: 0.25;
}
@media (min-width: 1024px) {
  .gh-app .gh-showcase .gh-sc__stage {
    grid-template-columns: 200px minmax(0, 1fr) 200px;
    padding: 28px;
    gap: 28px;
  }
}
.gh-app .gh-showcase .gh-sc__rail {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}
.gh-app .gh-showcase .gh-sc__rail--start {
  order: 2;
}
.gh-app .gh-showcase .gh-sc__rail--end {
  order: 3;
}
@media (min-width: 1024px) {
  .gh-app .gh-showcase .gh-sc__rail {
    flex-direction: column;
    overflow: visible;
    gap: 18px;
  }
  .gh-app .gh-showcase .gh-sc__rail--start, .gh-app .gh-showcase .gh-sc__rail--end {
    order: initial;
  }
}
.gh-app .gh-showcase .gh-sc__center {
  order: 1;
  min-width: 0;
}
@media (min-width: 1024px) {
  .gh-app .gh-showcase .gh-sc__center {
    order: initial;
  }
}
.gh-app .gh-showcase .gh-sc__card {
  flex: 0 0 132px;
  scroll-snap-align: start;
  background: #fff;
  border-radius: 18px;
  padding: 8px;
  text-align: start;
  border: 1px solid transparent;
  box-shadow: 0 6px 18px rgba(102, 77, 143, 0.1);
  transition: transform 0.25s, border-color 0.25s;
}
.gh-app .gh-showcase .gh-sc__card:hover {
  transform: translateY(-3px);
  border-color: var(--gh-lavender);
}
@media (min-width: 1024px) {
  .gh-app .gh-showcase .gh-sc__card {
    flex: initial;
  }
}
.gh-app .gh-showcase .gh-sc__card-img {
  display: block;
  aspect-ratio: 3/4;
  border-radius: 12px;
  overflow: hidden;
  background: var(--gh-lavender);
}
.gh-app .gh-showcase .gh-sc__card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gh-app .gh-showcase .gh-sc__card-name {
  display: block;
  margin-top: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--gh-ink);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}
.gh-app .gh-showcase .gh-sc__card-price {
  display: block;
  font-size: 12.5px;
  color: var(--gh-purple);
}
.gh-app .gh-showcase .gh-sc__card-price del {
  color: #9a93a6;
  margin-inline-start: 6px;
}
.gh-app .gh-showcase .gh-sc__hero {
  position: relative;
  margin: 0 auto;
  overflow: hidden;
  max-width: 520px;
  aspect-ratio: 3/4;
  border-radius: 24px;
  background: var(--gh-lavender);
  cursor: zoom-in;
}
.gh-app .gh-showcase .gh-sc__hero .gh-sc__main {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
  transform-origin: center;
}
.gh-app .gh-showcase .gh-sc__hero.is-zoomed {
  cursor: zoom-out;
}
.gh-app .gh-showcase .gh-sc__hero.is-zoomed .gh-sc__main {
  transform: scale(2.2);
}
.gh-app .gh-showcase .gh-sc__zoom, .gh-app .gh-showcase .gh-sc__nav {
  position: absolute;
  z-index: 2;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: var(--gh-purple);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 4px 14px rgba(43, 34, 54, 0.15);
}
.gh-app .gh-showcase .gh-sc__zoom:hover, .gh-app .gh-showcase .gh-sc__nav:hover {
  background: var(--gh-purple);
  color: #fff;
}
.gh-app .gh-showcase .gh-sc__zoom {
  top: 14px;
  inset-inline-end: 14px;
}
.gh-app .gh-showcase .gh-sc__nav {
  top: 50%;
  transform: translateY(-50%);
}
.gh-app .gh-showcase .gh-sc__nav--prev {
  inset-inline-start: 12px;
}
.gh-app .gh-showcase .gh-sc__nav--next {
  inset-inline-end: 12px;
}
.gh-app .gh-showcase .gh-sc__thumbs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.gh-app .gh-showcase .gh-sc__thumbs button {
  width: 52px;
  aspect-ratio: 3/4;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid transparent;
  opacity: 0.65;
}
.gh-app .gh-showcase .gh-sc__thumbs button.is-active {
  border-color: var(--gh-purple);
  opacity: 1;
}
.gh-app .gh-showcase .gh-sc__thumbs button img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gh-app .gh-showcase .gh-sc__bar {
  margin: 16px auto 0;
  max-width: 520px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 22px;
  background: #fff;
  border: 1px solid var(--gh-lavender);
}
.gh-app .gh-showcase .gh-sc__name {
  font-weight: 800;
  font-size: 17px;
  color: var(--gh-ink);
}
.gh-app .gh-showcase .gh-sc__name:hover {
  color: var(--gh-purple);
}
.gh-app .gh-showcase .gh-sc__price {
  margin-top: 2px;
  display: flex;
  gap: 8px;
  align-items: baseline;
}
.gh-app .gh-showcase .gh-sc__price strong {
  color: var(--gh-purple);
}
.gh-app .gh-showcase .gh-sc__price del {
  color: #9a93a6;
  font-size: 13px;
}
.gh-app .gh-showcase .gh-sc__swatches {
  display: flex;
  gap: 8px;
}
.gh-app .gh-showcase .gh-sc__sw {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--c);
  border: 2px solid #fff;
  box-shadow: 0 0 0 1.5px rgba(43, 34, 54, 0.25);
}
.gh-app .gh-showcase .gh-sc__sw.is-active {
  box-shadow: 0 0 0 2.5px var(--gh-purple);
}
.gh-app .gh-showcase .gh-sc__sw.is-out {
  opacity: 0.35;
}
.gh-app .gh-showcase .gh-sc__cta {
  display: flex;
  gap: 8px;
  width: 100%;
}
.gh-app .gh-showcase .gh-sc__cta .gh-btn {
  flex: 1;
  padding: 12px 14px;
}
.gh-app .gh-showcase .gh-sc__all {
  text-align: center;
  margin-top: 18px;
}
.gh-app .gh-showcase .gh-sc__all a {
  color: var(--gh-purple);
  text-decoration: underline;
  font-weight: 700;
}

.gh-app .gh-showcase .gh-sc__views {
  display: flex;
  justify-content: center;
  gap: 4px;
  width: max-content;
  margin: 0 auto 14px;
  padding: 5px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid var(--gh-lavender);
}
.gh-app .gh-showcase .gh-sc__views button {
  padding: 8px 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  color: var(--gh-purple);
  white-space: nowrap;
  transition: background 0.2s, color 0.2s;
}
.gh-app .gh-showcase .gh-sc__views button.is-active {
  background: var(--gh-purple);
  color: #fff;
}
.gh-app .gh-showcase .gh-sc__stage {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 0;
  background: radial-gradient(60% 55% at 50% 30%, #fff 0%, #ede7f6 45%, #d8cfea 100%);
}
.gh-app .gh-showcase .gh-sc__stage::before {
  content: "";
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 3%;
  bottom: -10%;
  width: min(640px, 92%);
  transform: translateX(-50%);
  border-radius: 999px 999px 0 0;
  background: linear-gradient(rgba(255, 255, 255, 0.7019607843), rgba(255, 255, 255, 0.1215686275));
  box-shadow: 0 0 0 14px rgba(255, 255, 255, 0.2509803922), 0 30px 80px rgba(102, 77, 143, 0.1490196078);
}
.gh-app .gh-showcase .gh-sc__hero {
  border-radius: 260px 260px 26px 26px;
  box-shadow: 0 24px 50px rgba(43, 34, 54, 0.2);
}
.gh-app .gh-showcase .gh-sc__hero .gh-sc__main {
  animation: gh-sc-in 0.55s ease;
}
.gh-app .gh-showcase .gh-sc__card {
  background: rgba(255, 255, 255, 0.5490196078);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.8);
}
.gh-app .gh-showcase .gh-sc__card-img {
  position: relative;
}
.gh-app .gh-showcase .gh-sc__try {
  position: absolute;
  left: 50%;
  bottom: 8px;
  transform: translate(-50%, 6px);
  padding: 5px 16px;
  border-radius: 999px;
  background: #fff;
  color: var(--gh-purple);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s, transform 0.2s;
}
.gh-app .gh-showcase .gh-sc__card:hover .gh-sc__try, .gh-app .gh-showcase .gh-sc__card:focus-visible .gh-sc__try {
  opacity: 1;
  transform: translate(-50%, 0);
}
@media (hover: none) {
  .gh-app .gh-showcase .gh-sc__try {
    opacity: 1;
    transform: translate(-50%, 0);
    font-size: 11px;
    padding: 3px 10px;
  }
}
@media (min-width: 1024px) {
  .gh-app .gh-showcase .gh-sc__rail--start .gh-sc__card:nth-child(even), .gh-app .gh-showcase .gh-sc__rail--end .gh-sc__card:nth-child(odd) {
    transform: translateX(10px);
  }
  .gh-app .gh-showcase .gh-sc__card:hover {
    transform: translateY(-4px) !important;
  }
}
.gh-app .gh-showcase .gh-sc__thumbs.is-large button {
  width: 74px;
  opacity: 0.9;
}
.gh-app .gh-showcase .gh-sc__bar {
  background: rgba(255, 255, 255, 0.7490196078);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border-color: #fff;
}

@keyframes gh-sc-in {
  from {
    opacity: 0;
    filter: blur(10px);
  }
  to {
    opacity: 1;
    filter: blur(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .gh-app .gh-showcase .gh-sc__main {
    animation: none;
  }
}
.gh-app .gh-fit {
  padding-block: 28px 56px;
}

.gh-app .gh-fit__head {
  text-align: center;
  margin-bottom: 24px;
}

.gh-app .gh-fit__head h1 {
  font-family: "Amiri", serif;
  color: #664D8F;
  font-size: clamp(26px, 5vw, 40px);
  margin: 4px 0;
}

.gh-app .gh-fit__grid {
  display: grid;
  gap: 24px;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 900px) {
  .gh-app .gh-fit__grid {
    grid-template-columns: minmax(320px, 440px) minmax(0, 1fr);
    align-items: start;
  }
  .gh-app .gh-fit__stage {
    position: sticky;
    top: 90px;
  }
  .gh-app .gh-fit__photo {
    max-height: calc(100vh - 260px);
    min-height: 420px;
  }
}
.gh-app .gh-fit__stage {
  text-align: center;
}

.gh-app .gh-fit__photo {
  position: relative;
  overflow: hidden;
  border-radius: 220px 220px 28px 28px;
  background: #e4dcf2;
  aspect-ratio: 3/4;
}

.gh-app .gh-fit__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: 50% 35%;
  transition: transform 0.35s;
  display: block;
}

.gh-app .gh-fit__zoom {
  position: absolute;
  inset-inline-end: 14px;
  bottom: 14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: #664D8F;
  font-size: 22px;
  line-height: 1;
}

.gh-app .gh-fit__thumbs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}

.gh-app .gh-fit__thumbs button {
  width: 58px;
  height: 76px;
  padding: 0;
  overflow: hidden;
  border-radius: 14px;
  border: 2px solid transparent;
}

.gh-app .gh-fit__thumbs button.is-active {
  border-color: #664D8F;
}

.gh-app .gh-fit__thumbs img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gh-app .gh-fit__status {
  display: inline-block;
  margin: 8px 0 0;
  padding: 6px 16px;
  border-radius: 999px;
  background: #fff;
  color: #2b2236;
  font-size: 14px;
  font-weight: 700;
}

.gh-app .gh-fit__status.is-fit {
  background: #e3f3e8;
  color: #24613a;
}

.gh-app .gh-fit__status.is-short, .gh-app .gh-fit__status.is-long {
  background: #FFFEC0;
  color: #5c4a10;
}

.gh-app .gh-fit__disclaimer {
  font-size: 12px;
  color: #5b5168;
  margin: 6px 0 0;
}

.gh-app .gh-fit__panel h2 {
  font-size: 16px;
  color: #664D8F;
  margin: 20px 0 10px;
}

.gh-app .gh-fit__panel h2:first-child {
  margin-top: 0;
}

.gh-app .gh-fit__range {
  display: block;
  margin-bottom: 8px;
}

.gh-app .gh-fit__range span {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.gh-app .gh-fit__range input {
  width: 100%;
  accent-color: #664D8F;
}

.gh-app .gh-fit__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gh-app .gh-fit__chips button {
  min-width: 56px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #CBC6EB;
  background: #fff;
  color: #664D8F;
  font-weight: 700;
  font-size: 14px;
}

.gh-app .gh-fit__chips button.is-active {
  background: #664D8F;
  border-color: #664D8F;
  color: #fff;
}

.gh-app .gh-fit__chips small {
  font-weight: 400;
  font-size: 11px;
  opacity: 0.8;
}

.gh-app .gh-fit__hint {
  font-size: 13px;
  color: #6b6275;
  margin-top: 8px;
}

.gh-app .gh-fit__select, .gh-app .gh-fit__field input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid #CBC6EB;
  background: #fff;
  color: #2b2236;
}

.gh-app .gh-fit__field {
  display: block;
  margin-top: 12px;
}

.gh-app .gh-fit__field > span {
  display: block;
  font-size: 14px;
  margin-bottom: 6px;
}

.gh-app .gh-fit__summary {
  margin-top: 20px;
  padding: 16px;
  border-radius: 20px;
  background: #f6f3fb;
}

.gh-app .gh-fit__summary pre {
  white-space: pre-wrap;
  font: inherit;
  font-size: 14px;
  color: #2b2236;
  margin: 0 0 10px;
}

.gh-app .gh-fit__price {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  color: #664D8F;
}

.gh-app .gh-fit__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.gh-app .gh-fit__actions button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.gh-app .gh-help {
  position: fixed;
  z-index: 45;
  inset-inline-start: 14px;
  bottom: calc(86px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.gh-app .gh-help.is-open {
  z-index: 70;
}

.gh-app .gh-help__fab {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #664D8F;
  color: #FFFEC0;
  border-radius: 999px;
  padding: 12px 18px;
  font-weight: 700;
  font-size: 14px;
  box-shadow: 0 8px 22px rgba(102, 77, 143, 0.3333333333);
}

.gh-app .gh-help__teaser {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  max-width: 240px;
  background: #fff;
  border: 1px solid #CBC6EB;
  border-radius: 14px;
  padding: 9px 12px;
  font-size: 13px;
  box-shadow: 0 6px 18px rgba(43, 34, 54, 0.1215686275);
  animation: gh-help-in 0.35s both;
}

.gh-app .gh-help__teaser button {
  background: none;
  text-align: start;
  color: #2b2236;
}

.gh-app .gh-help__teaser button + button {
  color: #8a8290;
  font-size: 17px;
  line-height: 1;
}

.gh-app .gh-help__panel {
  position: fixed;
  inset-inline-start: 10px;
  bottom: 10px;
  width: min(390px, 100vw - 20px);
  height: min(620px, 100dvh - 90px);
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 22px 60px rgba(43, 34, 54, 0.2509803922);
  animation: gh-help-in 0.35s both cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gh-app .gh-help__panel > header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: #664D8F;
  color: #fff;
  padding: 13px 16px;
}

.gh-app .gh-help__panel > header strong {
  display: block;
  font-family: "Amiri", serif;
  font-size: 19px;
  color: #FFFEC0;
}

.gh-app .gh-help__panel > header small {
  font-size: 12px;
  opacity: 0.85;
}

.gh-app .gh-help__panel > header button {
  background: none;
  color: #fff;
  font-size: 24px;
  line-height: 1;
  width: 34px;
  height: 34px;
}

.gh-app .gh-help__body {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gh-app .gh-help__msg {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  animation: gh-help-in 0.3s both;
}

.gh-app .gh-help__msg p {
  margin: 0;
  max-width: 86%;
  padding: 10px 13px;
  border-radius: 16px;
  background: #f1eefa;
  color: #2b2236;
  font-size: 14px;
  line-height: 1.7;
}

.gh-app .gh-help__msg--me {
  align-items: flex-end;
}

.gh-app .gh-help__msg--me p {
  background: #664D8F;
  color: #fff;
}

.gh-app .gh-help__cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.gh-app .gh-help__card {
  display: flex;
  gap: 12px;
  border: 1px solid #e3ddf1;
  border-radius: 14px;
  padding: 8px;
}

.gh-app .gh-help__card img {
  width: 70px;
  height: 94px;
  object-fit: cover;
  border-radius: 36px 36px 8px 8px;
}

.gh-app .gh-help__card > div {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  font-size: 13px;
}

.gh-app .gh-help__card span {
  color: #664D8F;
  font-weight: 700;
}

.gh-app .gh-help__card > div > div {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gh-app .gh-help__card button {
  background: #664D8F;
  color: #fff;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
}

.gh-app .gh-help__card a {
  color: #664D8F;
  font-size: 12px;
  text-decoration: underline;
}

.gh-app .gh-help__wa {
  display: inline-block;
  background: #1f8f5f;
  color: #fff;
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 13px;
}

.gh-app .gh-help__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.gh-app .gh-help__chips button {
  border: 1px solid #664D8F;
  color: #664D8F;
  background: #fff;
  border-radius: 999px;
  padding: 7px 13px;
  font-size: 13px;
}

.gh-app .gh-help__chips button:hover {
  background: #664D8F;
  color: #fff;
}

.gh-app .gh-help__note {
  font-size: 12px;
  color: #a2506b;
  margin: 0;
}

.gh-app .gh-help__panel > form {
  display: flex;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid #eee9f5;
}

.gh-app .gh-help__panel > form input {
  flex: 1;
  min-width: 0;
  border: 1px solid #CBC6EB;
  border-radius: 999px;
  padding: 9px 14px;
  font-size: 16px;
}

.gh-app .gh-help__panel > form button {
  background: #664D8F;
  color: #fff;
  border-radius: 999px;
  padding: 0 16px;
  font-size: 13px;
}

@media (min-width: 1024px) {
  .gh-app .gh-help {
    bottom: 22px;
    inset-inline-start: 22px;
  }
}
@keyframes gh-help-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gh-app .gh-help__teaser, .gh-app .gh-help__panel, .gh-app .gh-help__msg {
    animation: none;
  }
}
@charset "UTF-8";
.gh-app .s-product-card-entry.s-product-card-vertical {
  background: transparent;
  box-shadow: none;
  border-radius: 18px;
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-image {
  border-radius: 18px;
  overflow: hidden;
  background: var(--gh-lavender);
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-content-title a {
  font-family: "Amiri", serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--gh-ink);
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-content-title a:hover {
  color: var(--gh-purple);
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-price,
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-sale-price h4,
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-starting-price h4 {
  color: var(--gh-purple) !important;
  font-weight: 700;
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-sale-price span {
  color: #9a93a6;
}
.gh-app .s-product-card-entry.s-product-card-vertical .s-product-card-promotion-title {
  background: var(--gh-butter);
  color: var(--gh-purple);
  border-radius: 999px;
  font-weight: 700;
  inset-inline-start: 10px;
  top: 10px;
  padding-inline: 12px;
}

.gh-app .gh-list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin: 6px 0 22px;
  padding: clamp(20px, 3.4vw, 40px) clamp(20px, 4vw, 48px);
  border-radius: 28px;
  background: var(--gh-lavender);
  color: var(--gh-purple);
  overflow: hidden;
  position: relative;
}
.gh-app .gh-list-head h1 {
  font-family: "Amiri", serif;
  font-size: clamp(30px, 4.4vw, 52px);
  font-weight: 700;
  line-height: 1.15;
  margin: 0;
}
.gh-app .gh-list-head__text {
  max-width: 60ch;
}
.gh-app .gh-list-head__desc {
  margin-top: 10px;
  color: var(--gh-ink);
  opacity: 0.78;
  font-size: 16px;
  line-height: 1.8;
}
.gh-app .gh-list-head__img {
  width: clamp(110px, 20vw, 230px);
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 18px 18px 60px 18px;
  flex: none;
}

@media (max-width: 767px) {
  .gh-app .gh-list-head {
    border-radius: 22px;
    gap: 14px;
  }
  .gh-app .gh-list-head__img {
    width: 92px;
  }
  .gh-app .gh-list-head:not(.has-extra) {
    display: none;
  }
}
.gh-app .product-single .product-gallery {
  border-radius: 20px;
  overflow: hidden;
}
.gh-app .product-single .main-content > h1, .gh-app .product-single .main-content h1 {
  font-family: "Amiri", serif;
  color: var(--gh-purple);
  font-size: clamp(26px, 3vw, 36px);
  line-height: 1.25;
}
.gh-app .product-single .main-content .price-wrapper .text-red-800, .gh-app .product-single .main-content .price-wrapper p {
  color: var(--gh-purple) !important;
}
.gh-app .product-single .main-content .price-wrapper .line-through {
  color: #9a93a6;
}
.gh-app .product-single .main-content .product-form .s-add-product-button-main .s-button-element,
.gh-app .product-single .main-content .product-form salla-add-product-button .s-button-element {
  border-radius: 999px;
  font-weight: 700;
  min-height: 52px;
  font-size: 16px;
}

.gh-app .sticky-product-bar {
  border-top: 2px solid var(--gh-lavender);
  border-radius: 18px 18px 0 0;
}

.gh-app .gh-assurance {
  margin-top: 18px;
  padding: 16px 18px;
  border: 1.5px solid var(--gh-lavender);
  border-radius: 18px;
  background: #fff;
}
.gh-app .gh-assurance dl {
  margin: 0;
  display: grid;
  gap: 12px;
}
.gh-app .gh-assurance__row {
  display: grid;
  grid-template-columns: 9.5em 1fr;
  gap: 12px;
  align-items: start;
}
.gh-app .gh-assurance dt {
  font-family: "Amiri", serif;
  font-weight: 700;
  color: var(--gh-purple);
  display: flex;
  gap: 6px;
  align-items: baseline;
}
.gh-app .gh-assurance dt i {
  font-style: normal;
  color: var(--gh-blush);
  font-size: 13px;
}
.gh-app .gh-assurance dd {
  margin: 0;
  color: var(--gh-ink);
  opacity: 0.85;
  line-height: 1.75;
  font-size: 15px;
  white-space: pre-line;
}

@media (max-width: 520px) {
  .gh-app .gh-assurance__row {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
.gh-app .sticky-product-bar__btn .s-button-btn, .gh-app .sticky-product-bar__btn .s-button-element {
  border-radius: 999px;
  font-weight: 700;
  min-height: 52px;
  font-size: 16px;
}

.gh-app .options-panel {
  border-radius: 18px;
  border-color: var(--gh-lavender);
}
.gh-app .options-panel__chip {
  border-radius: 999px;
  background: color-mix(in srgb, var(--gh-lavender) 35%, #fff);
  color: var(--gh-purple);
}
.gh-app .options-panel__chip:hover {
  background: var(--gh-lavender);
}
.gh-app .options-panel__chip.is-missing {
  background: color-mix(in srgb, var(--gh-blush) 38%, #fff);
  color: var(--gh-purple);
}
.gh-app .options-panel__more {
  border-radius: 999px;
  background: color-mix(in srgb, var(--gh-lavender) 35%, #fff);
  color: var(--gh-purple);
}
.gh-app .options-panel__answer {
  color: var(--gh-purple);
}

.gh-app html.gh-no-scroll {
  overflow: hidden;
}

.gh-app .gh-drawer {
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
}
.gh-app .gh-drawer__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(43, 34, 54, 0.45);
  opacity: 0;
  transition: opacity 0.3s;
}
.gh-app .gh-drawer__panel {
  position: absolute;
  top: 0;
  bottom: 0;
  inset-inline-end: 0;
  width: min(440px, 100%);
  background: #fff;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.35s cubic-bezier(0.22, 0.8, 0.3, 1);
}
.gh-app [dir=rtl] .gh-drawer__panel {
  transform: translateX(-100%);
}
.gh-app .gh-drawer--open {
  pointer-events: auto;
}
.gh-app .gh-drawer--open .gh-drawer__backdrop {
  opacity: 1;
}
.gh-app .gh-drawer--open .gh-drawer__panel {
  transform: none;
}
.gh-app .gh-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: var(--gh-lavender);
  color: var(--gh-purple);
}
.gh-app .gh-drawer__head h3 {
  font-family: "Amiri", serif;
  font-size: 22px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.gh-app .gh-drawer__head button {
  color: var(--gh-purple);
  font-size: 18px;
  padding: 4px;
}
.gh-app .gh-drawer__count {
  background: var(--gh-purple);
  color: #fff;
  border-radius: 999px;
  font-size: 12px;
  padding: 0 9px;
  line-height: 22px;
  font-family: var(--font-main);
}
.gh-app .gh-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 20px;
}
.gh-app .gh-drawer__state {
  text-align: center;
  padding: 56px 0;
  color: var(--gh-purple);
  display: grid;
  gap: 14px;
  justify-items: center;
}
.gh-app .gh-drawer__foot {
  border-top: 1px solid var(--gh-lavender);
  padding: 12px 16px 16px;
  max-height: 50vh;
  overflow-y: auto;
}
.gh-app .gh-drawer__viewcart {
  display: block;
  text-align: center;
  margin-top: 10px;
  color: var(--gh-purple);
  text-decoration: underline;
  font-weight: 700;
}
.gh-app .gh-drawer .cart-item {
  padding-bottom: 14px;
  margin-bottom: 14px;
}
.gh-app .gh-drawer .cart-item > div:first-of-type {
  display: flex !important;
  flex-direction: column;
  gap: 10px;
}
.gh-app .gh-drawer .cart-item .cart-item__controls {
  margin-top: 4px !important;
  justify-content: space-between;
}
.gh-app .gh-drawer .cart-titles {
  display: none;
}

.gh-app .gh-qv {
  position: fixed;
  inset: 0;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.gh-app .gh-qv__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(43, 34, 54, 0.5);
}
.gh-app .gh-qv__dialog {
  position: relative;
  background: #fff;
  border-radius: 22px;
  width: min(900px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  padding: 22px;
}
.gh-app .gh-qv__close {
  position: absolute;
  top: 14px;
  inset-inline-end: 16px;
  z-index: 2;
  font-size: 18px;
  color: var(--gh-purple);
}
.gh-app .gh-qv__loading {
  padding: 80px 0;
  text-align: center;
  color: var(--gh-purple);
}
.gh-app .gh-qv__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 22px;
}
.gh-app .gh-qv__main {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 16px;
  background: var(--gh-lavender);
}
.gh-app .gh-qv__thumbs {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.gh-app .gh-qv__thumbs button {
  width: 56px;
  aspect-ratio: 3/4;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid transparent;
  opacity: 0.7;
}
.gh-app .gh-qv__thumbs button.is-active {
  border-color: var(--gh-purple);
  opacity: 1;
}
.gh-app .gh-qv__thumbs button img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gh-app .gh-qv__name {
  font-family: "Amiri", serif;
  font-size: 24px;
  font-weight: 700;
  color: var(--gh-purple);
  padding-inline-end: 28px;
}
.gh-app .gh-qv__price {
  margin: 8px 0 14px;
  display: flex;
  gap: 10px;
  align-items: baseline;
}
.gh-app .gh-qv__price strong {
  color: var(--gh-purple);
  font-size: 20px;
}
.gh-app .gh-qv__price del {
  color: #9a93a6;
}
.gh-app .gh-qv__more {
  display: inline-block;
  margin-top: 14px;
  color: var(--gh-purple);
  text-decoration: underline;
  font-weight: 700;
}
.gh-app .gh-qv .sticky-product-bar {
  position: static !important;
  transform: none !important;
  opacity: 1 !important;
  box-shadow: none;
  border-top: 0;
  padding: 0;
}

@media (min-width: 768px) {
  .gh-app .gh-qv__grid {
    grid-template-columns: 1fr 1fr;
  }
}
.gh-app .s-product-card-vertical .s-product-card-image {
  position: relative;
}

.gh-app .gh-qv-btn {
  position: absolute;
  bottom: 10px;
  inset-inline-start: 10px;
  z-index: 3;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  color: var(--gh-purple);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.25s, transform 0.25s;
  box-shadow: 0 4px 12px rgba(43, 34, 54, 0.18);
}

.gh-app .s-product-card-vertical:hover .gh-qv-btn, .gh-app .gh-qv-btn:focus-visible {
  opacity: 1;
  transform: none;
}

@media (hover: none) {
  .gh-app .gh-qv-btn {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gh-app .gh-drawer__panel, .gh-app .gh-drawer__backdrop, .gh-app .gh-qv-btn {
    transition: none;
  }
}
/* ===== \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 ===== */
.gh-app .gh-studio {
  padding-block: 28px 56px;
}

.gh-app .gh-studio__head {
  text-align: center;
  margin-bottom: 24px;
}

.gh-app .gh-studio__head h1 {
  font-family: "Amiri", serif;
  color: #664D8F;
  font-size: clamp(26px, 5vw, 40px);
  margin: 4px 0 0;
}

.gh-app .gh-studio__grid {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 900px) {
  .gh-app .gh-studio__grid {
    grid-template-columns: minmax(300px, 420px) 1fr;
    align-items: start;
  }
}
.gh-app .gh-studio__stage {
  position: relative;
  background: #CBC6EB;
  border-radius: 34px 34px 110px 34px;
  overflow: hidden;
}

.gh-app .gh-studio__stage canvas {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3/4;
}

.gh-app .gh-studio__chip {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 14px;
  white-space: nowrap;
  background: #FFFEC0;
  color: #664D8F;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
}

.gh-app .gh-studio__panel h2 {
  font-size: 16px;
  color: #664D8F;
  margin: 18px 0 8px;
}

.gh-app .gh-studio__panel h2:first-child {
  margin-top: 0;
}

.gh-app .gh-studio__models {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.gh-app .gh-studio__models button {
  border: 2px solid transparent;
  background: #fff;
  border-radius: 16px;
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  text-align: center;
  font-size: 12px;
  color: #664D8F;
}

.gh-app .gh-studio__models button img {
  display: block;
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
}

.gh-app .gh-studio__models button span {
  display: block;
  padding: 6px 4px;
}

.gh-app .gh-studio__models button.is-active {
  border-color: #664D8F;
}

.gh-app .gh-studio__tones {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.gh-app .gh-studio__tones button {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 0 0 1px #CBC6EB;
  cursor: pointer;
}

.gh-app .gh-studio__tones button.is-active {
  box-shadow: 0 0 0 2px #664D8F;
}

.gh-app .gh-studio__tones button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.gh-app .gh-studio__chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.gh-app .gh-studio__chips button {
  border: 1.5px solid #CBC6EB;
  background: #fff;
  color: #664D8F;
  border-radius: 999px;
  padding: 8px 18px;
  cursor: pointer;
}

.gh-app .gh-studio__chips button.is-active {
  background: #664D8F;
  border-color: #664D8F;
  color: #fff;
}

.gh-app .gh-studio__hint {
  font-size: 12.5px;
  opacity: 0.75;
  margin: 8px 0 0;
}

.gh-app .gh-studio__panel textarea {
  width: 100%;
  border: 1.5px solid #CBC6EB;
  border-radius: 16px;
  padding: 10px 14px;
  font: inherit;
}

.gh-app .gh-studio__summary {
  margin-top: 20px;
  background: #FEB4C4;
  background: color-mix(in srgb, #FEB4C4 22%, #fff);
  border-radius: 22px;
  padding: 16px;
}

.gh-app .gh-studio__summary pre {
  white-space: pre-wrap;
  font: inherit;
  margin: 8px 0 12px;
  font-size: 14px;
}

.gh-app .gh-studio__price {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px dashed rgba(102, 77, 143, 0.35);
  padding-top: 10px;
  margin: 4px 0 10px;
  color: #664D8F;
}

.gh-app .gh-studio__price strong {
  font-size: 22px;
}

.gh-app .gh-studio__disclaimer {
  font-size: 12px;
  opacity: 0.7;
  text-align: center;
  margin: 8px 0 0;
}

.gh-app .gh-studio__input {
  width: 100%;
  border: 1px solid #CBC6EB;
  border-radius: 14px;
  padding: 10px 12px;
}

.gh-app .gh-studio__models small, .gh-app .gh-studio__chips small {
  opacity: 0.7;
  font-size: 11px;
}

.gh-app .gh-studio__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* ===== \u0635\u0641\u062D\u0627\u062A \u062A\u0639\u0631\u064A\u0641\u064A\u0629 ===== */
.gh-app .gh-page {
  padding-block: 32px 64px;
  max-width: 760px;
}

.gh-app .gh-page__head {
  text-align: center;
  margin-bottom: 24px;
}

.gh-app .gh-page__head h1 {
  font-family: "Amiri", serif;
  color: #664D8F;
  font-size: clamp(26px, 5vw, 40px);
  margin: 4px 0 0;
}

.gh-app .gh-page__body {
  line-height: 2;
  font-size: 17px;
}

.gh-app .gh-page__lead {
  font-family: "Amiri", serif;
  font-size: 22px;
  color: #664D8F;
}

.gh-app .gh-page__moments {
  list-style: none;
  padding: 16px 20px;
  margin: 16px 0;
  background: #CBC6EB;
  border-radius: 22px 22px 60px 22px;
}

.gh-app .gh-page__sign {
  font-family: "Amiri", serif;
  font-size: 24px;
  color: #664D8F;
}

.gh-app .gh-page__table {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
}

.gh-app .gh-page__table th, .gh-app .gh-page__table td {
  padding: 12px 16px;
  text-align: center;
  border-bottom: 1.5px solid #CBC6EB;
}

.gh-app .gh-page__table th {
  background: #FFFEC0;
  color: #664D8F;
}

.gh-app .gh-page__faq details {
  border: 1.5px solid #CBC6EB;
  border-radius: 18px;
  padding: 4px 16px;
  margin-bottom: 10px;
  background: #fff;
}

.gh-app .gh-page__faq summary {
  cursor: pointer;
  padding: 10px 0;
  font-weight: 700;
  color: #664D8F;
}

.gh-app .gh-page__calc {
  background: #FFFEC0;
  border-radius: 22px;
  padding: 16px 20px;
  margin: 16px 0;
  display: grid;
  gap: 8px;
}

.gh-app .gh-page__calc label {
  color: #664D8F;
  font-weight: 700;
}

.gh-app .gh-page__calc input {
  border: 1.5px solid #CBC6EB;
  border-radius: 999px;
  padding: 10px 18px;
  font: inherit;
  background: #fff;
}

.gh-app .gh-page__calc-result {
  margin: 0;
  color: #664D8F;
  font-size: 18px;
}

/* ===== \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C: \u0632\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0628\u0639\u0631\u0636 \u0627\u0644\u0635\u0641 \u0643\u0643\u0628\u0633\u0648\u0644\u0629 \u0628\u0627\u0644\u0647\u0648\u064A\u0629 (\u0645\u0633\u062A\u0648\u062D\u0649 \u0645\u0646 \u0645\u0631\u062C\u0639 Even Style) ===== */
.gh-app .s-product-card-vertical .s-product-card-content-footer {
  gap: 8px;
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element {
  border-radius: 999px;
  min-height: 40px;
  font-weight: 700;
  font-size: 14px;
  background: var(--gh-purple);
  border-color: var(--gh-purple);
  color: #fff;
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element:hover {
  background: #fff;
  color: var(--gh-purple);
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element {
  padding-inline: 10px !important;
}
.gh-app .s-product-card-vertical .s-product-card-content-footer salla-add-product-button .s-button-element .s-button-text {
  overflow: visible !important;
  text-overflow: clip !important;
  font-size: 13px;
}
.gh-app .s-product-card-vertical .s-product-card-content-footer .s-product-card-wishlist-btn button, .gh-app .s-product-card-vertical .s-product-card-content-footer .s-product-card-wishlist-btn .s-button-element {
  width: 40px;
  height: 40px;
  border-color: var(--gh-lavender);
}
.gh-app .s-product-card-vertical .s-product-card-content-footer .s-product-card-wishlist-btn {
  width: 40px;
  height: 40px;
}

.gh-app .gh-page__h2 {
  font-family: "Amiri", serif;
  color: #664D8F;
  font-size: 24px;
  margin: 22px 0 6px;
}

.gh-app .gh-page__list {
  margin: 0 0 8px;
  padding-inline-start: 22px;
}

/* \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0641\u0627\u0636\u064A */
.gh-app .gh-empty-cat {
  text-align: center;
  padding: 56px 16px;
  margin: 0 auto;
  max-width: 520px;
  color: #664D8F;
}

.gh-app .gh-empty-cat__flower {
  display: inline-grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #FFFEC0;
  font-size: 30px;
  margin-bottom: 14px;
}

.gh-app .gh-empty-cat h2 {
  font-size: 22px;
  margin: 0 0 8px;
}

.gh-app .gh-empty-cat p {
  opacity: 0.8;
  margin: 0 0 20px;
  line-height: 1.8;
}

.gh-app .gh-empty-cat__actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

/* \u0631\u0645\u0632 \u0627\u0644\u0631\u064A\u0627\u0644 (\u0623\u064A\u0642\u0648\u0646\u0629 \u0633\u0644\u0629) \u062F\u0627\u062E\u0644 \u0646\u0635\u0648\u0635 \u0627\u0644\u062B\u064A\u0645 */
.gh-app .gh-sar {
  display: inline-block;
  font-size: 0.95em;
  line-height: 1;
  vertical-align: -0.06em;
  font-style: normal;
}
.gh-app { --gh-ink:#2b2236; --gh-purple:#664D8F; --gh-purple-d:#4d3a6e; --gh-lavender:#CBC6EB; --gh-blush:#FEB4C4; --gh-butter:#FFFEC0; }
.gh-app .container { max-width:1280px; margin-inline:auto; padding-inline:16px; }
.gh-overlay { position:fixed; inset:0; z-index:100001; background:#fff; overflow:auto; }
.gh-overlay__bar { position:sticky; top:0; z-index:5; display:flex; justify-content:space-between; align-items:center; padding:12px 18px; background:#664D8F; color:#FFFEC0; font-size:18px; }
.gh-overlay__bar button { background:transparent; border:0; color:inherit; font-size:22px; cursor:pointer; }
/* \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0628\u0627\u0644\u062C\u0648\u0627\u0644: \u0632\u0631 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0641\u0648\u0642 \u0634\u0631\u064A\u0637 \u0627\u0644\u0634\u0631\u0627\u0621 \u0648\u0645\u0627 \u064A\u063A\u0637\u064A\u0647 */
@media (max-width:767px){ body.product-single .gh-app .gh-help:not(.is-open) { bottom:178px !important; } }
@media (min-width:1024px){ .store-header ul.main-menu > li.gh-menu-item > a { display:flex; align-items:center; height:100%; padding-inline:12px; white-space:nowrap; } .store-header ul.main-menu > li.gh-menu-item { display:flex; align-items:stretch; align-self:stretch; } }
`;var e0={type:"react",name:{ar:"GIRLHOOD",en:"GIRLHOOD"},repository:"https://github.com/zaidaqapsa-stack/girlhood-theme-react",author_email:"care@girlhood.sa",features:["mega-menu","fonts","color","breadcrumb","unite-cards-height","component-fixed-banner","component-fixed-products","component-products-slider","component-photos-slider","component-parallax-background","component-testimonials","component-square-photos","component-store-features","component-youtube","menu-images","filters"],groups:[{id:"header",icon:"sicon-add_row_before",type:"header",label:"Header"},{id:"footer",icon:"sicon-add_row_after",type:"footer",label:"Footer"}],settings:[{id:"product_card_layout",type:"items",format:"dropdown-list",icon:"sicon-layout-01",label:"\u0634\u0643\u0644 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u064A\u0637\u0628\u064E\u0651\u0642 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0641\u064A \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\u060C \u0648\u0647\u0648 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0641\u064A \u0635\u0641\u062D\u0627\u062A \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A (\u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0632\u0627\u0626\u0631 \u062A\u063A\u064A\u064A\u0631\u0647).",source:"Manual",required:!0,selected:[{label:"\u0639\u0645\u0648\u062F\u064A",value:"vertical",key:"product-card-layout-vertical"}],options:[{label:"\u0639\u0645\u0648\u062F\u064A",value:"vertical",key:"product-card-layout-vertical"},{label:"\u0623\u0641\u0642\u064A",value:"horizontal",key:"product-card-layout-horizontal"}]},{id:"product_card_img_ratio",type:"items",format:"dropdown-list",icon:"sicon-image",label:"\u0634\u0643\u0644 \u0635\u0648\u0631\u0629 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u064A\u0637\u0628\u064E\u0651\u0642 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0639\u0645\u0648\u062F\u064A\u0629. \u0639\u0646\u062F \u0627\u062E\u062A\u064A\u0627\u0631 \xAB\u062D\u0633\u0628 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629\xBB \u064A\u0623\u062E\u0630 \u0625\u0637\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u060C \u0648\u062A\u062A\u0633\u0627\u0648\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0635\u0641 \u0627\u0644\u0648\u0627\u062D\u062F \u0645\u0639 \u0623\u0637\u0648\u0644\u0647\u0627 \u0641\u062A\u064F\u0642\u0635 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0623\u0642\u0635\u0631 \u0645\u0646\u0647\u0627.",source:"Manual",required:!0,selected:[{label:"\u0637\u0648\u0644\u064A\u0629 (3:4)",value:"portrait",key:"product-card-img-ratio-portrait"}],options:[{label:"\u062D\u0633\u0628 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",value:"auto",key:"product-card-img-ratio-auto"},{label:"\u0645\u0631\u0628\u0639\u0629 (1:1)",value:"square",key:"product-card-img-ratio-square"},{label:"\u0645\u0633\u062A\u0637\u064A\u0644\u0629 \u0623\u0641\u0642\u064A\u0629 (4:3)",value:"landscape",key:"product-card-img-ratio-landscape"},{label:"\u0637\u0648\u0644\u064A\u0629 (3:4)",value:"portrait",key:"product-card-img-ratio-portrait"}]},{type:"static",id:"static-line0",format:"line"},{type:"static",format:"title",id:"static-label2",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629</h6></div>",variant:"h6",groups:["header"]},{id:"header_layout",type:"items",format:"dropdown-list",icon:"sicon-layout-01",label:"\u062A\u062E\u0637\u064A\u0637 \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A: \u0634\u0631\u064A\u0637 \u0639\u0644\u0648\u064A (\u0631\u0648\u0627\u0628\u0637 + \u0627\u0644\u0644\u063A\u0629 \u0648\u0627\u0644\u0639\u0645\u0644\u0629 \u0648\u0627\u0644\u0641\u0631\u0648\u0639) \u0648\u0642\u0627\u0626\u0645\u0629 \u0631\u0626\u064A\u0633\u064A\u0629 \u0623\u0641\u0642\u064A\u0629. \u0627\u0644\u0645\u0628\u0633\u0651\u0637: \u0644\u0648\u062C\u0648 \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 \u0648\u0632\u0631 \u0642\u0627\u0626\u0645\u0629 \u0645\u0646\u0633\u062F\u0644\u0629.",source:"Manual",required:!0,selected:[{label:"\u0627\u0644\u0645\u0628\u0633\u0651\u0637 (Lite)",value:"lite",key:"header-layout-lite"}],options:[{label:"\u0627\u0644\u0645\u0628\u0633\u0651\u0637 (Lite)",value:"lite",key:"header-layout-lite"},{label:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A (Default)",value:"default",key:"header-layout-default"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0641\u064A \u0633\u0637\u0631 \u0648\u0627\u062D\u062F \u0645\u0639 \u0642\u0627\u0626\u0645\u0629 \xAB\u0627\u0644\u0645\u0632\u064A\u062F\xBB",description:"\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u064A \u0644\u0627 \u062A\u062A\u0633\u0639 \u0641\u064A \u0627\u0644\u0633\u0637\u0631 \u062A\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0645\u0646\u0633\u062F\u0644\u0629 \u0628\u0627\u0633\u0645 \xAB\u0627\u0644\u0645\u0632\u064A\u062F\xBB \u0641\u064A \u0622\u062E\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0639\u0646\u062F \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u0645\u062A\u062F \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0633\u0637\u0631.",id:"enable_more_menu",format:"switch",required:!1,value:!0,selected:!0,conditions:[{id:"header_layout",operation:"=",value:"default"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",description:"\u0627\u0633\u0645 \u0627\u0644\u0645\u062A\u062C\u0631 \u0648\u0648\u0635\u0641\u0647 \u0648\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0623\u0633\u0641\u0644 \u0627\u0644\u0644\u0648\u062C\u0648 (\u0641\u064A \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0628\u0633\u0651\u0637 \u0641\u0642\u0637)",id:"header_show_store_info",format:"switch",required:!1,value:!1,selected:!1,conditions:[{id:"header_layout",operation:"=",value:"lite"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0641\u0642\u0637",description:"\u0639\u0646\u062F \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u062A\u0638\u0647\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0641\u064A \u062C\u0645\u064A\u0639 \u0627\u0644\u0635\u0641\u062D\u0627\u062A",id:"header_store_info_home_only",format:"switch",required:!1,value:!0,selected:!0,conditions:[{id:"header_layout",operation:"=",value:"lite"},{id:"header_show_store_info",operation:"=",value:!0}],groups:["header"]},{id:"header_is_sticky",label:"\u062A\u062B\u0628\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0639\u0646\u062F \u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0644\u0623\u0633\u0641\u0644",description:"\u064A\u064F\u0646\u0635\u062D \u0628\u0627\u0644\u063A\u0627\u0621 \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0641\u064A \u062D\u0627\u0644\u0629 \u0648\u062C\u0648\u062F \u0639\u0646\u0627\u0635\u0631 \u0643\u062B\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0646\u0633\u062F\u0644\u0629",type:"boolean",icon:"sicon-toggle-off",format:"switch",required:!1,value:!1,selected:!1,groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0634\u0631\u064A\u0637 \u0639\u0644\u0648\u064A \u062F\u0627\u0643\u0646",description:null,id:"topnav_is_dark",format:"switch",required:!1,value:!0,selected:!1,groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0647\u0627\u0645\u0629 \u0641\u064A \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0639\u0644\u0648\u064A",description:"\u0645\u062B\u0644 \u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0628\u0648\u0637 \u060C \u0627\u0644\u0645\u062F\u0648\u0646\u0629 \u060C\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062A\u0639\u0631\u064A\u0641\u064A\u0629",id:"important_links",format:"switch",required:!1,value:!0,selected:!0,groups:["header"]},{type:"static",id:"static-line1",format:"line"},{id:"squar_photo_bg_image_size",type:"items",format:"dropdown-list",label:"\u0637\u0631\u064A\u0642\u0629 \u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0642\u0633\u0645 \u0642\u0627\u0626\u0645\u0629 \u0639\u0646\u0627\u0635\u0631 ",description:null,labelHTML:null,icon:"sicon-list",selected:[{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-654b-b978-b2807935ced9"}],options:[{label:"\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629 (Cover)",value:"cover",key:"e9c8ea8f-c5c6-234e-935-3bce269afde4"},{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-654b-b978-b2807935ced9"}],source:"Manual",required:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0648\u0636\u0639 \u0639\u0645\u0648\u062F\u064A \u0644\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0641\u064A \u0645\u0631\u0628\u0639 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",description:null,id:"vertical_fixed_products",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",id:"is_more_button_enabled",label:"\u0639\u0631\u0636 (\u0632\u0631 \u0627\u0644\u0643\u0644) \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",format:"switch"},{type:"static",id:"static-line3",format:"line"},{type:"static",format:"title",id:"static-label4",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629</h6></div>",variant:"h6",groups:["footer"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",description:null,id:"footer_is_dark",format:"switch",required:!1,value:!1,selected:!1,groups:["footer"]},{type:"static",id:"static-line5",format:"line"},{type:"static",format:"title",id:"static-label6",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C</h6></div>",variant:"h6"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0638\u0647\u0627\u0631 \u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:null,id:"product_show_breadcrumbs",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0638\u0647\u0627\u0631 \u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",description:null,id:"product_index_show_breadcrumbs",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u0641\u0639\u064A\u0644 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629 \u0627\u0644\u0645\u062D\u0633\u0646",description:null,id:"enable_add_product_toast",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:'\u0625\u0638\u0647\u0627\u0631 \u0632\u0631 "\u0623\u0639\u0644\u0645\u0646\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0641\u0631" \u0641\u064A \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C',description:"\u064A\u0638\u0647\u0631 \u0632\u0631 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u062A\u0648\u0641\u0631 \u0641\u064A \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u0646\u0641\u0630\u062A \u0643\u0645\u064A\u062A\u0647\u0627",id:"notify_when_available_in_card",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u062B\u0628\u064A\u062A \u0632\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0648\u0627\u0644\u0643\u0645\u064A\u0629 \u0623\u0633\u0641\u0644 \u0634\u0627\u0634\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",description:null,id:"sticky_add_to_cart",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C \u0641\u064A \u0644\u0648\u062D\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u064A",description:"\u062A\u0638\u0647\u0631 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0645\u0644\u062E\u0651\u0635\u0629 \u0641\u064A \u0635\u0641 \u0648\u0627\u062D\u062F \u0648\u064A\u0641\u062A\u062D\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629\u060C \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0633\u0644\u0629. \u0639\u0646\u062F \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u0638\u0647\u0631 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0643\u0627\u0645\u0644\u0629 \u0645\u0628\u0627\u0634\u0631\u0629. \u0645\u0644\u0627\u062D\u0638\u0629: \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u0644\u0647\u0627 \u062E\u064A\u0627\u0631\u0627\u0646 \u0623\u0648 \u0623\u0642\u0644 \u062A\u0639\u0631\u0636 \u062E\u064A\u0627\u0631\u0627\u062A\u0647\u0627 \u0643\u0627\u0645\u0644\u0629 \u062F\u0627\u0626\u0645\u064B\u0627\u060C \u062D\u062A\u0649 \u0639\u0646\u062F \u062A\u0641\u0639\u064A\u0644 \u0647\u0630\u0627 \u0627\u0644\u062E\u064A\u0627\u0631.",id:"product_options_collapsible",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0648\u0633\u0648\u0645",description:null,id:"show_tags",format:"switch",required:!1,value:!0,selected:!0},{id:"slider_background_size",type:"items",format:"dropdown-list",label:"\u0637\u0631\u064A\u0642\u0629 \u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0633\u0644\u064A\u062F\u0631 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C",description:null,labelHTML:null,icon:"sicon-list",selected:[{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-433b-b141-b2807935ced9"}],options:[{label:"\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629 (Cover)",value:"cover",key:"e9c8ea8f-c5c6-438e-9d45-3bce269afde4"},{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-433b-b141-b2807935ced9"}],source:"Manual",required:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0633\u0644\u064A\u062F\u0631 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u0647\u0630\u0647 \u0627\u0644\u062E\u0627\u0635\u064A\u0629 \u062A\u0645\u0643\u0646\u0643 \u0645\u0646 \u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u062A\u0633\u0647\u0644 \u0631\u0624\u064A\u0629 \u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0628\u0647\u0627",id:"imageZoom",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0634\u0639\u0627\u0631 GIRLHOOD \u0627\u0644\u0631\u0633\u0645\u064A \u0628\u0627\u0644\u0647\u064A\u062F\u0631 (\u0628\u062F\u0644 \u0634\u0639\u0627\u0631 \u0627\u0644\u0645\u062A\u062C\u0631)",id:"gh_use_official_logo",format:"switch",required:!1,value:!0,selected:!0},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635\u0648\u0635 \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u064A (\u0633\u0637\u0631 \u0644\u0643\u0644 \u0631\u0633\u0627\u0644\u0629)",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0641\u0642\u0637. \u0623\u0636\u064A\u0641\u064A \u0627\u0644\u0639\u0631\u0648\u0636 (\u0634\u062D\u0646 \u0645\u062C\u0627\u0646\u064A\u060C \u0643\u0627\u0634 \u0628\u0627\u0643\u060C \u0643\u0648\u062F \u062E\u0635\u0645) \u0628\u0639\u062F \u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0641\u0639\u0627\u0644\u064A\u062A\u0647\u0627.",id:"gh_announce_texts",format:"textarea",required:!1,value:`\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A
\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1
\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0634\u0631\u0627\u0621. \u0627\u062A\u0631\u0643\u064A\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0625\u0644\u0649 \u0623\u0646 \u062A\u062A\u0623\u0643\u062F\u064A \u0645\u0646 \u0627\u0644\u0645\u062F\u0629 \u0648\u0627\u0644\u062A\u0643\u0644\u0641\u0629.",id:"gh_product_delivery",format:"textarea",required:!1,value:`\u0627\u0644\u062A\u062C\u0647\u064A\u0632 \u062E\u0644\u0627\u0644 \u0661\u2013\u0662 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0645\u0646 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628
\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u0646 \u0662 \u0625\u0644\u0649 \u0665 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u062D\u0633\u0628 \u0627\u0644\u0645\u062F\u064A\u0646\u0629`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0634\u0631\u0627\u0621. \u0627\u0643\u062A\u0628\u064A \u0627\u0644\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0641\u0642\u0637.",id:"gh_product_returns",format:"textarea",required:!1,value:`\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u062E\u0644\u0627\u0644 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u2014 \u0645\u062C\u0627\u0646\u064A \u0648\u0646\u062A\u062D\u0645\u0651\u0644 \u0634\u062D\u0646 \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629
\u0645\u0627 \u064A\u064F\u0633\u062A\u0628\u062F\u0644: \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0641\u0635\u0651\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u0645\u062B\u0627\u0644: \u0645\u062F\u0649 \xB7 \u0628\u0637\u0627\u0642\u0627\u062A \xB7 \u062A\u0627\u0628\u064A\u060C \u0628\u062D\u0633\u0628 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0639\u0644\u064A\u0627\u064B \u0628\u0645\u062A\u062C\u0631\u0643.",id:"gh_product_payment",format:"textarea",required:!1,value:"\u0645\u062F\u0649 \xB7 \u0641\u064A\u0632\u0627 \xB7 \u0645\u0627\u0633\u062A\u0631\u0643\u0627\u0631\u062F \xB7 \u0623\u0628\u0644 \u0628\u0627\u064A \xB7 \u062A\u0627\u0628\u064A \xB7 \u062A\u0645\u0627\u0631\u0627"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0644\u0633\u0644\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629 \u0628\u062F\u0644 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629",description:"\u062A\u0641\u062A\u062D \u0639\u0646\u062F \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0648\u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0633\u0644\u0629. \u0623\u0637\u0641\u0626\u064A\u0647\u0627 \u0644\u064A\u0639\u0648\u062F \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0623\u0635\u0644\u064A.",id:"gh_cart_drawer",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0632\u0631 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0633\u0631\u064A\u0639 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",description:"\u064A\u0641\u062A\u062D \u0646\u0627\u0641\u0630\u0629 \u0628\u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u062E\u064A\u0627\u0631\u0627\u062A\u0647 \u0648\u0632\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0628\u062F\u0648\u0646 \u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0635\u0641\u062D\u0629.",id:"gh_quick_view",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-chat",label:"\u0645\u0633\u0627\u0639\u062F\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u0642 \xAB\u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631\xBB",description:"\u0632\u0631 \u0639\u0627\u0626\u0645 \u064A\u0631\u0634\u0651\u062D \u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u062D\u0633\u0628 \u0627\u0644\u0630\u0648\u0642 \u0648\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u064A\u062D\u0633\u0628 \u0627\u0644\u0645\u0642\u0627\u0633\u060C \u0648\u064A\u062C\u0627\u0648\u0628 \u0639\u0646 \u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0648\u0627\u0644\u062F\u0641\u0639.",id:"gh_assistant",format:"switch",required:!1,value:!0,selected:!0},{type:"string",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0645\u0646\u062A\u062C \xAB\u0627\u0637\u0644\u0628\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u0635\u0645\u064A\u0645\xBB (\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648)",description:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u064A\u062D\u0645\u0644 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0635\u0645\u064A\u0645. \u0625\u0646 \u062A\u064F\u0631\u0643 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0627 \u064A\u0638\u0647\u0631 \u0632\u0631 \u0627\u0644\u0637\u0644\u0628 \u0628\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648.",id:"gh_studio_product_url",format:"text",required:!1,value:"https://girlhood.sa/\u0637\u0644\u0628-\u062A\u0635\u0645\u064A\u0645-\u062E\u0627\u0635-\u0627\u0633\u062A\u0648\u062F\u064A\u0648-girlhood/p1539213511"},{type:"string",icon:"sicon-text",label:"\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0633\u0639\u0631 \u0628\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u0633\u0639\u0631 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0628\u0639\u062F \u0645\u0627 \u062A\u062D\u062F\u062F \u0623\u0633\u0639\u0627\u0631\u0627\u064B \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0633\u0644\u0629.",id:"gh_studio_price_note",format:"textarea",required:!1,value:"\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0638\u0627\u0647\u0631 (\u0661\u0660\u0660 \u20C1) \u0631\u0645\u0632\u064A\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u0629 \u0637\u0644\u0628\u0643."},{type:"string",icon:"sicon-image",label:"\u0635\u0648\u0631 \u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0628\u0627\u0644\u0641\u0633\u064A\u0641\u0633\u0627\u0621",description:"\u0633\u0637\u0631 \u0644\u0643\u0644 \u062A\u0635\u0646\u064A\u0641: \u0627\u0633\u0645 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 | \u0631\u0627\u0628\u0637 \u0627\u0644\u0635\u0648\u0631\u0629 | \u0645\u0648\u0636\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A \u0645\u062B\u0644 50% 30%). \u062A\u062A\u063A\u0644\u0651\u0628 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0628\u0633\u0644\u0629. \u0623\u0641\u0631\u063A \u0627\u0644\u062D\u0642\u0644 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0635\u0648\u0631 \u0633\u0644\u0629.",id:"gh_category_images",format:"textarea",required:!1,value:`\u0637\u0631\u062D \u0648\u0634\u064A\u0644\u0627\u062A|/categories/tarha.jpg|50% 20%
\u0646\u0642\u0627\u0628\u0627\u062A|/categories/niqab.jpg|50% 30%`}],components:[{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f01",title:{ar:"GIRLHOOD \xB7 \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0647\u064A\u0631\u0648",en:"GIRLHOOD \xB7 Hero video"},icon:"sicon-video",path:"home.gh-hero",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631 \u0641\u0648\u0642 \u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:120},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0634\u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-link",id:"video_desktop",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 (mp4)",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/media/hero-desktop.mp4",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0641\u064A\u062F\u064A\u0648 \u0645\u0624\u0642\u062A \u0645\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062C\u0631\u061B \u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0628\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A"},{type:"string",icon:"sicon-link",id:"video_mobile",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062C\u0648\u0627\u0644 (mp4)",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/media/hero-mobile.mp4",description:null},{type:"string",icon:"sicon-link",id:"poster_desktop",label:"\u0635\u0648\u0631\u0629 poster \u0644\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/media/poster-desktop.jpg",description:null},{type:"string",icon:"sicon-link",id:"poster_mobile",label:"\u0635\u0648\u0631\u0629 poster \u0644\u0644\u062C\u0648\u0627\u0644",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/media/poster-mobile.jpg",description:null}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f02",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0628\u0646\u0631\u0627\u062A",en:"GIRLHOOD \xB7 Banners"},icon:"sicon-image",path:"home.gh-banners",is_default:!0,fields:[{type:"collection",id:"banners",label:"\u0627\u0644\u0628\u0646\u0631\u0627\u062A (\u0627\u0644\u0623\u0648\u0644 \u0639\u0631\u064A\u0636 \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0623\u0635\u063A\u0631)",format:"collection",required:!1,minLength:1,maxLength:5,item_label:"\u0627\u0644\u0628\u0646\u0631\u0627\u062A (\u0627\u0644\u0623\u0648\u0644 \u0639\u0631\u064A\u0636 \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0623\u0635\u063A\u0631)",fields:[{type:"string",icon:"sicon-image",id:"banners.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"banners.image_mobile",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",format:"image",required:!1,value:null,description:null},{type:"items",icon:"sicon-link",id:"banners.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",id:"banners.alt",label:"\u0646\u0635 \u0628\u062F\u064A\u0644 \u0644\u0644\u0635\u0648\u0631\u0629",multilanguage:!0,format:"text",required:!1,value:null,maxLength:80}],value:[{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b1d.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b1m.png","banners.alt":"\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A"},{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b2m.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b2m.png","banners.alt":"\u0643\u0627\u0634 \u0628\u0627\u0643"},{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b3m.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b3m.png","banners.alt":"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f03",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",en:"GIRLHOOD \xB7 Categories"},icon:"sicon-layout-grid-rearrange",path:"home.gh-categories",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0633\u0648\u0651\u0642\u064A \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0639\u0628\u0627\u064A\u0627\u062A \u0644\u0643\u0644 \u064A\u0648\u0645 \u0645\u0646 \u0623\u064A\u0627\u0645\u0643",maxLength:100},{type:"boolean",id:"mosaic",label:"\u0639\u0631\u0636 \u0641\u0633\u064A\u0641\u0633\u0627\u0621 (\u0623\u0648\u0644 \u0664 \u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0635\u0648\u0631 \u0643\u0628\u064A\u0631\u0629) \u0628\u062F\u0644 \u0627\u0644\u062F\u0648\u0627\u0626\u0631",format:"switch",value:!0,selected:!0},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A (\u0645\u0646 \u0645\u062A\u062C\u0631\u0643)",description:"\u0627\u0644\u0623\u0641\u0636\u0644: \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062A\u0643\u0648\u0646 \u0635\u062D\u064A\u062D\u0629 \u062F\u0627\u0626\u0645\u0627\u064B. \u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u064A\u062F\u0648\u064A\u0629.",id:"categories",format:"dropdown-list",source:"categories",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"collection",id:"links",label:"\u0642\u0627\u0626\u0645\u0629 \u064A\u062F\u0648\u064A\u0629 (\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629)",format:"collection",required:!1,minLength:0,maxLength:12,item_label:"\u0642\u0627\u0626\u0645\u0629 \u064A\u062F\u0648\u064A\u0629 (\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629)",fields:[{type:"string",icon:"sicon-image",id:"links.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"links.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"links.subtitle",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"links.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f04",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A",en:"GIRLHOOD \xB7 Features"},icon:"sicon-layout-grid",path:"home.gh-features",is_default:!0,fields:[{type:"collection",id:"features",label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0663)",format:"collection",required:!1,minLength:1,maxLength:4,item_label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0663)",fields:[{type:"string",icon:"sicon-image",id:"features.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"features.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"features.description",label:"\u0627\u0644\u0648\u0635\u0641",multilanguage:!0,format:"text",required:!1,value:null,maxLength:110},{type:"string",icon:"sicon-format-text-alt",id:"features.button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"features.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[{"features.title":"\u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A","features.description":"\u0642\u0635\u0651\u0627\u062A \u064A\u0648\u0645\u064A\u0629 \u0648\u0623\u0642\u0645\u0634\u0629 \u0645\u0627 \u062A\u0643\u0631\u0645\u0634 \u2014 \u0645\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0644\u0642\u0647\u0648\u0629","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A"},{"features.title":"\u0637\u0631\u062D \u0648\u0634\u064A\u0644\u0627\u062A","features.description":"\u0637\u0631\u062D \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0645\u0634\u064A \u0645\u0639 \u0643\u0644 \u0639\u0628\u0627\u064A\u0629 \u2014 \u062E\u0641\u064A\u0641\u0629 \u0648\u0645\u0627 \u062A\u0634\u0641\u0651","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0637\u0631\u062D"},{"features.title":"\u0646\u0642\u0627\u0628\u0627\u062A","features.description":"\u0646\u0642\u0627\u0628\u0627\u062A \u0628\u062E\u0627\u0645\u0627\u062A \u0646\u0627\u0639\u0645\u0629 \u0648\u0645\u0642\u0627\u0633\u0627\u062A \u0645\u0636\u0628\u0648\u0637\u0629","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0646\u0642\u0627\u0628\u0627\u062A"}]}]},{key:"5b8bf329-8561-4a56-af68-35f07345d051",title:{ar:"GIRLHOOD \xB7 \u0639\u0644\u0651\u0627\u0642\u0629 \u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A",en:"GIRLHOOD \xB7 Abaya rail"},icon:"sicon-t-shirt",path:"home.gh-rack",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0623\u062D\u062F\u062B \u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0651\u0627\u0642\u0629",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0633\u062D\u0628\u064A \u064A\u0645\u064A\u0646 \u0648\u064A\u0633\u0627\u0631\u060C \u0648\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",maxLength:90},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",description:"\u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0639\u0631\u0636 \u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A.",id:"products",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"number",icon:"sicon-hashtag",label:"\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",id:"limit",format:"integer",required:!1,value:12},{type:"items",icon:"sicon-link",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f05",title:{ar:"GIRLHOOD \xB7 \u0648\u0635\u0644 \u062C\u062F\u064A\u062F",en:"GIRLHOOD \xB7 New arrivals"},icon:"sicon-t-shirt",path:"home.gh-new-arrivals",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0648\u0635\u0644 \u062C\u062F\u064A\u062F",maxLength:60},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",description:"\u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0639\u0631\u0636 \u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A.",id:"products",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"number",icon:"sicon-hashtag",label:"\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",id:"limit",format:"integer",required:!1,value:8},{type:"items",icon:"sicon-link",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f06",title:{ar:"GIRLHOOD \xB7 \u0634\u0631\u064A\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",en:"GIRLHOOD \xB7 Studio band"},icon:"sicon-palette",path:"home.gh-studio-band",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0633\u0637\u0631 \u0639\u0644\u0648\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD",maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"text",required:!1,value:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0623\u0631\u0633\u0644\u064A \u0637\u0644\u0628\u0643 \u2014 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u062A\u0647.",maxLength:140},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"7c1d9a52-3e0b-4b7e-9a63-6f2f0c1a8e11",title:{en:"GIRLHOOD Showcase (Athar)",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 (\u0623\u062B\u0631)"},icon:"sicon-image-carousel",path:"home.gh-showcase",is_default:!1,fields:[{type:"string",id:"title",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0642\u0633\u0645",multilanguage:!0,format:"text"},{type:"string",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text"},{type:"items",id:"products",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A (\u0663 \u0625\u0644\u0649 \u0667)",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:7,minLength:1},{type:"items",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"186b3f4f-25cf-4d3c-abca-cef7eed6f0ab",title:{en:"Enhances Animated Images",ar:" \u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 (\u0645\u062D\u0633\u0646\u0629)"},icon:"sicon-image-carousel",path:"home.enhanced-slider",image:"https://cdn.salla.network/images/themes/raed/preview-images/images-slider-enhancement.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"static-desc",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/images-slider-enhancement.png?v=1.1'></div>"},{type:"static",format:"description",id:"enhance-slider-note",value:"<div >\u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0635\u0631 \u063A\u064A\u0631 \u0645\u0646\u0627\u0633\u0628 \u0644\u0639\u0631\u0636 \u0627\u0644\u0628\u0646\u0631\u0627\u062A\u060C \u064A\u0645\u0643\u0646\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0639\u0646\u0635\u0631 <strong>\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629</strong> \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u062A\u0638\u0647\u0631 \u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631 \u0628\u0634\u0643\u0644 \u0643\u0627\u0645\u0644</div>"},{type:"boolean",icon:"sicon-layout-grid",label:"\u0639\u0631\u0636 \u062F\u0627\u062E\u0644 \u062D\u0627\u0648\u064A\u0629",description:"\u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0631\u0636 \u0628\u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0639 \u0632\u0648\u0627\u064A\u0627 \u062F\u0627\u0626\u0631\u064A\u0629\u060C \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0645\u062A\u062F\u0627\u062F\u0647 \u0639\u0644\u0649 \u0643\u0627\u0645\u0644 \u0639\u0631\u0636 \u0627\u0644\u0634\u0627\u0634\u0629.",id:"in_container",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-play",label:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u064A\u0646 \u0627\u0644\u0635\u0648\u0631",description:"\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0645\u0639\u0631\u0636 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0643\u0644 \u0628\u0636\u0639 \u062B\u0648\u0627\u0646\u064D. \u0639\u0646\u062F \u0625\u064A\u0642\u0627\u0641\u0647 \u064A\u062A\u0646\u0642\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0628\u0627\u0644\u0633\u062D\u0628.",id:"auto_play",format:"switch",required:!1,value:!0,selected:!0},{id:"slides",type:"collection",format:"collection",required:!0,minLength:1,maxLength:10,label:null,item_label:"\u0635\u0648\u0631\u0629",value:[{"slides.image":"https://cdn.salla.sa/ZrBEO/MopzhoqpTkDObcKc8Q8n77AuydanfsGXdZO7iinH.jpg","slides.title":"\u0631\u0648\u0650\u0651\u062C \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643 \u0643\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1},{"slides.image":"https://cdn.salla.sa/ZrBEO/3gOhYSaIhaHxhH2IHWxJYDl9JHwxP6dGKiZFSq4K.jpg","slides.title":"\u0634\u062C\u0651\u0639 \u0632\u0648\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 \u0639\u0631\u0648\u0636 \u062E\u0627\u0635\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1}],fields:[{type:"string",icon:"sicon-image",value:null,id:"slides.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 900\xD7600 \u0628\u0643\u0633\u0644"},{type:"string",icon:"sicon-video",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",id:"slides.video",value:null,format:"url",required:!1,placeholder:"https://www.youtube.com/watch?v=...",description:"\u0631\u0627\u0628\u0637 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0641\u064A\u062F\u064A\u0648 (MP4 \u0623\u0648 WebM) \u064A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u062E\u0644\u0641\u064A\u0629 \u0645\u062A\u062D\u0631\u0643\u0629 \u0628\u062F\u0648\u0646 \u0635\u0648\u062A. \u062A\u0628\u0642\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0638\u0627\u0647\u0631\u0629 \u062D\u062A\u0649 \u064A\u0628\u062F\u0623 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u0644\u0632\u0648\u0627\u0631 \u0627\u0644\u0630\u064A\u0646 \u0641\u0639\u0651\u0644\u0648\u0627 \u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629."},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"slides.title",value:null,required:!1,format:"text",description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062D\u062C\u0645 \u0628\u0627\u0631\u0632 \u062C\u062F\u0627\u064B\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u062A\u0623\u062B\u064A\u0631 \u062F\u062E\u0648\u0644 \u0644\u0644\u0646\u0635 \u064A\u0636\u064A\u0641 \u0644\u0645\u0633\u0629 \u062C\u0645\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0645\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631.",placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0631\u0632 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u0625\u0636\u0627\u0641\u064A",multilanguage:!0,id:"slides.description",value:null,description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062D\u062C\u0645 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u062A\u0623\u062B\u064A\u0631 \u062F\u062E\u0648\u0644 \u0644\u0644\u0646\u0635 \u064A\u0636\u064A\u0641 \u0644\u0645\u0633\u0629 \u062C\u0645\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0645\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631.",format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0625\u0636\u0627\u0641\u064A\u0629 \u0647\u0646\u0627",minLength:0,maxLength:255},{type:"string",icon:"sicon-type-square",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",multilanguage:!0,id:"slides.btnname",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0643\u0632\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0646\u0635 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0632\u0631.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u062A\u0634\u0643\u064A\u0644\u0629",minLength:0,maxLength:40},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",id:"slides.url",value:null,description:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u064A \u064A\u0646\u062A\u0642\u0644 \u0625\u0644\u064A\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631.",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0632\u0627\u0644\u0629 \u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u062A\u0645",description:null,id:"slides.without_overlay",format:"switch",required:!1,value:!1,selected:!1}]}]},{key:"7b65ae0b-e4d0-49d0-b723-7bf3547d5deb",title:{en:"Animated Images with Text",ar:"\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0639 \u0646\u0635\u0648\u0635"},icon:"sicon-image-carousel",path:"home.photos-slider-with-text",fields:[{type:"boolean",icon:"sicon-layout-grid",label:"\u0639\u0631\u0636 \u062F\u0627\u062E\u0644 \u062D\u0627\u0648\u064A\u0629",description:"\u064A\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0636\u0645\u0646 \u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0646 \u0627\u0644\u062C\u0647\u062A\u064A\u0646\u060C \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0645\u062A\u062F\u0627\u062F \u0627\u0644\u0634\u0631\u064A\u0637 \u0625\u0644\u0649 \u062D\u0627\u0641\u0629 \u0627\u0644\u0634\u0627\u0634\u0629.",id:"in_container",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-play",label:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u064A\u0646 \u0627\u0644\u0635\u0648\u0631",description:"\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0634\u0631\u064A\u0637 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0643\u0644 \u0628\u0636\u0639 \u062B\u0648\u0627\u0646\u064D\u060C \u0648\u064A\u062A\u0648\u0642\u0641 \u0623\u062B\u0646\u0627\u0621 \u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0645\u0639\u0647. \u0639\u0646\u062F \u0625\u064A\u0642\u0627\u0641\u0647 \u064A\u062A\u0646\u0642\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0628\u0627\u0644\u0633\u062D\u0628.",id:"auto_play",format:"switch",required:!1,value:!0,selected:!0},{id:"slides",type:"collection",format:"collection",required:!0,minLength:1,maxLength:10,label:null,item_label:"\u0635\u0648\u0631\u0629",value:[{"slides.image":"https://cdn.salla.sa/ZrBEO/MopzhoqpTkDObcKc8Q8n77AuydanfsGXdZO7iinH.jpg","slides.title":"\u0631\u0648\u0650\u0651\u062C \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643 \u0643\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1},{"slides.image":"https://cdn.salla.sa/ZrBEO/3gOhYSaIhaHxhH2IHWxJYDl9JHwxP6dGKiZFSq4K.jpg","slides.title":"\u0634\u062C\u0651\u0639 \u0632\u0648\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 \u0639\u0631\u0648\u0636 \u062E\u0627\u0635\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1}],fields:[{type:"string",icon:"sicon-image",value:null,id:"slides.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 1200\xD7800 \u0628\u0643\u0633\u0644"},{type:"string",icon:"sicon-video",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",id:"slides.video",value:null,format:"url",required:!1,placeholder:"https://www.youtube.com/watch?v=...",description:"\u0631\u0627\u0628\u0637 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0641\u064A\u062F\u064A\u0648 (MP4 \u0623\u0648 WebM) \u064A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u062E\u0644\u0641\u064A\u0629 \u0645\u062A\u062D\u0631\u0643\u0629 \u0628\u062F\u0648\u0646 \u0635\u0648\u062A. \u062A\u0628\u0642\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0638\u0627\u0647\u0631\u0629 \u062D\u062A\u0649 \u064A\u0628\u062F\u0623 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u0644\u0632\u0648\u0627\u0631 \u0627\u0644\u0630\u064A\u0646 \u0641\u0639\u0651\u0644\u0648\u0627 \u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629."},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"slides.title",value:null,required:!1,format:"text",description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0641\u064A \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0637 \u0628\u0627\u0631\u0632.",placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0631\u0632 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u0625\u0636\u0627\u0641\u064A",multilanguage:!0,id:"slides.description",value:null,description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0623\u0633\u0641\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u062D\u062C\u0645 \u0623\u0635\u063A\u0631.",format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0625\u0636\u0627\u0641\u064A\u0629 \u0647\u0646\u0627",minLength:0,maxLength:255},{type:"string",icon:"sicon-type-square",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",multilanguage:!0,id:"slides.btnname",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0643\u0632\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0646\u0635 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0632\u0631.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u062A\u0634\u0643\u064A\u0644\u0629",minLength:0,maxLength:40},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",id:"slides.url",value:null,description:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u064A \u064A\u0646\u062A\u0642\u0644 \u0625\u0644\u064A\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631.",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0632\u0627\u0644\u0629 \u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u062A\u0645",description:null,id:"slides.without_overlay",format:"switch",required:!1,value:!1,selected:!1}]}],is_default:!1},{key:"2b1b130b-5b37-422a-9683-e0fd367460c0",title:{en:"Quick Links",ar:"\u0631\u0648\u0627\u0628\u0637 \u0633\u0631\u064A\u0639\u0629"},icon:"sicon-layout-grid-rearrange",path:"home.main-links",image:"https://cdn.salla.network/images/themes/raed/main-links-with-bg.jpg?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/main-links-with-bg.jpg?v=1.1'></div>",conditions:[{id:"merge_with_top_component",operation:"=",value:!0}]},{type:"static",format:"description",id:"without-bg",value:"<div ><h6 >\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0639\u0646\u0635\u0631</h6><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/main-links.png?v=1.1'></div>",conditions:[{id:"merge_with_top_component",operation:"=",value:!1}]},{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,id:"title",value:null,required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0647\u0646\u0627...",minLength:0,maxLength:100},{type:"boolean",icon:"sicon-toggle-off",label:"\u062F\u0645\u062C \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642",description:null,id:"merge_with_top_component",format:"switch",required:!1,value:!1,selected:!1},{type:"static",format:"description",id:"static-desc",value:"<small >* \u0625\u0632\u0627\u062D\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0639\u0646\u0635\u0631 \u0648\u0645\u062D\u062A\u0648\u064A\u0627\u062A\u0647 \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642\u060C \u0648\u062C\u0639\u0644\u0647\u0645\u0627 \u064A\u0638\u0647\u0631\u0627\u0646 \u0643\u0639\u0646\u0635\u0631 \u0648\u0627\u062D\u062F \u0645\u062A\u0646\u0627\u0633\u0642\u060C \u064A\u0643\u0648\u0646 \u0630\u0627 \u0641\u0627\u0626\u062F\u0629 \u0641\u064A \u062D\u0627\u0644\u0629 \u0643\u0627\u0646 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642 \u0647\u0648 (\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u062D\u0633\u0646\u0629). </small>"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0623\u0633\u0647\u0645 \u0627\u0644\u062A\u062D\u0631\u0643",description:null,id:"show_controls",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",description:"\u064A\u0645\u0643\u0646\u0643 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0628\u062F\u0644 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062E\u0627\u0635\u0629\u060C \u0645\u0639 \u0627\u0645\u0643\u0627\u0646\u064A\u0629 \u0639\u0631\u0636 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631",id:"show_cats",format:"switch",required:!1,value:!1,selected:!1},{id:"categories",type:"items",format:"dropdown-list",label:"\u062D\u062F\u062F \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",labelHTML:null,icon:"sicon-keyboard_arrow_down",selected:[],options:[],source:"categories",multichoice:!0,searchable:!0,required:!1,conditions:[{id:"show_cats",operation:"=",value:!0}]},{id:"links",type:"collection",format:"collection",required:!0,minLength:3,maxLength:100,item_label:"\u0631\u0627\u0628\u0637",value:[{"links.icon":"sicon-packed-box","links.title":"\u0645\u0646\u062A\u062C \u062C\u0627\u0647\u0632","links.url__type":"offers_link"},{"links.icon":"sicon-fabric-swatch","links.title":"\u062E\u062F\u0645\u0629 \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628","links.url__type":"offers_link"},{"links.icon":"sicon-cake","links.title":"\u0623\u0643\u0644 \u0648\u0645\u0634\u0631\u0648\u0628\u0627\u062A","links.url__type":"offers_link"},{"links.icon":"sicon-game-controller-alt","links.title":"\u0645\u0646\u062A\u062C \u0631\u0642\u0645\u064A","links.url__type":"offers_link"},{"links.icon":"sicon-barcode-scan","links.title":"\u0628\u0637\u0627\u0642\u0629 \u0631\u0642\u0645\u064A\u0629","links.url__type":"offers_link"},{"links.icon":"sicon-inbox-full","links.title":"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A","links.url__type":"offers_link"},{"links.icon":"sicon-calendar-date","links.title":"\u062D\u062C\u0648\u0632\u0627\u062A","links.url__type":"offers_link"}],fields:[{type:"string",icon:"sicon-format-text-alt",label:"\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0631\u0627\u0628\u0637",id:"links.icon",value:"sicon-store2",required:!1,format:"icon",class:"form--inline",description:"\u062A\u0638\u0647\u0631 \u0639\u0646\u062F \u0639\u062F\u0645 \u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0631\u0629 \u0644\u0644\u0631\u0627\u0628\u0637"},{type:"string",icon:"sicon-image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0631\u0627\u0628\u0637",id:"links.image",value:null,required:!1,format:"image",placeholder:null,description:"\u062A\u0638\u0647\u0631 \u0628\u062F\u0644 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629 \u0648\u062A\u0645\u0644\u0623 \u0627\u0644\u062F\u0627\u0626\u0631\u0629. \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 200\xD7200 \u0628\u0643\u0633\u0644 (\u0635\u0648\u0631\u0629 \u0645\u0631\u0628\u0639\u0629)"},{type:"string",icon:"sicon-format-text-alt",multilanguage:!0,id:"links.title",value:null,required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0644\u0644\u0631\u0627\u0628\u0637 \u0647\u0646\u0627...",minLength:2,maxLength:80},{type:"items",icon:"sicon-link",label:"\u0627\u0644\u0631\u0627\u0628\u0637",id:"links.url",value:null,description:null,required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],conditions:[{id:"show_cats",operation:"=",value:!1}]}]},{key:"6a73e723-1357-43a3-ac70-de94a15280ef",title:{en:"Featured products",ar:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0645\u064A\u0632\u0629"},icon:"sicon-list-play",path:"home.featured-products",image:"https://cdn.salla.network/images/themes/legacy-blocks/products_without_special_product.png",fields:[{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"}]}],is_default:!1},{key:"5534e3c8-4c3c-480c-b547-d2f74d50f39e",title:{en:"Special offer + products",ar:"\u0639\u0631\u0636 \u062E\u0627\u0635 + \u0645\u0646\u062A\u062C\u0627\u062A"},icon:"sicon-discount-calculator",path:"home.featured-products-special-offer",image:"https://cdn.salla.network/images/themes/legacy-blocks/special_offer_with_products.png",fields:[{id:"main_product_title",icon:"sicon-type-square",type:"string",label:"\u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0631\u0626\u064A\u0633\u064A",value:"",format:"text",required:!0,maxLength:100,minLength:1,description:"",placeholder:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",multilanguage:!0},{id:"main_product",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0645\u0646\u062A\u062C \u0639\u0644\u064A\u0647 \u0639\u0631\u0636 \u062A\u062E\u0641\u064A\u0636",format:"dropdown-list",source:"products",options:[],selected:[],searchable:!0,description:"\u0641\u064A \u062D\u0627\u0644 \u0625\u062E\u062A\u064A\u0627\u0631 \u0645\u0646\u062A\u062C\u060C \u0633\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0628\u0634\u0643\u0644 \u0628\u0627\u0631\u0632 \u0648\u0628\u062C\u0648\u0627\u0631\u0647 \u0628\u0637\u0627\u0642\u0627\u062A \u0644\u0623\u0631\u0628\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A"},{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"}]}],is_default:!1},{key:"88cd8243-20fb-43df-be65-6a8bee601ea8",title:{en:"Featured product + products",ar:"\u0645\u0646\u062A\u062C \u0645\u0645\u064A\u0632 + \u0645\u0646\u062A\u062C\u0627\u062A"},icon:"sicon-star2",path:"home.featured-products-special-product",image:"https://cdn.salla.network/images/themes/legacy-blocks/products_with_special_product.png",fields:[{id:"static-desc",type:"static",format:"description",value:`
\u064A\u0641\u0636\u0644 \u0625\u0636\u0627\u0641\u0629 \u0645\u062C\u0645\u0648\u0639\u062A\u0627\u0646 (\u062A\u0628\u0648\u064A\u0628\u0627\u0646) \u0645\u0646 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0639\u0631\u0636 \u0647\u0630\u0647
`},{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null,"items.special_product":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"},{id:"items.special_product",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0645\u0646\u062A\u062C \u0645\u0645\u064A\u0632",format:"dropdown-list",source:"products",options:[],selected:[],searchable:!0,description:"\u0641\u064A \u062D\u0627\u0644 \u0625\u062E\u062A\u064A\u0627\u0631 \u0645\u0646\u062A\u062C\u060C \u0633\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0628\u0634\u0643\u0644 \u0628\u0627\u0631\u0632 \u0648\u0628\u062C\u0648\u0627\u0631\u0647 \u0628\u0637\u0627\u0642\u0627\u062A \u0644\u062B\u0644\u0627\u062B\u0629 \u0645\u0646\u062A\u062C\u0627\u062A"}]}],is_default:!1},{key:"9a758d20-2ce4-4782-91fe-c04466464588",title:{en:"Animated products with a background",ar:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0639 \u062E\u0644\u0641\u064A\u0629"},icon:"sicon-list-play",path:"home.slider-products-with-header",image:"https://cdn.salla.network/images/themes/raed/preview-images/slider-products-with-bg.png?v=1.1",fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/slider-products-with-bg.png?v=1.1'></div>"},{type:"string",icon:"sicon-image",value:"https://cdn.salla.sa/form-builder/D7bG3pgSit43TheOejBOZV7LIfG1y1Cj0hWLmgIh.jpg",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062E\u0644\u0641\u064A\u0629",id:"background",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 1233\xD7500 \u0628\u0643\u0633\u0644",settings:{height:580,width:1400}},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"title",value:null,required:!1,format:"text",description:null,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:"80"},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u062A\u0648\u0636\u064A\u062D\u064A",multilanguage:!0,id:"description",value:null,description:null,format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0648\u0635\u0641 \u0644\u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0647\u0646\u0627...",minLength:0,maxLength:"256"},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A",id:"products",format:"dropdown-list",description:null,selected:[],options:[],required:!0,multichoice:!0,source:"products",searchable:!0,maxLength:8,minLength:1,value:[]},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",id:"display_all_url",value:[],description:"\u0639\u0646\u062F \u0625\u062E\u062A\u064A\u0627\u0631 \u0631\u0627\u0628\u0637 \u0641\u0627\u0631\u063A \u0633\u064A\u062A\u0645 \u0625\u062E\u0641\u0627\u0621 \u0632\u0631 '\u0639\u0631\u0636 \u0627\u0644\u0643\u0644'",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],is_default:!1},{key:"b89edc4a-ce0b-468f-8323-2da48147bb32",title:{en:"Enhanced square images",ar:"\u0635\u0648\u0631 \u0645\u0631\u0628\u0639\u0629 (\u0645\u062D\u0633\u0646\u0629)"},icon:"sicon-image",path:"home.enhanced-square-banners",image:"https://cdn.salla.network/images/themes/raed/preview-images/square-images.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/square-images.png?v=1.1'></div>"},{type:"static",format:"description",id:"banners-note",value:"<div style='background-color:#f5f5f5;border-radius:8px;padding:12px 16px;margin-bottom:16px;color:#333;font-size:14px;line-height:1.6;direction:inherit;text-align:inherit;'><strong style='color:#e53e3e;'>\u062A\u0646\u0628\u064A\u0647:</strong> \u064A\u062A\u0645 \u0627\u0642\u062A\u0635\u0627\u0635 \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 \u0627\u0644\u0623\u0637\u0631\u0627\u0641 \u0644\u062A\u0646\u0627\u0633\u0628 \u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0627\u062A\u060C \u0644\u0630\u0627 \u064A\u064F\u0631\u062C\u0649 \u0645\u0631\u0627\u0639\u0627\u0629 \u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0627\u0644\u0645\u0642\u062A\u0635\u0651\u0629 \u0637\u0648\u0644\u0627\u064B \u0648\u0639\u0631\u0636\u0627\u064B \u0639\u0646\u062F \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u062A\u0638\u0647\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629 \u0642\u062F\u0631 \u0627\u0644\u0625\u0645\u0643\u0627\u0646.</div>"},{id:"banners",type:"collection",format:"collection",required:!0,minLength:1,maxLength:5,label:"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0635\u0648\u0631",item_label:"\u0635\u0648\u0631\u0629",value:[{"banners.image":"https://cdn.salla.sa/mQgZlG/pzOCEw10wCfXeVSpKnL0Ifd1O9ZkTfnZ17RkE14R.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"}],fields:[{type:"string",icon:"sicon-image",value:null,label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",id:"banners.image",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 640\xD7427 \u0628\u0643\u0633\u0644",settings:{height:427,width:640}},{type:"items",icon:"sicon-link",label:"\u0627\u0644\u0631\u0627\u0628\u0637",id:"banners.url",value:null,description:null,required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"banners.title",value:null,required:!1,format:"text",description:"\u0646\u0635 \u064A\u062A\u0645 \u0625\u0636\u0627\u0641\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0646\u0645\u0637 \u062E\u0637 \u0643\u0628\u064A\u0631",placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0646\u0635 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u062A\u0648\u0636\u064A\u062D\u064A",multilanguage:!0,id:"banners.description",value:null,description:"\u0646\u0635 \u064A\u062A\u0645 \u0625\u0636\u0627\u0641\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0637 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",format:"textarea",required:!1,placeholder:"Your text here",minLength:0,maxLength:255}]}]},{key:"25f6cf26-a53f-4954-9b32-739b311b32c7",title:{en:"Brands",ar:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},icon:"sicon-award-ribbon",path:"home.brands",image:"https://cdn.salla.network/images/themes/raed/preview-images/brands.png?v=1.1",fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/brands.png?v=1.1'></div>"},{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,id:"title",required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0647\u0646\u0627...",minLength:0,maxLength:200,value:"\u062A\u0635\u0641\u062D \u0645\u0646 \u062E\u0644\u0627\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",id:"brands",format:"dropdown-list",description:null,selected:[],options:[],required:!0,multichoice:!0,searchable:!0,source:"brands"}],is_default:!1},{key:"541cc423-90c7-4230-8a33-a0342cfde4ad",title:{en:"Custom testimonials",ar:"\u0622\u0631\u0627\u0621 \u0639\u0645\u0644\u0627\u0621 \u0645\u062E\u0635\u0635\u0629"},icon:"sicon-chat-bubbles",path:"home.custom-testimonials",image:"https://cdn.salla.network/images/themes/raed/preview-images/custom-testimonials.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"static-desc",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/custom-testimonials.png?v=1.1'></div>"},{id:"items",key:"0473eb46-c7f5-44c5-bd6f-b1fe716a5e64",type:"collection",format:"collection",label:"\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",description:null,labelHTML:null,item_label:"\u0627\u0644\u062A\u0642\u064A\u064A\u0645",icon:"sicon-list-add",value:[{"items.name":"\u0646\u062F\u0649 \u0627\u0644\u062D\u0633\u064A\u0646\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_female.png","items.stars":5,"items.text":"\u0648\u0635\u0644\u062A\u0646\u064A \u0627\u0644\u064A\u0648\u0645  \u0648\u0637\u0644\u0639\u062A \u062C\u0645\u064A\u0644\u0629 \u0645\u062A\u062D\u0645\u0633\u0629 \u0623\u062C\u0631\u0628\u0647\u0627 \u2764\uFE0F"},{"items.name":"\u062E\u0627\u0644\u062F \u0627\u0644\u0623\u062D\u0645\u062F","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0627\u0634\u062A\u0631\u064A\u062A \u0645\u0646 \u0647\u0646\u0627 \u0644\u0639\u064A\u0627\u0644\u064A \u0648\u0635\u0631\u0627\u062D\u0629 \u0634\u0626 \u0644\u0627 \u064A\u0639\u0644\u0649 \u0639\u0644\u064A\u0647 \u{1F44F}"},{"items.name":"\u062E\u0627\u0644\u062F \u0627\u0644\u0645\u0633\u0639\u0648\u062F\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0631\u0647\u064A\u0628\u064A\u0646 \u064A\u0641\u0643\u0648\u0646 \u0623\u0632\u0645\u0629. \u{1F44C}"},{"items.name":"\u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0627\u0644\u064A\u0627\u0645\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0623\u062D\u0628 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u062C\u0631 \u0648\u062A\u0639\u0627\u0645\u0644\u0647\u0645 \u0627\u0644\u0631\u0627\u0642\u064A \u0645\u0639 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u2764\uFE0F"}],fields:[{id:"items.name",key:"04e34d04-d1c3-4b75-b1d6-4e5b4ed22623",type:"string",format:"text",label:"\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644",description:null,labelHTML:null,placeholder:"\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644",icon:"sicon-format-text-alt",value:null,multilanguage:!1,required:!1},{id:"items.avatar",key:"9ae4a6cc-7d20-4ae9-8bc0-33b2452502ca",type:"string",format:"image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0639\u0645\u064A\u0644",description:"\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 68*68 \u0628\u0643\u0633\u0644",labelHTML:null,placeholder:"e.g. https://hostname.com/image.png",icon:"sicon-image",value:null,required:!0},{id:"items.stars",type:"number",format:"integer",label:"\u0639\u062F\u062F \u0627\u0644\u0646\u062C\u0648\u0645",description:null,key:"f0caf793-88f8-4178-b1cc-a7ace5c09ff6",labelHTML:"\u0645\u0646 1 \u0625\u0644\u0649 5",placeholder:"\u0627\u0644\u0642\u064A\u0645\u0629",icon:"sicon-pencil-ruler",value:5,required:!1,minimum:1,maximum:5},{id:"items.text",key:"0d474cc4-39f6-4495-8e24-a8eb10d4bbab",type:"string",format:"textarea",label:"\u0646\u0635 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",description:null,labelHTML:null,placeholder:"\u0646\u0635 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",icon:"sicon-format-text-alt",value:null,multilanguage:!0,required:!1}],required:!1,minLength:1,maxLength:30}]},{key:"f3372a16-2ec0-4345-b03f-867f443f628e",title:{en:"Blog",ar:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629"},icon:"sicon-journal-pencil",path:"home.blog",fields:[{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"title",value:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0623\u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0626\u0647.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0644\u0645\u062F\u0648\u0646\u0629",minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,id:"description",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0628\u062E\u0637 \u0623\u0635\u063A\u0631. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0626\u0647.",placeholder:"\u0645\u062B\u0627\u0644: \u062A\u0635\u0641\u062D \u0623\u062D\u062F\u062B \u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u062F\u0648\u0646\u0629",minLength:0,maxLength:200},{type:"string",icon:"sicon-color-palette",label:"\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629",id:"background_color",format:"color",required:!1,value:"#f9fafb",description:"\u0644\u0648\u0646 \u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0639\u0646\u0635\u0631 \u062E\u0644\u0641 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A. \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u0641\u0627\u062A\u062D \u0647\u0648 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A."},{type:"items",icon:"sicon-journal-pencil",label:"\u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u062F\u0648\u0646\u0629",id:"posts",format:"dropdown-list",description:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0639\u0646\u0635\u0631\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0644\u0643\u0644 \u0645\u0642\u0627\u0644\u0629 \u0635\u0648\u0631\u062A\u0647\u0627 \u0648\u0639\u0646\u0648\u0627\u0646\u0647\u0627 \u0648\u0646\u0628\u0630\u0629 \u0639\u0646\u0647\u0627 \u0648\u062A\u0627\u0631\u064A\u062E \u0646\u0634\u0631\u0647\u0627 \u0648\u0643\u0627\u062A\u0628\u0647\u0627.",selected:[],options:[],required:!0,multichoice:!0,source:"blog_articles",searchable:!0,minLength:1,maxLength:10}],is_default:!1},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f16",title:{ar:"GIRLHOOD \xB7 \u0634\u0631\u064A\u0637 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A",en:"GIRLHOOD \xB7 Trust strip"},icon:"sicon-layout-grid",path:"home.gh-trust",is_default:!0,fields:[{type:"collection",id:"items",label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0664 \u0623\u0639\u0645\u062F\u0629)",format:"collection",required:!1,minLength:0,maxLength:6,item_label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0664 \u0623\u0639\u0645\u062F\u0629)",fields:[{type:"string",icon:"sicon-format-text-alt",id:"items.icon",label:"\u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629: shipping \u0623\u0648 exchange \u0623\u0648 quality \u0623\u0648 support \u0623\u0648 cashback \u0623\u0648 gift",multilanguage:!0,format:"text",required:!1,value:"shipping",maxLength:20},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"items.text",label:"\u0627\u0644\u0648\u0635\u0641",multilanguage:!0,format:"text",required:!1,value:null,maxLength:80}],value:[{"items.icon":"shipping","items.title":"\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A","items.text":"\u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1"},{"items.icon":"exchange","items.title":"\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0633\u0647\u0644","items.text":"\u062E\u0644\u0627\u0644 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645"},{"items.icon":"cashback","items.title":"\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A","items.text":"\u0639\u0644\u0649 \u0637\u0644\u0628\u0643 \u0627\u0644\u062C\u0627\u064A"},{"items.icon":"support","items.title":"\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621","items.text":"\u0639\u0628\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f17",title:{ar:"GIRLHOOD \xB7 \u062A\u0635\u0641\u062D\u064A \u062D\u0633\u0628 \u0627\u0644\u0642\u0645\u0627\u0634",en:"GIRLHOOD \xB7 Fabrics"},icon:"sicon-layers",path:"home.gh-fabrics",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0635\u0641\u062D\u064A \u062D\u0633\u0628 \u0627\u0644\u0642\u0645\u0627\u0634",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u062E\u0627\u0645\u0627\u062A \u0628\u0625\u062D\u0633\u0627\u0633 \u0645\u062E\u062A\u0644\u0641\u2026 \u0634\u0648\u0641\u064A \u0648\u0634 \u064A\u0646\u0627\u0633\u0628\u0643",maxLength:120},{type:"collection",id:"items",label:"\u0627\u0644\u0623\u0642\u0645\u0634\u0629 (\u0635\u0648\u0631\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 + \u0627\u0633\u0645\u061B \u0628\u0644\u0627 \u0631\u0627\u0628\u0637 \u064A\u0641\u062A\u062D \u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645)",format:"collection",required:!1,minLength:0,maxLength:12,item_label:"\u0627\u0644\u0623\u0642\u0645\u0634\u0629 (\u0635\u0648\u0631\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 + \u0627\u0633\u0645)",fields:[{type:"string",icon:"sicon-image",id:"items.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0627\u0644\u0627\u0633\u0645",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"items.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/lace.jpg","items.title":"\u062F\u0627\u0646\u062A\u064A\u0644"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/satin.jpg","items.title":"\u0633\u0627\u062A\u0627\u0646"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/crepe.jpg","items.title":"\u0643\u0631\u064A\u0628"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/embroidery.jpg","items.title":"\u062A\u0637\u0631\u064A\u0632"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/marble.jpg","items.title":"\u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/silver-dots.jpg","items.title":"\u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f18",title:{ar:"GIRLHOOD \xB7 \u0628\u0646\u0631 \u0628\u0646\u0635",en:"GIRLHOOD \xB7 Banner with text"},icon:"sicon-image",path:"home.gh-banner-text",is_default:!1,fields:[{type:"string",icon:"sicon-image",id:"image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"image_mobile",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:220},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f19",title:{ar:"GIRLHOOD \xB7 \u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0645\u0642\u0627\u0633",en:"GIRLHOOD \xB7 Size calculator"},icon:"sicon-ruler",path:"home.gh-size-calc",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0628\u064A \u0637\u0648\u0644\u0643 \u0648\u0646\u0642\u062A\u0631\u062D \u0644\u0643 \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628",maxLength:120}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f20",title:{ar:"GIRLHOOD \xB7 \u0631\u064A\u0644\u0632",en:"GIRLHOOD \xB7 Reels"},icon:"sicon-video",path:"home.gh-reels",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"GIRLHOOD \u0631\u064A\u0644\u0632",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0644\u0642\u0637\u0627\u062A \u0642\u0635\u064A\u0631\u0629 \u062A\u0639\u0643\u0633 \u062C\u0645\u0627\u0644 \u0639\u0628\u0627\u064A\u0627\u062A\u0646\u0627",maxLength:120},{type:"collection",id:"items",label:"\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A (\u0639\u0645\u0648\u062F\u064A\u0629 \u0669:\u0661\u0666) \u2014 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0631\u064A\u0644\u0632 \u0645\u0624\u0642\u062A\u0629 \u0645\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A\u061B \u0627\u0633\u062A\u0628\u062F\u0644\u0647\u0627 \u0628\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A\u0643",format:"collection",required:!1,minLength:0,maxLength:10,item_label:"\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A (\u0639\u0645\u0648\u062F\u064A\u0629)",fields:[{type:"string",icon:"sicon-link",id:"items.video",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 (mp4)",format:"url",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"items.poster",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0648\u0635\u0641 \u0642\u0635\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60}],value:[{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-1.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-1.jpg","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A \u0628\u0627\u0644\u062F\u0627\u0646\u062A\u064A\u0644"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-2.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-2.jpg","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0631\u062E\u0627\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0623\u0643\u0645\u0627\u0645 \u0627\u0644\u0631\u064A\u0634"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-3.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-3.jpg","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0648\u0634\u0627\u062D \u0627\u0644\u0631\u0645\u0627\u062F\u064A"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-4.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-4.jpg","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0643\u0633\u0631\u0629 \u0627\u0644\u0645\u0648\u0631\u0651\u062F\u0629"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-5.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-5.jpg","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0623\u0637\u0631\u0627\u0641 \u0627\u0644\u0643\u0631\u064A\u0645\u064A\u0629"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f21",title:{ar:"GIRLHOOD \xB7 \u0635\u0648\u0631\u0629 \u0648\u0646\u0635",en:"GIRLHOOD \xB7 Photo + text"},icon:"sicon-image",path:"home.gh-photo-text",is_default:!1,fields:[{type:"string",icon:"sicon-image",id:"image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:300},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0648\u0644",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0648\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",id:"button2_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 \u0627\u0644\u062B\u0627\u0646\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button2_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u0627\u0644\u062B\u0627\u0646\u064A",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",id:"reverse",label:"\u0639\u0643\u0633 \u0627\u0644\u062A\u0631\u062A\u064A\u0628 (\u0627\u0644\u0635\u0648\u0631\u0629 \u064A\u0633\u0627\u0631)",format:"switch",value:!1,selected:!1}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f22",title:{ar:"GIRLHOOD \xB7 \u0639\u0631\u0636 \u0628\u0639\u062F\u0651\u0627\u062F",en:"GIRLHOOD \xB7 Countdown offer"},icon:"sicon-alarm-clock",path:"home.gh-countdown",is_default:!1,fields:[{type:"string",icon:"sicon-format-text-alt",id:"badge",label:"\u0634\u0627\u0631\u0629 \u0635\u063A\u064A\u0631\u0629",multilanguage:!0,format:"text",required:!1,value:"\u0639\u0631\u0636 \u0644\u0645\u062F\u0629 \u0645\u062D\u062F\u0648\u062F\u0629",maxLength:30},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:160},{type:"string",icon:"sicon-format-text-alt",id:"end_at",label:"\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621 (\u0645\u062B\u0644 2026-12-31T23:59:00+03:00)",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f23",title:{ar:"GIRLHOOD \xB7 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",en:"GIRLHOOD \xB7 Instagram grid"},icon:"sicon-image",path:"home.gh-instagram",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0634\u0641\u064A \u0623\u062D\u062F\u062B \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0627\u062A",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0627\u0628\u0639\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645",maxLength:80},{type:"string",icon:"sicon-link",id:"profile_url",label:"\u0631\u0627\u0628\u0637 \u062D\u0633\u0627\u0628 \u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645",format:"url",required:!1,value:"https://www.instagram.com/girlhoodksa",description:"\u0631\u0627\u0628\u0637 \u062D\u0633\u0627\u0628\u0643 \u0628\u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645 (\u064A\u0638\u0647\u0631 @\u0627\u0644\u0627\u0633\u0645 \u062A\u062D\u062A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0635\u0648\u0631 \u062D\u0633\u0627\u0628\u0643)."},{type:"collection",id:"items",label:"\u0627\u0644\u0635\u0648\u0631 (\u0666 \u0623\u0648 \u0669) \u2014 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0635\u0648\u0631 \u0645\u0646\u062A\u062C\u0627\u062A\u0646\u0627\u061B \u0627\u0633\u062A\u0628\u062F\u0644\u0647\u0627 \u0628\u0644\u0642\u0637\u0627\u062A \u062D\u0633\u0627\u0628\u0643",format:"collection",required:!1,minLength:0,maxLength:9,item_label:"\u0627\u0644\u0635\u0648\u0631 (\u0666 \u0623\u0648 \u0669)",fields:[{type:"string",icon:"sicon-image",id:"items.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-link",id:"items.url",label:"\u0631\u0627\u0628\u0637 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",format:"url",required:!1,value:null,description:null}],value:[{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/01.jpg"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/02.jpg"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/05.jpg"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/06.jpg"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/07.jpg"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/photos/09b.jpg"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f24",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C",en:"GIRLHOOD \xB7 Search by product number"},icon:"sicon-search",path:"home.gh-product-search",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"placeholder",label:"\u0646\u0635 \u0627\u0644\u062D\u0642\u0644",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0628\u064A \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062B\u0644 GH-VL-09",maxLength:60}]}],support_url:"https://girlhood.sa",description:{ar:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0643\u0628\u064A\u0631\u0629 \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u064A\u0627 \u0644\u062F\u0639\u0645 \u062A\u062C\u0627\u0631\u062A\u0643 \u0648\u062A\u0642\u062F\u064A\u0645 \u062A\u062C\u0631\u0628\u0629 \u062A\u0633\u0648\u0642 \u0645\u062B\u064A\u0631\u0629 \u0644\u0639\u0645\u0644\u0627\u0626\u0643",en:"A wide range of features to support your business and provide an exciting shopping experience for your customers"}};var wa=K(Kt());var a0=K(Kt(),1),i_="https://zaidaqapsa-stack.github.io/girlhood-media",l_=/^\/(media|reels|photos|banners|fabrics|categories)\//;function n_(t){return l_.test(t)?i_+t:t}function rd(t){return typeof t=="string"?n_(t):Array.isArray(t)?t.map(rd):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([e,a])=>[e,rd(a)])):t}function Ee(t){return(0,a0.useMemo)(()=>rd(t),[t])}var r0=K(vt()),r_={"/fitting-room":"#gh-fitting","/atelier":"#gh-atelier","/studio":"#gh-studio"},i0=t=>{let e=String(t||"/").replace(/^\/(ar|en)(?=\/)/,"");return r_[e]||e},ne=({to:t,children:e,...a})=>(0,r0.jsx)("a",{href:i0(t),...a,children:e}),Bs=()=>t=>location.assign(i0(t)),Ri=()=>({theme:{settings:{gh_quick_view:!1,...window.GH_SETTINGS||{}}}}),Sa=()=>({format:t=>{var e,a;return`${Number((a=(e=t&&t.amount)!=null?e:t)!=null?a:0).toLocaleString("ar-SA",{maximumFractionDigits:2})} \u20C1`}}),o_={"gh.showcase.choose":"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0648\u0623\u0636\u064A\u0641\u064A","gh.showcase.details":"\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0642\u0637\u0639\u0629","gh.showcase.zoom":"\u062A\u0643\u0628\u064A\u0631"},l0=()=>({t:(t,e)=>o_[t]||(typeof e=="string"?e:t)}),od=()=>null,Ys="gh:quickview";var n0=()=>window.salla,s_=({source:t="latest",sourceValue:e,perPage:a=24}={})=>({queryKey:["gh-list",t,e!=null?e:null,a],queryFn:async()=>{let i=Array.isArray(e)?e.length>0:!!e;return{items:(await n0().product.fetch({source:i?t:"latest",...i?{source_value:e}:{},limit:Math.min(a,30)})).data||[]}}}),u_=t=>({queryKey:["gh-detail",String(t)],queryFn:async()=>(await n0().product.getDetails(t,["images","options"])).data}),ta={queries:{list:s_,detail:u_}};var Te=K(vt()),o0=(0,wa.memo)(function({data:e}){var f;let a=Ee(e),i=(0,wa.useRef)(null),l=a.video_desktop||"https://zaidaqapsa-stack.github.io/girlhood-media/media/hero-desktop.mp4",n=a.video_mobile||"https://zaidaqapsa-stack.github.io/girlhood-media/media/hero-mobile.mp4",r=a.poster_desktop||"https://zaidaqapsa-stack.github.io/girlhood-media/media/poster-desktop.jpg",o=a.poster_mobile||"https://zaidaqapsa-stack.github.io/girlhood-media/media/poster-mobile.jpg",s=(f=a.title)!=null?f:"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A",[u,g]=(0,wa.useState)(null),b=(0,wa.useRef)(!1);return(0,wa.useEffect)(()=>{if(b.current=window.matchMedia("(prefers-reduced-motion: reduce)").matches,b.current)return;let d=window.matchMedia("(max-width: 767px)"),w=()=>g(d.matches?n:l);return w(),d.addEventListener("change",w),()=>d.removeEventListener("change",w)},[l,n]),(0,wa.useEffect)(()=>{let d=i.current;!d||!u||(d.load(),d.play().catch(()=>{}))},[u]),(0,Te.jsx)("section",{className:"gh-hero","aria-label":s,"data-testid":"gh-hero",children:(0,Te.jsxs)("div",{className:"gh-hero__frame",children:[(0,Te.jsxs)("picture",{className:"gh-hero__fallback",children:[(0,Te.jsx)("source",{media:"(max-width: 767px)",srcSet:o}),(0,Te.jsx)("img",{src:r,alt:"",decoding:"async",fetchPriority:"high"})]}),u&&(0,Te.jsx)("video",{ref:i,className:"gh-hero__video",src:u,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"auto",poster:r,"aria-hidden":"true"}),(0,Te.jsx)("div",{className:"gh-hero__veil"}),(0,Te.jsxs)("div",{className:"gh-hero__copy",children:[a.eyebrow&&(0,Te.jsx)("p",{className:"gh-hero__eyebrow",children:a.eyebrow}),(0,Te.jsx)("h2",{className:"gh-hero__title",children:s}),a.subtitle&&(0,Te.jsx)("p",{className:"gh-hero__sub",children:a.subtitle}),a.button_text&&a.button_url&&(0,Te.jsx)(ne,{to:a.button_url,className:"gh-btn gh-btn--light",children:a.button_text})]})]})})});var ka=K(Kt());function s0(t){let e=typeof t=="string"?Number(t.trim()):t;return typeof e=="number"&&Number.isInteger(e)&&e>0?e:void 0}var qt=K(vt()),c_="1539213511",p_=6,u0=(0,ka.memo)(function({data:e}){var E,M,A,C,j,Rt,J,Zt,At;let{format:a}=Sa(),i=Bs(),{theme:l}=Ri(),n=l==null?void 0:l.settings,r=(E=/\/?p?(\d{6,})/.exec((n==null?void 0:n.gh_studio_product_url)||c_))==null?void 0:E[1],o=(A=s0((M=e.limit)!=null?M:12))!=null?A:12,s=(j=(C=e.products)==null?void 0:C.source)!=null?j:"latest",{data:u}=He(ta.queries.list({source:s,sourceValue:(Rt=e.products)==null?void 0:Rt.source_value,perPage:o+1})),g=((J=u==null?void 0:u.items)!=null?J:[]).filter(G=>{var F;return String(G.id)!==r&&((F=G.image)==null?void 0:F.url)}).slice(0,o),[b,f]=(0,ka.useState)(null),d=g.some(G=>String(G.id)===b)?b:g.length?String(g[Math.min(1,g.length-1)].id):null,w=(0,ka.useRef)(null),z=(0,ka.useRef)(null),N=(0,ka.useRef)(!1);if((0,ka.useEffect)(()=>{let G=w.current,F=G==null?void 0:G.querySelector('[data-active="true"]');if(!G||!F||typeof G.scrollBy!="function")return;let Et=window.setTimeout(()=>{let be=F.getBoundingClientRect(),Lt=G.getBoundingClientRect();G.scrollBy({left:be.left+be.width/2-(Lt.left+Lt.width/2),behavior:"smooth"})},320);return()=>window.clearTimeout(Et)},[d]),!g.length)return null;let p=G=>{f(G)},c=G=>{let F=g.findIndex(Et=>String(Et.id)===d);p(String(g[(F+G+g.length)%g.length].id))},m=(G,F)=>{(n==null?void 0:n.gh_quick_view)===!1?i(F):document.dispatchEvent(new CustomEvent(Ys,{detail:{id:G}}))},y=G=>{N.current=!1,!(G.pointerType!=="mouse"||!w.current)&&(z.current={x:G.clientX,left:w.current.scrollLeft,moved:!1})},v=G=>{let F=z.current;if(!F||!w.current)return;let Et=G.clientX-F.x;Math.abs(Et)>p_&&(F.moved=!0),F.moved&&(w.current.scrollLeft=F.left-Et)},T=()=>{var G;N.current=!!((G=z.current)!=null&&G.moved),z.current=null};return(0,qt.jsxs)("section",{className:"gh-rack","data-testid":"gh-rack",children:[(0,qt.jsxs)("header",{className:"gh-rack__head container",children:[(0,qt.jsx)("h2",{children:(Zt=e.title)!=null?Zt:"\u0623\u062D\u062F\u062B \u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0651\u0627\u0642\u0629"}),(0,qt.jsx)("p",{children:(At=e.subtitle)!=null?At:"\u0627\u0633\u062D\u0628\u064A \u064A\u0645\u064A\u0646 \u0648\u064A\u0633\u0627\u0631\u060C \u0648\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629"})]}),(0,qt.jsxs)("div",{className:"gh-rack__wrap",children:[(0,qt.jsx)("button",{type:"button",className:"gh-rack__arrow gh-rack__arrow--prev",onClick:()=>c(-1),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",children:"\u203A"}),(0,qt.jsx)("div",{className:"gh-rack__rail",ref:w,onPointerDown:y,onPointerMove:v,onPointerUp:T,onPointerLeave:T,children:(0,qt.jsx)("div",{className:"gh-rack__track",children:g.map(G=>{var Vt,ue;let F=String(G.id),Et=F===d,Lt=!!G.is_on_sale&&(Vt=G.sale_price)!=null?Vt:G.price;return(0,qt.jsxs)("button",{type:"button",className:"gh-rack__item","data-active":Et,"aria-label":Et?`${G.name} \u2014 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0642\u0627\u0633`:G.name,onClick:()=>{N.current||(Et?m(F,G.url):p(F))},children:[(0,qt.jsx)("svg",{className:"gh-rack__hanger",viewBox:"0 0 60 34","aria-hidden":"true",children:(0,qt.jsx)("path",{d:"M30 14 C30 9 37 10 36 5 C35 0 25 1 25 6 M30 14 L4 30 Q2 33 6 33 L54 33 Q58 33 56 30 Z",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,qt.jsx)("span",{className:"gh-rack__piece",children:(0,qt.jsx)("img",{src:(ue=G.image)==null?void 0:ue.url,alt:"",loading:"lazy",draggable:!1})}),(0,qt.jsx)("span",{className:"gh-rack__tag",children:a(Lt!=null?Lt:0)}),(0,qt.jsxs)("span",{className:"gh-rack__info",children:[(0,qt.jsx)("strong",{children:G.name}),(0,qt.jsx)("em",{children:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633"})]})]},F)})})}),(0,qt.jsx)("button",{type:"button",className:"gh-rack__arrow gh-rack__arrow--next",onClick:()=>c(1),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",children:"\u2039"})]}),e.display_all_url&&(0,qt.jsx)("p",{className:"gh-rack__all",children:(0,qt.jsx)(ne,{to:e.display_all_url,className:"gh-btn gh-btn--ghost",children:"\u0639\u0631\u0636 \u0627\u0644\u0643\u0644"})})]})});var c0=K(Kt());var oa=K(vt()),d_=["https://zaidaqapsa-stack.github.io/girlhood-media/photos/09.jpg","https://zaidaqapsa-stack.github.io/girlhood-media/photos/09b.jpg","https://zaidaqapsa-stack.github.io/girlhood-media/photos/09c.jpg"],p0=(0,c0.memo)(function({data:e}){var l,n,r,o;let a=Ee(e),i=((l=a.images)!=null&&l.length?a.images:d_).slice(0,3);return(0,oa.jsx)("section",{className:"gh-studio-band","data-testid":"gh-studio-band",children:(0,oa.jsxs)("div",{className:"container gh-studio-band__inner",children:[(0,oa.jsxs)("div",{className:"gh-studio-band__copy",children:[(0,oa.jsx)("p",{className:"gh-eyebrow",children:(n=a.eyebrow)!=null?n:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD"}),(0,oa.jsx)("h2",{children:(r=a.title)!=null?r:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627"}),(0,oa.jsx)("p",{children:(o=a.text)!=null?o:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0623\u0631\u0633\u0644\u064A \u0637\u0644\u0628\u0643 \u2014 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u062A\u0647."}),a.button_text&&(0,oa.jsx)(ne,{to:a.button_url||"/studio",className:"gh-btn gh-btn--solid",children:a.button_text})]}),(0,oa.jsx)("div",{className:"gh-studio-band__photos",children:i.map((s,u)=>(0,oa.jsx)("img",{src:s,alt:"",loading:"lazy",decoding:"async"},`${s}-${u}`))})]})})});var Ct=K(Kt());var Li=[[150,155,"\u0665\u0662"],[156,160,"\u0665\u0664"],[161,165,"\u0665\u0666"],[166,170,"\u0665\u0668"]],Xs=Li[0][0],Zs=Li[Li.length-1][1],f_=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function Mn(t){let e=Math.round(Number(f_(t.trim())));if(!t.trim()||!Number.isFinite(e))return{state:"empty"};let a=Li.find(([i,l])=>e>=i&&e<=l);return a?{state:"hit",height:e,size:a[2],from:a[0],to:a[1]}:{state:"out",height:e}}var d0=K(Kt(),1),Vr=K(vt(),1),h_="\u20C1";function g_(){return(0,Vr.jsx)("i",{className:"sicon-sar gh-sar",role:"img","aria-label":"\u0631\u064A\u0627\u0644"})}function bl(t){let e=t.split(h_);return e.length===1?t:e.map((a,i)=>(0,Vr.jsxs)(d0.Fragment,{children:[a,i<e.length-1&&(0,Vr.jsx)(g_,{})]},i))}var k=K(vt()),Vs=t=>typeof t=="string"&&t.trim()!=="";function Ks({to:t,children:e,kind:a="solid"}){return Vs(t)?(0,k.jsx)(ne,{to:t,className:`gh-btn gh-btn--${a}`,children:e}):null}function Kr({eyebrow:t,title:e,subtitle:a,light:i}){return!e&&!a&&!t?null:(0,k.jsxs)("header",{className:`gh-sec-head${i?" gh-sec-head--light":""}`,children:[t&&(0,k.jsx)("p",{className:"gh-eyebrow",children:t}),e&&(0,k.jsx)("h2",{children:e}),a&&(0,k.jsx)("p",{className:"gh-sec-head__sub",children:a})]})}var f0={shipping:(0,k.jsx)("path",{d:"M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4z"}),exchange:(0,k.jsx)("path",{d:"M4 9a8 8 0 0114-3l2 2M20 5v4h-4M20 15a8 8 0 01-14 3l-2-2M4 19v-4h4"}),quality:(0,k.jsx)("path",{d:"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4"}),support:(0,k.jsx)("path",{d:"M4 13v-1a8 8 0 0116 0v1M4 13a2 2 0 002 2h1v-4H6a2 2 0 00-2 2zm16 0a2 2 0 01-2 2h-1v-4h1a2 2 0 012 2zM17 17c0 2-2 3-5 3"}),cashback:(0,k.jsx)("path",{d:"M6 18L18 6M8 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm8 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"}),gift:(0,k.jsx)("path",{d:"M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C10 3 6 4 8 7M12 7c2-4 6-3 4 0"})},h0=(0,Ct.memo)(function({data:e}){var l;let i=((l=Ee(e).items)!=null?l:[]).filter(n=>n.title);return i.length?(0,k.jsx)("section",{className:"gh-trust","data-testid":"gh-trust",children:(0,k.jsx)("div",{className:"container gh-trust__grid",children:i.map((n,r)=>{var o,s;return(0,k.jsxs)("div",{className:"gh-trust__item",children:[(0,k.jsx)("svg",{viewBox:"0 0 24 24",width:"30",height:"30",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(s=f0[(o=n.icon)!=null?o:""])!=null?s:f0.quality}),(0,k.jsx)("h3",{children:n.title}),n.text&&(0,k.jsx)("p",{children:bl(n.text)})]},r)})})}):null}),g0=(0,Ct.memo)(function({data:e}){var r;let a=Ee(e),i=((r=a.items)!=null?r:[]).filter(o=>o.image&&o.title),l=(0,Ct.useRef)(null);if(!i.length)return null;let n=o=>{var s;return(s=l.current)==null?void 0:s.scrollBy({left:o*l.current.clientWidth*.7,behavior:"smooth"})};return(0,k.jsx)("section",{className:"gh-fabrics","data-testid":"gh-fabrics",children:(0,k.jsxs)("div",{className:"container",children:[(0,k.jsx)(Kr,{title:a.title,subtitle:a.subtitle}),(0,k.jsxs)("div",{className:"gh-fabrics__wrap",children:[(0,k.jsx)("button",{type:"button",className:"gh-arrow gh-arrow--prev","aria-label":"\u0627\u0644\u0633\u0627\u0628\u0642",onClick:()=>n(-1),children:"\u203A"}),(0,k.jsx)("div",{className:"gh-fabrics__rail",ref:l,children:i.map((o,s)=>{var g;let u=(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("img",{src:o.image,alt:"",loading:"lazy",decoding:"async"}),(0,k.jsx)("span",{children:o.title})]});return(0,k.jsx)(ne,{to:Vs(o.url)?o.url:`/search?q=${encodeURIComponent((g=o.title)!=null?g:"")}`,className:"gh-fabric",children:u},s)})}),(0,k.jsx)("button",{type:"button",className:"gh-arrow gh-arrow--next","aria-label":"\u0627\u0644\u062A\u0627\u0644\u064A",onClick:()=>n(1),children:"\u2039"})]})]})})}),S4=(0,Ct.memo)(function({data:e}){let a=Ee(e);if(!a.title&&!a.image)return null;let i=a.image_mobile||a.image;return(0,k.jsxs)("section",{className:"gh-bannertext","data-testid":"gh-banner-text",children:[a.image&&(0,k.jsxs)("picture",{children:[i&&(0,k.jsx)("source",{media:"(max-width: 767px)",srcSet:i}),(0,k.jsx)("img",{src:a.image,alt:"",loading:"lazy",decoding:"async"})]}),(0,k.jsx)("div",{className:"gh-bannertext__veil"}),(0,k.jsxs)("div",{className:"gh-bannertext__copy",children:[a.eyebrow&&(0,k.jsx)("p",{className:"gh-eyebrow",children:a.eyebrow}),a.title&&(0,k.jsx)("h2",{children:a.title}),a.text&&(0,k.jsx)("p",{children:a.text}),a.button_text&&(0,k.jsx)(Ks,{to:a.button_url,kind:"light",children:a.button_text})]})]})}),m0=(0,Ct.memo)(function({data:e}){var u,g;let a=Ee(e),[i,l]=(0,Ct.useState)(""),[n,r]=(0,Ct.useState)(""),o=Mn(n),s=b=>{b.preventDefault(),r(i)};return(0,k.jsx)("section",{className:"gh-sizecalc","data-testid":"gh-size-calc",children:(0,k.jsxs)("div",{className:"container",children:[(0,k.jsx)(Kr,{light:!0,title:(u=a.title)!=null?u:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A",subtitle:(g=a.subtitle)!=null?g:"\u0627\u0643\u062A\u0628\u064A \u0637\u0648\u0644\u0643 \u0648\u0646\u0642\u062A\u0631\u062D \u0644\u0643 \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628"}),(0,k.jsxs)("form",{className:"gh-sizecalc__card",onSubmit:s,children:[(0,k.jsxs)("div",{className:"gh-sizecalc__row",children:[(0,k.jsx)("label",{htmlFor:"gh-home-height",className:"sr-only",children:"\u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0646\u062A\u064A\u0645\u062A\u0631"}),(0,k.jsx)("input",{id:"gh-home-height",inputMode:"numeric",value:i,onChange:b=>l(b.target.value),placeholder:"\u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0645"}),(0,k.jsx)("button",{type:"submit",className:"gh-btn gh-btn--solid",children:"\u0627\u062D\u0633\u0628\u064A \u0627\u0644\u0645\u0642\u0627\u0633"})]}),(0,k.jsxs)("p",{className:"gh-sizecalc__hint",children:["\u0645\u0642\u0627\u0633\u0627\u062A\u0646\u0627 \u062A\u063A\u0637\u064A \u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u0645\u0646 ",Xs," \u0625\u0644\u0649 ",Zs," \u0633\u0645."]}),(0,k.jsx)("p",{className:"gh-sizecalc__hint",children:(0,k.jsx)(ne,{to:"/fitting-room",children:"\u0623\u0648 \u062C\u0631\u0651\u0628\u064A \u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633 \u2190"})}),o.state==="hit"&&(0,k.jsxs)("div",{className:"gh-sizecalc__result",role:"status",children:[(0,k.jsxs)("strong",{children:["\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0643: ",o.size]}),(0,k.jsxs)("span",{children:["\u0644\u0644\u0623\u0637\u0648\u0627\u0644 ",o.from,"\u2013",o.to," \u0633\u0645"]}),(0,k.jsx)("button",{type:"button",onClick:()=>{r(""),l("")},children:"\u0627\u062D\u0633\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629"})]}),o.state==="out"&&(0,k.jsxs)("div",{className:"gh-sizecalc__result",role:"status",children:[(0,k.jsx)("strong",{children:"\u0637\u0648\u0644\u0643 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644"}),(0,k.jsx)("span",{children:"\u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0648\u0646\u0633\u0627\u0639\u062F\u0643 \u0628\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0642\u0627\u0633."})]})]})]})})}),b0=(0,Ct.memo)(function({data:e}){var r;let a=Ee(e),i=((r=a.items)!=null?r:[]).filter(o=>o.video&&o.poster),[l,n]=(0,Ct.useState)(null);return(0,Ct.useEffect)(()=>{if(!l)return;let o=s=>s.key==="Escape"&&n(null);return document.addEventListener("keydown",o),()=>document.removeEventListener("keydown",o)},[l]),i.length?(0,k.jsxs)("section",{className:"gh-reels","data-testid":"gh-reels",children:[(0,k.jsx)("div",{className:"container",children:(0,k.jsx)(Kr,{title:a.title,subtitle:a.subtitle})}),(0,k.jsx)("div",{className:"gh-reels__rail",children:i.map((o,s)=>(0,k.jsxs)("button",{type:"button",className:"gh-reel",onClick:()=>{var u;return n((u=o.video)!=null?u:null)},"aria-label":o.title||"\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648",children:[(0,k.jsx)("img",{src:o.poster,alt:"",loading:"lazy",decoding:"async"}),(0,k.jsx)("i",{"aria-hidden":"true",children:"\u25B6"})]},s))}),l&&(0,k.jsxs)("div",{className:"gh-lightbox",role:"dialog","aria-modal":"true",onClick:()=>n(null),children:[(0,k.jsx)("button",{type:"button",className:"gh-lightbox__close","aria-label":"\u0625\u063A\u0644\u0627\u0642",onClick:()=>n(null),children:"\xD7"}),(0,k.jsx)("video",{src:l,controls:!0,autoPlay:!0,playsInline:!0,onClick:o=>o.stopPropagation()})]})]}):null}),w4=(0,Ct.memo)(function({data:e}){let a=Ee(e);return!a.image&&!a.title?null:(0,k.jsxs)("section",{className:`gh-phototext${a.reverse?" gh-phototext--reverse":""}`,"data-testid":"gh-photo-text",children:[(0,k.jsxs)("div",{className:"gh-phototext__copy",children:[a.eyebrow&&(0,k.jsx)("p",{className:"gh-eyebrow",children:a.eyebrow}),a.title&&(0,k.jsx)("h2",{children:a.title}),a.text&&(0,k.jsx)("p",{children:a.text}),(0,k.jsxs)("div",{className:"gh-phototext__actions",children:[a.button_text&&(0,k.jsx)(Ks,{to:a.button_url,children:a.button_text}),a.button2_text&&(0,k.jsx)(Ks,{to:a.button2_url,kind:"ghost",children:a.button2_text})]})]}),a.image&&(0,k.jsx)("div",{className:"gh-phototext__media",children:(0,k.jsx)("img",{src:a.image,alt:"",loading:"lazy",decoding:"async"})})]})}),m_=t=>String(t).padStart(2,"0"),k4=(0,Ct.memo)(function({data:e}){let a=Ee(e),i=a.end_at?new Date(a.end_at).getTime():NaN,[l,n]=(0,Ct.useState)(null);if((0,Ct.useEffect)(()=>{if(!Number.isFinite(i))return;let s=()=>n(i-Date.now());s();let u=setInterval(s,1e3);return()=>clearInterval(u)},[i]),!Number.isFinite(i)||l===null||l<=0||!a.title)return null;let r=Math.floor(l/1e3),o=[["\u064A\u0648\u0645",Math.floor(r/86400)],["\u0633\u0627\u0639\u0629",Math.floor(r%86400/3600)],["\u062F\u0642\u064A\u0642\u0629",Math.floor(r%3600/60)],["\u062B\u0627\u0646\u064A\u0629",r%60]];return(0,k.jsx)("section",{className:"gh-countdown","data-testid":"gh-countdown",children:(0,k.jsxs)("div",{className:"container",children:[a.badge&&(0,k.jsx)("span",{className:"gh-countdown__badge",children:a.badge}),(0,k.jsx)("h2",{children:a.title}),a.text&&(0,k.jsx)("p",{children:a.text}),(0,k.jsx)("div",{className:"gh-countdown__timer","aria-label":"\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A",children:o.map(([s,u])=>(0,k.jsxs)("div",{children:[(0,k.jsx)("b",{children:m_(u)}),(0,k.jsx)("small",{children:s})]},s))}),a.button_text&&(0,k.jsx)(Ks,{to:a.button_url,kind:"light",children:a.button_text})]})})}),y0=(0,Ct.memo)(function({data:e}){var n;let a=Ee(e),i=((n=a.items)!=null?n:[]).filter(r=>r.image);if(!i.length)return null;let l=Vs(a.profile_url)?a.profile_url.replace(/[?#].*$/,"").replace(/\/+$/,"").split("/").pop():"";return(0,k.jsxs)("section",{className:"gh-insta","data-testid":"gh-instagram",children:[(0,k.jsxs)("div",{className:"container",children:[(0,k.jsx)(Kr,{title:a.title,subtitle:a.subtitle}),l&&(0,k.jsx)("p",{className:"gh-insta__handle",children:(0,k.jsxs)("a",{dir:"ltr",href:a.profile_url,target:"_blank",rel:"noopener noreferrer",children:["@",l]})})]}),(0,k.jsx)("div",{className:"gh-insta__grid",children:i.map((r,o)=>{var u;let s=(0,k.jsx)("img",{src:r.image,alt:"",loading:"lazy",decoding:"async"});return Vs((u=r.url)!=null?u:a.profile_url)?(0,k.jsx)("a",{href:r.url||a.profile_url,target:"_blank",rel:"noopener noreferrer",children:s},o):(0,k.jsx)("div",{children:s},o)})})]})}),z4=(0,Ct.memo)(function({data:e}){var o,s;let a=Ee(e),i=Bs(),[l,n]=(0,Ct.useState)(""),r=u=>{u.preventDefault(),l.trim()&&i(`/search?q=${encodeURIComponent(l.trim())}`)};return(0,k.jsx)("section",{className:"gh-psearch","data-testid":"gh-product-search",children:(0,k.jsxs)("div",{className:"container",children:[(0,k.jsx)(Kr,{light:!0,title:(o=a.title)!=null?o:"\u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,k.jsxs)("form",{className:"gh-psearch__form",onSubmit:r,role:"search",children:[(0,k.jsx)("input",{value:l,onChange:u=>n(u.target.value),placeholder:(s=a.placeholder)!=null?s:"\u0627\u0643\u062A\u0628\u064A \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062B\u0644 GH-VL-09","aria-label":"\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,k.jsx)("button",{type:"submit","aria-label":"\u0628\u062D\u062B",children:"\u2315"})]})]})})});var re=K(Kt());var X={black:{name:"\u0623\u0633\u0648\u062F",hex:"#1c1a22"},navy:{name:"\u0643\u062D\u0644\u064A",hex:"#26335a"},olive:{name:"\u0632\u064A\u062A\u064A",hex:"#454d3a"},brown:{name:"\u0628\u0646\u064A",hex:"#5a4034"},grey:{name:"\u0631\u0645\u0627\u062F\u064A",hex:"#7b7882"},cream:{name:"\u0643\u0631\u064A\u0645\u064A",hex:"#e8dcc6"},plum:{name:"\u0639\u0646\u0627\u0628\u064A",hex:"#5b2a47"},rose:{name:"\u0648\u0631\u062F\u064A",hex:"#e7b5c0"},sand:{name:"\u0631\u0645\u0644\u064A",hex:"#cdb89a"}},b_=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");function v0(t,e,a,i){let n=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cbc6eb"/><stop offset="1" stop-color="#fffec0"/></linearGradient></defs>
    <rect width="600" height="800" fill="url(#g)"/>
    <circle cx="300" cy="105" r="42" fill="#e9c9a8"/>
    ${t==="abaya"?`<path d="M300 150 C 250 160 215 200 205 260 L 150 560 C 145 640 160 700 170 760 L 430 760 C 440 700 455 640 450 560 L 395 260 C 385 200 350 160 300 150 Z" fill="${e.hex}"/>
         <path d="M215 250 L 120 520 C 112 548 140 556 150 530 L 235 330 Z M385 250 L 480 520 C 488 548 460 556 450 530 L 365 330 Z" fill="${e.hex}" opacity=".92"/>
         ${i?'<path d="M300 170 L 300 750" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><circle cx="300" cy="300" r="6" fill="#fff" fill-opacity=".5"/><circle cx="300" cy="380" r="6" fill="#fff" fill-opacity=".5"/>':""}`:`<path d="M300 140 C 220 140 170 210 175 320 C 180 440 215 560 240 700 L 360 700 C 385 560 420 440 425 320 C 430 210 380 140 300 140 Z" fill="${e.hex}"/>
         ${i?'<path d="M185 330 C 250 380 350 380 415 330" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/>':""}`}
    <text x="300" y="60" font-family="Tajawal,Arial,sans-serif" font-size="30" font-weight="700" fill="#664d8f" text-anchor="middle">${b_(a)}</text>
  </svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}function Bt(t,e,a,i,l,n){let r=i.flatMap(o=>[{url:v0(e,o,a,0),alt:o.name},{url:v0(e,o,a,1),alt:`${o.name} - \u062A\u0641\u0627\u0635\u064A\u0644`}]);return{id:`demo-${t}`,name:a,url:"#",kind:e,image:{url:r[0].url,alt:a},images:r,options:[{type:"color",name:"\u0627\u0644\u0644\u0648\u0646",details:i.map((o,s)=>({name:o.name,color:o.hex,is_out:e==="abaya"&&t%7===0&&s===i.length-1}))}],is_on_sale:!!n,price:n!=null?n:l,sale_price:n,regular_price:n?l:void 0,status:"sale"}}var _0=[Bt(1,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0643\u064A\u064A",[X.navy,X.black,X.brown],299,259),Bt(2,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0631\u0645\u0627\u0644",[X.olive,X.sand],329),Bt(3,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0639\u0648\u062F",[X.brown,X.black],349),Bt(4,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0644\u064A\u0644",[X.navy,X.plum],289),Bt(5,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0638\u0641\u064A\u0631\u0629",[X.black,X.grey],369),Bt(6,"abaya","\u0639\u0628\u0627\u064A\u0629 \u063A\u064A\u0645",[X.grey,X.cream],309),Bt(7,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0648\u0631\u062F",[X.plum,X.rose,X.black],339,299),Bt(8,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0633\u062F\u0631",[X.olive,X.black],319),Bt(9,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0644\u0624\u0644\u0624",[X.cream,X.sand],359),Bt(10,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0646\u062F\u0649",[X.rose,X.grey],279),Bt(11,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0639\u0646\u0628\u0631",[X.brown,X.sand,X.black],389),Bt(12,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0633\u062D\u0627\u0628",[X.navy,X.grey],269,239),Bt(13,"scarf","\u0637\u0631\u062D\u0629 \u0634\u064A\u0641\u0648\u0646",[X.cream,X.rose,X.black],79),Bt(14,"scarf","\u0637\u0631\u062D\u0629 \u062D\u0631\u064A\u0631",[X.sand,X.plum],129,99),Bt(15,"scarf","\u0637\u0631\u062D\u0629 \u062C\u064A\u0631\u0633\u064A",[X.black,X.grey,X.navy],59),Bt(16,"scarf","\u0637\u0631\u062D\u0629 \u0643\u062A\u0627\u0646",[X.cream,X.olive],89),Bt(17,"scarf","\u0637\u0631\u062D\u0629 \u0644\u0627\u0641\u0646\u062F\u0631",[X.rose,X.grey],69),Bt(18,"scarf","\u0637\u0631\u062D\u0629 \u0645\u0637\u0631\u0651\u0632\u0629",[X.black,X.cream],149),Bt(19,"scarf","\u0637\u0631\u062D\u0629 \u0633\u0627\u062A\u0627\u0646",[X.plum,X.navy,X.sand],119),Bt(20,"scarf","\u0637\u0631\u062D\u0629 \u0642\u0637\u0646",[X.grey,X.brown],55)];var Y=K(vt()),y_=/^#[0-9a-f]{3,8}$/i;function v_(t){var a,i;let e=(a=t==null?void 0:t.options)==null?void 0:a.find(l=>l.type==="color");return((i=e==null?void 0:e.details)!=null?i:[]).map(l=>{var n;return{name:(n=l.name)!=null?n:"",hex:l.color&&y_.test(l.color)?l.color:"#cccccc",out:!!l.is_out}})}function __(t){var e,a,i;return(e=t==null?void 0:t.images)!=null&&e.length?t.images:(a=t==null?void 0:t.image)!=null&&a.url?[{url:t.image.url,alt:(i=t.image.alt)!=null?i:""}]:[]}var x_="1539213511",sd="50% 36%",ud=(0,re.memo)(function({data:e}){var Ge,je,q,Q,Ut,ea,Hi,Fa,Qe;let{t:a}=l0(),{format:i}=Sa(),l=!1,{data:n}=He({...ta.queries.list({source:(je=(Ge=e.products)==null?void 0:Ge.source)!=null?je:"latest",sourceValue:(q=e.products)==null?void 0:q.source_value,perPage:12}),enabled:!l}),[r,o]=(0,re.useState)("all"),s=(0,re.useMemo)(()=>{var H;return l?_0:((H=n==null?void 0:n.items)!=null?H:[]).filter(st=>String(st.id)!==x_)},[l,n]),u=(0,re.useMemo)(()=>l&&r!=="all"?s.filter(H=>H.kind===r):s,[s,l,r]),[g,b]=(0,re.useState)(0),[f,d]=(0,re.useState)(null),[w,z]=(0,re.useState)(0),[N,p]=(0,re.useState)("look"),[c,m]=(0,re.useState)(sd),y=N==="detail",v=(0,re.useRef)(null),T=u[g],{data:E}=He({...ta.queries.detail(String((Q=T==null?void 0:T.id)!=null?Q:"")),enabled:!l&&!!(T!=null&&T.id)}),M=l?T:E!=null?E:T;if((0,re.useEffect)(()=>{d(null),z(0),p("look"),m(sd)},[g,r]),(0,re.useEffect)(()=>{b(0)},[r]),!u.length||!T)return null;let A=__(M),C=v_(M),j=f!==null?(Ut=C[f])==null?void 0:Ut.name:"",Rt=j?A.find(H=>H.alt&&H.alt.startsWith(j)):void 0,J=(Qe=(Hi=(ea=Rt!=null?Rt:A[w])!=null?ea:A[0])==null?void 0:Hi.url)!=null?Qe:(Fa=T.image)==null?void 0:Fa.url,Zt=Array.from({length:Math.min(6,u.length-1)},(H,st)=>{let S=(g+1+st)%u.length;return{p:u[S],i:S}}),At=Math.ceil(Zt.length/2),G=Zt.slice(0,At),F=Zt.slice(At),Et=!!(M!=null&&M.status)&&M.status!=="sale",be=H=>{var st,S,_;return H.is_on_sale?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("strong",{children:i((st=H.sale_price)!=null?st:0)}),(0,Y.jsx)("del",{children:i((S=H.regular_price)!=null?S:0)})]}):(0,Y.jsx)("strong",{children:i((_=H.price)!=null?_:0)})},Lt=H=>b((H+u.length)%u.length),Vt=H=>{if(!y||!v.current)return;let st=v.current.getBoundingClientRect(),S="touches"in H?H.touches[0]:H;m(`${(S.clientX-st.left)/st.width*100}% ${(S.clientY-st.top)/st.height*100}%`)},ue=H=>{var st;return(0,Y.jsxs)("button",{type:"button",className:"gh-sc__card",onClick:()=>Lt(H.i),"aria-label":H.p.name,children:[(0,Y.jsxs)("span",{className:"gh-sc__card-img",children:[(0,Y.jsx)("img",{src:(st=H.p.image)==null?void 0:st.url,alt:H.p.name,loading:"lazy"}),(0,Y.jsx)("span",{className:"gh-sc__try","aria-hidden":"true",children:"\u062C\u0631\u0651\u0628\u064A\u0647\u0627"})]}),(0,Y.jsx)("span",{className:"gh-sc__card-name",children:H.p.name}),(0,Y.jsx)("span",{className:"gh-sc__card-price",children:be(H.p)})]},H.p.id)},ye=[{id:"all",label:a("gh.showcase.tab_all","\u0627\u0644\u0643\u0644")},{id:"abaya",label:a("gh.showcase.tab_abaya","\u0639\u0628\u0627\u064A\u0627\u062A")},{id:"scarf",label:a("gh.showcase.tab_scarf","\u0637\u0631\u062D")}];return(0,Y.jsxs)("div",{className:"gh-showcase container",children:[(e.title||l)&&(0,Y.jsxs)("div",{className:"gh-sc__head",children:[e.title&&(0,Y.jsx)("h2",{children:e.title}),e.subtitle&&(0,Y.jsx)("p",{children:e.subtitle}),l&&(0,Y.jsx)("div",{className:"gh-sc__tabs",role:"tablist",children:ye.map(H=>(0,Y.jsx)("button",{type:"button",role:"tab","aria-selected":r===H.id,className:r===H.id?"is-active":"",onClick:()=>o(H.id),children:H.label},H.id))})]}),(0,Y.jsx)("div",{className:"gh-sc__views",role:"group","aria-label":"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0639\u0631\u0636",children:[["look","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],["angles","\u0627\u0644\u0632\u0648\u0627\u064A\u0627"],["detail","\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"]].filter(([H])=>H!=="angles"||A.length>1).map(([H,st])=>(0,Y.jsx)("button",{type:"button","aria-pressed":N===H,className:N===H?"is-active":"",onClick:()=>{p(H),m(sd),H==="angles"&&(d(null),z(S=>(S+1)%A.length))},children:st},H))}),(0,Y.jsxs)("div",{className:"gh-sc__stage",children:[(0,Y.jsx)("div",{className:"gh-sc__rail gh-sc__rail--start",children:G.map(ue)}),(0,Y.jsxs)("div",{className:"gh-sc__center",children:[(0,Y.jsxs)("figure",{ref:v,className:`gh-sc__hero${y?" is-zoomed":""}`,onMouseMove:Vt,onTouchMove:Vt,children:[(0,Y.jsx)("img",{className:"gh-sc__main",src:J,alt:T.name,style:{transformOrigin:c}},J),(0,Y.jsx)("button",{type:"button",className:"gh-sc__zoom",onClick:()=>p(y?"look":"detail"),"aria-label":a("gh.showcase.zoom","Zoom"),"aria-pressed":y,children:(0,Y.jsx)("i",{className:"sicon-zoom-in"})}),u.length>1&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("button",{type:"button",className:"gh-sc__nav gh-sc__nav--prev",onClick:()=>Lt(g-1),"aria-label":"Previous",children:(0,Y.jsx)("i",{className:"sicon-keyboard_arrow_right"})}),(0,Y.jsx)("button",{type:"button",className:"gh-sc__nav gh-sc__nav--next",onClick:()=>Lt(g+1),"aria-label":"Next",children:(0,Y.jsx)("i",{className:"sicon-keyboard_arrow_left"})})]})]}),A.length>1&&N!=="detail"&&(0,Y.jsx)("div",{className:`gh-sc__thumbs${N==="angles"?" is-large":""}`,children:A.slice(0,6).map((H,st)=>(0,Y.jsx)("button",{type:"button",className:st===w&&!Rt?"is-active":"",onClick:()=>{d(null),z(st)},children:(0,Y.jsx)("img",{src:H.url,alt:"",loading:"lazy"})},`${H.url.slice(-24)}-${st}`))}),(0,Y.jsxs)("div",{className:"gh-sc__bar",children:[(0,Y.jsxs)("div",{className:"gh-sc__meta",children:[(0,Y.jsx)(ne,{to:l?"/":T.url,className:"gh-sc__name",children:T.name}),(0,Y.jsx)("div",{className:"gh-sc__price",children:be(M!=null?M:T)})]}),C.length>0&&(0,Y.jsx)("div",{className:"gh-sc__swatches",children:C.map((H,st)=>(0,Y.jsx)("button",{type:"button",title:H.name,"aria-label":H.name,className:`gh-sc__sw${st===f?" is-active":""}${H.out?" is-out":""}`,style:{"--c":H.hex},onClick:()=>d(st)},`${H.name}-${st}`))}),(0,Y.jsx)("div",{className:"gh-sc__cta",children:(0,Y.jsx)(ne,{to:l?"/":T.url,className:"gh-btn gh-btn--solid",children:Et?a("gh.showcase.details","View details"):a("gh.showcase.choose","Choose size & add")})})]})]}),(0,Y.jsx)("div",{className:"gh-sc__rail gh-sc__rail--end",children:F.map(ue)})]})]})});var me=K(Kt());var Dn=Li.map(([,,t])=>t),S0={height:160,shoulder:38,chest:92,waist:76,hips:100,heel:0},cd={height:[145,180],shoulder:[32,50],chest:[75,140],waist:[60,130],hips:[80,150]},w0=[{value:0,label:"\u0628\u062F\u0648\u0646 \u0643\u0639\u0628"},{value:3,label:"\u0643\u0639\u0628 \u0663 \u0633\u0645"},{value:7,label:"\u0643\u0639\u0628 \u0667 \u0633\u0645"}];function k0({height:t,heel:e}){let a=Mn(String(t+e));return a.state==="hit"?a.size:null}function z0(t,e){let a=Dn.indexOf(t),i=e?Dn.indexOf(e):-1;if(a<0||i<0)return{state:"unknown",steps:0,label:"\u0637\u0648\u0644\u0643 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644 \u2014 \u0646\u0623\u0643\u062F \u0627\u0644\u0645\u0642\u0627\u0633 \u0645\u0639\u0643"};let l=a-i;return l<0?{state:"short",steps:l,label:"\u0623\u0642\u0635\u0631 \u0645\u0646 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u2014 \u064A\u0628\u0627\u0646 \u0627\u0644\u062D\u0630\u0627\u0621 \u0623\u0643\u062B\u0631"}:l>0?{state:"long",steps:l,label:"\u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u2014 \u0645\u0645\u0643\u0646 \u062A\u0644\u0627\u0645\u0633 \u0627\u0644\u0623\u0631\u0636"}:{state:"fit",steps:l,label:"\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0637\u0648\u0644\u0643"}}var x0=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function E0(t,e){var i;return((i=x0(t).match(/\d+/g))!=null?i:[]).includes(x0(e))}function T0(t,e,a,i){return["\u0645\u0644\u062E\u0635 \u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633 \u2014 GIRLHOOD",...i?[`\u0627\u0644\u0642\u0637\u0639\u0629: ${i}`]:[],`\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u062E\u062A\u0627\u0631: ${e}${a?` (\u0627\u0644\u0645\u0642\u062A\u0631\u062D: ${a})`:" (\u0627\u0644\u0637\u0648\u0644 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644)"}`,`\u0627\u0644\u0637\u0648\u0644: ${t.height} \u0633\u0645${t.heel?` + \u0643\u0639\u0628 ${t.heel} \u0633\u0645`:""}`,`\u0639\u0631\u0636 \u0627\u0644\u0643\u062A\u0641: ${t.shoulder} \u0633\u0645 \xB7 \u0627\u0644\u0635\u062F\u0631: ${t.chest} \u0633\u0645 \xB7 \u0627\u0644\u062E\u0635\u0631: ${t.waist} \u0633\u0645 \xB7 \u0627\u0644\u0623\u0631\u062F\u0627\u0641: ${t.hips} \u0633\u0645`].join(`
`)}var Yt=K(Kt());var R=K(vt()),Jr=[{id:"LV",name:"\u062F\u0627\u0646\u062A\u064A\u0644 \u0628\u0646\u0641\u0633\u062C\u064A",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/09.jpg",recolor:!0},{id:"BR",name:"\u062A\u0637\u0631\u064A\u0632 \u0639\u0646\u0627\u0628\u064A",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/01.jpg"},{id:"IV",name:"\u062D\u0648\u0627\u0641 \u0639\u0627\u062C\u064A\u0629",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/07.jpg"},{id:"GM",name:"\u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A \u0628\u0631\u064A\u0634",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/03.jpg"},{id:"SD",name:"\u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/05.jpg"},{id:"NV",name:"\u0643\u062D\u0644\u064A \u0645\u0637\u0631\u0651\u0632",img:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/06.jpg"}],Js=[{id:"OR",name:"\u0627\u0644\u0623\u0635\u0644\u064A",sw:"#4b2f6e",h:null,s:1,l:1},{id:"BG",name:"\u0639\u0646\u0627\u0628\u064A",sw:"#6b2238",h:345,s:1.05,l:.95},{id:"EM",name:"\u0632\u0645\u0631\u062F\u064A",sw:"#1f6b68",h:176,s:.9,l:1},{id:"NB",name:"\u0643\u062D\u0644\u064A",sw:"#26335a",h:224,s:1,l:.9},{id:"OL",name:"\u0632\u064A\u062A\u064A",sw:"#5a6340",h:85,s:.6,l:1},{id:"RS",name:"\u0648\u0631\u062F\u064A",sw:"#b9738a",h:340,s:.85,l:1.45}],O0=[{id:"N",name:"\u0643\u0645 \u0639\u0627\u062F\u064A"},{id:"W",name:"\u0643\u0645 \u0648\u0627\u0633\u0639"},{id:"S",name:"\u0643\u0645 \u0636\u064A\u0651\u0642"}],S_="\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0638\u0627\u0647\u0631 (\u0661\u0660\u0660 \u20C1) \u0631\u0645\u0632\u064A\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u0629 \u0637\u0644\u0628\u0643.",w_="https://girlhood.sa/\u0637\u0644\u0628-\u062A\u0635\u0645\u064A\u0645-\u062E\u0627\u0635-\u0627\u0633\u062A\u0648\u062F\u064A\u0648-girlhood/p1539213511",pd=480,dd=640;function q0(t,e,a){t/=255,e/=255,a/=255;let i=Math.max(t,e,a),l=Math.min(t,e,a),n=0,r=0,o=(i+l)/2;if(i!==l){let s=i-l;r=o>.5?s/(2-i-l):s/(i+l),i===t?n=(e-a)/s+(e<a?6:0):i===e?n=(a-t)/s+2:n=(t-e)/s+4,n*=60}return[n,r,o]}function fd(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*(2/3-a)*6:t}function k_(t,e,a){if(t/=360,e===0)return[a*255,a*255,a*255];let i=a<.5?a*(1+e):a+e-a*e,l=2*a-i;return[fd(l,i,t+1/3)*255,fd(l,i,t)*255,fd(l,i,t-1/3)*255]}var yl=new Set(["text","textarea"]),za=t=>t.replace(/[ً-ْ\s]/g,"").replace(/ـ/g,"");function hd(t){return(t!=null?t:[]).map(e=>{var a,i;return{id:e.id,name:e.name,type:e.type,required:!!e.required,choices:(a=e.details)!=null&&a.length?e.details.map(l=>({id:l.id,name:l.name,price:Number(l.additional_price)||0,color:l.color||void 0})):((i=e.values)!=null?i:[]).map(l=>({id:l.id,name:l.name,price:Number(l.price)||0}))}})}function z_(t){let e=/^#?([0-9a-f]{6})$/i.exec(t!=null?t:"");if(!e)return null;let a=parseInt(e[1],16),[i,l]=q0(a>>16&255,a>>8&255,a&255);return l<.08?null:i}function Fr(t){var e,a,i;return(i=(e=/\/p(\d{6,})(?:[/?#]|$)/.exec(t!=null?t:""))==null?void 0:e[1])!=null?i:(a=/^p?(\d{6,})$/.exec(t!=null?t:""))==null?void 0:a[1]}function A0(){var H,st;let{theme:t}=Ri(),{format:e}=Sa(),a=((H=t==null?void 0:t.settings)==null?void 0:H.gh_studio_product_url)||w_,i=(st=t==null?void 0:t.settings)==null?void 0:st.gh_studio_price_note,l=(typeof i=="string"?i:S_).trim(),n=Fr(a),{data:r,isError:o}=He({...ta.queries.detail(n!=null?n:""),enabled:!!n}),s=(0,Yt.useMemo)(()=>hd(r==null?void 0:r.options),[r]),u=s.find(S=>!yl.has(S.type)&&S.choices.some(_=>Jr.some(D=>za(D.name)===za(_.name)))),g=s.find(S=>S!==u&&!yl.has(S.type)&&(S.type==="color"||/لون|colou?r/i.test(S.name))),b=(0,Yt.useRef)(null),f=(0,Yt.useRef)({}),[d,w]=(0,Yt.useState)(Jr[0]),[z,N]=(0,Yt.useState)(Js[0]),[p,c]=(0,Yt.useState)(O0[0]),[m,y]=(0,Yt.useState)(""),[v,T]=(0,Yt.useState)({}),[E,M]=(0,Yt.useState)({}),[A,C]=(0,Yt.useState)(!1),[j,Rt]=(0,Yt.useState)(!1),[J,Zt]=(0,Yt.useState)("idle");(0,Yt.useEffect)(()=>{s.length&&T(S=>{let _={...S};for(let D of s)!yl.has(D.type)&&_[D.id]==null&&D.choices[0]&&(_[D.id]=D.choices[0].id);return _})},[s]);let At=(S,_)=>{var D;if(T($=>({...$,[S.id]:_.id})),Zt("idle"),S===u){let $=Jr.find(lt=>za(lt.name)===za(_.name));$&&w($)}if(S===g){let $=Js.find(ce=>za(ce.name)===za(_.name)),lt=z_(_.color);N($!=null?$:{id:String(_.id),name:_.name,sw:(D=_.color)!=null?D:"#999",h:lt,s:1,l:1})}},G=(0,Yt.useCallback)(()=>{let S=b.current,_=S==null?void 0:S.getContext("2d",{willReadFrequently:!0});if(!S||!_)return;let D=ce=>{if(_.drawImage(ce,0,0,pd,dd),!(!d.recolor||z.h===null))try{let Cn=_.getImageData(0,0,pd,dd),Gi=Cn.data;for(let $a=0;$a<Gi.length;$a+=4){let ji=q0(Gi[$a],Gi[$a+1],Gi[$a+2]);if(ji[0]>=245&&ji[0]<=305&&ji[1]>.14&&ji[2]>.04&&ji[2]<.8){let Ws=k_(z.h,Math.min(1,ji[1]*z.s),Math.min(.92,ji[2]*z.l));Gi[$a]=Ws[0],Gi[$a+1]=Ws[1],Gi[$a+2]=Ws[2]}}_.putImageData(Cn,0,0)}catch{Rt(!0)}},$=f.current[d.img];if($)return D($);let lt=new Image;lt.onload=()=>{f.current[d.img]=lt,D(lt)},lt.src=d.img},[d,z]);(0,Yt.useEffect)(G,[G]);let F=!!r&&s.length>0,Et=!!d.recolor&&!j,be=d.recolor?z.name:"\u0627\u0644\u0623\u0635\u0644\u064A",Lt=`GH-${d.id}-${d.recolor?z.id:"OR"}-${p.id}`,Vt=s.filter(S=>!yl.has(S.type)).map(S=>({g:S,c:S.choices.find(_=>_.id===v[S.id])})).filter(S=>!!S.c),ue=F?[`\u0631\u0645\u0632 \u0627\u0644\u062A\u0635\u0645\u064A\u0645: ${Lt}`,...Vt.map(({g:S,c:_})=>`${S.name}: ${_.name}`),`\u0627\u0644\u0643\u0645: ${p.name}`]:[`\u0631\u0645\u0632 \u0627\u0644\u062A\u0635\u0645\u064A\u0645: ${Lt}`,`\u0627\u0644\u0642\u0637\u0639\u0629: ${d.name}`,`\u0627\u0644\u0644\u0648\u0646: ${be}`,`\u0627\u0644\u0643\u0645: ${p.name}`];m.trim()&&ue.push(`\u0645\u0644\u0627\u062D\u0638\u0627\u062A: ${m.trim()}`);let ye=`\u062A\u0635\u0645\u064A\u0645\u064A \u0645\u0646 \u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD
${ue.join(`
`)}`,Ge=r&&Number(r.price)||0,je=Vt.reduce((S,{c:_})=>S+_.price,0),q=Ge+je,Q=(r==null?void 0:r.subtitle)||(r==null?void 0:r.promotion_title),Ut=s.some(S=>{var _;return S.required&&(yl.has(S.type)?!((_=E[S.id])!=null?_:"").trim()&&!/تفاصيل|ملاحظ|تصميم/.test(S.name):v[S.id]==null)}),ea=async()=>{var D,$;let S=(D=window.salla)==null?void 0:D.cart;if(!(S!=null&&S.addItem)||!n){window.location.href=a;return}let _={};for(let lt of s)if(yl.has(lt.type)){let ce=(($=E[lt.id])!=null?$:"").trim()||(/تفاصيل|ملاحظ|تصميم/.test(lt.name)?ue.join(" \xB7 "):"");ce&&(_[lt.id]=ce.slice(0,500))}else v[lt.id]!=null&&(_[lt.id]=v[lt.id]);Zt("busy");try{await S.addItem({id:Number(n),quantity:1,options:_,notes:ye}),Zt("done")}catch{Zt("error")}},Hi=async()=>{try{await navigator.clipboard.writeText(ye),C(!0),setTimeout(()=>C(!1),2e3)}catch{}},Fa=0,Qe=()=>{var S;return(S=["\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669","\u0661\u0660"][Fa++])!=null?S:String(Fa)};return(0,R.jsxs)("section",{className:"gh-studio container","data-testid":"gh-studio",children:[(0,R.jsx)(od,{name:"studio:start"}),(0,R.jsxs)("header",{className:"gh-studio__head",children:[(0,R.jsx)("p",{className:"gh-eyebrow",children:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD"}),(0,R.jsx)("h1",{children:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627"})]}),(0,R.jsxs)("div",{className:"gh-studio__grid",children:[(0,R.jsxs)("div",{className:"gh-studio__stage",children:[(0,R.jsx)("canvas",{ref:b,width:pd,height:dd,"aria-label":`\u0645\u0639\u0627\u064A\u0646\u0629 ${d.name}`}),(0,R.jsxs)("span",{className:"gh-studio__chip",children:[d.name," \xB7 ",be]}),(0,R.jsx)("p",{className:"gh-studio__disclaimer",children:"\u0645\u0639\u0627\u064A\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u2014 \u0644\u064A\u0633\u062A \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629."})]}),(0,R.jsxs)("div",{className:"gh-studio__panel",children:[F?s.map(S=>{var _;return yl.has(S.type)?/تفاصيل|ملاحظ|تصميم/.test(S.name)?null:(0,R.jsxs)("div",{children:[(0,R.jsxs)("h2",{children:[Qe(),". ",S.name,S.required?" *":""]}),(0,R.jsx)("input",{className:"gh-studio__input",value:(_=E[S.id])!=null?_:"",maxLength:200,onChange:D=>M($=>({...$,[S.id]:D.target.value}))})]},S.id):(0,R.jsxs)("div",{children:[(0,R.jsxs)("h2",{children:[Qe(),". ",S===u?"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629":S.name]}),S===u?(0,R.jsx)("div",{className:"gh-studio__models",children:S.choices.map(D=>{let $=Jr.find(lt=>za(lt.name)===za(D.name));return(0,R.jsxs)("button",{type:"button",className:v[S.id]===D.id?"is-active":"","aria-pressed":v[S.id]===D.id,onClick:()=>At(S,D),children:[$&&(0,R.jsx)("img",{src:$.img,alt:"",loading:"lazy"}),(0,R.jsxs)("span",{children:[D.name,D.price>0&&(0,R.jsxs)("small",{children:[" +",e(D.price)]})]})]},D.id)})}):S===g?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("div",{className:"gh-studio__tones",children:S.choices.map(D=>{var $;return(0,R.jsx)("button",{type:"button",className:v[S.id]===D.id?"is-active":"",style:{background:D.color||(($=Js.find(lt=>za(lt.name)===za(D.name)))==null?void 0:$.sw)||"#ccc"},title:D.price>0?`${D.name} (+${D.price})`:D.name,"aria-label":D.name,"aria-pressed":v[S.id]===D.id,onClick:()=>At(S,D)},D.id)})}),(0,R.jsx)("p",{className:"gh-studio__hint",children:Et?"\u062A\u0644\u0648\u064A\u0646 \u062D\u0642\u064A\u0642\u064A \u0644\u0644\u0642\u0645\u0627\u0634 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629 \u2014 \u0645\u0639\u0627\u064A\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629.":"\u0647\u0630\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0645\u0627 \u062A\u0646\u0644\u0648\u0651\u0646 \u0628\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0628\u0637\u0644\u0628\u0643."})]}):(0,R.jsx)("div",{className:"gh-studio__chips",children:S.choices.map(D=>(0,R.jsxs)("button",{type:"button",className:v[S.id]===D.id?"is-active":"","aria-pressed":v[S.id]===D.id,onClick:()=>At(S,D),children:[D.name,D.price>0&&(0,R.jsxs)("small",{children:[" +",e(D.price)]})]},D.id))})]},S.id)}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("h2",{children:[Qe(),". \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629"]}),(0,R.jsx)("div",{className:"gh-studio__models",children:Jr.map(S=>(0,R.jsxs)("button",{type:"button",className:S.id===d.id?"is-active":"",onClick:()=>w(S),"aria-pressed":S.id===d.id,children:[(0,R.jsx)("img",{src:S.img,alt:"",loading:"lazy"}),(0,R.jsx)("span",{children:S.name})]},S.id))}),(0,R.jsxs)("h2",{children:[Qe(),". \u0644\u0648\u0646 \u0627\u0644\u0642\u0645\u0627\u0634"]}),(0,R.jsx)("div",{className:"gh-studio__tones",children:Js.map(S=>(0,R.jsx)("button",{type:"button",className:S.id===z.id?"is-active":"",style:{background:S.sw},title:S.name,"aria-label":S.name,"aria-pressed":S.id===z.id,disabled:!Et,onClick:()=>N(S)},S.id))})]}),!s.some(S=>/كم|sleeve/i.test(S.name))&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("h2",{children:[Qe(),". \u0627\u0644\u0643\u0645"]}),(0,R.jsx)("div",{className:"gh-studio__chips",children:O0.map(S=>(0,R.jsx)("button",{type:"button",className:S.id===p.id?"is-active":"","aria-pressed":S.id===p.id,onClick:()=>c(S),children:S.name},S.id))}),(0,R.jsx)("p",{className:"gh-studio__hint",children:"\u0627\u0644\u0643\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0641\u064A \u0637\u0644\u0628\u0643 \u0648\u0644\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629."})]}),(0,R.jsxs)("h2",{children:[Qe(),". \u0645\u0644\u0627\u062D\u0638\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"]}),(0,R.jsx)("textarea",{value:m,onChange:S=>y(S.target.value),rows:2,maxLength:200,placeholder:"\u0645\u062B\u0644\u0627\u064B: \u0627\u0644\u0637\u0648\u0644 \u0623\u0642\u0635\u0631 \u0634\u0648\u064A"}),(0,R.jsxs)("div",{className:"gh-studio__summary",children:[(0,R.jsxs)("strong",{children:["\u0631\u0645\u0632 \u062A\u0635\u0645\u064A\u0645\u0643: ",Lt]}),(0,R.jsx)("pre",{children:ye}),F&&(0,R.jsxs)("div",{className:"gh-studio__price","data-testid":"gh-studio-price",children:[(0,R.jsx)("span",{children:l?"\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0628\u062F\u0626\u064A":"\u0627\u0644\u0633\u0639\u0631"}),(0,R.jsx)("strong",{children:e(q)})]}),F&&l&&(0,R.jsx)("p",{className:"gh-studio__hint","data-testid":"gh-studio-price-note",children:bl(l)}),F&&!l&&Q&&(0,R.jsx)("p",{className:"gh-studio__hint",children:Q}),(0,R.jsxs)("div",{className:"gh-studio__actions",children:[F?(0,R.jsx)("button",{type:"button",className:"gh-btn gh-btn--solid",onClick:ea,disabled:J==="busy"||Ut,children:J==="busy"?"\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026":J==="done"?"\u0623\u064F\u0636\u064A\u0641 \u0644\u0644\u0633\u0644\u0629 \u2713":"\u0623\u0636\u064A\u0641\u064A \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u0644\u0633\u0644\u0629"}):a&&(0,R.jsx)("a",{href:a,className:"gh-btn gh-btn--solid",children:"\u0627\u0637\u0644\u0628\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u0635\u0645\u064A\u0645"}),(0,R.jsx)("button",{type:"button",className:"gh-btn gh-btn--ghost",onClick:Hi,children:A?"\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713":"\u0627\u0646\u0633\u062E\u064A \u062A\u0635\u0645\u064A\u0645\u064A"}),(0,R.jsx)("a",{href:`https://wa.me/966557045439?text=${encodeURIComponent(ye)}`,target:"_blank",rel:"noopener noreferrer",className:"gh-btn gh-btn--ghost",children:"\u0623\u0631\u0633\u0644\u064A \u062A\u0635\u0645\u064A\u0645\u0643 \u0648\u0627\u062A\u0633\u0627\u0628"})]}),J==="error"&&(0,R.jsxs)("p",{className:"gh-studio__hint",role:"alert",children:["\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0636\u064A\u0641 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u0644\u0633\u0644\u0629. \u062C\u0631\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0623\u0648 ",(0,R.jsx)("a",{href:a,children:"\u0627\u0637\u0644\u0628\u064A\u0647 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C"}),"."]}),!F&&(0,R.jsx)("p",{className:"gh-studio__hint",children:o||!n?"\u0623\u0631\u0633\u0644\u064A \u062A\u0635\u0645\u064A\u0645\u0643 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u0627\u0644\u0633\u0639\u0631.":"\u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0637\u0644\u0628 \u0627\u062E\u062A\u0627\u0631\u064A \u0646\u0641\u0633 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646\u060C \u0648\u0623\u0631\u0633\u0644\u064A \u0631\u0645\u0632 \u062A\u0635\u0645\u064A\u0645\u0643 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0643\u0645 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644."})]})]})]}),(0,R.jsx)(od,{name:"studio:end"})]})}var U=K(vt()),E_=[["height","\u0627\u0644\u0637\u0648\u0644"],["shoulder","\u0639\u0631\u0636 \u0627\u0644\u0643\u062A\u0641"],["chest","\u0627\u0644\u0635\u062F\u0631"],["waist","\u0627\u0644\u062E\u0635\u0631"],["hips","\u0627\u0644\u0623\u0631\u062F\u0627\u0641"]],T_=[{url:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/09b.jpg",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u062F\u0627\u0646\u062A\u064A\u0644 \u0628\u0646\u0641\u0633\u062C\u064A \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/03.jpg",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A \u0628\u0631\u064A\u0634 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/10.jpg",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 \u0628\u062D\u0648\u0627\u0641 \u062F\u0627\u0646\u062A\u064A\u0644 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/photos/05.jpg",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"}],gd=[1,1.6,2.2],$r=new Set(["text","textarea"]),O_=/مقاس|قياس|الطول|size/i,q_="1539213511",A_="https://wa.me/966557045439";function M0(){var ea,Hi,Fa,Qe,H,st,S;let{theme:t}=Ri(),{format:e}=Sa(),[a,i]=(0,me.useState)(S0),[l,n]=(0,me.useState)(null),[r,o]=(0,me.useState)(0),[s,u]=(0,me.useState)(0),[g,b]=(0,me.useState)(""),[f,d]=(0,me.useState)({}),[w,z]=(0,me.useState)({}),[N,p]=(0,me.useState)("idle"),[c,m]=(0,me.useState)(!1),y=k0(a),v=(ea=l!=null?l:y)!=null?ea:Dn[Dn.length-1],T=z0(v,y),E=(Hi=t==null?void 0:t.settings)==null?void 0:Hi.gh_studio_product_url,M=(Fa=Fr(E))!=null?Fa:q_,{data:A}=He(ta.queries.list({source:"latest",perPage:24})),C=((Qe=A==null?void 0:A.items)!=null?Qe:[]).filter(_=>String(_.id)!==M),{data:j,isError:Rt}=He({...ta.queries.detail(g),enabled:!!g}),J=g?j:void 0,Zt=(0,me.useMemo)(()=>hd(J==null?void 0:J.options),[J]),At=Zt.find(_=>!$r.has(_.type)&&O_.test(_.name)),G=At==null?void 0:At.choices.find(_=>E0(_.name,v)),F=Zt.filter(_=>_!==At);(0,me.useEffect)(()=>{o(0),u(0),d({}),z({})},[g]),(0,me.useEffect)(()=>p("idle"),[g,v,f,w,a]);let Et=F.some(_=>_.required&&!$r.has(_.type)&&!_.choices.length),be=F.some(_=>{var D;return _.required&&($r.has(_.type)?!((D=w[_.id])!=null?D:"").trim():f[_.id]==null)}),Lt=!!J&&!!At&&!G,Vt=J,ue=((H=Vt==null?void 0:Vt.images)!=null&&H.length?Vt.images:Vt!=null&&Vt.image?[Vt.image]:[]).filter(_=>!!_.url).map(_=>{var D;return{url:_.url,alt:(D=J==null?void 0:J.name)!=null?D:""}}),ye=ue.length?ue.slice(0,5):T_,Ge=(st=ye[r])!=null?st:ye[0],je=T0(a,v,y,J==null?void 0:J.name),q=J?(Number(J.price)||0)+((S=G==null?void 0:G.price)!=null?S:0)+F.reduce((_,D)=>{var $,lt;return _+((lt=($=D.choices.find(ce=>ce.id===f[D.id]))==null?void 0:$.price)!=null?lt:0)},0):0,Q=async()=>{var $,lt;let _=($=window.salla)==null?void 0:$.cart;if(!(_!=null&&_.addItem)||!J)return p("error");let D={};At&&G&&(D[At.id]=G.id);for(let ce of F)if($r.has(ce.type)){let Cn=((lt=w[ce.id])!=null?lt:"").trim();Cn&&(D[ce.id]=Cn)}else f[ce.id]!=null&&(D[ce.id]=f[ce.id]);p("busy");try{await _.addItem({id:Number(J.id),quantity:1,options:D,notes:je}),p("done")}catch{p("error")}},Ut=async()=>{try{await navigator.clipboard.writeText(je),m(!0),setTimeout(()=>m(!1),2e3)}catch{}};return(0,U.jsxs)("section",{className:"gh-fit container","data-testid":"gh-fitting-room",children:[(0,U.jsxs)("header",{className:"gh-fit__head",children:[(0,U.jsx)("p",{className:"gh-eyebrow",children:"\u063A\u0631\u0641\u0629 \u0642\u064A\u0627\u0633 GIRLHOOD"}),(0,U.jsx)("h1",{children:"\u0627\u0639\u0631\u0641\u064A \u0645\u0642\u0627\u0633\u0643 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0637\u0644\u0628\u064A\u0646"}),(0,U.jsx)("p",{children:"\u0627\u0643\u062A\u0628\u064A \u0645\u0642\u0627\u0633\u0627\u062A\u0643\u060C \u0648\u062E\u0630\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u060C \u0648\u0623\u0631\u0633\u0644\u064A \u0645\u0642\u0627\u0633\u0627\u062A\u0643 \u0645\u0639 \u0637\u0644\u0628\u0643."})]}),(0,U.jsxs)("div",{className:"gh-fit__grid",children:[(0,U.jsxs)("div",{className:"gh-fit__stage",children:[(0,U.jsxs)("div",{className:"gh-fit__photo",children:[(0,U.jsx)("img",{src:Ge.url,alt:Ge.alt,style:{transform:`scale(${gd[s]})`}}),(0,U.jsx)("button",{type:"button",className:"gh-fit__zoom",onClick:()=>u(_=>(_+1)%gd.length),"aria-label":"\u062A\u0642\u0631\u064A\u0628",children:s===gd.length-1?"\u2212":"+"})]}),ye.length>1&&(0,U.jsx)("div",{className:"gh-fit__thumbs",role:"group","aria-label":"\u0635\u0648\u0631 \u0627\u0644\u0639\u0631\u0636",children:ye.map((_,D)=>(0,U.jsx)("button",{type:"button","aria-label":`\u0635\u0648\u0631\u0629 ${D+1}`,"aria-pressed":Ge.url===_.url,className:Ge.url===_.url?"is-active":"",onClick:()=>{o(D),u(0)},children:(0,U.jsx)("img",{src:_.url,alt:"",loading:"lazy"})},_.url))}),(0,U.jsxs)("p",{className:`gh-fit__status is-${T.state}`,role:"status",children:["\u0627\u0644\u0645\u0642\u0627\u0633 ",v,": ",T.label]}),(0,U.jsxs)("p",{className:"gh-fit__disclaimer",children:[ue.length?"\u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629":"\u0635\u0648\u0631\u0629 \u0645\u0648\u062F\u064A\u0644 \u0644\u0644\u0639\u0631\u0636"," \u2014 \u0637\u0648\u0644\u0647\u0627 \u0639\u0644\u064A\u0643 \u064A\u062E\u062A\u0644\u0641 \u062D\u0633\u0628 \u0645\u0642\u0627\u0633\u0643."]})]}),(0,U.jsxs)("div",{className:"gh-fit__panel",children:[(0,U.jsx)("h2",{children:"\u0661. \u0645\u0642\u0627\u0633\u0627\u062A\u0643 (\u0633\u0645)"}),E_.map(([_,D])=>(0,U.jsxs)("label",{className:"gh-fit__range",children:[(0,U.jsxs)("span",{children:[D,(0,U.jsxs)("b",{children:[a[_]," \u0633\u0645"]})]}),(0,U.jsx)("input",{type:"range",min:cd[_][0],max:cd[_][1],value:a[_],"aria-label":D,onChange:$=>{i(lt=>({...lt,[_]:Number($.target.value)})),_==="height"&&n(null)}})]},_)),(0,U.jsx)("div",{className:"gh-fit__chips",children:w0.map(_=>(0,U.jsx)("button",{type:"button","aria-pressed":a.heel===_.value,className:a.heel===_.value?"is-active":"",onClick:()=>{i(D=>({...D,heel:_.value})),n(null)},children:_.label},_.value))}),(0,U.jsx)("h2",{children:"\u0662. \u0627\u0644\u0645\u0642\u0627\u0633"}),(0,U.jsx)("div",{className:"gh-fit__chips",children:Dn.map(_=>(0,U.jsxs)("button",{type:"button","aria-pressed":v===_,className:v===_?"is-active":"",onClick:()=>n(_),children:[_,y===_&&(0,U.jsx)("small",{children:" \u0645\u0642\u062A\u0631\u062D"})]},_))}),(0,U.jsx)("p",{className:"gh-fit__hint",children:"\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0645\u062D\u0633\u0648\u0628 \u0645\u0646 \u0637\u0648\u0644\u0643 \u0648\u0627\u0644\u0643\u0639\u0628. \u0628\u0642\u064A\u0629 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u062A\u0646\u0631\u0633\u0644 \u0645\u0639 \u0637\u0644\u0628\u0643 \u0644\u0644\u062A\u0623\u0643\u062F."}),(0,U.jsx)("h2",{children:"\u0663. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629"}),(0,U.jsxs)("select",{className:"gh-fit__select",value:g,onChange:_=>b(_.target.value),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629",children:[(0,U.jsx)("option",{value:"",children:"\u2014 \u0627\u062E\u062A\u0627\u0631\u064A \u0639\u0628\u0627\u064A\u0629 \u2014"}),C.map(_=>(0,U.jsx)("option",{value:String(_.id),children:_.name},_.id))]}),F.map(_=>{var D;return $r.has(_.type)?(0,U.jsxs)("label",{className:"gh-fit__field",children:[(0,U.jsxs)("span",{children:[_.name,_.required?" *":""]}),(0,U.jsx)("input",{value:(D=w[_.id])!=null?D:"",maxLength:200,onChange:$=>z(lt=>({...lt,[_.id]:$.target.value}))})]},_.id):_.choices.length?(0,U.jsxs)("div",{className:"gh-fit__field",children:[(0,U.jsxs)("span",{children:[_.name,_.required?" *":""]}),(0,U.jsx)("div",{className:"gh-fit__chips",children:_.choices.map($=>(0,U.jsx)("button",{type:"button","aria-pressed":f[_.id]===$.id,className:f[_.id]===$.id?"is-active":"",onClick:()=>d(lt=>({...lt,[_.id]:$.id})),children:$.name},$.id))})]},_.id):null}),(0,U.jsxs)("div",{className:"gh-fit__summary",children:[(0,U.jsx)("pre",{children:je}),J&&(0,U.jsxs)("p",{className:"gh-fit__price",children:[(0,U.jsx)("span",{children:"\u0627\u0644\u0633\u0639\u0631"}),(0,U.jsx)("strong",{children:e(q)})]}),Lt&&(0,U.jsxs)("p",{className:"gh-fit__hint",role:"alert",children:["\u0627\u0644\u0645\u0642\u0627\u0633 ",v," \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u0644\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629. \u062C\u0631\u0628\u064A \u0645\u0642\u0627\u0633\u0627\u064B \u062B\u0627\u0646\u064A\u0627\u064B \u0623\u0648 \u0631\u0627\u0633\u0644\u064A\u0646\u0627."]}),J&&!At&&(0,U.jsx)("p",{className:"gh-fit__hint",children:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u0628\u0644\u0627 \u062E\u064A\u0627\u0631 \u0645\u0642\u0627\u0633 \u2014 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0645\u0642\u0627\u0633\u0643 \u0641\u064A \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0637\u0644\u0628."}),Rt&&(0,U.jsx)("p",{className:"gh-fit__hint",role:"alert",children:"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0642\u0631\u0623 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0642\u0637\u0639\u0629. \u062C\u0631\u0628\u064A \u0642\u0637\u0639\u0629 \u062B\u0627\u0646\u064A\u0629."}),(0,U.jsxs)("div",{className:"gh-fit__actions",children:[J&&!Et&&(0,U.jsx)("button",{type:"button",className:"gh-btn gh-btn--solid",onClick:Q,disabled:N==="busy"||be||Lt,children:N==="busy"?"\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026":N==="done"?"\u0623\u064F\u0636\u064A\u0641\u062A \u0644\u0644\u0633\u0644\u0629 \u2713":"\u0623\u0636\u064A\u0641\u064A\u0647\u0627 \u0644\u0644\u0633\u0644\u0629 \u0628\u0645\u0642\u0627\u0633\u064A"}),(J==null?void 0:J.url)&&(Et||N==="error")&&(0,U.jsx)("a",{className:"gh-btn gh-btn--ghost",href:J.url,children:"\u0627\u0637\u0644\u0628\u064A\u0647\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,U.jsx)("button",{type:"button",className:"gh-btn gh-btn--ghost",onClick:Ut,children:c?"\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713":"\u0627\u0646\u0633\u062E\u064A \u0627\u0644\u0645\u0644\u062E\u0635"}),(0,U.jsx)("a",{className:"gh-btn gh-btn--ghost",target:"_blank",rel:"noopener noreferrer",href:`${A_}?text=${encodeURIComponent(je)}`,children:"\u0623\u0631\u0633\u0644\u064A\u0647 \u0648\u0627\u062A\u0633\u0627\u0628"})]}),N==="error"&&(0,U.jsx)("p",{className:"gh-fit__hint",role:"alert",children:"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0636\u064A\u0641\u0647\u0627 \u0644\u0644\u0633\u0644\u0629. \u062C\u0631\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0623\u0648 \u0627\u0637\u0644\u0628\u064A\u0647\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C."})]}),(0,U.jsx)("p",{children:(0,U.jsx)(ne,{to:"/size-guide",children:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u2190"})})]})]})]})}var Xt=K(Kt());var Fs=[{id:"embroidery",label:"\u062A\u0637\u0631\u064A\u0632",match:/تطريز|مطرّ?ز/},{id:"lace",label:"\u062F\u0627\u0646\u062A\u064A\u0644",match:/دانتيل/},{id:"floral",label:"\u0648\u0631\u062F",match:/ورد|مورّ?د/},{id:"shine",label:"\u0644\u0645\u0639\u0629 \u0630\u0647\u0628\u064A \u0648\u0641\u0636\u064A",match:/ذهب|فض[يّ]/},{id:"edges",label:"\u062D\u0648\u0627\u0641 \u0648\u0623\u0637\u0631\u0627\u0641",match:/حواف|أطراف/}],Wr=[{id:"low",label:"\u0623\u0642\u0644 \u0645\u0646 \u0662\u0667\u0660",min:0,max:269.99},{id:"mid",label:"\u0645\u0646 \u0662\u0667\u0660 \u0625\u0644\u0649 \u0663\u0660\u0660",min:270,max:300},{id:"high",label:"\u0623\u0643\u062B\u0631 \u0645\u0646 \u0663\u0660\u0660",min:300.01,max:1/0},{id:"any",label:"\u0623\u064A \u0633\u0639\u0631",min:0,max:1/0}],Nn=t=>{var e,a;return Number((a=(e=t.is_on_sale?t.sale_price:t.price)!=null?e:t.price)!=null?a:0)};function D0(t){return Fs.filter(e=>t.some(a=>e.match.test(a.name)))}function N0(t,e,a,i=3){var f;let l=t.filter(d=>!d.status||d.status==="sale"),n=(f=Wr.find(d=>d.id===a))!=null?f:Wr[Wr.length-1],r=Fs.find(d=>d.id===e),o=r?l.filter(d=>r.match.test(d.name)):l,s=d=>Nn(d)>=n.min&&Nn(d)<=n.max,u=o.filter(s);if(u.length)return{items:u.slice(0,i),relaxed:"none"};let g=d=>Math.max(n.min-Nn(d),Nn(d)-n.max,0),b=d=>[...d].sort((w,z)=>g(w)-g(z)).slice(0,i);return o.length?{items:b(o),relaxed:"budget"}:{items:b(l),relaxed:"style"}}var M_=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function C0(t){let e=Mn(t);return e.state==="hit"?{size:e.size,text:`\u0637\u0648\u0644\u0643 ${e.height} \u0633\u0645 \u2190 \u0645\u0642\u0627\u0633\u0643 \u0627\u0644\u0645\u0642\u062A\u0631\u062D ${e.size} (\u0644\u0644\u0623\u0637\u0648\u0627\u0644 ${e.from}\u2013${e.to} \u0633\u0645).`}:{size:null,text:`\u062C\u062F\u0648\u0644\u0646\u0627 \u064A\u063A\u0637\u064A \u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u0645\u0646 ${Xs} \u0625\u0644\u0649 ${Zs} \u0633\u0645. \u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0646\u062D\u062F\u062F \u0645\u0642\u0627\u0633\u0643.`}}var D_=t=>M_(t).replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"\u0627").replace(/ة/g,"\u0647");function R0(t){var i;let e=D_(t),a=(i=/(?:^|\D)(1[4-8]\d)(?:\D|$)/.exec(e))==null?void 0:i[1];return/استبدال|ابدل|تبديل|استرجاع|ارجع|ترجيع/.test(e)?{type:"exchange"}:/شحن|توصيل|يوصل|كم ياخذ|مندوب/.test(e)?{type:"shipping"}:/دفع|تابي|تمارا|مدى|فيزا|اقساط|قسط/.test(e)?{type:"payment"}:/عرض|عروض|خصم|كاش ?باك|كود/.test(e)?{type:"offers"}:a||/مقاس|طولي|طول/.test(e)?{type:"size",height:a}:/خدمه|واتس|موظف|اكلم|تواصل|شكوى/.test(e)?{type:"support"}:/رشح|ابغى|ابي|اختار|عبايه|عباه/.test(e)?{type:"recommend"}:{type:"unknown"}}var it=K(vt()),N_="https://wa.me/966557045439",C_="1539213511",md="gh-assistant-teaser",R_=[["recommend","\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629"],["size","\u0623\u0628\u063A\u0649 \u0623\u0639\u0631\u0641 \u0645\u0642\u0627\u0633\u064A"],["shipping","\u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644"],["exchange","\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644"],["payment","\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639"],["offers","\u0627\u0644\u0639\u0631\u0648\u0636"],["support","\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621"]],L_={shipping:"\u0646\u0634\u062D\u0646 \u0644\u0643\u0644 \u0645\u062F\u0646 \u0627\u0644\u0645\u0645\u0644\u0643\u0629. \u0627\u0644\u062A\u062C\u0647\u064A\u0632 \u0661\u2013\u0662 \u064A\u0648\u0645 \u0639\u0645\u0644\u060C \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0662\u2013\u0665 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u062D\u0633\u0628 \u0645\u062F\u064A\u0646\u062A\u0643. \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1.",exchange:"\u0644\u0643 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0648\u0627\u0644\u0642\u0637\u0639\u0629 \u0628\u062D\u0627\u0644\u062A\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u0645\u0639 \u0627\u0644\u062A\u063A\u0644\u064A\u0641. \u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0628\u0645\u0642\u0627\u0633 \u062B\u0627\u0646\u064A \u0645\u062C\u0627\u0646\u064A \u0648\u0646\u062A\u062D\u0645\u0651\u0644 \u0634\u062D\u0646 \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629. \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0641\u0635\u0651\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0645\u0627 \u062A\u064F\u0633\u062A\u0628\u062F\u0644.",payment:"\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639: \u0645\u062F\u0649 \xB7 \u0641\u064A\u0632\u0627 \xB7 \u0645\u0627\u0633\u062A\u0631\u0643\u0627\u0631\u062F \xB7 \u0623\u0628\u0644 \u0628\u0627\u064A \xB7 \u062A\u0627\u0628\u064A \xB7 \u062A\u0645\u0627\u0631\u0627.",offers:"\u0639\u0646\u062F\u0646\u0627 \u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1\u060C \u0648\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A \u064A\u0631\u062C\u0639 \u0644\u0645\u062D\u0641\u0638\u062A\u0643 \u0644\u0637\u0644\u0628\u0643 \u0627\u0644\u062C\u0627\u064A."};function L0(){var ye,Ge,je;let{theme:t}=Ri(),{format:e}=Sa(),[a,i]=(0,Xt.useState)(!1),[l,n]=(0,Xt.useState)(!1),[r,o]=(0,Xt.useState)(!1),[s,u]=(0,Xt.useState)([]),[g,b]=(0,Xt.useState)([]),[f,d]=(0,Xt.useState)(""),w=(0,Xt.useRef)(0),z=(0,Xt.useRef)("any"),N=(0,Xt.useRef)(null),p=(0,Xt.useRef)(null),c=(ye=t==null?void 0:t.settings)==null?void 0:ye.gh_studio_product_url,m=(Ge=Fr(c))!=null?Ge:C_,{data:y,isError:v}=He({...ta.queries.list({source:"latest",perPage:40}),enabled:l}),T=((je=y==null?void 0:y.items)!=null?je:[]).filter(q=>String(q.id)!==m),E=(0,Xt.useRef)(T);E.current=T,(0,Xt.useEffect)(()=>i(!0),[]),(0,Xt.useEffect)(()=>{var Q;if(!a||(Q=window.sessionStorage)!=null&&Q.getItem(md))return;let q=window.setTimeout(()=>o(!0),6e3);return()=>window.clearTimeout(q)},[a]),(0,Xt.useEffect)(()=>{var q,Q;(Q=(q=p.current)==null?void 0:q.scrollIntoView)==null||Q.call(q,{block:"end",behavior:"smooth"})},[s,g]),(0,Xt.useEffect)(()=>{if(!l)return;let q=Q=>Q.key==="Escape"&&n(!1);return document.addEventListener("keydown",q),()=>document.removeEventListener("keydown",q)},[l]);let M=(0,Xt.useCallback)(q=>{w.current+=1;let Q=w.current;u(Ut=>[...Ut,{...q,id:Q}])},[]),A=(q,Q)=>M({from:"bot",text:q,...Q}),C=q=>M({from:"me",text:q}),j=(q,Q)=>({label:q,run:()=>{C(q),Q()}}),Rt=()=>R_.map(([q,Q])=>j(Q,()=>be(q))),J=()=>j("\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",()=>{A("\u062A\u0641\u0636\u0644\u064A\u060C \u0648\u0634 \u062A\u062D\u0628\u064A\u0646\u061F"),b(Rt())}),Zt=()=>{A("\u062D\u0644\u0648! \u0648\u0634 \u064A\u0639\u062C\u0628\u0643 \u0623\u0643\u062B\u0631\u061F"),b([...(E.current.length?D0(E.current):Fs).map(q=>j(q.label,()=>{z.current=q.id,At()})),j("\u0645\u0627 \u064A\u0641\u0631\u0642 \u0645\u0639\u064A",()=>{z.current="any",At()})])},At=()=>{A("\u0648\u0643\u0645 \u0645\u064A\u0632\u0627\u0646\u064A\u062A\u0643 \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u061F"),b(Wr.map(q=>j(q.label,()=>G(q.id))))},G=q=>{let Q=N0(E.current,z.current,q);if(!Q.items.length){A("\u0645\u0627 \u0642\u062F\u0631\u062A \u0623\u0642\u0631\u0623 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0622\u0646. \u062A\u0642\u062F\u0631\u064A\u0646 \u062A\u0634\u0648\u0641\u064A\u0646\u0647\u0627 \u0628\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0623\u0648 \u062A\u0631\u0627\u0633\u0644\u064A\u0646\u0627.",{whatsapp:"\u0623\u0628\u063A\u0649 \u062A\u0631\u0634\u064A\u062D \u0639\u0628\u0627\u064A\u0629"}),b([J()]);return}let Ut=Q.relaxed==="none"?"\u0647\u0630\u064A \u0623\u0646\u0633\u0628 \u0627\u0644\u0642\u0637\u0639 \u0644\u0643:":Q.relaxed==="budget"?"\u0645\u0627 \u0641\u064A\u0647 \u0628\u0646\u0641\u0633 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u0647\u0630\u064A \u0623\u0642\u0631\u0628 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0628\u0646\u0641\u0633 \u0627\u0644\u0630\u0648\u0642:":"\u0648\u0633\u0651\u0639\u062A \u0644\u0643 \u0627\u0644\u0628\u062D\u062B\u060C \u0648\u0647\u0630\u064A \u0623\u0642\u0631\u0628 \u0627\u0644\u0642\u0637\u0639:";A(N.current?`${Ut} (\u0645\u0642\u0627\u0633\u0643 \u0627\u0644\u0645\u0642\u062A\u0631\u062D ${N.current})`:Ut,{cards:Q.items.map(ea=>String(ea.id))}),b([...N.current?[]:[j("\u0623\u0628\u063A\u0649 \u0623\u0639\u0631\u0641 \u0645\u0642\u0627\u0633\u064A",()=>F())],j("\u0623\u0639\u064A\u062F \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631",Zt),J()])},F=()=>{A("\u0643\u0645 \u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0646\u062A\u064A\u0645\u062A\u0631\u061F \u0627\u062E\u062A\u0627\u0631\u064A \u0623\u0648 \u0627\u0643\u062A\u0628\u064A\u0647."),b([...Li.map(([q,Q])=>j(`${q}\u2013${Q}`,()=>Et(String(q)))),j("\u0637\u0648\u0644\u064A \u063A\u064A\u0631 \u0643\u0630\u0627",()=>Et("0"))])},Et=q=>{let Q=C0(q);N.current=Q.size,A(Q.text,Q.size?void 0:{whatsapp:"\u0623\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629 \u0628\u0627\u0644\u0645\u0642\u0627\u0633"}),b([j("\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629",Zt),J()])};function be(q,Q,Ut){if(q==="recommend")return Zt();if(q==="size")return Q?Et(Q):F();if(q==="shipping"||q==="exchange"||q==="payment"||q==="offers"){A(L_[q]),b([j("\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629",Zt),J()]);return}A(q==="support"?"\u0641\u0631\u064A\u0642\u0646\u0627 \u064A\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628.":"\u0645\u0627 \u0641\u0647\u0645\u062A \u0633\u0624\u0627\u0644\u0643 \u062A\u0645\u0627\u0645\u0627\u064B. \u0623\u0631\u0633\u0644\u064A\u0647 \u0644\u0641\u0631\u064A\u0642\u0646\u0627 \u0628\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628\u060C \u0623\u0648 \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629.",{whatsapp:Ut||"\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0639\u0646\u062F\u064A \u0627\u0633\u062A\u0641\u0633\u0627\u0631"}),b(Rt())}let Lt=()=>{var q;n(!0),o(!1),(q=window.sessionStorage)==null||q.setItem(md,"1"),s.length||(A("\u0623\u0647\u0644\u0627\u064B \u0641\u064A\u0643 \u{1F90D} \u0623\u0631\u0634\u0651\u062D \u0644\u0643 \u0627\u0644\u0639\u0628\u0627\u064A\u0629\u060C \u0648\u0623\u062D\u0633\u0628 \u0645\u0642\u0627\u0633\u0643\u060C \u0648\u0623\u062C\u0627\u0648\u0628\u0643 \u0639\u0646 \u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644. \u0648\u0634 \u062A\u062D\u0628\u064A\u0646 \u0646\u0628\u062F\u0623 \u0641\u064A\u0647\u061F"),b(Rt()))},Vt=q=>{q.preventDefault();let Q=f.trim();if(!Q)return;d(""),C(Q);let Ut=R0(Q);be(Ut.type,Ut.type==="size"?Ut.height:void 0,Q)},ue=q=>{var Ut;let Q=T.find(ea=>String(ea.id)===q);return Q?(0,it.jsxs)("article",{className:"gh-help__card",children:[((Ut=Q.image)==null?void 0:Ut.url)&&(0,it.jsx)("img",{src:Q.image.url,alt:"",loading:"lazy"}),(0,it.jsxs)("div",{children:[(0,it.jsx)("strong",{children:Q.name}),(0,it.jsx)("span",{children:e(Nn(Q))}),(0,it.jsxs)("div",{children:[(0,it.jsx)("button",{type:"button",onClick:()=>{n(!1),document.dispatchEvent(new CustomEvent(Ys,{detail:{id:q}}))},children:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633"}),(0,it.jsx)(ne,{to:Q.url,onClick:()=>n(!1),children:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"})]})]})]},q):null};return a?(0,it.jsxs)("div",{className:`gh-help${l?" is-open":""}`,"data-testid":"gh-assistant",children:[!l&&r&&(0,it.jsxs)("div",{className:"gh-help__teaser",children:[(0,it.jsx)("button",{type:"button",onClick:Lt,children:"\u0645\u062D\u062A\u0627\u0631\u0629 \u0628\u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u0623\u0648 \u0627\u0644\u0645\u0642\u0627\u0633\u061F \u0627\u0633\u0623\u0644\u064A\u0646\u064A"}),(0,it.jsx)("button",{type:"button","aria-label":"\u0625\u062E\u0641\u0627\u0621",onClick:()=>{var q;o(!1),(q=window.sessionStorage)==null||q.setItem(md,"1")},children:"\xD7"})]}),!l&&(0,it.jsxs)("button",{type:"button",className:"gh-help__fab",onClick:Lt,"aria-label":"\u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631",children:[(0,it.jsx)("span",{"aria-hidden":"true",children:"\u2726"})," \u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631"]}),l&&(0,it.jsxs)("section",{className:"gh-help__panel",role:"dialog","aria-label":"\u0645\u0633\u0627\u0639\u062F\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u0642",children:[(0,it.jsxs)("header",{children:[(0,it.jsxs)("div",{children:[(0,it.jsx)("strong",{children:"\u0645\u0633\u0627\u0639\u062F\u0629 GIRLHOOD"}),(0,it.jsx)("small",{children:"\u0646\u062E\u062A\u0627\u0631 \u0645\u0639\u0643 \u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u0648\u0627\u0644\u0645\u0642\u0627\u0633"})]}),(0,it.jsx)("button",{type:"button","aria-label":"\u0625\u063A\u0644\u0627\u0642",onClick:()=>n(!1),children:"\xD7"})]}),(0,it.jsxs)("div",{className:"gh-help__body","aria-live":"polite",children:[s.map(q=>(0,it.jsxs)("div",{className:`gh-help__msg gh-help__msg--${q.from}`,children:[q.text&&(0,it.jsx)("p",{children:bl(q.text)}),q.cards&&(0,it.jsx)("div",{className:"gh-help__cards",children:q.cards.map(ue)}),q.whatsapp&&(0,it.jsx)("a",{className:"gh-help__wa",target:"_blank",rel:"noopener noreferrer",href:`${N_}?text=${encodeURIComponent(q.whatsapp)}`,children:"\u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628"})]},q.id)),v&&(0,it.jsx)("p",{className:"gh-help__note",role:"alert",children:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A."}),(0,it.jsx)("div",{className:"gh-help__chips",children:g.map(q=>(0,it.jsx)("button",{type:"button",onClick:q.run,children:bl(q.label)},q.label))}),(0,it.jsx)("div",{ref:p})]}),(0,it.jsxs)("form",{onSubmit:Vt,children:[(0,it.jsx)("input",{value:f,onChange:q=>d(q.target.value),placeholder:"\u0627\u0643\u062A\u0628\u064A \u0633\u0624\u0627\u0644\u0643\u2026","aria-label":"\u0627\u0643\u062A\u0628\u064A \u0633\u0624\u0627\u0644\u0643",maxLength:200}),(0,it.jsx)("button",{type:"submit",children:"\u0625\u0631\u0633\u0627\u0644"})]})]})]}):null}var zt=K(vt()),U_=t=>Array.isArray(t)?t.map(e=>e&&typeof e=="object"?Object.fromEntries(Object.entries(e).map(([a,i])=>[a.split(".").pop(),i])):e):t,Ui=t=>{let e=(e0.components||[]).find(i=>i.path===t),a={};for(let i of(e==null?void 0:e.fields)||[])i.value===void 0||i.value===null||/url$/.test(i.id)&&Array.isArray(i.value)||i.id!=="products"&&(a[i.id]=U_(i.value));return a},H_=new nd({defaultOptions:{queries:{staleTime:5*6e4,retry:1}}}),$s=class extends vl.Component{constructor(){super(...arguments);yd(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(a){console.warn("[gh]",this.props.name,a)}render(){return this.state.failed?null:this.props.children}};function sa(t,e,a){let i=document.createElement("div");return i.className="gh-app",i.dataset.gh=t,a(i),(0,G0.createRoot)(i).render((0,zt.jsx)(Qp,{client:H_,children:(0,zt.jsx)($s,{name:t,children:e})})),i}var j0={"#gh-fitting":["\u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633",()=>(0,zt.jsx)(M0,{})],"#gh-atelier":["\u0627\u0644\u0623\u062A\u064A\u0644\u064A\u0647",()=>(0,zt.jsx)(ud,{data:{title:"\u0623\u062A\u064A\u0644\u064A\u0647 GIRLHOOD",subtitle:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629\u060C \u0648\u0642\u0644\u0651\u0628\u064A \u0632\u0648\u0627\u064A\u0627\u0647\u0627\u060C \u0648\u0642\u0631\u0651\u0628\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"}})],"#gh-studio":["\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0644\u062A\u0635\u0645\u064A\u0645",()=>(0,zt.jsx)(A0,{})]};function G_(){let[t,e]=(0,vl.useState)(location.hash);(0,vl.useEffect)(()=>{let l=()=>e(location.hash);return addEventListener("hashchange",l),()=>removeEventListener("hashchange",l)},[]);let a=j0[t];if((0,vl.useEffect)(()=>{document.documentElement.style.overflow=a?"hidden":""},[a]),!a)return null;let i=()=>{history.pushState("",document.title,location.pathname+location.search),e("")};return(0,zt.jsxs)("div",{className:"gh-overlay",role:"dialog","aria-modal":"true","aria-label":a[0],children:[(0,zt.jsxs)("div",{className:"gh-overlay__bar",children:[(0,zt.jsx)("strong",{children:a[0]}),(0,zt.jsx)("button",{type:"button",onClick:i,"aria-label":"\u0625\u063A\u0644\u0627\u0642",children:"\u2715"})]}),(0,zt.jsx)($s,{name:t,children:a[1]()},t)]})}function U0(){if(window.__ghStarted||!window.salla)return;window.__ghStarted=!0;let t=document.createElement("style");t.id="gh-port-css",t.textContent=t0,document.head.appendChild(t),sa("pages",(0,zt.jsx)(G_,{}),r=>document.body.appendChild(r)),sa("assistant",(0,zt.jsx)(L0,{}),r=>document.body.appendChild(r));let e=document.querySelector(".store-header ul.main-menu");if(e)for(let[r,[o]]of Object.entries(j0)){let s=document.createElement("li");s.className="root-level gh-menu-item",s.innerHTML=`<a href="${r}"><span>${o}</span></a>`,e.appendChild(s)}if(!document.body.classList.contains("index"))return;let a=r=>document.querySelector(r),i=r=>o=>{var u;let s=a(r);s?s.after(o):(u=a("footer"))==null||u.before(o)},l=r=>a("footer.store-footer").before(r),n=a(".s-block--hero-slider");n&&(sa("hero",(0,zt.jsx)(o0,{data:{...Ui("home.gh-hero"),button_url:"#gh-atelier"}}),r=>n.before(r)),n.style.display="none"),sa("rack",(0,zt.jsx)(u0,{data:Ui("home.gh-rack")}),i(".s-block--categories")),sa("showcase",(0,zt.jsx)(ud,{data:{title:"\u0627\u0644\u0623\u062A\u064A\u0644\u064A\u0647",subtitle:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0648\u0642\u0631\u0651\u0628\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"}}),i(".s-block.fixed-product")),sa("fabrics",(0,zt.jsx)(g0,{data:Ui("home.gh-fabrics")}),l),sa("size",(0,zt.jsx)(m0,{data:Ui("home.gh-size-calc")}),l),sa("studio-band",(0,zt.jsx)(p0,{data:{...Ui("home.gh-studio-band"),button_url:"#gh-studio"}}),l),sa("reels",(0,zt.jsx)(b0,{data:Ui("home.gh-reels")}),l),sa("instagram",(0,zt.jsx)(y0,{data:{...Ui("home.gh-instagram"),profile_url:"https://www.instagram.com/girlhoodabaya.sa"}}),l),sa("trust",(0,zt.jsx)(h0,{data:Ui("home.gh-trust")}),l)}var H0=()=>{var t;return(t=window.salla)!=null&&t.onReady?window.salla.onReady(U0):U0()};document.readyState==="complete"?H0():addEventListener("load",H0);})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
