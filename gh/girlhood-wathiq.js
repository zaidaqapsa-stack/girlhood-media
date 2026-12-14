(()=>{var P0=Object.create;var iu=Object.defineProperty;var ty=Object.getOwnPropertyDescriptor;var ey=Object.getOwnPropertyNames;var ay=Object.getPrototypeOf,iy=Object.prototype.hasOwnProperty;var xd=t=>{throw TypeError(t)};var ly=(t,e,a)=>e in t?iu(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var ca=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var ny=(t,e,a,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of ey(e))!iy.call(t,l)&&l!==a&&iu(t,l,{get:()=>e[l],enumerable:!(i=ty(e,l))||i.enumerable});return t};var F=(t,e,a)=>(a=t!=null?P0(ay(t)):{},ny(e||!t||!t.__esModule?iu(a,"default",{value:t,enumerable:!0}):a,t));var wd=(t,e,a)=>ly(t,typeof e!="symbol"?e+"":e,a),lu=(t,e,a)=>e.has(t)||xd("Cannot "+a);var g=(t,e,a)=>(lu(t,e,"read from private field"),a?a.call(t):e.get(t)),L=(t,e,a)=>e.has(t)?xd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,a),q=(t,e,a,i)=>(lu(t,e,"write to private field"),i?i.call(t,a):e.set(t,a),a),W=(t,e,a)=>(lu(t,e,"access private method"),a);var Hn=(t,e,a,i)=>({set _(l){q(t,e,l,a)},get _(){return g(t,e,i)}});var Cd=ca(Z=>{"use strict";var ou=Symbol.for("react.transitional.element"),ry=Symbol.for("react.portal"),oy=Symbol.for("react.fragment"),sy=Symbol.for("react.strict_mode"),uy=Symbol.for("react.profiler"),cy=Symbol.for("react.consumer"),py=Symbol.for("react.context"),dy=Symbol.for("react.forward_ref"),fy=Symbol.for("react.suspense"),hy=Symbol.for("react.memo"),Td=Symbol.for("react.lazy"),gy=Symbol.for("react.activity"),Sd=Symbol.iterator;function my(t){return t===null||typeof t!="object"?null:(t=Sd&&t[Sd]||t["@@iterator"],typeof t=="function"?t:null)}var Od={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Md=Object.assign,Ad={};function Sl(t,e,a){this.props=t,this.context=e,this.refs=Ad,this.updater=a||Od}Sl.prototype.isReactComponent={};Sl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Sl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function qd(){}qd.prototype=Sl.prototype;function su(t,e,a){this.props=t,this.context=e,this.refs=Ad,this.updater=a||Od}var uu=su.prototype=new qd;uu.constructor=su;Md(uu,Sl.prototype);uu.isPureReactComponent=!0;var kd=Array.isArray;function ru(){}var mt={H:null,A:null,T:null,S:null},Dd=Object.prototype.hasOwnProperty;function cu(t,e,a){var i=a.ref;return{$$typeof:ou,type:t,key:e,ref:i!==void 0?i:null,props:a}}function by(t,e){return cu(t.type,e,t.props)}function pu(t){return typeof t=="object"&&t!==null&&t.$$typeof===ou}function yy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var zd=/\/+/g;function nu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?yy(""+t.key):e.toString(36)}function vy(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(ru,ru):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function wl(t,e,a,i,l){var n=typeof t;(n==="undefined"||n==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(n){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case ou:case ry:r=!0;break;case Td:return r=t._init,wl(r(t._payload),e,a,i,l)}}if(r)return l=l(t),r=i===""?"."+nu(t,0):i,kd(l)?(a="",r!=null&&(a=r.replace(zd,"$&/")+"/"),wl(l,e,a,"",function(c){return c})):l!=null&&(pu(l)&&(l=by(l,a+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(zd,"$&/")+"/")+r)),e.push(l)),1;r=0;var o=i===""?".":i+":";if(kd(t))for(var s=0;s<t.length;s++)i=t[s],n=o+nu(i,s),r+=wl(i,e,a,n,l);else if(s=my(t),typeof s=="function")for(t=s.call(t),s=0;!(i=t.next()).done;)i=i.value,n=o+nu(i,s++),r+=wl(i,e,a,n,l);else if(n==="object"){if(typeof t.then=="function")return wl(vy(t),e,a,i,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function eo(t,e,a){if(t==null)return t;var i=[],l=0;return wl(t,i,"","",function(n){return e.call(a,n,l++)}),i}function _y(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ed=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xy={map:eo,forEach:function(t,e,a){eo(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return eo(t,function(){e++}),e},toArray:function(t){return eo(t,function(e){return e})||[]},only:function(t){if(!pu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Z.Activity=gy;Z.Children=xy;Z.Component=Sl;Z.Fragment=oy;Z.Profiler=uy;Z.PureComponent=su;Z.StrictMode=sy;Z.Suspense=fy;Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=mt;Z.__COMPILER_RUNTIME={__proto__:null,c:function(t){return mt.H.useMemoCache(t)}};Z.cache=function(t){return function(){return t.apply(null,arguments)}};Z.cacheSignal=function(){return null};Z.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=Md({},t.props),l=t.key;if(e!=null)for(n in e.key!==void 0&&(l=""+e.key),e)!Dd.call(e,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&e.ref===void 0||(i[n]=e[n]);var n=arguments.length-2;if(n===1)i.children=a;else if(1<n){for(var r=Array(n),o=0;o<n;o++)r[o]=arguments[o+2];i.children=r}return cu(t.type,l,i)};Z.createContext=function(t){return t={$$typeof:py,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:cy,_context:t},t};Z.createElement=function(t,e,a){var i,l={},n=null;if(e!=null)for(i in e.key!==void 0&&(n=""+e.key),e)Dd.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(l[i]=e[i]);var r=arguments.length-2;if(r===1)l.children=a;else if(1<r){for(var o=Array(r),s=0;s<r;s++)o[s]=arguments[s+2];l.children=o}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)l[i]===void 0&&(l[i]=r[i]);return cu(t,n,l)};Z.createRef=function(){return{current:null}};Z.forwardRef=function(t){return{$$typeof:dy,render:t}};Z.isValidElement=pu;Z.lazy=function(t){return{$$typeof:Td,_payload:{_status:-1,_result:t},_init:_y}};Z.memo=function(t,e){return{$$typeof:hy,type:t,compare:e===void 0?null:e}};Z.startTransition=function(t){var e=mt.T,a={};mt.T=a;try{var i=t(),l=mt.S;l!==null&&l(a,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(ru,Ed)}catch(n){Ed(n)}finally{e!==null&&a.types!==null&&(e.types=a.types),mt.T=e}};Z.unstable_useCacheRefresh=function(){return mt.H.useCacheRefresh()};Z.use=function(t){return mt.H.use(t)};Z.useActionState=function(t,e,a){return mt.H.useActionState(t,e,a)};Z.useCallback=function(t,e){return mt.H.useCallback(t,e)};Z.useContext=function(t){return mt.H.useContext(t)};Z.useDebugValue=function(){};Z.useDeferredValue=function(t,e){return mt.H.useDeferredValue(t,e)};Z.useEffect=function(t,e){return mt.H.useEffect(t,e)};Z.useEffectEvent=function(t){return mt.H.useEffectEvent(t)};Z.useId=function(){return mt.H.useId()};Z.useImperativeHandle=function(t,e,a){return mt.H.useImperativeHandle(t,e,a)};Z.useInsertionEffect=function(t,e){return mt.H.useInsertionEffect(t,e)};Z.useLayoutEffect=function(t,e){return mt.H.useLayoutEffect(t,e)};Z.useMemo=function(t,e){return mt.H.useMemo(t,e)};Z.useOptimistic=function(t,e){return mt.H.useOptimistic(t,e)};Z.useReducer=function(t,e,a){return mt.H.useReducer(t,e,a)};Z.useRef=function(t){return mt.H.useRef(t)};Z.useState=function(t){return mt.H.useState(t)};Z.useSyncExternalStore=function(t,e,a){return mt.H.useSyncExternalStore(t,e,a)};Z.useTransition=function(){return mt.H.useTransition()};Z.version="19.2.8"});var Ft=ca((px,Nd)=>{"use strict";Nd.exports=Cd()});var Xd=ca(St=>{"use strict";function gu(t,e){var a=t.length;t.push(e);t:for(;0<a;){var i=a-1>>>1,l=t[i];if(0<ao(l,e))t[i]=e,t[a]=l,a=i;else break t}}function pa(t){return t.length===0?null:t[0]}function lo(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var i=0,l=t.length,n=l>>>1;i<n;){var r=2*(i+1)-1,o=t[r],s=r+1,c=t[s];if(0>ao(o,a))s<l&&0>ao(c,o)?(t[i]=c,t[s]=a,i=s):(t[i]=o,t[r]=a,i=r);else if(s<l&&0>ao(c,a))t[i]=c,t[s]=a,i=s;else break t}}return e}function ao(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}St.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Rd=performance,St.unstable_now=function(){return Rd.now()}):(du=Date,Ld=du.now(),St.unstable_now=function(){return du.now()-Ld});var Rd,du,Ld,Ta=[],ti=[],wy=1,Ye=null,se=3,mu=!1,Gn=!1,Bn=!1,bu=!1,Gd=typeof setTimeout=="function"?setTimeout:null,Bd=typeof clearTimeout=="function"?clearTimeout:null,Ud=typeof setImmediate!="undefined"?setImmediate:null;function io(t){for(var e=pa(ti);e!==null;){if(e.callback===null)lo(ti);else if(e.startTime<=t)lo(ti),e.sortIndex=e.expirationTime,gu(Ta,e);else break;e=pa(ti)}}function yu(t){if(Bn=!1,io(t),!Gn)if(pa(Ta)!==null)Gn=!0,zl||(zl=!0,kl());else{var e=pa(ti);e!==null&&vu(yu,e.startTime-t)}}var zl=!1,jn=-1,jd=5,Qd=-1;function Yd(){return bu?!0:!(St.unstable_now()-Qd<jd)}function fu(){if(bu=!1,zl){var t=St.unstable_now();Qd=t;var e=!0;try{t:{Gn=!1,Bn&&(Bn=!1,Bd(jn),jn=-1),mu=!0;var a=se;try{e:{for(io(t),Ye=pa(Ta);Ye!==null&&!(Ye.expirationTime>t&&Yd());){var i=Ye.callback;if(typeof i=="function"){Ye.callback=null,se=Ye.priorityLevel;var l=i(Ye.expirationTime<=t);if(t=St.unstable_now(),typeof l=="function"){Ye.callback=l,io(t),e=!0;break e}Ye===pa(Ta)&&lo(Ta),io(t)}else lo(Ta);Ye=pa(Ta)}if(Ye!==null)e=!0;else{var n=pa(ti);n!==null&&vu(yu,n.startTime-t),e=!1}}break t}finally{Ye=null,se=a,mu=!1}e=void 0}}finally{e?kl():zl=!1}}}var kl;typeof Ud=="function"?kl=function(){Ud(fu)}:typeof MessageChannel!="undefined"?(hu=new MessageChannel,Hd=hu.port2,hu.port1.onmessage=fu,kl=function(){Hd.postMessage(null)}):kl=function(){Gd(fu,0)};var hu,Hd;function vu(t,e){jn=Gd(function(){t(St.unstable_now())},e)}St.unstable_IdlePriority=5;St.unstable_ImmediatePriority=1;St.unstable_LowPriority=4;St.unstable_NormalPriority=3;St.unstable_Profiling=null;St.unstable_UserBlockingPriority=2;St.unstable_cancelCallback=function(t){t.callback=null};St.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):jd=0<t?Math.floor(1e3/t):5};St.unstable_getCurrentPriorityLevel=function(){return se};St.unstable_next=function(t){switch(se){case 1:case 2:case 3:var e=3;break;default:e=se}var a=se;se=e;try{return t()}finally{se=a}};St.unstable_requestPaint=function(){bu=!0};St.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=se;se=t;try{return e()}finally{se=a}};St.unstable_scheduleCallback=function(t,e,a){var i=St.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?i+a:i):a=i,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,t={id:wy++,callback:e,priorityLevel:t,startTime:a,expirationTime:l,sortIndex:-1},a>i?(t.sortIndex=a,gu(ti,t),pa(Ta)===null&&t===pa(ti)&&(Bn?(Bd(jn),jn=-1):Bn=!0,vu(yu,a-i))):(t.sortIndex=l,gu(Ta,t),Gn||mu||(Gn=!0,zl||(zl=!0,kl()))),t};St.unstable_shouldYield=Yd;St.unstable_wrapCallback=function(t){var e=se;return function(){var a=se;se=e;try{return t.apply(this,arguments)}finally{se=a}}}});var Vd=ca((fx,Zd)=>{"use strict";Zd.exports=Xd()});var Fd=ca(fe=>{"use strict";var Sy=Ft();function Kd(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ei(){}var de={d:{f:ei,r:function(){throw Error(Kd(522))},D:ei,C:ei,L:ei,m:ei,X:ei,S:ei,M:ei},p:0,findDOMNode:null},ky=Symbol.for("react.portal");function zy(t,e,a){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ky,key:i==null?null:""+i,children:t,containerInfo:e,implementation:a}}var Qn=Sy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function no(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=de;fe.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Kd(299));return zy(t,e,null,a)};fe.flushSync=function(t){var e=Qn.T,a=de.p;try{if(Qn.T=null,de.p=2,t)return t()}finally{Qn.T=e,de.p=a,de.d.f()}};fe.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,de.d.C(t,e))};fe.prefetchDNS=function(t){typeof t=="string"&&de.d.D(t)};fe.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,i=no(a,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,n=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?de.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:l,fetchPriority:n}):a==="script"&&de.d.X(t,{crossOrigin:i,integrity:l,fetchPriority:n,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};fe.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=no(e.as,e.crossOrigin);de.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&de.d.M(t)};fe.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,i=no(a,e.crossOrigin);de.d.L(t,a,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};fe.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=no(e.as,e.crossOrigin);de.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else de.d.m(t)};fe.requestFormReset=function(t){de.d.r(t)};fe.unstable_batchedUpdates=function(t,e){return t(e)};fe.useFormState=function(t,e,a){return Qn.H.useFormState(t,e,a)};fe.useFormStatus=function(){return Qn.H.useHostTransitionStatus()};fe.version="19.2.8"});var Wd=ca((gx,$d)=>{"use strict";function Jd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jd)}catch(t){console.error(t)}}Jd(),$d.exports=Fd()});var cb=ca(qs=>{"use strict";var $t=Vd(),kh=Ft(),Ey=Wd();function S(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Or(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function Eh(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Th(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Id(t){if(Or(t)!==t)throw Error(S(188))}function Ty(t){var e=t.alternate;if(!e){if(e=Or(t),e===null)throw Error(S(188));return e!==t?null:t}for(var a=t,i=e;;){var l=a.return;if(l===null)break;var n=l.alternate;if(n===null){if(i=l.return,i!==null){a=i;continue}break}if(l.child===n.child){for(n=l.child;n;){if(n===a)return Id(l),t;if(n===i)return Id(l),e;n=n.sibling}throw Error(S(188))}if(a.return!==i.return)a=l,i=n;else{for(var r=!1,o=l.child;o;){if(o===a){r=!0,a=l,i=n;break}if(o===i){r=!0,i=l,a=n;break}o=o.sibling}if(!r){for(o=n.child;o;){if(o===a){r=!0,a=n,i=l;break}if(o===i){r=!0,i=n,a=l;break}o=o.sibling}if(!r)throw Error(S(189))}}if(a.alternate!==i)throw Error(S(190))}if(a.tag!==3)throw Error(S(188));return a.stateNode.current===a?t:e}function Oh(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Oh(t),e!==null)return e;t=t.sibling}return null}var vt=Object.assign,Oy=Symbol.for("react.element"),ro=Symbol.for("react.transitional.element"),$n=Symbol.for("react.portal"),ql=Symbol.for("react.fragment"),Mh=Symbol.for("react.strict_mode"),Pu=Symbol.for("react.profiler"),Ah=Symbol.for("react.consumer"),Ra=Symbol.for("react.context"),Fc=Symbol.for("react.forward_ref"),tc=Symbol.for("react.suspense"),ec=Symbol.for("react.suspense_list"),Jc=Symbol.for("react.memo"),ai=Symbol.for("react.lazy"),ac=Symbol.for("react.activity"),My=Symbol.for("react.memo_cache_sentinel"),Pd=Symbol.iterator;function Yn(t){return t===null||typeof t!="object"?null:(t=Pd&&t[Pd]||t["@@iterator"],typeof t=="function"?t:null)}var Ay=Symbol.for("react.client.reference");function ic(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ay?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ql:return"Fragment";case Pu:return"Profiler";case Mh:return"StrictMode";case tc:return"Suspense";case ec:return"SuspenseList";case ac:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case $n:return"Portal";case Ra:return t.displayName||"Context";case Ah:return(t._context.displayName||"Context")+".Consumer";case Fc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Jc:return e=t.displayName||null,e!==null?e:ic(t.type)||"Memo";case ai:e=t._payload,t=t._init;try{return ic(t(e))}catch{}}return null}var Wn=Array.isArray,Q=kh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot=Ey.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Fi={pending:!1,data:null,method:null,action:null},lc=[],Dl=-1;function ma(t){return{current:t}}function te(t){0>Dl||(t.current=lc[Dl],lc[Dl]=null,Dl--)}function gt(t,e){Dl++,lc[Dl]=t.current,t.current=e}var ga=ma(null),hr=ma(null),fi=ma(null),Bo=ma(null);function jo(t,e){switch(gt(fi,e),gt(hr,t),gt(ga,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?oh(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=oh(e),t=$m(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(ga),gt(ga,t)}function $l(){te(ga),te(hr),te(fi)}function nc(t){t.memoizedState!==null&&gt(Bo,t);var e=ga.current,a=$m(e,t.type);e!==a&&(gt(hr,t),gt(ga,a))}function Qo(t){hr.current===t&&(te(ga),te(hr)),Bo.current===t&&(te(Bo),zr._currentValue=Fi)}var _u,tf;function Xi(t){if(_u===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);_u=e&&e[1]||"",tf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+_u+t+tf}var xu=!1;function wu(t,e){if(!t||xu)return"";xu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(d){var u=d}Reflect.construct(t,[],b)}else{try{b.call()}catch(d){u=d}t.call(b.prototype)}}else{try{throw Error()}catch(d){u=d}(b=t())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(d){if(d&&u&&typeof d.stack=="string")return[d.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=i.DetermineComponentFrameRoot(),r=n[0],o=n[1];if(r&&o){var s=r.split(`
`),c=o.split(`
`);for(l=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(i===s.length||l===c.length)for(i=s.length-1,l=c.length-1;1<=i&&0<=l&&s[i]!==c[l];)l--;for(;1<=i&&0<=l;i--,l--)if(s[i]!==c[l]){if(i!==1||l!==1)do if(i--,l--,0>l||s[i]!==c[l]){var f=`
`+s[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=l);break}}}finally{xu=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xi(a):""}function qy(t,e){switch(t.tag){case 26:case 27:case 5:return Xi(t.type);case 16:return Xi("Lazy");case 13:return t.child!==e&&e!==null?Xi("Suspense Fallback"):Xi("Suspense");case 19:return Xi("SuspenseList");case 0:case 15:return wu(t.type,!1);case 11:return wu(t.type.render,!1);case 1:return wu(t.type,!0);case 31:return Xi("Activity");default:return""}}function ef(t){try{var e="",a=null;do e+=qy(t,a),a=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var rc=Object.prototype.hasOwnProperty,$c=$t.unstable_scheduleCallback,Su=$t.unstable_cancelCallback,Dy=$t.unstable_shouldYield,Cy=$t.unstable_requestPaint,Ce=$t.unstable_now,Ny=$t.unstable_getCurrentPriorityLevel,qh=$t.unstable_ImmediatePriority,Dh=$t.unstable_UserBlockingPriority,Yo=$t.unstable_NormalPriority,Ry=$t.unstable_LowPriority,Ch=$t.unstable_IdlePriority,Ly=$t.log,Uy=$t.unstable_setDisableYieldValue,Mr=null,Ne=null;function si(t){if(typeof Ly=="function"&&Uy(t),Ne&&typeof Ne.setStrictMode=="function")try{Ne.setStrictMode(Mr,t)}catch{}}var Re=Math.clz32?Math.clz32:By,Hy=Math.log,Gy=Math.LN2;function By(t){return t>>>=0,t===0?32:31-(Hy(t)/Gy|0)|0}var oo=256,so=262144,uo=4194304;function Zi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function gs(t,e,a){var i=t.pendingLanes;if(i===0)return 0;var l=0,n=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~n,i!==0?l=Zi(i):(r&=o,r!==0?l=Zi(r):a||(a=o&~t,a!==0&&(l=Zi(a))))):(o=i&~n,o!==0?l=Zi(o):r!==0?l=Zi(r):a||(a=i&~t,a!==0&&(l=Zi(a)))),l===0?0:e!==0&&e!==l&&(e&n)===0&&(n=l&-l,a=e&-e,n>=a||n===32&&(a&4194048)!==0)?e:l}function Ar(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function jy(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nh(){var t=uo;return uo<<=1,(uo&62914560)===0&&(uo=4194304),t}function ku(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function qr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Qy(t,e,a,i,l,n){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,s=t.expirationTimes,c=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Re(a),b=1<<f;o[f]=0,s[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}a&=~b}i!==0&&Rh(t,i,0),n!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=n&~(r&~e))}function Rh(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Re(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|a&261930}function Lh(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var i=31-Re(a),l=1<<i;l&e|t[i]&e&&(t[i]|=e),a&=~l}}function Uh(t,e){var a=e&-e;return a=(a&42)!==0?1:Wc(a),(a&(t.suspendedLanes|e))!==0?0:a}function Wc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ic(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Hh(){var t=ot.p;return t!==0?t:(t=window.event,t===void 0?32:ob(t.type))}function af(t,e){var a=ot.p;try{return ot.p=t,e()}finally{ot.p=a}}var Ei=Math.random().toString(36).slice(2),ae="__reactFiber$"+Ei,ze="__reactProps$"+Ei,sn="__reactContainer$"+Ei,oc="__reactEvents$"+Ei,Yy="__reactListeners$"+Ei,Xy="__reactHandles$"+Ei,lf="__reactResources$"+Ei,Dr="__reactMarker$"+Ei;function Pc(t){delete t[ae],delete t[ze],delete t[oc],delete t[Yy],delete t[Xy]}function Cl(t){var e=t[ae];if(e)return e;for(var a=t.parentNode;a;){if(e=a[sn]||a[ae]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=dh(t);t!==null;){if(a=t[ae])return a;t=dh(t)}return e}t=a,a=t.parentNode}return null}function un(t){if(t=t[ae]||t[sn]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function In(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(S(33))}function Yl(t){var e=t[lf];return e||(e=t[lf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Pt(t){t[Dr]=!0}var Gh=new Set,Bh={};function ll(t,e){Wl(t,e),Wl(t+"Capture",e)}function Wl(t,e){for(Bh[t]=e,t=0;t<e.length;t++)Gh.add(e[t])}var Zy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nf={},rf={};function Vy(t){return rc.call(rf,t)?!0:rc.call(nf,t)?!1:Zy.test(t)?rf[t]=!0:(nf[t]=!0,!1)}function zo(t,e,a){if(Vy(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function co(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Oa(t,e,a,i){if(i===null)t.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+i)}}function Ze(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jh(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ky(t,e,a){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var l=i.get,n=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(r){a=""+r,n.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function sc(t){if(!t._valueTracker){var e=jh(t)?"checked":"value";t._valueTracker=Ky(t,e,""+t[e])}}function Qh(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),i="";return t&&(i=jh(t)?t.checked?"true":"false":t.value),t=i,t!==a?(e.setValue(t),!0):!1}function Xo(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch{return t.body}}var Fy=/[\n"\\]/g;function Fe(t){return t.replace(Fy,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function uc(t,e,a,i,l,n,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ze(e)):t.value!==""+Ze(e)&&(t.value=""+Ze(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?cc(t,r,Ze(e)):a!=null?cc(t,r,Ze(a)):i!=null&&t.removeAttribute("value"),l==null&&n!=null&&(t.defaultChecked=!!n),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Ze(o):t.removeAttribute("name")}function Yh(t,e,a,i,l,n,r,o){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(t.type=n),e!=null||a!=null){if(!(n!=="submit"&&n!=="reset"||e!=null)){sc(t);return}a=a!=null?""+Ze(a):"",e=e!=null?""+Ze(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:l,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),sc(t)}function cc(t,e,a){e==="number"&&Xo(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Xl(t,e,a,i){if(t=t.options,e){e={};for(var l=0;l<a.length;l++)e["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=e.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&i&&(t[a].defaultSelected=!0)}else{for(a=""+Ze(a),e=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,i&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Xh(t,e,a){if(e!=null&&(e=""+Ze(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ze(a):""}function Zh(t,e,a,i){if(e==null){if(i!=null){if(a!=null)throw Error(S(92));if(Wn(i)){if(1<i.length)throw Error(S(93));i=i[0]}a=i}a==null&&(a=""),e=a}a=Ze(e),t.defaultValue=a,i=t.textContent,i===a&&i!==""&&i!==null&&(t.value=i),sc(t)}function Il(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var Jy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function of(t,e,a){var i=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,a):typeof a!="number"||a===0||Jy.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Vh(t,e,a){if(e!=null&&typeof e!="object")throw Error(S(62));if(t=t.style,a!=null){for(var i in a)!a.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var l in e)i=e[l],e.hasOwnProperty(l)&&a[l]!==i&&of(t,l,i)}else for(var n in e)e.hasOwnProperty(n)&&of(t,n,e[n])}function tp(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $y=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Eo(t){return Wy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function La(){}var pc=null;function ep(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Nl=null,Zl=null;function sf(t){var e=un(t);if(e&&(t=e.stateNode)){var a=t[ze]||null;t:switch(t=e.stateNode,e.type){case"input":if(uc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Fe(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var i=a[e];if(i!==t&&i.form===t.form){var l=i[ze]||null;if(!l)throw Error(S(90));uc(i,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<a.length;e++)i=a[e],i.form===t.form&&Qh(i)}break t;case"textarea":Xh(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Xl(t,!!a.multiple,e,!1)}}}var zu=!1;function Kh(t,e,a){if(zu)return t(e,a);zu=!0;try{var i=t(e);return i}finally{if(zu=!1,(Nl!==null||Zl!==null)&&(Ts(),Nl&&(e=Nl,t=Zl,Zl=Nl=null,sf(e),t)))for(e=0;e<t.length;e++)sf(t[e])}}function gr(t,e){var a=t.stateNode;if(a===null)return null;var i=a[ze]||null;if(i===null)return null;a=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(S(231,e,typeof a));return a}var ja=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),dc=!1;if(ja)try{El={},Object.defineProperty(El,"passive",{get:function(){dc=!0}}),window.addEventListener("test",El,El),window.removeEventListener("test",El,El)}catch{dc=!1}var El,ui=null,ap=null,To=null;function Fh(){if(To)return To;var t,e=ap,a=e.length,i,l="value"in ui?ui.value:ui.textContent,n=l.length;for(t=0;t<a&&e[t]===l[t];t++);var r=a-t;for(i=1;i<=r&&e[a-i]===l[n-i];i++);return To=l.slice(t,1<i?1-i:void 0)}function Oo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function po(){return!0}function uf(){return!1}function Ee(t){function e(a,i,l,n,r){this._reactName=a,this._targetInst=l,this.type=i,this.nativeEvent=n,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(n):n[o]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?po:uf,this.isPropagationStopped=uf,this}return vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=po)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=po)},persist:function(){},isPersistent:po}),e}var nl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ms=Ee(nl),Cr=vt({},nl,{view:0,detail:0}),Iy=Ee(Cr),Eu,Tu,Xn,bs=vt({},Cr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ip,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xn&&(Xn&&t.type==="mousemove"?(Eu=t.screenX-Xn.screenX,Tu=t.screenY-Xn.screenY):Tu=Eu=0,Xn=t),Eu)},movementY:function(t){return"movementY"in t?t.movementY:Tu}}),cf=Ee(bs),Py=vt({},bs,{dataTransfer:0}),tv=Ee(Py),ev=vt({},Cr,{relatedTarget:0}),Ou=Ee(ev),av=vt({},nl,{animationName:0,elapsedTime:0,pseudoElement:0}),iv=Ee(av),lv=vt({},nl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nv=Ee(lv),rv=vt({},nl,{data:0}),pf=Ee(rv),ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=uv[t])?!!e[t]:!1}function ip(){return cv}var pv=vt({},Cr,{key:function(t){if(t.key){var e=ov[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Oo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ip,charCode:function(t){return t.type==="keypress"?Oo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Oo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dv=Ee(pv),fv=vt({},bs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=Ee(fv),hv=vt({},Cr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ip}),gv=Ee(hv),mv=vt({},nl,{propertyName:0,elapsedTime:0,pseudoElement:0}),bv=Ee(mv),yv=vt({},bs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vv=Ee(yv),_v=vt({},nl,{newState:0,oldState:0}),xv=Ee(_v),wv=[9,13,27,32],lp=ja&&"CompositionEvent"in window,er=null;ja&&"documentMode"in document&&(er=document.documentMode);var Sv=ja&&"TextEvent"in window&&!er,Jh=ja&&(!lp||er&&8<er&&11>=er),ff=" ",hf=!1;function $h(t,e){switch(t){case"keyup":return wv.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wh(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rl=!1;function kv(t,e){switch(t){case"compositionend":return Wh(e);case"keypress":return e.which!==32?null:(hf=!0,ff);case"textInput":return t=e.data,t===ff&&hf?null:t;default:return null}}function zv(t,e){if(Rl)return t==="compositionend"||!lp&&$h(t,e)?(t=Fh(),To=ap=ui=null,Rl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Jh&&e.locale!=="ko"?null:e.data;default:return null}}var Ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Ev[t.type]:e==="textarea"}function Ih(t,e,a,i){Nl?Zl?Zl.push(i):Zl=[i]:Nl=i,e=ss(e,"onChange"),0<e.length&&(a=new ms("onChange","change",null,a,i),t.push({event:a,listeners:e}))}var ar=null,mr=null;function Tv(t){Km(t,0)}function ys(t){var e=In(t);if(Qh(e))return t}function mf(t,e){if(t==="change")return e}var Ph=!1;ja&&(ja?(ho="oninput"in document,ho||(Mu=document.createElement("div"),Mu.setAttribute("oninput","return;"),ho=typeof Mu.oninput=="function"),fo=ho):fo=!1,Ph=fo&&(!document.documentMode||9<document.documentMode));var fo,ho,Mu;function bf(){ar&&(ar.detachEvent("onpropertychange",tg),mr=ar=null)}function tg(t){if(t.propertyName==="value"&&ys(mr)){var e=[];Ih(e,mr,t,ep(t)),Kh(Tv,e)}}function Ov(t,e,a){t==="focusin"?(bf(),ar=e,mr=a,ar.attachEvent("onpropertychange",tg)):t==="focusout"&&bf()}function Mv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ys(mr)}function Av(t,e){if(t==="click")return ys(e)}function qv(t,e){if(t==="input"||t==="change")return ys(e)}function Dv(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ue=typeof Object.is=="function"?Object.is:Dv;function br(t,e){if(Ue(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),i=Object.keys(e);if(a.length!==i.length)return!1;for(i=0;i<a.length;i++){var l=a[i];if(!rc.call(e,l)||!Ue(t[l],e[l]))return!1}return!0}function yf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vf(t,e){var a=yf(t);t=0;for(var i;a;){if(a.nodeType===3){if(i=t+a.textContent.length,t<=e&&i>=e)return{node:a,offset:e-t};t=i}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=yf(a)}}function eg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?eg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ag(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Xo(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Xo(t.document)}return e}function np(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Cv=ja&&"documentMode"in document&&11>=document.documentMode,Ll=null,fc=null,ir=null,hc=!1;function _f(t,e,a){var i=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hc||Ll==null||Ll!==Xo(i)||(i=Ll,"selectionStart"in i&&np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ir&&br(ir,i)||(ir=i,i=ss(fc,"onSelect"),0<i.length&&(e=new ms("onSelect","select",null,e,a),t.push({event:e,listeners:i}),e.target=Ll)))}function Yi(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Ul={animationend:Yi("Animation","AnimationEnd"),animationiteration:Yi("Animation","AnimationIteration"),animationstart:Yi("Animation","AnimationStart"),transitionrun:Yi("Transition","TransitionRun"),transitionstart:Yi("Transition","TransitionStart"),transitioncancel:Yi("Transition","TransitionCancel"),transitionend:Yi("Transition","TransitionEnd")},Au={},ig={};ja&&(ig=document.createElement("div").style,"AnimationEvent"in window||(delete Ul.animationend.animation,delete Ul.animationiteration.animation,delete Ul.animationstart.animation),"TransitionEvent"in window||delete Ul.transitionend.transition);function rl(t){if(Au[t])return Au[t];if(!Ul[t])return t;var e=Ul[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in ig)return Au[t]=e[a];return t}var lg=rl("animationend"),ng=rl("animationiteration"),rg=rl("animationstart"),Nv=rl("transitionrun"),Rv=rl("transitionstart"),Lv=rl("transitioncancel"),og=rl("transitionend"),sg=new Map,gc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gc.push("scrollEnd");function na(t,e){sg.set(t,e),ll(e,[t])}var Zo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Xe=[],Hl=0,rp=0;function vs(){for(var t=Hl,e=rp=Hl=0;e<t;){var a=Xe[e];Xe[e++]=null;var i=Xe[e];Xe[e++]=null;var l=Xe[e];Xe[e++]=null;var n=Xe[e];if(Xe[e++]=null,i!==null&&l!==null){var r=i.pending;r===null?l.next=l:(l.next=r.next,r.next=l),i.pending=l}n!==0&&ug(a,l,n)}}function _s(t,e,a,i){Xe[Hl++]=t,Xe[Hl++]=e,Xe[Hl++]=a,Xe[Hl++]=i,rp|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function op(t,e,a,i){return _s(t,e,a,i),Vo(t)}function ol(t,e){return _s(t,null,null,e),Vo(t)}function ug(t,e,a){t.lanes|=a;var i=t.alternate;i!==null&&(i.lanes|=a);for(var l=!1,n=t.return;n!==null;)n.childLanes|=a,i=n.alternate,i!==null&&(i.childLanes|=a),n.tag===22&&(t=n.stateNode,t===null||t._visibility&1||(l=!0)),t=n,n=n.return;return t.tag===3?(n=t.stateNode,l&&e!==null&&(l=31-Re(a),t=n.hiddenUpdates,i=t[l],i===null?t[l]=[e]:i.push(e),e.lane=a|536870912),n):null}function Vo(t){if(50<dr)throw dr=0,Lc=null,Error(S(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Gl={};function Uv(t,e,a,i){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qe(t,e,a,i){return new Uv(t,e,a,i)}function sp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ha(t,e){var a=t.alternate;return a===null?(a=qe(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function cg(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Mo(t,e,a,i,l,n){var r=0;if(i=t,typeof t=="function")sp(t)&&(r=1);else if(typeof t=="string")r=B1(t,a,ga.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case ac:return t=qe(31,a,e,l),t.elementType=ac,t.lanes=n,t;case ql:return Ji(a.children,l,n,e);case Mh:r=8,l|=24;break;case Pu:return t=qe(12,a,e,l|2),t.elementType=Pu,t.lanes=n,t;case tc:return t=qe(13,a,e,l),t.elementType=tc,t.lanes=n,t;case ec:return t=qe(19,a,e,l),t.elementType=ec,t.lanes=n,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ra:r=10;break t;case Ah:r=9;break t;case Fc:r=11;break t;case Jc:r=14;break t;case ai:r=16,i=null;break t}r=29,a=Error(S(130,t===null?"null":typeof t,"")),i=null}return e=qe(r,a,e,l),e.elementType=t,e.type=i,e.lanes=n,e}function Ji(t,e,a,i){return t=qe(7,t,i,e),t.lanes=a,t}function qu(t,e,a){return t=qe(6,t,null,e),t.lanes=a,t}function pg(t){var e=qe(18,null,null,0);return e.stateNode=t,e}function Du(t,e,a){return e=qe(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var xf=new WeakMap;function Je(t,e){if(typeof t=="object"&&t!==null){var a=xf.get(t);return a!==void 0?a:(e={value:t,source:e,stack:ef(e)},xf.set(t,e),e)}return{value:t,source:e,stack:ef(e)}}var Bl=[],jl=0,Ko=null,yr=0,Ve=[],Ke=0,wi=null,da=1,fa="";function Ca(t,e){Bl[jl++]=yr,Bl[jl++]=Ko,Ko=t,yr=e}function dg(t,e,a){Ve[Ke++]=da,Ve[Ke++]=fa,Ve[Ke++]=wi,wi=t;var i=da;t=fa;var l=32-Re(i)-1;i&=~(1<<l),a+=1;var n=32-Re(e)+l;if(30<n){var r=l-l%5;n=(i&(1<<r)-1).toString(32),i>>=r,l-=r,da=1<<32-Re(e)+l|a<<l|i,fa=n+t}else da=1<<n|a<<l|i,fa=t}function up(t){t.return!==null&&(Ca(t,1),dg(t,1,0))}function cp(t){for(;t===Ko;)Ko=Bl[--jl],Bl[jl]=null,yr=Bl[--jl],Bl[jl]=null;for(;t===wi;)wi=Ve[--Ke],Ve[Ke]=null,fa=Ve[--Ke],Ve[Ke]=null,da=Ve[--Ke],Ve[Ke]=null}function fg(t,e){Ve[Ke++]=da,Ve[Ke++]=fa,Ve[Ke++]=wi,da=e.id,fa=e.overflow,wi=t}var ie=null,yt=null,at=!1,hi=null,$e=!1,mc=Error(S(519));function Si(t){var e=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw vr(Je(e,t)),mc}function wf(t){var e=t.stateNode,a=t.type,i=t.memoizedProps;switch(e[ae]=t,e[ze]=i,a){case"dialog":I("cancel",e),I("close",e);break;case"iframe":case"object":case"embed":I("load",e);break;case"video":case"audio":for(a=0;a<Sr.length;a++)I(Sr[a],e);break;case"source":I("error",e);break;case"img":case"image":case"link":I("error",e),I("load",e);break;case"details":I("toggle",e);break;case"input":I("invalid",e),Yh(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":I("invalid",e);break;case"textarea":I("invalid",e),Zh(e,i.value,i.defaultValue,i.children)}a=i.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||i.suppressHydrationWarning===!0||Jm(e.textContent,a)?(i.popover!=null&&(I("beforetoggle",e),I("toggle",e)),i.onScroll!=null&&I("scroll",e),i.onScrollEnd!=null&&I("scrollend",e),i.onClick!=null&&(e.onclick=La),e=!0):e=!1,e||Si(t,!0)}function Sf(t){for(ie=t.return;ie;)switch(ie.tag){case 5:case 31:case 13:$e=!1;return;case 27:case 3:$e=!0;return;default:ie=ie.return}}function Tl(t){if(t!==ie)return!1;if(!at)return Sf(t),at=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jc(t.type,t.memoizedProps)),a=!a),a&&yt&&Si(t),Sf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));yt=ph(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));yt=ph(t)}else e===27?(e=yt,Ti(t.type)?(t=Zc,Zc=null,yt=t):yt=e):yt=ie?Ie(t.stateNode.nextSibling):null;return!0}function Pi(){yt=ie=null,at=!1}function Cu(){var t=hi;return t!==null&&(Se===null?Se=t:Se.push.apply(Se,t),hi=null),t}function vr(t){hi===null?hi=[t]:hi.push(t)}var bc=ma(null),sl=null,Ua=null;function li(t,e,a){gt(bc,e._currentValue),e._currentValue=a}function Ga(t){t._currentValue=bc.current,te(bc)}function yc(t,e,a){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===a)break;t=t.return}}function vc(t,e,a,i){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var n=l.dependencies;if(n!==null){var r=l.child;n=n.firstContext;t:for(;n!==null;){var o=n;n=l;for(var s=0;s<e.length;s++)if(o.context===e[s]){n.lanes|=a,o=n.alternate,o!==null&&(o.lanes|=a),yc(n.return,a,t),i||(r=null);break t}n=o.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(S(341));r.lanes|=a,n=r.alternate,n!==null&&(n.lanes|=a),yc(r,a,t),r=null}else r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===t){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function cn(t,e,a,i){t=null;for(var l=e,n=!1;l!==null;){if(!n){if((l.flags&524288)!==0)n=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(S(387));if(r=r.memoizedProps,r!==null){var o=l.type;Ue(l.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(l===Bo.current){if(r=l.alternate,r===null)throw Error(S(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(zr):t=[zr])}l=l.return}t!==null&&vc(e,t,a,i),e.flags|=262144}function Fo(t){for(t=t.firstContext;t!==null;){if(!Ue(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function tl(t){sl=t,Ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function le(t){return hg(sl,t)}function go(t,e){return sl===null&&tl(t),hg(t,e)}function hg(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ua===null){if(t===null)throw Error(S(308));Ua=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ua=Ua.next=e;return a}var Hv=typeof AbortController!="undefined"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},Gv=$t.unstable_scheduleCallback,Bv=$t.unstable_NormalPriority,Qt={$$typeof:Ra,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pp(){return{controller:new Hv,data:new Map,refCount:0}}function Nr(t){t.refCount--,t.refCount===0&&Gv(Bv,function(){t.controller.abort()})}var lr=null,_c=0,Pl=0,Vl=null;function jv(t,e){if(lr===null){var a=lr=[];_c=0,Pl=Lp(),Vl={status:"pending",value:void 0,then:function(i){a.push(i)}}}return _c++,e.then(kf,kf),e}function kf(){if(--_c===0&&lr!==null){Vl!==null&&(Vl.status="fulfilled");var t=lr;lr=null,Pl=0,Vl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Qv(t,e){var a=[],i={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var l=0;l<a.length;l++)(0,a[l])(e)},function(l){for(i.status="rejected",i.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),i}var zf=Q.S;Q.S=function(t,e){Om=Ce(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&jv(t,e),zf!==null&&zf(t,e)};var $i=ma(null);function dp(){var t=$i.current;return t!==null?t:ht.pooledCache}function Ao(t,e){e===null?gt($i,$i.current):gt($i,e.pool)}function gg(){var t=dp();return t===null?null:{parent:Qt._currentValue,pool:t}}var pn=Error(S(460)),fp=Error(S(474)),xs=Error(S(542)),Jo={then:function(){}};function Ef(t){return t=t.status,t==="fulfilled"||t==="rejected"}function mg(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(La,La),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Of(t),t;default:if(typeof e.status=="string")e.then(La,La);else{if(t=ht,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=i}},function(i){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Of(t),t}throw Wi=e,pn}}function Vi(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Wi=a,pn):a}}var Wi=null;function Tf(){if(Wi===null)throw Error(S(459));var t=Wi;return Wi=null,t}function Of(t){if(t===pn||t===xs)throw Error(S(483))}var Kl=null,_r=0;function mo(t){var e=_r;return _r+=1,Kl===null&&(Kl=[]),mg(Kl,t,e)}function Zn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function bo(t,e){throw e.$$typeof===Oy?Error(S(525)):(t=Object.prototype.toString.call(e),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function bg(t){function e(h,p){if(t){var m=h.deletions;m===null?(h.deletions=[p],h.flags|=16):m.push(p)}}function a(h,p){if(!t)return null;for(;p!==null;)e(h,p),p=p.sibling;return null}function i(h){for(var p=new Map;h!==null;)h.key!==null?p.set(h.key,h):p.set(h.index,h),h=h.sibling;return p}function l(h,p){return h=Ha(h,p),h.index=0,h.sibling=null,h}function n(h,p,m){return h.index=m,t?(m=h.alternate,m!==null?(m=m.index,m<p?(h.flags|=67108866,p):m):(h.flags|=67108866,p)):(h.flags|=1048576,p)}function r(h){return t&&h.alternate===null&&(h.flags|=67108866),h}function o(h,p,m,y){return p===null||p.tag!==6?(p=qu(m,h.mode,y),p.return=h,p):(p=l(p,m),p.return=h,p)}function s(h,p,m,y){var v=m.type;return v===ql?f(h,p,m.props.children,y,m.key):p!==null&&(p.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===ai&&Vi(v)===p.type)?(p=l(p,m.props),Zn(p,m),p.return=h,p):(p=Mo(m.type,m.key,m.props,null,h.mode,y),Zn(p,m),p.return=h,p)}function c(h,p,m,y){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=Du(m,h.mode,y),p.return=h,p):(p=l(p,m.children||[]),p.return=h,p)}function f(h,p,m,y,v){return p===null||p.tag!==7?(p=Ji(m,h.mode,y,v),p.return=h,p):(p=l(p,m),p.return=h,p)}function b(h,p,m){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=qu(""+p,h.mode,m),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ro:return m=Mo(p.type,p.key,p.props,null,h.mode,m),Zn(m,p),m.return=h,m;case $n:return p=Du(p,h.mode,m),p.return=h,p;case ai:return p=Vi(p),b(h,p,m)}if(Wn(p)||Yn(p))return p=Ji(p,h.mode,m,null),p.return=h,p;if(typeof p.then=="function")return b(h,mo(p),m);if(p.$$typeof===Ra)return b(h,go(h,p),m);bo(h,p)}return null}function u(h,p,m,y){var v=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return v!==null?null:o(h,p,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ro:return m.key===v?s(h,p,m,y):null;case $n:return m.key===v?c(h,p,m,y):null;case ai:return m=Vi(m),u(h,p,m,y)}if(Wn(m)||Yn(m))return v!==null?null:f(h,p,m,y,null);if(typeof m.then=="function")return u(h,p,mo(m),y);if(m.$$typeof===Ra)return u(h,p,go(h,m),y);bo(h,m)}return null}function d(h,p,m,y,v){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(m)||null,o(p,h,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ro:return h=h.get(y.key===null?m:y.key)||null,s(p,h,y,v);case $n:return h=h.get(y.key===null?m:y.key)||null,c(p,h,y,v);case ai:return y=Vi(y),d(h,p,m,y,v)}if(Wn(y)||Yn(y))return h=h.get(m)||null,f(p,h,y,v,null);if(typeof y.then=="function")return d(h,p,m,mo(y),v);if(y.$$typeof===Ra)return d(h,p,m,go(p,y),v);bo(p,y)}return null}function _(h,p,m,y){for(var v=null,T=null,z=p,M=p=0,A=null;z!==null&&M<m.length;M++){z.index>M?(A=z,z=null):A=z.sibling;var N=u(h,z,m[M],y);if(N===null){z===null&&(z=A);break}t&&z&&N.alternate===null&&e(h,z),p=n(N,p,M),T===null?v=N:T.sibling=N,T=N,z=A}if(M===m.length)return a(h,z),at&&Ca(h,M),v;if(z===null){for(;M<m.length;M++)z=b(h,m[M],y),z!==null&&(p=n(z,p,M),T===null?v=z:T.sibling=z,T=z);return at&&Ca(h,M),v}for(z=i(z);M<m.length;M++)A=d(z,h,M,m[M],y),A!==null&&(t&&A.alternate!==null&&z.delete(A.key===null?M:A.key),p=n(A,p,M),T===null?v=A:T.sibling=A,T=A);return t&&z.forEach(function(B){return e(h,B)}),at&&Ca(h,M),v}function x(h,p,m,y){if(m==null)throw Error(S(151));for(var v=null,T=null,z=p,M=p=0,A=null,N=m.next();z!==null&&!N.done;M++,N=m.next()){z.index>M?(A=z,z=null):A=z.sibling;var B=u(h,z,N.value,y);if(B===null){z===null&&(z=A);break}t&&z&&B.alternate===null&&e(h,z),p=n(B,p,M),T===null?v=B:T.sibling=B,T=B,z=A}if(N.done)return a(h,z),at&&Ca(h,M),v;if(z===null){for(;!N.done;M++,N=m.next())N=b(h,N.value,y),N!==null&&(p=n(N,p,M),T===null?v=N:T.sibling=N,T=N);return at&&Ca(h,M),v}for(z=i(z);!N.done;M++,N=m.next())N=d(z,h,M,N.value,y),N!==null&&(t&&N.alternate!==null&&z.delete(N.key===null?M:N.key),p=n(N,p,M),T===null?v=N:T.sibling=N,T=N);return t&&z.forEach(function(zt){return e(h,zt)}),at&&Ca(h,M),v}function O(h,p,m,y){if(typeof m=="object"&&m!==null&&m.type===ql&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ro:t:{for(var v=m.key;p!==null;){if(p.key===v){if(v=m.type,v===ql){if(p.tag===7){a(h,p.sibling),y=l(p,m.props.children),y.return=h,h=y;break t}}else if(p.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===ai&&Vi(v)===p.type){a(h,p.sibling),y=l(p,m.props),Zn(y,m),y.return=h,h=y;break t}a(h,p);break}else e(h,p);p=p.sibling}m.type===ql?(y=Ji(m.props.children,h.mode,y,m.key),y.return=h,h=y):(y=Mo(m.type,m.key,m.props,null,h.mode,y),Zn(y,m),y.return=h,h=y)}return r(h);case $n:t:{for(v=m.key;p!==null;){if(p.key===v)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){a(h,p.sibling),y=l(p,m.children||[]),y.return=h,h=y;break t}else{a(h,p);break}else e(h,p);p=p.sibling}y=Du(m,h.mode,y),y.return=h,h=y}return r(h);case ai:return m=Vi(m),O(h,p,m,y)}if(Wn(m))return _(h,p,m,y);if(Yn(m)){if(v=Yn(m),typeof v!="function")throw Error(S(150));return m=v.call(m),x(h,p,m,y)}if(typeof m.then=="function")return O(h,p,mo(m),y);if(m.$$typeof===Ra)return O(h,p,go(h,m),y);bo(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,p!==null&&p.tag===6?(a(h,p.sibling),y=l(p,m),y.return=h,h=y):(a(h,p),y=qu(m,h.mode,y),y.return=h,h=y),r(h)):a(h,p)}return function(h,p,m,y){try{_r=0;var v=O(h,p,m,y);return Kl=null,v}catch(z){if(z===pn||z===xs)throw z;var T=qe(29,z,null,h.mode);return T.lanes=y,T.return=h,T}}}var el=bg(!0),yg=bg(!1),ii=!1;function hp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function gi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function mi(t,e,a){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(rt&2)!==0){var l=i.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),i.pending=e,e=Vo(t),ug(t,null,a),e}return _s(t,i,e,a),Vo(t)}function nr(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,a|=i,e.lanes=a,Lh(t,a)}}function Nu(t,e){var a=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,a===i)){var l=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};n===null?l=n=r:n=n.next=r,a=a.next}while(a!==null);n===null?l=n=e:n=n.next=e}else l=n=e;a={baseState:i.baseState,firstBaseUpdate:l,lastBaseUpdate:n,shared:i.shared,callbacks:i.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var wc=!1;function rr(){if(wc){var t=Vl;if(t!==null)throw t}}function or(t,e,a,i){wc=!1;var l=t.updateQueue;ii=!1;var n=l.firstBaseUpdate,r=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var s=o,c=s.next;s.next=null,r===null?n=c:r.next=c,r=s;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=s))}if(n!==null){var b=l.baseState;r=0,f=c=s=null,o=n;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(et&u)===u:(i&u)===u){u!==0&&u===Pl&&(wc=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=t,x=o;u=e;var O=a;switch(x.tag){case 1:if(_=x.payload,typeof _=="function"){b=_.call(O,b,u);break t}b=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,u=typeof _=="function"?_.call(O,b,u):_,u==null)break t;b=vt({},b,u);break t;case 2:ii=!0}}u=o.callback,u!==null&&(t.flags|=64,d&&(t.flags|=8192),d=l.callbacks,d===null?l.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,s=b):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;d=o,o=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);f===null&&(s=b),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=f,n===null&&(l.shared.lanes=0),zi|=r,t.lanes=r,t.memoizedState=b}}function vg(t,e){if(typeof t!="function")throw Error(S(191,t));t.call(e)}function _g(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)vg(a[t],e)}var tn=ma(null),$o=ma(0);function Mf(t,e){t=Za,gt($o,t),gt(tn,e),Za=t|e.baseLanes}function Sc(){gt($o,Za),gt(tn,tn.current)}function gp(){Za=$o.current,te(tn),te($o)}var He=ma(null),We=null;function ni(t){var e=t.alternate;gt(Nt,Nt.current&1),gt(He,t),We===null&&(e===null||tn.current!==null||e.memoizedState!==null)&&(We=t)}function kc(t){gt(Nt,Nt.current),gt(He,t),We===null&&(We=t)}function xg(t){t.tag===22?(gt(Nt,Nt.current),gt(He,t),We===null&&(We=t)):ri(t)}function ri(){gt(Nt,Nt.current),gt(He,He.current)}function Ae(t){te(He),We===t&&(We=null),te(Nt)}var Nt=ma(0);function Wo(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yc(a)||Xc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qa=0,K=null,ft=null,Bt=null,Io=!1,Fl=!1,al=!1,Po=0,xr=0,Jl=null,Yv=0;function qt(){throw Error(S(321))}function mp(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Ue(t[a],e[a]))return!1;return!0}function bp(t,e,a,i,l,n){return Qa=n,K=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Q.H=t===null||t.memoizedState===null?Ig:Op,al=!1,n=a(i,l),al=!1,Fl&&(n=Sg(e,a,i,l)),wg(t),n}function wg(t){Q.H=wr;var e=ft!==null&&ft.next!==null;if(Qa=0,Bt=ft=K=null,Io=!1,xr=0,Jl=null,e)throw Error(S(300));t===null||Yt||(t=t.dependencies,t!==null&&Fo(t)&&(Yt=!0))}function Sg(t,e,a,i){K=t;var l=0;do{if(Fl&&(Jl=null),xr=0,Fl=!1,25<=l)throw Error(S(301));if(l+=1,Bt=ft=null,t.updateQueue!=null){var n=t.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}Q.H=Pg,n=e(a,i)}while(Fl);return n}function Xv(){var t=Q.H,e=t.useState()[0];return e=typeof e.then=="function"?Rr(e):e,t=t.useState()[0],(ft!==null?ft.memoizedState:null)!==t&&(K.flags|=1024),e}function yp(){var t=Po!==0;return Po=0,t}function vp(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function _p(t){if(Io){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Io=!1}Qa=0,Bt=ft=K=null,Fl=!1,xr=Po=0,Jl=null}function he(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?K.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function Rt(){if(ft===null){var t=K.alternate;t=t!==null?t.memoizedState:null}else t=ft.next;var e=Bt===null?K.memoizedState:Bt.next;if(e!==null)Bt=e,ft=t;else{if(t===null)throw K.alternate===null?Error(S(467)):Error(S(310));ft=t,t={memoizedState:ft.memoizedState,baseState:ft.baseState,baseQueue:ft.baseQueue,queue:ft.queue,next:null},Bt===null?K.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function ws(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rr(t){var e=xr;return xr+=1,Jl===null&&(Jl=[]),t=mg(Jl,t,e),e=K,(Bt===null?e.memoizedState:Bt.next)===null&&(e=e.alternate,Q.H=e===null||e.memoizedState===null?Ig:Op),t}function Ss(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Rr(t);if(t.$$typeof===Ra)return le(t)}throw Error(S(438,String(t)))}function xp(t){var e=null,a=K.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var i=K.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=ws(),K.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),i=0;i<t;i++)a[i]=My;return e.index++,a}function Ya(t,e){return typeof e=="function"?e(t):e}function qo(t){var e=Rt();return wp(e,ft,t)}function wp(t,e,a){var i=t.queue;if(i===null)throw Error(S(311));i.lastRenderedReducer=a;var l=t.baseQueue,n=i.pending;if(n!==null){if(l!==null){var r=l.next;l.next=n.next,n.next=r}e.baseQueue=l=n,i.pending=null}if(n=t.baseState,l===null)t.memoizedState=n;else{e=l.next;var o=r=null,s=null,c=e,f=!1;do{var b=c.lane&-536870913;if(b!==c.lane?(et&b)===b:(Qa&b)===b){var u=c.revertLane;if(u===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),b===Pl&&(f=!0);else if((Qa&u)===u){c=c.next,u===Pl&&(f=!0);continue}else b={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=b,r=n):s=s.next=b,K.lanes|=u,zi|=u;b=c.action,al&&a(n,b),n=c.hasEagerState?c.eagerState:a(n,b)}else u={lane:b,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=u,r=n):s=s.next=u,K.lanes|=b,zi|=b;c=c.next}while(c!==null&&c!==e);if(s===null?r=n:s.next=o,!Ue(n,t.memoizedState)&&(Yt=!0,f&&(a=Vl,a!==null)))throw a;t.memoizedState=n,t.baseState=r,t.baseQueue=s,i.lastRenderedState=n}return l===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Ru(t){var e=Rt(),a=e.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=t;var i=a.dispatch,l=a.pending,n=e.memoizedState;if(l!==null){a.pending=null;var r=l=l.next;do n=t(n,r.action),r=r.next;while(r!==l);Ue(n,e.memoizedState)||(Yt=!0),e.memoizedState=n,e.baseQueue===null&&(e.baseState=n),a.lastRenderedState=n}return[n,i]}function kg(t,e,a){var i=K,l=Rt(),n=at;if(n){if(a===void 0)throw Error(S(407));a=a()}else a=e();var r=!Ue((ft||l).memoizedState,a);if(r&&(l.memoizedState=a,Yt=!0),l=l.queue,Sp(Tg.bind(null,i,l,t),[t]),l.getSnapshot!==e||r||Bt!==null&&Bt.memoizedState.tag&1){if(i.flags|=2048,en(9,{destroy:void 0},Eg.bind(null,i,l,a,e),null),ht===null)throw Error(S(349));n||(Qa&127)!==0||zg(i,e,a)}return a}function zg(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=K.updateQueue,e===null?(e=ws(),K.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Eg(t,e,a,i){e.value=a,e.getSnapshot=i,Og(e)&&Mg(t)}function Tg(t,e,a){return a(function(){Og(e)&&Mg(t)})}function Og(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Ue(t,a)}catch{return!0}}function Mg(t){var e=ol(t,2);e!==null&&ke(e,t,2)}function zc(t){var e=he();if(typeof t=="function"){var a=t;if(t=a(),al){si(!0);try{a()}finally{si(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},e}function Ag(t,e,a,i){return t.baseState=a,wp(t,ft,typeof i=="function"?i:Ya)}function Zv(t,e,a,i,l){if(zs(t))throw Error(S(485));if(t=e.action,t!==null){var n={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){n.listeners.push(r)}};Q.T!==null?a(!0):n.isTransition=!1,i(n),a=e.pending,a===null?(n.next=e.pending=n,qg(e,n)):(n.next=a.next,e.pending=a.next=n)}}function qg(t,e){var a=e.action,i=e.payload,l=t.state;if(e.isTransition){var n=Q.T,r={};Q.T=r;try{var o=a(l,i),s=Q.S;s!==null&&s(r,o),Af(t,e,o)}catch(c){Ec(t,e,c)}finally{n!==null&&r.types!==null&&(n.types=r.types),Q.T=n}}else try{n=a(l,i),Af(t,e,n)}catch(c){Ec(t,e,c)}}function Af(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(i){qf(t,e,i)},function(i){return Ec(t,e,i)}):qf(t,e,a)}function qf(t,e,a){e.status="fulfilled",e.value=a,Dg(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,qg(t,a)))}function Ec(t,e,a){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=a,Dg(e),e=e.next;while(e!==i)}t.action=null}function Dg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Cg(t,e){return e}function Df(t,e){if(at){var a=ht.formState;if(a!==null){t:{var i=K;if(at){if(yt){e:{for(var l=yt,n=$e;l.nodeType!==8;){if(!n){l=null;break e}if(l=Ie(l.nextSibling),l===null){l=null;break e}}n=l.data,l=n==="F!"||n==="F"?l:null}if(l){yt=Ie(l.nextSibling),i=l.data==="F!";break t}}Si(i)}i=!1}i&&(e=a[0])}}return a=he(),a.memoizedState=a.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:e},a.queue=i,a=Jg.bind(null,K,i),i.dispatch=a,i=zc(!1),n=Tp.bind(null,K,!1,i.queue),i=he(),l={state:e,dispatch:null,action:t,pending:null},i.queue=l,a=Zv.bind(null,K,l,n,a),l.dispatch=a,i.memoizedState=t,[e,a,!1]}function Cf(t){var e=Rt();return Ng(e,ft,t)}function Ng(t,e,a){if(e=wp(t,e,Cg)[0],t=qo(Ya)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Rr(e)}catch(r){throw r===pn?xs:r}else i=e;e=Rt();var l=e.queue,n=l.dispatch;return a!==e.memoizedState&&(K.flags|=2048,en(9,{destroy:void 0},Vv.bind(null,l,a),null)),[i,n,t]}function Vv(t,e){t.action=e}function Nf(t){var e=Rt(),a=ft;if(a!==null)return Ng(e,a,t);Rt(),e=e.memoizedState,a=Rt();var i=a.queue.dispatch;return a.memoizedState=t,[e,i,!1]}function en(t,e,a,i){return t={tag:t,create:a,deps:i,inst:e,next:null},e=K.updateQueue,e===null&&(e=ws(),K.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(i=a.next,a.next=t,t.next=i,e.lastEffect=t),t}function Rg(){return Rt().memoizedState}function Do(t,e,a,i){var l=he();K.flags|=t,l.memoizedState=en(1|e,{destroy:void 0},a,i===void 0?null:i)}function ks(t,e,a,i){var l=Rt();i=i===void 0?null:i;var n=l.memoizedState.inst;ft!==null&&i!==null&&mp(i,ft.memoizedState.deps)?l.memoizedState=en(e,n,a,i):(K.flags|=t,l.memoizedState=en(1|e,n,a,i))}function Rf(t,e){Do(8390656,8,t,e)}function Sp(t,e){ks(2048,8,t,e)}function Kv(t){K.flags|=4;var e=K.updateQueue;if(e===null)e=ws(),K.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Lg(t){var e=Rt().memoizedState;return Kv({ref:e,nextImpl:t}),function(){if((rt&2)!==0)throw Error(S(440));return e.impl.apply(void 0,arguments)}}function Ug(t,e){return ks(4,2,t,e)}function Hg(t,e){return ks(4,4,t,e)}function Gg(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Bg(t,e,a){a=a!=null?a.concat([t]):null,ks(4,4,Gg.bind(null,e,t),a)}function kp(){}function jg(t,e){var a=Rt();e=e===void 0?null:e;var i=a.memoizedState;return e!==null&&mp(e,i[1])?i[0]:(a.memoizedState=[t,e],t)}function Qg(t,e){var a=Rt();e=e===void 0?null:e;var i=a.memoizedState;if(e!==null&&mp(e,i[1]))return i[0];if(i=t(),al){si(!0);try{t()}finally{si(!1)}}return a.memoizedState=[i,e],i}function zp(t,e,a){return a===void 0||(Qa&1073741824)!==0&&(et&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Am(),K.lanes|=t,zi|=t,a)}function Yg(t,e,a,i){return Ue(a,e)?a:tn.current!==null?(t=zp(t,a,i),Ue(t,e)||(Yt=!0),t):(Qa&42)===0||(Qa&1073741824)!==0&&(et&261930)===0?(Yt=!0,t.memoizedState=a):(t=Am(),K.lanes|=t,zi|=t,e)}function Xg(t,e,a,i,l){var n=ot.p;ot.p=n!==0&&8>n?n:8;var r=Q.T,o={};Q.T=o,Tp(t,!1,e,a);try{var s=l(),c=Q.S;if(c!==null&&c(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var f=Qv(s,i);sr(t,e,f,Le(t))}else sr(t,e,i,Le(t))}catch(b){sr(t,e,{then:function(){},status:"rejected",reason:b},Le())}finally{ot.p=n,r!==null&&o.types!==null&&(r.types=o.types),Q.T=r}}function Fv(){}function Tc(t,e,a,i){if(t.tag!==5)throw Error(S(476));var l=Zg(t).queue;Xg(t,l,e,Fi,a===null?Fv:function(){return Vg(t),a(i)})}function Zg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Fi,baseState:Fi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:Fi},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Vg(t){var e=Zg(t);e.next===null&&(e=t.alternate.memoizedState),sr(t,e.next.queue,{},Le())}function Ep(){return le(zr)}function Kg(){return Rt().memoizedState}function Fg(){return Rt().memoizedState}function Jv(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Le();t=gi(a);var i=mi(e,t,a);i!==null&&(ke(i,e,a),nr(i,e,a)),e={cache:pp()},t.payload=e;return}e=e.return}}function $v(t,e,a){var i=Le();a={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},zs(t)?$g(e,a):(a=op(t,e,a,i),a!==null&&(ke(a,t,i),Wg(a,e,i)))}function Jg(t,e,a){var i=Le();sr(t,e,a,i)}function sr(t,e,a,i){var l={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(zs(t))$g(e,l);else{var n=t.alternate;if(t.lanes===0&&(n===null||n.lanes===0)&&(n=e.lastRenderedReducer,n!==null))try{var r=e.lastRenderedState,o=n(r,a);if(l.hasEagerState=!0,l.eagerState=o,Ue(o,r))return _s(t,e,l,0),ht===null&&vs(),!1}catch{}if(a=op(t,e,l,i),a!==null)return ke(a,t,i),Wg(a,e,i),!0}return!1}function Tp(t,e,a,i){if(i={lane:2,revertLane:Lp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},zs(t)){if(e)throw Error(S(479))}else e=op(t,a,i,2),e!==null&&ke(e,t,2)}function zs(t){var e=t.alternate;return t===K||e!==null&&e===K}function $g(t,e){Fl=Io=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Wg(t,e,a){if((a&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,a|=i,e.lanes=a,Lh(t,a)}}var wr={readContext:le,use:Ss,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};wr.useEffectEvent=qt;var Ig={readContext:le,use:Ss,useCallback:function(t,e){return he().memoizedState=[t,e===void 0?null:e],t},useContext:le,useEffect:Rf,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Do(4194308,4,Gg.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Do(4194308,4,t,e)},useInsertionEffect:function(t,e){Do(4,2,t,e)},useMemo:function(t,e){var a=he();e=e===void 0?null:e;var i=t();if(al){si(!0);try{t()}finally{si(!1)}}return a.memoizedState=[i,e],i},useReducer:function(t,e,a){var i=he();if(a!==void 0){var l=a(e);if(al){si(!0);try{a(e)}finally{si(!1)}}}else l=e;return i.memoizedState=i.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},i.queue=t,t=t.dispatch=$v.bind(null,K,t),[i.memoizedState,t]},useRef:function(t){var e=he();return t={current:t},e.memoizedState=t},useState:function(t){t=zc(t);var e=t.queue,a=Jg.bind(null,K,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:kp,useDeferredValue:function(t,e){var a=he();return zp(a,t,e)},useTransition:function(){var t=zc(!1);return t=Xg.bind(null,K,t.queue,!0,!1),he().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var i=K,l=he();if(at){if(a===void 0)throw Error(S(407));a=a()}else{if(a=e(),ht===null)throw Error(S(349));(et&127)!==0||zg(i,e,a)}l.memoizedState=a;var n={value:a,getSnapshot:e};return l.queue=n,Rf(Tg.bind(null,i,n,t),[t]),i.flags|=2048,en(9,{destroy:void 0},Eg.bind(null,i,n,a,e),null),a},useId:function(){var t=he(),e=ht.identifierPrefix;if(at){var a=fa,i=da;a=(i&~(1<<32-Re(i)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Po++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=Yv++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Ep,useFormState:Df,useActionState:Df,useOptimistic:function(t){var e=he();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Tp.bind(null,K,!0,a),a.dispatch=e,[t,e]},useMemoCache:xp,useCacheRefresh:function(){return he().memoizedState=Jv.bind(null,K)},useEffectEvent:function(t){var e=he(),a={impl:t};return e.memoizedState=a,function(){if((rt&2)!==0)throw Error(S(440));return a.impl.apply(void 0,arguments)}}},Op={readContext:le,use:Ss,useCallback:jg,useContext:le,useEffect:Sp,useImperativeHandle:Bg,useInsertionEffect:Ug,useLayoutEffect:Hg,useMemo:Qg,useReducer:qo,useRef:Rg,useState:function(){return qo(Ya)},useDebugValue:kp,useDeferredValue:function(t,e){var a=Rt();return Yg(a,ft.memoizedState,t,e)},useTransition:function(){var t=qo(Ya)[0],e=Rt().memoizedState;return[typeof t=="boolean"?t:Rr(t),e]},useSyncExternalStore:kg,useId:Kg,useHostTransitionStatus:Ep,useFormState:Cf,useActionState:Cf,useOptimistic:function(t,e){var a=Rt();return Ag(a,ft,t,e)},useMemoCache:xp,useCacheRefresh:Fg};Op.useEffectEvent=Lg;var Pg={readContext:le,use:Ss,useCallback:jg,useContext:le,useEffect:Sp,useImperativeHandle:Bg,useInsertionEffect:Ug,useLayoutEffect:Hg,useMemo:Qg,useReducer:Ru,useRef:Rg,useState:function(){return Ru(Ya)},useDebugValue:kp,useDeferredValue:function(t,e){var a=Rt();return ft===null?zp(a,t,e):Yg(a,ft.memoizedState,t,e)},useTransition:function(){var t=Ru(Ya)[0],e=Rt().memoizedState;return[typeof t=="boolean"?t:Rr(t),e]},useSyncExternalStore:kg,useId:Kg,useHostTransitionStatus:Ep,useFormState:Nf,useActionState:Nf,useOptimistic:function(t,e){var a=Rt();return ft!==null?Ag(a,ft,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:xp,useCacheRefresh:Fg};Pg.useEffectEvent=Lg;function Lu(t,e,a,i){e=t.memoizedState,a=a(i,e),a=a==null?e:vt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Oc={enqueueSetState:function(t,e,a){t=t._reactInternals;var i=Le(),l=gi(i);l.payload=e,a!=null&&(l.callback=a),e=mi(t,l,i),e!==null&&(ke(e,t,i),nr(e,t,i))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var i=Le(),l=gi(i);l.tag=1,l.payload=e,a!=null&&(l.callback=a),e=mi(t,l,i),e!==null&&(ke(e,t,i),nr(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Le(),i=gi(a);i.tag=2,e!=null&&(i.callback=e),e=mi(t,i,a),e!==null&&(ke(e,t,a),nr(e,t,a))}};function Lf(t,e,a,i,l,n,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,n,r):e.prototype&&e.prototype.isPureReactComponent?!br(a,i)||!br(l,n):!0}function Uf(t,e,a,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,i),e.state!==t&&Oc.enqueueReplaceState(e,e.state,null)}function il(t,e){var a=e;if("ref"in e){a={};for(var i in e)i!=="ref"&&(a[i]=e[i])}if(t=t.defaultProps){a===e&&(a=vt({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function tm(t){Zo(t)}function em(t){console.error(t)}function am(t){Zo(t)}function ts(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Hf(t,e,a){try{var i=t.onCaughtError;i(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Mc(t,e,a){return a=gi(a),a.tag=3,a.payload={element:null},a.callback=function(){ts(t,e)},a}function im(t){return t=gi(t),t.tag=3,t}function lm(t,e,a,i){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var n=i.value;t.payload=function(){return l(n)},t.callback=function(){Hf(e,a,i)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Hf(e,a,i),typeof l!="function"&&(bi===null?bi=new Set([this]):bi.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Wv(t,e,a,i,l){if(a.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=a.alternate,e!==null&&cn(e,a,l,!0),a=He.current,a!==null){switch(a.tag){case 31:case 13:return We===null?ns():a.alternate===null&&Dt===0&&(Dt=3),a.flags&=-257,a.flags|=65536,a.lanes=l,i===Jo?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([i]):e.add(i),Ku(t,i,l)),!1;case 22:return a.flags|=65536,i===Jo?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([i]):a.add(i)),Ku(t,i,l)),!1}throw Error(S(435,a.tag))}return Ku(t,i,l),ns(),!1}if(at)return e=He.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,i!==mc&&(t=Error(S(422),{cause:i}),vr(Je(t,a)))):(i!==mc&&(e=Error(S(423),{cause:i}),vr(Je(e,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,i=Je(i,a),l=Mc(t.stateNode,i,l),Nu(t,l),Dt!==4&&(Dt=2)),!1;var n=Error(S(520),{cause:i});if(n=Je(n,a),pr===null?pr=[n]:pr.push(n),Dt!==4&&(Dt=2),e===null)return!0;i=Je(i,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Mc(a.stateNode,i,t),Nu(a,t),!1;case 1:if(e=a.type,n=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(bi===null||!bi.has(n))))return a.flags|=65536,l&=-l,a.lanes|=l,l=im(l),lm(l,t,a,i),Nu(a,l),!1}a=a.return}while(a!==null);return!1}var Mp=Error(S(461)),Yt=!1;function ee(t,e,a,i){e.child=t===null?yg(e,null,a,i):el(e,t.child,a,i)}function Gf(t,e,a,i,l){a=a.render;var n=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return tl(e),i=bp(t,e,a,r,n,l),o=yp(),t!==null&&!Yt?(vp(t,e,l),Xa(t,e,l)):(at&&o&&up(e),e.flags|=1,ee(t,e,i,l),e.child)}function Bf(t,e,a,i,l){if(t===null){var n=a.type;return typeof n=="function"&&!sp(n)&&n.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=n,nm(t,e,n,i,l)):(t=Mo(a.type,null,i,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(n=t.child,!Ap(t,l)){var r=n.memoizedProps;if(a=a.compare,a=a!==null?a:br,a(r,i)&&t.ref===e.ref)return Xa(t,e,l)}return e.flags|=1,t=Ha(n,i),t.ref=e.ref,t.return=e,e.child=t}function nm(t,e,a,i,l){if(t!==null){var n=t.memoizedProps;if(br(n,i)&&t.ref===e.ref)if(Yt=!1,e.pendingProps=i=n,Ap(t,l))(t.flags&131072)!==0&&(Yt=!0);else return e.lanes=t.lanes,Xa(t,e,l)}return Ac(t,e,a,i,l)}function rm(t,e,a,i){var l=i.children,n=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(n=n!==null?n.baseLanes|a:a,t!==null){for(i=e.child=t.child,l=0;i!==null;)l=l|i.lanes|i.childLanes,i=i.sibling;i=l&~n}else i=0,e.child=null;return jf(t,e,n,a,i)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ao(e,n!==null?n.cachePool:null),n!==null?Mf(e,n):Sc(),xg(e);else return i=e.lanes=536870912,jf(t,e,n!==null?n.baseLanes|a:a,a,i)}else n!==null?(Ao(e,n.cachePool),Mf(e,n),ri(e),e.memoizedState=null):(t!==null&&Ao(e,null),Sc(),ri(e));return ee(t,e,l,a),e.child}function Pn(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function jf(t,e,a,i,l){var n=dp();return n=n===null?null:{parent:Qt._currentValue,pool:n},e.memoizedState={baseLanes:a,cachePool:n},t!==null&&Ao(e,null),Sc(),xg(e),t!==null&&cn(t,e,i,!0),e.childLanes=l,null}function Co(t,e){return e=es({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Qf(t,e,a){return el(e,t.child,null,a),t=Co(e,e.pendingProps),t.flags|=2,Ae(e),e.memoizedState=null,t}function Iv(t,e,a){var i=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(at){if(i.mode==="hidden")return t=Co(e,i),e.lanes=536870912,Pn(null,t);if(kc(e),(t=yt)?(t=Im(t,$e),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wi!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=pg(t),a.return=e,e.child=a,ie=e,yt=null)):t=null,t===null)throw Si(e);return e.lanes=536870912,null}return Co(e,i)}var n=t.memoizedState;if(n!==null){var r=n.dehydrated;if(kc(e),l)if(e.flags&256)e.flags&=-257,e=Qf(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(S(558));else if(Yt||cn(t,e,a,!1),l=(a&t.childLanes)!==0,Yt||l){if(i=ht,i!==null&&(r=Uh(i,a),r!==0&&r!==n.retryLane))throw n.retryLane=r,ol(t,r),ke(i,t,r),Mp;ns(),e=Qf(t,e,a)}else t=n.treeContext,yt=Ie(r.nextSibling),ie=e,at=!0,hi=null,$e=!1,t!==null&&fg(e,t),e=Co(e,i),e.flags|=4096;return e}return t=Ha(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function No(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(S(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Ac(t,e,a,i,l){return tl(e),a=bp(t,e,a,i,void 0,l),i=yp(),t!==null&&!Yt?(vp(t,e,l),Xa(t,e,l)):(at&&i&&up(e),e.flags|=1,ee(t,e,a,l),e.child)}function Yf(t,e,a,i,l,n){return tl(e),e.updateQueue=null,a=Sg(e,i,a,l),wg(t),i=yp(),t!==null&&!Yt?(vp(t,e,n),Xa(t,e,n)):(at&&i&&up(e),e.flags|=1,ee(t,e,a,n),e.child)}function Xf(t,e,a,i,l){if(tl(e),e.stateNode===null){var n=Gl,r=a.contextType;typeof r=="object"&&r!==null&&(n=le(r)),n=new a(i,n),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Oc,e.stateNode=n,n._reactInternals=e,n=e.stateNode,n.props=i,n.state=e.memoizedState,n.refs={},hp(e),r=a.contextType,n.context=typeof r=="object"&&r!==null?le(r):Gl,n.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Lu(e,a,r,i),n.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(r=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),r!==n.state&&Oc.enqueueReplaceState(n,n.state,null),or(e,i,n,l),rr(),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){n=e.stateNode;var o=e.memoizedProps,s=il(a,o);n.props=s;var c=n.context,f=a.contextType;r=Gl,typeof f=="object"&&f!==null&&(r=le(f));var b=a.getDerivedStateFromProps;f=typeof b=="function"||typeof n.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(o||c!==r)&&Uf(e,n,i,r),ii=!1;var u=e.memoizedState;n.state=u,or(e,i,n,l),rr(),c=e.memoizedState,o||u!==c||ii?(typeof b=="function"&&(Lu(e,a,b,i),c=e.memoizedState),(s=ii||Lf(e,a,s,i,u,c,r))?(f||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(e.flags|=4194308)):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),n.props=i,n.state=c,n.context=r,i=s):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{n=e.stateNode,xc(t,e),r=e.memoizedProps,f=il(a,r),n.props=f,b=e.pendingProps,u=n.context,c=a.contextType,s=Gl,typeof c=="object"&&c!==null&&(s=le(c)),o=a.getDerivedStateFromProps,(c=typeof o=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(r!==b||u!==s)&&Uf(e,n,i,s),ii=!1,u=e.memoizedState,n.state=u,or(e,i,n,l),rr();var d=e.memoizedState;r!==b||u!==d||ii||t!==null&&t.dependencies!==null&&Fo(t.dependencies)?(typeof o=="function"&&(Lu(e,a,o,i),d=e.memoizedState),(f=ii||Lf(e,a,f,i,u,d,s)||t!==null&&t.dependencies!==null&&Fo(t.dependencies))?(c||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(i,d,s),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(i,d,s)),typeof n.componentDidUpdate=="function"&&(e.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof n.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=d),n.props=i,n.state=d,n.context=s,i=f):(typeof n.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return n=i,No(t,e),i=(e.flags&128)!==0,n||i?(n=e.stateNode,a=i&&typeof a.getDerivedStateFromError!="function"?null:n.render(),e.flags|=1,t!==null&&i?(e.child=el(e,t.child,null,l),e.child=el(e,null,a,l)):ee(t,e,a,l),e.memoizedState=n.state,t=e.child):t=Xa(t,e,l),t}function Zf(t,e,a,i){return Pi(),e.flags|=256,ee(t,e,a,i),e.child}var Uu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hu(t){return{baseLanes:t,cachePool:gg()}}function Gu(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=De),t}function om(t,e,a){var i=e.pendingProps,l=!1,n=(e.flags&128)!==0,r;if((r=n)||(r=t!==null&&t.memoizedState===null?!1:(Nt.current&2)!==0),r&&(l=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(at){if(l?ni(e):ri(e),(t=yt)?(t=Im(t,$e),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wi!==null?{id:da,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},a=pg(t),a.return=e,e.child=a,ie=e,yt=null)):t=null,t===null)throw Si(e);return Xc(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;return i=i.fallback,l?(ri(e),l=e.mode,o=es({mode:"hidden",children:o},l),i=Ji(i,l,a,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Hu(a),i.childLanes=Gu(t,r,a),e.memoizedState=Uu,Pn(null,i)):(ni(e),qc(e,o))}var s=t.memoizedState;if(s!==null&&(o=s.dehydrated,o!==null)){if(n)e.flags&256?(ni(e),e.flags&=-257,e=Bu(t,e,a)):e.memoizedState!==null?(ri(e),e.child=t.child,e.flags|=128,e=null):(ri(e),o=i.fallback,l=e.mode,i=es({mode:"visible",children:i.children},l),o=Ji(o,l,a,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,el(e,t.child,null,a),i=e.child,i.memoizedState=Hu(a),i.childLanes=Gu(t,r,a),e.memoizedState=Uu,e=Pn(null,i));else if(ni(e),Xc(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(S(419)),i.stack="",i.digest=r,vr({value:i,source:null,stack:null}),e=Bu(t,e,a)}else if(Yt||cn(t,e,a,!1),r=(a&t.childLanes)!==0,Yt||r){if(r=ht,r!==null&&(i=Uh(r,a),i!==0&&i!==s.retryLane))throw s.retryLane=i,ol(t,i),ke(r,t,i),Mp;Yc(o)||ns(),e=Bu(t,e,a)}else Yc(o)?(e.flags|=192,e.child=t.child,e=null):(t=s.treeContext,yt=Ie(o.nextSibling),ie=e,at=!0,hi=null,$e=!1,t!==null&&fg(e,t),e=qc(e,i.children),e.flags|=4096);return e}return l?(ri(e),o=i.fallback,l=e.mode,s=t.child,c=s.sibling,i=Ha(s,{mode:"hidden",children:i.children}),i.subtreeFlags=s.subtreeFlags&65011712,c!==null?o=Ha(c,o):(o=Ji(o,l,a,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,Pn(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Hu(a):(l=o.cachePool,l!==null?(s=Qt._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=gg(),o={baseLanes:o.baseLanes|a,cachePool:l}),i.memoizedState=o,i.childLanes=Gu(t,r,a),e.memoizedState=Uu,Pn(t.child,i)):(ni(e),a=t.child,t=a.sibling,a=Ha(a,{mode:"visible",children:i.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function qc(t,e){return e=es({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function es(t,e){return t=qe(22,t,null,e),t.lanes=0,t}function Bu(t,e,a){return el(e,t.child,null,a),t=qc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Vf(t,e,a){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),yc(t.return,e,a)}function ju(t,e,a,i,l,n){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:a,tailMode:l,treeForkCount:n}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=a,r.tailMode=l,r.treeForkCount=n)}function sm(t,e,a){var i=e.pendingProps,l=i.revealOrder,n=i.tail;i=i.children;var r=Nt.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,gt(Nt,r),ee(t,e,i,a),i=at?yr:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vf(t,a,e);else if(t.tag===19)Vf(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":for(a=e.child,l=null;a!==null;)t=a.alternate,t!==null&&Wo(t)===null&&(l=a),a=a.sibling;a=l,a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null),ju(e,!1,l,a,n,i);break;case"backwards":case"unstable_legacy-backwards":for(a=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Wo(t)===null){e.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}ju(e,!0,a,null,n,i);break;case"together":ju(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Xa(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),zi|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(cn(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(S(153));if(e.child!==null){for(t=e.child,a=Ha(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ha(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Ap(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fo(t)))}function Pv(t,e,a){switch(e.tag){case 3:jo(e,e.stateNode.containerInfo),li(e,Qt,t.memoizedState.cache),Pi();break;case 27:case 5:nc(e);break;case 4:jo(e,e.stateNode.containerInfo);break;case 10:li(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,kc(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(ni(e),e.flags|=128,null):(a&e.child.childLanes)!==0?om(t,e,a):(ni(e),t=Xa(t,e,a),t!==null?t.sibling:null);ni(e);break;case 19:var l=(t.flags&128)!==0;if(i=(a&e.childLanes)!==0,i||(cn(t,e,a,!1),i=(a&e.childLanes)!==0),l){if(i)return sm(t,e,a);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),gt(Nt,Nt.current),i)break;return null;case 22:return e.lanes=0,rm(t,e,a,e.pendingProps);case 24:li(e,Qt,t.memoizedState.cache)}return Xa(t,e,a)}function um(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Yt=!0;else{if(!Ap(t,a)&&(e.flags&128)===0)return Yt=!1,Pv(t,e,a);Yt=(t.flags&131072)!==0}else Yt=!1,at&&(e.flags&1048576)!==0&&dg(e,yr,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=Vi(e.elementType),e.type=t,typeof t=="function")sp(t)?(i=il(t,i),e.tag=1,e=Xf(null,e,t,i,a)):(e.tag=0,e=Ac(null,e,t,i,a));else{if(t!=null){var l=t.$$typeof;if(l===Fc){e.tag=11,e=Gf(null,e,t,i,a);break t}else if(l===Jc){e.tag=14,e=Bf(null,e,t,i,a);break t}}throw e=ic(t)||t,Error(S(306,e,""))}}return e;case 0:return Ac(t,e,e.type,e.pendingProps,a);case 1:return i=e.type,l=il(i,e.pendingProps),Xf(t,e,i,l,a);case 3:t:{if(jo(e,e.stateNode.containerInfo),t===null)throw Error(S(387));i=e.pendingProps;var n=e.memoizedState;l=n.element,xc(t,e),or(e,i,null,a);var r=e.memoizedState;if(i=r.cache,li(e,Qt,i),i!==n.cache&&vc(e,[Qt],a,!0),rr(),i=r.element,n.isDehydrated)if(n={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=n,e.memoizedState=n,e.flags&256){e=Zf(t,e,i,a);break t}else if(i!==l){l=Je(Error(S(424)),e),vr(l),e=Zf(t,e,i,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,yt=Ie(t.firstChild),ie=e,at=!0,hi=null,$e=!0,a=yg(e,null,i,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Pi(),i===l){e=Xa(t,e,a);break t}ee(t,e,i,a)}e=e.child}return e;case 26:return No(t,e),t===null?(a=hh(e.type,null,e.pendingProps,null))?e.memoizedState=a:at||(a=e.type,t=e.pendingProps,i=us(fi.current).createElement(a),i[ae]=e,i[ze]=t,ne(i,a,t),Pt(i),e.stateNode=i):e.memoizedState=hh(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nc(e),t===null&&at&&(i=e.stateNode=Pm(e.type,e.pendingProps,fi.current),ie=e,$e=!0,l=yt,Ti(e.type)?(Zc=l,yt=Ie(i.firstChild)):yt=l),ee(t,e,e.pendingProps.children,a),No(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&at&&((l=i=yt)&&(i=T1(i,e.type,e.pendingProps,$e),i!==null?(e.stateNode=i,ie=e,yt=Ie(i.firstChild),$e=!1,l=!0):l=!1),l||Si(e)),nc(e),l=e.type,n=e.pendingProps,r=t!==null?t.memoizedProps:null,i=n.children,jc(l,n)?i=null:r!==null&&jc(l,r)&&(e.flags|=32),e.memoizedState!==null&&(l=bp(t,e,Xv,null,null,a),zr._currentValue=l),No(t,e),ee(t,e,i,a),e.child;case 6:return t===null&&at&&((t=a=yt)&&(a=O1(a,e.pendingProps,$e),a!==null?(e.stateNode=a,ie=e,yt=null,t=!0):t=!1),t||Si(e)),null;case 13:return om(t,e,a);case 4:return jo(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=el(e,null,i,a):ee(t,e,i,a),e.child;case 11:return Gf(t,e,e.type,e.pendingProps,a);case 7:return ee(t,e,e.pendingProps,a),e.child;case 8:return ee(t,e,e.pendingProps.children,a),e.child;case 12:return ee(t,e,e.pendingProps.children,a),e.child;case 10:return i=e.pendingProps,li(e,e.type,i.value),ee(t,e,i.children,a),e.child;case 9:return l=e.type._context,i=e.pendingProps.children,tl(e),l=le(l),i=i(l),e.flags|=1,ee(t,e,i,a),e.child;case 14:return Bf(t,e,e.type,e.pendingProps,a);case 15:return nm(t,e,e.type,e.pendingProps,a);case 19:return sm(t,e,a);case 31:return Iv(t,e,a);case 22:return rm(t,e,a,e.pendingProps);case 24:return tl(e),i=le(Qt),t===null?(l=dp(),l===null&&(l=ht,n=pp(),l.pooledCache=n,n.refCount++,n!==null&&(l.pooledCacheLanes|=a),l=n),e.memoizedState={parent:i,cache:l},hp(e),li(e,Qt,l)):((t.lanes&a)!==0&&(xc(t,e),or(e,null,null,a),rr()),l=t.memoizedState,n=e.memoizedState,l.parent!==i?(l={parent:i,cache:i},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),li(e,Qt,i)):(i=n.cache,li(e,Qt,i),i!==l.cache&&vc(e,[Qt],a,!0))),ee(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(S(156,e.tag))}function Ma(t){t.flags|=4}function Qu(t,e,a,i,l){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Cm())t.flags|=8192;else throw Wi=Jo,fp}else t.flags&=-16777217}function Kf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ab(e))if(Cm())t.flags|=8192;else throw Wi=Jo,fp}function yo(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Nh():536870912,t.lanes|=e,an|=e)}function Vn(t,e){if(!at)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function bt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,i=0;if(e)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,i|=l.subtreeFlags&65011712,i|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,i|=l.subtreeFlags,i|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=i,t.childLanes=a,e}function t1(t,e,a){var i=e.pendingProps;switch(cp(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bt(e),null;case 1:return bt(e),null;case 3:return a=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Ga(Qt),$l(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tl(e)?Ma(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Cu())),bt(e),null;case 26:var l=e.type,n=e.memoizedState;return t===null?(Ma(e),n!==null?(bt(e),Kf(e,n)):(bt(e),Qu(e,l,null,i,a))):n?n!==t.memoizedState?(Ma(e),bt(e),Kf(e,n)):(bt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ma(e),bt(e),Qu(e,l,t,i,a)),null;case 27:if(Qo(e),a=fi.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ma(e);else{if(!i){if(e.stateNode===null)throw Error(S(166));return bt(e),null}t=ga.current,Tl(e)?wf(e,t):(t=Pm(l,i,a),e.stateNode=t,Ma(e))}return bt(e),null;case 5:if(Qo(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ma(e);else{if(!i){if(e.stateNode===null)throw Error(S(166));return bt(e),null}if(n=ga.current,Tl(e))wf(e,n);else{var r=us(fi.current);switch(n){case 1:n=r.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:n=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":n=r.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":n=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":n=r.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?n.multiple=!0:i.size&&(n.size=i.size);break;default:n=typeof i.is=="string"?r.createElement(l,{is:i.is}):r.createElement(l)}}n[ae]=e,n[ze]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)n.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=n;t:switch(ne(n,l,i),l){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ma(e)}}return bt(e),Qu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ma(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(S(166));if(t=fi.current,Tl(e)){if(t=e.stateNode,a=e.memoizedProps,i=null,l=ie,l!==null)switch(l.tag){case 27:case 5:i=l.memoizedProps}t[ae]=e,t=!!(t.nodeValue===a||i!==null&&i.suppressHydrationWarning===!0||Jm(t.nodeValue,a)),t||Si(e,!0)}else t=us(t).createTextNode(i),t[ae]=e,e.stateNode=t}return bt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(i=Tl(e),a!==null){if(t===null){if(!i)throw Error(S(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[ae]=e}else Pi(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;bt(e),t=!1}else a=Cu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ae(e),e):(Ae(e),null);if((e.flags&128)!==0)throw Error(S(558))}return bt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Tl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!l)throw Error(S(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[ae]=e}else Pi(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;bt(e),l=!1}else l=Cu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Ae(e),e):(Ae(e),null)}return Ae(e),(e.flags&128)!==0?(e.lanes=a,e):(a=i!==null,t=t!==null&&t.memoizedState!==null,a&&(i=e.child,l=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(l=i.alternate.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==l&&(i.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),yo(e,e.updateQueue),bt(e),null);case 4:return $l(),t===null&&Up(e.stateNode.containerInfo),bt(e),null;case 10:return Ga(e.type),bt(e),null;case 19:if(te(Nt),i=e.memoizedState,i===null)return bt(e),null;if(l=(e.flags&128)!==0,n=i.rendering,n===null)if(l)Vn(i,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(n=Wo(t),n!==null){for(e.flags|=128,Vn(i,!1),t=n.updateQueue,e.updateQueue=t,yo(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)cg(a,t),a=a.sibling;return gt(Nt,Nt.current&1|2),at&&Ca(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Ce()>is&&(e.flags|=128,l=!0,Vn(i,!1),e.lanes=4194304)}else{if(!l)if(t=Wo(n),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,yo(e,t),Vn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!n.alternate&&!at)return bt(e),null}else 2*Ce()-i.renderingStartTime>is&&a!==536870912&&(e.flags|=128,l=!0,Vn(i,!1),e.lanes=4194304);i.isBackwards?(n.sibling=e.child,e.child=n):(t=i.last,t!==null?t.sibling=n:e.child=n,i.last=n)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ce(),t.sibling=null,a=Nt.current,gt(Nt,l?a&1|2:a&1),at&&Ca(e,i.treeForkCount),t):(bt(e),null);case 22:case 23:return Ae(e),gp(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(a&536870912)!==0&&(e.flags&128)===0&&(bt(e),e.subtreeFlags&6&&(e.flags|=8192)):bt(e),a=e.updateQueue,a!==null&&yo(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==a&&(e.flags|=2048),t!==null&&te($i),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ga(Qt),bt(e),null;case 25:return null;case 30:return null}throw Error(S(156,e.tag))}function e1(t,e){switch(cp(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ga(Qt),$l(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Qo(e),null;case 31:if(e.memoizedState!==null){if(Ae(e),e.alternate===null)throw Error(S(340));Pi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ae(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(S(340));Pi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return te(Nt),null;case 4:return $l(),null;case 10:return Ga(e.type),null;case 22:case 23:return Ae(e),gp(),t!==null&&te($i),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ga(Qt),null;case 25:return null;default:return null}}function cm(t,e){switch(cp(e),e.tag){case 3:Ga(Qt),$l();break;case 26:case 27:case 5:Qo(e);break;case 4:$l();break;case 31:e.memoizedState!==null&&Ae(e);break;case 13:Ae(e);break;case 19:te(Nt);break;case 10:Ga(e.type);break;case 22:case 23:Ae(e),gp(),t!==null&&te($i);break;case 24:Ga(Qt)}}function Lr(t,e){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&t)===t){i=void 0;var n=a.create,r=a.inst;i=n(),r.destroy=i}a=a.next}while(a!==l)}}catch(o){pt(e,e.return,o)}}function ki(t,e,a){try{var i=e.updateQueue,l=i!==null?i.lastEffect:null;if(l!==null){var n=l.next;i=n;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,l=e;var s=a,c=o;try{c()}catch(f){pt(l,s,f)}}}i=i.next}while(i!==n)}}catch(f){pt(e,e.return,f)}}function pm(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{_g(e,a)}catch(i){pt(t,t.return,i)}}}function dm(t,e,a){a.props=il(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(i){pt(t,e,i)}}function ur(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof a=="function"?t.refCleanup=a(i):a.current=i}}catch(l){pt(t,e,l)}}function ha(t,e){var a=t.ref,i=t.refCleanup;if(a!==null)if(typeof i=="function")try{i()}catch(l){pt(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){pt(t,e,l)}else a.current=null}function fm(t){var e=t.type,a=t.memoizedProps,i=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&i.focus();break t;case"img":a.src?i.src=a.src:a.srcSet&&(i.srcset=a.srcSet)}}catch(l){pt(t,t.return,l)}}function Yu(t,e,a){try{var i=t.stateNode;x1(i,t.type,a,e),i[ze]=e}catch(l){pt(t,t.return,l)}}function hm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ti(t.type)||t.tag===4}function Xu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||hm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ti(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dc(t,e,a){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=La));else if(i!==4&&(i===27&&Ti(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Dc(t,e,a),t=t.sibling;t!==null;)Dc(t,e,a),t=t.sibling}function as(t,e,a){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(i!==4&&(i===27&&Ti(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(as(t,e,a),t=t.sibling;t!==null;)as(t,e,a),t=t.sibling}function gm(t){var e=t.stateNode,a=t.memoizedProps;try{for(var i=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ne(e,i,a),e[ae]=t,e[ze]=a}catch(n){pt(t,t.return,n)}}var Na=!1,jt=!1,Zu=!1,Ff=typeof WeakSet=="function"?WeakSet:Set,It=null;function a1(t,e){if(t=t.containerInfo,Gc=fs,t=ag(t),np(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var l=i.anchorOffset,n=i.focusNode;i=i.focusOffset;try{a.nodeType,n.nodeType}catch{a=null;break t}var r=0,o=-1,s=-1,c=0,f=0,b=t,u=null;e:for(;;){for(var d;b!==a||l!==0&&b.nodeType!==3||(o=r+l),b!==n||i!==0&&b.nodeType!==3||(s=r+i),b.nodeType===3&&(r+=b.nodeValue.length),(d=b.firstChild)!==null;)u=b,b=d;for(;;){if(b===t)break e;if(u===a&&++c===l&&(o=r),u===n&&++f===i&&(s=r),(d=b.nextSibling)!==null)break;b=u,u=b.parentNode}b=d}a=o===-1||s===-1?null:{start:o,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(Bc={focusedElem:t,selectionRange:a},fs=!1,It=e;It!==null;)if(e=It,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,It=t;else for(;It!==null;){switch(e=It,n=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)l=t[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&n!==null){t=void 0,a=e,l=n.memoizedProps,n=n.memoizedState,i=a.stateNode;try{var _=il(a.type,l);t=i.getSnapshotBeforeUpdate(_,n),i.__reactInternalSnapshotBeforeUpdate=t}catch(x){pt(a,a.return,x)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Qc(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Qc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(S(163))}if(t=e.sibling,t!==null){t.return=e.return,It=t;break}It=e.return}}function mm(t,e,a){var i=a.flags;switch(a.tag){case 0:case 11:case 15:qa(t,a),i&4&&Lr(5,a);break;case 1:if(qa(t,a),i&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){pt(a,a.return,r)}else{var l=il(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){pt(a,a.return,r)}}i&64&&pm(a),i&512&&ur(a,a.return);break;case 3:if(qa(t,a),i&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{_g(t,e)}catch(r){pt(a,a.return,r)}}break;case 27:e===null&&i&4&&gm(a);case 26:case 5:qa(t,a),e===null&&i&4&&fm(a),i&512&&ur(a,a.return);break;case 12:qa(t,a);break;case 31:qa(t,a),i&4&&vm(t,a);break;case 13:qa(t,a),i&4&&_m(t,a),i&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=p1.bind(null,a),M1(t,a))));break;case 22:if(i=a.memoizedState!==null||Na,!i){e=e!==null&&e.memoizedState!==null||jt,l=Na;var n=jt;Na=i,(jt=e)&&!n?Da(t,a,(a.subtreeFlags&8772)!==0):qa(t,a),Na=l,jt=n}break;case 30:break;default:qa(t,a)}}function bm(t){var e=t.alternate;e!==null&&(t.alternate=null,bm(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Pc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var kt=null,we=!1;function Aa(t,e,a){for(a=a.child;a!==null;)ym(t,e,a),a=a.sibling}function ym(t,e,a){if(Ne&&typeof Ne.onCommitFiberUnmount=="function")try{Ne.onCommitFiberUnmount(Mr,a)}catch{}switch(a.tag){case 26:jt||ha(a,e),Aa(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:jt||ha(a,e);var i=kt,l=we;Ti(a.type)&&(kt=a.stateNode,we=!1),Aa(t,e,a),fr(a.stateNode),kt=i,we=l;break;case 5:jt||ha(a,e);case 6:if(i=kt,l=we,kt=null,Aa(t,e,a),kt=i,we=l,kt!==null)if(we)try{(kt.nodeType===9?kt.body:kt.nodeName==="HTML"?kt.ownerDocument.body:kt).removeChild(a.stateNode)}catch(n){pt(a,e,n)}else try{kt.removeChild(a.stateNode)}catch(n){pt(a,e,n)}break;case 18:kt!==null&&(we?(t=kt,uh(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),on(t)):uh(kt,a.stateNode));break;case 4:i=kt,l=we,kt=a.stateNode.containerInfo,we=!0,Aa(t,e,a),kt=i,we=l;break;case 0:case 11:case 14:case 15:ki(2,a,e),jt||ki(4,a,e),Aa(t,e,a);break;case 1:jt||(ha(a,e),i=a.stateNode,typeof i.componentWillUnmount=="function"&&dm(a,e,i)),Aa(t,e,a);break;case 21:Aa(t,e,a);break;case 22:jt=(i=jt)||a.memoizedState!==null,Aa(t,e,a),jt=i;break;default:Aa(t,e,a)}}function vm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{on(t)}catch(a){pt(e,e.return,a)}}}function _m(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{on(t)}catch(a){pt(e,e.return,a)}}function i1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Ff),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Ff),e;default:throw Error(S(435,t.tag))}}function vo(t,e){var a=i1(t);e.forEach(function(i){if(!a.has(i)){a.add(i);var l=d1.bind(null,t,i);i.then(l,l)}})}function _e(t,e){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var l=a[i],n=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ti(o.type)){kt=o.stateNode,we=!1;break t}break;case 5:kt=o.stateNode,we=!1;break t;case 3:case 4:kt=o.stateNode.containerInfo,we=!0;break t}o=o.return}if(kt===null)throw Error(S(160));ym(n,r,l),kt=null,we=!1,n=l.alternate,n!==null&&(n.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)xm(e,t),e=e.sibling}var la=null;function xm(t,e){var a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:_e(e,t),xe(t),i&4&&(ki(3,t,t.return),Lr(3,t),ki(5,t,t.return));break;case 1:_e(e,t),xe(t),i&512&&(jt||a===null||ha(a,a.return)),i&64&&Na&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?i:a.concat(i))));break;case 26:var l=la;if(_e(e,t),xe(t),i&512&&(jt||a===null||ha(a,a.return)),i&4){var n=a!==null?a.memoizedState:null;if(i=t.memoizedState,a===null)if(i===null)if(t.stateNode===null){t:{i=t.type,a=t.memoizedProps,l=l.ownerDocument||l;e:switch(i){case"title":n=l.getElementsByTagName("title")[0],(!n||n[Dr]||n[ae]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(i),l.head.insertBefore(n,l.querySelector("head > title"))),ne(n,i,a),n[ae]=t,Pt(n),i=n;break t;case"link":var r=mh("link","href",l).get(i+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(n=r[o],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break e}}n=l.createElement(i),ne(n,i,a),l.head.appendChild(n);break;case"meta":if(r=mh("meta","content",l).get(i+(a.content||""))){for(o=0;o<r.length;o++)if(n=r[o],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break e}}n=l.createElement(i),ne(n,i,a),l.head.appendChild(n);break;default:throw Error(S(468,i))}n[ae]=t,Pt(n),i=n}t.stateNode=i}else bh(l,t.type,t.stateNode);else t.stateNode=gh(l,i,t.memoizedProps);else n!==i?(n===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):n.count--,i===null?bh(l,t.type,t.stateNode):gh(l,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Yu(t,t.memoizedProps,a.memoizedProps)}break;case 27:_e(e,t),xe(t),i&512&&(jt||a===null||ha(a,a.return)),a!==null&&i&4&&Yu(t,t.memoizedProps,a.memoizedProps);break;case 5:if(_e(e,t),xe(t),i&512&&(jt||a===null||ha(a,a.return)),t.flags&32){l=t.stateNode;try{Il(l,"")}catch(_){pt(t,t.return,_)}}i&4&&t.stateNode!=null&&(l=t.memoizedProps,Yu(t,l,a!==null?a.memoizedProps:l)),i&1024&&(Zu=!0);break;case 6:if(_e(e,t),xe(t),i&4){if(t.stateNode===null)throw Error(S(162));i=t.memoizedProps,a=t.stateNode;try{a.nodeValue=i}catch(_){pt(t,t.return,_)}}break;case 3:if(Uo=null,l=la,la=cs(e.containerInfo),_e(e,t),la=l,xe(t),i&4&&a!==null&&a.memoizedState.isDehydrated)try{on(e.containerInfo)}catch(_){pt(t,t.return,_)}Zu&&(Zu=!1,wm(t));break;case 4:i=la,la=cs(t.stateNode.containerInfo),_e(e,t),xe(t),la=i;break;case 12:_e(e,t),xe(t);break;case 31:_e(e,t),xe(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,vo(t,i)));break;case 13:_e(e,t),xe(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Es=Ce()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,vo(t,i)));break;case 22:l=t.memoizedState!==null;var s=a!==null&&a.memoizedState!==null,c=Na,f=jt;if(Na=c||l,jt=f||s,_e(e,t),jt=f,Na=c,xe(t),i&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(a===null||s||Na||jt||Ki(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){s=a=e;try{if(n=s.stateNode,l)r=n.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=s.stateNode;var b=s.memoizedProps.style,u=b!=null&&b.hasOwnProperty("display")?b.display:null;o.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(_){pt(s,s.return,_)}}}else if(e.tag===6){if(a===null){s=e;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(_){pt(s,s.return,_)}}}else if(e.tag===18){if(a===null){s=e;try{var d=s.stateNode;l?ch(d,!0):ch(s.stateNode,!1)}catch(_){pt(s,s.return,_)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(a=i.retryQueue,a!==null&&(i.retryQueue=null,vo(t,a))));break;case 19:_e(e,t),xe(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,vo(t,i)));break;case 30:break;case 21:break;default:_e(e,t),xe(t)}}function xe(t){var e=t.flags;if(e&2){try{for(var a,i=t.return;i!==null;){if(hm(i)){a=i;break}i=i.return}if(a==null)throw Error(S(160));switch(a.tag){case 27:var l=a.stateNode,n=Xu(t);as(t,n,l);break;case 5:var r=a.stateNode;a.flags&32&&(Il(r,""),a.flags&=-33);var o=Xu(t);as(t,o,r);break;case 3:case 4:var s=a.stateNode.containerInfo,c=Xu(t);Dc(t,c,s);break;default:throw Error(S(161))}}catch(f){pt(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function wm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;wm(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function qa(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)mm(t,e.alternate,e),e=e.sibling}function Ki(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ki(4,e,e.return),Ki(e);break;case 1:ha(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&dm(e,e.return,a),Ki(e);break;case 27:fr(e.stateNode);case 26:case 5:ha(e,e.return),Ki(e);break;case 22:e.memoizedState===null&&Ki(e);break;case 30:Ki(e);break;default:Ki(e)}t=t.sibling}}function Da(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,l=t,n=e,r=n.flags;switch(n.tag){case 0:case 11:case 15:Da(l,n,a),Lr(4,n);break;case 1:if(Da(l,n,a),i=n,l=i.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){pt(i,i.return,c)}if(i=n,l=i.updateQueue,l!==null){var o=i.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)vg(s[l],o)}catch(c){pt(i,i.return,c)}}a&&r&64&&pm(n),ur(n,n.return);break;case 27:gm(n);case 26:case 5:Da(l,n,a),a&&i===null&&r&4&&fm(n),ur(n,n.return);break;case 12:Da(l,n,a);break;case 31:Da(l,n,a),a&&r&4&&vm(l,n);break;case 13:Da(l,n,a),a&&r&4&&_m(l,n);break;case 22:n.memoizedState===null&&Da(l,n,a),ur(n,n.return);break;case 30:break;default:Da(l,n,a)}e=e.sibling}}function qp(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Nr(a))}function Dp(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Nr(t))}function ia(t,e,a,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Sm(t,e,a,i),e=e.sibling}function Sm(t,e,a,i){var l=e.flags;switch(e.tag){case 0:case 11:case 15:ia(t,e,a,i),l&2048&&Lr(9,e);break;case 1:ia(t,e,a,i);break;case 3:ia(t,e,a,i),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Nr(t)));break;case 12:if(l&2048){ia(t,e,a,i),t=e.stateNode;try{var n=e.memoizedProps,r=n.id,o=n.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(s){pt(e,e.return,s)}}else ia(t,e,a,i);break;case 31:ia(t,e,a,i);break;case 13:ia(t,e,a,i);break;case 23:break;case 22:n=e.stateNode,r=e.alternate,e.memoizedState!==null?n._visibility&2?ia(t,e,a,i):cr(t,e):n._visibility&2?ia(t,e,a,i):(n._visibility|=2,Ml(t,e,a,i,(e.subtreeFlags&10256)!==0||!1)),l&2048&&qp(r,e);break;case 24:ia(t,e,a,i),l&2048&&Dp(e.alternate,e);break;default:ia(t,e,a,i)}}function Ml(t,e,a,i,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var n=t,r=e,o=a,s=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ml(n,r,o,s,l),Lr(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Ml(n,r,o,s,l):cr(n,r):(f._visibility|=2,Ml(n,r,o,s,l)),l&&c&2048&&qp(r.alternate,r);break;case 24:Ml(n,r,o,s,l),l&&c&2048&&Dp(r.alternate,r);break;default:Ml(n,r,o,s,l)}e=e.sibling}}function cr(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,i=e,l=i.flags;switch(i.tag){case 22:cr(a,i),l&2048&&qp(i.alternate,i);break;case 24:cr(a,i),l&2048&&Dp(i.alternate,i);break;default:cr(a,i)}e=e.sibling}}var tr=8192;function Ol(t,e,a){if(t.subtreeFlags&tr)for(t=t.child;t!==null;)km(t,e,a),t=t.sibling}function km(t,e,a){switch(t.tag){case 26:Ol(t,e,a),t.flags&tr&&t.memoizedState!==null&&j1(a,la,t.memoizedState,t.memoizedProps);break;case 5:Ol(t,e,a);break;case 3:case 4:var i=la;la=cs(t.stateNode.containerInfo),Ol(t,e,a),la=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=tr,tr=16777216,Ol(t,e,a),tr=i):Ol(t,e,a));break;default:Ol(t,e,a)}}function zm(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Kn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var i=e[a];It=i,Tm(i,t)}zm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Em(t),t=t.sibling}function Em(t){switch(t.tag){case 0:case 11:case 15:Kn(t),t.flags&2048&&ki(9,t,t.return);break;case 3:Kn(t);break;case 12:Kn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ro(t)):Kn(t);break;default:Kn(t)}}function Ro(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var i=e[a];It=i,Tm(i,t)}zm(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ki(8,e,e.return),Ro(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Ro(e));break;default:Ro(e)}t=t.sibling}}function Tm(t,e){for(;It!==null;){var a=It;switch(a.tag){case 0:case 11:case 15:ki(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var i=a.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Nr(a.memoizedState.cache)}if(i=a.child,i!==null)i.return=a,It=i;else t:for(a=t;It!==null;){i=It;var l=i.sibling,n=i.return;if(bm(i),i===a){It=null;break t}if(l!==null){l.return=n,It=l;break t}It=n}}}var l1={getCacheForType:function(t){var e=le(Qt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return le(Qt).controller.signal}},n1=typeof WeakMap=="function"?WeakMap:Map,rt=0,ht=null,P=null,et=0,ct=0,Me=null,ci=!1,dn=!1,Cp=!1,Za=0,Dt=0,zi=0,Ii=0,Np=0,De=0,an=0,pr=null,Se=null,Cc=!1,Es=0,Om=0,is=1/0,ls=null,bi=null,Jt=0,yi=null,ln=null,Ba=0,Nc=0,Rc=null,Mm=null,dr=0,Lc=null;function Le(){return(rt&2)!==0&&et!==0?et&-et:Q.T!==null?Lp():Hh()}function Am(){if(De===0)if((et&536870912)===0||at){var t=so;so<<=1,(so&3932160)===0&&(so=262144),De=t}else De=536870912;return t=He.current,t!==null&&(t.flags|=32),De}function ke(t,e,a){(t===ht&&(ct===2||ct===9)||t.cancelPendingCommit!==null)&&(nn(t,0),pi(t,et,De,!1)),qr(t,a),((rt&2)===0||t!==ht)&&(t===ht&&((rt&2)===0&&(Ii|=a),Dt===4&&pi(t,et,De,!1)),ba(t))}function qm(t,e,a){if((rt&6)!==0)throw Error(S(327));var i=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Ar(t,e),l=i?s1(t,e):Vu(t,e,!0),n=i;do{if(l===0){dn&&!i&&pi(t,e,0,!1);break}else{if(a=t.current.alternate,n&&!r1(a)){l=Vu(t,e,!1),n=!1;continue}if(l===2){if(n=e,t.errorRecoveryDisabledLanes&n)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;l=pr;var s=o.current.memoizedState.isDehydrated;if(s&&(nn(o,r).flags|=256),r=Vu(o,r,!1),r!==2){if(Cp&&!s){o.errorRecoveryDisabledLanes|=n,Ii|=n,l=4;break t}n=Se,Se=l,n!==null&&(Se===null?Se=n:Se.push.apply(Se,n))}l=r}if(n=!1,l!==2)continue}}if(l===1){nn(t,0),pi(t,e,0,!0);break}t:{switch(i=t,n=l,n){case 0:case 1:throw Error(S(345));case 4:if((e&4194048)!==e)break;case 6:pi(i,e,De,!ci);break t;case 2:Se=null;break;case 3:case 5:break;default:throw Error(S(329))}if((e&62914560)===e&&(l=Es+300-Ce(),10<l)){if(pi(i,e,De,!ci),gs(i,0,!0)!==0)break t;Ba=e,i.timeoutHandle=Wm(Jf.bind(null,i,a,Se,ls,Cc,e,De,Ii,an,ci,n,"Throttled",-0,0),l);break t}Jf(i,a,Se,ls,Cc,e,De,Ii,an,ci,n,null,-0,0)}}break}while(!0);ba(t)}function Jf(t,e,a,i,l,n,r,o,s,c,f,b,u,d){if(t.timeoutHandle=-1,b=e.subtreeFlags,b&8192||(b&16785408)===16785408){b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:La},km(e,n,b);var _=(n&62914560)===n?Es-Ce():(n&4194048)===n?Om-Ce():0;if(_=Q1(b,_),_!==null){Ba=n,t.cancelPendingCommit=_(Wf.bind(null,t,e,n,a,i,l,r,o,s,f,b,null,u,d)),pi(t,n,r,!c);return}}Wf(t,e,n,a,i,l,r,o,s)}function r1(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var i=0;i<a.length;i++){var l=a[i],n=l.getSnapshot;l=l.value;try{if(!Ue(n(),l))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function pi(t,e,a,i){e&=~Np,e&=~Ii,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var l=e;0<l;){var n=31-Re(l),r=1<<n;i[n]=-1,l&=~r}a!==0&&Rh(t,a,e)}function Ts(){return(rt&6)===0?(Ur(0,!1),!1):!0}function Rp(){if(P!==null){if(ct===0)var t=P.return;else t=P,Ua=sl=null,_p(t),Kl=null,_r=0,t=P;for(;t!==null;)cm(t.alternate,t),t=t.return;P=null}}function nn(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,k1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ba=0,Rp(),ht=t,P=a=Ha(t.current,null),et=e,ct=0,Me=null,ci=!1,dn=Ar(t,e),Cp=!1,an=De=Np=Ii=zi=Dt=0,Se=pr=null,Cc=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var l=31-Re(i),n=1<<l;e|=t[l],i&=~n}return Za=e,vs(),a}function Dm(t,e){K=null,Q.H=wr,e===pn||e===xs?(e=Tf(),ct=3):e===fp?(e=Tf(),ct=4):ct=e===Mp?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Me=e,P===null&&(Dt=1,ts(t,Je(e,t.current)))}function Cm(){var t=He.current;return t===null?!0:(et&4194048)===et?We===null:(et&62914560)===et||(et&536870912)!==0?t===We:!1}function Nm(){var t=Q.H;return Q.H=wr,t===null?wr:t}function Rm(){var t=Q.A;return Q.A=l1,t}function ns(){Dt=4,ci||(et&4194048)!==et&&He.current!==null||(dn=!0),(zi&134217727)===0&&(Ii&134217727)===0||ht===null||pi(ht,et,De,!1)}function Vu(t,e,a){var i=rt;rt|=2;var l=Nm(),n=Rm();(ht!==t||et!==e)&&(ls=null,nn(t,e)),e=!1;var r=Dt;t:do try{if(ct!==0&&P!==null){var o=P,s=Me;switch(ct){case 8:Rp(),r=6;break t;case 3:case 2:case 9:case 6:He.current===null&&(e=!0);var c=ct;if(ct=0,Me=null,Ql(t,o,s,c),a&&dn){r=0;break t}break;default:c=ct,ct=0,Me=null,Ql(t,o,s,c)}}o1(),r=Dt;break}catch(f){Dm(t,f)}while(!0);return e&&t.shellSuspendCounter++,Ua=sl=null,rt=i,Q.H=l,Q.A=n,P===null&&(ht=null,et=0,vs()),r}function o1(){for(;P!==null;)Lm(P)}function s1(t,e){var a=rt;rt|=2;var i=Nm(),l=Rm();ht!==t||et!==e?(ls=null,is=Ce()+500,nn(t,e)):dn=Ar(t,e);t:do try{if(ct!==0&&P!==null){e=P;var n=Me;e:switch(ct){case 1:ct=0,Me=null,Ql(t,e,n,1);break;case 2:case 9:if(Ef(n)){ct=0,Me=null,$f(e);break}e=function(){ct!==2&&ct!==9||ht!==t||(ct=7),ba(t)},n.then(e,e);break t;case 3:ct=7;break t;case 4:ct=5;break t;case 7:Ef(n)?(ct=0,Me=null,$f(e)):(ct=0,Me=null,Ql(t,e,n,7));break;case 5:var r=null;switch(P.tag){case 26:r=P.memoizedState;case 5:case 27:var o=P;if(r?ab(r):o.stateNode.complete){ct=0,Me=null;var s=o.sibling;if(s!==null)P=s;else{var c=o.return;c!==null?(P=c,Os(c)):P=null}break e}}ct=0,Me=null,Ql(t,e,n,5);break;case 6:ct=0,Me=null,Ql(t,e,n,6);break;case 8:Rp(),Dt=6;break t;default:throw Error(S(462))}}u1();break}catch(f){Dm(t,f)}while(!0);return Ua=sl=null,Q.H=i,Q.A=l,rt=a,P!==null?0:(ht=null,et=0,vs(),Dt)}function u1(){for(;P!==null&&!Dy();)Lm(P)}function Lm(t){var e=um(t.alternate,t,Za);t.memoizedProps=t.pendingProps,e===null?Os(t):P=e}function $f(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Yf(a,e,e.pendingProps,e.type,void 0,et);break;case 11:e=Yf(a,e,e.pendingProps,e.type.render,e.ref,et);break;case 5:_p(e);default:cm(a,e),e=P=cg(e,Za),e=um(a,e,Za)}t.memoizedProps=t.pendingProps,e===null?Os(t):P=e}function Ql(t,e,a,i){Ua=sl=null,_p(e),Kl=null,_r=0;var l=e.return;try{if(Wv(t,l,e,a,et)){Dt=1,ts(t,Je(a,t.current)),P=null;return}}catch(n){if(l!==null)throw P=l,n;Dt=1,ts(t,Je(a,t.current)),P=null;return}e.flags&32768?(at||i===1?t=!0:dn||(et&536870912)!==0?t=!1:(ci=t=!0,(i===2||i===9||i===3||i===6)&&(i=He.current,i!==null&&i.tag===13&&(i.flags|=16384))),Um(e,t)):Os(e)}function Os(t){var e=t;do{if((e.flags&32768)!==0){Um(e,ci);return}t=e.return;var a=t1(e.alternate,e,Za);if(a!==null){P=a;return}if(e=e.sibling,e!==null){P=e;return}P=e=t}while(e!==null);Dt===0&&(Dt=5)}function Um(t,e){do{var a=e1(t.alternate,t);if(a!==null){a.flags&=32767,P=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){P=t;return}P=t=a}while(t!==null);Dt=6,P=null}function Wf(t,e,a,i,l,n,r,o,s){t.cancelPendingCommit=null;do Ms();while(Jt!==0);if((rt&6)!==0)throw Error(S(327));if(e!==null){if(e===t.current)throw Error(S(177));if(n=e.lanes|e.childLanes,n|=rp,Qy(t,a,n,r,o,s),t===ht&&(P=ht=null,et=0),ln=e,yi=t,Ba=a,Nc=n,Rc=l,Mm=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,f1(Yo,function(){return Qm(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Q.T,Q.T=null,l=ot.p,ot.p=2,r=rt,rt|=4;try{a1(t,e,a)}finally{rt=r,ot.p=l,Q.T=i}}Jt=1,Hm(),Gm(),Bm()}}function Hm(){if(Jt===1){Jt=0;var t=yi,e=ln,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=Q.T,Q.T=null;var i=ot.p;ot.p=2;var l=rt;rt|=4;try{xm(e,t);var n=Bc,r=ag(t.containerInfo),o=n.focusedElem,s=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&eg(o.ownerDocument.documentElement,o)){if(s!==null&&np(o)){var c=s.start,f=s.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var b=o.ownerDocument||document,u=b&&b.defaultView||window;if(u.getSelection){var d=u.getSelection(),_=o.textContent.length,x=Math.min(s.start,_),O=s.end===void 0?x:Math.min(s.end,_);!d.extend&&x>O&&(r=O,O=x,x=r);var h=vf(o,x),p=vf(o,O);if(h&&p&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==p.node||d.focusOffset!==p.offset)){var m=b.createRange();m.setStart(h.node,h.offset),d.removeAllRanges(),x>O?(d.addRange(m),d.extend(p.node,p.offset)):(m.setEnd(p.node,p.offset),d.addRange(m))}}}}for(b=[],d=o;d=d.parentNode;)d.nodeType===1&&b.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<b.length;o++){var y=b[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}fs=!!Gc,Bc=Gc=null}finally{rt=l,ot.p=i,Q.T=a}}t.current=e,Jt=2}}function Gm(){if(Jt===2){Jt=0;var t=yi,e=ln,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var i=ot.p;ot.p=2;var l=rt;rt|=4;try{mm(t,e.alternate,e)}finally{rt=l,ot.p=i,Q.T=a}}Jt=3}}function Bm(){if(Jt===4||Jt===3){Jt=0,Cy();var t=yi,e=ln,a=Ba,i=Mm;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Jt=5:(Jt=0,ln=yi=null,jm(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(bi=null),Ic(a),e=e.stateNode,Ne&&typeof Ne.onCommitFiberRoot=="function")try{Ne.onCommitFiberRoot(Mr,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Q.T,l=ot.p,ot.p=2,Q.T=null;try{for(var n=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];n(o.value,{componentStack:o.stack})}}finally{Q.T=e,ot.p=l}}(Ba&3)!==0&&Ms(),ba(t),l=t.pendingLanes,(a&261930)!==0&&(l&42)!==0?t===Lc?dr++:(dr=0,Lc=t):dr=0,Ur(0,!1)}}function jm(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Nr(e)))}function Ms(){return Hm(),Gm(),Bm(),Qm()}function Qm(){if(Jt!==5)return!1;var t=yi,e=Nc;Nc=0;var a=Ic(Ba),i=Q.T,l=ot.p;try{ot.p=32>a?32:a,Q.T=null,a=Rc,Rc=null;var n=yi,r=Ba;if(Jt=0,ln=yi=null,Ba=0,(rt&6)!==0)throw Error(S(331));var o=rt;if(rt|=4,Em(n.current),Sm(n,n.current,r,a),rt=o,Ur(0,!1),Ne&&typeof Ne.onPostCommitFiberRoot=="function")try{Ne.onPostCommitFiberRoot(Mr,n)}catch{}return!0}finally{ot.p=l,Q.T=i,jm(t,e)}}function If(t,e,a){e=Je(a,e),e=Mc(t.stateNode,e,2),t=mi(t,e,2),t!==null&&(qr(t,2),ba(t))}function pt(t,e,a){if(t.tag===3)If(t,t,a);else for(;e!==null;){if(e.tag===3){If(e,t,a);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(bi===null||!bi.has(i))){t=Je(a,t),a=im(2),i=mi(e,a,2),i!==null&&(lm(a,i,e,t),qr(i,2),ba(i));break}}e=e.return}}function Ku(t,e,a){var i=t.pingCache;if(i===null){i=t.pingCache=new n1;var l=new Set;i.set(e,l)}else l=i.get(e),l===void 0&&(l=new Set,i.set(e,l));l.has(a)||(Cp=!0,l.add(a),t=c1.bind(null,t,e,a),e.then(t,t))}function c1(t,e,a){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ht===t&&(et&a)===a&&(Dt===4||Dt===3&&(et&62914560)===et&&300>Ce()-Es?(rt&2)===0&&nn(t,0):Np|=a,an===et&&(an=0)),ba(t)}function Ym(t,e){e===0&&(e=Nh()),t=ol(t,e),t!==null&&(qr(t,e),ba(t))}function p1(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Ym(t,a)}function d1(t,e){var a=0;switch(t.tag){case 31:case 13:var i=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(S(314))}i!==null&&i.delete(e),Ym(t,a)}function f1(t,e){return $c(t,e)}var rs=null,Al=null,Uc=!1,os=!1,Fu=!1,di=0;function ba(t){t!==Al&&t.next===null&&(Al===null?rs=Al=t:Al=Al.next=t),os=!0,Uc||(Uc=!0,g1())}function Ur(t,e){if(!Fu&&os){Fu=!0;do for(var a=!1,i=rs;i!==null;){if(!e)if(t!==0){var l=i.pendingLanes;if(l===0)var n=0;else{var r=i.suspendedLanes,o=i.pingedLanes;n=(1<<31-Re(42|t)+1)-1,n&=l&~(r&~o),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(a=!0,Pf(i,n))}else n=et,n=gs(i,i===ht?n:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(n&3)===0||Ar(i,n)||(a=!0,Pf(i,n));i=i.next}while(a);Fu=!1}}function h1(){Xm()}function Xm(){os=Uc=!1;var t=0;di!==0&&S1()&&(t=di);for(var e=Ce(),a=null,i=rs;i!==null;){var l=i.next,n=Zm(i,e);n===0?(i.next=null,a===null?rs=l:a.next=l,l===null&&(Al=a)):(a=i,(t!==0||(n&3)!==0)&&(os=!0)),i=l}Jt!==0&&Jt!==5||Ur(t,!1),di!==0&&(di=0)}function Zm(t,e){for(var a=t.suspendedLanes,i=t.pingedLanes,l=t.expirationTimes,n=t.pendingLanes&-62914561;0<n;){var r=31-Re(n),o=1<<r,s=l[r];s===-1?((o&a)===0||(o&i)!==0)&&(l[r]=jy(o,e)):s<=e&&(t.expiredLanes|=o),n&=~o}if(e=ht,a=et,a=gs(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,a===0||t===e&&(ct===2||ct===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Su(i),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ar(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(i!==null&&Su(i),Ic(a)){case 2:case 8:a=Dh;break;case 32:a=Yo;break;case 268435456:a=Ch;break;default:a=Yo}return i=Vm.bind(null,t),a=$c(a,i),t.callbackPriority=e,t.callbackNode=a,e}return i!==null&&i!==null&&Su(i),t.callbackPriority=2,t.callbackNode=null,2}function Vm(t,e){if(Jt!==0&&Jt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ms()&&t.callbackNode!==a)return null;var i=et;return i=gs(t,t===ht?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(qm(t,i,e),Zm(t,Ce()),t.callbackNode!=null&&t.callbackNode===a?Vm.bind(null,t):null)}function Pf(t,e){if(Ms())return null;qm(t,e,!0)}function g1(){z1(function(){(rt&6)!==0?$c(qh,h1):Xm()})}function Lp(){if(di===0){var t=Pl;t===0&&(t=oo,oo<<=1,(oo&261888)===0&&(oo=256)),di=t}return di}function th(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Eo(""+t)}function eh(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function m1(t,e,a,i,l){if(e==="submit"&&a&&a.stateNode===l){var n=th((l[ze]||null).action),r=i.submitter;r&&(e=(e=r[ze]||null)?th(e.formAction):r.getAttribute("formAction"),e!==null&&(n=e,r=null));var o=new ms("action","action",null,i,l);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(di!==0){var s=r?eh(l,r):new FormData(l);Tc(a,{pending:!0,data:s,method:l.method,action:n},null,s)}}else typeof n=="function"&&(o.preventDefault(),s=r?eh(l,r):new FormData(l),Tc(a,{pending:!0,data:s,method:l.method,action:n},n,s))},currentTarget:l}]})}}for(_o=0;_o<gc.length;_o++)xo=gc[_o],ah=xo.toLowerCase(),ih=xo[0].toUpperCase()+xo.slice(1),na(ah,"on"+ih);var xo,ah,ih,_o;na(lg,"onAnimationEnd");na(ng,"onAnimationIteration");na(rg,"onAnimationStart");na("dblclick","onDoubleClick");na("focusin","onFocus");na("focusout","onBlur");na(Nv,"onTransitionRun");na(Rv,"onTransitionStart");na(Lv,"onTransitionCancel");na(og,"onTransitionEnd");Wl("onMouseEnter",["mouseout","mouseover"]);Wl("onMouseLeave",["mouseout","mouseover"]);Wl("onPointerEnter",["pointerout","pointerover"]);Wl("onPointerLeave",["pointerout","pointerover"]);ll("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ll("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ll("onBeforeInput",["compositionend","keypress","textInput","paste"]);ll("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ll("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ll("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),b1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sr));function Km(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var i=t[a],l=i.event;i=i.listeners;t:{var n=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],s=o.instance,c=o.currentTarget;if(o=o.listener,s!==n&&l.isPropagationStopped())break t;n=o,l.currentTarget=c;try{n(l)}catch(f){Zo(f)}l.currentTarget=null,n=s}else for(r=0;r<i.length;r++){if(o=i[r],s=o.instance,c=o.currentTarget,o=o.listener,s!==n&&l.isPropagationStopped())break t;n=o,l.currentTarget=c;try{n(l)}catch(f){Zo(f)}l.currentTarget=null,n=s}}}}function I(t,e){var a=e[oc];a===void 0&&(a=e[oc]=new Set);var i=t+"__bubble";a.has(i)||(Fm(e,t,2,!1),a.add(i))}function Ju(t,e,a){var i=0;e&&(i|=4),Fm(a,t,i,e)}var wo="_reactListening"+Math.random().toString(36).slice(2);function Up(t){if(!t[wo]){t[wo]=!0,Gh.forEach(function(a){a!=="selectionchange"&&(b1.has(a)||Ju(a,!1,t),Ju(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[wo]||(e[wo]=!0,Ju("selectionchange",!1,e))}}function Fm(t,e,a,i){switch(ob(e)){case 2:var l=Z1;break;case 8:l=V1;break;default:l=jp}a=l.bind(null,e,a,t),l=void 0,!dc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),i?l!==void 0?t.addEventListener(e,a,{capture:!0,passive:l}):t.addEventListener(e,a,!0):l!==void 0?t.addEventListener(e,a,{passive:l}):t.addEventListener(e,a,!1)}function $u(t,e,a,i,l){var n=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===l)break;if(r===4)for(r=i.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;o!==null;){if(r=Cl(o),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){i=n=r;continue t}o=o.parentNode}}i=i.return}Kh(function(){var c=n,f=ep(a),b=[];t:{var u=sg.get(t);if(u!==void 0){var d=ms,_=t;switch(t){case"keypress":if(Oo(a)===0)break t;case"keydown":case"keyup":d=dv;break;case"focusin":_="focus",d=Ou;break;case"focusout":_="blur",d=Ou;break;case"beforeblur":case"afterblur":d=Ou;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=tv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=gv;break;case lg:case ng:case rg:d=iv;break;case og:d=bv;break;case"scroll":case"scrollend":d=Iy;break;case"wheel":d=vv;break;case"copy":case"cut":case"paste":d=nv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=df;break;case"toggle":case"beforetoggle":d=xv}var x=(e&4)!==0,O=!x&&(t==="scroll"||t==="scrollend"),h=x?u!==null?u+"Capture":null:u;x=[];for(var p=c,m;p!==null;){var y=p;if(m=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||m===null||h===null||(y=gr(p,h),y!=null&&x.push(kr(p,y,m))),O)break;p=p.return}0<x.length&&(u=new d(u,_,null,a,f),b.push({event:u,listeners:x}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",u&&a!==pc&&(_=a.relatedTarget||a.fromElement)&&(Cl(_)||_[sn]))break t;if((d||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,d?(_=a.relatedTarget||a.toElement,d=c,_=_?Cl(_):null,_!==null&&(O=Or(_),x=_.tag,_!==O||x!==5&&x!==27&&x!==6)&&(_=null)):(d=null,_=c),d!==_)){if(x=cf,y="onMouseLeave",h="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(x=df,y="onPointerLeave",h="onPointerEnter",p="pointer"),O=d==null?u:In(d),m=_==null?u:In(_),u=new x(y,p+"leave",d,a,f),u.target=O,u.relatedTarget=m,y=null,Cl(f)===c&&(x=new x(h,p+"enter",_,a,f),x.target=m,x.relatedTarget=O,y=x),O=y,d&&_)e:{for(x=y1,h=d,p=_,m=0,y=h;y;y=x(y))m++;y=0;for(var v=p;v;v=x(v))y++;for(;0<m-y;)h=x(h),m--;for(;0<y-m;)p=x(p),y--;for(;m--;){if(h===p||p!==null&&h===p.alternate){x=h;break e}h=x(h),p=x(p)}x=null}else x=null;d!==null&&lh(b,u,d,x,!1),_!==null&&O!==null&&lh(b,O,_,x,!0)}}t:{if(u=c?In(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=mf;else if(gf(u))if(Ph)T=qv;else{T=Mv;var z=Ov}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&tp(c.elementType)&&(T=mf):T=Av;if(T&&(T=T(t,c))){Ih(b,T,a,f);break t}z&&z(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&cc(u,"number",u.value)}switch(z=c?In(c):window,t){case"focusin":(gf(z)||z.contentEditable==="true")&&(Ll=z,fc=c,ir=null);break;case"focusout":ir=fc=Ll=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,_f(b,a,f);break;case"selectionchange":if(Cv)break;case"keydown":case"keyup":_f(b,a,f)}var M;if(lp)t:{switch(t){case"compositionstart":var A="onCompositionStart";break t;case"compositionend":A="onCompositionEnd";break t;case"compositionupdate":A="onCompositionUpdate";break t}A=void 0}else Rl?$h(t,a)&&(A="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(A="onCompositionStart");A&&(Jh&&a.locale!=="ko"&&(Rl||A!=="onCompositionStart"?A==="onCompositionEnd"&&Rl&&(M=Fh()):(ui=f,ap="value"in ui?ui.value:ui.textContent,Rl=!0)),z=ss(c,A),0<z.length&&(A=new pf(A,t,null,a,f),b.push({event:A,listeners:z}),M?A.data=M:(M=Wh(a),M!==null&&(A.data=M)))),(M=Sv?kv(t,a):zv(t,a))&&(A=ss(c,"onBeforeInput"),0<A.length&&(z=new pf("onBeforeInput","beforeinput",null,a,f),b.push({event:z,listeners:A}),z.data=M)),m1(b,t,c,a,f)}Km(b,e)})}function kr(t,e,a){return{instance:t,listener:e,currentTarget:a}}function ss(t,e){for(var a=e+"Capture",i=[];t!==null;){var l=t,n=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||n===null||(l=gr(t,a),l!=null&&i.unshift(kr(t,l,n)),l=gr(t,e),l!=null&&i.push(kr(t,l,n))),t.tag===3)return i;t=t.return}return[]}function y1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function lh(t,e,a,i,l){for(var n=e._reactName,r=[];a!==null&&a!==i;){var o=a,s=o.alternate,c=o.stateNode;if(o=o.tag,s!==null&&s===i)break;o!==5&&o!==26&&o!==27||c===null||(s=c,l?(c=gr(a,n),c!=null&&r.unshift(kr(a,c,s))):l||(c=gr(a,n),c!=null&&r.push(kr(a,c,s)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var v1=/\r\n?/g,_1=/\u0000|\uFFFD/g;function nh(t){return(typeof t=="string"?t:""+t).replace(v1,`
`).replace(_1,"")}function Jm(t,e){return e=nh(e),nh(t)===e}function dt(t,e,a,i,l,n){switch(a){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||Il(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&Il(t,""+i);break;case"className":co(t,"class",i);break;case"tabIndex":co(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":co(t,a,i);break;case"style":Vh(t,i,n);break;case"data":if(e!=="object"){co(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(a);break}i=Eo(""+i),t.setAttribute(a,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(a==="formAction"?(e!=="input"&&dt(t,e,"name",l.name,l,null),dt(t,e,"formEncType",l.formEncType,l,null),dt(t,e,"formMethod",l.formMethod,l,null),dt(t,e,"formTarget",l.formTarget,l,null)):(dt(t,e,"encType",l.encType,l,null),dt(t,e,"method",l.method,l,null),dt(t,e,"target",l.target,l,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(a);break}i=Eo(""+i),t.setAttribute(a,i);break;case"onClick":i!=null&&(t.onclick=La);break;case"onScroll":i!=null&&I("scroll",t);break;case"onScrollEnd":i!=null&&I("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(S(61));if(a=i.__html,a!=null){if(l.children!=null)throw Error(S(60));t.innerHTML=a}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}a=Eo(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,""+i):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":i===!0?t.setAttribute(a,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(a,i):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(a,i):t.removeAttribute(a);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(a):t.setAttribute(a,i);break;case"popover":I("beforetoggle",t),I("toggle",t),zo(t,"popover",i);break;case"xlinkActuate":Oa(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Oa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Oa(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Oa(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Oa(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Oa(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Oa(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Oa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Oa(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":zo(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=$y.get(a)||a,zo(t,a,i))}}function Hc(t,e,a,i,l,n){switch(a){case"style":Vh(t,i,n);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(S(61));if(a=i.__html,a!=null){if(l.children!=null)throw Error(S(60));t.innerHTML=a}}break;case"children":typeof i=="string"?Il(t,i):(typeof i=="number"||typeof i=="bigint")&&Il(t,""+i);break;case"onScroll":i!=null&&I("scroll",t);break;case"onScrollEnd":i!=null&&I("scrollend",t);break;case"onClick":i!=null&&(t.onclick=La);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bh.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),e=a.slice(2,l?a.length-7:void 0),n=t[ze]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(e,n,l),typeof i=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,i,l);break t}a in t?t[a]=i:i===!0?t.setAttribute(a,""):zo(t,a,i)}}}function ne(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":I("error",t),I("load",t);var i=!1,l=!1,n;for(n in a)if(a.hasOwnProperty(n)){var r=a[n];if(r!=null)switch(n){case"src":i=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:dt(t,e,n,r,a,null)}}l&&dt(t,e,"srcSet",a.srcSet,a,null),i&&dt(t,e,"src",a.src,a,null);return;case"input":I("invalid",t);var o=n=r=l=null,s=null,c=null;for(i in a)if(a.hasOwnProperty(i)){var f=a[i];if(f!=null)switch(i){case"name":l=f;break;case"type":r=f;break;case"checked":s=f;break;case"defaultChecked":c=f;break;case"value":n=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,e));break;default:dt(t,e,i,f,a,null)}}Yh(t,n,o,s,c,r,l,!1);return;case"select":I("invalid",t),i=r=n=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":n=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:dt(t,e,l,o,a,null)}e=n,a=r,t.multiple=!!i,e!=null?Xl(t,!!i,e,!1):a!=null&&Xl(t,!!i,a,!0);return;case"textarea":I("invalid",t),n=l=i=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":l=o;break;case"children":n=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(S(91));break;default:dt(t,e,r,o,a,null)}Zh(t,i,l,n);return;case"option":for(s in a)a.hasOwnProperty(s)&&(i=a[s],i!=null)&&(s==="selected"?t.selected=i&&typeof i!="function"&&typeof i!="symbol":dt(t,e,s,i,a,null));return;case"dialog":I("beforetoggle",t),I("toggle",t),I("cancel",t),I("close",t);break;case"iframe":case"object":I("load",t);break;case"video":case"audio":for(i=0;i<Sr.length;i++)I(Sr[i],t);break;case"image":I("error",t),I("load",t);break;case"details":I("toggle",t);break;case"embed":case"source":case"link":I("error",t),I("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(i=a[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,e));default:dt(t,e,c,i,a,null)}return;default:if(tp(e)){for(f in a)a.hasOwnProperty(f)&&(i=a[f],i!==void 0&&Hc(t,e,f,i,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(i=a[o],i!=null&&dt(t,e,o,i,a,null))}function x1(t,e,a,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,n=null,r=null,o=null,s=null,c=null,f=null;for(d in a){var b=a[d];if(a.hasOwnProperty(d)&&b!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":s=b;default:i.hasOwnProperty(d)||dt(t,e,d,null,i,b)}}for(var u in i){var d=i[u];if(b=a[u],i.hasOwnProperty(u)&&(d!=null||b!=null))switch(u){case"type":n=d;break;case"name":l=d;break;case"checked":c=d;break;case"defaultChecked":f=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(S(137,e));break;default:d!==b&&dt(t,e,u,d,i,b)}}uc(t,r,o,s,c,f,n,l);return;case"select":d=r=o=u=null;for(n in a)if(s=a[n],a.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":d=s;default:i.hasOwnProperty(n)||dt(t,e,n,null,i,s)}for(l in i)if(n=i[l],s=a[l],i.hasOwnProperty(l)&&(n!=null||s!=null))switch(l){case"value":u=n;break;case"defaultValue":o=n;break;case"multiple":r=n;default:n!==s&&dt(t,e,l,n,i,s)}e=o,a=r,i=d,u!=null?Xl(t,!!a,u,!1):!!i!=!!a&&(e!=null?Xl(t,!!a,e,!0):Xl(t,!!a,a?[]:"",!1));return;case"textarea":d=u=null;for(o in a)if(l=a[o],a.hasOwnProperty(o)&&l!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:dt(t,e,o,null,i,l)}for(r in i)if(l=i[r],n=a[r],i.hasOwnProperty(r)&&(l!=null||n!=null))switch(r){case"value":u=l;break;case"defaultValue":d=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(S(91));break;default:l!==n&&dt(t,e,r,l,i,n)}Xh(t,u,d);return;case"option":for(var _ in a)u=a[_],a.hasOwnProperty(_)&&u!=null&&!i.hasOwnProperty(_)&&(_==="selected"?t.selected=!1:dt(t,e,_,null,i,u));for(s in i)u=i[s],d=a[s],i.hasOwnProperty(s)&&u!==d&&(u!=null||d!=null)&&(s==="selected"?t.selected=u&&typeof u!="function"&&typeof u!="symbol":dt(t,e,s,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)u=a[x],a.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x)&&dt(t,e,x,null,i,u);for(c in i)if(u=i[c],d=a[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(S(137,e));break;default:dt(t,e,c,u,i,d)}return;default:if(tp(e)){for(var O in a)u=a[O],a.hasOwnProperty(O)&&u!==void 0&&!i.hasOwnProperty(O)&&Hc(t,e,O,void 0,i,u);for(f in i)u=i[f],d=a[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Hc(t,e,f,u,i,d);return}}for(var h in a)u=a[h],a.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&dt(t,e,h,null,i,u);for(b in i)u=i[b],d=a[b],!i.hasOwnProperty(b)||u===d||u==null&&d==null||dt(t,e,b,u,i,d)}function rh(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function w1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),i=0;i<a.length;i++){var l=a[i],n=l.transferSize,r=l.initiatorType,o=l.duration;if(n&&o&&rh(r)){for(r=0,o=l.responseEnd,i+=1;i<a.length;i++){var s=a[i],c=s.startTime;if(c>o)break;var f=s.transferSize,b=s.initiatorType;f&&rh(b)&&(s=s.responseEnd,r+=f*(s<o?1:(o-c)/(s-c)))}if(--i,e+=8*(n+r)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Gc=null,Bc=null;function us(t){return t.nodeType===9?t:t.ownerDocument}function oh(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $m(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function jc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Wu=null;function S1(){var t=window.event;return t&&t.type==="popstate"?t===Wu?!1:(Wu=t,!0):(Wu=null,!1)}var Wm=typeof setTimeout=="function"?setTimeout:void 0,k1=typeof clearTimeout=="function"?clearTimeout:void 0,sh=typeof Promise=="function"?Promise:void 0,z1=typeof queueMicrotask=="function"?queueMicrotask:typeof sh!="undefined"?function(t){return sh.resolve(null).then(t).catch(E1)}:Wm;function E1(t){setTimeout(function(){throw t})}function Ti(t){return t==="head"}function uh(t,e){var a=e,i=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(i===0){t.removeChild(l),on(e);return}i--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")i++;else if(a==="html")fr(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,fr(a);for(var n=a.firstChild;n;){var r=n.nextSibling,o=n.nodeName;n[Dr]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&n.rel.toLowerCase()==="stylesheet"||a.removeChild(n),n=r}}else a==="body"&&fr(t.ownerDocument.body);a=l}while(a);on(e)}function ch(t,e){var a=t;t=0;do{var i=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=i}while(a)}function Qc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qc(a),Pc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function T1(t,e,a,i){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Dr])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(n=t.getAttribute("rel"),n==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(n!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(n=t.getAttribute("src"),(n!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&n&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var n=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===n)return t}else return t;if(t=Ie(t.nextSibling),t===null)break}return null}function O1(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ie(t.nextSibling),t===null))return null;return t}function Im(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ie(t.nextSibling),t===null))return null;return t}function Yc(t){return t.data==="$?"||t.data==="$~"}function Xc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function M1(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var i=function(){e(),a.removeEventListener("DOMContentLoaded",i)};a.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Ie(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Zc=null;function ph(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Ie(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function dh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Pm(t,e,a){switch(e=us(a),t){case"html":if(t=e.documentElement,!t)throw Error(S(452));return t;case"head":if(t=e.head,!t)throw Error(S(453));return t;case"body":if(t=e.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function fr(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Pc(t)}var Pe=new Map,fh=new Set;function cs(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Va=ot.d;ot.d={f:A1,r:q1,D:D1,C:C1,L:N1,m:R1,X:U1,S:L1,M:H1};function A1(){var t=Va.f(),e=Ts();return t||e}function q1(t){var e=un(t);e!==null&&e.tag===5&&e.type==="form"?Vg(e):Va.r(t)}var fn=typeof document=="undefined"?null:document;function tb(t,e,a){var i=fn;if(i&&typeof e=="string"&&e){var l=Fe(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),fh.has(l)||(fh.add(l),t={rel:t,crossOrigin:a,href:e},i.querySelector(l)===null&&(e=i.createElement("link"),ne(e,"link",t),Pt(e),i.head.appendChild(e)))}}function D1(t){Va.D(t),tb("dns-prefetch",t,null)}function C1(t,e){Va.C(t,e),tb("preconnect",t,e)}function N1(t,e,a){Va.L(t,e,a);var i=fn;if(i&&t&&e){var l='link[rel="preload"][as="'+Fe(e)+'"]';e==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Fe(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Fe(a.imageSizes)+'"]')):l+='[href="'+Fe(t)+'"]';var n=l;switch(e){case"style":n=rn(t);break;case"script":n=hn(t)}Pe.has(n)||(t=vt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Pe.set(n,t),i.querySelector(l)!==null||e==="style"&&i.querySelector(Hr(n))||e==="script"&&i.querySelector(Gr(n))||(e=i.createElement("link"),ne(e,"link",t),Pt(e),i.head.appendChild(e)))}}function R1(t,e){Va.m(t,e);var a=fn;if(a&&t){var i=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Fe(i)+'"][href="'+Fe(t)+'"]',n=l;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=hn(t)}if(!Pe.has(n)&&(t=vt({rel:"modulepreload",href:t},e),Pe.set(n,t),a.querySelector(l)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gr(n)))return}i=a.createElement("link"),ne(i,"link",t),Pt(i),a.head.appendChild(i)}}}function L1(t,e,a){Va.S(t,e,a);var i=fn;if(i&&t){var l=Yl(i).hoistableStyles,n=rn(t);e=e||"default";var r=l.get(n);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Hr(n)))o.loading=5;else{t=vt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Pe.get(n))&&Hp(t,a);var s=r=i.createElement("link");Pt(s),ne(s,"link",t),s._p=new Promise(function(c,f){s.onload=c,s.onerror=f}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Lo(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},l.set(n,r)}}}function U1(t,e){Va.X(t,e);var a=fn;if(a&&t){var i=Yl(a).hoistableScripts,l=hn(t),n=i.get(l);n||(n=a.querySelector(Gr(l)),n||(t=vt({src:t,async:!0},e),(e=Pe.get(l))&&Gp(t,e),n=a.createElement("script"),Pt(n),ne(n,"link",t),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(l,n))}}function H1(t,e){Va.M(t,e);var a=fn;if(a&&t){var i=Yl(a).hoistableScripts,l=hn(t),n=i.get(l);n||(n=a.querySelector(Gr(l)),n||(t=vt({src:t,async:!0,type:"module"},e),(e=Pe.get(l))&&Gp(t,e),n=a.createElement("script"),Pt(n),ne(n,"link",t),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(l,n))}}function hh(t,e,a,i){var l=(l=fi.current)?cs(l):null;if(!l)throw Error(S(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=rn(a.href),a=Yl(l).hoistableStyles,i=a.get(e),i||(i={type:"style",instance:null,count:0,state:null},a.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=rn(a.href);var n=Yl(l).hoistableStyles,r=n.get(t);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(t,r),(n=l.querySelector(Hr(t)))&&!n._p&&(r.instance=n,r.state.loading=5),Pe.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pe.set(t,a),n||G1(l,t,a,r.state))),e&&i===null)throw Error(S(528,""));return r}if(e&&i!==null)throw Error(S(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=hn(a),a=Yl(l).hoistableScripts,i=a.get(e),i||(i={type:"script",instance:null,count:0,state:null},a.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function rn(t){return'href="'+Fe(t)+'"'}function Hr(t){return'link[rel="stylesheet"]['+t+"]"}function eb(t){return vt({},t,{"data-precedence":t.precedence,precedence:null})}function G1(t,e,a,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),ne(e,"link",a),Pt(e),t.head.appendChild(e))}function hn(t){return'[src="'+Fe(t)+'"]'}function Gr(t){return"script[async]"+t}function gh(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Fe(a.href)+'"]');if(i)return e.instance=i,Pt(i),i;var l=vt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Pt(i),ne(i,"style",l),Lo(i,a.precedence,t),e.instance=i;case"stylesheet":l=rn(a.href);var n=t.querySelector(Hr(l));if(n)return e.state.loading|=4,e.instance=n,Pt(n),n;i=eb(a),(l=Pe.get(l))&&Hp(i,l),n=(t.ownerDocument||t).createElement("link"),Pt(n);var r=n;return r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),ne(n,"link",i),e.state.loading|=4,Lo(n,a.precedence,t),e.instance=n;case"script":return n=hn(a.src),(l=t.querySelector(Gr(n)))?(e.instance=l,Pt(l),l):(i=a,(l=Pe.get(n))&&(i=vt({},a),Gp(i,l)),t=t.ownerDocument||t,l=t.createElement("script"),Pt(l),ne(l,"link",i),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(S(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,Lo(i,a.precedence,t));return e.instance}function Lo(t,e,a){for(var i=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=i.length?i[i.length-1]:null,n=l,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)n=o;else if(n!==l)break}n?n.parentNode.insertBefore(t,n.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Hp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Gp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Uo=null;function mh(t,e,a){if(Uo===null){var i=new Map,l=Uo=new Map;l.set(a,i)}else l=Uo,i=l.get(a),i||(i=new Map,l.set(a,i));if(i.has(t))return i;for(i.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var n=a[l];if(!(n[Dr]||n[ae]||t==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var r=n.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(n):i.set(r,[n])}}return i}function bh(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function B1(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function ab(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function j1(t,e,a,i){if(a.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=rn(i.href),n=e.querySelector(Hr(l));if(n){e=n._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ps.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=n,Pt(n);return}n=e.ownerDocument||e,i=eb(i),(l=Pe.get(l))&&Hp(i,l),n=n.createElement("link"),Pt(n);var r=n;r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),ne(n,"link",i),a.instance=n}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ps.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Iu=0;function Q1(t,e){return t.stylesheets&&t.count===0&&Ho(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var i=setTimeout(function(){if(t.stylesheets&&Ho(t,t.stylesheets),t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}},6e4+e);0<t.imgBytes&&Iu===0&&(Iu=62500*w1());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ho(t,t.stylesheets),t.unsuspend)){var n=t.unsuspend;t.unsuspend=null,n()}},(t.imgBytes>Iu?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(l)}}:null}function ps(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ho(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ds=null;function Ho(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ds=new Map,e.forEach(Y1,t),ds=null,ps.call(t))}function Y1(t,e){if(!(e.state.loading&4)){var a=ds.get(t);if(a)var i=a.get(null);else{a=new Map,ds.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<l.length;n++){var r=l[n];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),i=r)}i&&a.set(null,i)}l=e.instance,r=l.getAttribute("data-precedence"),n=a.get(r)||i,n===i&&a.set(null,l),a.set(r,l),this.count++,i=ps.bind(this),l.addEventListener("load",i),l.addEventListener("error",i),n?n.parentNode.insertBefore(l,n.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var zr={$$typeof:Ra,Provider:null,Consumer:null,_currentValue:Fi,_currentValue2:Fi,_threadCount:0};function X1(t,e,a,i,l,n,r,o,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ku(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ku(0),this.hiddenUpdates=ku(null),this.identifierPrefix=i,this.onUncaughtError=l,this.onCaughtError=n,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function ib(t,e,a,i,l,n,r,o,s,c,f,b){return t=new X1(t,e,a,r,s,c,f,b,o),e=1,n===!0&&(e|=24),n=qe(3,null,null,e),t.current=n,n.stateNode=t,e=pp(),e.refCount++,t.pooledCache=e,e.refCount++,n.memoizedState={element:i,isDehydrated:a,cache:e},hp(n),t}function lb(t){return t?(t=Gl,t):Gl}function nb(t,e,a,i,l,n){l=lb(l),i.context===null?i.context=l:i.pendingContext=l,i=gi(e),i.payload={element:a},n=n===void 0?null:n,n!==null&&(i.callback=n),a=mi(t,i,e),a!==null&&(ke(a,t,e),nr(a,t,e))}function yh(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Bp(t,e){yh(t,e),(t=t.alternate)&&yh(t,e)}function rb(t){if(t.tag===13||t.tag===31){var e=ol(t,67108864);e!==null&&ke(e,t,67108864),Bp(t,67108864)}}function vh(t){if(t.tag===13||t.tag===31){var e=Le();e=Wc(e);var a=ol(t,e);a!==null&&ke(a,t,e),Bp(t,e)}}var fs=!0;function Z1(t,e,a,i){var l=Q.T;Q.T=null;var n=ot.p;try{ot.p=2,jp(t,e,a,i)}finally{ot.p=n,Q.T=l}}function V1(t,e,a,i){var l=Q.T;Q.T=null;var n=ot.p;try{ot.p=8,jp(t,e,a,i)}finally{ot.p=n,Q.T=l}}function jp(t,e,a,i){if(fs){var l=Vc(i);if(l===null)$u(t,e,i,hs,a),_h(t,i);else if(F1(l,t,e,a,i))i.stopPropagation();else if(_h(t,i),e&4&&-1<K1.indexOf(t)){for(;l!==null;){var n=un(l);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var r=Zi(n.pendingLanes);if(r!==0){var o=n;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var s=1<<31-Re(r);o.entanglements[1]|=s,r&=~s}ba(n),(rt&6)===0&&(is=Ce()+500,Ur(0,!1))}}break;case 31:case 13:o=ol(n,2),o!==null&&ke(o,n,2),Ts(),Bp(n,2)}if(n=Vc(i),n===null&&$u(t,e,i,hs,a),n===l)break;l=n}l!==null&&i.stopPropagation()}else $u(t,e,i,null,a)}}function Vc(t){return t=ep(t),Qp(t)}var hs=null;function Qp(t){if(hs=null,t=Cl(t),t!==null){var e=Or(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Eh(e),t!==null)return t;t=null}else if(a===31){if(t=Th(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return hs=t,null}function ob(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ny()){case qh:return 2;case Dh:return 8;case Yo:case Ry:return 32;case Ch:return 268435456;default:return 32}default:return 32}}var Kc=!1,vi=null,_i=null,xi=null,Er=new Map,Tr=new Map,oi=[],K1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _h(t,e){switch(t){case"focusin":case"focusout":vi=null;break;case"dragenter":case"dragleave":_i=null;break;case"mouseover":case"mouseout":xi=null;break;case"pointerover":case"pointerout":Er.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tr.delete(e.pointerId)}}function Fn(t,e,a,i,l,n){return t===null||t.nativeEvent!==n?(t={blockedOn:e,domEventName:a,eventSystemFlags:i,nativeEvent:n,targetContainers:[l]},e!==null&&(e=un(e),e!==null&&rb(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function F1(t,e,a,i,l){switch(e){case"focusin":return vi=Fn(vi,t,e,a,i,l),!0;case"dragenter":return _i=Fn(_i,t,e,a,i,l),!0;case"mouseover":return xi=Fn(xi,t,e,a,i,l),!0;case"pointerover":var n=l.pointerId;return Er.set(n,Fn(Er.get(n)||null,t,e,a,i,l)),!0;case"gotpointercapture":return n=l.pointerId,Tr.set(n,Fn(Tr.get(n)||null,t,e,a,i,l)),!0}return!1}function sb(t){var e=Cl(t.target);if(e!==null){var a=Or(e);if(a!==null){if(e=a.tag,e===13){if(e=Eh(a),e!==null){t.blockedOn=e,af(t.priority,function(){vh(a)});return}}else if(e===31){if(e=Th(a),e!==null){t.blockedOn=e,af(t.priority,function(){vh(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Go(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Vc(t.nativeEvent);if(a===null){a=t.nativeEvent;var i=new a.constructor(a.type,a);pc=i,a.target.dispatchEvent(i),pc=null}else return e=un(a),e!==null&&rb(e),t.blockedOn=a,!1;e.shift()}return!0}function xh(t,e,a){Go(t)&&a.delete(e)}function J1(){Kc=!1,vi!==null&&Go(vi)&&(vi=null),_i!==null&&Go(_i)&&(_i=null),xi!==null&&Go(xi)&&(xi=null),Er.forEach(xh),Tr.forEach(xh)}function So(t,e){t.blockedOn===e&&(t.blockedOn=null,Kc||(Kc=!0,$t.unstable_scheduleCallback($t.unstable_NormalPriority,J1)))}var ko=null;function wh(t){ko!==t&&(ko=t,$t.unstable_scheduleCallback($t.unstable_NormalPriority,function(){ko===t&&(ko=null);for(var e=0;e<t.length;e+=3){var a=t[e],i=t[e+1],l=t[e+2];if(typeof i!="function"){if(Qp(i||a)===null)continue;break}var n=un(a);n!==null&&(t.splice(e,3),e-=3,Tc(n,{pending:!0,data:l,method:a.method,action:i},i,l))}}))}function on(t){function e(s){return So(s,t)}vi!==null&&So(vi,t),_i!==null&&So(_i,t),xi!==null&&So(xi,t),Er.forEach(e),Tr.forEach(e);for(var a=0;a<oi.length;a++){var i=oi[a];i.blockedOn===t&&(i.blockedOn=null)}for(;0<oi.length&&(a=oi[0],a.blockedOn===null);)sb(a),a.blockedOn===null&&oi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(i=0;i<a.length;i+=3){var l=a[i],n=a[i+1],r=l[ze]||null;if(typeof n=="function")r||wh(a);else if(r){var o=null;if(n&&n.hasAttribute("formAction")){if(l=n,r=n[ze]||null)o=r.formAction;else if(Qp(l)!==null)continue}else o=r.action;typeof o=="function"?a[i+1]=o:(a.splice(i,3),i-=3),wh(a)}}}function ub(){function t(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(r){return l=r})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),i||setTimeout(a,20)}function a(){if(!i&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Yp(t){this._internalRoot=t}As.prototype.render=Yp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(S(409));var a=e.current,i=Le();nb(a,i,t,e,null,null)};As.prototype.unmount=Yp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;nb(t.current,2,null,t,null,null),Ts(),e[sn]=null}};function As(t){this._internalRoot=t}As.prototype.unstable_scheduleHydration=function(t){if(t){var e=Hh();t={blockedOn:null,target:t,priority:e};for(var a=0;a<oi.length&&e!==0&&e<oi[a].priority;a++);oi.splice(a,0,t),a===0&&sb(t)}};var Sh=kh.version;if(Sh!=="19.2.8")throw Error(S(527,Sh,"19.2.8"));ot.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=Ty(e),t=t!==null?Oh(t):null,t=t===null?null:t.stateNode,t};var $1={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Jn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Jn.isDisabled&&Jn.supportsFiber))try{Mr=Jn.inject($1),Ne=Jn}catch{}var Jn;qs.createRoot=function(t,e){if(!zh(t))throw Error(S(299));var a=!1,i="",l=tm,n=em,r=am;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(n=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ib(t,1,!1,null,null,a,i,null,l,n,r,ub),t[sn]=e.current,Up(t),new Yp(e)};qs.hydrateRoot=function(t,e,a){if(!zh(t))throw Error(S(299));var i=!1,l="",n=tm,r=em,o=am,s=null;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),e=ib(t,1,!0,e,a!=null?a:null,i,l,s,n,r,o,ub),e.context=lb(null),a=e.current,i=Le(),i=Wc(i),l=gi(i),l.callback=null,mi(a,l,i),a=i,e.current.lanes=a,qr(e,a),ba(e),t[sn]=e.current,Up(t),new As(e)};qs.version="19.2.8"});var fb=ca((bx,db)=>{"use strict";function pb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pb)}catch(t){console.error(t)}}pb(),db.exports=cb()});var gb=ca(Ds=>{"use strict";var W1=Symbol.for("react.transitional.element"),I1=Symbol.for("react.fragment");function hb(t,e,a){var i=null;if(a!==void 0&&(i=""+a),e.key!==void 0&&(i=""+e.key),"key"in e){a={};for(var l in e)l!=="key"&&(a[l]=e[l])}else a=e;return e=a.ref,{$$typeof:W1,type:t,key:i,ref:e!==void 0?e:null,props:a}}Ds.Fragment=I1;Ds.jsx=hb;Ds.jsxs=hb});var _t=ca((vx,mb)=>{"use strict";mb.exports=gb()});var xl=F(Ft()),W0=F(fb());var gn=F(Ft(),1),bb=F(_t(),1),Xp=gn.createContext(void 0),Zp=t=>{let e=gn.useContext(Xp);if(t)return t;if(!e)throw new Error("No QueryClient set, use QueryClientProvider to set one");return e},Vp=({client:t,children:e})=>(gn.useEffect(()=>(t.mount(),()=>{t.unmount()}),[t]),(0,bb.jsx)(Xp.Provider,{value:t,children:e}));var P1={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:t=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:t=>clearInterval(t)},Oi,Kp,yb,t_=(yb=class{constructor(){L(this,Oi,P1);L(this,Kp,!1)}setTimeoutProvider(t){q(this,Oi,t)}setTimeout(t,e){return g(this,Oi).setTimeout(t,e)}clearTimeout(t){g(this,Oi).clearTimeout(t)}setInterval(t,e){return g(this,Oi).setInterval(t,e)}clearInterval(t){g(this,Oi).clearInterval(t)}},Oi=new WeakMap,Kp=new WeakMap,yb),ya=new t_;function vb(t){setTimeout(t,0)}var Jp=typeof window=="undefined"||"Deno"in globalThis;function Lt(){}function wb(t,e){return typeof t=="function"?t(e):t}function Cs(t){return typeof t=="number"&&t>=0&&t!==1/0}function Ns(t,e){return Math.max(t+(e||0)-Date.now(),0)}function xt(t,e){return typeof t=="function"?t(e):t}function Rs(t,e){let{type:a="all",exact:i,fetchStatus:l,predicate:n,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Br(r,e.options))return!1}else if(!Mi(e.queryKey,r))return!1}if(a!=="all"){let s=e.isActive();if(a==="active"&&!s||a==="inactive"&&s)return!1}return!(typeof o=="boolean"&&e.isStale()!==o||l&&l!==e.state.fetchStatus||n&&!n(e))}function Ls(t,e){let{exact:a,status:i,predicate:l,mutationKey:n}=t;if(n){if(!e.options.mutationKey)return!1;if(a){if(ul(e.options.mutationKey)!==ul(n))return!1}else if(!Mi(e.options.mutationKey,n))return!1}return!(i&&e.state.status!==i||l&&!l(e))}function Br(t,e){return((e==null?void 0:e.queryKeyHashFn)||ul)(t)}function ul(t){return JSON.stringify(t,(e,a)=>Fp(a)?Object.keys(a).sort().reduce((i,l)=>(i[l]=a[l],i),{}):a)}function Mi(t,e){if(t===e)return!0;if(typeof t!=typeof e)return!1;if(t&&e&&typeof t=="object"&&typeof e=="object"){if(Array.isArray(t)&&Array.isArray(e)){for(let i=0;i<e.length;i++)if(!Mi(t[i],e[i]))return!1;return!0}let a=Object.keys(e);for(let i of a)if(!Mi(t[i],e[i]))return!1;return!0}return!1}var e_=Object.prototype.hasOwnProperty;function $p(t,e,a=0){if(t===e)return t;if(a>500)return e;let i=_b(t)&&_b(e);if(!i&&!(Fp(t)&&Fp(e)))return e;let l=(i?t:Object.keys(t)).length,n=i?e:Object.keys(e),r=n.length,o=i?new Array(r):{},s=0;for(let c=0;c<r;c++){let f=i?c:n[c],b=t[f],u=e[f];if(b===u){o[f]=b,(i?c<l:e_.call(t,f))&&s++;continue}if(b===null||u===null||typeof b!="object"||typeof u!="object"){o[f]=u;continue}let d=$p(b,u,a+1);o[f]=d,d===b&&s++}return l===r&&s===l?t:o}function Us(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let a in t)if(t[a]!==e[a])return!1;return!0}function _b(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Fp(t){if(!xb(t))return!1;let e=t.constructor;if(e===void 0)return!0;let a=e.prototype;return!(!xb(a)||!a.hasOwnProperty("isPrototypeOf")||Object.getPrototypeOf(t)!==Object.prototype)}function xb(t){return Object.prototype.toString.call(t)==="[object Object]"}function Sb(t){return new Promise(e=>{ya.setTimeout(e,t)})}function jr(t,e,a){return typeof a.structuralSharing=="function"?a.structuralSharing(t,e):a.structuralSharing!==!1?$p(t,e):e}function kb(t,e,a=0){let i=[...t,e];return a&&i.length>a?i.slice(1):i}function zb(t,e,a=0){let i=[e,...t];return a&&i.length>a?i.slice(0,-1):i}var mn=Symbol();function Hs(t,e){return!t.queryFn&&(e!=null&&e.initialPromise)?()=>e.initialPromise:!t.queryFn||t.queryFn===mn?()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)):t.queryFn}function Gs(t,e){return typeof t=="function"?t(...e):!!t}function Eb(t,e,a){let i=!1,l;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>(l!=null||(l=e()),i||(i=!0,l.aborted?a():l.addEventListener("abort",a,{once:!0})),l)}),t}var a_=()=>Jp,bn=()=>a_();var va=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var cl,Ai,yn,Tb,i_=(Tb=class extends va{constructor(){super();L(this,cl);L(this,Ai);L(this,yn);q(this,yn,e=>{if(typeof window!="undefined"&&window.addEventListener){let a=()=>e();return window.addEventListener("visibilitychange",a,!1),()=>{window.removeEventListener("visibilitychange",a)}}})}onSubscribe(){g(this,Ai)||this.setEventListener(g(this,yn))}onUnsubscribe(){var e;this.hasListeners()||((e=g(this,Ai))==null||e.call(this),q(this,Ai,void 0))}setEventListener(e){var a;q(this,yn,e),(a=g(this,Ai))==null||a.call(this),q(this,Ai,e(i=>{typeof i=="boolean"?this.setFocused(i):this.onFocus()}))}setFocused(e){g(this,cl)!==e&&(q(this,cl,e),this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(a=>{a(e)})}isFocused(){var e;return typeof g(this,cl)=="boolean"?g(this,cl):((e=globalThis.document)==null?void 0:e.visibilityState)!=="hidden"}},cl=new WeakMap,Ai=new WeakMap,yn=new WeakMap,Tb),vn=new i_;var Ob=vb;function l_(){let t=[],e=0,a=o=>{o()},i=o=>{o()},l=Ob,n=o=>{e?t.push(o):l(()=>{a(o)})},r=()=>{let o=t;t=[],o.length&&l(()=>{i(()=>{o.forEach(s=>{a(s)})})})};return{batch:o=>{let s;e++;try{s=o()}finally{e--,e||r()}return s},batchCalls:o=>(...s)=>{n(()=>{o(...s)})},schedule:n,setNotifyFunction:o=>{a=o},setBatchNotifyFunction:o=>{i=o},setScheduler:o=>{l=o}}}var wt=l_();var _n,qi,xn,Mb,n_=(Mb=class extends va{constructor(){super();L(this,_n,!0);L(this,qi);L(this,xn);q(this,xn,e=>{if(typeof window!="undefined"&&window.addEventListener){let a=()=>e(!0),i=()=>e(!1);return window.addEventListener("online",a,!1),window.addEventListener("offline",i,!1),()=>{window.removeEventListener("online",a),window.removeEventListener("offline",i)}}})}onSubscribe(){g(this,qi)||this.setEventListener(g(this,xn))}onUnsubscribe(){var e;this.hasListeners()||((e=g(this,qi))==null||e.call(this),q(this,qi,void 0))}setEventListener(e){var a;q(this,xn,e),(a=g(this,qi))==null||a.call(this),q(this,qi,e(this.setOnline.bind(this)))}setOnline(e){g(this,_n)!==e&&(q(this,_n,e),this.listeners.forEach(a=>{a(e)}))}isOnline(){return g(this,_n)}},_n=new WeakMap,qi=new WeakMap,xn=new WeakMap,Mb),wn=new n_;function r_(t){return Math.min(1e3*2**t,3e4)}function Wp(t){return(t!=null?t:"online")==="online"?wn.isOnline():!0}var Bs=class extends Error{constructor(t){super("CancelledError"),this.revert=t==null?void 0:t.revert,this.silent=t==null?void 0:t.silent}};function js(t){let e=!1,a=0,i,l="pending",n,r,o=new Promise((p,m)=>{n=p,r=m});o.catch(Lt);let s=()=>l!=="pending",c=p=>{var m;if(!s()){let y=new Bs(p);x(y),(m=t.onCancel)==null||m.call(t,y)}},f=()=>{e=!0},b=()=>{e=!1},u=()=>vn.isFocused()&&(t.networkMode==="always"||wn.isOnline())&&t.canRun(),d=()=>Wp(t.networkMode)&&t.canRun(),_=p=>{s()||(i==null||i(),l="resolved",n(p))},x=p=>{s()||(i==null||i(),l="rejected",r(p))},O=()=>new Promise(p=>{var m;i=y=>{(s()||u())&&p(y)},(m=t.onPause)==null||m.call(t)}).then(()=>{var p;i=void 0,s()||(p=t.onContinue)==null||p.call(t)}),h=()=>{if(s())return;let p,m=a===0?t.initialPromise:void 0;try{p=m!=null?m:t.fn()}catch(y){p=Promise.reject(y)}Promise.resolve(p).then(_).catch(y=>{var A,N,B;if(s())return;let v=(A=t.retry)!=null?A:bn()?0:3,T=(N=t.retryDelay)!=null?N:r_,z=typeof T=="function"?T(a,y):T,M=v===!0||typeof v=="number"&&a<v||typeof v=="function"&&v(a,y);if(e||!M){x(y);return}a++,(B=t.onFail)==null||B.call(t,a,y),Sb(z).then(()=>u()?void 0:O()).then(()=>{e?x(y):h()})})};return{promise:o,status:()=>l,cancel:c,continue:()=>(i==null||i(),o),cancelRetry:f,continueRetry:b,canStart:d,start:()=>(d()?h():O().then(h),o)}}var pl,Ab,Qs=(Ab=class{constructor(){L(this,pl)}destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),Cs(this.gcTime)&&q(this,pl,ya.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t!=null?t:bn()?1/0:3e5)}clearGcTimeout(){g(this,pl)!==void 0&&(ya.clearTimeout(g(this,pl)),q(this,pl,void 0))}},pl=new WeakMap,Ab);function Db(t){return{onFetch:(e,a)=>{var f,b,u,d,_;let i=e.options,l=(u=(b=(f=e.fetchOptions)==null?void 0:f.meta)==null?void 0:b.fetchMore)==null?void 0:u.direction,n=((d=e.state.data)==null?void 0:d.pages)||[],r=((_=e.state.data)==null?void 0:_.pageParams)||[],o={pages:[],pageParams:[]},s=0,c=async()=>{var m;let x=!1,O=y=>{Eb(y,()=>e.signal,()=>x=!0)},h=Hs(e.options,e.fetchOptions),p=async(y,v,T)=>{if(x)return Promise.reject(e.signal.reason);if(v==null&&y.pages.length)return Promise.resolve(y);let M=(()=>{let zt={client:e.client,queryKey:e.queryKey,pageParam:v,direction:T?"backward":"forward",meta:e.options.meta};return O(zt),zt})(),A=await h(M),{maxPages:N}=e.options,B=T?zb:kb;return{pages:B(y.pages,A,N),pageParams:B(y.pageParams,v,N)}};if(l&&n.length){let y=l==="backward",v=y?o_:qb,T={pages:n,pageParams:r};o=await p(T,v(i,T),y)}else{let y=t!=null?t:n.length;do{let v=s===0?(m=r[0])!=null?m:i.initialPageParam:qb(i,o);if(s>0&&v==null)break;o=await p(o,v),s++}while(s<y)}return o};e.options.persister?e.fetchFn=()=>{var x,O;return(O=(x=e.options).persister)==null?void 0:O.call(x,c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},a)}:e.fetchFn=c}}}function qb(t,{pages:e,pageParams:a}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,a[i],a):void 0}function o_(t,{pages:e,pageParams:a}){var i;return e.length>0?(i=t.getPreviousPageParam)==null?void 0:i.call(t,e[0],e,a[0],a):void 0}var Sn,dl,kn,ta,fl,Wt,Qr,hl,ra,Ka,Rb,Lb=(Rb=class extends Qs{constructor(e){var a;super();L(this,ra);L(this,Sn);L(this,dl);L(this,kn);L(this,ta);L(this,fl);L(this,Wt);L(this,Qr);L(this,hl);q(this,hl,!1),q(this,Qr,e.defaultOptions),this.setOptions(e.options),this.observers=[],q(this,fl,e.client),q(this,ta,g(this,fl).getQueryCache()),this.queryKey=e.queryKey,this.queryHash=e.queryHash,q(this,dl,Nb(this.options)),this.state=(a=e.state)!=null?a:g(this,dl),this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return g(this,Sn)}get promise(){var e;return(e=g(this,Wt))==null?void 0:e.promise}setOptions(e){if(this.options={...g(this,Qr),...e},e!=null&&e._type&&q(this,Sn,e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let a=Nb(this.options);a.data!==void 0&&(this.setState(Cb(a.data,a.dataUpdatedAt)),q(this,dl,a))}}optionalRemove(){!this.observers.length&&this.state.fetchStatus==="idle"&&g(this,ta).remove(this)}setData(e,a){let i=jr(this.state.data,e,this.options);return W(this,ra,Ka).call(this,{data:i,type:"success",dataUpdatedAt:a==null?void 0:a.updatedAt,manual:a==null?void 0:a.manual}),i}setState(e){W(this,ra,Ka).call(this,{type:"setState",state:e})}cancel(e){var i,l;let a=(i=g(this,Wt))==null?void 0:i.promise;return(l=g(this,Wt))==null||l.cancel(e),a?a.then(Lt).catch(Lt):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return g(this,dl)}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>xt(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===mn||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.getObserversCount()>0?this.observers.some(e=>xt(e.options.staleTime,this)==="static"):!1}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e==="static"?!1:this.state.isInvalidated?!0:!Ns(this.state.dataUpdatedAt,e)}onFocus(){var e,a;(e=this.observers.find(i=>i.shouldFetchOnWindowFocus()))==null||e.refetch({cancelRefetch:!1}),(a=g(this,Wt))==null||a.continue()}onOnline(){var e,a;(e=this.observers.find(i=>i.shouldFetchOnReconnect()))==null||e.refetch({cancelRefetch:!1}),(a=g(this,Wt))==null||a.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),g(this,ta).notify({type:"observerAdded",query:this,observer:e}))}removeObserver(e){let a=this.observers.indexOf(e);a!==-1&&(this.observers.splice(a,1),this.observers.length||(g(this,Wt)&&(g(this,hl)||this.state.fetchStatus==="paused"&&this.state.status==="pending"?g(this,Wt).cancel({revert:!0}):g(this,Wt).cancelRetry()),this.scheduleGc()),g(this,ta).notify({type:"observerRemoved",query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||W(this,ra,Ka).call(this,{type:"invalidate"})}async fetch(e,a){var c,f,b,u,d,_,x,O,h,p,m,y;if(this.state.fetchStatus!=="idle"&&((c=g(this,Wt))==null?void 0:c.status())!=="rejected"){if(this.state.data!==void 0&&(a!=null&&a.cancelRefetch))this.cancel({silent:!0});else if(g(this,Wt))return g(this,Wt).continueRetry(),g(this,Wt).promise}if(e&&this.setOptions(e),!this.options.queryFn){let v=this.observers.find(T=>T.options.queryFn);v&&this.setOptions(v.options)}let i=new AbortController,l=v=>{Object.defineProperty(v,"signal",{enumerable:!0,get:()=>(q(this,hl,!0),i.signal)})},n=()=>{let v=Hs(this.options,a),z=(()=>{let M={client:g(this,fl),queryKey:this.queryKey,meta:this.meta};return l(M),M})();return q(this,hl,!1),this.options.persister?this.options.persister(v,z,this):v(z)},o=(()=>{let v={fetchOptions:a,options:this.options,queryKey:this.queryKey,client:g(this,fl),state:this.state,fetchFn:n};return l(v),v})();(f=g(this,Sn)==="infinite"?Db(this.options.pages):this.options.behavior)==null||f.onFetch(o,this),q(this,kn,this.state),(this.state.fetchStatus==="idle"||this.state.fetchMeta!==((b=o.fetchOptions)==null?void 0:b.meta))&&W(this,ra,Ka).call(this,{type:"fetch",meta:(u=o.fetchOptions)==null?void 0:u.meta});let s=q(this,Wt,js({initialPromise:a==null?void 0:a.initialPromise,fn:o.fetchFn,onCancel:v=>{v instanceof Bs&&v.revert&&this.setState({...g(this,kn),fetchStatus:"idle"}),i.abort()},onFail:(v,T)=>{W(this,ra,Ka).call(this,{type:"failed",failureCount:v,error:T})},onPause:()=>{W(this,ra,Ka).call(this,{type:"pause"})},onContinue:()=>{W(this,ra,Ka).call(this,{type:"continue"})},retry:o.options.retry,retryDelay:o.options.retryDelay,networkMode:o.options.networkMode,canRun:()=>!0}));try{let v=await s.start();if(v===void 0)throw new Error(`${this.queryHash} data is undefined`);return this.setData(v),(_=(d=g(this,ta).config).onSuccess)==null||_.call(d,v,this),(O=(x=g(this,ta).config).onSettled)==null||O.call(x,v,this.state.error,this),v}catch(v){if(v instanceof Bs){if(v.silent)return g(this,Wt).promise;if(v.revert){if(this.state.data===void 0)throw v;return this.state.data}}throw W(this,ra,Ka).call(this,{type:"error",error:v}),(p=(h=g(this,ta).config).onError)==null||p.call(h,v,this),(y=(m=g(this,ta).config).onSettled)==null||y.call(m,this.state.data,v,this),v}finally{g(this,Wt)===s&&q(this,Wt,void 0),this.scheduleGc()}}},Sn=new WeakMap,dl=new WeakMap,kn=new WeakMap,ta=new WeakMap,fl=new WeakMap,Wt=new WeakMap,Qr=new WeakMap,hl=new WeakMap,ra=new WeakSet,Ka=function(e){let a=i=>{var l;switch(e.type){case"failed":return{...i,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...i,fetchStatus:"paused"};case"continue":return{...i,fetchStatus:"fetching"};case"fetch":return{...i,...Ip(i.data,this.options),fetchMeta:(l=e.meta)!=null?l:null};case"success":let n={...i,...Cb(e.data,e.dataUpdatedAt),dataUpdateCount:i.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return q(this,kn,e.manual?n:void 0),n;case"error":let r=e.error;return{...i,error:r,errorUpdateCount:i.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:i.fetchFailureCount+1,fetchFailureReason:r,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...i,isInvalidated:!0};case"setState":return{...i,...e.state}}};this.state=a(this.state),wt.batch(()=>{this.observers.slice().forEach(i=>{i.onQueryUpdate()}),g(this,ta).notify({query:this,type:"updated",action:e})})},Rb);function Ip(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Wp(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Cb(t,e){return{data:t,dataUpdatedAt:e!=null?e:Date.now(),error:null,isInvalidated:!1,status:"success"}}function Nb(t){let e=typeof t.initialData=="function"?t.initialData():t.initialData,a=e!==void 0,i=a?typeof t.initialDataUpdatedAt=="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:a?i!=null?i:Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:a?"success":"pending",fetchStatus:"idle"}}var ge,it,Xr,me,gl,zn,Fa,Zr,En,Tn,ml,bl,Di,On,st,Yr,Pp,td,ed,ad,id,ld,nd,rd,Gb,sd=(Gb=class extends va{constructor(e,a){super();L(this,st);L(this,ge);L(this,it);L(this,Xr);L(this,me);L(this,gl);L(this,zn);L(this,Fa);L(this,Zr);L(this,En);L(this,Tn);L(this,ml);L(this,bl);L(this,Di);L(this,On,new Set);this.options=a,q(this,ge,e),q(this,Fa,null),this.bindMethods(),this.setOptions(a)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(g(this,it).addObserver(this),Ub(g(this,it),this.options)?W(this,st,Yr).call(this):this.updateResult(),W(this,st,id).call(this))}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return od(g(this,it),this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return od(g(this,it),this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,W(this,st,ld).call(this),W(this,st,nd).call(this),g(this,it).removeObserver(this)}setOptions(e){let a=this.options,i=g(this,it);if(this.options=g(this,ge).defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!="boolean"&&typeof this.options.enabled!="function"&&typeof xt(this.options.enabled,g(this,it))!="boolean")throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");W(this,st,rd).call(this),g(this,it).setOptions(this.options),a._defaulted&&!Us(this.options,a)&&g(this,ge).getQueryCache().notify({type:"observerOptionsUpdated",query:g(this,it),observer:this});let l=this.hasListeners();l&&Hb(g(this,it),i,this.options,a)&&W(this,st,Yr).call(this),this.updateResult(),l&&(g(this,it)!==i||xt(this.options.enabled,g(this,it))!==xt(a.enabled,g(this,it))||xt(this.options.staleTime,g(this,it))!==xt(a.staleTime,g(this,it)))&&W(this,st,td).call(this);let n=W(this,st,ed).call(this);l&&(g(this,it)!==i||xt(this.options.enabled,g(this,it))!==xt(a.enabled,g(this,it))||n!==g(this,Di))&&W(this,st,ad).call(this,n)}getOptimisticResult(e){let a=g(this,ge).getQueryCache().build(g(this,ge),e),i=this.createResult(a,e);return Us(this.getCurrentResult(),i)||(q(this,me,i),q(this,zn,this.options),q(this,gl,g(this,it).state)),i}getCurrentResult(){return g(this,me)}trackResult(e,a){return new Proxy(e,{get:(i,l)=>(this.trackProp(l),a==null||a(l),Reflect.get(i,l))})}trackProp(e){g(this,On).add(e)}getCurrentQuery(){return g(this,it)}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let a=g(this,ge).defaultQueryOptions(e),i=g(this,ge).getQueryCache().build(g(this,ge),a),l=()=>{},n,r=new Promise(o=>{n=o,l=g(this,ge).getQueryCache().subscribe(s=>{s.type==="updated"&&s.query.queryHash===i.queryHash&&i.state.data!==void 0&&(l(),o(this.createResult(i,a)))})});return Promise.race([i.fetch().then(()=>{let o=this.createResult(i,a);return n==null||n(o),o}).finally(()=>{l()}),r])}fetch(e){var a;return W(this,st,Yr).call(this,{...e,cancelRefetch:(a=e.cancelRefetch)!=null?a:!0}).then(()=>(this.updateResult(),g(this,me)))}createResult(e,a){var T;let i=g(this,it),l=this.options,n=g(this,me),r=g(this,gl),o=g(this,zn),s=e!==i?e.state:g(this,Xr),{state:c}=e,f={...c},b=!1,u;if(a._optimisticResults){let z=this.hasListeners(),M=!z&&Ub(e,a),A=z&&Hb(e,i,a,l);(M||A)&&(f={...f,...Ip(c.data,e.options)}),a._optimisticResults==="isRestoring"&&(f.fetchStatus="idle")}let{error:d,errorUpdatedAt:_,status:x}=f;u=f.data;let O=!1;if(a.placeholderData!==void 0&&u===void 0&&x==="pending"){let z;n!=null&&n.isPlaceholderData&&a.placeholderData===(o==null?void 0:o.placeholderData)?(z=n.data,O=!0):z=typeof a.placeholderData=="function"?a.placeholderData((T=g(this,Tn))==null?void 0:T.state.data,g(this,Tn)):a.placeholderData,z!==void 0&&(x="success",u=jr(n==null?void 0:n.data,z,a),b=!0)}if(a.select&&u!==void 0&&!O)if(n&&u===(r==null?void 0:r.data)&&a.select===g(this,Zr))u=g(this,En);else try{q(this,Zr,a.select),u=a.select(u),u=jr(n==null?void 0:n.data,u,a),q(this,En,u),q(this,Fa,null)}catch(z){q(this,Fa,z)}else u===void 0&&q(this,Fa,null);g(this,Fa)&&(d=g(this,Fa),u=g(this,En),_=Date.now(),x="error",b=!1);let h=f.fetchStatus==="fetching",p=x==="pending",m=x==="error",y=p&&h,v=u!==void 0;return{status:x,fetchStatus:f.fetchStatus,isPending:p,isSuccess:x==="success",isError:m,isInitialLoading:y,isLoading:y,data:u,dataUpdatedAt:f.dataUpdatedAt,error:d,errorUpdatedAt:_,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:f.dataUpdateCount>s.dataUpdateCount||f.errorUpdateCount>s.errorUpdateCount,isFetching:h,isRefetching:h&&!p,isLoadingError:m&&!v,isPaused:f.fetchStatus==="paused",isPlaceholderData:b,isRefetchError:m&&v,isStale:ud(e,a),refetch:this.refetch,isEnabled:xt(a.enabled,e)!==!1}}updateResult(){let e=g(this,me),a=this.createResult(g(this,it),this.options);if(q(this,gl,g(this,it).state),q(this,zn,this.options),g(this,gl).data!==void 0&&q(this,Tn,g(this,it)),Us(a,e))return;q(this,me,a);let l=(()=>{if(!e)return!0;let{notifyOnChangeProps:n}=this.options,r=typeof n=="function"?n():n;if(r==="all"||!r&&!g(this,On).size)return!0;let o=new Set(r!=null?r:g(this,On));return this.options.throwOnError&&o.add("error"),Object.keys(g(this,me)).some(s=>{let c=s;return g(this,me)[c]!==e[c]&&o.has(c)})})();wt.batch(()=>{l&&this.listeners.forEach(n=>{n(g(this,me))}),g(this,ge).getQueryCache().notify({query:g(this,it),type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&W(this,st,id).call(this)}},ge=new WeakMap,it=new WeakMap,Xr=new WeakMap,me=new WeakMap,gl=new WeakMap,zn=new WeakMap,Fa=new WeakMap,Zr=new WeakMap,En=new WeakMap,Tn=new WeakMap,ml=new WeakMap,bl=new WeakMap,Di=new WeakMap,On=new WeakMap,st=new WeakSet,Yr=function(e){W(this,st,rd).call(this);let a=g(this,it).fetch(this.options,e);return e!=null&&e.throwOnError||(a=a.catch(Lt)),a},Pp=function(e){return!bn()&&xt(this.options.enabled,g(this,it))!==!1&&Cs(e)},td=function(){W(this,st,ld).call(this);let e=xt(this.options.staleTime,g(this,it));if(g(this,me).isStale||!W(this,st,Pp).call(this,e))return;let a=Ns(g(this,me).dataUpdatedAt,e)+1;q(this,ml,ya.setTimeout(()=>{g(this,me).isStale||this.updateResult()},a))},ed=function(){var e;return(e=typeof this.options.refetchInterval=="function"?this.options.refetchInterval(g(this,it)):this.options.refetchInterval)!=null?e:!1},ad=function(e){W(this,st,nd).call(this),q(this,Di,e),!(g(this,Di)===0||!W(this,st,Pp).call(this,g(this,Di)))&&q(this,bl,ya.setInterval(()=>{(this.options.refetchIntervalInBackground||vn.isFocused())&&W(this,st,Yr).call(this)},g(this,Di)))},id=function(){W(this,st,td).call(this),W(this,st,ad).call(this,W(this,st,ed).call(this))},ld=function(){g(this,ml)!==void 0&&(ya.clearTimeout(g(this,ml)),q(this,ml,void 0))},nd=function(){g(this,bl)!==void 0&&(ya.clearInterval(g(this,bl)),q(this,bl,void 0))},rd=function(){let e=g(this,ge).getQueryCache().build(g(this,ge),this.options);if(e===g(this,it))return;let a=g(this,it);q(this,it,e),q(this,Xr,e.state),this.hasListeners()&&(a==null||a.removeObserver(this),e.addObserver(this))},Gb);function s_(t,e){return xt(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&xt(e.retryOnMount,t)===!1)}function Ub(t,e){return s_(t,e)||t.state.data!==void 0&&od(t,e,e.refetchOnMount)}function od(t,e,a){if(xt(e.enabled,t)!==!1&&xt(e.staleTime,t)!=="static"){let i=typeof a=="function"?a(t):a;return i==="always"||i!==!1&&ud(t,e)}return!1}function Hb(t,e,a,i){return(t!==e||xt(i.enabled,t)===!1)&&(!a.suspense||t.state.status!=="error")&&ud(t,a)}function ud(t,e){return xt(e.enabled,t)!==!1&&t.isStaleByTime(xt(e.staleTime,t))}var Vr,_a,ue,yl,xa,Ci,Bb,jb=(Bb=class extends Qs{constructor(e){super();L(this,xa);L(this,Vr);L(this,_a);L(this,ue);L(this,yl);q(this,Vr,e.client),this.mutationId=e.mutationId,q(this,ue,e.mutationCache),q(this,_a,[]),this.state=e.state||u_(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){g(this,_a).includes(e)||(g(this,_a).push(e),this.clearGcTimeout(),g(this,ue).notify({type:"observerAdded",mutation:this,observer:e}))}removeObserver(e){q(this,_a,g(this,_a).filter(a=>a!==e)),this.scheduleGc(),g(this,ue).notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){g(this,_a).length||(this.state.status==="pending"?this.scheduleGc():g(this,ue).remove(this))}continue(){var e,a;return(a=(e=g(this,yl))==null?void 0:e.continue())!=null?a:this.state.status==="pending"?this.execute(this.state.variables):Promise.resolve()}async execute(e){var o,s,c,f,b,u,d,_,x,O,h,p,m,y,v,T,z,M,A;let a=()=>{W(this,xa,Ci).call(this,{type:"continue"})},i={client:g(this,Vr),meta:this.options.meta,mutationKey:this.options.mutationKey},l=q(this,yl,js({fn:()=>this.options.mutationFn?this.options.mutationFn(e,i):Promise.reject(new Error("No mutationFn found")),onFail:(N,B)=>{W(this,xa,Ci).call(this,{type:"failed",failureCount:N,error:B})},onPause:()=>{W(this,xa,Ci).call(this,{type:"pause"})},onContinue:a,retry:(o=this.options.retry)!=null?o:0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>g(this,ue).canRun(this)})),n=this.state.status==="pending",r=!l.canStart();try{if(n)a();else{W(this,xa,Ci).call(this,{type:"pending",variables:e,isPaused:r}),g(this,ue).config.onMutate&&await g(this,ue).config.onMutate(e,this,i);let B=await((c=(s=this.options).onMutate)==null?void 0:c.call(s,e,i));B!==this.state.context&&W(this,xa,Ci).call(this,{type:"pending",context:B,variables:e,isPaused:r})}let N=await l.start();return await((b=(f=g(this,ue).config).onSuccess)==null?void 0:b.call(f,N,e,this.state.context,this,i)),await((d=(u=this.options).onSuccess)==null?void 0:d.call(u,N,e,this.state.context,i)),await((x=(_=g(this,ue).config).onSettled)==null?void 0:x.call(_,N,null,this.state.variables,this.state.context,this,i)),await((h=(O=this.options).onSettled)==null?void 0:h.call(O,N,null,e,this.state.context,i)),W(this,xa,Ci).call(this,{type:"success",data:N}),N}catch(N){try{await((m=(p=g(this,ue).config).onError)==null?void 0:m.call(p,N,e,this.state.context,this,i))}catch(B){Promise.reject(B)}try{await((v=(y=this.options).onError)==null?void 0:v.call(y,N,e,this.state.context,i))}catch(B){Promise.reject(B)}try{await((z=(T=g(this,ue).config).onSettled)==null?void 0:z.call(T,void 0,N,this.state.variables,this.state.context,this,i))}catch(B){Promise.reject(B)}try{await((A=(M=this.options).onSettled)==null?void 0:A.call(M,void 0,N,e,this.state.context,i))}catch(B){Promise.reject(B)}throw W(this,xa,Ci).call(this,{type:"error",error:N}),N}finally{g(this,yl)===l&&q(this,yl,void 0),g(this,ue).runNext(this)}}},Vr=new WeakMap,_a=new WeakMap,ue=new WeakMap,yl=new WeakMap,xa=new WeakSet,Ci=function(e){let a=i=>{switch(e.type){case"failed":return{...i,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...i,isPaused:!0};case"continue":return{...i,isPaused:!1};case"pending":return{...i,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...i,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...i,data:void 0,error:e.error,failureCount:i.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}};this.state=a(this.state),wt.batch(()=>{g(this,_a).forEach(i=>{i.onMutationUpdate(e)}),g(this,ue).notify({mutation:this,type:"updated",action:e})})},Bb);function u_(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ja,oa,Kr,Qb,Yb=(Qb=class extends va{constructor(e={}){super();L(this,Ja);L(this,oa);L(this,Kr);this.config=e,q(this,Ja,new Set),q(this,oa,new Map),q(this,Kr,0)}build(e,a,i){let l=new jb({client:e,mutationCache:this,mutationId:++Hn(this,Kr)._,options:e.defaultMutationOptions(a),state:i});return this.add(l),l}add(e){g(this,Ja).add(e);let a=Ys(e);if(typeof a=="string"){let i=g(this,oa).get(a);i?i.push(e):g(this,oa).set(a,[e])}this.notify({type:"added",mutation:e})}remove(e){if(g(this,Ja).delete(e)){let a=Ys(e);if(typeof a=="string"){let i=g(this,oa).get(a);if(i)if(i.length>1){let l=i.indexOf(e);l!==-1&&i.splice(l,1)}else i[0]===e&&g(this,oa).delete(a)}}this.notify({type:"removed",mutation:e})}canRun(e){var i;let a=Ys(e);if(typeof a=="string"){let l=(i=g(this,oa).get(a))==null?void 0:i.find(n=>n.state.status==="pending");return!l||l===e}else return!0}runNext(e){var i,l,n;let a=Ys(e);return typeof a=="string"&&(n=(l=(i=g(this,oa).get(a))==null?void 0:i.find(r=>r!==e&&r.state.isPaused))==null?void 0:l.continue())!=null?n:Promise.resolve()}clear(){wt.batch(()=>{g(this,Ja).forEach(e=>{this.notify({type:"removed",mutation:e})}),g(this,Ja).clear(),g(this,oa).clear()})}getAll(){return Array.from(g(this,Ja))}find(e){let a={exact:!0,...e};return this.getAll().find(i=>Ls(a,i))}findAll(e={}){return this.getAll().filter(a=>Ls(e,a))}notify(e){wt.batch(()=>{this.listeners.forEach(a=>{a(e)})})}resumePausedMutations(){let e=this.getAll().filter(a=>a.state.isPaused);return wt.batch(()=>Promise.all(e.map(a=>a.continue().catch(Lt))))}},Ja=new WeakMap,oa=new WeakMap,Kr=new WeakMap,Qb);function Ys(t){var e;return(e=t.options.scope)==null?void 0:e.id}var wa,Xb,Zb=(Xb=class extends va{constructor(e={}){super();L(this,wa);this.config=e,q(this,wa,new Map)}build(e,a,i){var o;let l=a.queryKey,n=(o=a.queryHash)!=null?o:Br(l,a),r=this.get(n);return r||(r=new Lb({client:e,queryKey:l,queryHash:n,options:e.defaultQueryOptions(a),state:i,defaultOptions:e.getQueryDefaults(l)}),this.add(r)),r}add(e){g(this,wa).has(e.queryHash)||(g(this,wa).set(e.queryHash,e),this.notify({type:"added",query:e}))}remove(e){let a=g(this,wa).get(e.queryHash);a&&(e.destroy(),a===e&&g(this,wa).delete(e.queryHash),this.notify({type:"removed",query:e}))}clear(){wt.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return g(this,wa).get(e)}getAll(){return[...g(this,wa).values()]}find(e){let a={exact:!0,...e};return this.getAll().find(i=>Rs(a,i))}findAll(e={}){let a=this.getAll();return Object.keys(e).length>0?a.filter(i=>Rs(e,i)):a}notify(e){wt.batch(()=>{this.listeners.forEach(a=>{a(e)})})}onFocus(){wt.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){wt.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},wa=new WeakMap,Xb);var Et,Ni,Ri,Mn,An,Li,qn,Dn,Vb,cd=(Vb=class{constructor(t={}){L(this,Et);L(this,Ni);L(this,Ri);L(this,Mn);L(this,An);L(this,Li);L(this,qn);L(this,Dn);q(this,Et,t.queryCache||new Zb),q(this,Ni,t.mutationCache||new Yb),q(this,Ri,t.defaultOptions||{}),q(this,Mn,new Map),q(this,An,new Map),q(this,Li,0)}mount(){Hn(this,Li)._++,g(this,Li)===1&&(q(this,qn,vn.subscribe(async t=>{t&&(await this.resumePausedMutations(),g(this,Et).onFocus())})),q(this,Dn,wn.subscribe(async t=>{t&&(await this.resumePausedMutations(),g(this,Et).onOnline())})))}unmount(){var t,e;Hn(this,Li)._--,g(this,Li)===0&&((t=g(this,qn))==null||t.call(this),q(this,qn,void 0),(e=g(this,Dn))==null||e.call(this),q(this,Dn,void 0))}isFetching(t){return g(this,Et).findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return g(this,Ni).findAll({...t,status:"pending"}).length}getQueryData(t){var a;let e=this.defaultQueryOptions({queryKey:t});return(a=g(this,Et).get(e.queryHash))==null?void 0:a.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),a=g(this,Et).build(this,e),i=a.state.data;return i===void 0?this.fetchQuery(t):(t.revalidateIfStale&&a.isStaleByTime(xt(e.staleTime,a))&&this.prefetchQuery(e),Promise.resolve(i))}getQueriesData(t){return g(this,Et).findAll(t).map(({queryKey:e,state:a})=>[e,a.data])}setQueryData(t,e,a){var r;let i=this.defaultQueryOptions({queryKey:t}),l=(r=g(this,Et).get(i.queryHash))==null?void 0:r.state.data,n=wb(e,l);if(n!==void 0)return g(this,Et).build(this,i).setData(n,{...a,manual:!0})}setQueriesData(t,e,a){return wt.batch(()=>g(this,Et).findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,a)]))}getQueryState(t){var a;let e=this.defaultQueryOptions({queryKey:t});return(a=g(this,Et).get(e.queryHash))==null?void 0:a.state}removeQueries(t){let e=g(this,Et);wt.batch(()=>{e.findAll(t).forEach(a=>{e.remove(a)})})}resetQueries(t,e){let a=g(this,Et);return wt.batch(()=>{let i=a.findAll(t),l=new Set(i);return i.forEach(n=>{n.reset()}),this.refetchQueries({type:"active",predicate:n=>l.has(n)},e)})}cancelQueries(t,e={}){let a={revert:!0,...e},i=wt.batch(()=>g(this,Et).findAll(t).map(l=>l.cancel(a)));return Promise.all(i).then(Lt).catch(Lt)}invalidateQueries(t,e={}){return wt.batch(()=>{var a,i;return g(this,Et).findAll(t).forEach(l=>{l.invalidate()}),(t==null?void 0:t.refetchType)==="none"?Promise.resolve():this.refetchQueries({...t,type:(i=(a=t==null?void 0:t.refetchType)!=null?a:t==null?void 0:t.type)!=null?i:"active"},e)})}refetchQueries(t,e={}){var l;let a={...e,cancelRefetch:(l=e.cancelRefetch)!=null?l:!0},i=wt.batch(()=>g(this,Et).findAll(t).filter(n=>!n.isDisabled()&&!n.isStatic()).map(n=>{let r=n.fetch(void 0,a);return a.throwOnError||(r=r.catch(Lt)),n.state.fetchStatus==="paused"?Promise.resolve():r}));return Promise.all(i).then(Lt)}async query(t){let e=this.defaultQueryOptions(t);e.retry===void 0&&(e.retry=!1);let a=g(this,Et).build(this,e),i=a.isStaleByTime(xt(e.staleTime,a))?await a.fetch(e):a.state.data,l=e.select;return l?l(i):i}fetchQuery(t){let e=this.defaultQueryOptions(t);e.retry===void 0&&(e.retry=!1);let a=g(this,Et).build(this,e);return a.isStaleByTime(xt(e.staleTime,a))?a.fetch(e):Promise.resolve(a.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(Lt).catch(Lt)}infiniteQuery(t){return t._type="infinite",this.query(t)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(Lt).catch(Lt)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){return wn.isOnline()?g(this,Ni).resumePausedMutations():Promise.resolve()}getQueryCache(){return g(this,Et)}getMutationCache(){return g(this,Ni)}getDefaultOptions(){return g(this,Ri)}setDefaultOptions(t){q(this,Ri,t)}setQueryDefaults(t,e){g(this,Mn).set(ul(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...g(this,Mn).values()],a={};return e.forEach(i=>{Mi(t,i.queryKey)&&Object.assign(a,i.defaultOptions)}),a}setMutationDefaults(t,e){g(this,An).set(ul(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...g(this,An).values()],a={};return e.forEach(i=>{Mi(t,i.mutationKey)&&Object.assign(a,i.defaultOptions)}),a}defaultQueryOptions(t){if(t._defaulted)return t;let e={...g(this,Ri).queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};return e.queryHash||(e.queryHash=Br(e.queryKey,e)),e.refetchOnReconnect===void 0&&(e.refetchOnReconnect=e.networkMode!=="always"),e.throwOnError===void 0&&(e.throwOnError=!!e.suspense),!e.networkMode&&e.persister&&(e.networkMode="offlineFirst"),e.queryFn===mn&&(e.enabled=!1),e}defaultMutationOptions(t){return t!=null&&t._defaulted?t:{...g(this,Ri).mutations,...(t==null?void 0:t.mutationKey)&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){g(this,Et).clear(),g(this,Ni).clear()}},Et=new WeakMap,Ni=new WeakMap,Ri=new WeakMap,Mn=new WeakMap,An=new WeakMap,Li=new WeakMap,qn=new WeakMap,Dn=new WeakMap,Vb);var Xs=F(Ft(),1),Kb=Xs.createContext(!1),Fb=()=>Xs.useContext(Kb),P2=Kb.Provider;var Fr=F(Ft(),1),c_=F(_t(),1);function p_(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var d_=Fr.createContext(p_()),Jb=()=>Fr.useContext(d_);var $b=F(Ft(),1);var Wb=(t,e,a)=>{let i=a!=null&&a.state.error&&typeof t.throwOnError=="function"?Gs(t.throwOnError,[a.state.error,a]):t.throwOnError;(t.suspense||i)&&(e.isReset()||(t.retryOnMount=!1))},Ib=t=>{$b.useEffect(()=>{t.clearReset()},[t])},Pb=({result:t,errorResetBoundary:e,throwOnError:a,query:i,suspense:l})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(l&&t.data===void 0||Gs(a,[t.error,i]));var t0=t=>{if(t.suspense){let a=l=>l==="static"?l:Math.max(l!=null?l:1e3,1e3),i=t.staleTime;t.staleTime=typeof i=="function"?(...l)=>a(i(...l)):a(i),typeof t.gcTime=="number"&&(t.gcTime=Math.max(t.gcTime,1e3))}},e0=(t,e)=>(t==null?void 0:t.suspense)&&e.isPending,a0=(t,e,a)=>e.fetchOptimistic(t).catch(()=>{a.clearReset()});var Ui=F(Ft(),1);function i0(t,e,a){let i=Fb(),l=Jb(),n=Zp(a),r=n.defaultQueryOptions(t),o=n.getQueryCache().get(r.queryHash),s=t.subscribed!==!1;r._optimisticResults=i?"isRestoring":s?"optimistic":void 0,t0(r),Wb(r,l,o),Ib(l);let[c]=Ui.useState(()=>new e(n,r)),f=c.getOptimisticResult(r),b=!i&&s;if(Ui.useSyncExternalStore(Ui.useCallback(u=>{let d=b?c.subscribe(wt.batchCalls(u)):Lt;return c.updateResult(),d},[c,b]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),Ui.useEffect(()=>{c.setOptions(r)},[r,c]),e0(r,f))throw a0(r,c,l);if(Pb({result:f,errorResetBoundary:l,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw f.error;return r.notifyOnChangeProps?f:c.trackResult(f)}function Ge(t,e){return i0(t,sd,e)}var l0=`/* =========================================================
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
/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u2500\u2500\u2500\u2500\u2500 */
.gh-app .gh-reel { position:relative; overflow:hidden; }
.gh-app .gh-reel__live { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; pointer-events:none; }
.gh-app .gh-reel i { opacity:0; }
.gh-app .gh-hero__video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u2500\u2500\u2500\u2500\u2500 */
.store-header ul.main-menu > li > a { font-family:'Amiri',serif !important; font-weight:700 !important; font-size:17px !important; color:#2b2236 !important; letter-spacing:0 !important; }
@media (min-width:1024px){
  .store-header ul.main-menu { gap:10px; justify-content:center; align-items:stretch; }
  .store-header ul.main-menu > li > a { position:relative; padding:14px 14px !important; }
  .store-header ul.main-menu > li > a::after { content:''; position:absolute; inset-inline:14px; bottom:8px; height:2px; border-radius:2px; background:#664D8F; transform:scaleX(0); transition:transform .25s; }
  .store-header ul.main-menu > li > a:hover::after { transform:scaleX(1); }
  .store-header ul.main-menu > li.gh-menu-item > a { color:#664D8F !important; }
  .store-header ul.main-menu > li:not(.gh-menu-item) + li.gh-menu-item { position:relative; margin-inline-start:28px; }
  .store-header ul.main-menu > li:not(.gh-menu-item) + li.gh-menu-item::before { content:'\u2726'; position:absolute; inset-inline-start:-22px; top:50%; transform:translateY(-50%); color:#FEB4C4; font-size:13px; }
}

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0641\u0648\u062A\u0631: \u0643\u0644 \u0634\u064A \u0628\u0627\u0644\u0648\u0633\u0637 \u0648\u0645\u0631\u062A\u0628 \u2500\u2500\u2500\u2500\u2500 */
.store-footer .store-footer__top { padding-block:40px 24px !important; }
.store-footer .store-footer__top > .container.grid { display:flex !important; flex-wrap:wrap; justify-content:center; align-items:flex-start; gap:36px 110px; max-width:900px; margin-inline:auto; }
.store-footer .store-footer__top > .container.grid > * { padding:0 !important; }
.store-footer .store-footer__top > .container.grid > salla-apps-icons:empty { display:none; }
.store-footer .footer-list salla-menu ul, .store-footer .footer-list .s-menu-footer-list { display:grid; grid-template-columns:repeat(2, max-content); gap:10px 34px; }
.store-footer .footer-title { font-family:'Amiri',serif !important; font-size:20px !important; margin-bottom:14px !important; color:#664D8F !important; }
.store-footer .store-footer__top + div { flex-direction:column !important; justify-content:center; align-items:center; gap:14px; text-align:center; max-width:900px; margin-inline:auto; padding:22px 16px 96px !important; }
.store-footer .store-footer__top + div > * { margin:0 !important; display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:10px; }
@media (max-width:767px){
  .store-footer .store-footer__top > .container.grid { flex-direction:column; align-items:center; text-align:center; gap:28px; }
  .store-footer .footer-list salla-menu ul, .store-footer .footer-list .s-menu-footer-list { justify-content:center; text-align:start; gap:10px 24px; }
}
html.gh-at-footer .gh-app .gh-help:not(.is-open) { opacity:0; pointer-events:none; }
.gh-app .gh-help { transition:opacity .25s; }

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648: \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u062B\u0627\u0628\u062A\u0629 \u0648\u0623\u0646\u062A \u062A\u062E\u062A\u0627\u0631 \u2500\u2500\u2500\u2500\u2500 */
.gh-overlay .gh-studio__stage { position:sticky; top:62px; z-index:3; align-self:start; }
.gh-overlay .gh-studio__stage canvas { transition:filter .2s; }
.gh-overlay .gh-studio__models button img { max-height:210px; object-position:50% 20%; }
@media (min-width:900px){ .gh-overlay .gh-studio__stage canvas { max-height:calc(100vh - 150px); object-fit:cover; } }
@media (max-width:899px){
  .gh-overlay .gh-studio__stage { top:52px; border-radius:18px; background:#f4f3fb; }
  .gh-overlay .gh-studio__stage canvas { height:42vh; width:auto; margin-inline:auto; max-width:100%; }
  .gh-overlay .gh-studio__disclaimer { display:none; }
  .gh-overlay .gh-studio__models button img { max-height:140px; }
}

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u062C\u0648\u0627\u0644: \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0632\u0631 \u0635\u063A\u064A\u0631\u060C \u0648\u0645\u0627 \u064A\u0632\u0627\u062D\u0645\u0647 \u0634\u064A \u2500\u2500\u2500\u2500\u2500 */
@media (max-width:767px){
  .gh-app .gh-help__teaser { display:none; }
  .gh-app .gh-help__fab { width:48px; height:48px; padding:0 !important; justify-content:center; font-size:0 !important; gap:0; }
  .gh-app .gh-help__fab span { font-size:20px; }
  .gh-overlay .gh-figure { position:sticky; top:52px; z-index:2; padding:6px; margin-bottom:10px; box-shadow:0 8px 16px #664d8f1f; }
  .gh-overlay .gh-figure.gh-figure svg { max-width:112px; }
  .gh-overlay .gh-figure.gh-figure p { font-size:10px; }
  .gh-overlay .gh-studio__stage canvas { height:46vh; }
}
html.gh-help-open a[aria-label="Chat via WhatsApp"] { display:none !important; }

/* \u2500\u2500\u2500\u2500\u2500 \u0635\u0648\u0631 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0623\u0643\u0628\u0631 \u0648\u0623\u0648\u0636\u062D \u2500\u2500\u2500\u2500\u2500 */
.s-block--categories .slide--cat-entry i.bg-cover { width:132px !important; height:132px !important; border:3px solid #fff; box-shadow:0 0 0 2px #CBC6EB; background-position:center !important; }
@media (max-width:767px){ .s-block--categories .slide--cat-entry i.bg-cover { width:104px !important; height:104px !important; } }

/* \u2500\u2500\u2500\u2500\u2500 \u0631\u0633\u0645 \u0627\u0644\u0642\u064A\u0627\u0633 \u0648\u0627\u0644\u062A\u0642\u0631\u064A\u0628 \u2500\u2500\u2500\u2500\u2500 */
.gh-app .gh-figure { background:#f4f3fb; border-radius:22px; padding:10px; text-align:center; margin-bottom:16px; }
.gh-app .gh-figure svg { display:block; margin:0 auto; width:100%; max-width:230px; height:auto; }
.gh-app .gh-figure p { font-size:12px; color:#664D8F; margin:4px 0 0; }
.gh-app .gh-showcase img { transition:transform .25s, opacity .35s; }
.gh-app .gh-showcase img.gh-zoomed { transform:scale(1.9); cursor:zoom-in; }

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0639\u0644\u0651\u0627\u0642\u0629 \u062A\u0646\u0633\u062D\u0628 \u0648\u062A\u062A\u0645\u0627\u064A\u0644 \u2500\u2500\u2500\u2500\u2500 */
.gh-app .gh-rack__rail { touch-action:pan-y; overscroll-behavior-x:contain; }
.gh-app .gh-rack__rail.is-dragging { cursor:grabbing; }
.gh-app .gh-rack__track { transition:translate .45s cubic-bezier(.2,1.6,.4,1); }
.gh-app .gh-rack__item { transform-origin:top center; rotate:var(--swing, 0deg); transition:flex-basis .3s ease, rotate .6s cubic-bezier(.2,2.2,.4,1); }
.gh-app .gh-rack__rail.is-dragging .gh-rack__track { transition:none; }
.gh-app .gh-rack__rail.is-dragging .gh-rack__item { transition:flex-basis .3s ease, rotate .12s linear; }

/* \u2500\u2500\u2500\u2500\u2500 \u0642\u0633\u0645 \u0642\u0631\u064A\u0628\u0627\u064B \u2500\u2500\u2500\u2500\u2500 */
.s-block--categories .slide--cat-entry.gh-soon { cursor:default; }
.s-block--categories .slide--cat-entry.gh-soon i.bg-cover { opacity:.55; }
.s-block--categories .slide--cat-entry.gh-soon span { display:inline-block; background:#FFFEC0; color:#664D8F; border-radius:999px; padding:1px 12px; font-weight:700; }

/* \u2500\u2500\u2500\u2500\u2500 \u0627\u0644\u0647\u0648\u064A\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629: \u0627\u0644\u0641\u0648\u062A\u0631 \u0628\u0646\u0641\u0633\u062C\u064A \u2500\u2500\u2500\u2500\u2500 */
.store-footer, .store-footer .store-footer__inner, .store-footer .store-footer__top, .store-footer .store-footer__top + div { background:#664D8F !important; border-color:#ffffff26 !important; }
.store-footer, .store-footer p, .store-footer a, .store-footer li, .store-footer span, .store-footer h3, .store-footer h4 { color:#fff !important; }
.store-footer .footer-title, .store-footer h3, .store-footer h4 { color:#FFFEC0 !important; }
.store-footer a:hover, .store-footer a:hover span { color:#FEB4C4 !important; }
.store-footer .social-link, .store-footer salla-social a, .store-footer .s-contacts-icon, .store-footer .s-social-link { border-color:#CBC6EB80 !important; background:transparent !important; color:#FFFEC0 !important; }
.store-footer svg { fill:currentColor; }
.store-footer salla-payments svg, .store-footer .s-payments-wrapper svg, .store-footer .s-payments-list svg { fill:revert; }
.store-footer salla-payments span, .store-footer .s-payments-list-item { color:#2b2236 !important; }
/* \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062A\u0639\u0631\u064A\u0641\u064A\u0629 */
body.page-single main h1:not([style]) { color:#664D8F !important; }
main [data-gh-dark] h1, main [data-gh-dark] h2 { color:#FFFEC0 !important; }
/* \u0627\u0644\u0628\u0646\u0631 \u0627\u0644\u0623\u062D\u0645\u0631 \u0627\u0644\u0642\u062F\u064A\u0645 (\u0645\u0643\u0631\u0631 \u0645\u0646 \u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A) */
.s-block--fixed-banner:has(img[src*="f5afc429"]), .s-block--fixed-banner:has(img[data-src*="f5afc429"]) { display:none !important; }
`;var Cn="https://zaidaqapsa-stack.github.io/girlhood-media",Tt=(t,e=document)=>e.querySelector(t),$a=(t,e=document)=>[...e.querySelectorAll(t)];function n0(t,e,a){let i=document.createElement("video");return Object.assign(i,{muted:!0,loop:!0,playsInline:!0,preload:"none",className:a}),i.setAttribute("muted",""),i.setAttribute("playsinline",""),e&&(i.poster=e),i.dataset.src=t,i}var r0=new IntersectionObserver(t=>{for(let e of t){let a=e.target;e.isIntersecting?(a.src||(a.src=a.dataset.src),a.muted=!0,a.play().catch(()=>{})):a.pause()}},{threshold:.25});function h_(t){var a,i;let e=Tt('[data-gh="hero"] .gh-hero__frame');if(e&&!e.dataset.auto){e.dataset.auto="1";let l=matchMedia("(max-width: 767px)").matches,n=Tt("video",e);n?(n.muted=!0,n.dataset.src=n.src):(n=n0(`${Cn}/opt/hero-${l?"mobile":"desktop"}.mp4`,`${Cn}/opt/poster-${l?"mobile":"desktop"}.webp`,"gh-hero__video"),(i=(a=Tt(".gh-hero__veil",e))==null?void 0:a.before(n))!=null||e.appendChild(n)),r0.observe(n)}$a('[data-gh="reels"] .gh-reel').forEach((l,n)=>{var o;if(Tt("video",l)||!((o=t[n])!=null&&o.video))return;let r=n0(t[n].video.replace("/reels/","/opt/"),t[n].poster,"gh-reel__live");l.appendChild(r),r0.observe(r)})}var g_=[{name:"\u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A",sub:"\u0643\u0644 \u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A",img:"all",url:"/-/c1125202357"},{name:"\u0633\u0648\u062F\u0627\u0621",sub:"\u0623\u0633\u0627\u0633 \u0643\u0644 \u062F\u0648\u0644\u0627\u0628",img:"black",soon:!0},{name:"\u0631\u0633\u0645\u064A\u0629 (\u062F\u0648\u0627\u0645)",sub:"\u0644\u0644\u062F\u0648\u0627\u0645 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A",img:"formal",soon:!0},{name:"\u0643\u0644\u0648\u0634",sub:"\u0627\u0646\u0633\u062F\u0627\u0644 \u0648\u0627\u0633\u0639",img:"cloche",url:"/-/c950109872"},{name:"\u0646\u0648\u0627\u0639\u0645 \u0633\u0627\u062F\u0629",sub:"\u0644\u0643\u0644 \u064A\u0648\u0645",img:"plain",url:"/-/c1684784306"},{name:"\u0645\u0644\u0648\u0646\u0629",sub:"\u063A\u064A\u0651\u0631\u064A \u0627\u0644\u0623\u0633\u0648\u062F",img:"color",soon:!0},{name:"\u0634\u0643 \u064A\u062F\u0648\u064A",sub:"\u0634\u063A\u0644 \u064A\u062F \u064A\u062A\u0634\u0627\u0641",img:"beads",url:"/-/c2041343935"},{name:"\u0637\u0631\u062D \u0645\u0646\u0627\u0633\u0628\u0627\u062A",sub:"\u0644\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A",img:"tarha-event",soon:!0},{name:"\u0637\u0631\u062D \u0633\u0627\u062F\u0629",sub:"\u0644\u0643\u0644 \u064A\u0648\u0645",img:"tarha",soon:!0},{name:"\u0646\u0642\u0627\u0628\u0627\u062A",sub:"\u062A\u0643\u0645\u0651\u0644 \u0625\u0637\u0644\u0627\u0644\u062A\u0643",img:"niqab",url:"/-/c486430902"}];function m_(){var l,n;let t=Tt(".s-block--categories"),e=t&&Tt(".swiper-wrapper",t),a=e&&Tt(".swiper-slide",e);if(!a||e.dataset.gh||!Tt(".slide--cat-entry",a))return;e.dataset.gh="1";let i=g_.map(r=>{let o=a.cloneNode(!0);o.removeAttribute("aria-label");let s=Tt(".slide--cat-entry",o);s.removeAttribute("data-emergence"),r.soon?(s.removeAttribute("href"),s.classList.add("gh-soon")):s.href=r.url,Tt("i.bg-cover",s).style.backgroundImage="url("+Cn+"/gh/cats/"+r.img+".jpg)",Tt("h4",s).textContent=r.name;let c=Tt("span",s);return c||(c=document.createElement("span"),s.appendChild(c)),c.textContent=r.soon?"\u0642\u0631\u064A\u0628\u0627\u064B":r.sub,o});e.replaceChildren(...i),(n=(l=Tt(".swiper",t))==null?void 0:l.swiper)==null||n.update()}function b_(){for(let t of $a(".gh-rack__rail")){if(t.dataset.drag)continue;t.dataset.drag="1";let e=t.closest(".gh-rack__wrap"),a=Tt(".gh-rack__track",t),i=null,l=0,n=0,r=0,o=()=>{if(n||!l)return;let u=Math.sign(l),d=$a(".gh-rack__item",t),_=d.findIndex(x=>x.dataset.active==="true");if(u>0&&_>=d.length-1||u<0&&_<=0){l=0;return}Tt(u>0?".gh-rack__arrow--next":".gh-rack__arrow--prev",e).click(),l-=u,n=setTimeout(()=>{n=0,o()},90)},s=u=>t.style.setProperty("--swing",Math.max(-5,Math.min(5,u))+"deg"),c=()=>{let u=Tt('.gh-rack__item[data-active="true"]',t);if(!u)return;let d=u.getBoundingClientRect(),_=t.getBoundingClientRect();t.scrollBy({left:d.left+d.width/2-(_.left+_.width/2),behavior:"smooth"})};t.addEventListener("pointerdown",u=>{u.stopPropagation(),!u.button&&(i={x:u.clientX,y:u.clientY,lastX:u.clientX,lastT:u.timeStamp,v:0,steps:0,moved:!1,id:u.pointerId})}),t.addEventListener("pointermove",u=>{if(u.stopPropagation(),!i||u.pointerId!==i.id)return;let d=u.clientX-i.x;if(!i.moved){if(Math.abs(d)<8||Math.abs(u.clientY-i.y)>Math.abs(d))return;i.moved=!0,t.classList.add("is-dragging"),t.setPointerCapture(u.pointerId)}i.v=(u.clientX-i.lastX)/Math.max(1,u.timeStamp-i.lastT),i.lastX=u.clientX,i.lastT=u.timeStamp,s(-i.v*6),a.style.translate=Math.max(-60,Math.min(60,d*.2))+"px";let _=Math.trunc(d/(innerWidth<768?55:75));l+=_-i.steps,i.steps=_,o()});let f=u=>{u.stopPropagation(),i&&(i.moved&&(r=Date.now()+350,Math.abs(i.v)>.7&&(l+=Math.sign(i.v)*2),o(),s(i.v*3),setTimeout(()=>s(0),160),setTimeout(c,500)),t.classList.remove("is-dragging"),a.style.translate="",i=null)};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("click",u=>{Date.now()<r&&(u.preventDefault(),u.stopPropagation())},!0);let b=0;t.addEventListener("wheel",u=>{if(Math.abs(u.deltaX)<=Math.abs(u.deltaY))return;u.preventDefault(),b-=u.deltaX;let d=Math.trunc(b/90);d&&(b-=d*90,l+=d,o())},{passive:!1})}}var y_=t=>String(t).replace(/[٠-٩]/g,e=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e));function o0(t){var zt,V,Mt;let[e,a,i,l,n]=$a('input[type="range"]',t).map(tt=>+tt.value);if(!n)return;let r=$a('.gh-fit__chips button[aria-pressed="true"]',t).map(tt=>y_(tt.textContent)),o=+(((V=(zt=r.find(tt=>/كعب/.test(tt)))==null?void 0:zt.match(/\d+/))==null?void 0:V[0])||0),s=+(r.map(tt=>{var G;return(G=tt.match(/\b5\d\b/))==null?void 0:G[0]}).find(Boolean)||54),c=Tt(".gh-figure",t);c||(c=document.createElement("div"),c.className="gh-figure",(Mt=Tt(".gh-fit__panel",t))==null||Mt.prepend(c));let f=390,b=1.95,u=120,d=f-(e+o)*b,_=11.5*b,x=f-(e*.85+o)*b,O=Math.min(f-2,x+s*2.54*b),h=tt=>tt/Math.PI*b*.62,p=a/2*b,m=h(i)+4,y=h(l)+6,v=h(n)+6,T=x+22*b,z=x+40*b,M=x+60*b,A=v+26,N=`M${u-9} ${x-4} Q${u} ${x+6} ${u+9} ${x-4} L${u+p} ${x+6} L${u+m} ${T} Q${u+y} ${z} ${u+v} ${M} L${u+A} ${O} Q${u} ${O+9} ${u-A} ${O} L${u-v} ${M} Q${u-y} ${z} ${u-m} ${T} L${u-p} ${x+6} Z`,B=tt=>`M${u+tt*p} ${x+6} L${u+tt*(p+30)} ${x+58*b} L${u+tt*(p+12)} ${x+61*b} L${u+tt*(m-3)} ${T} Z`;c.innerHTML=`<svg viewBox="0 0 240 410" role="img" aria-label="\u0631\u0633\u0645 \u062A\u0642\u0631\u064A\u0628\u064A \u0644\u0645\u0642\u0627\u0633\u0643">
    <line x1="30" y1="${f}" x2="210" y2="${f}" stroke="#CBC6EB" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${u}" cy="${d+_}" r="${_}" fill="#e7c3ae"/>
    <rect x="${u-6}" y="${d+_*1.8}" width="12" height="${Math.max(6,x-d-_*1.7)}" fill="#e7c3ae"/>
    <path d="${B(1)}" fill="#3a2d52"/><path d="${B(-1)}" fill="#3a2d52"/>
    <path d="${N}" fill="#2b2236"/>
    <line x1="${u}" y1="${x+6}" x2="${u}" y2="${O}" stroke="#8f80b5" stroke-width="1.5"/>
    <path d="M${u-17} ${f-o*b} h12 v4 h-12 Z M${u+5} ${f-o*b} h12 v4 h-12 Z" fill="#664D8F"/>
    ${o?`<path d="M${u-16} ${f-o*b} v${o*b} M${u+16} ${f-o*b} v${o*b}" stroke="#664D8F" stroke-width="2"/>`:""}
    <line x1="${u-A-8}" y1="${O}" x2="${u+A+8}" y2="${O}" stroke="#FEB4C4" stroke-width="1.5" stroke-dasharray="4 4"/>
  </svg><p>\u0631\u0633\u0645 \u062A\u0642\u0631\u064A\u0628\u064A \u064A\u062A\u063A\u064A\u0651\u0631 \u0645\u0639 \u0645\u0642\u0627\u0633\u0627\u062A\u0643 \xB7 \u0627\u0644\u062E\u0637 \u0627\u0644\u0648\u0631\u062F\u064A = \u0637\u0631\u0641 \u0627\u0644\u0639\u0628\u0627\u064A\u0629</p>`}function v_(){for(let t of $a(".gh-app .gh-showcase")){if(t.dataset.live)continue;t.dataset.live="1";let e=0,a=!1;new IntersectionObserver(([n])=>{a=n.isIntersecting},{threshold:.3}).observe(t);let i=()=>{e=Date.now()+1e4};t.addEventListener("pointerdown",i);let l=n=>{var s,c;let r=(c=(s=n.target).closest)==null?void 0:c.call(s,"img");if(!r||r.getBoundingClientRect().width<200)return;let o=r.getBoundingClientRect();r.style.transformOrigin=`${(n.clientX-o.left)/o.width*100}% ${(n.clientY-o.top)/o.height*100}%`,r.classList.add("gh-zoomed"),r.addEventListener("pointerleave",()=>r.classList.remove("gh-zoomed"),{once:!0}),i()};t.addEventListener("pointermove",l),setInterval(()=>{if(!a||Date.now()<e||!t.isConnected)return;let n=new Map;for(let s of $a("button",t))Tt("img",s)&&s.offsetWidth<70&&s.offsetWidth>0&&n.set(s.parentElement,[...n.get(s.parentElement)||[],s]);let r=[...n.values()].find(s=>s.length>1);if(!r)return;let o=r.findIndex(s=>s.getAttribute("aria-pressed")==="true"||s.getAttribute("aria-selected")==="true"||/active/.test(s.className));r[(o+1)%r.length].click()},2800)}}var __=Cn+"/opt/logo.webp",x_=Cn+"/opt/logo-butter.webp",s0="20, 20, 20",u0=["192, 160, 98","184, 149, 90"],c0="244, 239, 231";function w_(t){let e=t.style,a=(r,o)=>r==="rgb("+o+")",i=e.backgroundColor;a(i,s0)?(e.background="#664D8F",t.dataset.ghDark="1"):u0.some(r=>a(i,r))?e.background="#FEB4C4":a(i,c0)?e.background="#F5F3FC":a(i,"250, 248, 244")&&(e.background="#FAF9FE");let l=e.color;if(!l)return;let n=!!t.closest("[data-gh-dark]");u0.some(r=>a(l,r))?e.color=n?"#FFFEC0":"#664D8F":a(l,s0)?e.color="#2b2236":a(l,c0)?e.color="#FFFEC0":a(l,"230, 223, 211")&&(e.color="#ffffff")}function S_(){for(let e of $a("#app [style]:not([data-gh-paint]), main [style]:not([data-gh-paint])"))e.dataset.ghPaint="1",w_(e);for(let e of $a('.store-footer .footer-logo img, img[src*="f5894fed"], img[data-src*="f5894fed"]')){let a=e.closest("footer")?x_:__;e.getAttribute("src")!==a&&(e.removeAttribute("srcset"),e.dataset.src=a,e.src=a)}let t=Tt('link[rel="icon"], link[rel="shortcut icon"]');t&&!t.href.includes("/opt/favicon")&&(t.href=Cn+"/opt/favicon.png")}function p0({reels:t}){let e=!1,a=()=>{e=!1,h_(t),m_(),b_(),S_(),v_(),document.documentElement.classList.toggle("gh-help-open",!!Tt(".gh-help.is-open"));let n=Tt(".gh-overlay .gh-fit");n&&!Tt(".gh-figure",n)&&o0(n)},i=()=>{e||(e=!0,setTimeout(a,200))};new MutationObserver(i).observe(document.body,{childList:!0,subtree:!0});let l=n=>{var o,s;let r=(s=(o=n.target).closest)==null?void 0:s.call(o,".gh-fit");r&&requestAnimationFrame(()=>o0(r))};document.addEventListener("input",l),document.addEventListener("click",n=>setTimeout(()=>l(n),60)),i()}var d0={type:"react",name:{ar:"GIRLHOOD",en:"GIRLHOOD"},repository:"https://github.com/zaidaqapsa-stack/girlhood-theme-react",author_email:"care@girlhood.sa",features:["mega-menu","fonts","color","breadcrumb","unite-cards-height","component-fixed-banner","component-fixed-products","component-products-slider","component-photos-slider","component-parallax-background","component-testimonials","component-square-photos","component-store-features","component-youtube","menu-images","filters"],groups:[{id:"header",icon:"sicon-add_row_before",type:"header",label:"Header"},{id:"footer",icon:"sicon-add_row_after",type:"footer",label:"Footer"}],settings:[{id:"product_card_layout",type:"items",format:"dropdown-list",icon:"sicon-layout-01",label:"\u0634\u0643\u0644 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u064A\u0637\u0628\u064E\u0651\u0642 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0641\u064A \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\u060C \u0648\u0647\u0648 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0641\u064A \u0635\u0641\u062D\u0627\u062A \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A (\u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0632\u0627\u0626\u0631 \u062A\u063A\u064A\u064A\u0631\u0647).",source:"Manual",required:!0,selected:[{label:"\u0639\u0645\u0648\u062F\u064A",value:"vertical",key:"product-card-layout-vertical"}],options:[{label:"\u0639\u0645\u0648\u062F\u064A",value:"vertical",key:"product-card-layout-vertical"},{label:"\u0623\u0641\u0642\u064A",value:"horizontal",key:"product-card-layout-horizontal"}]},{id:"product_card_img_ratio",type:"items",format:"dropdown-list",icon:"sicon-image",label:"\u0634\u0643\u0644 \u0635\u0648\u0631\u0629 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u064A\u0637\u0628\u064E\u0651\u0642 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0639\u0645\u0648\u062F\u064A\u0629. \u0639\u0646\u062F \u0627\u062E\u062A\u064A\u0627\u0631 \xAB\u062D\u0633\u0628 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629\xBB \u064A\u0623\u062E\u0630 \u0625\u0637\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u060C \u0648\u062A\u062A\u0633\u0627\u0648\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0635\u0641 \u0627\u0644\u0648\u0627\u062D\u062F \u0645\u0639 \u0623\u0637\u0648\u0644\u0647\u0627 \u0641\u062A\u064F\u0642\u0635 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0623\u0642\u0635\u0631 \u0645\u0646\u0647\u0627.",source:"Manual",required:!0,selected:[{label:"\u0637\u0648\u0644\u064A\u0629 (3:4)",value:"portrait",key:"product-card-img-ratio-portrait"}],options:[{label:"\u062D\u0633\u0628 \u0634\u0643\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",value:"auto",key:"product-card-img-ratio-auto"},{label:"\u0645\u0631\u0628\u0639\u0629 (1:1)",value:"square",key:"product-card-img-ratio-square"},{label:"\u0645\u0633\u062A\u0637\u064A\u0644\u0629 \u0623\u0641\u0642\u064A\u0629 (4:3)",value:"landscape",key:"product-card-img-ratio-landscape"},{label:"\u0637\u0648\u0644\u064A\u0629 (3:4)",value:"portrait",key:"product-card-img-ratio-portrait"}]},{type:"static",id:"static-line0",format:"line"},{type:"static",format:"title",id:"static-label2",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629</h6></div>",variant:"h6",groups:["header"]},{id:"header_layout",type:"items",format:"dropdown-list",icon:"sicon-layout-01",label:"\u062A\u062E\u0637\u064A\u0637 \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A: \u0634\u0631\u064A\u0637 \u0639\u0644\u0648\u064A (\u0631\u0648\u0627\u0628\u0637 + \u0627\u0644\u0644\u063A\u0629 \u0648\u0627\u0644\u0639\u0645\u0644\u0629 \u0648\u0627\u0644\u0641\u0631\u0648\u0639) \u0648\u0642\u0627\u0626\u0645\u0629 \u0631\u0626\u064A\u0633\u064A\u0629 \u0623\u0641\u0642\u064A\u0629. \u0627\u0644\u0645\u0628\u0633\u0651\u0637: \u0644\u0648\u062C\u0648 \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 \u0648\u0632\u0631 \u0642\u0627\u0626\u0645\u0629 \u0645\u0646\u0633\u062F\u0644\u0629.",source:"Manual",required:!0,selected:[{label:"\u0627\u0644\u0645\u0628\u0633\u0651\u0637 (Lite)",value:"lite",key:"header-layout-lite"}],options:[{label:"\u0627\u0644\u0645\u0628\u0633\u0651\u0637 (Lite)",value:"lite",key:"header-layout-lite"},{label:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A (Default)",value:"default",key:"header-layout-default"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0641\u064A \u0633\u0637\u0631 \u0648\u0627\u062D\u062F \u0645\u0639 \u0642\u0627\u0626\u0645\u0629 \xAB\u0627\u0644\u0645\u0632\u064A\u062F\xBB",description:"\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u064A \u0644\u0627 \u062A\u062A\u0633\u0639 \u0641\u064A \u0627\u0644\u0633\u0637\u0631 \u062A\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0645\u0646\u0633\u062F\u0644\u0629 \u0628\u0627\u0633\u0645 \xAB\u0627\u0644\u0645\u0632\u064A\u062F\xBB \u0641\u064A \u0622\u062E\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0639\u0646\u062F \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u0645\u062A\u062F \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0633\u0637\u0631.",id:"enable_more_menu",format:"switch",required:!1,value:!0,selected:!0,conditions:[{id:"header_layout",operation:"=",value:"default"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",description:"\u0627\u0633\u0645 \u0627\u0644\u0645\u062A\u062C\u0631 \u0648\u0648\u0635\u0641\u0647 \u0648\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0623\u0633\u0641\u0644 \u0627\u0644\u0644\u0648\u062C\u0648 (\u0641\u064A \u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0628\u0633\u0651\u0637 \u0641\u0642\u0637)",id:"header_show_store_info",format:"switch",required:!1,value:!1,selected:!1,conditions:[{id:"header_layout",operation:"=",value:"lite"}],groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0641\u0642\u0637",description:"\u0639\u0646\u062F \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u062A\u0638\u0647\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0641\u064A \u062C\u0645\u064A\u0639 \u0627\u0644\u0635\u0641\u062D\u0627\u062A",id:"header_store_info_home_only",format:"switch",required:!1,value:!0,selected:!0,conditions:[{id:"header_layout",operation:"=",value:"lite"},{id:"header_show_store_info",operation:"=",value:!0}],groups:["header"]},{id:"header_is_sticky",label:"\u062A\u062B\u0628\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0639\u0646\u062F \u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0644\u0623\u0633\u0641\u0644",description:"\u064A\u064F\u0646\u0635\u062D \u0628\u0627\u0644\u063A\u0627\u0621 \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0641\u064A \u062D\u0627\u0644\u0629 \u0648\u062C\u0648\u062F \u0639\u0646\u0627\u0635\u0631 \u0643\u062B\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0646\u0633\u062F\u0644\u0629",type:"boolean",icon:"sicon-toggle-off",format:"switch",required:!1,value:!1,selected:!1,groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0634\u0631\u064A\u0637 \u0639\u0644\u0648\u064A \u062F\u0627\u0643\u0646",description:null,id:"topnav_is_dark",format:"switch",required:!1,value:!0,selected:!1,groups:["header"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0647\u0627\u0645\u0629 \u0641\u064A \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0639\u0644\u0648\u064A",description:"\u0645\u062B\u0644 \u0635\u0641\u062D\u0629 \u0627\u0644\u0647\u0628\u0648\u0637 \u060C \u0627\u0644\u0645\u062F\u0648\u0646\u0629 \u060C\u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062A\u0639\u0631\u064A\u0641\u064A\u0629",id:"important_links",format:"switch",required:!1,value:!0,selected:!0,groups:["header"]},{type:"static",id:"static-line1",format:"line"},{id:"squar_photo_bg_image_size",type:"items",format:"dropdown-list",label:"\u0637\u0631\u064A\u0642\u0629 \u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0642\u0633\u0645 \u0642\u0627\u0626\u0645\u0629 \u0639\u0646\u0627\u0635\u0631 ",description:null,labelHTML:null,icon:"sicon-list",selected:[{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-654b-b978-b2807935ced9"}],options:[{label:"\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629 (Cover)",value:"cover",key:"e9c8ea8f-c5c6-234e-935-3bce269afde4"},{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-654b-b978-b2807935ced9"}],source:"Manual",required:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0648\u0636\u0639 \u0639\u0645\u0648\u062F\u064A \u0644\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0641\u064A \u0645\u0631\u0628\u0639 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",description:null,id:"vertical_fixed_products",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",id:"is_more_button_enabled",label:"\u0639\u0631\u0636 (\u0632\u0631 \u0627\u0644\u0643\u0644) \u0641\u064A \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",format:"switch"},{type:"static",id:"static-line3",format:"line"},{type:"static",format:"title",id:"static-label4",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629</h6></div>",variant:"h6",groups:["footer"]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",description:null,id:"footer_is_dark",format:"switch",required:!1,value:!1,selected:!1,groups:["footer"]},{type:"static",id:"static-line5",format:"line"},{type:"static",format:"title",id:"static-label6",value:"<div class='rounded-lg' style='background-color: #21636d; display: flex; justify-content: center; align-items: center;padding: 15px;margin-bottom: 20px !important; flex-direction: column;gap: 15px;'><h6 style='color: #ffffff;font-size: 15px; font-weight: bold;'> \u062E\u064A\u0627\u0631\u0627\u062A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C</h6></div>",variant:"h6"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0638\u0647\u0627\u0631 \u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C",description:null,id:"product_show_breadcrumbs",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0638\u0647\u0627\u0631 \u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",description:null,id:"product_index_show_breadcrumbs",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u0641\u0639\u064A\u0644 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629 \u0627\u0644\u0645\u062D\u0633\u0646",description:null,id:"enable_add_product_toast",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:'\u0625\u0638\u0647\u0627\u0631 \u0632\u0631 "\u0623\u0639\u0644\u0645\u0646\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0641\u0631" \u0641\u064A \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0646\u062A\u062C',description:"\u064A\u0638\u0647\u0631 \u0632\u0631 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u062A\u0648\u0641\u0631 \u0641\u064A \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u0646\u0641\u0630\u062A \u0643\u0645\u064A\u062A\u0647\u0627",id:"notify_when_available_in_card",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u062B\u0628\u064A\u062A \u0632\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0648\u0627\u0644\u0643\u0645\u064A\u0629 \u0623\u0633\u0641\u0644 \u0634\u0627\u0634\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",description:null,id:"sticky_add_to_cart",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C \u0641\u064A \u0644\u0648\u062D\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u064A",description:"\u062A\u0638\u0647\u0631 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0645\u0644\u062E\u0651\u0635\u0629 \u0641\u064A \u0635\u0641 \u0648\u0627\u062D\u062F \u0648\u064A\u0641\u062A\u062D\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629\u060C \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0633\u0644\u0629. \u0639\u0646\u062F \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u062A\u0638\u0647\u0631 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0643\u0627\u0645\u0644\u0629 \u0645\u0628\u0627\u0634\u0631\u0629. \u0645\u0644\u0627\u062D\u0638\u0629: \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u0644\u0647\u0627 \u062E\u064A\u0627\u0631\u0627\u0646 \u0623\u0648 \u0623\u0642\u0644 \u062A\u0639\u0631\u0636 \u062E\u064A\u0627\u0631\u0627\u062A\u0647\u0627 \u0643\u0627\u0645\u0644\u0629 \u062F\u0627\u0626\u0645\u064B\u0627\u060C \u062D\u062A\u0649 \u0639\u0646\u062F \u062A\u0641\u0639\u064A\u0644 \u0647\u0630\u0627 \u0627\u0644\u062E\u064A\u0627\u0631.",id:"product_options_collapsible",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0648\u0633\u0648\u0645",description:null,id:"show_tags",format:"switch",required:!1,value:!0,selected:!0},{id:"slider_background_size",type:"items",format:"dropdown-list",label:"\u0637\u0631\u064A\u0642\u0629 \u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0633\u0644\u064A\u062F\u0631 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C",description:null,labelHTML:null,icon:"sicon-list",selected:[{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-433b-b141-b2807935ced9"}],options:[{label:"\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629 \u0639\u0644\u0649 \u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0635\u0648\u0631\u0629 (Cover)",value:"cover",key:"e9c8ea8f-c5c6-438e-9d45-3bce269afde4"},{label:"\u0627\u0638\u0647\u0627\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629\u064B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u0635\u0641 (Contain)",value:"contain",key:"f4adec13-6e4c-433b-b141-b2807935ced9"}],source:"Manual",required:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631 \u0641\u064A \u0633\u0644\u064A\u062F\u0631 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C",description:"\u0647\u0630\u0647 \u0627\u0644\u062E\u0627\u0635\u064A\u0629 \u062A\u0645\u0643\u0646\u0643 \u0645\u0646 \u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u062A\u0633\u0647\u0644 \u0631\u0624\u064A\u0629 \u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0628\u0647\u0627",id:"imageZoom",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0634\u0639\u0627\u0631 GIRLHOOD \u0627\u0644\u0631\u0633\u0645\u064A \u0628\u0627\u0644\u0647\u064A\u062F\u0631 (\u0628\u062F\u0644 \u0634\u0639\u0627\u0631 \u0627\u0644\u0645\u062A\u062C\u0631)",id:"gh_use_official_logo",format:"switch",required:!1,value:!0,selected:!0},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635\u0648\u0635 \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u064A (\u0633\u0637\u0631 \u0644\u0643\u0644 \u0631\u0633\u0627\u0644\u0629)",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0641\u0642\u0637. \u0623\u0636\u064A\u0641\u064A \u0627\u0644\u0639\u0631\u0648\u0636 (\u0634\u062D\u0646 \u0645\u062C\u0627\u0646\u064A\u060C \u0643\u0627\u0634 \u0628\u0627\u0643\u060C \u0643\u0648\u062F \u062E\u0635\u0645) \u0628\u0639\u062F \u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0641\u0639\u0627\u0644\u064A\u062A\u0647\u0627.",id:"gh_announce_texts",format:"textarea",required:!1,value:`\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A
\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1
\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0634\u0631\u0627\u0621. \u0627\u062A\u0631\u0643\u064A\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0625\u0644\u0649 \u0623\u0646 \u062A\u062A\u0623\u0643\u062F\u064A \u0645\u0646 \u0627\u0644\u0645\u062F\u0629 \u0648\u0627\u0644\u062A\u0643\u0644\u0641\u0629.",id:"gh_product_delivery",format:"textarea",required:!1,value:`\u0627\u0644\u062A\u062C\u0647\u064A\u0632 \u062E\u0644\u0627\u0644 \u0661\u2013\u0662 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0645\u0646 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628
\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u0646 \u0662 \u0625\u0644\u0649 \u0665 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u062D\u0633\u0628 \u0627\u0644\u0645\u062F\u064A\u0646\u0629`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0634\u0631\u0627\u0621. \u0627\u0643\u062A\u0628\u064A \u0627\u0644\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0641\u0642\u0637.",id:"gh_product_returns",format:"textarea",required:!1,value:`\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u062E\u0644\u0627\u0644 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u2014 \u0645\u062C\u0627\u0646\u064A \u0648\u0646\u062A\u062D\u0645\u0651\u0644 \u0634\u062D\u0646 \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629
\u0645\u0627 \u064A\u064F\u0633\u062A\u0628\u062F\u0644: \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0641\u0635\u0651\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628`},{type:"string",icon:"sicon-format-text-alt",label:"\u0646\u0635 \u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639 (\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C)",description:"\u0645\u062B\u0627\u0644: \u0645\u062F\u0649 \xB7 \u0628\u0637\u0627\u0642\u0627\u062A \xB7 \u062A\u0627\u0628\u064A\u060C \u0628\u062D\u0633\u0628 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0639\u0644\u064A\u0627\u064B \u0628\u0645\u062A\u062C\u0631\u0643.",id:"gh_product_payment",format:"textarea",required:!1,value:"\u0645\u062F\u0649 \xB7 \u0641\u064A\u0632\u0627 \xB7 \u0645\u0627\u0633\u062A\u0631\u0643\u0627\u0631\u062F \xB7 \u0623\u0628\u0644 \u0628\u0627\u064A \xB7 \u062A\u0627\u0628\u064A \xB7 \u062A\u0645\u0627\u0631\u0627"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0627\u0644\u0633\u0644\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629 \u0628\u062F\u0644 \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629",description:"\u062A\u0641\u062A\u062D \u0639\u0646\u062F \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0648\u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0633\u0644\u0629. \u0623\u0637\u0641\u0626\u064A\u0647\u0627 \u0644\u064A\u0639\u0648\u062F \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u0623\u0635\u0644\u064A.",id:"gh_cart_drawer",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0632\u0631 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0633\u0631\u064A\u0639 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",description:"\u064A\u0641\u062A\u062D \u0646\u0627\u0641\u0630\u0629 \u0628\u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u062E\u064A\u0627\u0631\u0627\u062A\u0647 \u0648\u0632\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0628\u062F\u0648\u0646 \u0645\u063A\u0627\u062F\u0631\u0629 \u0627\u0644\u0635\u0641\u062D\u0629.",id:"gh_quick_view",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-chat",label:"\u0645\u0633\u0627\u0639\u062F\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u0642 \xAB\u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631\xBB",description:"\u0632\u0631 \u0639\u0627\u0626\u0645 \u064A\u0631\u0634\u0651\u062D \u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u062D\u0633\u0628 \u0627\u0644\u0630\u0648\u0642 \u0648\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u064A\u062D\u0633\u0628 \u0627\u0644\u0645\u0642\u0627\u0633\u060C \u0648\u064A\u062C\u0627\u0648\u0628 \u0639\u0646 \u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0648\u0627\u0644\u062F\u0641\u0639.",id:"gh_assistant",format:"switch",required:!1,value:!0,selected:!0},{type:"string",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0645\u0646\u062A\u062C \xAB\u0627\u0637\u0644\u0628\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u0635\u0645\u064A\u0645\xBB (\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648)",description:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u064A\u062D\u0645\u0644 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0635\u0645\u064A\u0645. \u0625\u0646 \u062A\u064F\u0631\u0643 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0627 \u064A\u0638\u0647\u0631 \u0632\u0631 \u0627\u0644\u0637\u0644\u0628 \u0628\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648.",id:"gh_studio_product_url",format:"text",required:!1,value:"https://girlhood.sa/\u0637\u0644\u0628-\u062A\u0635\u0645\u064A\u0645-\u062E\u0627\u0635-\u0627\u0633\u062A\u0648\u062F\u064A\u0648-girlhood/p1539213511"},{type:"string",icon:"sicon-text",label:"\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0633\u0639\u0631 \u0628\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",description:"\u064A\u0638\u0647\u0631 \u062A\u062D\u062A \u0633\u0639\u0631 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0628\u0639\u062F \u0645\u0627 \u062A\u062D\u062F\u062F \u0623\u0633\u0639\u0627\u0631\u0627\u064B \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0633\u0644\u0629.",id:"gh_studio_price_note",format:"textarea",required:!1,value:"\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0638\u0627\u0647\u0631 (\u0661\u0660\u0660 \u20C1) \u0631\u0645\u0632\u064A\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u0629 \u0637\u0644\u0628\u0643."},{type:"string",icon:"sicon-image",label:"\u0635\u0648\u0631 \u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0628\u0627\u0644\u0641\u0633\u064A\u0641\u0633\u0627\u0621",description:"\u0633\u0637\u0631 \u0644\u0643\u0644 \u062A\u0635\u0646\u064A\u0641: \u0627\u0633\u0645 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 | \u0631\u0627\u0628\u0637 \u0627\u0644\u0635\u0648\u0631\u0629 | \u0645\u0648\u0636\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A \u0645\u062B\u0644 50% 30%). \u062A\u062A\u063A\u0644\u0651\u0628 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0628\u0633\u0644\u0629. \u0623\u0641\u0631\u063A \u0627\u0644\u062D\u0642\u0644 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0635\u0648\u0631 \u0633\u0644\u0629.",id:"gh_category_images",format:"textarea",required:!1,value:`\u0637\u0631\u062D \u0648\u0634\u064A\u0644\u0627\u062A|/categories/tarha.jpg|50% 20%
\u0646\u0642\u0627\u0628\u0627\u062A|/categories/niqab.jpg|50% 30%`}],components:[{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f01",title:{ar:"GIRLHOOD \xB7 \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0647\u064A\u0631\u0648",en:"GIRLHOOD \xB7 Hero video"},icon:"sicon-video",path:"home.gh-hero",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631 \u0641\u0648\u0642 \u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:120},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0634\u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-link",id:"video_desktop",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 (mp4)",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/hero-desktop.mp4",description:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0641\u064A\u062F\u064A\u0648 \u0645\u0624\u0642\u062A \u0645\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u062A\u062C\u0631\u061B \u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0628\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A"},{type:"string",icon:"sicon-link",id:"video_mobile",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062C\u0648\u0627\u0644 (mp4)",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/hero-mobile.mp4",description:null},{type:"string",icon:"sicon-link",id:"poster_desktop",label:"\u0635\u0648\u0631\u0629 poster \u0644\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/poster-desktop.webp",description:null},{type:"string",icon:"sicon-link",id:"poster_mobile",label:"\u0635\u0648\u0631\u0629 poster \u0644\u0644\u062C\u0648\u0627\u0644",format:"url",required:!1,value:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/poster-mobile.webp",description:null}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f02",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0628\u0646\u0631\u0627\u062A",en:"GIRLHOOD \xB7 Banners"},icon:"sicon-image",path:"home.gh-banners",is_default:!0,fields:[{type:"collection",id:"banners",label:"\u0627\u0644\u0628\u0646\u0631\u0627\u062A (\u0627\u0644\u0623\u0648\u0644 \u0639\u0631\u064A\u0636 \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0623\u0635\u063A\u0631)",format:"collection",required:!1,minLength:1,maxLength:5,item_label:"\u0627\u0644\u0628\u0646\u0631\u0627\u062A (\u0627\u0644\u0623\u0648\u0644 \u0639\u0631\u064A\u0636 \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0623\u0635\u063A\u0631)",fields:[{type:"string",icon:"sicon-image",id:"banners.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"banners.image_mobile",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",format:"image",required:!1,value:null,description:null},{type:"items",icon:"sicon-link",id:"banners.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",id:"banners.alt",label:"\u0646\u0635 \u0628\u062F\u064A\u0644 \u0644\u0644\u0635\u0648\u0631\u0629",multilanguage:!0,format:"text",required:!1,value:null,maxLength:80}],value:[{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b1d.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b1m.png","banners.alt":"\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A"},{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b2m.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b2m.png","banners.alt":"\u0643\u0627\u0634 \u0628\u0627\u0643"},{"banners.image":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b3m.png","banners.image_mobile":"https://zaidaqapsa-stack.github.io/girlhood-media/banners/b3m.png","banners.alt":"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f03",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",en:"GIRLHOOD \xB7 Categories"},icon:"sicon-layout-grid-rearrange",path:"home.gh-categories",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0633\u0648\u0651\u0642\u064A \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0639\u0628\u0627\u064A\u0627\u062A \u0644\u0643\u0644 \u064A\u0648\u0645 \u0645\u0646 \u0623\u064A\u0627\u0645\u0643",maxLength:100},{type:"boolean",id:"mosaic",label:"\u0639\u0631\u0636 \u0641\u0633\u064A\u0641\u0633\u0627\u0621 (\u0623\u0648\u0644 \u0664 \u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0635\u0648\u0631 \u0643\u0628\u064A\u0631\u0629) \u0628\u062F\u0644 \u0627\u0644\u062F\u0648\u0627\u0626\u0631",format:"switch",value:!0,selected:!0},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A (\u0645\u0646 \u0645\u062A\u062C\u0631\u0643)",description:"\u0627\u0644\u0623\u0641\u0636\u0644: \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062A\u0643\u0648\u0646 \u0635\u062D\u064A\u062D\u0629 \u062F\u0627\u0626\u0645\u0627\u064B. \u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u064A\u062F\u0648\u064A\u0629.",id:"categories",format:"dropdown-list",source:"categories",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"collection",id:"links",label:"\u0642\u0627\u0626\u0645\u0629 \u064A\u062F\u0648\u064A\u0629 (\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629)",format:"collection",required:!1,minLength:0,maxLength:12,item_label:"\u0642\u0627\u0626\u0645\u0629 \u064A\u062F\u0648\u064A\u0629 (\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629)",fields:[{type:"string",icon:"sicon-image",id:"links.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"links.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"links.subtitle",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"links.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f04",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A",en:"GIRLHOOD \xB7 Features"},icon:"sicon-layout-grid",path:"home.gh-features",is_default:!0,fields:[{type:"collection",id:"features",label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0663)",format:"collection",required:!1,minLength:1,maxLength:4,item_label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0663)",fields:[{type:"string",icon:"sicon-image",id:"features.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"features.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"features.description",label:"\u0627\u0644\u0648\u0635\u0641",multilanguage:!0,format:"text",required:!1,value:null,maxLength:110},{type:"string",icon:"sicon-format-text-alt",id:"features.button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"features.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[{"features.title":"\u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A","features.description":"\u0642\u0635\u0651\u0627\u062A \u064A\u0648\u0645\u064A\u0629 \u0648\u0623\u0642\u0645\u0634\u0629 \u0645\u0627 \u062A\u0643\u0631\u0645\u0634 \u2014 \u0645\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0644\u0642\u0647\u0648\u0629","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A"},{"features.title":"\u0637\u0631\u062D \u0648\u0634\u064A\u0644\u0627\u062A","features.description":"\u0637\u0631\u062D \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0645\u0634\u064A \u0645\u0639 \u0643\u0644 \u0639\u0628\u0627\u064A\u0629 \u2014 \u062E\u0641\u064A\u0641\u0629 \u0648\u0645\u0627 \u062A\u0634\u0641\u0651","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0637\u0631\u062D"},{"features.title":"\u0646\u0642\u0627\u0628\u0627\u062A","features.description":"\u0646\u0642\u0627\u0628\u0627\u062A \u0628\u062E\u0627\u0645\u0627\u062A \u0646\u0627\u0639\u0645\u0629 \u0648\u0645\u0642\u0627\u0633\u0627\u062A \u0645\u0636\u0628\u0648\u0637\u0629","features.button_text":"\u062A\u0633\u0648\u0651\u0642\u064A \u0627\u0644\u0646\u0642\u0627\u0628\u0627\u062A"}]}]},{key:"5b8bf329-8561-4a56-af68-35f07345d051",title:{ar:"GIRLHOOD \xB7 \u0639\u0644\u0651\u0627\u0642\u0629 \u0627\u0644\u0639\u0628\u0627\u064A\u0627\u062A",en:"GIRLHOOD \xB7 Abaya rail"},icon:"sicon-t-shirt",path:"home.gh-rack",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0623\u062D\u062F\u062B \u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0651\u0627\u0642\u0629",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0633\u062D\u0628\u064A \u064A\u0645\u064A\u0646 \u0648\u064A\u0633\u0627\u0631\u060C \u0648\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",maxLength:90},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",description:"\u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0639\u0631\u0636 \u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A.",id:"products",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"number",icon:"sicon-hashtag",label:"\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",id:"limit",format:"integer",required:!1,value:12},{type:"items",icon:"sicon-link",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f05",title:{ar:"GIRLHOOD \xB7 \u0648\u0635\u0644 \u062C\u062F\u064A\u062F",en:"GIRLHOOD \xB7 New arrivals"},icon:"sicon-t-shirt",path:"home.gh-new-arrivals",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0648\u0635\u0644 \u062C\u062F\u064A\u062F",maxLength:60},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",description:"\u0625\u0630\u0627 \u062A\u064F\u0631\u0643\u062A \u0641\u0627\u0631\u063A\u0629 \u062A\u064F\u0639\u0631\u0636 \u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A.",id:"products",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:12,minLength:0,value:[]},{type:"number",icon:"sicon-hashtag",label:"\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",id:"limit",format:"integer",required:!1,value:8},{type:"items",icon:"sicon-link",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f06",title:{ar:"GIRLHOOD \xB7 \u0634\u0631\u064A\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",en:"GIRLHOOD \xB7 Studio band"},icon:"sicon-palette",path:"home.gh-studio-band",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0633\u0637\u0631 \u0639\u0644\u0648\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD",maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627",maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"text",required:!1,value:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0623\u0631\u0633\u0644\u064A \u0637\u0644\u0628\u0643 \u2014 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u062A\u0647.",maxLength:140},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"7c1d9a52-3e0b-4b7e-9a63-6f2f0c1a8e11",title:{en:"GIRLHOOD Showcase (Athar)",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 (\u0623\u062B\u0631)"},icon:"sicon-image-carousel",path:"home.gh-showcase",is_default:!1,fields:[{type:"string",id:"title",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0642\u0633\u0645",multilanguage:!0,format:"text"},{type:"string",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text"},{type:"items",id:"products",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A (\u0663 \u0625\u0644\u0649 \u0667)",format:"dropdown-list",source:"products",multichoice:!0,searchable:!0,required:!1,selected:[],options:[],maxLength:7,minLength:1},{type:"items",id:"display_all_url",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"186b3f4f-25cf-4d3c-abca-cef7eed6f0ab",title:{en:"Enhances Animated Images",ar:" \u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 (\u0645\u062D\u0633\u0646\u0629)"},icon:"sicon-image-carousel",path:"home.enhanced-slider",image:"https://cdn.salla.network/images/themes/raed/preview-images/images-slider-enhancement.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"static-desc",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/images-slider-enhancement.png?v=1.1'></div>"},{type:"static",format:"description",id:"enhance-slider-note",value:"<div >\u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0635\u0631 \u063A\u064A\u0631 \u0645\u0646\u0627\u0633\u0628 \u0644\u0639\u0631\u0636 \u0627\u0644\u0628\u0646\u0631\u0627\u062A\u060C \u064A\u0645\u0643\u0646\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0639\u0646\u0635\u0631 <strong>\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629</strong> \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u062A\u0638\u0647\u0631 \u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631 \u0628\u0634\u0643\u0644 \u0643\u0627\u0645\u0644</div>"},{type:"boolean",icon:"sicon-layout-grid",label:"\u0639\u0631\u0636 \u062F\u0627\u062E\u0644 \u062D\u0627\u0648\u064A\u0629",description:"\u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0631\u0636 \u0628\u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0639 \u0632\u0648\u0627\u064A\u0627 \u062F\u0627\u0626\u0631\u064A\u0629\u060C \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0645\u062A\u062F\u0627\u062F\u0647 \u0639\u0644\u0649 \u0643\u0627\u0645\u0644 \u0639\u0631\u0636 \u0627\u0644\u0634\u0627\u0634\u0629.",id:"in_container",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-play",label:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u064A\u0646 \u0627\u0644\u0635\u0648\u0631",description:"\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0645\u0639\u0631\u0636 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0643\u0644 \u0628\u0636\u0639 \u062B\u0648\u0627\u0646\u064D. \u0639\u0646\u062F \u0625\u064A\u0642\u0627\u0641\u0647 \u064A\u062A\u0646\u0642\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0628\u0627\u0644\u0633\u062D\u0628.",id:"auto_play",format:"switch",required:!1,value:!0,selected:!0},{id:"slides",type:"collection",format:"collection",required:!0,minLength:1,maxLength:10,label:null,item_label:"\u0635\u0648\u0631\u0629",value:[{"slides.image":"https://cdn.salla.sa/ZrBEO/MopzhoqpTkDObcKc8Q8n77AuydanfsGXdZO7iinH.jpg","slides.title":"\u0631\u0648\u0650\u0651\u062C \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643 \u0643\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1},{"slides.image":"https://cdn.salla.sa/ZrBEO/3gOhYSaIhaHxhH2IHWxJYDl9JHwxP6dGKiZFSq4K.jpg","slides.title":"\u0634\u062C\u0651\u0639 \u0632\u0648\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 \u0639\u0631\u0648\u0636 \u062E\u0627\u0635\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1}],fields:[{type:"string",icon:"sicon-image",value:null,id:"slides.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 900\xD7600 \u0628\u0643\u0633\u0644"},{type:"string",icon:"sicon-video",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",id:"slides.video",value:null,format:"url",required:!1,placeholder:"https://www.youtube.com/watch?v=...",description:"\u0631\u0627\u0628\u0637 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0641\u064A\u062F\u064A\u0648 (MP4 \u0623\u0648 WebM) \u064A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u062E\u0644\u0641\u064A\u0629 \u0645\u062A\u062D\u0631\u0643\u0629 \u0628\u062F\u0648\u0646 \u0635\u0648\u062A. \u062A\u0628\u0642\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0638\u0627\u0647\u0631\u0629 \u062D\u062A\u0649 \u064A\u0628\u062F\u0623 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u0644\u0632\u0648\u0627\u0631 \u0627\u0644\u0630\u064A\u0646 \u0641\u0639\u0651\u0644\u0648\u0627 \u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629."},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"slides.title",value:null,required:!1,format:"text",description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062D\u062C\u0645 \u0628\u0627\u0631\u0632 \u062C\u062F\u0627\u064B\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u062A\u0623\u062B\u064A\u0631 \u062F\u062E\u0648\u0644 \u0644\u0644\u0646\u0635 \u064A\u0636\u064A\u0641 \u0644\u0645\u0633\u0629 \u062C\u0645\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0645\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631.",placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0631\u0632 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u0625\u0636\u0627\u0641\u064A",multilanguage:!0,id:"slides.description",value:null,description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062D\u062C\u0645 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u062A\u0623\u062B\u064A\u0631 \u062F\u062E\u0648\u0644 \u0644\u0644\u0646\u0635 \u064A\u0636\u064A\u0641 \u0644\u0645\u0633\u0629 \u062C\u0645\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0645\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631.",format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0625\u0636\u0627\u0641\u064A\u0629 \u0647\u0646\u0627",minLength:0,maxLength:255},{type:"string",icon:"sicon-type-square",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",multilanguage:!0,id:"slides.btnname",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0643\u0632\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0646\u0635 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0632\u0631.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u062A\u0634\u0643\u064A\u0644\u0629",minLength:0,maxLength:40},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",id:"slides.url",value:null,description:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u064A \u064A\u0646\u062A\u0642\u0644 \u0625\u0644\u064A\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631.",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0632\u0627\u0644\u0629 \u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u062A\u0645",description:null,id:"slides.without_overlay",format:"switch",required:!1,value:!1,selected:!1}]}]},{key:"7b65ae0b-e4d0-49d0-b723-7bf3547d5deb",title:{en:"Animated Images with Text",ar:"\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0639 \u0646\u0635\u0648\u0635"},icon:"sicon-image-carousel",path:"home.photos-slider-with-text",fields:[{type:"boolean",icon:"sicon-layout-grid",label:"\u0639\u0631\u0636 \u062F\u0627\u062E\u0644 \u062D\u0627\u0648\u064A\u0629",description:"\u064A\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631 \u0636\u0645\u0646 \u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0646 \u0627\u0644\u062C\u0647\u062A\u064A\u0646\u060C \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0645\u062A\u062F\u0627\u062F \u0627\u0644\u0634\u0631\u064A\u0637 \u0625\u0644\u0649 \u062D\u0627\u0641\u0629 \u0627\u0644\u0634\u0627\u0634\u0629.",id:"in_container",format:"switch",required:!1,value:!1,selected:!1},{type:"boolean",icon:"sicon-play",label:"\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u064A\u0646 \u0627\u0644\u0635\u0648\u0631",description:"\u064A\u0646\u062A\u0642\u0644 \u0627\u0644\u0634\u0631\u064A\u0637 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0643\u0644 \u0628\u0636\u0639 \u062B\u0648\u0627\u0646\u064D\u060C \u0648\u064A\u062A\u0648\u0642\u0641 \u0623\u062B\u0646\u0627\u0621 \u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0645\u0639\u0647. \u0639\u0646\u062F \u0625\u064A\u0642\u0627\u0641\u0647 \u064A\u062A\u0646\u0642\u0644 \u0627\u0644\u0632\u0627\u0626\u0631 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0628\u0627\u0644\u0633\u062D\u0628.",id:"auto_play",format:"switch",required:!1,value:!0,selected:!0},{id:"slides",type:"collection",format:"collection",required:!0,minLength:1,maxLength:10,label:null,item_label:"\u0635\u0648\u0631\u0629",value:[{"slides.image":"https://cdn.salla.sa/ZrBEO/MopzhoqpTkDObcKc8Q8n77AuydanfsGXdZO7iinH.jpg","slides.title":"\u0631\u0648\u0650\u0651\u062C \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643 \u0643\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1},{"slides.image":"https://cdn.salla.sa/ZrBEO/3gOhYSaIhaHxhH2IHWxJYDl9JHwxP6dGKiZFSq4K.jpg","slides.title":"\u0634\u062C\u0651\u0639 \u0632\u0648\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 \u0639\u0631\u0648\u0636 \u062E\u0627\u0635\u0629","slides.description":"\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F \u0625\u0628\u0631\u0627\u0632\u0647\u0627 \u0644\u0632\u0648\u0651\u0627\u0631 \u0645\u062A\u062C\u0631\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629","slides.without_overlay":!1}],fields:[{type:"string",icon:"sicon-image",value:null,id:"slides.image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 1200\xD7800 \u0628\u0643\u0633\u0644"},{type:"string",icon:"sicon-video",label:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",id:"slides.video",value:null,format:"url",required:!1,placeholder:"https://www.youtube.com/watch?v=...",description:"\u0631\u0627\u0628\u0637 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0641\u064A\u062F\u064A\u0648 (MP4 \u0623\u0648 WebM) \u064A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u062E\u0644\u0641\u064A\u0629 \u0645\u062A\u062D\u0631\u0643\u0629 \u0628\u062F\u0648\u0646 \u0635\u0648\u062A. \u062A\u0628\u0642\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0638\u0627\u0647\u0631\u0629 \u062D\u062A\u0649 \u064A\u0628\u062F\u0623 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0628\u062F\u0644\u0627\u064B \u0645\u0646\u0647 \u0644\u0644\u0632\u0648\u0627\u0631 \u0627\u0644\u0630\u064A\u0646 \u0641\u0639\u0651\u0644\u0648\u0627 \u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629."},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"slides.title",value:null,required:!1,format:"text",description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0641\u064A \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0637 \u0628\u0627\u0631\u0632.",placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0631\u0632 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u0625\u0636\u0627\u0641\u064A",multilanguage:!0,id:"slides.description",value:null,description:"\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0623\u0633\u0641\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u062D\u062C\u0645 \u0623\u0635\u063A\u0631.",format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0625\u0636\u0627\u0641\u064A\u0629 \u0647\u0646\u0627",minLength:0,maxLength:255},{type:"string",icon:"sicon-type-square",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",multilanguage:!0,id:"slides.btnname",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0643\u0632\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0646\u0635 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0632\u0631.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u062A\u0634\u0643\u064A\u0644\u0629",minLength:0,maxLength:40},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",id:"slides.url",value:null,description:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u064A \u064A\u0646\u062A\u0642\u0644 \u0625\u0644\u064A\u0647\u0627 \u0627\u0644\u0632\u0627\u0626\u0631 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631.",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",icon:"sicon-toggle-off",label:"\u0625\u0632\u0627\u0644\u0629 \u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u062A\u0645",description:null,id:"slides.without_overlay",format:"switch",required:!1,value:!1,selected:!1}]}],is_default:!1},{key:"2b1b130b-5b37-422a-9683-e0fd367460c0",title:{en:"Quick Links",ar:"\u0631\u0648\u0627\u0628\u0637 \u0633\u0631\u064A\u0639\u0629"},icon:"sicon-layout-grid-rearrange",path:"home.main-links",image:"https://cdn.salla.network/images/themes/raed/main-links-with-bg.jpg?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/main-links-with-bg.jpg?v=1.1'></div>",conditions:[{id:"merge_with_top_component",operation:"=",value:!0}]},{type:"static",format:"description",id:"without-bg",value:"<div ><h6 >\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0639\u0646\u0635\u0631</h6><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/main-links.png?v=1.1'></div>",conditions:[{id:"merge_with_top_component",operation:"=",value:!1}]},{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,id:"title",value:null,required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0647\u0646\u0627...",minLength:0,maxLength:100},{type:"boolean",icon:"sicon-toggle-off",label:"\u062F\u0645\u062C \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642",description:null,id:"merge_with_top_component",format:"switch",required:!1,value:!1,selected:!1},{type:"static",format:"description",id:"static-desc",value:"<small >* \u0625\u0632\u0627\u062D\u0629 \u0643\u0627\u0645\u0644 \u0627\u0644\u0639\u0646\u0635\u0631 \u0648\u0645\u062D\u062A\u0648\u064A\u0627\u062A\u0647 \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642\u060C \u0648\u062C\u0639\u0644\u0647\u0645\u0627 \u064A\u0638\u0647\u0631\u0627\u0646 \u0643\u0639\u0646\u0635\u0631 \u0648\u0627\u062D\u062F \u0645\u062A\u0646\u0627\u0633\u0642\u060C \u064A\u0643\u0648\u0646 \u0630\u0627 \u0641\u0627\u0626\u062F\u0629 \u0641\u064A \u062D\u0627\u0644\u0629 \u0643\u0627\u0646 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0633\u0627\u0628\u0642 \u0647\u0648 (\u0635\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u062D\u0633\u0646\u0629). </small>"},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0623\u0633\u0647\u0645 \u0627\u0644\u062A\u062D\u0631\u0643",description:null,id:"show_controls",format:"switch",required:!1,value:!0,selected:!0},{type:"boolean",icon:"sicon-toggle-off",label:"\u0639\u0631\u0636 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",description:"\u064A\u0645\u0643\u0646\u0643 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0628\u062F\u0644 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062E\u0627\u0635\u0629\u060C \u0645\u0639 \u0627\u0645\u0643\u0627\u0646\u064A\u0629 \u0639\u0631\u0636 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0645\u0639 \u0627\u0644\u0639\u0646\u0635\u0631",id:"show_cats",format:"switch",required:!1,value:!1,selected:!1},{id:"categories",type:"items",format:"dropdown-list",label:"\u062D\u062F\u062F \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A",labelHTML:null,icon:"sicon-keyboard_arrow_down",selected:[],options:[],source:"categories",multichoice:!0,searchable:!0,required:!1,conditions:[{id:"show_cats",operation:"=",value:!0}]},{id:"links",type:"collection",format:"collection",required:!0,minLength:3,maxLength:100,item_label:"\u0631\u0627\u0628\u0637",value:[{"links.icon":"sicon-packed-box","links.title":"\u0645\u0646\u062A\u062C \u062C\u0627\u0647\u0632","links.url__type":"offers_link"},{"links.icon":"sicon-fabric-swatch","links.title":"\u062E\u062F\u0645\u0629 \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628","links.url__type":"offers_link"},{"links.icon":"sicon-cake","links.title":"\u0623\u0643\u0644 \u0648\u0645\u0634\u0631\u0648\u0628\u0627\u062A","links.url__type":"offers_link"},{"links.icon":"sicon-game-controller-alt","links.title":"\u0645\u0646\u062A\u062C \u0631\u0642\u0645\u064A","links.url__type":"offers_link"},{"links.icon":"sicon-barcode-scan","links.title":"\u0628\u0637\u0627\u0642\u0629 \u0631\u0642\u0645\u064A\u0629","links.url__type":"offers_link"},{"links.icon":"sicon-inbox-full","links.title":"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A","links.url__type":"offers_link"},{"links.icon":"sicon-calendar-date","links.title":"\u062D\u062C\u0648\u0632\u0627\u062A","links.url__type":"offers_link"}],fields:[{type:"string",icon:"sicon-format-text-alt",label:"\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0631\u0627\u0628\u0637",id:"links.icon",value:"sicon-store2",required:!1,format:"icon",class:"form--inline",description:"\u062A\u0638\u0647\u0631 \u0639\u0646\u062F \u0639\u062F\u0645 \u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0631\u0629 \u0644\u0644\u0631\u0627\u0628\u0637"},{type:"string",icon:"sicon-image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0631\u0627\u0628\u0637",id:"links.image",value:null,required:!1,format:"image",placeholder:null,description:"\u062A\u0638\u0647\u0631 \u0628\u062F\u0644 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629 \u0648\u062A\u0645\u0644\u0623 \u0627\u0644\u062F\u0627\u0626\u0631\u0629. \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 200\xD7200 \u0628\u0643\u0633\u0644 (\u0635\u0648\u0631\u0629 \u0645\u0631\u0628\u0639\u0629)"},{type:"string",icon:"sicon-format-text-alt",multilanguage:!0,id:"links.title",value:null,required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0644\u0644\u0631\u0627\u0628\u0637 \u0647\u0646\u0627...",minLength:2,maxLength:80},{type:"items",icon:"sicon-link",label:"\u0627\u0644\u0631\u0627\u0628\u0637",id:"links.url",value:null,description:null,required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],conditions:[{id:"show_cats",operation:"=",value:!1}]}]},{key:"6a73e723-1357-43a3-ac70-de94a15280ef",title:{en:"Featured products",ar:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0645\u064A\u0632\u0629"},icon:"sicon-list-play",path:"home.featured-products",image:"https://cdn.salla.network/images/themes/legacy-blocks/products_without_special_product.png",fields:[{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"}]}],is_default:!1},{key:"5534e3c8-4c3c-480c-b547-d2f74d50f39e",title:{en:"Special offer + products",ar:"\u0639\u0631\u0636 \u062E\u0627\u0635 + \u0645\u0646\u062A\u062C\u0627\u062A"},icon:"sicon-discount-calculator",path:"home.featured-products-special-offer",image:"https://cdn.salla.network/images/themes/legacy-blocks/special_offer_with_products.png",fields:[{id:"main_product_title",icon:"sicon-type-square",type:"string",label:"\u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0631\u0626\u064A\u0633\u064A",value:"",format:"text",required:!0,maxLength:100,minLength:1,description:"",placeholder:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",multilanguage:!0},{id:"main_product",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0645\u0646\u062A\u062C \u0639\u0644\u064A\u0647 \u0639\u0631\u0636 \u062A\u062E\u0641\u064A\u0636",format:"dropdown-list",source:"products",options:[],selected:[],searchable:!0,description:"\u0641\u064A \u062D\u0627\u0644 \u0625\u062E\u062A\u064A\u0627\u0631 \u0645\u0646\u062A\u062C\u060C \u0633\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0628\u0634\u0643\u0644 \u0628\u0627\u0631\u0632 \u0648\u0628\u062C\u0648\u0627\u0631\u0647 \u0628\u0637\u0627\u0642\u0627\u062A \u0644\u0623\u0631\u0628\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A"},{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"}]}],is_default:!1},{key:"88cd8243-20fb-43df-be65-6a8bee601ea8",title:{en:"Featured product + products",ar:"\u0645\u0646\u062A\u062C \u0645\u0645\u064A\u0632 + \u0645\u0646\u062A\u062C\u0627\u062A"},icon:"sicon-star2",path:"home.featured-products-special-product",image:"https://cdn.salla.network/images/themes/legacy-blocks/products_with_special_product.png",fields:[{id:"static-desc",type:"static",format:"description",value:`
\u064A\u0641\u0636\u0644 \u0625\u0636\u0627\u0641\u0629 \u0645\u062C\u0645\u0648\u0639\u062A\u0627\u0646 (\u062A\u0628\u0648\u064A\u0628\u0627\u0646) \u0645\u0646 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0639\u0631\u0636 \u0647\u0630\u0647
`},{id:"items",type:"collection",format:"collection",label:"\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",required:!0,minLength:1,maxLength:4,item_label:"\u062A\u0628\u0648\u064A\u0628 ",description:"\u064A\u0645\u0643\u0646 \u0625\u0636\u0627\u0641\u0629 \u0639\u062F\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0639\u0644\u0649 \u0634\u0643\u0644 \u0645\u062C\u0645\u0648\u0639\u0627\u062A (\u062A\u0628\u0648\u064A\u0628\u0627\u062A)\u060C \u0648\u064A\u0645\u0643\u0646 \u0644\u0644\u0632\u0627\u0626\u0631 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0639\u0646 \u0637\u0631\u064A\u0642 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0633\u0645\u0627\u0621 \u0627\u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A",value:[{"items.name":"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","items.type":"latest_products","items.category":"","items.chosen_products":null,"items.special_product":null}],fields:[{id:"items.name",icon:"sicon-type-square",type:"string",label:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",value:"",format:"text",required:!0,maxLength:40,minLength:1,description:"",placeholder:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628",multilanguage:!0},{id:"items.type",icon:"sicon-t-shirt",type:"items",label:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646:",format:"dropdown-list",source:"Manual",options:[{key:"category",label:"\u062A\u0635\u0646\u064A\u0641",value:"category"},{key:"most_sales",label:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627",value:"most_sales"},{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"},{key:"chosen_products",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629",value:"chosen_products"},{key:"top_rated_products",label:"\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627",value:"top_rated_products"},{key:"tag",label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",value:"tag"}],required:!0,selected:[{key:"latest_products",label:"\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",value:"latest_products"}],description:""},{id:"items.chosen_products",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629",format:"dropdown-list",source:"products",options:[],selected:[],maxLength:6,conditions:[{id:"items.type",operation:"=",value:"chosen_products",value_index:".",collection_id:"items"}],searchable:!0,description:"",multichoice:!0},{id:"items.category",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0627\u0644\u062A\u0635\u0646\u064A\u0641",format:"dropdown-list",source:"categories",options:[],selected:[],conditions:[{id:"items.type",operation:"=",value:"category",value_index:".",collection_id:"items"}],searchable:!0,description:""},{id:"items.tag",icon:"sicon-tag",type:"items",label:"\u0627\u0644\u0648\u0633\u0645",format:"dropdown-list",source:"products_tags",options:[],required:!0,selected:[],conditions:[{id:"items.type",operation:"=",value:"tag",value_index:".",collection_id:"items"}],searchable:!0,description:"\u0627\u062E\u062A\u0631 \u0648\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0639\u0631\u0636\u0647\u0627"},{id:"items.special_product",icon:"sicon-keyboard_arrow_down",type:"items",label:"\u0645\u0646\u062A\u062C \u0645\u0645\u064A\u0632",format:"dropdown-list",source:"products",options:[],selected:[],searchable:!0,description:"\u0641\u064A \u062D\u0627\u0644 \u0625\u062E\u062A\u064A\u0627\u0631 \u0645\u0646\u062A\u062C\u060C \u0633\u064A\u062A\u0645 \u0639\u0631\u0636\u0647 \u0628\u0634\u0643\u0644 \u0628\u0627\u0631\u0632 \u0648\u0628\u062C\u0648\u0627\u0631\u0647 \u0628\u0637\u0627\u0642\u0627\u062A \u0644\u062B\u0644\u0627\u062B\u0629 \u0645\u0646\u062A\u062C\u0627\u062A"}]}],is_default:!1},{key:"9a758d20-2ce4-4782-91fe-c04466464588",title:{en:"Animated products with a background",ar:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062A\u062D\u0631\u0643\u0629 \u0645\u0639 \u062E\u0644\u0641\u064A\u0629"},icon:"sicon-list-play",path:"home.slider-products-with-header",image:"https://cdn.salla.network/images/themes/raed/preview-images/slider-products-with-bg.png?v=1.1",fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/slider-products-with-bg.png?v=1.1'></div>"},{type:"string",icon:"sicon-image",value:"https://cdn.salla.sa/form-builder/D7bG3pgSit43TheOejBOZV7LIfG1y1Cj0hWLmgIh.jpg",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062E\u0644\u0641\u064A\u0629",id:"background",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 1233\xD7500 \u0628\u0643\u0633\u0644",settings:{height:580,width:1400}},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"title",value:null,required:!1,format:"text",description:null,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:"80"},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u062A\u0648\u0636\u064A\u062D\u064A",multilanguage:!0,id:"description",value:null,description:null,format:"textarea",required:!1,placeholder:"\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0648\u0635\u0641 \u0644\u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0647\u0646\u0627...",minLength:0,maxLength:"256"},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0645\u0646\u062A\u062C\u0627\u062A",id:"products",format:"dropdown-list",description:null,selected:[],options:[],required:!0,multichoice:!0,source:"products",searchable:!0,maxLength:8,minLength:1,value:[]},{type:"items",icon:"sicon-link",label:"\u0631\u0627\u0628\u0637 \u0639\u0631\u0636 \u0627\u0644\u0643\u0644",id:"display_all_url",value:[],description:"\u0639\u0646\u062F \u0625\u062E\u062A\u064A\u0627\u0631 \u0631\u0627\u0628\u0637 \u0641\u0627\u0631\u063A \u0633\u064A\u062A\u0645 \u0625\u062E\u0641\u0627\u0621 \u0632\u0631 '\u0639\u0631\u0636 \u0627\u0644\u0643\u0644'",required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],is_default:!1},{key:"b89edc4a-ce0b-468f-8323-2da48147bb32",title:{en:"Enhanced square images",ar:"\u0635\u0648\u0631 \u0645\u0631\u0628\u0639\u0629 (\u0645\u062D\u0633\u0646\u0629)"},icon:"sicon-image",path:"home.enhanced-square-banners",image:"https://cdn.salla.network/images/themes/raed/preview-images/square-images.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/square-images.png?v=1.1'></div>"},{type:"static",format:"description",id:"banners-note",value:"<div style='background-color:#f5f5f5;border-radius:8px;padding:12px 16px;margin-bottom:16px;color:#333;font-size:14px;line-height:1.6;direction:inherit;text-align:inherit;'><strong style='color:#e53e3e;'>\u062A\u0646\u0628\u064A\u0647:</strong> \u064A\u062A\u0645 \u0627\u0642\u062A\u0635\u0627\u0635 \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 \u0627\u0644\u0623\u0637\u0631\u0627\u0641 \u0644\u062A\u0646\u0627\u0633\u0628 \u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0627\u062A\u060C \u0644\u0630\u0627 \u064A\u064F\u0631\u062C\u0649 \u0645\u0631\u0627\u0639\u0627\u0629 \u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0627\u0644\u0645\u0642\u062A\u0635\u0651\u0629 \u0637\u0648\u0644\u0627\u064B \u0648\u0639\u0631\u0636\u0627\u064B \u0639\u0646\u062F \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u062A\u0638\u0647\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629 \u0642\u062F\u0631 \u0627\u0644\u0625\u0645\u0643\u0627\u0646.</div>"},{id:"banners",type:"collection",format:"collection",required:!0,minLength:1,maxLength:5,label:"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0635\u0648\u0631",item_label:"\u0635\u0648\u0631\u0629",value:[{"banners.image":"https://cdn.salla.sa/mQgZlG/pzOCEw10wCfXeVSpKnL0Ifd1O9ZkTfnZ17RkE14R.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"},{"banners.image":"https://cdn.salla.sa/mQgZlG/lkyDjYwvWJNmAQoGnLALLcUkm66rCCDbTyVlSGdH.jpg","banners.url":null,"banners.title":"\u062A\u0635\u0641\u0651\u064E\u062D \u062D\u0633\u0628 \u0627\u0644\u062A\u0635\u0646\u064A\u0641","banners.description":"\u0633\u0647\u0650\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u064F\u0642 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0646\u062A\u062C\u0627\u062A\u0643"}],fields:[{type:"string",icon:"sicon-image",value:null,label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0646\u0631",id:"banners.image",format:"image",required:!0,placeholder:null,description:"* \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 640\xD7427 \u0628\u0643\u0633\u0644",settings:{height:427,width:640}},{type:"items",icon:"sicon-link",label:"\u0627\u0644\u0631\u0627\u0628\u0637",id:"banners.url",value:null,description:null,required:!1,format:"variable-list",searchable:!0,source:"custom",sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0639 \u0648\u0633\u0645",key:"products_tags",value:"products_tags"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0645\u0627\u0631\u0643\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",key:"brands",value:"brands"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0645\u0642\u0627\u0644\u0629",key:"blog_articles",value:"blog_articles"},{label:"\u062A\u0635\u0646\u064A\u0641 \u0636\u0645\u0646 \u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_categories",value:"blog_categories"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",key:"brands_link",value:"brands_link"},{label:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",key:"blog_link",value:"blog_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",label:"\u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"banners.title",value:null,required:!1,format:"text",description:"\u0646\u0635 \u064A\u062A\u0645 \u0625\u0636\u0627\u0641\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0646\u0645\u0637 \u062E\u0637 \u0643\u0628\u064A\u0631",placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0646\u0635 \u0647\u0646\u0627...",hide:!1,minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0646\u0635 \u062A\u0648\u0636\u064A\u062D\u064A",multilanguage:!0,id:"banners.description",value:null,description:"\u0646\u0635 \u064A\u062A\u0645 \u0625\u0636\u0627\u0641\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062E\u0637 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",format:"textarea",required:!1,placeholder:"Your text here",minLength:0,maxLength:255}]}]},{key:"25f6cf26-a53f-4954-9b32-739b311b32c7",title:{en:"Brands",ar:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},icon:"sicon-award-ribbon",path:"home.brands",image:"https://cdn.salla.network/images/themes/raed/preview-images/brands.png?v=1.1",fields:[{type:"static",format:"description",id:"with-bg",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/brands.png?v=1.1'></div>"},{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,id:"title",required:!1,format:"text",description:null,placeholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0647\u0646\u0627...",minLength:0,maxLength:200,value:"\u062A\u0635\u0641\u062D \u0645\u0646 \u062E\u0644\u0627\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},{type:"items",icon:"sicon-keyboard_arrow_down",label:"\u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",id:"brands",format:"dropdown-list",description:null,selected:[],options:[],required:!0,multichoice:!0,searchable:!0,source:"brands"}],is_default:!1},{key:"541cc423-90c7-4230-8a33-a0342cfde4ad",title:{en:"Custom testimonials",ar:"\u0622\u0631\u0627\u0621 \u0639\u0645\u0644\u0627\u0621 \u0645\u062E\u0635\u0635\u0629"},icon:"sicon-chat-bubbles",path:"home.custom-testimonials",image:"https://cdn.salla.network/images/themes/raed/preview-images/custom-testimonials.png?v=1.1",is_default:!1,fields:[{type:"static",format:"description",id:"static-desc",value:"<div ><img class='w-full' src='https://cdn.salla.network/images/themes/raed/preview-images/custom-testimonials.png?v=1.1'></div>"},{id:"items",key:"0473eb46-c7f5-44c5-bd6f-b1fe716a5e64",type:"collection",format:"collection",label:"\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",description:null,labelHTML:null,item_label:"\u0627\u0644\u062A\u0642\u064A\u064A\u0645",icon:"sicon-list-add",value:[{"items.name":"\u0646\u062F\u0649 \u0627\u0644\u062D\u0633\u064A\u0646\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_female.png","items.stars":5,"items.text":"\u0648\u0635\u0644\u062A\u0646\u064A \u0627\u0644\u064A\u0648\u0645  \u0648\u0637\u0644\u0639\u062A \u062C\u0645\u064A\u0644\u0629 \u0645\u062A\u062D\u0645\u0633\u0629 \u0623\u062C\u0631\u0628\u0647\u0627 \u2764\uFE0F"},{"items.name":"\u062E\u0627\u0644\u062F \u0627\u0644\u0623\u062D\u0645\u062F","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0627\u0634\u062A\u0631\u064A\u062A \u0645\u0646 \u0647\u0646\u0627 \u0644\u0639\u064A\u0627\u0644\u064A \u0648\u0635\u0631\u0627\u062D\u0629 \u0634\u0626 \u0644\u0627 \u064A\u0639\u0644\u0649 \u0639\u0644\u064A\u0647 \u{1F44F}"},{"items.name":"\u062E\u0627\u0644\u062F \u0627\u0644\u0645\u0633\u0639\u0648\u062F\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0631\u0647\u064A\u0628\u064A\u0646 \u064A\u0641\u0643\u0648\u0646 \u0623\u0632\u0645\u0629. \u{1F44C}"},{"items.name":"\u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0627\u0644\u064A\u0627\u0645\u064A","items.avatar":"https://cdn.assets.salla.network/prod/stores/themes/default/assets/images/avatar_male.png","items.stars":5,"items.text":"\u0623\u062D\u0628 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u062C\u0631 \u0648\u062A\u0639\u0627\u0645\u0644\u0647\u0645 \u0627\u0644\u0631\u0627\u0642\u064A \u0645\u0639 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u2764\uFE0F"}],fields:[{id:"items.name",key:"04e34d04-d1c3-4b75-b1d6-4e5b4ed22623",type:"string",format:"text",label:"\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644",description:null,labelHTML:null,placeholder:"\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644",icon:"sicon-format-text-alt",value:null,multilanguage:!1,required:!1},{id:"items.avatar",key:"9ae4a6cc-7d20-4ae9-8bc0-33b2452502ca",type:"string",format:"image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0639\u0645\u064A\u0644",description:"\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0635\u0648\u0631\u0629 \u0647\u0648 68*68 \u0628\u0643\u0633\u0644",labelHTML:null,placeholder:"e.g. https://hostname.com/image.png",icon:"sicon-image",value:null,required:!0},{id:"items.stars",type:"number",format:"integer",label:"\u0639\u062F\u062F \u0627\u0644\u0646\u062C\u0648\u0645",description:null,key:"f0caf793-88f8-4178-b1cc-a7ace5c09ff6",labelHTML:"\u0645\u0646 1 \u0625\u0644\u0649 5",placeholder:"\u0627\u0644\u0642\u064A\u0645\u0629",icon:"sicon-pencil-ruler",value:5,required:!1,minimum:1,maximum:5},{id:"items.text",key:"0d474cc4-39f6-4495-8e24-a8eb10d4bbab",type:"string",format:"textarea",label:"\u0646\u0635 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",description:null,labelHTML:null,placeholder:"\u0646\u0635 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",icon:"sicon-format-text-alt",value:null,multilanguage:!0,required:!1}],required:!1,minLength:1,maxLength:30}]},{key:"f3372a16-2ec0-4345-b03f-867f443f628e",title:{en:"Blog",ar:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629"},icon:"sicon-journal-pencil",path:"home.blog",fields:[{type:"string",icon:"sicon-format-text-alt",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",multilanguage:!0,id:"title",value:"\u0627\u0644\u0645\u062F\u0648\u0646\u0629",required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0623\u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0626\u0647.",placeholder:"\u0645\u062B\u0627\u0644: \u0627\u0644\u0645\u062F\u0648\u0646\u0629",minLength:0,maxLength:100},{type:"string",icon:"sicon-typography",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",multilanguage:!0,id:"description",value:null,required:!1,format:"text",description:"\u064A\u0638\u0647\u0631 \u0623\u0633\u0641\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0628\u062E\u0637 \u0623\u0635\u063A\u0631. \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0625\u062E\u0641\u0627\u0626\u0647.",placeholder:"\u0645\u062B\u0627\u0644: \u062A\u0635\u0641\u062D \u0623\u062D\u062F\u062B \u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u062F\u0648\u0646\u0629",minLength:0,maxLength:200},{type:"string",icon:"sicon-color-palette",label:"\u0644\u0648\u0646 \u0627\u0644\u062E\u0644\u0641\u064A\u0629",id:"background_color",format:"color",required:!1,value:"#f9fafb",description:"\u0644\u0648\u0646 \u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0639\u0646\u0635\u0631 \u062E\u0644\u0641 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A. \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0627\u0644\u0641\u0627\u062A\u062D \u0647\u0648 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A."},{type:"items",icon:"sicon-journal-pencil",label:"\u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u062F\u0648\u0646\u0629",id:"posts",format:"dropdown-list",description:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0639\u0646\u0635\u0631\u060C \u0648\u062A\u064F\u0639\u0631\u0636 \u0644\u0643\u0644 \u0645\u0642\u0627\u0644\u0629 \u0635\u0648\u0631\u062A\u0647\u0627 \u0648\u0639\u0646\u0648\u0627\u0646\u0647\u0627 \u0648\u0646\u0628\u0630\u0629 \u0639\u0646\u0647\u0627 \u0648\u062A\u0627\u0631\u064A\u062E \u0646\u0634\u0631\u0647\u0627 \u0648\u0643\u0627\u062A\u0628\u0647\u0627.",selected:[],options:[],required:!0,multichoice:!0,source:"blog_articles",searchable:!0,minLength:1,maxLength:10}],is_default:!1},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f16",title:{ar:"GIRLHOOD \xB7 \u0634\u0631\u064A\u0637 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A",en:"GIRLHOOD \xB7 Trust strip"},icon:"sicon-layout-grid",path:"home.gh-trust",is_default:!0,fields:[{type:"collection",id:"items",label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0664 \u0623\u0639\u0645\u062F\u0629)",format:"collection",required:!1,minLength:0,maxLength:6,item_label:"\u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A (\u0664 \u0623\u0639\u0645\u062F\u0629)",fields:[{type:"string",icon:"sicon-format-text-alt",id:"items.icon",label:"\u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629: shipping \u0623\u0648 exchange \u0623\u0648 quality \u0623\u0648 support \u0623\u0648 cashback \u0623\u0648 gift",multilanguage:!0,format:"text",required:!1,value:"shipping",maxLength:20},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"items.text",label:"\u0627\u0644\u0648\u0635\u0641",multilanguage:!0,format:"text",required:!1,value:null,maxLength:80}],value:[{"items.icon":"shipping","items.title":"\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A","items.text":"\u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1"},{"items.icon":"exchange","items.title":"\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0633\u0647\u0644","items.text":"\u062E\u0644\u0627\u0644 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645"},{"items.icon":"cashback","items.title":"\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A","items.text":"\u0639\u0644\u0649 \u0637\u0644\u0628\u0643 \u0627\u0644\u062C\u0627\u064A"},{"items.icon":"support","items.title":"\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621","items.text":"\u0639\u0628\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f17",title:{ar:"GIRLHOOD \xB7 \u062A\u0635\u0641\u062D\u064A \u062D\u0633\u0628 \u0627\u0644\u0642\u0645\u0627\u0634",en:"GIRLHOOD \xB7 Fabrics"},icon:"sicon-layers",path:"home.gh-fabrics",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0635\u0641\u062D\u064A \u062D\u0633\u0628 \u0627\u0644\u0642\u0645\u0627\u0634",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u062E\u0627\u0645\u0627\u062A \u0628\u0625\u062D\u0633\u0627\u0633 \u0645\u062E\u062A\u0644\u0641\u2026 \u0634\u0648\u0641\u064A \u0648\u0634 \u064A\u0646\u0627\u0633\u0628\u0643",maxLength:120},{type:"collection",id:"items",label:"\u0627\u0644\u0623\u0642\u0645\u0634\u0629 (\u0635\u0648\u0631\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 + \u0627\u0633\u0645\u061B \u0628\u0644\u0627 \u0631\u0627\u0628\u0637 \u064A\u0641\u062A\u062D \u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645)",format:"collection",required:!1,minLength:0,maxLength:12,item_label:"\u0627\u0644\u0623\u0642\u0645\u0634\u0629 (\u0635\u0648\u0631\u0629 \u062F\u0627\u0626\u0631\u064A\u0629 + \u0627\u0633\u0645)",fields:[{type:"string",icon:"sicon-image",id:"items.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0627\u0644\u0627\u0633\u0645",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"items.url",label:"\u0627\u0644\u0631\u0627\u0628\u0637",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}],value:[{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/lace.jpg","items.title":"\u062F\u0627\u0646\u062A\u064A\u0644"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/satin.jpg","items.title":"\u0633\u0627\u062A\u0627\u0646"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/crepe.jpg","items.title":"\u0643\u0631\u064A\u0628"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/embroidery.jpg","items.title":"\u062A\u0637\u0631\u064A\u0632"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/marble.jpg","items.title":"\u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/fabrics/silver-dots.jpg","items.title":"\u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f18",title:{ar:"GIRLHOOD \xB7 \u0628\u0646\u0631 \u0628\u0646\u0635",en:"GIRLHOOD \xB7 Banner with text"},icon:"sicon-image",path:"home.gh-banner-text",is_default:!1,fields:[{type:"string",icon:"sicon-image",id:"image",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"image_mobile",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u0648\u0627\u0644",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:220},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f19",title:{ar:"GIRLHOOD \xB7 \u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0645\u0642\u0627\u0633",en:"GIRLHOOD \xB7 Size calculator"},icon:"sicon-ruler",path:"home.gh-size-calc",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0628\u064A \u0637\u0648\u0644\u0643 \u0648\u0646\u0642\u062A\u0631\u062D \u0644\u0643 \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628",maxLength:120}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f20",title:{ar:"GIRLHOOD \xB7 \u0631\u064A\u0644\u0632",en:"GIRLHOOD \xB7 Reels"},icon:"sicon-video",path:"home.gh-reels",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"GIRLHOOD \u0631\u064A\u0644\u0632",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u0644\u0642\u0637\u0627\u062A \u0642\u0635\u064A\u0631\u0629 \u062A\u0639\u0643\u0633 \u062C\u0645\u0627\u0644 \u0639\u0628\u0627\u064A\u0627\u062A\u0646\u0627",maxLength:120},{type:"collection",id:"items",label:"\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A (\u0639\u0645\u0648\u062F\u064A\u0629 \u0669:\u0661\u0666) \u2014 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0631\u064A\u0644\u0632 \u0645\u0624\u0642\u062A\u0629 \u0645\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A\u061B \u0627\u0633\u062A\u0628\u062F\u0644\u0647\u0627 \u0628\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A\u0643",format:"collection",required:!1,minLength:0,maxLength:10,item_label:"\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A (\u0639\u0645\u0648\u062F\u064A\u0629)",fields:[{type:"string",icon:"sicon-link",id:"items.video",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 (mp4)",format:"url",required:!1,value:null,description:null},{type:"string",icon:"sicon-image",id:"items.poster",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"items.title",label:"\u0648\u0635\u0641 \u0642\u0635\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60}],value:[{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-1.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/reel-1.webp","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A \u0628\u0627\u0644\u062F\u0627\u0646\u062A\u064A\u0644"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-2.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/reel-2.webp","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0631\u062E\u0627\u0645 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0623\u0643\u0645\u0627\u0645 \u0627\u0644\u0631\u064A\u0634"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-3.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/reel-3.webp","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0648\u0634\u0627\u062D \u0627\u0644\u0631\u0645\u0627\u062F\u064A"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-4.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/reel-4.webp","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0643\u0633\u0631\u0629 \u0627\u0644\u0645\u0648\u0631\u0651\u062F\u0629"},{"items.video":"https://zaidaqapsa-stack.github.io/girlhood-media/reels/reel-5.mp4","items.poster":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/reel-5.webp","items.title":"\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0623\u0637\u0631\u0627\u0641 \u0627\u0644\u0643\u0631\u064A\u0645\u064A\u0629"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f21",title:{ar:"GIRLHOOD \xB7 \u0635\u0648\u0631\u0629 \u0648\u0646\u0635",en:"GIRLHOOD \xB7 Photo + text"},icon:"sicon-image",path:"home.gh-photo-text",is_default:!1,fields:[{type:"string",icon:"sicon-image",id:"image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-format-text-alt",id:"eyebrow",label:"\u0639\u0646\u0648\u0627\u0646 \u0635\u063A\u064A\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:300},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0648\u0644",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0648\u0644",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"string",icon:"sicon-format-text-alt",id:"button2_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631 \u0627\u0644\u062B\u0627\u0646\u064A",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button2_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u0627\u0644\u062B\u0627\u0646\u064A",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]},{type:"boolean",id:"reverse",label:"\u0639\u0643\u0633 \u0627\u0644\u062A\u0631\u062A\u064A\u0628 (\u0627\u0644\u0635\u0648\u0631\u0629 \u064A\u0633\u0627\u0631)",format:"switch",value:!1,selected:!1}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f22",title:{ar:"GIRLHOOD \xB7 \u0639\u0631\u0636 \u0628\u0639\u062F\u0651\u0627\u062F",en:"GIRLHOOD \xB7 Countdown offer"},icon:"sicon-alarm-clock",path:"home.gh-countdown",is_default:!1,fields:[{type:"string",icon:"sicon-format-text-alt",id:"badge",label:"\u0634\u0627\u0631\u0629 \u0635\u063A\u064A\u0631\u0629",multilanguage:!0,format:"text",required:!1,value:"\u0639\u0631\u0636 \u0644\u0645\u062F\u0629 \u0645\u062D\u062F\u0648\u062F\u0629",maxLength:30},{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:null,maxLength:60},{type:"string",icon:"sicon-format-text-alt",id:"text",label:"\u0627\u0644\u0646\u0635",multilanguage:!0,format:"textarea",required:!1,value:null,maxLength:160},{type:"string",icon:"sicon-format-text-alt",id:"end_at",label:"\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621 (\u0645\u062B\u0644 2026-12-31T23:59:00+03:00)",multilanguage:!0,format:"text",required:!1,value:null,maxLength:40},{type:"string",icon:"sicon-format-text-alt",id:"button_text",label:"\u0646\u0635 \u0627\u0644\u0632\u0631",multilanguage:!0,format:"text",required:!1,value:null,maxLength:30},{type:"items",icon:"sicon-link",id:"button_url",label:"\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631",format:"variable-list",source:"custom",searchable:!0,required:!1,value:[],sources:[{label:"\u0645\u0646\u062A\u062C",key:"products",value:"products"},{label:"\u062A\u0635\u0646\u064A\u0641",key:"categories",value:"categories"},{label:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",key:"pages",value:"pages"},{label:"\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A",key:"offers_link",value:"offers_link"},{label:"\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A",key:"custom",value:"custom"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f23",title:{ar:"GIRLHOOD \xB7 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645",en:"GIRLHOOD \xB7 Instagram grid"},icon:"sicon-image",path:"home.gh-instagram",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0634\u0641\u064A \u0623\u062D\u062F\u062B \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0627\u062A",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"subtitle",label:"\u0646\u0635 \u0641\u0631\u0639\u064A",multilanguage:!0,format:"text",required:!1,value:"\u062A\u0627\u0628\u0639\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645",maxLength:80},{type:"string",icon:"sicon-link",id:"profile_url",label:"\u0631\u0627\u0628\u0637 \u062D\u0633\u0627\u0628 \u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645",format:"url",required:!1,value:"https://www.instagram.com/girlhoodksa",description:"\u0631\u0627\u0628\u0637 \u062D\u0633\u0627\u0628\u0643 \u0628\u0627\u0646\u0633\u062A\u063A\u0631\u0627\u0645 (\u064A\u0638\u0647\u0631 @\u0627\u0644\u0627\u0633\u0645 \u062A\u062D\u062A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0635\u0648\u0631 \u062D\u0633\u0627\u0628\u0643)."},{type:"collection",id:"items",label:"\u0627\u0644\u0635\u0648\u0631 (\u0666 \u0623\u0648 \u0669) \u2014 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0635\u0648\u0631 \u0645\u0646\u062A\u062C\u0627\u062A\u0646\u0627\u061B \u0627\u0633\u062A\u0628\u062F\u0644\u0647\u0627 \u0628\u0644\u0642\u0637\u0627\u062A \u062D\u0633\u0627\u0628\u0643",format:"collection",required:!1,minLength:0,maxLength:9,item_label:"\u0627\u0644\u0635\u0648\u0631 (\u0666 \u0623\u0648 \u0669)",fields:[{type:"string",icon:"sicon-image",id:"items.image",label:"\u0627\u0644\u0635\u0648\u0631\u0629",format:"image",required:!1,value:null,description:null},{type:"string",icon:"sicon-link",id:"items.url",label:"\u0631\u0627\u0628\u0637 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",format:"url",required:!1,value:null,description:null}],value:[{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/01.webp"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/02.webp"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/05.webp"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/06.webp"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/07.webp"},{"items.image":"https://zaidaqapsa-stack.github.io/girlhood-media/opt/09b.webp"}]}]},{key:"a1f0c2d4-1b7e-4c63-9d10-5e2a7b9c0f24",title:{ar:"GIRLHOOD \xB7 \u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C",en:"GIRLHOOD \xB7 Search by product number"},icon:"sicon-search",path:"home.gh-product-search",is_default:!0,fields:[{type:"string",icon:"sicon-format-text-alt",id:"title",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C",maxLength:80},{type:"string",icon:"sicon-format-text-alt",id:"placeholder",label:"\u0646\u0635 \u0627\u0644\u062D\u0642\u0644",multilanguage:!0,format:"text",required:!1,value:"\u0627\u0643\u062A\u0628\u064A \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062B\u0644 GH-VL-09",maxLength:60}]}],support_url:"https://girlhood.sa",description:{ar:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0643\u0628\u064A\u0631\u0629 \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u064A\u0627 \u0644\u062F\u0639\u0645 \u062A\u062C\u0627\u0631\u062A\u0643 \u0648\u062A\u0642\u062F\u064A\u0645 \u062A\u062C\u0631\u0628\u0629 \u062A\u0633\u0648\u0642 \u0645\u062B\u064A\u0631\u0629 \u0644\u0639\u0645\u0644\u0627\u0626\u0643",en:"A wide range of features to support your business and provide an exciting shopping experience for your customers"}};var ka=F(Ft());var f0=F(Ft(),1),z_="https://zaidaqapsa-stack.github.io/girlhood-media",E_=/^\/(media|reels|photos|banners|fabrics|categories)\//;function T_(t){return E_.test(t)?z_+t:t}function pd(t){return typeof t=="string"?T_(t):Array.isArray(t)?t.map(pd):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([e,a])=>[e,pd(a)])):t}function Te(t){return(0,f0.useMemo)(()=>pd(t),[t])}var b0=F(_t()),O_={"/fitting-room":"#gh-fitting","/atelier":"#gh-atelier","/studio":"#gh-studio"},h0=t=>{let e=String(t||"/").replace(/^\/(ar|en)(?=\/)/,"");return O_[e]||e},re=({to:t,children:e,...a})=>(0,b0.jsx)("a",{href:h0(t),...a,children:e}),Zs=()=>t=>location.assign(h0(t)),Hi=()=>({theme:{settings:{gh_quick_view:!1,...window.GH_SETTINGS||{}}}}),Sa=()=>({format:t=>{var e,a;return`${Number((a=(e=t&&t.amount)!=null?e:t)!=null?a:0).toLocaleString("ar-SA",{maximumFractionDigits:2})} \u20C1`}}),M_={"gh.showcase.choose":"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0648\u0623\u0636\u064A\u0641\u064A","gh.showcase.details":"\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0642\u0637\u0639\u0629","gh.showcase.zoom":"\u062A\u0643\u0628\u064A\u0631"},g0=()=>({t:(t,e)=>M_[t]||(typeof e=="string"?e:t)}),dd=()=>null,Vs="gh:quickview";var m0=()=>window.salla,A_=({source:t="latest",sourceValue:e,perPage:a=24}={})=>({queryKey:["gh-list",t,e!=null?e:null,a],queryFn:async()=>{let i=Array.isArray(e)?e.length>0:!!e;return{items:(await m0().product.fetch({source:i?t:"latest",...i?{source_value:e}:{},limit:Math.min(a,30)})).data||[]}}}),q_=t=>({queryKey:["gh-detail",String(t)],queryFn:async()=>(await m0().product.getDetails(t,["images","options"])).data}),ea={queries:{list:A_,detail:q_}};var Oe=F(_t()),y0=(0,ka.memo)(function({data:e}){var u;let a=Te(e),i=(0,ka.useRef)(null),l=a.video_desktop||"https://zaidaqapsa-stack.github.io/girlhood-media/opt/hero-desktop.mp4",n=a.video_mobile||"https://zaidaqapsa-stack.github.io/girlhood-media/opt/hero-mobile.mp4",r=a.poster_desktop||"https://zaidaqapsa-stack.github.io/girlhood-media/opt/poster-desktop.webp",o=a.poster_mobile||"https://zaidaqapsa-stack.github.io/girlhood-media/opt/poster-mobile.webp",s=(u=a.title)!=null?u:"\u0645\u0646 \u0628\u0646\u0627\u062A\u2026 \u0644\u0628\u0646\u0627\u062A",[c,f]=(0,ka.useState)(null),b=(0,ka.useRef)(!1);return(0,ka.useEffect)(()=>{if(b.current=window.matchMedia("(prefers-reduced-motion: reduce)").matches,b.current)return;let d=window.matchMedia("(max-width: 767px)"),_=()=>f(d.matches?n:l);return _(),d.addEventListener("change",_),()=>d.removeEventListener("change",_)},[l,n]),(0,ka.useEffect)(()=>{let d=i.current;!d||!c||(d.load(),d.play().catch(()=>{}))},[c]),(0,Oe.jsx)("section",{className:"gh-hero","aria-label":s,"data-testid":"gh-hero",children:(0,Oe.jsxs)("div",{className:"gh-hero__frame",children:[(0,Oe.jsxs)("picture",{className:"gh-hero__fallback",children:[(0,Oe.jsx)("source",{media:"(max-width: 767px)",srcSet:o}),(0,Oe.jsx)("img",{src:r,alt:"",decoding:"async",fetchPriority:"high"})]}),c&&(0,Oe.jsx)("video",{ref:i,className:"gh-hero__video",src:c,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"auto",poster:r,"aria-hidden":"true"}),(0,Oe.jsx)("div",{className:"gh-hero__veil"}),(0,Oe.jsxs)("div",{className:"gh-hero__copy",children:[a.eyebrow&&(0,Oe.jsx)("p",{className:"gh-hero__eyebrow",children:a.eyebrow}),(0,Oe.jsx)("h2",{className:"gh-hero__title",children:s}),a.subtitle&&(0,Oe.jsx)("p",{className:"gh-hero__sub",children:a.subtitle}),a.button_text&&a.button_url&&(0,Oe.jsx)(re,{to:a.button_url,className:"gh-btn gh-btn--light",children:a.button_text})]})]})})});var za=F(Ft());function v0(t){let e=typeof t=="string"?Number(t.trim()):t;return typeof e=="number"&&Number.isInteger(e)&&e>0?e:void 0}var Ct=F(_t()),D_="1539213511",C_=6,_0=(0,za.memo)(function({data:e}){var z,M,A,N,B,zt,V,Mt,tt;let{format:a}=Sa(),i=Zs(),{theme:l}=Hi(),n=l==null?void 0:l.settings,r=(z=/\/?p?(\d{6,})/.exec((n==null?void 0:n.gh_studio_product_url)||D_))==null?void 0:z[1],o=(A=v0((M=e.limit)!=null?M:12))!=null?A:12,s=(B=(N=e.products)==null?void 0:N.source)!=null?B:"latest",{data:c}=Ge(ea.queries.list({source:s,sourceValue:(zt=e.products)==null?void 0:zt.source_value,perPage:o+1})),f=((V=c==null?void 0:c.items)!=null?V:[]).filter(G=>{var J;return String(G.id)!==r&&((J=G.image)==null?void 0:J.url)}).slice(0,o),[b,u]=(0,za.useState)(null),d=f.some(G=>String(G.id)===b)?b:f.length?String(f[Math.min(1,f.length-1)].id):null,_=(0,za.useRef)(null),x=(0,za.useRef)(null),O=(0,za.useRef)(!1);if((0,za.useEffect)(()=>{let G=_.current,J=G==null?void 0:G.querySelector('[data-active="true"]');if(!G||!J||typeof G.scrollBy!="function")return;let At=window.setTimeout(()=>{let ye=J.getBoundingClientRect(),Ht=G.getBoundingClientRect();G.scrollBy({left:ye.left+ye.width/2-(Ht.left+Ht.width/2),behavior:"smooth"})},320);return()=>window.clearTimeout(At)},[d]),!f.length)return null;let h=G=>{u(G)},p=G=>{let J=f.findIndex(At=>String(At.id)===d);h(String(f[(J+G+f.length)%f.length].id))},m=(G,J)=>{(n==null?void 0:n.gh_quick_view)===!1?i(J):document.dispatchEvent(new CustomEvent(Vs,{detail:{id:G}}))},y=G=>{O.current=!1,!(G.pointerType!=="mouse"||!_.current)&&(x.current={x:G.clientX,left:_.current.scrollLeft,moved:!1})},v=G=>{let J=x.current;if(!J||!_.current)return;let At=G.clientX-J.x;Math.abs(At)>C_&&(J.moved=!0),J.moved&&(_.current.scrollLeft=J.left-At)},T=()=>{var G;O.current=!!((G=x.current)!=null&&G.moved),x.current=null};return(0,Ct.jsxs)("section",{className:"gh-rack","data-testid":"gh-rack",children:[(0,Ct.jsxs)("header",{className:"gh-rack__head container",children:[(0,Ct.jsx)("h2",{children:(Mt=e.title)!=null?Mt:"\u0623\u062D\u062F\u062B \u0627\u0644\u0642\u0637\u0639 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0651\u0627\u0642\u0629"}),(0,Ct.jsx)("p",{children:(tt=e.subtitle)!=null?tt:"\u0627\u0633\u062D\u0628\u064A \u064A\u0645\u064A\u0646 \u0648\u064A\u0633\u0627\u0631\u060C \u0648\u0627\u0636\u063A\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629"})]}),(0,Ct.jsxs)("div",{className:"gh-rack__wrap",children:[(0,Ct.jsx)("button",{type:"button",className:"gh-rack__arrow gh-rack__arrow--prev",onClick:()=>p(-1),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",children:"\u203A"}),(0,Ct.jsx)("div",{className:"gh-rack__rail",ref:_,onPointerDown:y,onPointerMove:v,onPointerUp:T,onPointerLeave:T,children:(0,Ct.jsx)("div",{className:"gh-rack__track",children:f.map(G=>{var Kt,ce;let J=String(G.id),At=J===d,Ht=!!G.is_on_sale&&(Kt=G.sale_price)!=null?Kt:G.price;return(0,Ct.jsxs)("button",{type:"button",className:"gh-rack__item","data-active":At,"aria-label":At?`${G.name} \u2014 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0642\u0627\u0633`:G.name,onClick:()=>{O.current||(At?m(J,G.url):h(J))},children:[(0,Ct.jsx)("svg",{className:"gh-rack__hanger",viewBox:"0 0 60 34","aria-hidden":"true",children:(0,Ct.jsx)("path",{d:"M30 14 C30 9 37 10 36 5 C35 0 25 1 25 6 M30 14 L4 30 Q2 33 6 33 L54 33 Q58 33 56 30 Z",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,Ct.jsx)("span",{className:"gh-rack__piece",children:(0,Ct.jsx)("img",{src:(ce=G.image)==null?void 0:ce.url,alt:"",loading:"lazy",draggable:!1})}),(0,Ct.jsx)("span",{className:"gh-rack__tag",children:a(Ht!=null?Ht:0)}),(0,Ct.jsxs)("span",{className:"gh-rack__info",children:[(0,Ct.jsx)("strong",{children:G.name}),(0,Ct.jsx)("em",{children:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633"})]})]},J)})})}),(0,Ct.jsx)("button",{type:"button",className:"gh-rack__arrow gh-rack__arrow--next",onClick:()=>p(1),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",children:"\u2039"})]}),e.display_all_url&&(0,Ct.jsx)("p",{className:"gh-rack__all",children:(0,Ct.jsx)(re,{to:e.display_all_url,className:"gh-btn gh-btn--ghost",children:"\u0639\u0631\u0636 \u0627\u0644\u0643\u0644"})})]})});var x0=F(Ft());var sa=F(_t()),N_=["https://zaidaqapsa-stack.github.io/girlhood-media/opt/09.webp","https://zaidaqapsa-stack.github.io/girlhood-media/opt/09b.webp","https://zaidaqapsa-stack.github.io/girlhood-media/opt/09c.webp"],w0=(0,x0.memo)(function({data:e}){var l,n,r,o;let a=Te(e),i=((l=a.images)!=null&&l.length?a.images:N_).slice(0,3);return(0,sa.jsx)("section",{className:"gh-studio-band","data-testid":"gh-studio-band",children:(0,sa.jsxs)("div",{className:"container gh-studio-band__inner",children:[(0,sa.jsxs)("div",{className:"gh-studio-band__copy",children:[(0,sa.jsx)("p",{className:"gh-eyebrow",children:(n=a.eyebrow)!=null?n:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD"}),(0,sa.jsx)("h2",{children:(r=a.title)!=null?r:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627"}),(0,sa.jsx)("p",{children:(o=a.text)!=null?o:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0623\u0631\u0633\u0644\u064A \u0637\u0644\u0628\u0643 \u2014 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u062A\u0647."}),a.button_text&&(0,sa.jsx)(re,{to:a.button_url||"/studio",className:"gh-btn gh-btn--solid",children:a.button_text})]}),(0,sa.jsx)("div",{className:"gh-studio-band__photos",children:i.map((s,c)=>(0,sa.jsx)("img",{src:s,alt:"",loading:"lazy",decoding:"async"},`${s}-${c}`))})]})})});var Ut=F(Ft());var Gi=[[150,155,"\u0665\u0662"],[156,160,"\u0665\u0664"],[161,165,"\u0665\u0666"],[166,170,"\u0665\u0668"]],Ks=Gi[0][0],Fs=Gi[Gi.length-1][1],R_=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function Nn(t){let e=Math.round(Number(R_(t.trim())));if(!t.trim()||!Number.isFinite(e))return{state:"empty"};let a=Gi.find(([i,l])=>e>=i&&e<=l);return a?{state:"hit",height:e,size:a[2],from:a[0],to:a[1]}:{state:"out",height:e}}var S0=F(Ft(),1),Jr=F(_t(),1),L_="\u20C1";function U_(){return(0,Jr.jsx)("i",{className:"sicon-sar gh-sar",role:"img","aria-label":"\u0631\u064A\u0627\u0644"})}function vl(t){let e=t.split(L_);return e.length===1?t:e.map((a,i)=>(0,Jr.jsxs)(S0.Fragment,{children:[a,i<e.length-1&&(0,Jr.jsx)(U_,{})]},i))}var E=F(_t()),Js=t=>typeof t=="string"&&t.trim()!=="";function $s({to:t,children:e,kind:a="solid"}){return Js(t)?(0,E.jsx)(re,{to:t,className:`gh-btn gh-btn--${a}`,children:e}):null}function $r({eyebrow:t,title:e,subtitle:a,light:i}){return!e&&!a&&!t?null:(0,E.jsxs)("header",{className:`gh-sec-head${i?" gh-sec-head--light":""}`,children:[t&&(0,E.jsx)("p",{className:"gh-eyebrow",children:t}),e&&(0,E.jsx)("h2",{children:e}),a&&(0,E.jsx)("p",{className:"gh-sec-head__sub",children:a})]})}var k0={shipping:(0,E.jsx)("path",{d:"M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4z"}),exchange:(0,E.jsx)("path",{d:"M4 9a8 8 0 0114-3l2 2M20 5v4h-4M20 15a8 8 0 01-14 3l-2-2M4 19v-4h4"}),quality:(0,E.jsx)("path",{d:"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4"}),support:(0,E.jsx)("path",{d:"M4 13v-1a8 8 0 0116 0v1M4 13a2 2 0 002 2h1v-4H6a2 2 0 00-2 2zm16 0a2 2 0 01-2 2h-1v-4h1a2 2 0 012 2zM17 17c0 2-2 3-5 3"}),cashback:(0,E.jsx)("path",{d:"M6 18L18 6M8 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm8 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"}),gift:(0,E.jsx)("path",{d:"M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C10 3 6 4 8 7M12 7c2-4 6-3 4 0"})},z0=(0,Ut.memo)(function({data:e}){var l;let i=((l=Te(e).items)!=null?l:[]).filter(n=>n.title);return i.length?(0,E.jsx)("section",{className:"gh-trust","data-testid":"gh-trust",children:(0,E.jsx)("div",{className:"container gh-trust__grid",children:i.map((n,r)=>{var o,s;return(0,E.jsxs)("div",{className:"gh-trust__item",children:[(0,E.jsx)("svg",{viewBox:"0 0 24 24",width:"30",height:"30",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(s=k0[(o=n.icon)!=null?o:""])!=null?s:k0.quality}),(0,E.jsx)("h3",{children:n.title}),n.text&&(0,E.jsx)("p",{children:vl(n.text)})]},r)})})}):null}),E0=(0,Ut.memo)(function({data:e}){var r;let a=Te(e),i=((r=a.items)!=null?r:[]).filter(o=>o.image&&o.title),l=(0,Ut.useRef)(null);if(!i.length)return null;let n=o=>{var s;return(s=l.current)==null?void 0:s.scrollBy({left:o*l.current.clientWidth*.7,behavior:"smooth"})};return(0,E.jsx)("section",{className:"gh-fabrics","data-testid":"gh-fabrics",children:(0,E.jsxs)("div",{className:"container",children:[(0,E.jsx)($r,{title:a.title,subtitle:a.subtitle}),(0,E.jsxs)("div",{className:"gh-fabrics__wrap",children:[(0,E.jsx)("button",{type:"button",className:"gh-arrow gh-arrow--prev","aria-label":"\u0627\u0644\u0633\u0627\u0628\u0642",onClick:()=>n(-1),children:"\u203A"}),(0,E.jsx)("div",{className:"gh-fabrics__rail",ref:l,children:i.map((o,s)=>{var f;let c=(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("img",{src:o.image,alt:"",loading:"lazy",decoding:"async"}),(0,E.jsx)("span",{children:o.title})]});return(0,E.jsx)(re,{to:Js(o.url)?o.url:`/search?q=${encodeURIComponent((f=o.title)!=null?f:"")}`,className:"gh-fabric",children:c},s)})}),(0,E.jsx)("button",{type:"button",className:"gh-arrow gh-arrow--next","aria-label":"\u0627\u0644\u062A\u0627\u0644\u064A",onClick:()=>n(1),children:"\u2039"})]})]})})}),V4=(0,Ut.memo)(function({data:e}){let a=Te(e);if(!a.title&&!a.image)return null;let i=a.image_mobile||a.image;return(0,E.jsxs)("section",{className:"gh-bannertext","data-testid":"gh-banner-text",children:[a.image&&(0,E.jsxs)("picture",{children:[i&&(0,E.jsx)("source",{media:"(max-width: 767px)",srcSet:i}),(0,E.jsx)("img",{src:a.image,alt:"",loading:"lazy",decoding:"async"})]}),(0,E.jsx)("div",{className:"gh-bannertext__veil"}),(0,E.jsxs)("div",{className:"gh-bannertext__copy",children:[a.eyebrow&&(0,E.jsx)("p",{className:"gh-eyebrow",children:a.eyebrow}),a.title&&(0,E.jsx)("h2",{children:a.title}),a.text&&(0,E.jsx)("p",{children:a.text}),a.button_text&&(0,E.jsx)($s,{to:a.button_url,kind:"light",children:a.button_text})]})]})}),T0=(0,Ut.memo)(function({data:e}){var c,f;let a=Te(e),[i,l]=(0,Ut.useState)(""),[n,r]=(0,Ut.useState)(""),o=Nn(n),s=b=>{b.preventDefault(),r(i)};return(0,E.jsx)("section",{className:"gh-sizecalc","data-testid":"gh-size-calc",children:(0,E.jsxs)("div",{className:"container",children:[(0,E.jsx)($r,{light:!0,title:(c=a.title)!=null?c:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A",subtitle:(f=a.subtitle)!=null?f:"\u0627\u0643\u062A\u0628\u064A \u0637\u0648\u0644\u0643 \u0648\u0646\u0642\u062A\u0631\u062D \u0644\u0643 \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628"}),(0,E.jsxs)("form",{className:"gh-sizecalc__card",onSubmit:s,children:[(0,E.jsxs)("div",{className:"gh-sizecalc__row",children:[(0,E.jsx)("label",{htmlFor:"gh-home-height",className:"sr-only",children:"\u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0646\u062A\u064A\u0645\u062A\u0631"}),(0,E.jsx)("input",{id:"gh-home-height",inputMode:"numeric",value:i,onChange:b=>l(b.target.value),placeholder:"\u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0645"}),(0,E.jsx)("button",{type:"submit",className:"gh-btn gh-btn--solid",children:"\u0627\u062D\u0633\u0628\u064A \u0627\u0644\u0645\u0642\u0627\u0633"})]}),(0,E.jsxs)("p",{className:"gh-sizecalc__hint",children:["\u0645\u0642\u0627\u0633\u0627\u062A\u0646\u0627 \u062A\u063A\u0637\u064A \u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u0645\u0646 ",Ks," \u0625\u0644\u0649 ",Fs," \u0633\u0645."]}),(0,E.jsx)("p",{className:"gh-sizecalc__hint",children:(0,E.jsx)(re,{to:"/fitting-room",children:"\u0623\u0648 \u062C\u0631\u0651\u0628\u064A \u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633 \u2190"})}),o.state==="hit"&&(0,E.jsxs)("div",{className:"gh-sizecalc__result",role:"status",children:[(0,E.jsxs)("strong",{children:["\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0643: ",o.size]}),(0,E.jsxs)("span",{children:["\u0644\u0644\u0623\u0637\u0648\u0627\u0644 ",o.from,"\u2013",o.to," \u0633\u0645"]}),(0,E.jsx)("button",{type:"button",onClick:()=>{r(""),l("")},children:"\u0627\u062D\u0633\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629"})]}),o.state==="out"&&(0,E.jsxs)("div",{className:"gh-sizecalc__result",role:"status",children:[(0,E.jsx)("strong",{children:"\u0637\u0648\u0644\u0643 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644"}),(0,E.jsx)("span",{children:"\u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0648\u0646\u0633\u0627\u0639\u062F\u0643 \u0628\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0642\u0627\u0633."})]})]})]})})}),O0=(0,Ut.memo)(function({data:e}){var r;let a=Te(e),i=((r=a.items)!=null?r:[]).filter(o=>o.video&&o.poster),[l,n]=(0,Ut.useState)(null);return(0,Ut.useEffect)(()=>{if(!l)return;let o=s=>s.key==="Escape"&&n(null);return document.addEventListener("keydown",o),()=>document.removeEventListener("keydown",o)},[l]),i.length?(0,E.jsxs)("section",{className:"gh-reels","data-testid":"gh-reels",children:[(0,E.jsx)("div",{className:"container",children:(0,E.jsx)($r,{title:a.title,subtitle:a.subtitle})}),(0,E.jsx)("div",{className:"gh-reels__rail",children:i.map((o,s)=>(0,E.jsxs)("button",{type:"button",className:"gh-reel",onClick:()=>{var c;return n((c=o.video)!=null?c:null)},"aria-label":o.title||"\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648",children:[(0,E.jsx)("img",{src:o.poster,alt:"",loading:"lazy",decoding:"async"}),(0,E.jsx)("i",{"aria-hidden":"true",children:"\u25B6"})]},s))}),l&&(0,E.jsxs)("div",{className:"gh-lightbox",role:"dialog","aria-modal":"true",onClick:()=>n(null),children:[(0,E.jsx)("button",{type:"button",className:"gh-lightbox__close","aria-label":"\u0625\u063A\u0644\u0627\u0642",onClick:()=>n(null),children:"\xD7"}),(0,E.jsx)("video",{src:l,controls:!0,autoPlay:!0,playsInline:!0,onClick:o=>o.stopPropagation()})]})]}):null}),K4=(0,Ut.memo)(function({data:e}){let a=Te(e);return!a.image&&!a.title?null:(0,E.jsxs)("section",{className:`gh-phototext${a.reverse?" gh-phototext--reverse":""}`,"data-testid":"gh-photo-text",children:[(0,E.jsxs)("div",{className:"gh-phototext__copy",children:[a.eyebrow&&(0,E.jsx)("p",{className:"gh-eyebrow",children:a.eyebrow}),a.title&&(0,E.jsx)("h2",{children:a.title}),a.text&&(0,E.jsx)("p",{children:a.text}),(0,E.jsxs)("div",{className:"gh-phototext__actions",children:[a.button_text&&(0,E.jsx)($s,{to:a.button_url,children:a.button_text}),a.button2_text&&(0,E.jsx)($s,{to:a.button2_url,kind:"ghost",children:a.button2_text})]})]}),a.image&&(0,E.jsx)("div",{className:"gh-phototext__media",children:(0,E.jsx)("img",{src:a.image,alt:"",loading:"lazy",decoding:"async"})})]})}),H_=t=>String(t).padStart(2,"0"),F4=(0,Ut.memo)(function({data:e}){let a=Te(e),i=a.end_at?new Date(a.end_at).getTime():NaN,[l,n]=(0,Ut.useState)(null);if((0,Ut.useEffect)(()=>{if(!Number.isFinite(i))return;let s=()=>n(i-Date.now());s();let c=setInterval(s,1e3);return()=>clearInterval(c)},[i]),!Number.isFinite(i)||l===null||l<=0||!a.title)return null;let r=Math.floor(l/1e3),o=[["\u064A\u0648\u0645",Math.floor(r/86400)],["\u0633\u0627\u0639\u0629",Math.floor(r%86400/3600)],["\u062F\u0642\u064A\u0642\u0629",Math.floor(r%3600/60)],["\u062B\u0627\u0646\u064A\u0629",r%60]];return(0,E.jsx)("section",{className:"gh-countdown","data-testid":"gh-countdown",children:(0,E.jsxs)("div",{className:"container",children:[a.badge&&(0,E.jsx)("span",{className:"gh-countdown__badge",children:a.badge}),(0,E.jsx)("h2",{children:a.title}),a.text&&(0,E.jsx)("p",{children:a.text}),(0,E.jsx)("div",{className:"gh-countdown__timer","aria-label":"\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A",children:o.map(([s,c])=>(0,E.jsxs)("div",{children:[(0,E.jsx)("b",{children:H_(c)}),(0,E.jsx)("small",{children:s})]},s))}),a.button_text&&(0,E.jsx)($s,{to:a.button_url,kind:"light",children:a.button_text})]})})}),M0=(0,Ut.memo)(function({data:e}){var n;let a=Te(e),i=((n=a.items)!=null?n:[]).filter(r=>r.image);if(!i.length)return null;let l=Js(a.profile_url)?a.profile_url.replace(/[?#].*$/,"").replace(/\/+$/,"").split("/").pop():"";return(0,E.jsxs)("section",{className:"gh-insta","data-testid":"gh-instagram",children:[(0,E.jsxs)("div",{className:"container",children:[(0,E.jsx)($r,{title:a.title,subtitle:a.subtitle}),l&&(0,E.jsx)("p",{className:"gh-insta__handle",children:(0,E.jsxs)("a",{dir:"ltr",href:a.profile_url,target:"_blank",rel:"noopener noreferrer",children:["@",l]})})]}),(0,E.jsx)("div",{className:"gh-insta__grid",children:i.map((r,o)=>{var c;let s=(0,E.jsx)("img",{src:r.image,alt:"",loading:"lazy",decoding:"async"});return Js((c=r.url)!=null?c:a.profile_url)?(0,E.jsx)("a",{href:r.url||a.profile_url,target:"_blank",rel:"noopener noreferrer",children:s},o):(0,E.jsx)("div",{children:s},o)})})]})}),J4=(0,Ut.memo)(function({data:e}){var o,s;let a=Te(e),i=Zs(),[l,n]=(0,Ut.useState)(""),r=c=>{c.preventDefault(),l.trim()&&i(`/search?q=${encodeURIComponent(l.trim())}`)};return(0,E.jsx)("section",{className:"gh-psearch","data-testid":"gh-product-search",children:(0,E.jsxs)("div",{className:"container",children:[(0,E.jsx)($r,{light:!0,title:(o=a.title)!=null?o:"\u0627\u0644\u0628\u062D\u062B \u0628\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,E.jsxs)("form",{className:"gh-psearch__form",onSubmit:r,role:"search",children:[(0,E.jsx)("input",{value:l,onChange:c=>n(c.target.value),placeholder:(s=a.placeholder)!=null?s:"\u0627\u0643\u062A\u0628\u064A \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062B\u0644 GH-VL-09","aria-label":"\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,E.jsx)("button",{type:"submit","aria-label":"\u0628\u062D\u062B",children:"\u2315"})]})]})})});var oe=F(Ft());var X={black:{name:"\u0623\u0633\u0648\u062F",hex:"#1c1a22"},navy:{name:"\u0643\u062D\u0644\u064A",hex:"#26335a"},olive:{name:"\u0632\u064A\u062A\u064A",hex:"#454d3a"},brown:{name:"\u0628\u0646\u064A",hex:"#5a4034"},grey:{name:"\u0631\u0645\u0627\u062F\u064A",hex:"#7b7882"},cream:{name:"\u0643\u0631\u064A\u0645\u064A",hex:"#e8dcc6"},plum:{name:"\u0639\u0646\u0627\u0628\u064A",hex:"#5b2a47"},rose:{name:"\u0648\u0631\u062F\u064A",hex:"#e7b5c0"},sand:{name:"\u0631\u0645\u0644\u064A",hex:"#cdb89a"}},G_=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");function A0(t,e,a,i){let n=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cbc6eb"/><stop offset="1" stop-color="#fffec0"/></linearGradient></defs>
    <rect width="600" height="800" fill="url(#g)"/>
    <circle cx="300" cy="105" r="42" fill="#e9c9a8"/>
    ${t==="abaya"?`<path d="M300 150 C 250 160 215 200 205 260 L 150 560 C 145 640 160 700 170 760 L 430 760 C 440 700 455 640 450 560 L 395 260 C 385 200 350 160 300 150 Z" fill="${e.hex}"/>
         <path d="M215 250 L 120 520 C 112 548 140 556 150 530 L 235 330 Z M385 250 L 480 520 C 488 548 460 556 450 530 L 365 330 Z" fill="${e.hex}" opacity=".92"/>
         ${i?'<path d="M300 170 L 300 750" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><circle cx="300" cy="300" r="6" fill="#fff" fill-opacity=".5"/><circle cx="300" cy="380" r="6" fill="#fff" fill-opacity=".5"/>':""}`:`<path d="M300 140 C 220 140 170 210 175 320 C 180 440 215 560 240 700 L 360 700 C 385 560 420 440 425 320 C 430 210 380 140 300 140 Z" fill="${e.hex}"/>
         ${i?'<path d="M185 330 C 250 380 350 380 415 330" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/>':""}`}
    <text x="300" y="60" font-family="Tajawal,Arial,sans-serif" font-size="30" font-weight="700" fill="#664d8f" text-anchor="middle">${G_(a)}</text>
  </svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}function Xt(t,e,a,i,l,n){let r=i.flatMap(o=>[{url:A0(e,o,a,0),alt:o.name},{url:A0(e,o,a,1),alt:`${o.name} - \u062A\u0641\u0627\u0635\u064A\u0644`}]);return{id:`demo-${t}`,name:a,url:"#",kind:e,image:{url:r[0].url,alt:a},images:r,options:[{type:"color",name:"\u0627\u0644\u0644\u0648\u0646",details:i.map((o,s)=>({name:o.name,color:o.hex,is_out:e==="abaya"&&t%7===0&&s===i.length-1}))}],is_on_sale:!!n,price:n!=null?n:l,sale_price:n,regular_price:n?l:void 0,status:"sale"}}var q0=[Xt(1,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0643\u064A\u064A",[X.navy,X.black,X.brown],299,259),Xt(2,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0631\u0645\u0627\u0644",[X.olive,X.sand],329),Xt(3,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0639\u0648\u062F",[X.brown,X.black],349),Xt(4,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0644\u064A\u0644",[X.navy,X.plum],289),Xt(5,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0627\u0644\u0638\u0641\u064A\u0631\u0629",[X.black,X.grey],369),Xt(6,"abaya","\u0639\u0628\u0627\u064A\u0629 \u063A\u064A\u0645",[X.grey,X.cream],309),Xt(7,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0648\u0631\u062F",[X.plum,X.rose,X.black],339,299),Xt(8,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0633\u062F\u0631",[X.olive,X.black],319),Xt(9,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0644\u0624\u0644\u0624",[X.cream,X.sand],359),Xt(10,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0646\u062F\u0649",[X.rose,X.grey],279),Xt(11,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0639\u0646\u0628\u0631",[X.brown,X.sand,X.black],389),Xt(12,"abaya","\u0639\u0628\u0627\u064A\u0629 \u0633\u062D\u0627\u0628",[X.navy,X.grey],269,239),Xt(13,"scarf","\u0637\u0631\u062D\u0629 \u0634\u064A\u0641\u0648\u0646",[X.cream,X.rose,X.black],79),Xt(14,"scarf","\u0637\u0631\u062D\u0629 \u062D\u0631\u064A\u0631",[X.sand,X.plum],129,99),Xt(15,"scarf","\u0637\u0631\u062D\u0629 \u062C\u064A\u0631\u0633\u064A",[X.black,X.grey,X.navy],59),Xt(16,"scarf","\u0637\u0631\u062D\u0629 \u0643\u062A\u0627\u0646",[X.cream,X.olive],89),Xt(17,"scarf","\u0637\u0631\u062D\u0629 \u0644\u0627\u0641\u0646\u062F\u0631",[X.rose,X.grey],69),Xt(18,"scarf","\u0637\u0631\u062D\u0629 \u0645\u0637\u0631\u0651\u0632\u0629",[X.black,X.cream],149),Xt(19,"scarf","\u0637\u0631\u062D\u0629 \u0633\u0627\u062A\u0627\u0646",[X.plum,X.navy,X.sand],119),Xt(20,"scarf","\u0637\u0631\u062D\u0629 \u0642\u0637\u0646",[X.grey,X.brown],55)];var Y=F(_t()),B_=/^#[0-9a-f]{3,8}$/i;function j_(t){var a,i;let e=(a=t==null?void 0:t.options)==null?void 0:a.find(l=>l.type==="color");return((i=e==null?void 0:e.details)!=null?i:[]).map(l=>{var n;return{name:(n=l.name)!=null?n:"",hex:l.color&&B_.test(l.color)?l.color:"#cccccc",out:!!l.is_out}})}function Q_(t){var e,a,i;return(e=t==null?void 0:t.images)!=null&&e.length?t.images:(a=t==null?void 0:t.image)!=null&&a.url?[{url:t.image.url,alt:(i=t.image.alt)!=null?i:""}]:[]}var Y_="1539213511",fd="50% 36%",hd=(0,oe.memo)(function({data:e}){var Be,je,D,j,Gt,aa,Bi,Ia,Qe;let{t:a}=g0(),{format:i}=Sa(),l=!1,{data:n}=Ge({...ea.queries.list({source:(je=(Be=e.products)==null?void 0:Be.source)!=null?je:"latest",sourceValue:(D=e.products)==null?void 0:D.source_value,perPage:12}),enabled:!l}),[r,o]=(0,oe.useState)("all"),s=(0,oe.useMemo)(()=>{var H;return l?q0:((H=n==null?void 0:n.items)!=null?H:[]).filter(ut=>String(ut.id)!==Y_)},[l,n]),c=(0,oe.useMemo)(()=>l&&r!=="all"?s.filter(H=>H.kind===r):s,[s,l,r]),[f,b]=(0,oe.useState)(0),[u,d]=(0,oe.useState)(null),[_,x]=(0,oe.useState)(0),[O,h]=(0,oe.useState)("look"),[p,m]=(0,oe.useState)(fd),y=O==="detail",v=(0,oe.useRef)(null),T=c[f],{data:z}=Ge({...ea.queries.detail(String((j=T==null?void 0:T.id)!=null?j:"")),enabled:!l&&!!(T!=null&&T.id)}),M=l?T:z!=null?z:T;if((0,oe.useEffect)(()=>{d(null),x(0),h("look"),m(fd)},[f,r]),(0,oe.useEffect)(()=>{b(0)},[r]),!c.length||!T)return null;let A=Q_(M),N=j_(M),B=u!==null?(Gt=N[u])==null?void 0:Gt.name:"",zt=B?A.find(H=>H.alt&&H.alt.startsWith(B)):void 0,V=(Qe=(Bi=(aa=zt!=null?zt:A[_])!=null?aa:A[0])==null?void 0:Bi.url)!=null?Qe:(Ia=T.image)==null?void 0:Ia.url,Mt=Array.from({length:Math.min(6,c.length-1)},(H,ut)=>{let k=(f+1+ut)%c.length;return{p:c[k],i:k}}),tt=Math.ceil(Mt.length/2),G=Mt.slice(0,tt),J=Mt.slice(tt),At=!!(M!=null&&M.status)&&M.status!=="sale",ye=H=>{var ut,k,w;return H.is_on_sale?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("strong",{children:i((ut=H.sale_price)!=null?ut:0)}),(0,Y.jsx)("del",{children:i((k=H.regular_price)!=null?k:0)})]}):(0,Y.jsx)("strong",{children:i((w=H.price)!=null?w:0)})},Ht=H=>b((H+c.length)%c.length),Kt=H=>{if(!y||!v.current)return;let ut=v.current.getBoundingClientRect(),k="touches"in H?H.touches[0]:H;m(`${(k.clientX-ut.left)/ut.width*100}% ${(k.clientY-ut.top)/ut.height*100}%`)},ce=H=>{var ut;return(0,Y.jsxs)("button",{type:"button",className:"gh-sc__card",onClick:()=>Ht(H.i),"aria-label":H.p.name,children:[(0,Y.jsxs)("span",{className:"gh-sc__card-img",children:[(0,Y.jsx)("img",{src:(ut=H.p.image)==null?void 0:ut.url,alt:H.p.name,loading:"lazy"}),(0,Y.jsx)("span",{className:"gh-sc__try","aria-hidden":"true",children:"\u062C\u0631\u0651\u0628\u064A\u0647\u0627"})]}),(0,Y.jsx)("span",{className:"gh-sc__card-name",children:H.p.name}),(0,Y.jsx)("span",{className:"gh-sc__card-price",children:ye(H.p)})]},H.p.id)},ve=[{id:"all",label:a("gh.showcase.tab_all","\u0627\u0644\u0643\u0644")},{id:"abaya",label:a("gh.showcase.tab_abaya","\u0639\u0628\u0627\u064A\u0627\u062A")},{id:"scarf",label:a("gh.showcase.tab_scarf","\u0637\u0631\u062D")}];return(0,Y.jsxs)("div",{className:"gh-showcase container",children:[(e.title||l)&&(0,Y.jsxs)("div",{className:"gh-sc__head",children:[e.title&&(0,Y.jsx)("h2",{children:e.title}),e.subtitle&&(0,Y.jsx)("p",{children:e.subtitle}),l&&(0,Y.jsx)("div",{className:"gh-sc__tabs",role:"tablist",children:ve.map(H=>(0,Y.jsx)("button",{type:"button",role:"tab","aria-selected":r===H.id,className:r===H.id?"is-active":"",onClick:()=>o(H.id),children:H.label},H.id))})]}),(0,Y.jsx)("div",{className:"gh-sc__views",role:"group","aria-label":"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0639\u0631\u0636",children:[["look","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],["angles","\u0627\u0644\u0632\u0648\u0627\u064A\u0627"],["detail","\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"]].filter(([H])=>H!=="angles"||A.length>1).map(([H,ut])=>(0,Y.jsx)("button",{type:"button","aria-pressed":O===H,className:O===H?"is-active":"",onClick:()=>{h(H),m(fd),H==="angles"&&(d(null),x(k=>(k+1)%A.length))},children:ut},H))}),(0,Y.jsxs)("div",{className:"gh-sc__stage",children:[(0,Y.jsx)("div",{className:"gh-sc__rail gh-sc__rail--start",children:G.map(ce)}),(0,Y.jsxs)("div",{className:"gh-sc__center",children:[(0,Y.jsxs)("figure",{ref:v,className:`gh-sc__hero${y?" is-zoomed":""}`,onMouseMove:Kt,onTouchMove:Kt,children:[(0,Y.jsx)("img",{className:"gh-sc__main",src:V,alt:T.name,style:{transformOrigin:p}},V),(0,Y.jsx)("button",{type:"button",className:"gh-sc__zoom",onClick:()=>h(y?"look":"detail"),"aria-label":a("gh.showcase.zoom","Zoom"),"aria-pressed":y,children:(0,Y.jsx)("i",{className:"sicon-zoom-in"})}),c.length>1&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("button",{type:"button",className:"gh-sc__nav gh-sc__nav--prev",onClick:()=>Ht(f-1),"aria-label":"Previous",children:(0,Y.jsx)("i",{className:"sicon-keyboard_arrow_right"})}),(0,Y.jsx)("button",{type:"button",className:"gh-sc__nav gh-sc__nav--next",onClick:()=>Ht(f+1),"aria-label":"Next",children:(0,Y.jsx)("i",{className:"sicon-keyboard_arrow_left"})})]})]}),A.length>1&&O!=="detail"&&(0,Y.jsx)("div",{className:`gh-sc__thumbs${O==="angles"?" is-large":""}`,children:A.slice(0,6).map((H,ut)=>(0,Y.jsx)("button",{type:"button",className:ut===_&&!zt?"is-active":"",onClick:()=>{d(null),x(ut)},children:(0,Y.jsx)("img",{src:H.url,alt:"",loading:"lazy"})},`${H.url.slice(-24)}-${ut}`))}),(0,Y.jsxs)("div",{className:"gh-sc__bar",children:[(0,Y.jsxs)("div",{className:"gh-sc__meta",children:[(0,Y.jsx)(re,{to:l?"/":T.url,className:"gh-sc__name",children:T.name}),(0,Y.jsx)("div",{className:"gh-sc__price",children:ye(M!=null?M:T)})]}),N.length>0&&(0,Y.jsx)("div",{className:"gh-sc__swatches",children:N.map((H,ut)=>(0,Y.jsx)("button",{type:"button",title:H.name,"aria-label":H.name,className:`gh-sc__sw${ut===u?" is-active":""}${H.out?" is-out":""}`,style:{"--c":H.hex},onClick:()=>d(ut)},`${H.name}-${ut}`))}),(0,Y.jsx)("div",{className:"gh-sc__cta",children:(0,Y.jsx)(re,{to:l?"/":T.url,className:"gh-btn gh-btn--solid",children:At?a("gh.showcase.details","View details"):a("gh.showcase.choose","Choose size & add")})})]})]}),(0,Y.jsx)("div",{className:"gh-sc__rail gh-sc__rail--end",children:J.map(ce)})]})]})});var be=F(Ft());var Rn=Gi.map(([,,t])=>t),C0={height:160,shoulder:38,chest:92,waist:76,hips:100,heel:0},gd={height:[145,180],shoulder:[32,50],chest:[75,140],waist:[60,130],hips:[80,150]},N0=[{value:0,label:"\u0628\u062F\u0648\u0646 \u0643\u0639\u0628"},{value:3,label:"\u0643\u0639\u0628 \u0663 \u0633\u0645"},{value:7,label:"\u0643\u0639\u0628 \u0667 \u0633\u0645"}];function R0({height:t,heel:e}){let a=Nn(String(t+e));return a.state==="hit"?a.size:null}function L0(t,e){let a=Rn.indexOf(t),i=e?Rn.indexOf(e):-1;if(a<0||i<0)return{state:"unknown",steps:0,label:"\u0637\u0648\u0644\u0643 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644 \u2014 \u0646\u0623\u0643\u062F \u0627\u0644\u0645\u0642\u0627\u0633 \u0645\u0639\u0643"};let l=a-i;return l<0?{state:"short",steps:l,label:"\u0623\u0642\u0635\u0631 \u0645\u0646 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u2014 \u064A\u0628\u0627\u0646 \u0627\u0644\u062D\u0630\u0627\u0621 \u0623\u0643\u062B\u0631"}:l>0?{state:"long",steps:l,label:"\u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u2014 \u0645\u0645\u0643\u0646 \u062A\u0644\u0627\u0645\u0633 \u0627\u0644\u0623\u0631\u0636"}:{state:"fit",steps:l,label:"\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0637\u0648\u0644\u0643"}}var D0=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function U0(t,e){var i;return((i=D0(t).match(/\d+/g))!=null?i:[]).includes(D0(e))}function H0(t,e,a,i){return["\u0645\u0644\u062E\u0635 \u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633 \u2014 GIRLHOOD",...i?[`\u0627\u0644\u0642\u0637\u0639\u0629: ${i}`]:[],`\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u062E\u062A\u0627\u0631: ${e}${a?` (\u0627\u0644\u0645\u0642\u062A\u0631\u062D: ${a})`:" (\u0627\u0644\u0637\u0648\u0644 \u062E\u0627\u0631\u062C \u0627\u0644\u062C\u062F\u0648\u0644)"}`,`\u0627\u0644\u0637\u0648\u0644: ${t.height} \u0633\u0645${t.heel?` + \u0643\u0639\u0628 ${t.heel} \u0633\u0645`:""}`,`\u0639\u0631\u0636 \u0627\u0644\u0643\u062A\u0641: ${t.shoulder} \u0633\u0645 \xB7 \u0627\u0644\u0635\u062F\u0631: ${t.chest} \u0633\u0645 \xB7 \u0627\u0644\u062E\u0635\u0631: ${t.waist} \u0633\u0645 \xB7 \u0627\u0644\u0623\u0631\u062F\u0627\u0641: ${t.hips} \u0633\u0645`].join(`
`)}var X_={BR:[[.45,.19],[.57,.19],[.68,.26],[.67,.36],[.66,.47],[.59,.46],[.62,.55],[.66,.8],[.68,.955],[.52,.97],[.3,.96],[.32,.8],[.36,.55],[.39,.42],[.33,.4],[.22,.38],[.18,.34],[.2,.27],[.3,.29],[.38,.24]],GM:[[.43,.19],[.57,.19],[.65,.24],[.68,.38],[.73,.5],[.64,.52],[.66,.65],[.72,.885],[.55,.9],[.27,.885],[.33,.65],[.35,.52],[.26,.51],[.3,.36],[.36,.23]],SD:[[.42,.18],[.58,.18],[.65,.23],[.69,.35],[.6,.36],[.64,.5],[.68,.75],[.72,.915],[.55,.93],[.3,.915],[.33,.7],[.35,.53],[.27,.52],[.31,.38],[.35,.23]],NV:[[.43,.18],[.55,.17],[.66,.22],[.65,.36],[.58,.36],[.67,.62],[.74,.885],[.6,.93],[.27,.91],[.32,.7],[.33,.52],[.25,.51],[.31,.33],[.34,.23]],IV:[[.45,.17],[.55,.17],[.6,.24],[.62,.42],[.6,.6],[.63,.8],[.66,.925],[.5,.93],[.29,.905],[.3,.7],[.32,.5],[.29,.48],[.33,.33],[.38,.22]]},md=(t,e,a)=>(a=(a+1)%1,a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*(2/3-a)*6:t);function G0(t,e,a,i,l){let n=X_[e];if(!n||a.h===null)return;let r=document.createElement("canvas");r.width=i,r.height=l;let o=r.getContext("2d",{willReadFrequently:!0});o.filter="blur(2px)",o.beginPath(),n.forEach(([_,x],O)=>o[O?"lineTo":"moveTo"](_*i,x*l)),o.closePath(),o.fill();let s=o.getImageData(0,0,i,l).data,c=t.getImageData(0,0,i,l),f=c.data,b=a.h/360,u=a.l>1.2,d=u?.34:Math.min(.6,.52*a.s);for(let _=0;_<f.length;_+=4){if(!s[_+3])continue;let x=f[_],O=f[_+1],h=f[_+2],p=Math.max(x,O,h),m=Math.min(x,O,h),y=(p+m)/510;if(y>.27||x-h>22&&y>.09)continue;let v=Math.min(.75,(u?.46:.15)+y*1.25),T=v<.5?v*(1+d):v+d-v*d,z=2*v-T,M=s[_+3]/255*Math.min(1,(.27-y)/.07);f[_]=x+(md(z,T,b+1/3)*255-x)*M,f[_+1]=O+(md(z,T,b)*255-O)*M,f[_+2]=h+(md(z,T,b-1/3)*255-h)*M}t.putImageData(c,0,0)}var Zt=F(Ft());var R=F(_t()),Wr=[{id:"LV",name:"\u062F\u0627\u0646\u062A\u064A\u0644 \u0628\u0646\u0641\u0633\u062C\u064A",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/09.webp",recolor:!0},{id:"BR",name:"\u062A\u0637\u0631\u064A\u0632 \u0639\u0646\u0627\u0628\u064A",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/01.webp"},{id:"IV",name:"\u062D\u0648\u0627\u0641 \u0639\u0627\u062C\u064A\u0629",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/07.webp"},{id:"GM",name:"\u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A \u0628\u0631\u064A\u0634",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/03.webp"},{id:"SD",name:"\u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/05.webp"},{id:"NV",name:"\u0643\u062D\u0644\u064A \u0645\u0637\u0631\u0651\u0632",img:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/06.webp"}],Ws=[{id:"OR",name:"\u0627\u0644\u0623\u0635\u0644\u064A",sw:"#4b2f6e",h:null,s:1,l:1},{id:"BG",name:"\u0639\u0646\u0627\u0628\u064A",sw:"#6b2238",h:345,s:1.05,l:.95},{id:"EM",name:"\u0632\u0645\u0631\u062F\u064A",sw:"#1f6b68",h:176,s:.9,l:1},{id:"NB",name:"\u0643\u062D\u0644\u064A",sw:"#26335a",h:224,s:1,l:.9},{id:"OL",name:"\u0632\u064A\u062A\u064A",sw:"#5a6340",h:85,s:.6,l:1},{id:"RS",name:"\u0648\u0631\u062F\u064A",sw:"#b9738a",h:340,s:.85,l:1.45}],B0=[{id:"N",name:"\u0643\u0645 \u0639\u0627\u062F\u064A"},{id:"W",name:"\u0643\u0645 \u0648\u0627\u0633\u0639"},{id:"S",name:"\u0643\u0645 \u0636\u064A\u0651\u0642"}],Z_="\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0638\u0627\u0647\u0631 (\u0661\u0660\u0660 \u20C1) \u0631\u0645\u0632\u064A\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u064F\u062D\u062F\u064E\u0651\u062F \u0628\u0639\u062F \u0645\u0639\u0627\u064A\u0646\u0629 \u0637\u0644\u0628\u0643.",V_="https://girlhood.sa/\u0637\u0644\u0628-\u062A\u0635\u0645\u064A\u0645-\u062E\u0627\u0635-\u0627\u0633\u062A\u0648\u062F\u064A\u0648-girlhood/p1539213511",Is=480,Ps=640;function j0(t,e,a){t/=255,e/=255,a/=255;let i=Math.max(t,e,a),l=Math.min(t,e,a),n=0,r=0,o=(i+l)/2;if(i!==l){let s=i-l;r=o>.5?s/(2-i-l):s/(i+l),i===t?n=(e-a)/s+(e<a?6:0):i===e?n=(a-t)/s+2:n=(t-e)/s+4,n*=60}return[n,r,o]}function bd(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*(2/3-a)*6:t}function K_(t,e,a){if(t/=360,e===0)return[a*255,a*255,a*255];let i=a<.5?a*(1+e):a+e-a*e,l=2*a-i;return[bd(l,i,t+1/3)*255,bd(l,i,t)*255,bd(l,i,t-1/3)*255]}var _l=new Set(["text","textarea"]),Ea=t=>t.replace(/[ً-ْ\s]/g,"").replace(/ـ/g,"");function yd(t){return(t!=null?t:[]).map(e=>{var a,i;return{id:e.id,name:e.name,type:e.type,required:!!e.required,choices:(a=e.details)!=null&&a.length?e.details.map(l=>({id:l.id,name:l.name,price:Number(l.additional_price)||0,color:l.color||void 0})):((i=e.values)!=null?i:[]).map(l=>({id:l.id,name:l.name,price:Number(l.price)||0}))}})}function F_(t){let e=/^#?([0-9a-f]{6})$/i.exec(t!=null?t:"");if(!e)return null;let a=parseInt(e[1],16),[i,l]=j0(a>>16&255,a>>8&255,a&255);return l<.08?null:i}function Ir(t){var e,a,i;return(i=(e=/\/p(\d{6,})(?:[/?#]|$)/.exec(t!=null?t:""))==null?void 0:e[1])!=null?i:(a=/^p?(\d{6,})$/.exec(t!=null?t:""))==null?void 0:a[1]}function Q0(){var H,ut;let{theme:t}=Hi(),{format:e}=Sa(),a=((H=t==null?void 0:t.settings)==null?void 0:H.gh_studio_product_url)||V_,i=(ut=t==null?void 0:t.settings)==null?void 0:ut.gh_studio_price_note,l=(typeof i=="string"?i:Z_).trim(),n=Ir(a),{data:r,isError:o}=Ge({...ea.queries.detail(n!=null?n:""),enabled:!!n}),s=(0,Zt.useMemo)(()=>yd(r==null?void 0:r.options),[r]),c=s.find(k=>!_l.has(k.type)&&k.choices.some(w=>Wr.some(C=>Ea(C.name)===Ea(w.name)))),f=s.find(k=>k!==c&&!_l.has(k.type)&&(k.type==="color"||/لون|colou?r/i.test(k.name))),b=(0,Zt.useRef)(null),u=(0,Zt.useRef)({}),[d,_]=(0,Zt.useState)(Wr[0]),[x,O]=(0,Zt.useState)(Ws[0]),[h,p]=(0,Zt.useState)(B0[0]),[m,y]=(0,Zt.useState)(""),[v,T]=(0,Zt.useState)({}),[z,M]=(0,Zt.useState)({}),[A,N]=(0,Zt.useState)(!1),[B,zt]=(0,Zt.useState)(!1),[V,Mt]=(0,Zt.useState)("idle");(0,Zt.useEffect)(()=>{s.length&&T(k=>{let w={...k};for(let C of s)!_l.has(C.type)&&w[C.id]==null&&C.choices[0]&&(w[C.id]=C.choices[0].id);return w})},[s]);let tt=(k,w)=>{var C;if(T($=>({...$,[k.id]:w.id})),Mt("idle"),k===c){let $=Wr.find(nt=>Ea(nt.name)===Ea(w.name));$&&_($)}if(k===f){let $=Ws.find(pe=>Ea(pe.name)===Ea(w.name)),nt=F_(w.color);O($!=null?$:{id:String(w.id),name:w.name,sw:(C=w.color)!=null?C:"#999",h:nt,s:1,l:1})}},G=(0,Zt.useCallback)(()=>{let k=b.current,w=k==null?void 0:k.getContext("2d",{willReadFrequently:!0});if(!k||!w)return;let C=pe=>{if(w.drawImage(pe,0,0,Is,Ps),x.h!==null){if(!d.recolor){G0(w,d.id,x,Is,Ps);return}try{let Un=w.getImageData(0,0,Is,Ps),ji=Un.data;for(let Pa=0;Pa<ji.length;Pa+=4){let Qi=j0(ji[Pa],ji[Pa+1],ji[Pa+2]);if(Qi[0]>=245&&Qi[0]<=305&&Qi[1]>.14&&Qi[2]>.04&&Qi[2]<.8){let au=K_(x.h,Math.min(1,Qi[1]*x.s),Math.min(.92,Qi[2]*x.l));ji[Pa]=au[0],ji[Pa+1]=au[1],ji[Pa+2]=au[2]}}w.putImageData(Un,0,0)}catch{zt(!0)}}},$=u.current[d.img];if($)return C($);let nt=new Image;nt.crossOrigin="anonymous",nt.onload=()=>{u.current[d.img]=nt,C(nt)},nt.src=d.img},[d,x]);(0,Zt.useEffect)(G,[G]);let J=!!r&&s.length>0,At=!B,ye=x.name,Ht=`GH-${d.id}-${x.id}-${h.id}`,Kt=s.filter(k=>!_l.has(k.type)).map(k=>({g:k,c:k.choices.find(w=>w.id===v[k.id])})).filter(k=>!!k.c),ce=J?[`\u0631\u0645\u0632 \u0627\u0644\u062A\u0635\u0645\u064A\u0645: ${Ht}`,...Kt.map(({g:k,c:w})=>`${k.name}: ${w.name}`),`\u0627\u0644\u0643\u0645: ${h.name}`]:[`\u0631\u0645\u0632 \u0627\u0644\u062A\u0635\u0645\u064A\u0645: ${Ht}`,`\u0627\u0644\u0642\u0637\u0639\u0629: ${d.name}`,`\u0627\u0644\u0644\u0648\u0646: ${ye}`,`\u0627\u0644\u0643\u0645: ${h.name}`];m.trim()&&ce.push(`\u0645\u0644\u0627\u062D\u0638\u0627\u062A: ${m.trim()}`);let ve=`\u062A\u0635\u0645\u064A\u0645\u064A \u0645\u0646 \u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD
${ce.join(`
`)}`,Be=r&&Number(r.price)||0,je=Kt.reduce((k,{c:w})=>k+w.price,0),D=Be+je,j=(r==null?void 0:r.subtitle)||(r==null?void 0:r.promotion_title),Gt=s.some(k=>{var w;return k.required&&(_l.has(k.type)?!((w=z[k.id])!=null?w:"").trim()&&!/تفاصيل|ملاحظ|تصميم/.test(k.name):v[k.id]==null)}),aa=async()=>{var C,$;let k=(C=window.salla)==null?void 0:C.cart;if(!(k!=null&&k.addItem)||!n){window.location.href=a;return}let w={};for(let nt of s)if(_l.has(nt.type)){let pe=(($=z[nt.id])!=null?$:"").trim()||(/تفاصيل|ملاحظ|تصميم/.test(nt.name)?ce.join(" \xB7 "):"");pe&&(w[nt.id]=pe.slice(0,500))}else v[nt.id]!=null&&(w[nt.id]=v[nt.id]);Mt("busy");try{await k.addItem({id:Number(n),quantity:1,options:w,notes:ve}),Mt("done")}catch{Mt("error")}},Bi=async()=>{try{await navigator.clipboard.writeText(ve),N(!0),setTimeout(()=>N(!1),2e3)}catch{}},Ia=0,Qe=()=>{var k;return(k=["\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669","\u0661\u0660"][Ia++])!=null?k:String(Ia)};return(0,R.jsxs)("section",{className:"gh-studio container","data-testid":"gh-studio",children:[(0,R.jsx)(dd,{name:"studio:start"}),(0,R.jsxs)("header",{className:"gh-studio__head",children:[(0,R.jsx)("p",{className:"gh-eyebrow",children:"\u0627\u0633\u062A\u0648\u062F\u064A\u0648 GIRLHOOD"}),(0,R.jsx)("h1",{children:"\u0635\u0645\u0651\u0645\u064A\u0647\u0627 \u0643\u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u064A\u0646\u0647\u0627"})]}),(0,R.jsxs)("div",{className:"gh-studio__grid",children:[(0,R.jsxs)("div",{className:"gh-studio__stage",children:[(0,R.jsx)("canvas",{ref:b,width:Is,height:Ps,"aria-label":`\u0645\u0639\u0627\u064A\u0646\u0629 ${d.name}`}),(0,R.jsxs)("span",{className:"gh-studio__chip",children:[d.name," \xB7 ",ye]}),(0,R.jsx)("p",{className:"gh-studio__disclaimer",children:"\u0645\u0639\u0627\u064A\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u2014 \u0644\u064A\u0633\u062A \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629."})]}),(0,R.jsxs)("div",{className:"gh-studio__panel",children:[J?s.map(k=>{var w;return _l.has(k.type)?/تفاصيل|ملاحظ|تصميم/.test(k.name)?null:(0,R.jsxs)("div",{children:[(0,R.jsxs)("h2",{children:[Qe(),". ",k.name,k.required?" *":""]}),(0,R.jsx)("input",{className:"gh-studio__input",value:(w=z[k.id])!=null?w:"",maxLength:200,onChange:C=>M($=>({...$,[k.id]:C.target.value}))})]},k.id):(0,R.jsxs)("div",{children:[(0,R.jsxs)("h2",{children:[Qe(),". ",k===c?"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629":k.name]}),k===c?(0,R.jsx)("div",{className:"gh-studio__models",children:k.choices.map(C=>{let $=Wr.find(nt=>Ea(nt.name)===Ea(C.name));return(0,R.jsxs)("button",{type:"button",className:v[k.id]===C.id?"is-active":"","aria-pressed":v[k.id]===C.id,onClick:()=>tt(k,C),children:[$&&(0,R.jsx)("img",{src:$.img,alt:"",loading:"lazy"}),(0,R.jsxs)("span",{children:[C.name,C.price>0&&(0,R.jsxs)("small",{children:[" +",e(C.price)]})]})]},C.id)})}):k===f?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("div",{className:"gh-studio__tones",children:k.choices.map(C=>{var $;return(0,R.jsx)("button",{type:"button",className:v[k.id]===C.id?"is-active":"",style:{background:C.color||(($=Ws.find(nt=>Ea(nt.name)===Ea(C.name)))==null?void 0:$.sw)||"#ccc"},title:C.price>0?`${C.name} (+${C.price})`:C.name,"aria-label":C.name,"aria-pressed":v[k.id]===C.id,onClick:()=>tt(k,C)},C.id)})}),(0,R.jsx)("p",{className:"gh-studio__hint",children:At?"\u062A\u0644\u0648\u064A\u0646 \u062D\u0642\u064A\u0642\u064A \u0644\u0644\u0642\u0645\u0627\u0634 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629 \u2014 \u0645\u0639\u0627\u064A\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629.":"\u0647\u0630\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0645\u0627 \u062A\u0646\u0644\u0648\u0651\u0646 \u0628\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0628\u0637\u0644\u0628\u0643."})]}):(0,R.jsx)("div",{className:"gh-studio__chips",children:k.choices.map(C=>(0,R.jsxs)("button",{type:"button",className:v[k.id]===C.id?"is-active":"","aria-pressed":v[k.id]===C.id,onClick:()=>tt(k,C),children:[C.name,C.price>0&&(0,R.jsxs)("small",{children:[" +",e(C.price)]})]},C.id))})]},k.id)}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("h2",{children:[Qe(),". \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629"]}),(0,R.jsx)("div",{className:"gh-studio__models",children:Wr.map(k=>(0,R.jsxs)("button",{type:"button",className:k.id===d.id?"is-active":"",onClick:()=>_(k),"aria-pressed":k.id===d.id,children:[(0,R.jsx)("img",{src:k.img,alt:"",loading:"lazy"}),(0,R.jsx)("span",{children:k.name})]},k.id))}),(0,R.jsxs)("h2",{children:[Qe(),". \u0644\u0648\u0646 \u0627\u0644\u0642\u0645\u0627\u0634"]}),(0,R.jsx)("div",{className:"gh-studio__tones",children:Ws.map(k=>(0,R.jsx)("button",{type:"button",className:k.id===x.id?"is-active":"",style:{background:k.sw},title:k.name,"aria-label":k.name,"aria-pressed":k.id===x.id,disabled:!At,onClick:()=>O(k)},k.id))})]}),!s.some(k=>/كم|sleeve/i.test(k.name))&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("h2",{children:[Qe(),". \u0627\u0644\u0643\u0645"]}),(0,R.jsx)("div",{className:"gh-studio__chips",children:B0.map(k=>(0,R.jsx)("button",{type:"button",className:k.id===h.id?"is-active":"","aria-pressed":k.id===h.id,onClick:()=>p(k),children:k.name},k.id))}),(0,R.jsx)("p",{className:"gh-studio__hint",children:"\u0627\u0644\u0643\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0641\u064A \u0637\u0644\u0628\u0643 \u0648\u0644\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629."})]}),(0,R.jsxs)("h2",{children:[Qe(),". \u0645\u0644\u0627\u062D\u0638\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"]}),(0,R.jsx)("textarea",{value:m,onChange:k=>y(k.target.value),rows:2,maxLength:200,placeholder:"\u0645\u062B\u0644\u0627\u064B: \u0627\u0644\u0637\u0648\u0644 \u0623\u0642\u0635\u0631 \u0634\u0648\u064A"}),(0,R.jsxs)("div",{className:"gh-studio__summary",children:[(0,R.jsxs)("strong",{children:["\u0631\u0645\u0632 \u062A\u0635\u0645\u064A\u0645\u0643: ",Ht]}),(0,R.jsx)("pre",{children:ve}),J&&(0,R.jsxs)("div",{className:"gh-studio__price","data-testid":"gh-studio-price",children:[(0,R.jsx)("span",{children:l?"\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0628\u062F\u0626\u064A":"\u0627\u0644\u0633\u0639\u0631"}),(0,R.jsx)("strong",{children:e(D)})]}),J&&l&&(0,R.jsx)("p",{className:"gh-studio__hint","data-testid":"gh-studio-price-note",children:vl(l)}),J&&!l&&j&&(0,R.jsx)("p",{className:"gh-studio__hint",children:j}),(0,R.jsxs)("div",{className:"gh-studio__actions",children:[J?(0,R.jsx)("button",{type:"button",className:"gh-btn gh-btn--solid",onClick:aa,disabled:V==="busy"||Gt,children:V==="busy"?"\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026":V==="done"?"\u0623\u064F\u0636\u064A\u0641 \u0644\u0644\u0633\u0644\u0629 \u2713":"\u0623\u0636\u064A\u0641\u064A \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u0644\u0633\u0644\u0629"}):a&&(0,R.jsx)("a",{href:a,className:"gh-btn gh-btn--solid",children:"\u0627\u0637\u0644\u0628\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u0635\u0645\u064A\u0645"}),(0,R.jsx)("button",{type:"button",className:"gh-btn gh-btn--ghost",onClick:Bi,children:A?"\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713":"\u0627\u0646\u0633\u062E\u064A \u062A\u0635\u0645\u064A\u0645\u064A"}),(0,R.jsx)("a",{href:`https://wa.me/966557045439?text=${encodeURIComponent(ve)}`,target:"_blank",rel:"noopener noreferrer",className:"gh-btn gh-btn--ghost",children:"\u0623\u0631\u0633\u0644\u064A \u062A\u0635\u0645\u064A\u0645\u0643 \u0648\u0627\u062A\u0633\u0627\u0628"})]}),V==="error"&&(0,R.jsxs)("p",{className:"gh-studio__hint",role:"alert",children:["\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0636\u064A\u0641 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0644\u0644\u0633\u0644\u0629. \u062C\u0631\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0623\u0648 ",(0,R.jsx)("a",{href:a,children:"\u0627\u0637\u0644\u0628\u064A\u0647 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C"}),"."]}),!J&&(0,R.jsx)("p",{className:"gh-studio__hint",children:o||!n?"\u0623\u0631\u0633\u0644\u064A \u062A\u0635\u0645\u064A\u0645\u0643 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u0627\u0644\u0633\u0639\u0631.":"\u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0637\u0644\u0628 \u0627\u062E\u062A\u0627\u0631\u064A \u0646\u0641\u0633 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0627\u0644\u0644\u0648\u0646\u060C \u0648\u0623\u0631\u0633\u0644\u064A \u0631\u0645\u0632 \u062A\u0635\u0645\u064A\u0645\u0643 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0643\u0645 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644."})]})]})]}),(0,R.jsx)(dd,{name:"studio:end"})]})}var U=F(_t()),J_=[["height","\u0627\u0644\u0637\u0648\u0644"],["shoulder","\u0639\u0631\u0636 \u0627\u0644\u0643\u062A\u0641"],["chest","\u0627\u0644\u0635\u062F\u0631"],["waist","\u0627\u0644\u062E\u0635\u0631"],["hips","\u0627\u0644\u0623\u0631\u062F\u0627\u0641"]],$_=[{url:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/09b.webp",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u062F\u0627\u0646\u062A\u064A\u0644 \u0628\u0646\u0641\u0633\u062C\u064A \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/03.webp",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0631\u062E\u0627\u0645 \u0630\u0647\u0628\u064A \u0628\u0631\u064A\u0634 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/10.webp",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 \u0628\u062D\u0648\u0627\u0641 \u062F\u0627\u0646\u062A\u064A\u0644 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"},{url:"https://zaidaqapsa-stack.github.io/girlhood-media/opt/05.webp",alt:"\u0645\u0648\u062F\u064A\u0644 \u0628\u0639\u0628\u0627\u064A\u0629 \u0646\u0642\u0627\u0637 \u0641\u0636\u064A\u0629 \u2014 \u0645\u0646 \u0627\u0644\u0623\u0645\u0627\u0645"}],vd=[1,1.6,2.2],Pr=new Set(["text","textarea"]),W_=/مقاس|قياس|الطول|size/i,I_="1539213511",P_="https://wa.me/966557045439";function Y0(){var aa,Bi,Ia,Qe,H,ut,k;let{theme:t}=Hi(),{format:e}=Sa(),[a,i]=(0,be.useState)(C0),[l,n]=(0,be.useState)(null),[r,o]=(0,be.useState)(0),[s,c]=(0,be.useState)(0),[f,b]=(0,be.useState)(""),[u,d]=(0,be.useState)({}),[_,x]=(0,be.useState)({}),[O,h]=(0,be.useState)("idle"),[p,m]=(0,be.useState)(!1),y=R0(a),v=(aa=l!=null?l:y)!=null?aa:Rn[Rn.length-1],T=L0(v,y),z=(Bi=t==null?void 0:t.settings)==null?void 0:Bi.gh_studio_product_url,M=(Ia=Ir(z))!=null?Ia:I_,{data:A}=Ge(ea.queries.list({source:"latest",perPage:24})),N=((Qe=A==null?void 0:A.items)!=null?Qe:[]).filter(w=>String(w.id)!==M),{data:B,isError:zt}=Ge({...ea.queries.detail(f),enabled:!!f}),V=f?B:void 0,Mt=(0,be.useMemo)(()=>yd(V==null?void 0:V.options),[V]),tt=Mt.find(w=>!Pr.has(w.type)&&W_.test(w.name)),G=tt==null?void 0:tt.choices.find(w=>U0(w.name,v)),J=Mt.filter(w=>w!==tt);(0,be.useEffect)(()=>{o(0),c(0),d({}),x({})},[f]),(0,be.useEffect)(()=>h("idle"),[f,v,u,_,a]);let At=J.some(w=>w.required&&!Pr.has(w.type)&&!w.choices.length),ye=J.some(w=>{var C;return w.required&&(Pr.has(w.type)?!((C=_[w.id])!=null?C:"").trim():u[w.id]==null)}),Ht=!!V&&!!tt&&!G,Kt=V,ce=((H=Kt==null?void 0:Kt.images)!=null&&H.length?Kt.images:Kt!=null&&Kt.image?[Kt.image]:[]).filter(w=>!!w.url).map(w=>{var C;return{url:w.url,alt:(C=V==null?void 0:V.name)!=null?C:""}}),ve=ce.length?ce.slice(0,5):$_,Be=(ut=ve[r])!=null?ut:ve[0],je=H0(a,v,y,V==null?void 0:V.name),D=V?(Number(V.price)||0)+((k=G==null?void 0:G.price)!=null?k:0)+J.reduce((w,C)=>{var $,nt;return w+((nt=($=C.choices.find(pe=>pe.id===u[C.id]))==null?void 0:$.price)!=null?nt:0)},0):0,j=async()=>{var $,nt;let w=($=window.salla)==null?void 0:$.cart;if(!(w!=null&&w.addItem)||!V)return h("error");let C={};tt&&G&&(C[tt.id]=G.id);for(let pe of J)if(Pr.has(pe.type)){let Un=((nt=_[pe.id])!=null?nt:"").trim();Un&&(C[pe.id]=Un)}else u[pe.id]!=null&&(C[pe.id]=u[pe.id]);h("busy");try{await w.addItem({id:Number(V.id),quantity:1,options:C,notes:je}),h("done")}catch{h("error")}},Gt=async()=>{try{await navigator.clipboard.writeText(je),m(!0),setTimeout(()=>m(!1),2e3)}catch{}};return(0,U.jsxs)("section",{className:"gh-fit container","data-testid":"gh-fitting-room",children:[(0,U.jsxs)("header",{className:"gh-fit__head",children:[(0,U.jsx)("p",{className:"gh-eyebrow",children:"\u063A\u0631\u0641\u0629 \u0642\u064A\u0627\u0633 GIRLHOOD"}),(0,U.jsx)("h1",{children:"\u0627\u0639\u0631\u0641\u064A \u0645\u0642\u0627\u0633\u0643 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0637\u0644\u0628\u064A\u0646"}),(0,U.jsx)("p",{children:"\u0627\u0643\u062A\u0628\u064A \u0645\u0642\u0627\u0633\u0627\u062A\u0643\u060C \u0648\u062E\u0630\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u060C \u0648\u0623\u0631\u0633\u0644\u064A \u0645\u0642\u0627\u0633\u0627\u062A\u0643 \u0645\u0639 \u0637\u0644\u0628\u0643."})]}),(0,U.jsxs)("div",{className:"gh-fit__grid",children:[(0,U.jsxs)("div",{className:"gh-fit__stage",children:[(0,U.jsxs)("div",{className:"gh-fit__photo",children:[(0,U.jsx)("img",{src:Be.url,alt:Be.alt,style:{transform:`scale(${vd[s]})`}}),(0,U.jsx)("button",{type:"button",className:"gh-fit__zoom",onClick:()=>c(w=>(w+1)%vd.length),"aria-label":"\u062A\u0642\u0631\u064A\u0628",children:s===vd.length-1?"\u2212":"+"})]}),ve.length>1&&(0,U.jsx)("div",{className:"gh-fit__thumbs",role:"group","aria-label":"\u0635\u0648\u0631 \u0627\u0644\u0639\u0631\u0636",children:ve.map((w,C)=>(0,U.jsx)("button",{type:"button","aria-label":`\u0635\u0648\u0631\u0629 ${C+1}`,"aria-pressed":Be.url===w.url,className:Be.url===w.url?"is-active":"",onClick:()=>{o(C),c(0)},children:(0,U.jsx)("img",{src:w.url,alt:"",loading:"lazy"})},w.url))}),(0,U.jsxs)("p",{className:`gh-fit__status is-${T.state}`,role:"status",children:["\u0627\u0644\u0645\u0642\u0627\u0633 ",v,": ",T.label]}),(0,U.jsxs)("p",{className:"gh-fit__disclaimer",children:[ce.length?"\u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u0639\u0629":"\u0635\u0648\u0631\u0629 \u0645\u0648\u062F\u064A\u0644 \u0644\u0644\u0639\u0631\u0636"," \u2014 \u0637\u0648\u0644\u0647\u0627 \u0639\u0644\u064A\u0643 \u064A\u062E\u062A\u0644\u0641 \u062D\u0633\u0628 \u0645\u0642\u0627\u0633\u0643."]})]}),(0,U.jsxs)("div",{className:"gh-fit__panel",children:[(0,U.jsx)("h2",{children:"\u0661. \u0645\u0642\u0627\u0633\u0627\u062A\u0643 (\u0633\u0645)"}),J_.map(([w,C])=>(0,U.jsxs)("label",{className:"gh-fit__range",children:[(0,U.jsxs)("span",{children:[C,(0,U.jsxs)("b",{children:[a[w]," \u0633\u0645"]})]}),(0,U.jsx)("input",{type:"range",min:gd[w][0],max:gd[w][1],value:a[w],"aria-label":C,onChange:$=>{i(nt=>({...nt,[w]:Number($.target.value)})),w==="height"&&n(null)}})]},w)),(0,U.jsx)("div",{className:"gh-fit__chips",children:N0.map(w=>(0,U.jsx)("button",{type:"button","aria-pressed":a.heel===w.value,className:a.heel===w.value?"is-active":"",onClick:()=>{i(C=>({...C,heel:w.value})),n(null)},children:w.label},w.value))}),(0,U.jsx)("h2",{children:"\u0662. \u0627\u0644\u0645\u0642\u0627\u0633"}),(0,U.jsx)("div",{className:"gh-fit__chips",children:Rn.map(w=>(0,U.jsxs)("button",{type:"button","aria-pressed":v===w,className:v===w?"is-active":"",onClick:()=>n(w),children:[w,y===w&&(0,U.jsx)("small",{children:" \u0645\u0642\u062A\u0631\u062D"})]},w))}),(0,U.jsx)("p",{className:"gh-fit__hint",children:"\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0642\u062A\u0631\u062D \u0645\u062D\u0633\u0648\u0628 \u0645\u0646 \u0637\u0648\u0644\u0643 \u0648\u0627\u0644\u0643\u0639\u0628. \u0628\u0642\u064A\u0629 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u062A\u0646\u0631\u0633\u0644 \u0645\u0639 \u0637\u0644\u0628\u0643 \u0644\u0644\u062A\u0623\u0643\u062F."}),(0,U.jsx)("h2",{children:"\u0663. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629"}),(0,U.jsxs)("select",{className:"gh-fit__select",value:f,onChange:w=>b(w.target.value),"aria-label":"\u0627\u0644\u0642\u0637\u0639\u0629",children:[(0,U.jsx)("option",{value:"",children:"\u2014 \u0627\u062E\u062A\u0627\u0631\u064A \u0639\u0628\u0627\u064A\u0629 \u2014"}),N.map(w=>(0,U.jsx)("option",{value:String(w.id),children:w.name},w.id))]}),J.map(w=>{var C;return Pr.has(w.type)?(0,U.jsxs)("label",{className:"gh-fit__field",children:[(0,U.jsxs)("span",{children:[w.name,w.required?" *":""]}),(0,U.jsx)("input",{value:(C=_[w.id])!=null?C:"",maxLength:200,onChange:$=>x(nt=>({...nt,[w.id]:$.target.value}))})]},w.id):w.choices.length?(0,U.jsxs)("div",{className:"gh-fit__field",children:[(0,U.jsxs)("span",{children:[w.name,w.required?" *":""]}),(0,U.jsx)("div",{className:"gh-fit__chips",children:w.choices.map($=>(0,U.jsx)("button",{type:"button","aria-pressed":u[w.id]===$.id,className:u[w.id]===$.id?"is-active":"",onClick:()=>d(nt=>({...nt,[w.id]:$.id})),children:$.name},$.id))})]},w.id):null}),(0,U.jsxs)("div",{className:"gh-fit__summary",children:[(0,U.jsx)("pre",{children:je}),V&&(0,U.jsxs)("p",{className:"gh-fit__price",children:[(0,U.jsx)("span",{children:"\u0627\u0644\u0633\u0639\u0631"}),(0,U.jsx)("strong",{children:e(D)})]}),Ht&&(0,U.jsxs)("p",{className:"gh-fit__hint",role:"alert",children:["\u0627\u0644\u0645\u0642\u0627\u0633 ",v," \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u0644\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629. \u062C\u0631\u0628\u064A \u0645\u0642\u0627\u0633\u0627\u064B \u062B\u0627\u0646\u064A\u0627\u064B \u0623\u0648 \u0631\u0627\u0633\u0644\u064A\u0646\u0627."]}),V&&!tt&&(0,U.jsx)("p",{className:"gh-fit__hint",children:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u0628\u0644\u0627 \u062E\u064A\u0627\u0631 \u0645\u0642\u0627\u0633 \u2014 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0645\u0642\u0627\u0633\u0643 \u0641\u064A \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0637\u0644\u0628."}),zt&&(0,U.jsx)("p",{className:"gh-fit__hint",role:"alert",children:"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0642\u0631\u0623 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0642\u0637\u0639\u0629. \u062C\u0631\u0628\u064A \u0642\u0637\u0639\u0629 \u062B\u0627\u0646\u064A\u0629."}),(0,U.jsxs)("div",{className:"gh-fit__actions",children:[V&&!At&&(0,U.jsx)("button",{type:"button",className:"gh-btn gh-btn--solid",onClick:j,disabled:O==="busy"||ye||Ht,children:O==="busy"?"\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026":O==="done"?"\u0623\u064F\u0636\u064A\u0641\u062A \u0644\u0644\u0633\u0644\u0629 \u2713":"\u0623\u0636\u064A\u0641\u064A\u0647\u0627 \u0644\u0644\u0633\u0644\u0629 \u0628\u0645\u0642\u0627\u0633\u064A"}),(V==null?void 0:V.url)&&(At||O==="error")&&(0,U.jsx)("a",{className:"gh-btn gh-btn--ghost",href:V.url,children:"\u0627\u0637\u0644\u0628\u064A\u0647\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C"}),(0,U.jsx)("button",{type:"button",className:"gh-btn gh-btn--ghost",onClick:Gt,children:p?"\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713":"\u0627\u0646\u0633\u062E\u064A \u0627\u0644\u0645\u0644\u062E\u0635"}),(0,U.jsx)("a",{className:"gh-btn gh-btn--ghost",target:"_blank",rel:"noopener noreferrer",href:`${P_}?text=${encodeURIComponent(je)}`,children:"\u0623\u0631\u0633\u0644\u064A\u0647 \u0648\u0627\u062A\u0633\u0627\u0628"})]}),O==="error"&&(0,U.jsx)("p",{className:"gh-fit__hint",role:"alert",children:"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0636\u064A\u0641\u0647\u0627 \u0644\u0644\u0633\u0644\u0629. \u062C\u0631\u0628\u064A \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0623\u0648 \u0627\u0637\u0644\u0628\u064A\u0647\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C."})]}),(0,U.jsx)("p",{children:(0,U.jsx)(re,{to:"/size-guide",children:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u2190"})})]})]})]})}var Vt=F(Ft());var tu=[{id:"embroidery",label:"\u062A\u0637\u0631\u064A\u0632",match:/تطريز|مطرّ?ز/},{id:"lace",label:"\u062F\u0627\u0646\u062A\u064A\u0644",match:/دانتيل/},{id:"floral",label:"\u0648\u0631\u062F",match:/ورد|مورّ?د/},{id:"shine",label:"\u0644\u0645\u0639\u0629 \u0630\u0647\u0628\u064A \u0648\u0641\u0636\u064A",match:/ذهب|فض[يّ]/},{id:"edges",label:"\u062D\u0648\u0627\u0641 \u0648\u0623\u0637\u0631\u0627\u0641",match:/حواف|أطراف/}],to=[{id:"low",label:"\u0623\u0642\u0644 \u0645\u0646 \u0662\u0667\u0660",min:0,max:269.99},{id:"mid",label:"\u0645\u0646 \u0662\u0667\u0660 \u0625\u0644\u0649 \u0663\u0660\u0660",min:270,max:300},{id:"high",label:"\u0623\u0643\u062B\u0631 \u0645\u0646 \u0663\u0660\u0660",min:300.01,max:1/0},{id:"any",label:"\u0623\u064A \u0633\u0639\u0631",min:0,max:1/0}],Ln=t=>{var e,a;return Number((a=(e=t.is_on_sale?t.sale_price:t.price)!=null?e:t.price)!=null?a:0)};function X0(t){return tu.filter(e=>t.some(a=>e.match.test(a.name)))}function Z0(t,e,a,i=3){var u;let l=t.filter(d=>!d.status||d.status==="sale"),n=(u=to.find(d=>d.id===a))!=null?u:to[to.length-1],r=tu.find(d=>d.id===e),o=r?l.filter(d=>r.match.test(d.name)):l,s=d=>Ln(d)>=n.min&&Ln(d)<=n.max,c=o.filter(s);if(c.length)return{items:c.slice(0,i),relaxed:"none"};let f=d=>Math.max(n.min-Ln(d),Ln(d)-n.max,0),b=d=>[...d].sort((_,x)=>f(_)-f(x)).slice(0,i);return o.length?{items:b(o),relaxed:"budget"}:{items:b(l),relaxed:"style"}}var tx=t=>t.replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e)));function V0(t){let e=Nn(t);return e.state==="hit"?{size:e.size,text:`\u0637\u0648\u0644\u0643 ${e.height} \u0633\u0645 \u2190 \u0645\u0642\u0627\u0633\u0643 \u0627\u0644\u0645\u0642\u062A\u0631\u062D ${e.size} (\u0644\u0644\u0623\u0637\u0648\u0627\u0644 ${e.from}\u2013${e.to} \u0633\u0645).`}:{size:null,text:`\u062C\u062F\u0648\u0644\u0646\u0627 \u064A\u063A\u0637\u064A \u0627\u0644\u0623\u0637\u0648\u0627\u0644 \u0645\u0646 ${Ks} \u0625\u0644\u0649 ${Fs} \u0633\u0645. \u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0646\u062D\u062F\u062F \u0645\u0642\u0627\u0633\u0643.`}}var ex=t=>tx(t).replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"\u0627").replace(/ة/g,"\u0647");function K0(t){var i;let e=ex(t),a=(i=/(?:^|\D)(1[4-8]\d)(?:\D|$)/.exec(e))==null?void 0:i[1];return/استبدال|ابدل|تبديل|استرجاع|ارجع|ترجيع/.test(e)?{type:"exchange"}:/شحن|توصيل|يوصل|كم ياخذ|مندوب/.test(e)?{type:"shipping"}:/دفع|تابي|تمارا|مدى|فيزا|اقساط|قسط/.test(e)?{type:"payment"}:/عرض|عروض|خصم|كاش ?باك|كود/.test(e)?{type:"offers"}:a||/مقاس|طولي|طول/.test(e)?{type:"size",height:a}:/خدمه|واتس|موظف|اكلم|تواصل|شكوى/.test(e)?{type:"support"}:/رشح|ابغى|ابي|اختار|عبايه|عباه/.test(e)?{type:"recommend"}:{type:"unknown"}}var lt=F(_t()),ax="https://wa.me/966557045439",ix="1539213511",_d="gh-assistant-teaser",lx=[["recommend","\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629"],["size","\u0623\u0628\u063A\u0649 \u0623\u0639\u0631\u0641 \u0645\u0642\u0627\u0633\u064A"],["shipping","\u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644"],["exchange","\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644"],["payment","\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639"],["offers","\u0627\u0644\u0639\u0631\u0648\u0636"],["support","\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621"]],nx={shipping:"\u0646\u0634\u062D\u0646 \u0644\u0643\u0644 \u0645\u062F\u0646 \u0627\u0644\u0645\u0645\u0644\u0643\u0629. \u0627\u0644\u062A\u062C\u0647\u064A\u0632 \u0661\u2013\u0662 \u064A\u0648\u0645 \u0639\u0645\u0644\u060C \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0662\u2013\u0665 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u062D\u0633\u0628 \u0645\u062F\u064A\u0646\u062A\u0643. \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1.",exchange:"\u0644\u0643 \u0667 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0648\u0627\u0644\u0642\u0637\u0639\u0629 \u0628\u062D\u0627\u0644\u062A\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u0645\u0639 \u0627\u0644\u062A\u063A\u0644\u064A\u0641. \u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0628\u0645\u0642\u0627\u0633 \u062B\u0627\u0646\u064A \u0645\u062C\u0627\u0646\u064A \u0648\u0646\u062A\u062D\u0645\u0651\u0644 \u0634\u062D\u0646 \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629. \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0641\u0635\u0651\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0645\u0627 \u062A\u064F\u0633\u062A\u0628\u062F\u0644.",payment:"\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639: \u0645\u062F\u0649 \xB7 \u0641\u064A\u0632\u0627 \xB7 \u0645\u0627\u0633\u062A\u0631\u0643\u0627\u0631\u062F \xB7 \u0623\u0628\u0644 \u0628\u0627\u064A \xB7 \u062A\u0627\u0628\u064A \xB7 \u062A\u0645\u0627\u0631\u0627.",offers:"\u0639\u0646\u062F\u0646\u0627 \u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 \u0662\u0669\u0669 \u20C1\u060C \u0648\u0643\u0627\u0634 \u0628\u0627\u0643 \u0661\u0660\u066A \u064A\u0631\u062C\u0639 \u0644\u0645\u062D\u0641\u0638\u062A\u0643 \u0644\u0637\u0644\u0628\u0643 \u0627\u0644\u062C\u0627\u064A."};function F0(){var ve,Be,je;let{theme:t}=Hi(),{format:e}=Sa(),[a,i]=(0,Vt.useState)(!1),[l,n]=(0,Vt.useState)(!1),[r,o]=(0,Vt.useState)(!1),[s,c]=(0,Vt.useState)([]),[f,b]=(0,Vt.useState)([]),[u,d]=(0,Vt.useState)(""),_=(0,Vt.useRef)(0),x=(0,Vt.useRef)("any"),O=(0,Vt.useRef)(null),h=(0,Vt.useRef)(null),p=(ve=t==null?void 0:t.settings)==null?void 0:ve.gh_studio_product_url,m=(Be=Ir(p))!=null?Be:ix,{data:y,isError:v}=Ge({...ea.queries.list({source:"latest",perPage:40}),enabled:l}),T=((je=y==null?void 0:y.items)!=null?je:[]).filter(D=>String(D.id)!==m),z=(0,Vt.useRef)(T);z.current=T,(0,Vt.useEffect)(()=>i(!0),[]),(0,Vt.useEffect)(()=>{var j;if(!a||(j=window.sessionStorage)!=null&&j.getItem(_d))return;let D=window.setTimeout(()=>o(!0),6e3);return()=>window.clearTimeout(D)},[a]),(0,Vt.useEffect)(()=>{var D,j;(j=(D=h.current)==null?void 0:D.scrollIntoView)==null||j.call(D,{block:"end",behavior:"smooth"})},[s,f]),(0,Vt.useEffect)(()=>{if(!l)return;let D=j=>j.key==="Escape"&&n(!1);return document.addEventListener("keydown",D),()=>document.removeEventListener("keydown",D)},[l]);let M=(0,Vt.useCallback)(D=>{_.current+=1;let j=_.current;c(Gt=>[...Gt,{...D,id:j}])},[]),A=(D,j)=>M({from:"bot",text:D,...j}),N=D=>M({from:"me",text:D}),B=(D,j)=>({label:D,run:()=>{N(D),j()}}),zt=()=>lx.map(([D,j])=>B(j,()=>ye(D))),V=()=>B("\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",()=>{A("\u062A\u0641\u0636\u0644\u064A\u060C \u0648\u0634 \u062A\u062D\u0628\u064A\u0646\u061F"),b(zt())}),Mt=()=>{A("\u062D\u0644\u0648! \u0648\u0634 \u064A\u0639\u062C\u0628\u0643 \u0623\u0643\u062B\u0631\u061F"),b([...(z.current.length?X0(z.current):tu).map(D=>B(D.label,()=>{x.current=D.id,tt()})),B("\u0645\u0627 \u064A\u0641\u0631\u0642 \u0645\u0639\u064A",()=>{x.current="any",tt()})])},tt=()=>{A("\u0648\u0643\u0645 \u0645\u064A\u0632\u0627\u0646\u064A\u062A\u0643 \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u061F"),b(to.map(D=>B(D.label,()=>G(D.id))))},G=D=>{let j=Z0(z.current,x.current,D);if(!j.items.length){A("\u0645\u0627 \u0642\u062F\u0631\u062A \u0623\u0642\u0631\u0623 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0622\u0646. \u062A\u0642\u062F\u0631\u064A\u0646 \u062A\u0634\u0648\u0641\u064A\u0646\u0647\u0627 \u0628\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0623\u0648 \u062A\u0631\u0627\u0633\u0644\u064A\u0646\u0627.",{whatsapp:"\u0623\u0628\u063A\u0649 \u062A\u0631\u0634\u064A\u062D \u0639\u0628\u0627\u064A\u0629"}),b([V()]);return}let Gt=j.relaxed==="none"?"\u0647\u0630\u064A \u0623\u0646\u0633\u0628 \u0627\u0644\u0642\u0637\u0639 \u0644\u0643:":j.relaxed==="budget"?"\u0645\u0627 \u0641\u064A\u0647 \u0628\u0646\u0641\u0633 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629\u060C \u0648\u0647\u0630\u064A \u0623\u0642\u0631\u0628 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0628\u0646\u0641\u0633 \u0627\u0644\u0630\u0648\u0642:":"\u0648\u0633\u0651\u0639\u062A \u0644\u0643 \u0627\u0644\u0628\u062D\u062B\u060C \u0648\u0647\u0630\u064A \u0623\u0642\u0631\u0628 \u0627\u0644\u0642\u0637\u0639:";A(O.current?`${Gt} (\u0645\u0642\u0627\u0633\u0643 \u0627\u0644\u0645\u0642\u062A\u0631\u062D ${O.current})`:Gt,{cards:j.items.map(aa=>String(aa.id))}),b([...O.current?[]:[B("\u0623\u0628\u063A\u0649 \u0623\u0639\u0631\u0641 \u0645\u0642\u0627\u0633\u064A",()=>J())],B("\u0623\u0639\u064A\u062F \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631",Mt),V()])},J=()=>{A("\u0643\u0645 \u0637\u0648\u0644\u0643 \u0628\u0627\u0644\u0633\u0646\u062A\u064A\u0645\u062A\u0631\u061F \u0627\u062E\u062A\u0627\u0631\u064A \u0623\u0648 \u0627\u0643\u062A\u0628\u064A\u0647."),b([...Gi.map(([D,j])=>B(`${D}\u2013${j}`,()=>At(String(D)))),B("\u0637\u0648\u0644\u064A \u063A\u064A\u0631 \u0643\u0630\u0627",()=>At("0"))])},At=D=>{let j=V0(D);O.current=j.size,A(j.text,j.size?void 0:{whatsapp:"\u0623\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629 \u0628\u0627\u0644\u0645\u0642\u0627\u0633"}),b([B("\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629",Mt),V()])};function ye(D,j,Gt){if(D==="recommend")return Mt();if(D==="size")return j?At(j):J();if(D==="shipping"||D==="exchange"||D==="payment"||D==="offers"){A(nx[D]),b([B("\u0631\u0634\u0651\u062D\u064A \u0644\u064A \u0639\u0628\u0627\u064A\u0629",Mt),V()]);return}A(D==="support"?"\u0641\u0631\u064A\u0642\u0646\u0627 \u064A\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628.":"\u0645\u0627 \u0641\u0647\u0645\u062A \u0633\u0624\u0627\u0644\u0643 \u062A\u0645\u0627\u0645\u0627\u064B. \u0623\u0631\u0633\u0644\u064A\u0647 \u0644\u0641\u0631\u064A\u0642\u0646\u0627 \u0628\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628\u060C \u0623\u0648 \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629.",{whatsapp:Gt||"\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0639\u0646\u062F\u064A \u0627\u0633\u062A\u0641\u0633\u0627\u0631"}),b(zt())}let Ht=()=>{var D;n(!0),o(!1),(D=window.sessionStorage)==null||D.setItem(_d,"1"),s.length||(A("\u0623\u0647\u0644\u0627\u064B \u0641\u064A\u0643 \u{1F90D} \u0623\u0631\u0634\u0651\u062D \u0644\u0643 \u0627\u0644\u0639\u0628\u0627\u064A\u0629\u060C \u0648\u0623\u062D\u0633\u0628 \u0645\u0642\u0627\u0633\u0643\u060C \u0648\u0623\u062C\u0627\u0648\u0628\u0643 \u0639\u0646 \u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644. \u0648\u0634 \u062A\u062D\u0628\u064A\u0646 \u0646\u0628\u062F\u0623 \u0641\u064A\u0647\u061F"),b(zt()))},Kt=D=>{D.preventDefault();let j=u.trim();if(!j)return;d(""),N(j);let Gt=K0(j);ye(Gt.type,Gt.type==="size"?Gt.height:void 0,j)},ce=D=>{var Gt;let j=T.find(aa=>String(aa.id)===D);return j?(0,lt.jsxs)("article",{className:"gh-help__card",children:[((Gt=j.image)==null?void 0:Gt.url)&&(0,lt.jsx)("img",{src:j.image.url,alt:"",loading:"lazy"}),(0,lt.jsxs)("div",{children:[(0,lt.jsx)("strong",{children:j.name}),(0,lt.jsx)("span",{children:e(Ln(j))}),(0,lt.jsxs)("div",{children:[(0,lt.jsx)("button",{type:"button",onClick:()=>{n(!1),document.dispatchEvent(new CustomEvent(Vs,{detail:{id:D}}))},children:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633"}),(0,lt.jsx)(re,{to:j.url,onClick:()=>n(!1),children:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"})]})]})]},D):null};return a?(0,lt.jsxs)("div",{className:`gh-help${l?" is-open":""}`,"data-testid":"gh-assistant",children:[!l&&r&&(0,lt.jsxs)("div",{className:"gh-help__teaser",children:[(0,lt.jsx)("button",{type:"button",onClick:Ht,children:"\u0645\u062D\u062A\u0627\u0631\u0629 \u0628\u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u0623\u0648 \u0627\u0644\u0645\u0642\u0627\u0633\u061F \u0627\u0633\u0623\u0644\u064A\u0646\u064A"}),(0,lt.jsx)("button",{type:"button","aria-label":"\u0625\u062E\u0641\u0627\u0621",onClick:()=>{var D;o(!1),(D=window.sessionStorage)==null||D.setItem(_d,"1")},children:"\xD7"})]}),!l&&(0,lt.jsxs)("button",{type:"button",className:"gh-help__fab",onClick:Ht,"aria-label":"\u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631",children:[(0,lt.jsx)("span",{"aria-hidden":"true",children:"\u2726"})," \u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631"]}),l&&(0,lt.jsxs)("section",{className:"gh-help__panel",role:"dialog","aria-label":"\u0645\u0633\u0627\u0639\u062F\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u0642",children:[(0,lt.jsxs)("header",{children:[(0,lt.jsxs)("div",{children:[(0,lt.jsx)("strong",{children:"\u0645\u0633\u0627\u0639\u062F\u0629 GIRLHOOD"}),(0,lt.jsx)("small",{children:"\u0646\u062E\u062A\u0627\u0631 \u0645\u0639\u0643 \u0627\u0644\u0639\u0628\u0627\u064A\u0629 \u0648\u0627\u0644\u0645\u0642\u0627\u0633"})]}),(0,lt.jsx)("button",{type:"button","aria-label":"\u0625\u063A\u0644\u0627\u0642",onClick:()=>n(!1),children:"\xD7"})]}),(0,lt.jsxs)("div",{className:"gh-help__body","aria-live":"polite",children:[s.map(D=>(0,lt.jsxs)("div",{className:`gh-help__msg gh-help__msg--${D.from}`,children:[D.text&&(0,lt.jsx)("p",{children:vl(D.text)}),D.cards&&(0,lt.jsx)("div",{className:"gh-help__cards",children:D.cards.map(ce)}),D.whatsapp&&(0,lt.jsx)("a",{className:"gh-help__wa",target:"_blank",rel:"noopener noreferrer",href:`${ax}?text=${encodeURIComponent(D.whatsapp)}`,children:"\u0631\u0627\u0633\u0644\u064A\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628"})]},D.id)),v&&(0,lt.jsx)("p",{className:"gh-help__note",role:"alert",children:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A."}),(0,lt.jsx)("div",{className:"gh-help__chips",children:f.map(D=>(0,lt.jsx)("button",{type:"button",onClick:D.run,children:vl(D.label)},D.label))}),(0,lt.jsx)("div",{ref:h})]}),(0,lt.jsxs)("form",{onSubmit:Kt,children:[(0,lt.jsx)("input",{value:u,onChange:D=>d(D.target.value),placeholder:"\u0627\u0643\u062A\u0628\u064A \u0633\u0624\u0627\u0644\u0643\u2026","aria-label":"\u0627\u0643\u062A\u0628\u064A \u0633\u0624\u0627\u0644\u0643",maxLength:200}),(0,lt.jsx)("button",{type:"submit",children:"\u0625\u0631\u0633\u0627\u0644"})]})]})]}):null}var Ot=F(_t()),rx=t=>Array.isArray(t)?t.map(e=>e&&typeof e=="object"?Object.fromEntries(Object.entries(e).map(([a,i])=>[a.split(".").pop(),i])):e):t,Wa=t=>{let e=(d0.components||[]).find(i=>i.path===t),a={};for(let i of(e==null?void 0:e.fields)||[])i.value===void 0||i.value===null||/url$/.test(i.id)&&Array.isArray(i.value)||i.id!=="products"&&(a[i.id]=rx(i.value));return a},ox=new cd({defaultOptions:{queries:{staleTime:5*6e4,retry:1}}}),eu=class extends xl.Component{constructor(){super(...arguments);wd(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(a){console.warn("[gh]",this.props.name,a)}render(){return this.state.failed?null:this.props.children}};function ua(t,e,a){let i=document.createElement("div");return i.className="gh-app",i.dataset.gh=t,a(i),(0,W0.createRoot)(i).render((0,Ot.jsx)(Vp,{client:ox,children:(0,Ot.jsx)(eu,{name:t,children:e})})),i}var I0={"#gh-fitting":["\u063A\u0631\u0641\u0629 \u0627\u0644\u0642\u064A\u0627\u0633",()=>(0,Ot.jsx)(Y0,{})],"#gh-atelier":["\u0627\u0644\u0623\u062A\u064A\u0644\u064A\u0647",()=>(0,Ot.jsx)(hd,{data:{title:"\u0623\u062A\u064A\u0644\u064A\u0647 GIRLHOOD",subtitle:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629\u060C \u0648\u0642\u0644\u0651\u0628\u064A \u0632\u0648\u0627\u064A\u0627\u0647\u0627\u060C \u0648\u0642\u0631\u0651\u0628\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"}})],"#gh-studio":["\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0644\u062A\u0635\u0645\u064A\u0645",()=>(0,Ot.jsx)(Q0,{})]};function sx(){let[t,e]=(0,xl.useState)(location.hash);(0,xl.useEffect)(()=>{let l=()=>e(location.hash);return addEventListener("hashchange",l),()=>removeEventListener("hashchange",l)},[]);let a=I0[t];if((0,xl.useEffect)(()=>{document.documentElement.style.overflow=a?"hidden":""},[a]),!a)return null;let i=()=>{history.pushState("",document.title,location.pathname+location.search),e("")};return(0,Ot.jsxs)("div",{className:"gh-overlay",role:"dialog","aria-modal":"true","aria-label":a[0],children:[(0,Ot.jsxs)("div",{className:"gh-overlay__bar",children:[(0,Ot.jsx)("strong",{children:a[0]}),(0,Ot.jsx)("button",{type:"button",onClick:i,"aria-label":"\u0625\u063A\u0644\u0627\u0642",children:"\u2715"})]}),(0,Ot.jsx)(eu,{name:t,children:a[1]()},t)]})}function J0(){if(window.__ghStarted||!window.salla)return;window.__ghStarted=!0;let t=document.createElement("style");t.id="gh-port-css",t.textContent=l0,document.head.appendChild(t),ua("pages",(0,Ot.jsx)(sx,{}),o=>document.body.appendChild(o)),ua("assistant",(0,Ot.jsx)(F0,{}),o=>document.body.appendChild(o));let e=document.querySelector(".store-header ul.main-menu");if(e)for(let[o,[s]]of Object.entries(I0)){let c=document.createElement("li");c.className="root-level gh-menu-item",c.innerHTML=`<a href="${o}"><span>${s}</span></a>`,e.appendChild(c)}let a=document.querySelector("footer.store-footer");if(a&&new IntersectionObserver(([o])=>document.documentElement.classList.toggle("gh-at-footer",o.isIntersecting)).observe(a),p0({reels:Wa("home.gh-reels").items||[]}),!document.body.classList.contains("index"))return;let i=o=>document.querySelector(o),l=o=>s=>{var f;let c=i(o);c?c.after(s):(f=i("footer"))==null||f.before(s)},n=o=>i("footer.store-footer").before(o),r=i(".s-block--hero-slider");r&&(ua("hero",(0,Ot.jsx)(y0,{data:{...Wa("home.gh-hero"),button_url:"#gh-atelier"}}),o=>r.before(o)),r.style.display="none"),ua("rack",(0,Ot.jsx)(_0,{data:Wa("home.gh-rack")}),l(".s-block--categories")),ua("showcase",(0,Ot.jsx)(hd,{data:{title:"\u0627\u0644\u0623\u062A\u064A\u0644\u064A\u0647",subtitle:"\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0648\u0642\u0631\u0651\u0628\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"}}),l(".s-block.fixed-product")),ua("fabrics",(0,Ot.jsx)(E0,{data:Wa("home.gh-fabrics")}),n),ua("size",(0,Ot.jsx)(T0,{data:Wa("home.gh-size-calc")}),n),ua("studio-band",(0,Ot.jsx)(w0,{data:{...Wa("home.gh-studio-band"),button_url:"#gh-studio"}}),n),ua("reels",(0,Ot.jsx)(O0,{data:Wa("home.gh-reels")}),n),ua("instagram",(0,Ot.jsx)(M0,{data:{...Wa("home.gh-instagram"),profile_url:"https://www.instagram.com/girlhoodabaya.sa"}}),n),ua("trust",(0,Ot.jsx)(z0,{data:Wa("home.gh-trust")}),n)}var $0=()=>{var t;return(t=window.salla)!=null&&t.onReady?window.salla.onReady(J0):J0()};document.readyState==="complete"?$0():addEventListener("load",$0);})();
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
