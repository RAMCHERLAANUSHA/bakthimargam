var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function me(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!C.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)C.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,re());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,S=-1;function C(){return g?!0:!(e.unstable_now()-S<ne)}function w(){if(g=!1,ee){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&C());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():ee=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=w,re=function(){ae.postMessage(null)}}else re=function(){_(w,0)};function oe(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,re()))),r},e.unstable_shouldYield=C,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function te(e,t,n){return e===n||e===t&&(x=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function C(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function D(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function O(e,t){Oe++,De[Oe]=e.current,e.current=t}var Ae=ke(null),je=ke(null),Me=ke(null),Ne=ke(null);function Pe(e,t){switch(O(Me,t),O(je,e),O(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}D(Ae),O(Ae,e)}function Fe(){D(Ae),D(je),D(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(O(je,e),O(Ae,n))}function Le(e){je.current===e&&(D(Ae),D(je)),Ne.current===e&&(D(Ne),sh._currentValue=Ee)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,ot=null;function k(e){if(typeof rt==`function`&&it(e),ot&&typeof ot.setStrictMode==`function`)try{ot.setStrictMode(at,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return Ge.call($t,e)?!0:Ge.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xn(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&xn(e,o,t[o])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Mt]||null;if(!a)throw Error(i(90));pn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break;case`textarea`:_n(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var j={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qn=Kn(j),Jn=w({},j,{view:0,detail:0}),Yn=Kn(Jn),Xn,Zn,Qn,$n=w({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ur,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Qn&&(Qn&&e.type===`mousemove`?(Xn=e.screenX-Qn.screenX,Zn=e.screenY-Qn.screenY):Zn=Xn=0,Qn=e),Xn)},movementY:function(e){return`movementY`in e?e.movementY:Zn}}),er=Kn($n),tr=Kn(w({},$n,{dataTransfer:0})),nr=Kn(w({},Jn,{relatedTarget:0})),rr=Kn(w({},j,{animationName:0,elapsedTime:0,pseudoElement:0})),ir=Kn(w({},j,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ar=Kn(w({},j,{data:0})),or={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},sr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},cr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cr[e])?!!t[e]:!1}function ur(){return lr}var dr=Kn(w({},Jn,{key:function(e){if(e.key){var t=or[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?sr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ur,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),fr=Kn(w({},$n,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=Kn(w({},j,{submitter:0})),mr=Kn(w({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ur})),hr=Kn(w({},j,{propertyName:0,elapsedTime:0,pseudoElement:0})),gr=Kn(w({},$n,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),_r=Kn(w({},j,{newState:0,oldState:0,source:0})),vr=[9,13,27,32],yr=In&&`CompositionEvent`in window,br=null;In&&`documentMode`in document&&(br=document.documentMode);var xr=In&&`TextEvent`in window&&!br,Sr=In&&(!yr||br&&8<br&&11>=br),Cr=` `,wr=!1;function Tr(e,t){switch(e){case`keyup`:return vr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Er(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Dr=!1;function Or(e,t){switch(e){case`compositionend`:return Er(t);case`keypress`:return t.which===32?(wr=!0,Cr):null;case`textInput`:return e=t.data,e===Cr&&wr?null:e;default:return null}}function kr(e,t){if(Dr)return e===`compositionend`||!yr&&Tr(e,t)?(e=Hn(),Vn=Bn=zn=null,Dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Sr&&t.locale!==`ko`?null:t.data;default:return null}}var Ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Ar[e.type]:t===`textarea`}function Mr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new qn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Vf(e,0)}function Ir(e){if(un(Ut(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(In){var zr;if(In){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,kn(e)),Pn(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=In&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new qn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};In&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Yt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Bi(31,n,t,a),e.elementType=ge,e.lanes=o,e;case oe:return Gi(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Bi(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=Bi(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=Bi(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Bi(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-st(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,M=null,N=!1,fa=null,pa=!1,ma=Error(i(519));function ha(e){throw xa(Xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:da=da.return}}function va(e){if(e!==da)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=da?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=da=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=ke(null),Ca=null,wa=null;function Ta(e,t,n){O(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,D(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=T.S;T.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=ke(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?O(Za,Za.current):O(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(i(460)),no=Error(i(474)),ro=Error(i(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(i(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(i(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&so(i)===t.type)?(t=a(t,n.props),ho(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=Wi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case ae:return t=Ji(t,e.mode,n),t.return=e,t;case he:return t=so(t),f(e,t,n)}if(Te(t)||Se(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===ue)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=so(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===ue)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=so(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===ue)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&oa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&oa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&oa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&oa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ho(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&so(l)===r.type){n(e,r.sibling),c=a(r,o.props),ho(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=Gi(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=so(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(l=Se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===ue)return _(e,r,Na(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=w({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=ke(null),No=ke(0);function Po(e,t){e=od,O(No,e),O(Mo,t),od=e|t.baseLanes}function Fo(){O(No,od),O(Mo,Mo.current)}function Io(){od=No.current,D(Mo),D(No)}var Lo=ke(null),Ro=null;function zo(e){var t=e.alternate;O(Wo,Wo.current&1),O(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){O(Wo,Wo.current),O(Lo,Lo.current)}function Uo(e){D(Lo),Ro===e&&(Ro=null),D(Wo)}var Wo=ke(0);function Go(e,t){O(Lo,Lo.current),O(Wo,t)}function Ko(e){D(Wo),D(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(i(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){T.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,L=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=xc,o=t(n,r)}while(Xo);return o}function os(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Ma(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Yr(o,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Yr(o,t.memoizedState)||(B=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=F,a=z(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Yr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,B=!0),a=a.queue,Ws(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function ws(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){k(!0);try{n()}finally{k(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(hc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break e}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){k(!0);try{e()}finally{k(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Yr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Yr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,mc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(i(476));nc(e,ac(e).queue,t,Ee,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),G===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(i(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){k(!0);try{e()}finally{k(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){k(!0);try{n(t)}finally{k(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=us();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=aa,r=ia;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){Oi(e)}function Oc(e){console.error(e)}function kc(e){Oi(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(i(423),{cause:r}),xa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xi(r,n),a=Mc(e.stateNode,r,a),Eo(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ma&&(e=Error(i(422),{cause:r}),xa(Xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Xi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Nc(a),Pc(a,e,n,r),Eo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(i(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&ca(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(B||ka(e,t,n,!1),a=(n&e.childLanes)!==0,B||a){if(Mo.current===null){if(r=G,r!==null&&(s=Tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),Ic;Kd()}t=Gc(e,t,n)}else e=o.treeContext,M=lm(s.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Gi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,vo(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,xa({value:a,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=Tt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Fi(e,a),Pd(r,e,a),Ic;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,M=lm(o.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=nl(t,a.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ea:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=Rc(null,t,e,r,n);break e}if(a===me){t.tag=14,t=zc(null,t,e,r,n);break e}if(a===ue){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ec(r,t.pendingProps),Xc(e,t,r,a,n);case 3:e:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,P,r),r!==o.cache&&Oa(t,[P],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==a){a=Xi(Error(i(424)),t),xa(a),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=lm(e.firstChild),da=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ya(),r===a){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),da=t,pa=!0,a=M,Sp(t.type)?(um=a,M=lm(r.firstChild)):M=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?a=!1:(t.stateNode=r,da=t,M=lm(r.firstChild),pa=!1,a=!0)),a||ha(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=rs(e,t,os,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,da=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ja(t),a=Ma(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(a=Qa(),a===null&&(a=G,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},xo(t),Ta(t,P,a)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,P,r),r!==a.cache&&Oa(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ae.current,va(t)?ga(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,va(t))ga(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[jt]=t,o[Mt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=da,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!N)return V(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=Wo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,o):(n=o,O(Lo,t),O(Wo,n),Ro===null&&(Ro=t)),N&&oa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&D(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&D(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;default:return null}}function Cl(e,t){switch(la(t),t.tag){case 3:Ea(P),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&D(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Ec(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Di(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(ot&&typeof ot.onCommitFiberUnmount==`function`)try{ot.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[jt]=e,Gt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[jt]=e,Gt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),A=!1;break;case 4:a=cu,cu=su,r=tn(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,A&&pu&&(mu=!0),A=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=tn(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Di(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&A&&(e.flags|=4),pu=o,A=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:T.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),xt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Xe(),10<a)){if(Rd(r,t,ud,!rd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Hi(e.current,null),q=t,J=0,nd=null,rd=!1,id=gt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=_t(e,t),Mi(),n}function Hd(e,t){F=null,T.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Xi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=T.H;return T.H=vc,e===null?vc:e}function Gd(){var e=T.A;return T.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Mi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Xe()+500,Vd(e,t)):id=gt(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ao(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,T.H=r,T.A=a,W=n,K===null?(G=null,q=0,Mi(),Y):0}function Xd(){for(;K!==null&&!Je();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===da&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Ui(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Xi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Xi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot==`function`)try{ot.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),ot&&typeof ot.onPostCommitFiberRoot==`function`)try{ot.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{E.p=a,T.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Xi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Xe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Fi(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ht(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Dt(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ht(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new qn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Vt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),s=[];e:{var c=xi.get(e);if(c!==void 0){var l=qn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:l=dr;break;case`focusin`:u=`focus`,l=nr;break;case`focusout`:u=`blur`,l=nr;break;case`beforeblur`:case`afterblur`:l=nr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=er;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=tr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=mr;break;case mi:case hi:case gi:l=rr;break;case bi:l=hr;break;case`scroll`:case`scrollend`:l=Yn;break;case`wheel`:l=gr;break;case`copy`:case`cut`:case`paste`:l=ir;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=fr;break;case`submit`:l=pr;break;case`toggle`:case`beforetoggle`:l=_r}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Vt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=er,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=fr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ut(c),h=l==null?u:Ut(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?C(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ut(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Lr;else if(jr(c)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Cn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ut(r):window,e){case`focusin`:(jr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(s,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(s,n,i)}var y;if(yr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Dr?Tr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Sr&&n.locale!==`ko`&&(Dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Dr&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Dr=!0)),v=Jf(r,b),0<v.length&&(b=new ar(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Er(n),y!==null&&(b.data=y)))),(y=xr?Or(e,n):kr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ar(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:Sn(e,r,o);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:an(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:an(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:an(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:an(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Sn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_n(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=C(n,a,S),t===null?t=!1:(h(t,!0,te,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=C(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var a=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Gt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Gt(a),a):(r=n,(a=vm.get(o))&&(r=w({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Gt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?(e=Ri,e):Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),ot=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Dc,s=Oc,c=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,b=/^[\\/]{2}/;function x(e,t){return t+e.replace(/\\/g,`/`)}var ee=`popstate`;function te(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ne(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return ie(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:ae(t)}return se(t,n,null,e)}function S(e,t){if(e===!1||e==null)throw Error(t)}function C(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function w(){return Math.random().toString(36).substring(2,10)}function re(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ie(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?oe(t):t,state:n,key:t&&t.key||r||w(),mask:i}}function ae({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function oe(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function se(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=te(e)?e:ie(h.location,e,t);n&&n(r,e),l=u()+1;let d=re(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=te(e)?e:ie(h.location,e,t);n&&n(r,e),l=u();let i=re(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return ce(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function ce(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),S(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:ae(t);return i=i.replace(/ $/,`%20`),!n&&b.test(i)&&(i=r+i),new URL(i,r)}var le=new URL(`http://localhost`);function ue(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),le)}catch{return le}}function de(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function fe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function pe(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!y.test(t))return;let r;try{r=new URL(e,le)}catch{return}if(!fe(e,r))throw Error(`External navigation is not allowed`)}function me(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!de(i,n),s=!de(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!fe(e,i)||!de(i,a)))throw Error(`External navigation is not allowed`)}function he(e,t,n=`/`){return ge(e,t,n,!1)}function ge(e,t,n,r,i){let a=Me((typeof t==`string`?oe(t):t).pathname||`/`,n);if(a==null)return null;let o=i??_e(e),s=null,c=je(a);for(let e=0;s==null&&e<o.length;++e)s=Oe(o[e],c,r);return s}function _e(e){let t=ve(e);return be(t),t}function ve(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;S(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Be([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(S(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ve(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:Ee(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Ae(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ye(e.path))a(e,t,!0,n)}),t}function ye(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ye(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function be(e){e.sort((e,t)=>e.score===t.score?De(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var xe=/^:[\w-]+$/,Se=3,Ce=2,we=1,Te=10,T=-2,E=e=>e===`*`;function Ee(e,t){let n=e.split(`/`),r=n.length;return n.some(E)&&(r+=T),t&&(r+=Ce),n.filter(e=>!E(e)).reduce((e,t)=>e+(xe.test(t)?Se:t===``?we:Te),r)}function De(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Oe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?O(u,l,s.matcher,s.compiledParams):D(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=D({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Be([a,d.pathname]),pathnameBase:He(Be([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Be([a,d.pathnameBase]))}return o}var ke=12;function D(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>ke)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${ke} optional segments.`);let[i,a]=Ae(n,e.caseSensitive,e.end);return O(e,t,i,a)}function O(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ve(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ve(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ae(e,t=!1,n=!0){C(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function je(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return C(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Me(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ne(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?oe(e):e,a;return n?(n=ze(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Pe(n.substring(1),`/`):Pe(n,t)):a=t,{pathname:a,search:Ue(r),hash:We(i)}}function Pe(e,t){let n=Ve(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Fe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ie(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Le(e){let t=Ie(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Re(e,t,n,r=!1){let i;typeof e==`string`?i=oe(e):(i={...e},S(!i.pathname||!i.pathname.includes(`?`),Fe(`?`,`pathname`,`search`,i)),S(!i.pathname||!i.pathname.includes(`#`),Fe(`#`,`pathname`,`hash`,i)),S(!i.search||!i.search.includes(`#`),Fe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ne(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var ze=e=>e.replace(/[\\/]{2,}/g,`/`),Be=e=>ze(e.join(`/`));function Ve(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var He=e=>Ve(e).replace(/^\/*/,`/`),Ue=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,We=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ge=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ke(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function qe(e){return Be(e.map(e=>e.route.path).filter(Boolean))||`/`}var Je=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ye(e,t){let n=e;if(typeof n!=`string`||!y.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Je)try{let e=new URL(window.location.href),r=b.test(n)?new URL(x(n,e.protocol)):new URL(n),a=Me(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{C(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Xe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Xe);var Ze=[`GET`,...Xe];new Set(Ze);var Qe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function $e(e){try{return Qe.includes(new URL(e).protocol)}catch{return!1}}var et=_.createContext(null);et.displayName=`DataRouter`;var tt=_.createContext(null);tt.displayName=`DataRouterState`;var nt=_.createContext(!1);function rt(){return _.useContext(nt)}var it=_.createContext({isTransitioning:!1});it.displayName=`ViewTransition`;var at=_.createContext(new Map);at.displayName=`Fetchers`;var ot=_.createContext(null);ot.displayName=`Await`;var k=_.createContext(null);k.displayName=`Navigation`;var st=_.createContext(null);st.displayName=`Location`;var ct=_.createContext({outlet:null,matches:[],isDataRoute:!1});ct.displayName=`Route`;var lt=_.createContext(null);lt.displayName=`RouteError`;var ut=`REACT_ROUTER_ERROR`,dt=`REDIRECT`,ft=`ROUTE_ERROR_RESPONSE`;function pt(e){if(e.startsWith(`${ut}:${dt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function mt(e){if(e.startsWith(`${ut}:${ft}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ge(t.status,t.statusText,t.data)}catch{}}function ht(e,{relative:t}={}){S(gt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(k),{hash:i,pathname:a,search:o}=Ct(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Be([n,a])),r.createHref({pathname:s,search:o,hash:i})}function gt(){return _.useContext(st)!=null}function _t(){return S(gt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(st).location}var vt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function yt(e){_.useContext(k).static||_.useLayoutEffect(e)}function bt(){let{isDataRoute:e}=_.useContext(ct);return e?Bt():xt()}function xt(){S(gt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(et),{basename:t,navigator:n}=_.useContext(k),{matches:r}=_.useContext(ct),{pathname:i}=_t(),a=JSON.stringify(Le(r)),o=_.useRef(!1);return yt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(C(o.current,vt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Re(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Be([t,c.pathname])),me(typeof r==`string`?r:ae(r),n.createHref(c),ue(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function St(){let{matches:e}=_.useContext(ct);return e[e.length-1]?.params??{}}function Ct(e,{relative:t}={}){let{matches:n}=_.useContext(ct),{pathname:r}=_t(),i=JSON.stringify(Le(n));return _.useMemo(()=>Re(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function wt(e,t){return Tt(e,t)}function Tt(e,t,n){S(gt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(k),{matches:i}=_.useContext(ct),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Ht(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=_t(),d;if(t){let e=typeof t==`string`?oe(t):t;S(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):he(e,{pathname:p});C(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),C(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Mt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Be([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Be([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(st.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Et(){let e=zt(),t=Ke(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var Dt=_.createElement(Et,null),Ot=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=mt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(ct.Provider,{value:this.props.routeContext},_.createElement(lt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(At,{error:e},t):t}};Ot.contextType=nt;var kt=new WeakMap;function At({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(k);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=pt(t.digest);if(e){let i=kt.get(t);if(i)throw i;let a=Ye(e.location,n),o=a.absoluteURL||a.to;if(me(e.location,o,ue(r),`allow-explicit`),$e(o))throw Error(`Invalid redirect location`);if(Je&&!kt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw kt.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function jt({routeContext:e,match:t,children:n}){let r=_.useContext(et);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(ct.Provider,{value:e},n)}function Mt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);S(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:qe(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Dt,o&&(s<0&&c===0?(Ht(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(jt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Ot,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Nt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Pt(e){let t=_.useContext(et);return S(t,Nt(e)),t}function Ft(e){let t=_.useContext(tt);return S(t,Nt(e)),t}function It(e){let t=_.useContext(ct);return S(t,Nt(e)),t}function Lt(e){let t=It(e),n=t.matches[t.matches.length-1];return S(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Rt(){return Lt(`useRouteId`)}function zt(){let e=_.useContext(lt),t=Ft(`useRouteError`),n=Lt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Bt(){let{router:e}=Pt(`useNavigate`),t=Lt(`useNavigate`),n=_.useRef(!1);return yt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{C(n.current,vt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Vt={};function Ht(e,t,n){!t&&!Vt[e]&&(Vt[e]=!0,C(!1,n))}_.memo(Ut);function Ut({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Tt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Wt(e){S(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Gt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){S(!gt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=oe(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Me(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return C(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(k.Provider,{value:c},_.createElement(st.Provider,{children:t,value:h}))}function Kt({children:e,location:t}){return wt(qt(e),t)}_.Component;function qt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,qt(e.props.children,i));return}S(e.type===Wt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),S(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=qt(e.props.children,i)),n.push(a)}),n}var Jt=`get`,Yt=`application/x-www-form-urlencoded`;function Xt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Zt(e){return Xt(e)&&e.tagName.toLowerCase()===`button`}function Qt(e){return Xt(e)&&e.tagName.toLowerCase()===`form`}function $t(e){return Xt(e)&&e.tagName.toLowerCase()===`input`}function en(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function A(e,t){return e.button===0&&(!t||t===`_self`)&&!en(e)}function tn(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function nn(e,t){let n=tn(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var rn=null;function an(){if(rn===null)try{new FormData(document.createElement(`form`),0),rn=!1}catch{rn=!0}return rn}var on=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function sn(e){return e!=null&&!on.has(e)?(C(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Yt}"`),null):e}function cn(e,t){let n,r,i,a,o;if(Qt(e)){let o=e.getAttribute(`action`);r=o?Me(o,t):null,n=e.getAttribute(`method`)||Jt,i=sn(e.getAttribute(`enctype`))||Yt,a=new FormData(e)}else if(Zt(e)||$t(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Me(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Jt,i=sn(e.getAttribute(`formenctype`))||sn(o.getAttribute(`enctype`))||Yt,a=new FormData(o,e),!an()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Xt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Jt,r=null,i=Yt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function ln(e,t){if(e===!1||e==null)throw Error(t)}function un(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Me(i.pathname,t)===`/`?`${Ve(t)}/_root.${r}`:`${Ve(i.pathname)}.${r}`,i}async function dn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function fn(e){return e!=null&&typeof e.page==`string`}function pn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function mn(e,t,n){return yn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await dn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(pn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function hn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function gn(e,t,{includeHydrateFallback:n}={}){return _n(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function _n(e){return[...new Set(e)]}function vn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function yn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!fn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(vn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function bn(){let e=_.useContext(et);return ln(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function xn(){let e=_.useContext(tt);return ln(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Sn=_.createContext(void 0);Sn.displayName=`FrameworkContext`;function Cn(){let e=_.useContext(Sn);return ln(e,`You must render this element inside a <HydratedRouter> element`),e}function wn(e,t){let n=_.useContext(Sn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Tn(s,p),onBlur:Tn(c,m),onMouseEnter:Tn(l,p),onMouseLeave:Tn(u,m),onTouchStart:Tn(d,p)}]:[a,f,{}]:[!1,f,{}]}function Tn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function En({page:e,...t}){let n=rt(),{nonce:r}=Cn(),{router:i}=bn(),a=_.useMemo(()=>he(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(On,{page:e,matches:a,...t}):_.createElement(kn,{page:e,matches:a,...t})):null}function Dn(e){let{manifest:t,routeModules:n}=Cn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return mn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function On({page:e,matches:t,...n}){let r=_t(),{future:i}=Cn(),{basename:a}=bn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=un(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function kn({page:e,matches:t,...n}){let r=_t(),{future:i,manifest:a,routeModules:o}=Cn(),{basename:s}=bn(),{loaderData:c,matches:l}=xn(),u=_.useMemo(()=>hn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>hn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=un(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>gn(d,a),[d,a]),m=Dn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function An(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{jn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function Mn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ne({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Gt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var Nn=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(k),b=typeof l==`string`&&y.test(l),x=Ye(l,h);l=x.to;let ee=ht(l,{relative:r}),te=_t(),ne=null;if(o){let e=Re(o,[],te.mask?te.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Be([h,e.pathname])),ne=g.createHref(e)}let[S,C,w]=wn(n,p),re=Rn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function ie(t){e&&e(t),t.defaultPrevented||re(t)}let ae=!(x.isExternal||i),oe=(ae?ne:void 0)||x.absoluteURL||ee;pe(oe);let se=_.createElement(`a`,{...p,...w,href:oe,onClick:ae?ie:e,ref:An(m,C),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return S&&!b?_.createElement(_.Fragment,null,se,_.createElement(En,{page:ee})):se});Nn.displayName=`Link`;var Pn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Ct(a,{relative:c.relative}),d=_t(),f=_.useContext(tt),{navigator:p,basename:m}=_.useContext(k),h=f!=null&&Wn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Me(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,ee=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),te={isActive:x,isPending:ee,isTransitioning:h},ne=x?e:void 0,S;S=typeof n==`function`?n(te):[n,x?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let C=typeof i==`function`?i(te):i;return _.createElement(Nn,{...c,"aria-current":ne,className:S,ref:l,style:C,to:a,viewTransition:o},typeof s==`function`?s(te):s)});Pn.displayName=`NavLink`;var Fn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Jt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(k),g=Hn(),v=Un(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&y.test(s);return _.createElement(`form`,{ref:m,method:b,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});Fn.displayName=`Form`;function In(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ln(e){let t=_.useContext(et);return S(t,In(e)),t}function Rn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=bt(),d=_t(),f=Ct(e,{relative:o});return _.useCallback(p=>{if(A(p,t)){p.preventDefault();let t=n===void 0?ae(d)===ae(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function zn(e){C(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=_.useRef(tn(e)),n=_.useRef(!1),r=_t(),i=_.useMemo(()=>nn(r.search,n.current?null:t.current),[r.search]),a=bt();return[i,_.useCallback((e,t)=>{let r=tn(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var Bn=0,Vn=()=>`__${String(++Bn)}__`;function Hn(){let{router:e}=Ln(`useSubmit`),{basename:t}=_.useContext(k),n=Rt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=cn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Vn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Un(e,{relative:t}={}){let{basename:n}=_.useContext(k),r=_.useContext(ct);S(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Ct(e||`.`,{relative:t})},o=_t();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Be([n,a.pathname]));let s=ae(a);return pe(s),s}function Wn(e,{relative:t}={}){let n=_.useContext(it);S(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Ln(`useViewTransitionState`),i=Ct(e,{relative:t});if(!n.isTransitioning)return!1;let a=Me(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Me(n.nextLocation.pathname,r)||n.nextLocation.pathname;return D(i.pathname,o)!=null||D(i.pathname,a)!=null}var Gn=[{id:`gayatri-mantram`,teluguTitle:`శ్రీ గాయత్రీ మంత్రం`,teluguContent:`ఓం భూర్భువస్సువః |
తత్సవితుర్వరేణ్యం |
భర్గో దేవస్య ధీమహి |
ధియో యో నః ప్రచోదయాత్ ||`,englishTitle:`Sri Gayatri Mantram`,englishContent:`Om Bhur Bhuvah Suvaha |
Tat Savitur Varenyam |
Bhargo Devasya Dheemahi |
Dhiyo Yo Nah Prachodayat ||`,audio:`/bakthimargam/audio/gayatrimantram.mp3`},{id:`hanuman-chalisa`,teluguTitle:`హనుమాన్ చాలీసా`,teluguContent:`
            దోహా
              శ్రీ గురు చరణ సరోజ రజ నిజమన ముకుర సుధారి ।
              వరణౌ రఘువర విమలయశ జో దాయక ఫలచారి ॥
              బుద్ధిహీన తనుజానికై సుమిరౌ పవన కుమార ।
              బల బుద్ధి విద్యా దేహు మోహి హరహు కలేశ వికార ॥

              ధ్యానం
              అతులిత బలధామం స్వర్ణ శైలాభ దేహమ్ ।
              దనుజ వన కృశానుం జ్ఞానినా-మగ్రగణ్యమ్ ॥
              సకల గుణ నిధానం వానరాణా-మధీశమ్ ।
              రఘుపతి ప్రియ భక్తం వాతజాతం నమామి ॥

              గోష్పదీకృత వారాశిం మశకీకృత రాక్షసమ్ ।
              రామాయణ మహామాలా రత్నం వందే-(అ)నిలాత్మజమ్ ॥
              యత్ర యత్ర రఘునాథ కీర్తనం తత్ర తత్ర కృతమస్తకాంజలిమ్ ।
              భాష్పవారి పరిపూర్ణ లోచనం మారుతిం నమత రాక్షసాంతకమ్ ॥

              మనోజవం మారుత తుల్యవేగమ్ ।
              జితేంద్రియం బుద్ధిమతాం వరిష్ఠమ్ ॥
              వాతాత్మజం వానరయూథ ముఖ్యమ్ ।
              శ్రీ రామ దూతం శిరసా నమామి ॥

              చౌపాఈ
              జయ హనుమాన జ్ఞాన గుణ సాగర ।
              జయ కపీశ తిహు లోక ఉజాగర ॥ 1 ॥

              రామదూత అతులిత బలధామా ।
              అంజని పుత్ర పవనసుత నామా ॥ 2 ॥

              మహావీర విక్రమ బజరంగీ ।
              కుమతి నివార సుమతి కే సంగీ ॥3 ॥

              కంచన వరణ విరాజ సువేశా ।
              కానన కుండల కుంచిత కేశా ॥ 4 ॥

              హాథవజ్ర ఔ ధ్వజా విరాజై । [ఔరు]
              కాంధే మూంజ జనేవూ సాజై ॥ 5॥

              శంకర సువన కేసరీ నందన । [శంకర స్వయం]
              తేజ ప్రతాప మహాజగ వందన ॥ 6 ॥

              విద్యావాన గుణీ అతి చాతుర ।
              రామ కాజ కరివే కో ఆతుర ॥ 7 ॥

              ప్రభు చరిత్ర సునివే కో రసియా ।
              రామలఖన సీతా మన బసియా ॥ 8॥

              సూక్ష్మ రూపధరి సియహి దిఖావా ।
              వికట రూపధరి లంక జలావా ॥ 9 ॥

              భీమ రూపధరి అసుర సంహారే ।
              రామచంద్ర కే కాజ సంవారే ॥ 10 ॥

              లాయ సంజీవన లఖన జియాయే ।
              శ్రీ రఘువీర హరషి ఉరలాయే ॥ 11 ॥

              రఘుపతి కీన్హీ బహుత బడాయీ (ఈ) ।
              తుమ మమ ప్రియ భరత సమ భాయీ ॥ 12 ॥

              సహస్ర వదన తుమ్హరో యశగావై ।
              అస కహి శ్రీపతి కంఠ లగావై ॥ 13 ॥

              సనకాదిక బ్రహ్మాది మునీశా ।
              నారద శారద సహిత అహీశా ॥ 14 ॥

              యమ కుబేర దిగపాల జహాం తే ।
              కవి కోవిద కహి సకే కహాం తే ॥ 15 ॥

              తుమ ఉపకార సుగ్రీవహి కీన్హా ।
              రామ మిలాయ రాజపద దీన్హా ॥ 16 ॥

              తుమ్హరో మంత్ర విభీషణ మానా ।
              లంకేశ్వర భయే సబ జగ జానా ॥ 17 ॥

              యుగ సహస్ర యోజన పర భానూ ।
              లీల్యో తాహి మధుర ఫల జానూ ॥ 18 ॥

              ప్రభు ముద్రికా మేలి ముఖ మాహీ ।
              జలధి లాంఘి గయే అచరజ నాహీ ॥ 19 ॥

              దుర్గమ కాజ జగత కే జేతే ।
              సుగమ అనుగ్రహ తుమ్హరే తేతే ॥ 20 ॥

              రామ దుఆరే తుమ రఖవారే ।
              హోత న ఆజ్ఞా బిను పైసారే ॥ 21 ॥

              సబ సుఖ లహై తుమ్హారీ శరణా ।
              తుమ రక్షక కాహూ కో డర నా ॥ 22 ॥

              ఆపన తేజ సమ్హారో ఆపై ।
              తీనోం లోక హాంక తే కాంపై ॥ 23 ॥

              భూత పిశాచ నికట నహి ఆవై ।
              మహవీర జబ నామ సునావై ॥ 24 ॥

              నాసై రోగ హరై సబ పీరా ।
              జపత నిరంతర హనుమత వీరా ॥ 25 ॥

              సంకట సే హనుమాన ఛుడావై ।
              మన క్రమ వచన ధ్యాన జో లావై ॥ 26 ॥

              సబ పర రామ తపస్వీ రాజా ।
              తినకే కాజ సకల తుమ సాజా ॥ 27 ॥

              ఔర మనోరథ జో కోయి లావై ।
              తాసు అమిత జీవన ఫల పావై ॥ 28 ॥

              చారో యుగ ప్రతాప తుమ్హారా ।
              హై పరసిద్ధ జగత ఉజియారా ॥ 29 ॥

              సాధు సంత కే తుమ రఖవారే ।
              అసుర నికందన రామ దులారే ॥ 30 ॥

              అష్టసిద్ధి నవ నిధి కే దాతా ।
              అస వర దీన్హ జానకీ మాతా ॥ 31 ॥

              రామ రసాయన తుమ్హారే పాసా ।
              సదా రహో రఘుపతి కే దాసా ॥ 32 ॥ [సాద రహో]

              తుమ్హరే భజన రామకో పావై ।
              జన్మ జన్మ కే దుఖ బిసరావై ॥ 33 ॥

              అంత కాల రఘుపతి పురజాయీ । [రఘువర]
              జహాం జన్మ హరిభక్త కహాయీ ॥ 34 ॥

              ఔర దేవతా చిత్త న ధరయీ ।
              హనుమత సేయి సర్వ సుఖ కరయీ ॥ 35 ॥

              సంకట క(హ)టై మిటై సబ పీరా ।
              జో సుమిరై హనుమత బల వీరా ॥ 36 ॥

              జై జై జై హనుమాన గోసాయీ ।
              కృపా కరహు గురుదేవ కీ నాయీ ॥ 37 ॥

              యహ శత వార పాఠ కర కోయీ । [జో]
              ఛూటహి బంది మహా సుఖ హోయీ ॥ 38 ॥

              జో యహ పడై హనుమాన చాలీసా ।
              హోయ సిద్ధి సాఖీ గౌరీశా ॥ 39 ॥

              తులసీదాస సదా హరి చేరా ।
              కీజై నాథ హృదయ మహ డేరా ॥ 40 ॥

              దోహా
              పవన తనయ సంకట హరణ - మంగళ మూరతి రూప్ ।
              రామ లఖన సీతా సహిత - హృదయ బసహు సురభూప్ ॥
              
              సియావర రామచంద్రకీ జయ । పవనసుత హనుమానకీ జయ । 
              బోలో భాయీ సబ సంతనకీ జయ ।`,englishTitle:`Hanuman Chalisa`,englishContent:`Doha

Shri guru charan saraj raj, Nij manu mukur sudhare |
Barnau raghubar bimal jasu, Jo dhayak phal chare ||
Budhihien tanu jaanke, Sumerao pavan-kumar |
Bal budhi vidhya dehu mohe, Harhu kales bikar ||

Chopai

Jai hanuman gyan gun sagar | 
Jai kapise tehu lok ujagar ||

Ram dut atulit bal dhama |
Anjani putra pavan sut nama ||

Mahabir bikram bajragee |
Kumati nivas sumati ke sangi ||

Kanchan baran biraj subesa |
Kann kundal kunchit kesa ||

Haat vajar ao dheja biraje |
Kandhe muj janeu sajee ||

Sankar suvan kesrinandan |
Tej pratap maha jag bandhan ||

Vidhyavan gune aati chatur |
Ram kaaj kaibe ko aatur ||

Prabhu charit sunibe ko rasiya |
Ram lakhan sita maan basiya ||

Susham roop dhari siyahi dhikhava |
Bikat roop dhari lank jarava ||

Bhim roop dhari asur sahare |
Ramchandra ke kaaj savare ||

Laye sanjeevan lakhan jiyaye |
Shriraghuvir harsha ure laye ||

Raghupati kinhe bahut badai |
Tum mam preye bharat sam bhai ||

Sahart badan tumarhu jas gavey |
Aas kahi shripati kant lagavey ||

Sankadeek bhramadhi munisa |
Narad sarad sahit ahisa ||

Jam kuber digpal jaha thi |
Kavi kovid kahi sake kaha thi ||

Tum upkar sughuv kehina |
Ram milaye raj pad denha ||

Tumraho mantra vibhekshan mana |
Lankeshvar bhaye sab jag jaan ||

Jug sahes jojan per bhanu |
Linyo tahi madhur phal janu ||

Prabhu mudrika meli mukh mahi |
Jaldhi ladhi gaye acraj nahi ||

Durgam kaaj jagat ke jete |
Sugam anugrah tumre tete ||

Ram duaare tum rakhvare |
Hoot na aagya binu pasare ||

Sab sukh lahai tumhre sarna |
Tum rchak kahu ko daarna ||

Aapan tej samharo aape |
Teno lok hakte kape ||

Bhut pesach nikat nahi aaveh |
Mahavir jab naam sunaveh ||

Nase rog hare sab peera |
Japat nirantar hanumat bal bira ||

Sankat se hanuman chudave |
Maan kam bachan dayan jo lavey ||

Sab per ram tapasvi raja |
Tin ke kaaj sakal tum saja ||

Aur manorat jo kayi lave |
Tasuye amit jeevan phal pavey ||

Charo guj pratap tumarah |
Hai prasidh jagat ujeyara ||

Sadhu sant ke tum rakhvare |
Asur nikandan ram dulare ||

Ashat sidhi navnidhi ke data |
As var deen jaanki mata ||

Ram rasayan tumhre pasa |
Sada raho raghupati ke dasa ||

Tumreh bhajan ram ko bhavey |
Janam janam ke dukh bisravey ||

Ant kaal raghubar pur jaie |
Jaha janam hari bhagat kahaei ||

Aur devta chitna dhareyo |
Hanumat seye sarav sukh karaei ||

Sankat kate mite sab pera |
Jo sumere hanumat balbira ||

Jai jai jai hanuman gusai |
Kripa karo guru dev ke naai ||

Jo sat bar pat kar koi |
Chutehi bandhi maha sukh hoai ||

Jo yahe pade hanuman chalisa |
Hoye sidhi sa ke goresa ||

Tulsidas sada hari chera |
Kijeye nath hridaye maha dera ||

Doha
Pavantnaye sankat haran, Mangal murti roop |
Ram lakhan sita sahet, Hridaye basau sur bhup ||`,audio:`/bakthimargam/audio/hanumanchalisa.mp3`},{id:`govinda-namalu`,teluguTitle:`గోవింద నామాలు`,teluguContent:`గోవిందా హరి గోవిందా |
గోకులనందన గోవిందా |

శ్రీ శ్రీనివాసా గోవిందా |
శ్రీ వేంకటేశా గోవిందా |
భక్తవత్సలా గోవిందా |
భాగవతప్రియ గోవిందా || ౧

నిత్యనిర్మలా గోవిందా |
నీలమేఘశ్యామ గోవిందా |
పురాణపురుషా గోవిందా |
పుండరీకాక్ష గోవిందా || ౨

నందనందనా గోవిందా |
నవనీతచోర గోవిందా |
పశుపాలక శ్రీ గోవిందా |
పాపవిమోచన గోవిందా || ౩

దుష్టసంహార గోవిందా |
దురితనివారణ గోవిందా |
శిష్టపరిపాలక గోవిందా |
కష్టనివారణ గోవిందా || ౪

వజ్రమకుటధర గోవిందా |
వరాహమూర్తి గోవిందా |
గోపీజనలోల గోవిందా |
గోవర్ధనోద్ధార గోవిందా || ౫

దశరథనందన గోవిందా |
దశముఖమర్దన గోవిందా |
పక్షివాహన గోవిందా |
పాండవప్రియ గోవిందా || ౬

మత్స్య కూర్మ గోవిందా |
మధుసూదన హరి గోవిందా |
వరాహ నరసింహ గోవిందా |
వామన భృగురామ గోవిందా || ౭

బలరామానుజ గోవిందా |
బౌద్ధకల్కిధర గోవిందా |
వేణుగానప్రియ గోవిందా |
వేంకటరమణా గోవిందా || ౮

సీతానాయక గోవిందా |
శ్రితపరిపాలక గోవిందా |
దరిద్రజనపోషక గోవిందా |
ధర్మసంస్థాపక గోవిందా || ౯

అనాథరక్షక గోవిందా |
ఆపద్బాంధవ గోవిందా |
శరణాగతవత్సల గోవిందా |
కరుణాసాగర గోవిందా || ౧౦

కమలదళాక్ష గోవిందా |
కామితఫలదా గోవిందా |
పాపవినాశక గోవిందా |
పాహి మురారే గోవిందా || ౧౧

శ్రీముద్రాంకిత గోవిందా |
శ్రీవత్సాంకిత గోవిందా |
ధరణీనాయక గోవిందా |
దినకరతేజా గోవిందా || ౧౨

పద్మావతిప్రియ గోవిందా |
ప్రసన్నమూర్తీ గోవిందా |
అభయహస్త గోవిందా |
అక్షయవరద గోవిందా || ౧౩ [మత్స్యావతారా]

శంఖచక్రధర గోవిందా |
శార్ఙ్గగదాధర గోవిందా |
విరజాతీర్థస్థ గోవిందా |
విరోధిమర్దన గోవిందా || ౧౪

సాలగ్రామధర గోవిందా |
సహస్రనామా గోవిందా |
లక్ష్మీవల్లభ గోవిందా |
లక్ష్మణాగ్రజ గోవిందా || ౧౫

కస్తూరితిలక గోవిందా |
కాంచనాంబరధర గోవిందా |
గరుడవాహన గోవిందా |
గజరాజరక్షక గోవిందా || ౧౬

వానరసేవిత గోవిందా |
వారధిబంధన గోవిందా |
సప్తగిరీశా గోవిందా | [ఏడుకొండలవాడ]
ఏకస్వరూపా గోవిందా || ౧౭

శ్రీరామకృష్ణా గోవిందా |
రఘుకులనందన గోవిందా |
ప్రత్యక్షదేవా గోవిందా |
పరమదయాకర గోవిందా || ౧౮

వజ్రకవచధర గోవిందా |
వైజయంతిమాల గోవిందా |
వడ్డికాసులవాడ గోవిందా |
వసుదేవతనయా గోవిందా || ౧౯

బిల్వపత్రార్చిత గోవిందా |
భిక్షుకసంస్తుత గోవిందా |
స్త్రీపుంరూపా గోవిందా |
శివకేశవమూర్తి గోవిందా || ౨౦

బ్రహ్మాండరూపా గోవిందా |
భక్తరక్షక గోవిందా |
నిత్యకళ్యాణ గోవిందా |
నీరజనాభ గోవిందా || ౨౧

హథీరామప్రియ గోవిందా |
హరిసర్వోత్తమ గోవిందా |
జనార్దనమూర్తి గోవిందా |
జగత్సాక్షిరూప గోవిందా || ౨౨

అభిషేకప్రియ గోవిందా |
ఆపన్నివారణ గోవిందా |
రత్నకిరీటా గోవిందా |
రామానుజనుత గోవిందా || ౨౩

స్వయంప్రకాశా గోవిందా |
ఆశ్రితపక్ష గోవిందా |
నిత్యశుభప్రద గోవిందా |
నిఖిలలోకేశ గోవిందా || ౨౪

ఆనందరూపా గోవిందా |
ఆద్యంతరహితా గోవిందా |
ఇహపరదాయక గోవిందా |
ఇభరాజరక్షక గోవిందా || ౨౫

పరమదయాళో గోవిందా |
పద్మనాభహరి గోవిందా |
తిరుమలవాసా గోవిందా |
తులసీవనమాల గోవిందా || ౨౬

శేషసాయినే గోవిందా |
శేషాద్రినిలయా గోవిందా |
శ్రీనివాస శ్రీ గోవిందా |
శ్రీ వేంకటేశా గోవిందా || ౨౭

గోవిందా హరి గోవిందా |
గోకులనందన గోవిందా |`,englishTitle:`Govinda Namalu`,englishContent:`Govinda Hari Govinda |
Gokulanandana Govinda ||

Sri Srinivasa Govinda |
Sri Venkatesa Govinda |
Bhaktavatsala Govinda |
Bhagavatapriya Govinda || 1

Nityanirmala Govinda |
Neelameghashyama Govinda |
Puranapurusha Govinda |
Pundarikaksha Govinda || 2

Nandanandana Govinda |
Navaneethachora Govinda |
Pashupalaka Sri Govinda |
Papavimochana Govinda || 3

Dushtasamhara Govinda |
Duritanivarana Govinda |
Shishtaparipalaka Govinda |
Kashtanivarana Govinda || 4

Vajramakutadhara Govinda |
Varahamurthi Govinda |
Gopijanalola Govinda |
Govardhanoddhara Govinda || 5

Dasharathanandana Govinda |
Dashamukhamardana Govinda |
Pakshivahana Govinda |
Pandavapriya Govinda || 6

Matsya Kurma Govinda |
Madhusudana Hari Govinda |
Varaha Narasimha Govinda |
Vamana Bhrugurama Govinda || 7

Balaramanuja Govinda |
Bauddhakalkidhara Govinda |
Venuganapriya Govinda |
Venkataramana Govinda || 8

Seethanayaka Govinda |
Shritaparipalaka Govinda |
Daridrajanaposhaka Govinda |
Dharmasamsthapaka Govinda || 9

Anatharakshaka Govinda |
Aapatbandhava Govinda |
Sharanagathavatsala Govinda |
Karunasagara Govinda || 10

Kamaladalaksha Govinda |
Kamitaphalada Govinda |
Papavinashaka Govinda |
Pahimurare Govinda || 11

Srimudrankita Govinda |
Srivatsankita Govinda |
Dharaneenayaka Govinda |
Dinakaratheja Govinda || 12

Padmavathipriya Govinda |
Prasannamurthi Govinda |
Abhayahastha Govinda |
Akshayavarada Govinda || 13
[Matsyavatara]

Shankhuchakradhara Govinda |
Sharngagadadhara Govinda |
Virajateerthastha Govinda |
Virodhimardana Govinda || 14

Salagramadhara Govinda |
Sahasranama Govinda |
Lakshmivallabha Govinda |
Lakshmanagraja Govinda || 15

Kasturitilaka Govinda |
Kanchanambaradhara Govinda |
Garudavahana Govinda |
Gajarajarakshaka Govinda || 16

Vanarasevita Govinda |
Varadhibandhana Govinda |
Saptagireesha Govinda |
Edukondalavada Govinda || 17

Sri Ramakrishna Govinda |
Raghukulanandana Govinda |
Pratyakshadeva Govinda |
Paramadayakara Govinda || 18

Vajrakavachadhara Govinda |
Vaijayantimala Govinda |
Vaddikasulavada Govinda |
Vasudevatanaya Govinda || 19

Bilvapatrarchita Govinda |
Bhikshukasamstuta Govinda |
Stripumroopa Govinda |
Shivakeshavamurthi Govinda || 20

Brahmandaroopa Govinda |
Bhaktarakshaka Govinda |
Nityakalyana Govinda |
Neerajanabha Govinda || 21

Hathiramapriya Govinda |
Harisarvottama Govinda |
Janardanamurthi Govinda |
Jagatsakshiroopa Govinda || 22

Abhishekpriya Govinda |
Aapannivarana Govinda |
Ratnakireeta Govinda |
Ramanujanuta Govinda || 23

Svayamprakasha Govinda |
Ashritapaksha Govinda |
Nityashubhaprada Govinda |
Nikhilalokesha Govinda || 24

Anandaroopa Govinda |
Adyantarahita Govinda |
Ihaparadayaka Govinda |
Ibharajarakshaka Govinda || 25

Paramadayalo Govinda |
Padmanabha Hari Govinda |
Tirumalavasa Govinda |
Tulasivanamala Govinda || 26

Sheshashayine Govinda |
Sheshadrinilaya Govinda |
Srinivasa Sri Govinda |
Sri Venkatesa Govinda || 27

Govinda Hari Govinda |
Gokulanandana Govinda ||`,audio:`/bakthimargam/audio/govindanamalu.mp3`},{id:`venkateshwara ashtotharam`,teluguTitle:`శ్రీ వేంకటేశ్వర అష్టోత్తర శత నామావళి`,teluguContent:`ఓం శ్రీ వేంకటేశాయ నమః
ఓం శ్రీనివాసాయ నమః
ఓం లక్ష్మీపతయే నమః
ఓం అనామయాయ నమః
ఓం అమృతాశాయ నమః
ఓం జగద్వంద్యాయ నమః
ఓం గోవిందాయ నమః
ఓం శాశ్వతాయ నమః
ఓం ప్రభవే నమః
ఓం శేషాద్రినిలయాయ నమః (10)

ఓం దేవాయ నమః
ఓం కేశవాయ నమః
ఓం మధుసూదనాయ నమః
ఓం అమృతాయ నమః
ఓం మాధవాయ నమః
ఓం కృష్ణాయ నమః
ఓం శ్రీహరయే నమః
ఓం జ్ఞానపంజరాయ నమః
ఓం శ్రీవత్సవక్షసే నమః
ఓం సర్వేశాయ నమః

ఓం గోపాలాయ నమః
ఓం పురుషోత్తమాయ నమః
ఓం గోపీశ్వరాయ నమః
ఓం పరస్మై జ్యోతిషే నమః
ఓం వ్తెకుంఠ పతయే నమః
ఓం అవ్యయాయ నమః
ఓం సుధాతనవే నమః
ఓం యాదవేంద్రాయ నమః
ఓం నిత్య యౌవనరూపవతే నమః
ఓం చతుర్వేదాత్మకాయ నమః (30)

ఓం విష్ణవే నమః
ఓం అచ్యుతాయ నమః
ఓం పద్మినీప్రియాయ నమః
ఓం ధరాపతయే నమః
ఓం సురపతయే నమః
ఓం నిర్మలాయ నమః
ఓం దేవపూజితాయ నమః
ఓం చతుర్భుజాయ నమః
ఓం చక్రధరాయ నమః
ఓం త్రిధామ్నే నమః (40)

ఓం త్రిగుణాశ్రయాయ నమః
ఓం నిర్వికల్పాయ నమః
ఓం నిష్కళంకాయ నమః
ఓం నిరాంతకాయ నమః
ఓం నిరంజనాయ నమః
ఓం విరాభాసాయ నమః
ఓం నిత్యతృప్తాయ నమః
ఓం నిర్గుణాయ నమః
ఓం నిరుపద్రవాయ నమః
ఓం గదాధరాయ నమః (50)

ఓం శార్-ంగపాణయే నమః
ఓం నందకినే నమః
ఓం శంఖధారకాయ నమః
ఓం అనేకమూర్తయే నమః
ఓం అవ్యక్తాయ నమః
ఓం కటిహస్తాయ నమః
ఓం వరప్రదాయ నమః
ఓం అనేకాత్మనే నమః
ఓం దీనబంధవే నమః
ఓం ఆర్తలోకాభయప్రదాయ నమః (60)

ఓం ఆకాశరాజవరదాయ నమః
ఓం యోగిహృత్పద్మమందిరాయ నమః
ఓం దామోదరాయ నమః
ఓం జగత్పాలాయ నమః
ఓం పాపఘ్నాయ నమః
ఓం భక్తవత్సలాయ నమః
ఓం త్రివిక్రమాయ నమః
ఓం శింశుమారాయ నమః
ఓం జటామకుట శోభితాయ నమః
ఓం శంఖమద్యోల్లస-న్మంజుకింకిణ్యాఢ్యకరండకాయ నమః (70)

ఓం నీలమోఘశ్యామ తనవే నమః
ఓం బిల్వపత్రార్చన ప్రియాయ నమః
ఓం జగద్వ్యాపినే నమః
ఓం జగత్కర్త్రే నమః
ఓం జగత్సాక్షిణే నమః
ఓం జగత్పతయే నమః
ఓం చింతితార్థప్రదాయ నమః
ఓం జిష్ణవే నమః
ఓం దాశార్హాయ నమః
ఓం దశరూపవతే నమః (80)

ఓం దేవకీ నందనాయ నమః
ఓం శౌరయే నమః
ఓం హయగ్రీవాయ నమః
ఓం జనార్దనాయ నమః
ఓం కన్యాశ్రవణతారేజ్యాయ నమః
ఓం పీతాంబరధరాయ నమః
ఓం అనఘాయ నమః
ఓం వనమాలినే నమః
ఓం పద్మనాభాయ నమః
ఓం మృగయాసక్త మానసాయ నమః (90)

ఓం అశ్వారూఢాయ నమః
ఓం ఖడ్గధారిణే నమః
ఓం ధనార్జన సముత్సుకాయ నమః
ఓం ఘనసార లసన్మధ్యకస్తూరీ తిలకోజ్జ్వలాయ నమః
ఓం సచ్చితానందరూపాయ నమః
ఓం జగన్మంగళ దాయకాయ నమః
ఓం యజ్ఞరూపాయ నమః
ఓం యజ్ఞభోక్త్రే నమః
ఓం చిన్మయాయ నమః
ఓం పరమేశ్వరాయ నమః (100)

ఓం పరమార్థప్రదాయకాయ నమః
ఓం శాంతాయ నమః
ఓం శ్రీమతే నమః
ఓం దోర్దండ విక్రమాయ నమః
ఓం పరాత్పరాయ నమః
ఓం పరస్మై బ్రహ్మణే నమః
ఓం శ్రీవిభవే నమః
ఓం జగదీశ్వరాయ నమః (108)

ఇతి శ్రీవేంకటేశ్వరాష్టోత్తర శతనామావళిః సంపూర్ణః`,englishTitle:`Sri Venkateswara Ashtottara Shatanamavali`,englishContent:`Om Sri Venkateshaya Namah
Om Srinivasaya Namah
Om Lakshmipataye Namah
Om Anamayaya Namah
Om Amritashaya Namah
Om Jagadvandyaya Namah
Om Govindaya Namah
Om Shashvataya Namah
Om Prabhave Namah
Om Sheshadrinilayaya Namah (10)

Om Devaya Namah
Om Keshavaya Namah
Om Madhusudanaya Namah
Om Amritaya Namah
Om Madhavaya Namah
Om Krishnaya Namah
Om Sriharaye Namah
Om Jnanapanjaraya Namah
Om Srivatsavakshase Namah
Om Sarveshaya Namah (20)

Om Gopalaya Namah
Om Purushottamaya Namah
Om Gopishwaraya Namah
Om Parasmai Jyotishe Namah
Om Vaikunthapataye Namah
Om Avyayaya Namah
Om Sudhatanave Namah
Om Yadavendraya Namah
Om Nitya Yauvanaroopavate Namah
Om Chaturvedatmakaya Namah (30)

Om Vishnave Namah
Om Achyutaya Namah
Om Padminipriyaya Namah
Om Dharapataye Namah
Om Surapataye Namah
Om Nirmalaya Namah
Om Devapoojitaya Namah
Om Chaturbhujaya Namah
Om Chakradharaya Namah
Om Tridhamne Namah (40)

Om Trigunashrayaya Namah
Om Nirvikalpaya Namah
Om Nishkalankaya Namah
Om Nirantakaya Namah
Om Niranjanaya Namah
Om Virabhasaya Namah
Om Nityatruptaya Namah
Om Nirgunaya Namah
Om Nirupadravaya Namah
Om Gadadharaya Namah (50)

Om Sharngapanaye Namah
Om Nandakine Namah
Om Shankhadharakaya Namah
Om Anekamurtaye Namah
Om Avyaktaya Namah
Om Katihastaya Namah
Om Varapradaya Namah
Om Anekatmane Namah
Om Deenabandhave Namah
Om Artalokabhayapradaya Namah (60)

Om Akasharajavaradaya Namah
Om Yogihritpadmamandiraya Namah
Om Damodaraya Namah
Om Jagatpalaya Namah
Om Papaghnaya Namah
Om Bhaktavatsalaya Namah
Om Trivikramaya Namah
Om Shimshumaraya Namah
Om Jatamakuta Shobhitaya Namah
Om Shankhamadhyollasanmanjukinkinyadhya Karandakaya Namah (70)

Om Neelamoghashyama Tanave Namah
Om Bilvapatrarchana Priyaya Namah
Om Jagadvyapine Namah
Om Jagatkartre Namah
Om Jagatsakshine Namah
Om Jagatpataye Namah
Om Chintitarthapradaya Namah
Om Jishnave Namah
Om Dasharhaya Namah
Om Dasharoopavate Namah (80)

Om Devaki Nandanaya Namah
Om Shauraye Namah
Om Hayagrivaya Namah
Om Janardanaya Namah
Om Kanyashravanatarejyaya Namah
Om Pitambaradharaya Namah
Om Anaghaya Namah
Om Vanamaline Namah
Om Padmanabhaya Namah
Om Mrugayasakta Manasaya Namah (90)

Om Ashvaroodhaya Namah
Om Khadgadharine Namah
Om Dhanarjana Samutsukaya Namah
Om Ghanasara Lasanmadhya Kasturi Tilakojjvalaya Namah
Om Sachchidanandaroopaya Namah
Om Jaganmangala Dayakaya Namah
Om Yajnarूपaya Namah
Om Yajnabhoktre Namah
Om Chinmayaya Namah
Om Parameshwaraya Namah (100)

Om Paramarthapradayakaya Namah
Om Shantaya Namah
Om Srimate Namah
Om Dordanda Vikramaya Namah
Om Paratparaya Namah
Om Parasmai Brahmane Namah
Om Srivibhave Namah
Om Jagadeeshwaraya Namah (108)

Iti Sri Venkateshwara Ashtottara Shatanamavali Sampurnam `,audio:`/bakthimargam/audio/venkateshwaraashtotram.mp3`},{id:`Venkateshwara-suprabhatham`,teluguTitle:`శ్రీ వేంకటేశ్వర సుప్రభాతం`,teluguContent:`కౌసల్యా సుప్రజా రామ పూర్వాసంధ్యా ప్రవర్తతే ।
ఉత్తిష్ఠ నరశార్దూల కర్తవ్యం దైవమాహ్నికమ్ ॥ 1 ॥

ఉత్తిష్ఠోత్తిష్ఠ గోవింద ఉత్తిష్ఠ గరుడధ్వజ ।
ఉత్తిష్ఠ కమలాకాంత త్రైలోక్యం మంగళం కురు ॥ 2 ॥

మాతస్సమస్త జగతాం మధుకైటభారేః
వక్షోవిహారిణి మనోహర దివ్యమూర్తే ।
శ్రీస్వామిని శ్రితజనప్రియ దానశీలే
శ్రీ వేంకటేశ దయితే తవ సుప్రభాతమ్ ॥ 3 ॥

తవ సుప్రభాతమరవింద లోచనే
భవతు ప్రసన్నముఖ చంద్రమండలే ।
విధి శంకరేంద్ర వనితాభిరర్చితే
వృష శైలనాథ దయితే దయానిధే ॥ 4 ॥

అత్ర్యాది సప్త ఋషయస్సముపాస్య సంధ్యాం
ఆకాశ సింధు కమలాని మనోహరాణి ।
ఆదాయ పాదయుగ-మర్చయితుం ప్రపన్నాః
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 5 ॥

పంచాననాబ్జ భవ షణ్ముఖ వాసవాద్యాః
త్రైవిక్రమాది చరితం విబుధాః స్తువంతి ।
భాషాపతిః పఠతి వాసర శుద్ధి-మారాత్
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 6 ॥

ఈషత్-ప్రఫుల్ల సరసీరుహ నారికేళ
పూగద్రుమాది సుమనోహర పాలికానామ్ ।
ఆవాతి మందమనిలః సహదివ్య గంధైః
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 7 ॥

ఉన్మీల్యనేత్ర యుగముత్తమ పంజరస్థాః
పాత్రావసిష్ట కదలీ ఫల పాయసాని ।
భుక్త్వా సలీల-మథ కేళి శుకాః పఠంతి
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 8 ॥

తంత్రీ ప్రకర్ష మధుర స్వనయా విపంచ్యా
గాయత్యనంత చరితం తవ నారదోఽపి ।
భాషాసమగ్ర-మసకృత్ కరచారరమ్యం
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 9 ॥

భృంగావళీ చ మకరంద రసాను విద్ధ
ఝుంకారగీత నినదైః సహసేవనాయ ।
నిర్యాత్యుపాంత సరసీ కమలోదరేభ్యః
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 10 ॥

యోషాగణేన వరదధ్ని విమథ్యమానే
ఘోషాలయేషు దధిమంథన తీవ్రఘోషాః ।
రోషాత్కలిం విదధతే కకుభశ్చ కుంభాః
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 11 ॥

పద్మేశమిత్ర శతపత్ర గతాళివర్గాః
హర్తుం శ్రియం కువలయస్య నిజాంగలక్ష్మ్యాః ।
భేరీ నినాదమివ బిభ్రతి తీవ్రనాదం
శేషాద్రి శేఖర విభో తవ సుప్రభాతమ్ ॥ 12 ॥

శ్రీమన్నభీష్ట వరదాఖిల లోక బంధో
శ్రీ శ్రీనివాస జగదేక దయైక సింధో ।
శ్రీ దేవతా గృహ భుజాంతర దివ్యమూర్తే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 13 ॥

శ్రీ స్వామి పుష్కరిణికాప్లవ నిర్మలాంగాః
శ్రేయార్థినో హరవిరించి సనందనాద్యాః ।
ద్వారే వసంతి వరవేత్ర హతోత్తమాంగాః
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 14 ॥

శ్రీ శేషశైల గరుడాచల వేంకటాద్రి
నారాయణాద్రి వృషభాద్రి వృషాద్రి ముఖ్యామ్ ।
ఆఖ్యాం త్వదీయ వసతే-రనిశం వదంతి
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 15 ॥

సేవాపరాః శివ సురేశ కృశానుధర్మ
రక్షోఽంబునాథ పవమాన ధనాధి నాథాః ।
బద్ధాంజలి ప్రవిలసన్నిజ శీర్షదేశాః
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 16 ॥

ధాటీషు తే విహగరాజ మృగాధిరాజ
నాగాధిరాజ గజరాజ హయాధిరాజాః ।
స్వస్వాధికార మహిమాధిక-మర్థయంతే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 17 ॥

సూర్యేందు భౌమ బుధవాక్పతి కావ్యశౌరి
స్వర్భానుకేతు దివిషత్-పరిషత్-ప్రధానాః ।
త్వద్దాసదాస చరమావధి దాసదాసాః
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 18 ॥

తత్-పాదధూళి భరిత స్ఫురితోత్తమాంగాః [త్వత్-పాదధూళి]
స్వర్గాపవర్గ నిరపేక్ష నిజాంతరంగాః ।
కల్పాగమాకలనయాఽఽకులతాం లభంతే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 19 ॥

త్వద్గోపురాగ్ర శిఖరాణి నిరీక్షమాణాః
స్వర్గాపవర్గ పదవీం పరమాం శ్రయంతః ।
మర్త్యా మనుష్య భువనే మతిమాశ్రయంతే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 20 ॥

శ్రీ భూమినాయక దయాది గుణామృతాబ్దే
దేవాదిదేవ జగదేక శరణ్యమూర్తే । [దేవాధిదేవ]
శ్రీమన్ననంత గరుడాదిభి-రర్చితాంఘ్రే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 21 ॥

శ్రీ పద్మనాభ పురుషోత్తమ వాసుదేవ
వైకుంఠ మాధవ జనార్దన చక్రపాణే ।
శ్రీ వత్స చిహ్న శరణాగత పారిజాత
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 22 ॥

కందర్ప దర్ప హర సుందర దివ్య మూర్తే
కాంతా కుచాంబురుహ కుట్మల లోలదృష్టే । [కుడ్మల]
కల్యాణ నిర్మల గుణాకర దివ్యకీర్తే
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 23 ॥

మీనాకృతే కమఠకోల నృసింహ వర్ణిన్
స్వామిన్ పరశ్వథ తపోధన రామచంద్ర । [పరశ్వధ]
శేషాంశరామ యదునందన కల్కిరూప
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 24 ॥

ఏలాలవంగ ఘనసార సుగంధి తీర్థం
దివ్యం వియత్సరితి హేమఘటేషు పూర్ణమ్ ।
ధృత్వాద్య వైదిక శిఖామణయః ప్రహృష్టాః
తిష్ఠంతి వేంకటపతే తవ సుప్రభాతమ్ ॥ 25 ॥

భాస్వానుదేతి వికచాని సరోరుహాణి
సంపూరయంతి నినదైః కకుభో విహంగాః ।
శ్రీవైష్ణవాః సతత-మర్థిత మంగళాస్తే
ధామాశ్రయంతి తవ వేంకట సుప్రభాతమ్ ॥ 26 ॥

బ్రహ్మాదయ-స్సురవరా-స్సమహర్షయస్తే
సంతస్సనందన-ముఖాస్త్వథ యోగివర్యాః ।
ధామాంతికే తవ హి మంగళవస్తుహస్తాః
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 27 ॥

లక్ష్మీనివాస నిరవద్య గుణైక సింధో
సంసారసాగర సముత్తరణైక సేతో ।
వేదాంత వేద్య నిజవైభవ భక్త భోగ్య
శ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 28 ॥

ఇత్థం వృషాచలపతేరిహ సుప్రభాతం
యే మానవాః ప్రతిదినం పఠితుం ప్రవృత్తాః ।
తేషాం ప్రభాత సమయే స్మృతిరంగభాజాం
ప్రజ్ఞాం పరార్థ సులభాం పరమాం ప్రసూతే ॥ 29 ॥`,englishTitle:`Sri Venkateswara Suprabhatam`,englishContent:`Kausalya Supraja Rama Poorva Sandhya Pravartate |
Uttishtha Narashardoola Kartavyam Daivam Aahnikam || 1 ||

Uttishthottishtha Govinda Uttishtha Garudadhwaja |
Uttishtha Kamalakanta Trailokyam Mangalam Kuru || 2 ||

Matas Samasta Jagatam Madhuka itabhaareh
Vakshoviharini Manohara Divyamurte |
Sri Swamini Shritajana Priya Danashile
Sri Venkatesha Dayite Tava Suprabhatam || 3 ||

Tava Suprabhatam Aravinda Lochane
Bhavatu Prasanna Mukha Chandramandale |
Vidhi Shankara Indra Vanitabhir Archite
Vrushashaila Natha Dayite Dayanidhe || 4 ||

Atryadi Sapta Rushayas Samupasya Sandhyam
Aakasha Sindhu Kamalani Manoharani |
Aadaya Padayuga Marchayitum Prapannah
Sheshadri Shekhara Vibho Tava Suprabhatam || 5 ||

Panchanana Abja Bhava Shanmukha Vasavadyah
Traivikramaadi Charitam Vibudhah Stuvanti |
Bhashapati Pathati Vasara Shuddhi Marat
Sheshadri Shekhara Vibho Tava Suprabhatam || 6 ||

Eeshat Praphulla Sarasiruha Narikela
Poogadrumaadi Sumanohara Palikanam |
Aavathi Mandamanilah Sahadivya Gandhaih
Sheshadri Shekhara Vibho Tava Suprabhatam || 7 ||

Unmeelya Netra Yugam Uttama Panjarasthah
Patra Vasishtha Kadali Phala Payasani |
Bhuktva Saleela Matha Keli Shukah Pathanti
Sheshadri Shekhara Vibho Tava Suprabhatam || 8 ||

Tantri Prakarsha Madhura Svanaya Vipanchya
Gayaty Ananta Charitam Tava Narado Api |
Bhasha Samagram Asakrut Kara Chararamyam
Sheshadri Shekhara Vibho Tava Suprabhatam || 9 ||

Bhrungavali Cha Makaranda Rasanuviddha
Jhunkara Geeta Ninadaih Saha Sevanaya |
Niryaty Upanta Sarasī Kamalodarebhyah
Sheshadri Shekhara Vibho Tava Suprabhatam || 10 ||

Yoshaganena Varadadhni Vimathyamane
Ghoshalayeshu Dadhimanthana Teevra Ghoshah |
Roshat Kalim Vidadhate Kakubhasscha Kumbhah
Sheshadri Shekhara Vibho Tava Suprabhatam || 11 ||

Padmesha Mitra Shatapatra Gatali Vargah
Hartum Shriyam Kuvalayasya Nijanga Lakshmyah |
Bheri Ninadamiva Bibhrati Teevra Nadam
Sheshadri Shekhara Vibho Tava Suprabhatam || 12 ||

Shrimann Abheeshta Varadakhila Loka Bandho
Sri Srinivasa Jagadeka Dayaika Sindho |
Sri Devata Gruha Bhujantara Divyamurte
Sri Venkatachalapate Tava Suprabhatam || 13 ||

Sri Swami Pushkarinika Plava Nirmalangah
Shreyarthino Hara Virinchi Sanandanadyah |
Dware Vasanti Vara Vetra Hatottamangah
Sri Venkatachalapate Tava Suprabhatam || 14 ||

Sri Sheshashaila Garudachala Venkataadri
Narayanaadri Vrushabhaadri Vrushadri Mukhyam |
Aakhyam Tvadeeya Vasater Anisham Vadanti
Sri Venkatachalapate Tava Suprabhatam || 15 ||

Sevaparah Shiva Suresha Krishanudharm
Rakshombunatha Pavamaana Dhanadhi Nathah |
Baddhanjali Pravilasannija Sheershadesah
Sri Venkatachalapate Tava Suprabhatam || 16 ||

Dhateeshu Te Vihagaraja Mrugadhiraja
Nagadhiraja Gajaraja Hayadhirajah |
Svasvadhikara Mahimadhikam Arthayante
Sri Venkatachalapate Tava Suprabhatam || 17 ||

Sooryendu Bhauma Budha Vaakpati Kavya Shauri
Svarbhanuketu Divishat Parishat Pradhanah |
Tvaddasa Dasa Charamavadhi Dasa Dasah
Sri Venkatachalapate Tava Suprabhatam || 18 ||

Tat Pada Dhooli Bharita Sphuritottamangah
Svargapavarga Nirapeksha Nijantarangah |
Kalpagama Akalanaya Akulatam Labhante
Sri Venkatachalapate Tava Suprabhatam || 19 ||

Tvadgopuragra Shikharani Nireekshamanah
Svargapavarga Padaveem Paramam Shrayantah |
Martya Manushya Bhuvane Matim Ashrayante
Sri Venkatachalapate Tava Suprabhatam || 20 ||

Sri Bhoominayaka Dayadi Gunamrutabdhe
Devadideva Jagadeka Sharanyamurte |
Shrimann Ananta Garudadibhir Architanghre
Sri Venkatachalapate Tava Suprabhatam || 21 ||

Sri Padmanabha Purushottama Vasudeva
Vaikuntha Madhava Janardana Chakrapane |
Sri Vatsa Chihna Sharanagata Parijata
Sri Venkatachalapate Tava Suprabhatam || 22 ||

Kandarpa Darpa Hara Sundara Divyamurte
Kanta Kuchamburuha Kutmala Lola Drushte |
Kalyana Nirmala Gunakara Divya Keerte
Sri Venkatachalapate Tava Suprabhatam || 23 ||

Meenakrite Kamatha Kola Nrusimha Varnin
Swamin Parashvatha Tapodhana Ramachandra |
Sheshamsa Rama Yadunandana Kalkiroopa
Sri Venkatachalapate Tava Suprabhatam || 24 ||

Ela Lavanga Ghana Sara Sugandhi Teertham
Divyam Viyat Sariti Hema Ghateshu Poornam |
Dhrutvadya Vaidika Shikhamanayah Prahrushtah
Tishthanti Venkata Pate Tava Suprabhatam || 25 ||

Bhasvanudeti Vikachani Saroruhaani
Sampoorayanti Ninadaih Kakubho Vihangah |
Sri Vaishnavah Satata Marthita Mangalaaste
Dhamashrayanti Tava Venkata Suprabhatam || 26 ||

Brahmadayas Suravaras Samaharshayas Te
Santass Sanandana Mukhas Tvatha Yogivaryah |
Dhamantike Tava Hi Mangalavastu Hastah
Sri Venkatachalapate Tava Suprabhatam || 27 ||

Lakshminivasa Niravadya Gunaika Sindho
Samsara Sagara Samuttaranaika Seto |
Vedanta Vedya Nijavaibhava Bhakta Bhogya
Sri Venkatachalapate Tava Suprabhatam || 28 ||

Ittham Vrushachala Pater Iha Suprabhatam
Ye Manavah Pratidinam Pathitum Pravrittah |
Tesham Prabhata Samaye Smrutirangabhajam
Prajnam Parartha Sulabham Paramam Prasoote || 29 ||`,audio:`/bakthimargam/audio/suprabhatam.mp3`},{id:`nama-ramayanam`,teluguTitle:`నామరామాయణం`,teluguContent:`రామ రామ జయ రాజా రామ |
రామ రామ జయ సీతా రామ |

బాలకాండం-
శుద్ధబ్రహ్మపరాత్పర రామ |
కాలాత్మక పరమేశ్వర రామ |
శేషతల్పసుఖనిద్రిత రామ |
బ్రహ్మాద్యమరప్రార్థిత రామ |
చండకిరణకులమండన రామ |
శ్రీమద్దశరథనందన రామ |
కౌసల్యాసుఖవర్ధన రామ |
విశ్వామిత్రప్రియధన రామ |
ఘోరతాటకాఘాతక రామ |
మారీచాదినిపాతక రామ |
కౌశికమఖసంరక్షక రామ |
శ్రీమదహల్యోద్ధారక రామ |
గౌతమమునిసంపూజిత రామ |
సురమునివరగణసంస్తుత రామ |
నావికధావితమృదుపద రామ |
మిథిలాపురజనమోహక రామ |
విదేహమానసరంజక రామ |
త్ర్యంబకకార్ముకభంజక రామ |
సీతార్పితవరమాలిక రామ |
కృతవైవాహికకౌతుక రామ |
భార్గవదర్పవినాశక రామ |
శ్రీమదయోధ్యాపాలక రామ |

అయోధ్యాకాండం-
అగణితగుణగణభూషిత రామ |
అవనీతనయాకామిత రామ |
రాకాచంద్రసమానన రామ |
పితృవాక్యాశ్రితకానన రామ |
ప్రియగుహవినివేదితపద రామ |
తత్‍క్షాళితనిజమృదుపద రామ |
భరద్వాజముఖానందక రామ |
చిత్రకూటాద్రినికేతన రామ |
దశరథసంతతచింతిత రామ |
కైకేయీతనయార్థిత రామ |
విరచితనిజపితృకర్మక రామ |
భరతార్పితనిజపాదుక రామ |


అరణ్యకాండం-
దండకావనజనపావన రామ |
దుష్టవిరాధవినాశన రామ |
శరభంగసుతీక్ష్ణార్చిత రామ |
అగస్త్యానుగ్రహవర్ధిత రామ |
గృధ్రాధిపసంసేవిత రామ |
పంచవటీతటసుస్థిత రామ |
శూర్పణఖార్తివిధాయక రామ |
ఖరదూషణముఖసూదక రామ |
సీతాప్రియహరిణానుగ రామ |
మారీచార్తికృదాశుగ రామ |
వినష్టసీతాన్వేషక రామ |
గృధ్రాధిపగతిదాయక రామ |
శబరీదత్తఫలాశన రామ |
కబంధబాహుచ్ఛేదన రామ |

కిష్కింధాకాండం-
హనుమత్సేవితనిజపద రామ |
నతసుగ్రీవాభీష్టద రామ |
గర్వితవాలిసంహారక రామ |
వానరదూతప్రేషక రామ |
హితకరలక్ష్మణసంయుత రామ |

సుందరకాండం-
కపివరసంతతసంస్మృత రామ |
తద్గతివిఘ్నధ్వంసక రామ |
సీతాప్రాణాధారక రామ |
దుష్టదశాననదూషిత రామ |
శిష్టహనూమద్భూషిత రామ |
సీతవేదితకాకావన రామ |
కృతచూడామణిదర్శన రామ |
కపివరవచనాశ్వాసిత రామ |

యుద్ధకాండం-
రావణనిధనప్రస్థిత రామ |
వానరసైన్యసమావృత రామ |
శోషితసరిదీశార్థిత రామ |
విభీషణాభయదాయక రామ |
పర్వతసేతునిబంధక రామ |
కుంభకర్ణశిరశ్ఛేదక రామ |
రాక్షససంఘవిమర్దక రామ |
అహిమహిరావణచారణ రామ |
సంహృతదశముఖరావణ రామ |
విధిభవముఖసురసంస్తుత రామ |
ఖస్థితదశరథవీక్షిత రామ |
సీతాదర్శనమోదిత రామ |
అభిషిక్తవిభీషణనత రామ |
పుష్పకయానారోహణ రామ |
భరద్వాజాభినిషేవణ రామ |
భరతప్రాణప్రియకర రామ |
సాకేతపురీభూషణ రామ |
సకలస్వీయసమానత రామ |
రత్నలసత్పీఠస్థిత రామ |
పట్టాభిషేకాలంకృత రామ |
పార్థివకులసమ్మానిత రామ |
విభీషణార్పితరంగక రామ |
కీశకులానుగ్రహకర రామ |
సకలజీవసంరక్షక రామ |
సమస్తలోకాధారక రామ |

ఉత్తరకాండం-
ఆగతమునిగణసంస్తుత రామ |
విశ్రుతదశకంఠోద్భవ రామ |
సీతాలింగననిర్వృత రామ |
నీతిసురక్షితజనపద రామ |
విపినత్యాజితజనకజ రామ |
కారితలవణాసురవధ రామ |
స్వర్గతశంబుకసంస్తుత రామ |
స్వతనయకుశలవనందిత రామ |
అశ్వమేధక్రతుదీక్షిత రామ |
కాలావేదితసురపద రామ |
ఆయోధ్యకజనముక్తిద రామ |
విధిముఖవిబుధానందక రామ |
తేజోమయనిజరూపక రామ |
సంసృతిబంధవిమోచక రామ |
ధర్మస్థాపనతత్పర రామ |
భక్తిపరాయణముక్తిద రామ |
సర్వచరాచరపాలక రామ |
సర్వభవామయవారక రామ |
వైకుంఠాలయసంస్థిత రామ |
నిత్యానందపదస్థిత రామ |


రామ రామ జయ రాజా రామ |
రామ రామ జయ సీతా రామ ||

మంగళం-
భయహర మంగళ దశరథ రామ |
జయ జయ మంగళ సీతా రామ |
మంగళకర జయ మంగళ రామ |
సంగతశుభవిభవోదయ రామ |
ఆనందామృతవర్షక రామ |
ఆశ్రితవత్సల జయ జయ రామ |
రఘుపతి రాఘవ రాజా రామ |
పతితపావన సీతా రామ |

ఇతి నామ రామాయణమ్ |`,englishTitle:`Nama Ramayanam`,englishContent:`Rama Rama Jaya Raja Rama |
Rama Rama Jaya Sita Rama ||

Bala Kandam –

Shuddha Brahma Paratpara Rama |
Kalatmaka Parameshwara Rama |
Sheshatalpa Sukhanidrita Rama |
Brahmadyamara Prarthita Rama |
Chandakirana Kula Mandana Rama |
Shrimad Dasharatha Nandana Rama |
Kausalya Sukha Vardhana Rama |
Vishwamitra Priya Dhana Rama |
Ghora Tataka Ghataka Rama |
Marichadi Nipataka Rama |
Kaushika Makha Samrakshaka Rama |
Shrimad Ahalyoddharaka Rama |
Gautama Muni Sampoojita Rama |
Sura Munivara Gana Samstuta Rama |
Navika Dhavita Mrudu Pada Rama |
Mithilapura Jana Mohaka Rama |
Videha Manasa Ranjaka Rama |
Tryambaka Karmuka Bhanjaka Rama |
Sitarpita Vara Malika Rama |
Kruta Vaivahika Kautuka Rama |
Bhargava Darpa Vinashaka Rama |
Shrimad Ayodhya Palaka Rama ||

Ayodhya Kandam –

Aganita Guna Gana Bhooshita Rama |
Avani Tanaya Kamita Rama |
Raka Chandra Samanana Rama |
Pitru Vakya Ashrita Kanana Rama |
Priya Guha Vinivedita Pada Rama |
Tat Kshalita Nija Mrudu Pada Rama |
Bharadwaja Mukhanandaka Rama |
Chitrakootadri Niketana Rama |
Dasharatha Santata Chintita Rama |
Kaikeyi Tanayarthita Rama |
Virachita Nija Pitru Karmaka Rama |
Bharat Arpita Nija Paduka Rama ||

Aranya Kandam –

Dandaka Vana Jana Pavana Rama |
Dushta Viradha Vinashana Rama |
Sharabhanga Sutikshnarchita Rama |
Agastya Anugraha Vardhita Rama |
Grudhradhipa Samsevita Rama |
Panchavati Tata Susthita Rama |
Shurpanakha Arti Vidhayaka Rama |
Khara Dushana Mukha Soodaka Rama |
Sita Priya Harin Anuga Rama |
Maricha Arti Krud Ashuga Rama |
Vinashita Sita Anveshaka Rama |
Grudhradhipa Gati Dayaka Rama |
Shabari Datta Phalashana Rama |
Kabandha Bahu Chedana Rama ||

Kishkindha Kandam –

Hanumat Sevita Nija Pada Rama |
Nata Sugriva Abheeshta Da Rama |
Garvita Vali Samharaka Rama |
Vanara Doota Preshaka Rama |
Hitakara Lakshmana Samyuta Rama ||

Sundara Kandam –

Kapivara Santata Samsmruta Rama |
Tadgati Vighna Dhvamsaka Rama |
Sita Pranadharaka Rama |
Dushta Dashanana Dooshita Rama |
Shishta Hanumad Bhooshita Rama |
Sita Veditaka Kakavana Rama |
Kruta Choodamani Darshana Rama |
Kapivara Vachana Ashvasita Rama ||

Yuddha Kandam –

Ravana Nidhana Prasthita Rama |
Vanara Sainya Samavruta Rama |
Shoshita Sarideesha Arthita Rama |
Vibhishana Abhaya Dayaka Rama |
Parvata Setu Nibandhaka Rama |
Kumbhakarna Shira Chedaka Rama |
Rakshasa Sangha Vimardaka Rama |
Ahimahi Ravana Charana Rama |
Samhruta Dashamukha Ravana Rama |
Vidhi Bhava Mukha Sura Samstuta Rama |
Khasthita Dasharatha Veekshita Rama |
Sita Darshana Modita Rama |
Abhishikta Vibhishana Nata Rama |
Pushpaka Yana Arohana Rama |
Bharadwaja Abhinisevana Rama |
Bharata Prana Priyakara Rama |
Saketa Puri Bhooshana Rama |
Sakala Sveeya Samanata Rama |
Ratna Lasat Peetha Sthita Rama |
Pattabhisheka Alankruta Rama |
Parthiva Kula Sammanita Rama |
Vibhishana Arpita Rangaka Rama |
Keesha Kula Anugrahakara Rama |
Sakala Jeeva Samrakshaka Rama |
Samasta Lokadharaka Rama ||

Uttara Kandam –

Agata Muni Gana Samstuta Rama |
Vishruta Dashakanthodbhava Rama |
Sita Alingana Nirvruta Rama |
Neeti Surakshita Janapada Rama |
Vipina Tyajita Janakaja Rama |
Karita Lavanasura Vadha Rama |
Svargata Shambuka Samstuta Rama |
Svatanaya Kushalava Nandita Rama |
Ashwamedha Kratu Deekshita Rama |
Kala Avedita Surapada Rama |
Ayodhya Ka Jana Muktida Rama |
Vidhi Mukha Vibudhanandaka Rama |
Tejomaya Nija Roopaka Rama |
Samsruti Bandha Vimochaka Rama |
Dharma Sthapana Tatpara Rama |
Bhakti Parayana Muktida Rama |
Sarva Charachara Palaka Rama |
Sarva Bhavamaya Varaka Rama |
Vaikunthalaya Samsthita Rama |
Nityananda Pada Sthita Rama ||

Rama Rama Jaya Raja Rama |
Rama Rama Jaya Sita Rama ||

Mangalam –

Bhaya Hara Mangala Dasharatha Rama |
Jaya Jaya Mangala Sita Rama |
Mangala Kara Jaya Mangala Rama |
Sangata Shubha Vibhavodaya Rama |
Anandamruta Varshaka Rama |
Ashrita Vatsala Jaya Jaya Rama |
Raghupati Raghava Raja Rama |
Patita Pavana Sita Rama ||

Iti Nama Ramayanam ||`,audio:`/bakthimargam/audio/namaramayana.mp3`},{id:`shiva-ashtakam`,teluguTitle:`శివాష్టకం`,teluguContent:`ప్రభుం ప్రాణనాథం విభుం విశ్వనాథం జగన్నాథ నాథం సదానంద భాజామ్ ।
భవద్భవ్య భూతేశ్వరం భూతనాథం, శివం శంకరం శంభు మీశానమీడే ॥ 1 ॥

గళే రుండమాలం తనౌ సర్పజాలం మహాకాల కాలం గణేశాది పాలమ్ ।
జటాజూట గంగోత్తరంగైర్విశాలం, శివం శంకరం శంభు మీశానమీడే ॥ 2॥

ముదామాకరం మండనం మండయంతం మహా మండలం భస్మ భూషాధరం తమ్ ।
అనాదిం హ్యపారం మహా మోహమారం, శివం శంకరం శంభు మీశానమీడే ॥ 3 ॥

వటాధో నివాసం మహాట్టాట్టహాసం మహాపాప నాశం సదా సుప్రకాశమ్ ।
గిరీశం గణేశం సురేశం మహేశం, శివం శంకరం శంభు మీశానమీడే ॥ 4 ॥

గిరీంద్రాత్మజా సంగృహీతార్ధదేహం గిరౌ సంస్థితం సర్వదాపన్న గేహమ్ ।
పరబ్రహ్మ బ్రహ్మాదిభిర్-వంద్యమానం, శివం శంకరం శంభు మీశానమీడే ॥ 5 ॥

కపాలం త్రిశూలం కరాభ్యాం దధానం పదాంభోజ నమ్రాయ కామం దదానమ్ ।
బలీవర్ధయానం సురాణాం ప్రధానం, శివం శంకరం శంభు మీశానమీడే ॥ 6 ॥

శరచ్చంద్ర గాత్రం గణానందపాత్రం త్రినేత్రం పవిత్రం ధనేశస్య మిత్రమ్ ।
అపర్ణా కళత్రం సదా సచ్చరిత్రం, శివం శంకరం శంభు మీశానమీడే ॥ 7 ॥

హరం సర్పహారం చితా భూవిహారం భవం వేదసారం సదా నిర్వికారం।
శ్మశానే వసంతం మనోజం దహంతం, శివం శంకరం శంభు మీశానమీడే ॥ 8 ॥

స్వయం యః ప్రభాతే నరశ్శూల పాణే పఠేత్ స్తోత్రరత్నం త్విహప్రాప్యరత్నమ్ ।
సుపుత్రం సుధాన్యం సుమిత్రం కళత్రం విచిత్రైస్సమారాధ్య మోక్షం ప్రయాతి ॥`,englishTitle:`Shiva Ashtakam`,englishContent:`Prabhum Prananatham Vibhum Vishwanatham
Jagannatha Natham Sadananda Bhajam |
Bhavadbhavya Bhooteswaram Bhootanatham
Shivam Shankaram Shambhu Meeshanameede || 1 ||

Gale Rundamalam Tanau Sarpajalam
Mahakala Kalam Ganeshadi Palam |
Jata Joota Gangottarangair Vishalam
Shivam Shankaram Shambhu Meeshanameede || 2 ||

Mudamakaram Mandanam Mandayantam
Maha Mandalam Bhasma Bhooshadharam Tam |
Anadim Hyaparam Maha Mohamaram
Shivam Shankaram Shambhu Meeshanameede || 3 ||

Vatadho Nivasam Mahattattahasam
Mahapapa Nasham Sada Suprakasham |
Girisham Ganesh am Suresham Mahesham
Shivam Shankaram Shambhu Meeshanameede || 4 ||

Girindratmaja Sangrihitardhadeham
Girau Samsthitam Sarvada Apanna Geham |
Parabrahma Brahmadibhir Vandyamanam
Shivam Shankaram Shambhu Meeshanameede || 5 ||

Kapal am Trishoolam Karabhyam Dadhanam
Padambhoja Namraya Kamam Dadanam |
Baleevardhayaanam Suranam Pradhanam
Shivam Shankaram Shambhu Meeshanameede || 6 ||

Sharachchandra Gatram Ganananda Patram
Trinetram Pavitram Dhaneshasya Mitram |
Aparna Kalatram Sada Sachcharitram
Shivam Shankaram Shambhu Meeshanameede || 7 ||

Haram Sarpaharam Chita Bhooviharam
Bhavam Vedasaram Sada Nirvikaram |
Shmashane Vasantam Manojam Dahantam
Shivam Shankaram Shambhu Meeshanameede || 8 ||

Swayam Yah Prabhate Narash Shoolapane
Pathet Stotraratnam Tv iha Prapya Ratnam |
Suputram Sudhanyam Sumitram Kalatram
Vichitraih Samaradhya Moksham Prayati ||`,audio:`/bakthimargam/audio/shivaashtakam.mp3`},{id:`Kalabhairavastakam`,teluguTitle:`కాలభైరవాష్టకం`,teluguContent:`దేవరాజ-సేవ్యమాన-పావనాంఘ్రి-పంకజం
వ్యాళయజ్ఞ-సూత్రమిందు-శేఖరం కృపాకరమ్ ।
నారదాది-యోగిబృంద-వందితం దిగంబరం
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 1 ॥

భానుకోటి-భాస్వరం భవబ్ధితారకం పరం
నీలకంఠ-మీప్సితార్థ-దాయకం త్రిలోచనమ్ ।
కాలకాల-మంబుజాక్ష-మక్షశూల-మక్షరం
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 2 ॥

శూలటంక-పాశదండ-పాణిమాది-కారణం
శ్యామకాయ-మాదిదేవ-మక్షరం నిరామయమ్ ।
భీమవిక్రమం ప్రభుం విచిత్ర తాండవ ప్రియం
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 3 ॥

భుక్తి-ముక్తి-దాయకం ప్రశస్తచారు-విగ్రహం
భక్తవత్సలం స్థిరం సమస్తలోక-విగ్రహమ్ । [స్థితం]
నిక్వణన్-మనోజ్ఞ-హేమ-కింకిణీ-లసత్కటిం [వినిక్వణన్]
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 4 ॥

ధర్మసేతు-పాలకం త్వధర్మమార్గ నాశకం [నాశనం]
కర్మపాశ-మోచకం సుశర్మ-దాయకం విభుమ్ ।
స్వర్ణవర్ణ-కేశపాశ-శోభితాంగ-మండలం [శెషపాశ, నిర్మలం]
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 5 ॥

రత్న-పాదుకా-ప్రభాభిరామ-పాదయుగ్మకం
నిత్య-మద్వితీయ-మిష్ట-దైవతం నిరంజనమ్ ।
మృత్యుదర్ప-నాశనం కరాళదంష్ట్ర-మోక్షదం [భూషణం]
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 6 ॥

అట్టహాస-భిన్న-పద్మజాండకోశ-సంతతిం
దృష్టిపాత-నష్టపాప-జాలముగ్ర-శాసనమ్ ।
అష్టసిద్ధి-దాయకం కపాలమాలికా-ధరం
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 7 ॥

భూతసంఘ-నాయకం విశాలకీర్తి-దాయకం
కాశివాసి-లోక-పుణ్యపాప-శోధకం విభుమ్ । [కశివాస]
నీతిమార్గ-కోవిదం పురాతనం జగత్పతిం
కాశికాపురాధినాథ కాలభైరవం భజే ॥ 8 ॥

కాలభైరవాష్టకం పఠంతి యే మనోహరం
జ్ఞానముక్తి-సాధనం విచిత్ర-పుణ్య-వర్ధనమ్ ।
శోకమోహ-లోభదైన్య-కోపతాప-నాశనం [దైన్యలోభ]
తే ప్రయాంతి కాలభైరవాంఘ్రి-సన్నిధిం ధ్రువమ్ ॥

ఇతి శ్రీమత్పరమహంసపరివ్రాజకాచర్యస్య
శ్రీగోవిందభగవత్పూజ్యపాదశిష్యస్య
శ్రీమచ్ఛంకరభగవతః కృతౌ
శ్రీ కాలభైరవాష్టకం సంపూర్ణమ్ ।`,englishTitle:`Kala Bhairava Ashtakam`,englishContent:`Devaraja Sevyamana Pavana Anghri Pankajam
Vyala Yajna Sootram Indu Shekharam Krupakaram |
Naradadi Yogibrunda Vanditam Digambaram
Kashikapura Adhinatha Kala Bhairavam Bhaje || 1 ||

Bhanu Koti Bhaswaram Bhavabdhi Tarakam Param
Neelakantham Meepsitartha Dayakam Trilochanam |
Kalakalam Ambujaksham Aksha Shoolam Aksharam
Kashikapura Adhinatha Kala Bhairavam Bhaje || 2 ||

Shoola Tanka Pasha Danda Panim Adi Karanam
Shyama Kayam Adi Devam Aksharam Niramayam |
Bheema Vikramam Prabhum Vichitra Tandava Priyam
Kashikapura Adhinatha Kala Bhairavam Bhaje || 3 ||

Bhukti Mukti Dayakam Prashasta Charu Vigraham
Bhakta Vatsalam Sthiram Samasta Loka Vigraham |
Nikvanan Manojna Hema Kinkini Lasat Katim
Kashikapura Adhinatha Kala Bhairavam Bhaje || 4 ||

Dharma Setu Palakam Tv Adharma Marga Nashakam
Karma Pasha Mochakam Susharma Dayakam Vibhum |
Swarna Varna Kesha Pasha Shobhita Anga Mandalam
Kashikapura Adhinatha Kala Bhairavam Bhaje || 5 ||

Ratna Paduka Prabha Abhirama Pada Yugmakam
Nityam Adviteeyam Ishta Daivatam Niranjanam |
Mrityu Darpa Nashanam Karala Damshtra Mokshadam
Kashikapura Adhinatha Kala Bhairavam Bhaje || 6 ||

Attahasa Bhinna Padmaja Anda Kosha Santatim
Drushti Pata Nashta Papa Jalam Ugra Shasanam |
Ashta Siddhi Dayakam Kapala Malika Dharam
Kashikapura Adhinatha Kala Bhairavam Bhaje || 7 ||

Bhoota Sangha Nayakam Vishala Keerti Dayakam
Kashivasi Loka Punya Papa Shodhakam Vibhum |
Neeti Marga Kov idam Puranam Jagatpatim
Kashikapura Adhinatha Kala Bhairavam Bhaje || 8 ||

Kala Bhairavashtakam Pathanti Ye Manoharam
Jnana Mukti Sadhanam Vichitra Punya Vardhanam |
Shoka Moha Lobha Dainya Kopa Tapa Nashanam
Te Prayanti Kala Bhairavanghri Sannidhim Dhruvam ||

Iti Srimat Paramahamsa Parivrajakacharyasya
Sri Govinda Bhagavat Poojya Pada Shishyasya
Srimach Shankara Bhagavatah Kritau
Sri Kala Bhairavashtakam Sampurnam ||`,audio:`/bakthimargam/audio/kalabhairavastakam.mp3`},{id:`shiva-thandavam`,teluguTitle:`శివ తాండవ స్తోత్రం`,teluguContent:`జటాటవీగలజ్జలప్రవాహపావితస్థలే
గలేవలంబ్య లంబితాం భుజంగతుంగమాలికామ్ ।
డమడ్డమడ్డమడ్డమన్నినాదవడ్డమర్వయం
చకార చండతాండవం తనోతు నః శివః శివమ్ ॥ 1 ॥

జటాకటాహసంభ్రమభ్రమన్నిలింపనిర్ఝరీ-
-విలోలవీచివల్లరీవిరాజమానమూర్ధని ।
ధగద్ధగద్ధగజ్జ్వలల్లలాటపట్టపావకే
కిశోరచంద్రశేఖరే రతిః ప్రతిక్షణం మమ ॥ 2 ॥

ధరాధరేంద్రనందినీవిలాసబంధుబంధుర
స్ఫురద్దిగంతసంతతిప్రమోదమానమానసే ।
కృపాకటాక్షధోరణీనిరుద్ధదుర్ధరాపది
క్వచిద్దిగంబరే మనో వినోదమేతు వస్తుని ॥ 3 ॥

జటాభుజంగపింగళస్ఫురత్ఫణామణిప్రభా
కదంబకుంకుమద్రవప్రలిప్తదిగ్వధూముఖే ।
మదాంధసింధురస్ఫురత్త్వగుత్తరీయమేదురే
మనో వినోదమద్భుతం బిభర్తు భూతభర్తరి ॥ 4 ॥

సహస్రలోచనప్రభృత్యశేషలేఖశేఖర
ప్రసూనధూళిధోరణీ విధూసరాంఘ్రిపీఠభూః ।
భుజంగరాజమాలయా నిబద్ధజాటజూటకః
శ్రియై చిరాయ జాయతాం చకోరబంధుశేఖరః ॥ 5 ॥

లలాటచత్వరజ్వలద్ధనంజయస్ఫులింగభా-
-నిపీతపంచసాయకం నమన్నిలింపనాయకమ్ ।
సుధామయూఖలేఖయా విరాజమానశేఖరం
మహాకపాలిసంపదేశిరోజటాలమస్తు నః ॥ 6 ॥

కరాలఫాలపట్టికాధగద్ధగద్ధగజ్జ్వల-
ద్ధనంజయాధరీకృతప్రచండపంచసాయకే ।
ధరాధరేంద్రనందినీకుచాగ్రచిత్రపత్రక-
-ప్రకల్పనైకశిల్పిని త్రిలోచనే మతిర్మమ ॥ 7 ॥

నవీనమేఘమండలీ నిరుద్ధదుర్ధరస్ఫురత్-
కుహూనిశీథినీతమః ప్రబంధబంధుకంధరః ।
నిలింపనిర్ఝరీధరస్తనోతు కృత్తిసింధురః
కళానిధానబంధురః శ్రియం జగద్ధురంధరః ॥ 8 ॥

ప్రఫుల్లనీలపంకజప్రపంచకాలిమప్రభా-
-విలంబికంఠకందలీరుచిప్రబద్ధకంధరమ్ ।
స్మరచ్ఛిదం పురచ్ఛిదం భవచ్ఛిదం మఖచ్ఛిదం
గజచ్ఛిదాంధకచ్ఛిదం తమంతకచ్ఛిదం భజే ॥ 9 ॥

అగర్వసర్వమంగళాకళాకదంబమంజరీ
రసప్రవాహమాధురీ విజృంభణామధువ్రతమ్ ।
స్మరాంతకం పురాంతకం భవాంతకం మఖాంతకం
గజాంతకాంధకాంతకం తమంతకాంతకం భజే ॥ 10 ॥

జయత్వదభ్రవిభ్రమభ్రమద్భుజంగమశ్వస-
-ద్వినిర్గమత్క్రమస్ఫురత్కరాలఫాలహవ్యవాట్ ।
ధిమిద్ధిమిద్ధిమిధ్వనన్మృదంగతుంగమంగళ
ధ్వనిక్రమప్రవర్తిత ప్రచండతాండవః శివః ॥ 11 ॥

దృషద్విచిత్రతల్పయోర్భుజంగమౌక్తికస్రజోర్-
-గరిష్ఠరత్నలోష్ఠయోః సుహృద్విపక్షపక్షయోః ।
తృణారవిందచక్షుషోః ప్రజామహీమహేంద్రయోః
సమం ప్రవర్తయన్మనః కదా సదాశివం భజే ॥ 12 ॥

కదా నిలింపనిర్ఝరీనికుంజకోటరే వసన్
విముక్తదుర్మతిః సదా శిరఃస్థమంజలిం వహన్ ।
విముక్తలోలలోచనో లలాటఫాలలగ్నకః
శివేతి మంత్రముచ్చరన్ సదా సుఖీ భవామ్యహమ్ ॥ 13 ॥

ఇమం హి నిత్యమేవముక్తముత్తమోత్తమం స్తవం
పఠన్స్మరన్బ్రువన్నరో విశుద్ధిమేతిసంతతమ్ ।
హరే గురౌ సుభక్తిమాశు యాతి నాన్యథా గతిం
విమోహనం హి దేహినాం సుశంకరస్య చింతనమ్ ॥ 14 ॥

పూజావసానసమయే దశవక్త్రగీతం యః
శంభుపూజనపరం పఠతి ప్రదోషే ।
తస్య స్థిరాం రథగజేంద్రతురంగయుక్తాం
లక్ష్మీం సదైవ సుముఖీం ప్రదదాతి శంభుః ॥ 15 ॥`,englishTitle:`Shiva Tandava Stotram`,englishContent:`Jatatavee Galajjala Pravaha Pavita Sthale
Galevalambya Lambitam Bhujanga Tunga Malikam |
Damad Damad Damad Dama Ninada Vadda Marvayam
Chakara Chanda Tandavam Tanotu Nah Shivah Shivam || 1 ||

Jata Kataha Sambhrama Bhramannilimpanirjhari
Vilola Veechi Vallari Virajamana Moordhani |
Dhagad Dhagad Dhagajjvala Lalata Patta Pavake
Kishora Chandra Shekhare Ratih Pratikshanam Mama || 2 ||

Dharadharendra Nandini Vilasa Bandhu Bandhura
Sphurad Diganta Santati Pramodamana Manase |
Krupa Kataksha Dhorani Niruddha Durdharapadi
Kwachid Digambare Mano Vinodametu Vastuni || 3 ||

Jata Bhujanga Pingala Sphurat Phana Mani Prabha
Kadamba Kunkuma Drava Pralipta Digvadhu Mukhe |
Madandha Sindhura Sphurat Tvag Uttariya Medure
Mano Vinodam Adbhutam Bibhartu Bhoota Bhartari || 4 ||

Sahasra Lochana Prabhrutya Shesha Lekha Shekhara
Prasoona Dhooli Dhorani Vidhoosaranghri Peethabhooh |
Bhujanga Raja Malaya Nibaddha Jata Jootakah
Shriyai Chiraya Jayatam Chakora Bandhu Shekharah || 5 ||

Lalata Chatvara Jvalad Dhananjaya Sphulingabha
Nipeeta Pancha Sayakam Naman Nilimpa Nayakam |
Sudha Mayookha Lekhaya Virajamana Shekharam
Maha Kapali Sampade Shiro Jatalam Astu Nah || 6 ||

Karala Phala Pattika Dhagad Dhagad Dhagajjvala
Dhananjaya Ahuteekruta Prachanda Pancha Sayake |
Dharadharendra Nandini Kuchagra Chitra Patraka
Prakalpanaika Shilpini Trilochane Matir Mama || 7 ||

Naveena Megha Mandali Niruddha Durdhara Sphurat
Kuhu Nishithinee Tamah Prabandha Bandhu Kandharah |
Nilimpa Nirjhari Dharas Tanotu Krutti Sindhurah
Kalanidhana Bandhurah Shriyam Jagad Dhurandharah || 8 ||

Praphulla Neela Pankaja Prapancha Kalima Prabha
Vilambi Kantha Kandali Ruchi Prabaddha Kandharam |
Smarachchidam Purachchidam Bhavachchidam Makhachchidam
Gajachchidandhakachchidam Tamantakachchidam Bhaje || 9 ||

Agarva Sarva Mangala Kala Kadamba Manjari
Rasa Pravaha Madhuri Vijrumbhana Madhuvratam |
Smarantakam Purantakam Bhavantakam Makhantakam
Gajantakandhakantakam Tamantakantakam Bhaje || 10 ||

Jayatvadabhra Vibhrama Bhramad Bhujanga Mashvasa
Dvinirgamat Krama Sphurat Karala Phala Havyavat |
Dhimid Dhimid Dhimi Dhvanan Mridanga Tunga Mangala
Dhvanikrama Pravartita Prachanda Tandavah Shivah || 11 ||

Drushad Vichitra Talpayor Bhujanga Mauktika Srajor
Garishtha Ratna Loshthayoh Suhrud Vipaksha Pakshayoh |
Trunaaravinda Chakshushoh Praja Mahee Mahendrayoh
Samam Pravartayan Manah Kada Sadashivam Bhaje || 12 ||

Kada Nilimpa Nirjhari Nikunja Kotare Vasan
Vimukta Durmatih Sada Shirahstham Anjalim Vahan |
Vimukta Lola Lochano Lalataphala Lagnakah
Shiveti Mantram Uchcharan Sada Sukhee Bhavamyaham || 13 ||

Imam Hi Nityam Evamuktam Uttamottamam Stavam
Pathan Smaran Bruvan Naro Vishuddhim Eti Santatam |
Hare Gurau Subhaktim Ashu Yati Nanyatha Gatim
Vimohanam Hi Dehinam Sushankarasya Chintanam || 14 ||

Poojaavasana Samaye Dashavaktra Geetam Yah
Shambhu Poojana Param Patthati Pradoshe |
Tasya Sthiram Ratha Gajendra Turanga Yuktam
Lakshmeem Sadaiva Sumukheem Pradadati Shambhuh || 15 ||`,audio:`/bakthimargam/audio/shivathandavam.mp3`},{id:`lingastakam`,teluguTitle:`లింగాష్టకం`,teluguContent:`బ్రహ్మమురారి సురార్చిత లింగం
నిర్మలభాసిత శోభిత లింగమ్ ।
జన్మజ దుఃఖ వినాశక లింగం [వినాశన]
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 1 ॥

దేవముని ప్రవరార్చిత లింగం
కామదహన కరుణాకర లింగమ్ ।
రావణ దర్ప వినాశన లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 2 ॥

సర్వ సుగంధ సులేపిత లింగం
బుద్ధి వివర్ధన కారణ లింగమ్ ।
సిద్ధ సురాసుర వందిత లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 3 ॥

కనక మహామణి భూషిత లింగం
ఫణిపతి వేష్టిత శోభిత లింగమ్ ।
దక్షసుయజ్ఞ వినాశన లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 4 ॥

కుంకుమ చందన లేపిత లింగం
పంకజ హార సుశోభిత లింగమ్ ।
సంచిత పాప వినాశన లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 5 ॥

దేవగణార్చిత సేవిత లింగం
భావై-ర్భక్తిభిరేవ చ లింగమ్ ।
దినకర కోటి ప్రభాకర లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 6 ॥

అష్టదళోపరివేష్టిత లింగం
సర్వసముద్భవ కారణ లింగమ్ ।
అష్టదరిద్ర వినాశన లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 7 ॥

సురగురు సురవర పూజిత లింగం
సురవన పుష్ప సదార్చిత లింగమ్ ।
పరాత్పరం (పరమపదం) పరమాత్మక లింగం
తత్ప్రణమామి సదాశివ లింగమ్ ॥ 8 ॥

లింగాష్టకమిదం పుణ్యం యః పఠేశ్శివ సన్నిధౌ ।
శివలోకమవాప్నోతి శివేన సహ మోదతే ॥`,englishTitle:`Lingashtakam`,englishContent:`Brahma Murari Surarchita Lingam
Nirmala Bhasita Shobhita Lingam |
Janmaja Dukha Vinashaka Lingam
Tat Pranamami Sadashiva Lingam || 1 ||

Deva Muni Pravara Archita Lingam
Kama Dahana Karunakara Lingam |
Ravana Darpa Vinashana Lingam
Tat Pranamami Sadashiva Lingam || 2 ||

Sarva Sugandha Sulepita Lingam
Buddhi Vivardhana Karana Lingam |
Siddha Surasura Vandita Lingam
Tat Pranamami Sadashiva Lingam || 3 ||

Kanaka Mahamani Bhushita Lingam
Phanipati Veshtita Shobhita Lingam |
Daksha Suyajna Vinashana Lingam
Tat Pranamami Sadashiva Lingam || 4 ||

Kunkuma Chandana Lepita Lingam
Pankaja Hara Sushobhita Lingam |
Sanchita Papa Vinashana Lingam
Tat Pranamami Sadashiva Lingam || 5 ||

Devaganarchita Sevita Lingam
Bhavair Bhaktibhireva Cha Lingam |
Dinakara Koti Prabhakara Lingam
Tat Pranamami Sadashiva Lingam || 6 ||

Ashtadalopari Veshtita Lingam
Sarva Samudbhava Karana Lingam |
Ashta Daridra Vinashana Lingam
Tat Pranamami Sadashiva Lingam || 7 ||

Suraguru Suravara Pujita Lingam
Suravana Pushpa Sada Archita Lingam |
Paratparam Paramatmaka Lingam
Tat Pranamami Sadashiva Lingam || 8 ||

Lingashtakam Idam Punyam Yah Pathet Shiva Sannidhau |
Shivalokam Avapnoti Shivena Saha Modate ||`,audio:`/bakthimargam/audio/lingastakam.mp3`},{id:`Rudrastakam`,teluguTitle:`రుద్రాష్టకం`,teluguContent:`నమామీశమీశాన నిర్వాణరూపం
విభుం వ్యాపకం బ్రహ్మవేద-స్వరూపమ్ ।
నిజం నిర్గుణం నిర్వికల్పం నిరీహం
చిదాకాశ-మాకాశవాసం భజేఽహమ్ ॥ 1 ॥

నిరాకారమోంకారమూలం తురీయం
గిరాజ్ఞానగోతీతమీశం గిరీశమ్ ।
కరాలం మహాకాలకాలం కృపాలుం
గుణాగార-సంసారపారం నతోఽహమ్ ॥ 2 ॥

తుషారాద్రి-సంకాశగౌరం గభీరం
మనోభూతకోటి-ప్రభాసీ శరీరమ్ ।
స్ఫురన్మౌలికల్లోలినీ చారుగంగా
లసద్భాల-బాలేందు కంఠే భుజంగమ్ ॥ 3 ॥

చలత్కుండలం శుభ్రనేత్రం విశాలం [భౄసునేత్రం విశాలం]
ప్రసన్నాననం నీలకంఠం దయాలుమ్ ।
మృగాధీశ-చర్మాంబరం ముండమాలం
ప్రియం శంకరం సర్వనాథం భజామి ॥ 4 ॥

ప్రచండం ప్రకృష్టం ప్రగల్భం పరేశం
అఖండం భజే భానుకోటిప్రకాశమ్ ।
త్రయీ-శూల-నిర్మూలనం శూలపాణిం
భజేఽహం భవానీపతిం భావగమ్యమ్ ॥ 5 ॥

కలాతీత-కల్యాణ-కల్పాంతకారీ
సదా సజ్జనానంద-దాతా పురారీ ।
చిదానంద సందోహమోహాపహారీ
ప్రసీద ప్రసీద ప్రభో మన్మథారీ ॥ 6 ॥

న యావదుమానాథ-పాదారవిందం
భజంతీహ లోకే పరే వా నరాణామ్ ।
న తావత్సుఖం శాంతి సంతాపనాశం
ప్రసీద ప్రభో సర్వభూతాధివాసమ్ ॥ 7 ॥

న జానామి యోగం జపం నైవ పూజాం
నతోఽహం సదా సర్వదా దేవ తుభ్యమ్ ।
జరా-జన్మ-దుఃఖౌఘతాతప్యమానం
ప్రభో పాహి శాపాన్నమామీశ శంభో ॥ 8 ॥

రుద్రాష్టకమిదం ప్రోక్తం విప్రేణ హరతుష్టయే ।
యే పఠంతి నరా భక్త్యా తేషాం శంభుః ప్రసీదతి ॥ 9 ॥

॥ ఇతి శ్రీరామచరితమానసే ఉత్తరకాండే శ్రీగోస్వామి తులసీదాసకృతం
శ్రీరుద్రాష్టకం సంపూర్ణమ్ ॥`,englishTitle:`Rudrashtakam`,englishContent:`Namamisham Ishana Nirvana Roopam
Vibhum Vyapakam Brahma Veda Swaroopam |
Nijam Nirgunam Nirvikalpam Nireeham
Chidakasha Makashavasam Bhajeham || 1 ||

Nirakaram Omkara Moolam Tureeyam
Gira Jnana Go Teetam Isham Girisham |
Karalam Mahakala Kalam Krupalam
Gunagara Samsara Param Natoham || 2 ||

Tusharadri Sankasha Gauram Gabheeram
Mano Bhoota Koti Prabhaasi Shareeram |
Sphuran Mauli Kallolini Charu Ganga
Lasad Bhala Balendu Kanthe Bhujangam || 3 ||

Chalat Kundalam Shubhra Netram Vishalam
Prasannananam Neelakantham Dayalum |
Mrigadheesha Charmambaram Mundamalam
Priyam Shankaram Sarvanatham Bhajami || 4 ||

Prachandam Prakrushtam Pragalbham Paresham
Akhandam Bhaje Bhanu Koti Prakasham |
Trayee Shoola Nirmoolanam Shoolapanim
Bhajeham Bhavaneepatim Bhavagamyam || 5 ||

Kalatheeta Kalyana Kalpanta Karee
Sada Sajjanananda Data Purari |
Chidananda Sandoha Mohapahari
Praseeda Praseeda Prabho Manmathari || 6 ||

Na Yavad Uma Natha Padaravindam
Bhajanteeha Loke Pare Va Naranam |
Na Tavat Sukham Shanti Santapa Nasham
Praseeda Prabho Sarva Bhootadhivasam || 7 ||

Na Janami Yogam Japam Naiva Poojam
Natoham Sada Sarvada Deva Tubhyam |
Jara Janma Dukhaugha Tatapyamanam
Prabho Pahi Shapannamameesha Shambho || 8 ||

Rudrashtakam Idam Proktam Viprena Hara Tushtaye |
Ye Pathanti Nara Bhaktya Tesham Shambhuh Praseedati || 9 ||

Iti Sri Ramacharitamanase Uttarakande
Sri Goswami Tulsidasakrutam
Sri Rudrashtakam Sampurnam ||`,audio:`/bakthimargam/audio/rudrastakam.mp3`},{id:`Bilvastakam`,teluguTitle:`బిల్వాష్టకం`,teluguContent:`త్రిదళం త్రిగుణాకారం త్రినేత్రం చ త్రియాయుధమ్ ।
త్రిజన్మ పాపసంహారం ఏకబిల్వం శివార్పణమ్ ॥

త్రిశాఖైః బిల్వపత్రైశ్చ అచ్ఛిద్రైః కోమలైః శుభైః ।
తవపూజాం కరిష్యామి ఏకబిల్వం శివార్పణమ్ ॥

కోటి కన్యా మహాదానం తిలపర్వత కోటయః ।
కాంచనం శైలదానేన ఏకబిల్వం శివార్పణమ్ ॥

కాశీక్షేత్ర నివాసం చ కాలభైరవ దర్శనమ్ ।
ప్రయాగే మాధవం దృష్ట్వా ఏకబిల్వం శివార్పణమ్ ॥

ఇందువారే వ్రతం స్థిత్వా నిరాహారో మహేశ్వరాః ।
నక్తం హౌష్యామి దేవేశ ఏకబిల్వం శివార్పణమ్ ॥

రామలింగ ప్రతిష్ఠా చ వైవాహిక కృతం తథా ।
తటాకానిచ సంధానం ఏకబిల్వం శివార్పణమ్ ॥

అఖండ బిల్వపత్రం చ ఆయుతం శివపూజనమ్ ।
కృతం నామ సహస్రేణ ఏకబిల్వం శివార్పణమ్ ॥

ఉమయా సహదేవేశ నంది వాహనమేవ చ ।
భస్మలేపన సర్వాంగం ఏకబిల్వం శివార్పణమ్ ॥

సాలగ్రామేషు విప్రాణాం తటాకం దశకూపయోః ।
యజ్ఞకోటి సహస్రస్య ఏకబిల్వం శివార్పణమ్ ॥

దంతి కోటి సహస్రేషు అశ్వమేధశతక్రతౌ । [అశ్వమేధ శతాని చ / వాజపేయ శతాని చ]
కోటికన్యా మహాదానం ఏకబిల్వం శివార్పణమ్ ॥

బిల్వాణాం దర్శనం పుణ్యం స్పర్శనం పాపనాశనమ్ ।
అఘోర పాపసంహారం ఏకబిల్వం శివార్పణమ్ ॥

సహస్రవేద పాటేషు బ్రహ్మస్తాపనముచ్యతే ।
అనేకవ్రత కోటీనాం ఏకబిల్వం శివార్పణమ్ ॥

అన్నదాన సహస్రేషు సహస్రోపనయనం తధా ।
అనేక జన్మపాపాని ఏకబిల్వం శివార్పణమ్ ॥

బిల్వాష్టకమిదం పుణ్యం యః పఠేశ్శివ సన్నిధౌ ।
శివలోకమవాప్నోతి ఏకబిల్వం శివార్పణమ్ ॥

----------------

వికల్ప సంకర్పణ

త్రిదళం త్రిగుణాకారం త్రినేత్రం చ త్రియాయుధమ్ ।
త్రిజన్మ పాపసంహారం ఏకబిల్వం శివార్పితమ్ ॥ 1 ॥

త్రిశాఖైః బిల్వపత్రైశ్చ అచ్ఛిద్రైః కోమలైః శుభైః ।
తవపూజాం కరిష్యామి ఏకబిల్వం శివార్పితమ్ ॥ 2 ॥

దర్శనం బిల్వవృక్షస్య స్పర్శనం పాపనాశనమ్ ।
అఘోరపాపసంహారం ఏకబిల్వం శివార్పితమ్ ॥ 3 ॥

సాలగ్రామేషు విప్రేషు తటాకే వనకూపయోః ।
యజ్ఞకోటి సహస్రాణాం ఏకబిల్వం శివార్పితమ్ ॥ 4 ॥

దంతికోటి సహస్రేషు అశ్వమేధ శతాని చ ।
కోటికన్యాప్రదానేన ఏకబిల్వం శివార్పితమ్ ॥ 5 ॥

ఏకం చ బిల్వపత్రైశ్చ కోటియజ్ఞ ఫలం లభేత్ ।
మహాదేవైశ్చ పూజార్థం ఏకబిల్వం శివార్పితమ్ ॥ 6 ॥

కాశీక్షేత్రే నివాసం చ కాలభైరవ దర్శనమ్ ।
గయాప్రయాగ మే దృష్ట్వా ఏకబిల్వం శివార్పితమ్ ॥ 7 ॥

ఉమయా సహ దేవేశం వాహనం నందిశంకరమ్ ।
ముచ్యతే సర్వపాపేభ్యో ఏకబిల్వం శివార్పితమ్ ॥ 8 ॥

ఇతి శ్రీ బిల్వాష్టకమ్ ॥`,englishTitle:`Bilvashtakam`,englishContent:`Tridalam Trigunakaram Trinetram Cha Triyayudham |
Trijanma Papa Samharam Eka Bilvam Shivarpanam ||

Trishakhaih Bilvapatraishcha Achchidraih Komalaih Shubhaih |
Tava Poojam Karishyami Eka Bilvam Shivarpanam ||

Koti Kanya Maha Danam Tila Parvata Kotayah |
Kanchanam Shaila Danena Eka Bilvam Shivarpanam ||

Kshetra Nivasam Cha Kalabhairava Darshanam |
Prayage Madhavam Drushtva Eka Bilvam Shivarpanam ||

Induvare Vratam Sthitva Niraharo Maheshwara |
Naktam Hoshyami Devesha Eka Bilvam Shivarpanam ||

Ramalinga Pratishtha Cha Vaivahika Krutam Tatha |
Tatakani Cha Sandhanam Eka Bilvam Shivarpanam ||

Akhanda Bilvapatram Cha Ayutam Shiva Poojanam |
Krutam Nama Sahasrena Eka Bilvam Shivarpanam ||

Umaya Saha Devesha Nandi Vahanameva Cha |
Bhasma Lepana Sarvangam Eka Bilvam Shivarpanam ||

Salagrameshu Vipranam Tatakam Dasha Koopayoh |
Yajna Koti Sahasrasya Eka Bilvam Shivarpanam ||

Danti Koti Sahasreshu Ashwamedha Shatakratau |
Koti Kanya Maha Danam Eka Bilvam Shivarpanam ||

Bilvanam Darshanam Punyam Sparshanam Papa Nashanam |
Aghora Papa Samharam Eka Bilvam Shivarpanam ||

Sahasra Veda Patheshu Brahma Stapana Muchyate |
Aneka Vrata Koteenam Eka Bilvam Shivarpanam ||

Anna Dana Sahasreshu Sahasropanayanam Tatha |
Aneka Janma Papani Eka Bilvam Shivarpanam ||

Bilvashtakam Idam Punyam Yah Pathet Shiva Sannidhau |
Shivalokam Avapnoti Eka Bilvam Shivarpanam ||

----------------

Vikalpa Sankalpana

Tridalam Trigunakaram Trinetram Cha Triyayudham |
Trijanma Papa Samharam Eka Bilvam Shivarpitam || 1 ||

Trishakhaih Bilvapatraishcha Achchidraih Komalaih Shubhaih |
Tava Poojam Karishyami Eka Bilvam Shivarpitam || 2 ||

Darshanam Bilva Vrukshasya Sparshanam Papa Nashanam |
Aghora Papa Samharam Eka Bilvam Shivarpitam || 3 ||

Salagrameshu Vipreshu Tatake Vana Koopayoh |
Yajna Koti Sahasranam Eka Bilvam Shivarpitam || 4 ||

Danti Koti Sahasreshu Ashwamedha Shatani Cha |
Koti Kanya Pradanena Eka Bilvam Shivarpitam || 5 ||

Ekam Cha Bilvapatraishcha Koti Yajna Phalam Labhet |
Mahadevaishcha Poojaartham Eka Bilvam Shivarpitam || 6 ||

Kashi Kshetre Nivasam Cha Kalabhairava Darshanam |
Gaya Prayaga Me Drushtva Eka Bilvam Shivarpitam || 7 ||

Umaya Saha Devesham Vahanam Nandi Shankaram |
Muchyate Sarva Papebhyo Eka Bilvam Shivarpitam || 8 ||

Iti Sri Bilvashtakam ||`,audio:`/bakthimargam/audio/bilvastakam.mp3`},{id:`durgastakam`,teluguTitle:`శ్రీ దుర్గాష్టకం`,teluguContent:`కాత్యాయని మహామాయే ఖడ్గబాణధనుర్ధరే |
ఖడ్గధారిణి చండి శ్రీ దుర్గాదేవి నమోఽస్తు తే || ౧ ||

వసుదేవసుతే కాళి వాసుదేవసహోదరి |
వసుంధరశ్రియే నందే దుర్గాదేవి నమోఽస్తు తే || ౨ ||

యోగనిద్రే మహానిద్రే యోగమాయే మహేశ్వరి |
యోగసిద్ధికరీ శుద్ధే దుర్గాదేవి నమోఽస్తు తే || ౩ ||

శంఖచక్రగదాపాణే శార్ఙ్గాద్యాయుధబాహవే |
పీతాంబరధరే ధన్యే దుర్గాదేవి నమోఽస్తు తే || ౪ ||

ఋగ్యజుః సామాథర్వాణశ్చతుః సామంతలోకిని |
బ్రహ్మస్వరూపిణి బ్రాహ్మి దుర్గాదేవి నమోఽస్తు తే || ౫ ||

వృష్ణీనాం కులసంభూతే విష్ణునాథసహోదరి |
వృష్ణిరూపధరే ధన్యే దుర్గాదేవి నమోఽస్తు తే || ౬ ||

సర్వజ్ఞే సర్వగే శర్వే సర్వేశే సర్వసాక్షిణి |
సర్వామృతజటాభారే దుర్గాదేవి నమోఽస్తు తే || ౭ ||

అష్టబాహు మహాసత్త్వే అష్టమీ నవమీ ప్రియే |
అట్టహాసప్రియే భద్రే దుర్గాదేవి నమోఽస్తు తే || ౮ ||

దుర్గాష్టకమిదం పుణ్యం భక్తితో యః పఠేన్నరః |
సర్వకామమవాప్నోతి దుర్గాలోకం స గచ్ఛతి || ౯ ||

ఇతి శ్రీ దుర్గాష్టకమ్ |`,englishTitle:`Sri Durgashtakam`,englishContent:`Katyayani Mahamaye Khadga Bana Dhanurdhare |
Khadga Dharini Chandi Sri Durga Devi Namo'stu Te || 1 ||

Vasudeva Sute Kali Vasudeva Sahodari |
Vasundhara Shriye Nande Durga Devi Namo'stu Te || 2 ||

Yoganidre Mahanidre Yogamaye Maheshwari |
Yoga Siddhi Kare Shuddhe Durga Devi Namo'stu Te || 3 ||

Shankha Chakra Gada Pane Sharngadyayudha Bahave |
Pitambara Dhare Dhanye Durga Devi Namo'stu Te || 4 ||

Rig Yajuh Sama Atharvanash Chatur Samanta Lokini |
Brahma Swaroopini Brahmi Durga Devi Namo'stu Te || 5 ||

Vrishneenaam Kula Sambhoote Vishnu Natha Sahodari |
Vrishni Roopa Dhare Dhanye Durga Devi Namo'stu Te || 6 ||

Sarvajne Sarvage Sharve Sarveshe Sarva Sakshini |
Sarvamruta Jatabhare Durga Devi Namo'stu Te || 7 ||

Ashta Bahu Mahasattve Ashtami Navami Priye |
Attahasa Priye Bhadre Durga Devi Namo'stu Te || 8 ||

Durgashtakam Idam Punyam Bhaktito Yah Pathen Narah |
Sarva Kamam Avapnoti Durga Lokam Sa Gachchhati || 9 ||

Iti Sri Durgashtakam ||`,audio:`/bakthimargam/audio/durgastakam.mp3`},{id:`Vishnu-sahasra-namam`,teluguTitle:`శ్రీ విష్ణు సహస్ర నామ స్తోత్రం`,teluguContent:`ఓం శుక్లాంబరధరం విష్ణుం శశివర్ణం చతుర్భుజమ్ ।
ప్రసన్నవదనం ధ్యాయేత్ సర్వవిఘ్నోపశాంతయే ॥ 1 ॥

యస్యద్విరదవక్త్రాద్యాః పారిషద్యాః పరః శతమ్ ।
విఘ్నం నిఘ్నంతి సతతం విష్వక్సేనం తమాశ్రయే ॥ 2 ॥

పూర్వ పీఠికా
వ్యాసం వసిష్ఠ నప్తారం శక్తేః పౌత్రమకల్మషమ్ ।
పరాశరాత్మజం వందే శుకతాతం తపోనిధిమ్ ॥ 3 ॥

వ్యాసాయ విష్ణు రూపాయ వ్యాసరూపాయ విష్ణవే ।
నమో వై బ్రహ్మనిధయే వాసిష్ఠాయ నమో నమః ॥ 4 ॥

అవికారాయ శుద్ధాయ నిత్యాయ పరమాత్మనే ।
సదైక రూప రూపాయ విష్ణవే సర్వజిష్ణవే ॥ 5 ॥

యస్య స్మరణమాత్రేణ జన్మసంసారబంధనాత్ ।
విముచ్యతే నమస్తస్మై విష్ణవే ప్రభవిష్ణవే ॥ 6 ॥

ఓం నమో విష్ణవే ప్రభవిష్ణవే ।

శ్రీ వైశంపాయన ఉవాచ
శ్రుత్వా ధర్మా నశేషేణ పావనాని చ సర్వశః ।
యుధిష్ఠిరః శాంతనవం పునరేవాభ్య భాషత ॥ 7 ॥

యుధిష్ఠిర ఉవాచ
కిమేకం దైవతం లోకే కిం వాఽప్యేకం పరాయణం
స్తువంతః కం కమర్చంతః ప్రాప్నుయుర్మానవాః శుభమ్ ॥ 8 ॥

కో ధర్మః సర్వధర్మాణాం భవతః పరమో మతః ।
కిం జపన్ముచ్యతే జంతుర్జన్మసంసార బంధనాత్ ॥ 9 ॥

శ్రీ భీష్మ ఉవాచ
జగత్ప్రభుం దేవదేవ మనంతం పురుషోత్తమమ్ ।
స్తువన్నామ సహస్రేణ పురుషః సతతోత్థితః ॥ 10 ॥

తమేవ చార్చయన్నిత్యం భక్త్యా పురుషమవ్యయమ్ ।
ధ్యాయన్ స్తువన్నమస్యంశ్చ యజమానస్తమేవ చ ॥ 11 ॥

అనాది నిధనం విష్ణుం సర్వలోక మహేశ్వరమ్ ।
లోకాధ్యక్షం స్తువన్నిత్యం సర్వ దుఃఖాతిగో భవేత్ ॥ 12 ॥

బ్రహ్మణ్యం సర్వ ధర్మజ్ఞం లోకానాం కీర్తి వర్ధనమ్ ।
లోకనాథం మహద్భూతం సర్వభూత భవోద్భవం॥ 13 ॥

ఏష మే సర్వ ధర్మాణాం ధర్మోఽధిక తమోమతః ।
యద్భక్త్యా పుండరీకాక్షం స్తవైరర్చేన్నరః సదా ॥ 14 ॥

పరమం యో మహత్తేజః పరమం యో మహత్తపః ।
పరమం యో మహద్బ్రహ్మ పరమం యః పరాయణమ్ ॥ 15 ॥

పవిత్రాణాం పవిత్రం యో మంగళానాం చ మంగళమ్ ।
దైవతం దేవతానాం చ భూతానాం యోఽవ్యయః పితా ॥ 16 ॥

యతః సర్వాణి భూతాని భవంత్యాది యుగాగమే ।
యస్మింశ్చ ప్రళయం యాంతి పునరేవ యుగక్షయే ॥ 17 ॥

తస్య లోక ప్రధానస్య జగన్నాథస్య భూపతే ।
విష్ణోర్నామ సహస్రం మే శృణు పాప భయాపహమ్ ॥ 18 ॥

యాని నామాని గౌణాని విఖ్యాతాని మహాత్మనః ।
ఋషిభిః పరిగీతాని తాని వక్ష్యామి భూతయే ॥ 19 ॥

ఋషిర్నామ్నాం సహస్రస్య వేదవ్యాసో మహామునిః ॥
ఛందోఽనుష్టుప్ తథా దేవో భగవాన్ దేవకీసుతః ॥ 20 ॥

అమృతాంశూద్భవో బీజం శక్తిర్దేవకినందనః ।
త్రిసామా హృదయం తస్య శాంత్యర్థే వినియుజ్యతే ॥ 21 ॥

విష్ణుం జిష్ణుం మహావిష్ణుం ప్రభవిష్ణుం మహేశ్వరమ్ ॥
అనేకరూప దైత్యాంతం నమామి పురుషోత్తమమ్ ॥ 22 ॥

పూర్వన్యాసః
అస్య శ్రీ విష్ణోర్దివ్య సహస్రనామ స్తోత్ర మహామంత్రస్య ॥
శ్రీ వేదవ్యాసో భగవాన్ ఋషిః ।
అనుష్టుప్ ఛందః ।
శ్రీమహావిష్ణుః పరమాత్మా శ్రీమన్నారాయణో దేవతా ।
అమృతాంశూద్భవో భానురితి బీజమ్ ।
దేవకీనందనః స్రష్టేతి శక్తిః ।
ఉద్భవః, క్షోభణో దేవ ఇతి పరమోమంత్రః ।
శంఖభృన్నందకీ చక్రీతి కీలకమ్ ।
శార్​ఙ్గధన్వా గదాధర ఇత్యస్త్రమ్ ।
రథాంగపాణి-రక్షోభ్య ఇతి నేత్రమ్ ।
త్రిసామాసామగః సామేతి కవచమ్ ।
ఆనందం పరబ్రహ్మేతి యోనిః ।
ఋతుస్సుదర్శనః కాల ఇతి దిగ్బంధః ॥
శ్రీవిశ్వరూప ఇతి ధ్యానమ్ ।
శ్రీ మహావిష్ణు ప్రీత్యర్థే సహస్రనామ జపే పారాయణే వినియోగః ।

కరన్యాసః
విశ్వం విష్ణుర్వషట్కార ఇత్యంగుష్ఠాభ్యాం నమః
అమృతాంశూద్భవో భానురితి తర్జనీభ్యాం నమః
బ్రహ్మణ్యో బ్రహ్మకృత్ బ్రహ్మేతి మధ్యమాభ్యాం నమః
సువర్ణబిందు-రక్షోభ్య ఇతి అనామికాభ్యాం నమః
నిమిషోఽనిమిషః స్రగ్వీతి కనిష్ఠికాభ్యాం నమః
రథాంగపాణి-రక్షోభ్య ఇతి కరతల కరపృష్ఠాభ్యాం నమః

అంగన్యాసః
సువ్రతః సుముఖః సూక్ష్మ ఇతి జ్ఞానాయ హృదయాయ నమః
సహస్రమూర్తిః విశ్వాత్మా ఇతి ఐశ్వర్యాయ శిరసే స్వాహా
సహస్రార్చిః సప్తజిహ్వ ఇతి శక్త్యై శిఖాయై వషట్
త్రిసామా సామగస్సామేతి బలాయ కవచాయ హుం
రథాంగపాణి-రక్షోభ్య ఇతి నేత్రాభ్యాం వౌషట్
శార్​ఙ్గధన్వా గదాధర ఇతి వీర్యాయ అస్త్రాయఫట్
ఋతుః సుదర్శనః కాల ఇతి దిగ్భంధః

ధ్యానం
క్షీరోధన్వత్ప్రదేశే శుచిమణి-విలస-త్సైకతే-మౌక్తికానాం
మాలా-కౢప్తాసనస్థః స్ఫటిక-మణినిభై-ర్మౌక్తికై-ర్మండితాంగః ।
శుభ్రై-రభ్రై-రదభ్రై-రుపరివిరచితై-ర్ముక్త పీయూష వర్షైః
ఆనందీ నః పునీయా-దరినలినగదా శంఖపాణి-ర్ముకుందః ॥ 1 ॥

భూః పాదౌ యస్య నాభిర్వియ-దసుర నిలశ్చంద్ర సూర్యౌ చ నేత్రే
కర్ణావాశాః శిరోద్యౌర్ముఖమపి దహనో యస్య వాస్తేయమబ్ధిః ।
అంతఃస్థం యస్య విశ్వం సుర నరఖగగోభోగి గంధర్వదైత్యైః
చిత్రం రం రమ్యతే తం త్రిభువన వపుశం విష్ణుమీశం నమామి ॥ 2 ॥

ఓం నమో భగవతే వాసుదేవాయ !

శాంతాకారం భుజగశయనం పద్మనాభం సురేశం
విశ్వాధారం గగనసదృశం మేఘవర్ణం శుభాంగమ్ ।
లక్ష్మీకాంతం కమలనయనం యోగిహృద్ధ్యానగమ్యం
వందే విష్ణుం భవభయహరం సర్వలోకైకనాథమ్ ॥ 3 ॥

మేఘశ్యామం పీతకౌశేయవాసం
శ్రీవత్సాంకం కౌస్తుభోద్భాసితాంగమ్ ।
పుణ్యోపేతం పుండరీకాయతాక్షం
విష్ణుం వందే సర్వలోకైకనాథమ్ ॥ 4 ॥

నమః సమస్త భూతానాం ఆది భూతాయ భూభృతే ।
అనేకరూప రూపాయ విష్ణవే ప్రభవిష్ణవే ॥ 5॥

సశంఖచక్రం సకిరీటకుండలం
సపీతవస్త్రం సరసీరుహేక్షణమ్ ।
సహార వక్షఃస్థల శోభి కౌస్తుభం
నమామి విష్ణుం శిరసా చతుర్భుజమ్ । 6॥

ఛాయాయాం పారిజాతస్య హేమసింహాసనోపరి
ఆసీనమంబుదశ్యామమాయతాక్షమలంకృతమ్ ॥ 7 ॥

చంద్రాననం చతుర్బాహుం శ్రీవత్సాంకిత వక్షసం
రుక్మిణీ సత్యభామాభ్యాం సహితం కృష్ణమాశ్రయే ॥ 8 ॥

పంచపూజ
లం - పృథివ్యాత్మనే గంధం సమర్పయామి
హం - ఆకాశాత్మనే పుష్పైః పూజయామి
యం - వాయ్వాత్మనే ధూపమాఘ్రాపయామి
రం - అగ్న్యాత్మనే దీపం దర్శయామి
వం - అమృతాత్మనే నైవేద్యం నివేదయామి
సం - సర్వాత్మనే సర్వోపచార పూజా నమస్కారాన్ సమర్పయామి

స్తోత్రం

హరిః ఓం

విశ్వం విష్ణుర్వషట్కారో భూతభవ్యభవత్ప్రభుః ।
భూతకృద్భూతభృద్భావో భూతాత్మా భూతభావనః ॥ 1 ॥

పూతాత్మా పరమాత్మా చ ముక్తానాం పరమాగతిః ।
అవ్యయః పురుషః సాక్షీ క్షేత్రజ్ఞోఽక్షర ఏవ చ ॥ 2 ॥

యోగో యోగవిదాం నేతా ప్రధాన పురుషేశ్వరః ।
నారసింహవపుః శ్రీమాన్ కేశవః పురుషోత్తమః ॥ 3 ॥

సర్వః శర్వః శివః స్థాణుర్భూతాదిర్నిధిరవ్యయః ।
సంభవో భావనో భర్తా ప్రభవః ప్రభురీశ్వరః ॥ 4 ॥

స్వయంభూః శంభురాదిత్యః పుష్కరాక్షో మహాస్వనః ।
అనాదినిధనో ధాతా విధాతా ధాతురుత్తమః ॥ 5 ॥

అప్రమేయో హృషీకేశః పద్మనాభోఽమరప్రభుః ।
విశ్వకర్మా మనుస్త్వష్టా స్థవిష్ఠః స్థవిరో ధ్రువః ॥ 6 ॥

అగ్రాహ్యః శాశ్వతో కృష్ణో లోహితాక్షః ప్రతర్దనః ।
ప్రభూతస్త్రికకుబ్ధామ పవిత్రం మంగళం పరమ్ ॥ 7 ॥

ఈశానః ప్రాణదః ప్రాణో జ్యేష్ఠః శ్రేష్ఠః ప్రజాపతిః ।
హిరణ్యగర్భో భూగర్భో మాధవో మధుసూదనః ॥ 8 ॥

ఈశ్వరో విక్రమీధన్వీ మేధావీ విక్రమః క్రమః ।
అనుత్తమో దురాధర్షః కృతజ్ఞః కృతిరాత్మవాన్॥ 9 ॥

సురేశః శరణం శర్మ విశ్వరేతాః ప్రజాభవః ।
అహస్సంవత్సరో వ్యాళః ప్రత్యయః సర్వదర్శనః ॥ 10 ॥

అజస్సర్వేశ్వరః సిద్ధః సిద్ధిః సర్వాదిరచ్యుతః ।
వృషాకపిరమేయాత్మా సర్వయోగవినిస్సృతః ॥ 11 ॥

వసుర్వసుమనాః సత్యః సమాత్మా సమ్మితస్సమః ।
అమోఘః పుండరీకాక్షో వృషకర్మా వృషాకృతిః ॥ 12 ॥

రుద్రో బహుశిరా బభ్రుర్విశ్వయోనిః శుచిశ్రవాః ।
అమృతః శాశ్వతస్థాణుర్వరారోహో మహాతపాః ॥ 13 ॥

సర్వగః సర్వ విద్భానుర్విష్వక్సేనో జనార్దనః ।
వేదో వేదవిదవ్యంగో వేదాంగో వేదవిత్కవిః ॥ 14 ॥

లోకాధ్యక్షః సురాధ్యక్షో ధర్మాధ్యక్షః కృతాకృతః ।
చతురాత్మా చతుర్వ్యూహశ్చతుర్దంష్ట్రశ్చతుర్భుజః ॥ 15 ॥

భ్రాజిష్ణుర్భోజనం భోక్తా సహిష్ణుర్జగదాదిజః ।
అనఘో విజయో జేతా విశ్వయోనిః పునర్వసుః ॥ 16 ॥

ఉపేంద్రో వామనః ప్రాంశురమోఘః శుచిరూర్జితః ।
అతీంద్రః సంగ్రహః సర్గో ధృతాత్మా నియమో యమః ॥ 17 ॥

వేద్యో వైద్యః సదాయోగీ వీరహా మాధవో మధుః ।
అతీంద్రియో మహామాయో మహోత్సాహో మహాబలః ॥ 18 ॥

మహాబుద్ధిర్మహావీర్యో మహాశక్తిర్మహాద్యుతిః ।
అనిర్దేశ్యవపుః శ్రీమానమేయాత్మా మహాద్రిధృక్ ॥ 19 ॥

మహేశ్వాసో మహీభర్తా శ్రీనివాసః సతాంగతిః ।
అనిరుద్ధః సురానందో గోవిందో గోవిదాం పతిః ॥ 20 ॥

మరీచిర్దమనో హంసః సుపర్ణో భుజగోత్తమః ।
హిరణ్యనాభః సుతపాః పద్మనాభః ప్రజాపతిః ॥ 21 ॥

అమృత్యుః సర్వదృక్ సింహః సంధాతా సంధిమాన్ స్థిరః ।
అజో దుర్మర్షణః శాస్తా విశ్రుతాత్మా సురారిహా ॥ 22 ॥

గురుర్గురుతమో ధామ సత్యః సత్యపరాక్రమః ।
నిమిషోఽనిమిషః స్రగ్వీ వాచస్పతిరుదారధీః ॥ 23 ॥

అగ్రణీగ్రామణీః శ్రీమాన్ న్యాయో నేతా సమీరణః
సహస్రమూర్ధా విశ్వాత్మా సహస్రాక్షః సహస్రపాత్ ॥ 24 ॥

ఆవర్తనో నివృత్తాత్మా సంవృతః సంప్రమర్దనః ।
అహః సంవర్తకో వహ్నిరనిలో ధరణీధరః ॥ 25 ॥

సుప్రసాదః ప్రసన్నాత్మా విశ్వధృగ్విశ్వభుగ్విభుః ।
సత్కర్తా సత్కృతః సాధుర్జహ్నుర్నారాయణో నరః ॥ 26 ॥

అసంఖ్యేయోఽప్రమేయాత్మా విశిష్టః శిష్టకృచ్ఛుచిః ।
సిద్ధార్థః సిద్ధసంకల్పః సిద్ధిదః సిద్ధి సాధనః ॥ 27 ॥

వృషాహీ వృషభో విష్ణుర్వృషపర్వా వృషోదరః ।
వర్ధనో వర్ధమానశ్చ వివిక్తః శ్రుతిసాగరః ॥ 28 ॥

సుభుజో దుర్ధరో వాగ్మీ మహేంద్రో వసుదో వసుః ।
నైకరూపో బృహద్రూపః శిపివిష్టః ప్రకాశనః ॥ 29 ॥

ఓజస్తేజోద్యుతిధరః ప్రకాశాత్మా ప్రతాపనః ।
ఋద్ధః స్పష్టాక్షరో మంత్రశ్చంద్రాంశుర్భాస్కరద్యుతిః ॥ 30 ॥

అమృతాంశూద్భవో భానుః శశబిందుః సురేశ్వరః ।
ఔషధం జగతః సేతుః సత్యధర్మపరాక్రమః ॥ 31 ॥

భూతభవ్యభవన్నాథః పవనః పావనోఽనలః ।
కామహా కామకృత్కాంతః కామః కామప్రదః ప్రభుః ॥ 32 ॥

యుగాది కృద్యుగావర్తో నైకమాయో మహాశనః ।
అదృశ్యో వ్యక్తరూపశ్చ సహస్రజిదనంతజిత్ ॥ 33 ॥

ఇష్టోఽవిశిష్టః శిష్టేష్టః శిఖండీ నహుషో వృషః ।
క్రోధహా క్రోధకృత్కర్తా విశ్వబాహుర్మహీధరః ॥ 34 ॥

అచ్యుతః ప్రథితః ప్రాణః ప్రాణదో వాసవానుజః ।
అపాంనిధిరధిష్ఠానమప్రమత్తః ప్రతిష్ఠితః ॥ 35 ॥

స్కందః స్కందధరో ధుర్యో వరదో వాయువాహనః ।
వాసుదేవో బృహద్భానురాదిదేవః పురంధరః ॥ 36 ॥

అశోకస్తారణస్తారః శూరః శౌరిర్జనేశ్వరః ।
అనుకూలః శతావర్తః పద్మీ పద్మనిభేక్షణః ॥ 37 ॥

పద్మనాభోఽరవిందాక్షః పద్మగర్భః శరీరభృత్ ।
మహర్ధిరృద్ధో వృద్ధాత్మా మహాక్షో గరుడధ్వజః ॥ 38 ॥

అతులః శరభో భీమః సమయజ్ఞో హవిర్హరిః ।
సర్వలక్షణలక్షణ్యో లక్ష్మీవాన్ సమితింజయః ॥ 39 ॥

విక్షరో రోహితో మార్గో హేతుర్దామోదరః సహః ।
మహీధరో మహాభాగో వేగవానమితాశనః ॥ 40 ॥

ఉద్భవః, క్షోభణో దేవః శ్రీగర్భః పరమేశ్వరః ।
కరణం కారణం కర్తా వికర్తా గహనో గుహః ॥ 41 ॥

వ్యవసాయో వ్యవస్థానః సంస్థానః స్థానదో ధ్రువః ।
పరర్ధిః పరమస్పష్టః తుష్టః పుష్టః శుభేక్షణః ॥ 42 ॥

రామో విరామో విరజో మార్గోనేయో నయోఽనయః ।
వీరః శక్తిమతాం శ్రేష్ఠో ధర్మోధర్మ విదుత్తమః ॥ 43 ॥

వైకుంఠః పురుషః ప్రాణః ప్రాణదః ప్రణవః పృథుః ।
హిరణ్యగర్భః శత్రుఘ్నో వ్యాప్తో వాయురధోక్షజః ॥ 44 ॥

ఋతుః సుదర్శనః కాలః పరమేష్ఠీ పరిగ్రహః ।
ఉగ్రః సంవత్సరో దక్షో విశ్రామో విశ్వదక్షిణః ॥ 45 ॥

విస్తారః స్థావర స్థాణుః ప్రమాణం బీజమవ్యయమ్ ।
అర్థోఽనర్థో మహాకోశో మహాభోగో మహాధనః ॥ 46 ॥

అనిర్విణ్ణః స్థవిష్ఠో భూర్ధర్మయూపో మహామఖః ।
నక్షత్రనేమిర్నక్షత్రీ క్షమః, క్షామః సమీహనః ॥ 47 ॥

యజ్ఞ ఇజ్యో మహేజ్యశ్చ క్రతుః సత్రం సతాంగతిః ।
సర్వదర్శీ విముక్తాత్మా సర్వజ్ఞో జ్ఞానముత్తమమ్ ॥ 48 ॥

సువ్రతః సుముఖః సూక్ష్మః సుఘోషః సుఖదః సుహృత్ ।
మనోహరో జితక్రోధో వీర బాహుర్విదారణః ॥ 49 ॥

స్వాపనః స్వవశో వ్యాపీ నైకాత్మా నైకకర్మకృత్। ।
వత్సరో వత్సలో వత్సీ రత్నగర్భో ధనేశ్వరః ॥ 50 ॥

ధర్మగుబ్ధర్మకృద్ధర్మీ సదసత్క్షరమక్షరం॥
అవిజ్ఞాతా సహస్రాంశుర్విధాతా కృతలక్షణః ॥ 51 ॥

గభస్తినేమిః సత్త్వస్థః సింహో భూత మహేశ్వరః ।
ఆదిదేవో మహాదేవో దేవేశో దేవభృద్గురుః ॥ 52 ॥

ఉత్తరో గోపతిర్గోప్తా జ్ఞానగమ్యః పురాతనః ।
శరీర భూతభృద్ భోక్తా కపీంద్రో భూరిదక్షిణః ॥ 53 ॥

సోమపోఽమృతపః సోమః పురుజిత్ పురుసత్తమః ।
వినయో జయః సత్యసంధో దాశార్హః సాత్వతాం పతిః ॥ 54 ॥

జీవో వినయితా సాక్షీ ముకుందోఽమిత విక్రమః ।
అంభోనిధిరనంతాత్మా మహోదధి శయోంతకః ॥ 55 ॥

అజో మహార్హః స్వాభావ్యో జితామిత్రః ప్రమోదనః ।
ఆనందోఽనందనోనందః సత్యధర్మా త్రివిక్రమః ॥ 56 ॥

మహర్షిః కపిలాచార్యః కృతజ్ఞో మేదినీపతిః ।
త్రిపదస్త్రిదశాధ్యక్షో మహాశృంగః కృతాంతకృత్ ॥ 57 ॥

మహావరాహో గోవిందః సుషేణః కనకాంగదీ ।
గుహ్యో గభీరో గహనో గుప్తశ్చక్ర గదాధరః ॥ 58 ॥

వేధాః స్వాంగోఽజితః కృష్ణో దృఢః సంకర్షణోఽచ్యుతః ।
వరుణో వారుణో వృక్షః పుష్కరాక్షో మహామనాః ॥ 59 ॥

భగవాన్ భగహాఽఽనందీ వనమాలీ హలాయుధః ।
ఆదిత్యో జ్యోతిరాదిత్యః సహిష్ణుర్గతిసత్తమః ॥ 60 ॥

సుధన్వా ఖండపరశుర్దారుణో ద్రవిణప్రదః ।
దివఃస్పృక్ సర్వదృగ్వ్యాసో వాచస్పతిరయోనిజః ॥ 61 ॥

త్రిసామా సామగః సామ నిర్వాణం భేషజం భిషక్ ।
సంన్యాసకృచ్ఛమః శాంతో నిష్ఠా శాంతిః పరాయణం। 62 ॥

శుభాంగః శాంతిదః స్రష్టా కుముదః కువలేశయః ।
గోహితో గోపతిర్గోప్తా వృషభాక్షో వృషప్రియః ॥ 63 ॥

అనివర్తీ నివృత్తాత్మా సంక్షేప్తా క్షేమకృచ్ఛివః ।
శ్రీవత్సవక్షాః శ్రీవాసః శ్రీపతిః శ్రీమతాంవరః ॥ 64 ॥

శ్రీదః శ్రీశః శ్రీనివాసః శ్రీనిధిః శ్రీవిభావనః ।
శ్రీధరః శ్రీకరః శ్రేయః శ్రీమాँల్లోకత్రయాశ్రయః ॥ 65 ॥

స్వక్షః స్వంగః శతానందో నందిర్జ్యోతిర్గణేశ్వరః ।
విజితాత్మాఽవిధేయాత్మా సత్కీర్తిశ్చిన్నసంశయః ॥ 66 ॥

ఉదీర్ణః సర్వతశ్చక్షురనీశః శాశ్వతస్థిరః ।
భూశయో భూషణో భూతిర్విశోకః శోకనాశనః ॥ 67 ॥

అర్చిష్మానర్చితః కుంభో విశుద్ధాత్మా విశోధనః ।
అనిరుద్ధోఽప్రతిరథః ప్రద్యుమ్నోఽమితవిక్రమః ॥ 68 ॥

కాలనేమినిహా వీరః శౌరిః శూరజనేశ్వరః ।
త్రిలోకాత్మా త్రిలోకేశః కేశవః కేశిహా హరిః ॥ 69 ॥

కామదేవః కామపాలః కామీ కాంతః కృతాగమః ।
అనిర్దేశ్యవపుర్విష్ణుర్వీరోఽనంతో ధనంజయః ॥ 70 ॥

బ్రహ్మణ్యో బ్రహ్మకృద్ బ్రహ్మా బ్రహ్మ బ్రహ్మవివర్ధనః ।
బ్రహ్మవిద్ బ్రాహ్మణో బ్రహ్మీ బ్రహ్మజ్ఞో బ్రాహ్మణప్రియః ॥ 71 ॥

మహాక్రమో మహాకర్మా మహాతేజా మహోరగః ।
మహాక్రతుర్మహాయజ్వా మహాయజ్ఞో మహాహవిః ॥ 72 ॥

స్తవ్యః స్తవప్రియః స్తోత్రం స్తుతిః స్తోతా రణప్రియః ।
పూర్ణః పూరయితా పుణ్యః పుణ్యకీర్తిరనామయః ॥ 73 ॥

మనోజవస్తీర్థకరో వసురేతా వసుప్రదః ।
వసుప్రదో వాసుదేవో వసుర్వసుమనా హవిః ॥ 74 ॥

సద్గతిః సత్కృతిః సత్తా సద్భూతిః సత్పరాయణః ।
శూరసేనో యదుశ్రేష్ఠః సన్నివాసః సుయామునః ॥ 75 ॥

భూతావాసో వాసుదేవః సర్వాసునిలయోఽనలః ।
దర్పహా దర్పదో దృప్తో దుర్ధరోఽథాపరాజితః ॥ 76 ॥

విశ్వమూర్తిర్మహామూర్తిర్దీప్తమూర్తిరమూర్తిమాన్ ।
అనేకమూర్తిరవ్యక్తః శతమూర్తిః శతాననః ॥ 77 ॥

ఏకో నైకః సవః కః కిం యత్తత్ పదమనుత్తమమ్ ।
లోకబంధుర్లోకనాథో మాధవో భక్తవత్సలః ॥ 78 ॥

సువర్ణవర్ణో హేమాంగో వరాంగశ్చందనాంగదీ ।
వీరహా విషమః శూన్యో ఘృతాశీరచలశ్చలః ॥ 79 ॥

అమానీ మానదో మాన్యో లోకస్వామీ త్రిలోకధృత్ । [త్రిలోకధృక్]
సుమేధా మేధజో ధన్యః సత్యమేధా ధరాధరః ॥ 80 ॥

తేజోఽవృషో ద్యుతిధరః సర్వశస్త్రభృతాంవరః ।
ప్రగ్రహో నిగ్రహో వ్యగ్రో నైకశృంగో గదాగ్రజః ॥ 81 ॥

చతుర్మూర్తి శ్చతుర్బాహు శ్చతుర్వ్యూహ శ్చతుర్గతిః ।
చతురాత్మా చతుర్భావశ్చతుర్వేదవిదేకపాత్ ॥ 82 ॥

సమావర్తోఽనివృత్తాత్మా దుర్జయో దురతిక్రమః ।
దుర్లభో దుర్గమో దుర్గో దురావాసో దురారిహా ॥ 83 ॥

శుభాంగో లోకసారంగః సుతంతుస్తంతువర్ధనః ।
ఇంద్రకర్మా మహాకర్మా కృతకర్మా కృతాగమః ॥ 84 ॥

ఉద్భవః సుందరః సుందో రత్ననాభః సులోచనః ।
అర్కో వాజసనః శృంగీ జయంతః సర్వవిజ్జయీ ॥ 85 ॥

సువర్ణబిందు-రక్షోభ్యః సర్వవాగీశ్వరేశ్వరః ।
మహాహ్రదో మహాగర్తో మహాభూతో మహానిధిః ॥ 86 ॥

కుముదః కుందరః కుందః పర్జన్యః పావనోఽనిలః ।
అమృతాశోఽమృతవపుః సర్వజ్ఞః సర్వతోముఖః ॥ 87 ॥

సులభః సువ్రతః సిద్ధః శత్రుజిచ్ఛత్రుతాపనః ।
న్యగ్రోధోఽదుంబరోఽశ్వత్థశ్చాణూరాంధ్ర నిషూదనః ॥ 88 ॥

సహస్రార్చిః సప్తజిహ్వః సప్తైధాః సప్తవాహనః ।
అమూర్తిరనఘోఽచింత్యో భయకృద్భయనాశనః ॥ 89 ॥

అణుర్బృహత్కృశః స్థూలో గుణభృన్నిర్గుణో మహాన్ ।
అధృతః స్వధృతః స్వాస్యః ప్రాగ్వంశో వంశవర్ధనః ॥ 90 ॥

భారభృత్ కథితో యోగీ యోగీశః సర్వకామదః ।
ఆశ్రమః శ్రమణః, క్షామః సుపర్ణో వాయువాహనః ॥ 91 ॥

ధనుర్ధరో ధనుర్వేదో దండో దమయితా దమః ।
అపరాజితః సర్వసహో నియంతాఽనియమోఽయమః ॥ 92 ॥

సత్త్వవాన్ సాత్త్వికః సత్యః సత్యధర్మపరాయణః ।
అభిప్రాయః ప్రియార్హోఽర్హః ప్రియకృత్ ప్రీతివర్ధనః ॥ 93 ॥

విహాయసగతిర్జ్యోతిః సురుచిర్హుతభుగ్విభుః ।
రవిర్విరోచనః సూర్యః సవితా రవిలోచనః ॥ 94 ॥

అనంతో హుతభుగ్భోక్తా సుఖదో నైకజోఽగ్రజః ।
అనిర్విణ్ణః సదామర్షీ లోకధిష్ఠానమద్భుతః ॥ 95 ॥

సనాత్సనాతనతమః కపిలః కపిరవ్యయః ।
స్వస్తిదః స్వస్తికృత్స్వస్తిః స్వస్తిభుక్ స్వస్తిదక్షిణః ॥ 96 ॥

అరౌద్రః కుండలీ చక్రీ విక్రమ్యూర్జితశాసనః ।
శబ్దాతిగః శబ్దసహః శిశిరః శర్వరీకరః ॥ 97 ॥

అక్రూరః పేశలో దక్షో దక్షిణః, క్షమిణాంవరః ।
విద్వత్తమో వీతభయః పుణ్యశ్రవణకీర్తనః ॥ 98 ॥

ఉత్తారణో దుష్కృతిహా పుణ్యో దుఃస్వప్ననాశనః ।
వీరహా రక్షణః సంతో జీవనః పర్యవస్థితః ॥ 99 ॥

అనంతరూపోఽనంత శ్రీర్జితమన్యుర్భయాపహః ।
చతురశ్రో గభీరాత్మా విదిశో వ్యాదిశో దిశః ॥ 100 ॥

అనాదిర్భూర్భువో లక్ష్మీః సువీరో రుచిరాంగదః ।
జననో జనజన్మాదిర్భీమో భీమపరాక్రమః ॥ 101 ॥

ఆధారనిలయోఽధాతా పుష్పహాసః ప్రజాగరః ।
ఊర్ధ్వగః సత్పథాచారః ప్రాణదః ప్రణవః పణః ॥ 102 ॥

ప్రమాణం ప్రాణనిలయః ప్రాణభృత్ ప్రాణజీవనః ।
తత్త్వం తత్త్వవిదేకాత్మా జన్మమృత్యుజరాతిగః ॥ 103 ॥

భూర్భువః స్వస్తరుస్తారః సవితా ప్రపితామహః ।
యజ్ఞో యజ్ఞపతిర్యజ్వా యజ్ఞాంగో యజ్ఞవాహనః ॥ 104 ॥

యజ్ఞభృద్ యజ్ఞకృద్ యజ్ఞీ యజ్ఞభుక్ యజ్ఞసాధనః ।
యజ్ఞాంతకృద్ యజ్ఞగుహ్యమన్నమన్నాద ఏవ చ ॥ 105 ॥

ఆత్మయోనిః స్వయంజాతో వైఖానః సామగాయనః ।
దేవకీనందనః స్రష్టా క్షితీశః పాపనాశనః ॥ 106 ॥

శంఖభృన్నందకీ చక్రీ శార్​ఙ్గధన్వా గదాధరః ।
రథాంగపాణి-రక్షోభ్యః సర్వప్రహరణాయుధః ॥ 107 ॥

శ్రీ సర్వప్రహరణాయుధ ఓం నమ ఇతి ।

వనమాలీ గదీ శార్​ఙ్గీ శంఖీ చక్రీ చ నందకీ ।
శ్రీమాన్నారాయణో విష్ణుర్వాసుదేవోఽభిరక్షతు ॥ 108 ॥

శ్రీ వాసుదేవోఽభిరక్షతు ఓం నమ ఇతి ।

ఉత్తర పీఠికా

ఫలశ్రుతిః
ఇతీదం కీర్తనీయస్య కేశవస్య మహాత్మనః ।
నామ్నాం సహస్రం దివ్యానామశేషేణ ప్రకీర్తితం। ॥ 1 ॥

య ఇదం శృణుయాన్నిత్యం యశ్చాపి పరికీర్తయేత్॥
నాశుభం ప్రాప్నుయాత్ కించిత్సోఽముత్రేహ చ మానవః ॥ 2 ॥

వేదాంతగో బ్రాహ్మణః స్యాత్ క్షత్రియో విజయీ భవేత్ ।
వైశ్యో ధనసమృద్ధః స్యాత్ శూద్రః సుఖమవాప్నుయాత్ ॥ 3 ॥

ధర్మార్థీ ప్రాప్నుయాద్ధర్మమర్థార్థీ చార్థమాప్నుయాత్ ।
కామానవాప్నుయాత్ కామీ ప్రజార్థీ చాప్నుయాత్ప్రజామ్ ॥ 4 ॥ [ప్రాప్నుయాత్ప్రజాం]

భక్తిమాన్ యః సదోత్థాయ శుచిస్తద్గతమానసః ।
సహస్రం వాసుదేవస్య నామ్నామేతత్ ప్రకీర్తయేత్ ॥ 5 ॥

యశః ప్రాప్నోతి విపులం యాతిప్రాధాన్యమేవ చ । [జ్ఞాతి]
అచలాం శ్రియమాప్నోతి శ్రేయః ప్రాప్నోత్యనుత్తమం। ॥ 6 ॥

న భయం క్వచిదాప్నోతి వీర్యం తేజశ్చ విందతి ।
భవత్యరోగో ద్యుతిమాన్ బలరూప గుణాన్వితః ॥ 7 ॥

రోగార్తో ముచ్యతే రోగాద్బద్ధో ముచ్యేత బంధనాత్ ।
భయాన్ముచ్యేత భీతస్తు ముచ్యేతాపన్న ఆపదః ॥ 8 ॥

దుర్గాణ్యతితరత్యాశు పురుషః పురుషోత్తమమ్ ।
స్తువన్నామసహస్రేణ నిత్యం భక్తిసమన్వితః ॥ 9 ॥

వాసుదేవాశ్రయో మర్త్యో వాసుదేవపరాయణః ।
సర్వపాపవిశుద్ధాత్మా యాతి బ్రహ్మ సనాతనం। ॥ 10 ॥

న వాసుదేవ భక్తానామశుభం విద్యతే క్వచిత్ ।
జన్మమృత్యుజరావ్యాధిభయం నైవోపజాయతే ॥ 11 ॥

ఇమం స్తవమధీయానః శ్రద్ధాభక్తిసమన్వితః ।
యుజ్యేతాత్మ సుఖక్షాంతి శ్రీధృతి స్మృతి కీర్తిభిః ॥ 12 ॥

న క్రోధో న చ మాత్సర్యం న లోభో నాశుభామతిః ।
భవంతి కృతపుణ్యానాం భక్తానాం పురుషోత్తమే ॥ 13 ॥

ద్యౌః స-చంద్రార్క నక్షత్రా ఖం దిశో భూర్మహోదధిః ।
వాసుదేవస్య వీర్యేణ విధృతాని మహాత్మనః ॥ 14 ॥

ససురాసురగంధర్వం సయక్షోరగరాక్షసమ్ ।
జగద్వశే వర్తతేదం కృష్ణస్య స చరాచరం। ॥ 15 ॥

ఇంద్రియాణి మనోబుద్ధిః సత్త్వం తేజో బలం ధృతిః ।
వాసుదేవాత్మకాన్యాహుః, క్షేత్రం క్షేత్రజ్ఞ ఏవ చ ॥ 16 ॥

సర్వాగమానామాచారః ప్రథమం పరికల్పతే ।
ఆచారప్రభవో ధర్మో ధర్మస్య ప్రభురచ్యుతః ॥ 17 ॥

ఋషయః పితరో దేవా మహాభూతాని ధాతవః ।
జంగమాజంగమం చేదం జగన్నారాయణోద్భవమ్ ॥ 18 ॥

యోగోజ్ఞానం తథా సాంఖ్యం విద్యాః శిల్పాదికర్మ చ ।
వేదాః శాస్త్రాణి విజ్ఞానమేతత్సర్వం జనార్దనాత్ ॥ 19 ॥

ఏకో విష్ణుర్మహద్భూతం పృథగ్భూతాన్యనేకశః ।
త్రీంలోకాన్వ్యాప్య భూతాత్మా భుంక్తే విశ్వభుగవ్యయః ॥ 20 ॥

ఇమం స్తవం భగవతో విష్ణోర్వ్యాసేన కీర్తితమ్ ।
పఠేద్య ఇచ్చేత్పురుషః శ్రేయః ప్రాప్తుం సుఖాని చ ॥ 21 ॥

విశ్వేశ్వరమజం దేవం జగతః ప్రభుమవ్యయం।
భజంతి యే పుష్కరాక్షం న తే యాంతి పరాభవమ్ ॥ 22 ॥

న తే యాంతి పరాభవం ఓం నమ ఇతి ।

అర్జున ఉవాచ
పద్మపత్ర విశాలాక్ష పద్మనాభ సురోత్తమ ।
భక్తానా-మనురక్తానాం త్రాతా భవ జనార్దన ॥ 23 ॥

శ్రీభగవానువాచ
యో మాం నామసహస్రేణ స్తోతుమిచ్ఛతి పాండవ ।
సోఽహమేకేన శ్లోకేన స్తుత ఏవ న సంశయః ॥ 24 ॥

స్తుత ఏవ న సంశయ ఓం నమ ఇతి ।

వ్యాస ఉవాచ
వాసనాద్వాసుదేవస్య వాసితం భువనత్రయమ్ ।
సర్వభూతనివాసోఽసి వాసుదేవ నమోఽస్తు తే ॥ 25 ॥

శ్రీవాసుదేవ నమోఽస్తు తే ఓం నమ ఇతి ।

పార్వత్యువాచ
కేనోపాయేన లఘునా విష్ణోర్నామసహస్రకమ్ ।
పఠ్యతే పండితైర్నిత్యం శ్రోతుమిచ్ఛామ్యహం ప్రభో ॥ 26 ॥

ఈశ్వర ఉవాచ
శ్రీరామ రామ రామేతి రమే రామే మనోరమే ।
సహస్రనామ తత్తుల్యం రామనామ వరాననే ॥ 27 ॥

శ్రీరామ నామ వరానన ఓం నమ ఇతి ।

బ్రహ్మోవాచ
నమోఽస్త్వనంతాయ సహస్రమూర్తయే సహస్రపాదాక్షిశిరోరుబాహవే ।
సహస్రనామ్నే పురుషాయ శాశ్వతే సహస్రకోటీ యుగధారిణే నమః ॥ 28 ॥

శ్రీ సహస్రకోటీ యుగధారిణే నమ ఓం నమ ఇతి ।

సంజయ ఉవాచ
యత్ర యోగేశ్వరః కృష్ణో యత్ర పార్థో ధనుర్ధరః ।
తత్ర శ్రీర్విజయో భూతిర్ధ్రువా నీతిర్మతిర్మమ ॥ 29 ॥

శ్రీ భగవాన్ ఉవాచ
అనన్యాశ్చింతయంతో మాం యే జనాః పర్యుపాసతే ।
తేషాం నిత్యాభియుక్తానాం యోగక్షేమం వహామ్యహం। ॥ 30 ॥

పరిత్రాణాయ సాధూనాం వినాశాయ చ దుష్కృతాం। ।
ధర్మసంస్థాపనార్థాయ సంభవామి యుగే యుగే ॥ 31 ॥

ఆర్తాః విషణ్ణాః శిథిలాశ్చ భీతాః ఘోరేషు చ వ్యాధిషు వర్తమానాః ।
సంకీర్త్య నారాయణశబ్దమాత్రం విముక్తదుఃఖాః సుఖినో భవంతి ॥ 32 ॥

కాయేన వాచా మనసేంద్రియైర్వా బుద్ధ్యాత్మనా వా ప్రకృతేః స్వభావాత్ ।
కరోమి యద్యత్సకలం పరస్మై నారాయణాయేతి సమర్పయామి ॥ 33 ॥

యదక్షర పదభ్రష్టం మాత్రాహీనం తు యద్భవేత్
తత్సర్వం క్షమ్యతాం దేవ నారాయణ నమోఽస్తు తే ।
విసర్గ బిందు మాత్రాణి పదపాదాక్షరాణి చ
న్యూనాని చాతిరిక్తాని క్షమస్వ పురుషోత్తమ ॥

ఇతి శ్రీ మహాభారతే శతసాహస్రికాయాం 
సంహితాయాం వైయాసిక్యామనుశాసన పర్వాంతర్గత ఆనుశాసనిక పర్వణి, 
మోక్షధర్మే భీష్మ యుధిష్ఠిర సంవాదే 
శ్రీ విష్ణోర్దివ్య సహస్రనామ స్తోత్రం 
నామైకోన పంచ శతాధిక శతతమోధ్యాయః ॥

శ్రీ విష్ణు సహస్రనామ స్తోత్రం సమాప్తమ్ ॥
ఓం తత్సత్ సర్వం శ్రీ కృష్ణార్పణమస్తు ॥`,englishTitle:`Sri Vishnu Sahasranama Stotram`,englishContent:`Om Shuklambharadharam Vishnum Shashivarnam Chaturbhujam |
Prasanna Vadanam Dhyayet Sarva Vighnopashantaye || 1 ||

Yasya Dvirada Vaktradya Parishadyah Parah Shatam |
Vighnam Nighnanti Satatam Vishwaksenam Tamashraye || 2 ||

POORVA PEETHIKA

Vyasam Vasishta Naptaram Shakteh Pautram Akalmasham |
Parasharatmajam Vande Shukatatam Taponidhim || 3 ||

Vyasaya Vishnu Roopaya Vyasa Roopaya Vishnave |
Namo Vai Brahma Nidhaye Vasishtaya Namo Namah || 4 ||

Avikaraya Shuddhaya Nityaya Paramatmane |
Sadaika Roopa Roopaya Vishnave Sarvajishnave || 5 ||

Yasya Smarana Matrena Janma Samsara Bandhanat |
Vimuchyate Namastasmai Vishnave Prabhavishnave || 6 ||

Om Namo Vishnave Prabhavishnave ||

Sri Vaishampayana Uvacha

Shrutva Dharma Nasheshena Pavanani Cha Sarvashah |
Yudhishthirah Shantanavam Punarevabhyabhashata || 7 ||

Yudhishthira Uvacha

Kimekam Daivatam Loke Kim Vapyekam Parayanam |
Stuvantah Kam Kamarchantah Prapnuyur Manavah Shubham || 8 ||

Ko Dharmah Sarva Dharmanam Bhavatah Paramomatah |
Kim Japan Muchyate Jantur Janma Samsara Bandhanat || 9 ||

Sri Bhishma Uvacha

Jagatprabhum Devadevam Anantam Purushottamam |
Stuvan Nama Sahasrena Purushah Satatotthitah || 10 ||

Tameva Charchayannityam Bhaktya Purusham Avyayam |
Dhyayan Stuvan Namasyamshcha Yajamanas Tameva Cha || 11 ||

Anadi Nidhanam Vishnum Sarvaloka Maheshwaram |
Lokadhyaksham Stuvannityam Sarva Duhkhatigo Bhavet || 12 ||

Brahmanyam Sarva Dharmajn am Lokanam Keerti Vardhanam |
Lokanatham Mahadbhutam Sarvabhuta Bhavodbhavam || 13 ||

Esha Me Sarva Dharmanam Dharmo'dhikatamo Matah |
Yad Bhaktya Pundarikaksham Stavair Archen Narah Sada || 14 ||

Paramam Yo Mahattejah Paramam Yo Mahattapah |
Paramam Yo Mahad Brahma Paramam Yah Parayanam || 15 ||

Pavitranam Pavitram Yo Mangalanam Cha Mangalam |
Daivatam Devatanam Cha Bhutanam Yo'vyayah Pita || 16 ||

Yatah Sarvani Bhutani Bhavantyadi Yugagame |
Yasminshcha Pralayam Yanti Punareva Yugakshaye || 17 ||

Tasya Loka Pradhanasya Jagannathasya Bhoopate |
Vishnor Nama Sahasram Me Shrunu Papa Bhayapaham || 18 ||

Yani Namani Gaunani Vikhyatani Mahatmanah |
Rishibhih Parigeetani Tani Vakshyami Bhootaye || 19 ||

Rishir Namnam Sahasrasya Vedavyaso Mahamunih |
Chando'nushtup Tatha Devo Bhagavan Devakeesutah || 20 ||

Amritamshoodbhavo Beejam Shaktir Devaki Nandanah |
Trisama Hridayam Tasya Shantyarthe Viniyujyate || 21 ||

Vishnum Jishnum Mahavishnum Prabhavishnum Maheshwaram |
Aneka Roopa Daityantam Namami Purushottamam || 22 ||

POORVA NYASAH

Asya Sri Vishnor Divya Sahasranama Stotra Mahamantrasya |
Sri Vedavyaso Bhagavan Rishih |
Anushtup Chandah |
Sri Mahavishnuh Paramatma Srimannarayano Devata |
Amritamshoodbhavo Bhanuriti Beejam |
Devakeenandanah Srashteti Shaktih |
Udbhavah Kshobhano Deva Iti Paramo Mantrah |
Shankhabhrun Nandaki Chakreeti Keelakam |
Sharngadhanva Gadadhara Ityastram |
Rathangapani Rakshobhya Iti Netram |
Trisama Samagah Sameti Kavacham |
Anandam Parabrahmeti Yonih |
Rituh Sudarshanah Kala Iti Digbandhah |
Sri Vishwaroopa Iti Dhyanam |
Sri Mahavishnu Preetyarthe Sahasranama Jape Parayane Viniyogah ||

KARANYASAH

Vishwam Vishnur Vashatkara Ityangushthabhyam Namah |
Amritamshoodbhavo Bhanuriti Tarjaneebhyam Namah |
Brahmanyo Brahmakrit Brahmeti Madhyamabhyam Namah |
Suvarnabindu Rakshobhya Iti Anamikabhyam Namah |
Nimisho'nimishah Sragveeti Kanishthikabhyam Namah |
Rathangapani Rakshobhya Iti Karatala Karaprushtabhyam Namah ||

ANGANYASAH

Suvratah Sumukhah Sookshma Iti Jnanaya Hridayaya Namah |
Sahasramurtih Vishwatma Iti Aishwaryaya Shirase Swaha |
Sahasrarchih Saptajihva Iti Shaktyai Shikhayai Vashat |
Trisama Samagah Sameti Balaya Kavachaya Hum |
Rathangapani Rakshobhya Iti Netrabhyam Vaushat |
Sharngadhanva Gadadhara Iti Veeryaya Astraya Phat |
Rituh Sudarshanah Kala Iti Digbandhah ||

DHYANAM

Ksheerodhanvat Pradeshe Shuchimani Vilasat Saikate Mauktikanam |
Mala Kliptasanasthah Sphatika Mani Nibhair Mauktikair Manditangah |
Shubhrair Abhrair Adabhrair Upari Virachitair Mukta Peeyusha Varshaih |
Anandi Nah Puneeyad Arinalina Gada Shankhapani Mukundah || 1 ||

Bhooh Padau Yasya Nabhir Viyad Asura Nilash Chandra Suryau Cha Netre |
Karnav Ashah Shiro Dyaur Mukhamapi Dahanah Yasya Vasteyam Abdhih |
Antahstham Yasya Vishwam Sura Nara Khaga Go Bhogi Gandharva Daityaih |
Chitram Ram Ramyate Tam Tribhuvana Vapusham Vishnum Isham Namami || 2 ||

Om Namo Bhagavate Vasudevaya ||

Shantakaram Bhujagashayanam Padmanabham Suresham |
Vishwadharam Gaganasadrusham Meghavarnam Shubhangam |
Lakshmikantam Kamalanayanam Yogih Hridhyanagamyam |
Vande Vishnum Bhavabhayaharam Sarvalokaikanatham || 3 ||

Meghashyamam Peeta Kausheya Vasam |
Srivatsankam Kaustubhodbhasitangam |
Punyopetam Pundareekayataksham |
Vishnum Vande Sarvalokaikanatham || 4 ||

Namah Samasta Bhutanam Adi Bhutaya Bhoo Bhrute |
Aneka Roopa Roopaya Vishnave Prabhavishnave || 5 ||

Sashankha Chakram Sakerita Kundalam |
Sapeeta Vastram Saraseeruhekshanam |
Sahara Vakshahsthala Shobhi Kaustubham |
Namami Vishnum Shirasa Chaturbhujam || 6 ||

Chhayayam Parijatasya Hemasimhasanopari |
Aaseenam Ambudashyamam Ayataksham Alankritam || 7 ||

Chandrananam Chaturbahum Srivatsankita Vakshasam |
Rukmini Satyabhamabhyam Sahitam Krishnam Ashraye || 8 ||

PANCHA POOJA

Lam Prithivyatmane Gandham Samarpayami |
Ham Akashatmane Pushpaih Poojayami |
Yam Vayvatmane Dhoopam Aghrapayami |
Ram Agnyatmane Deepam Darshayami |
Vam Amritatmane Naivedyam Nivedayami |
Sam Sarvatmane Sarvopachara Pooja Namaskaran Samarpayami ||

STOTRAM

Harihi Om

Vishwam Vishnur Vashatkaro Bhoota Bhavya Bhavat Prabhuh |
Bhoota Krid Bhoota Bhrid Bhavo Bhootatma Bhoota Bhavanah || 1 ||

Pootatma Paramatma Cha Muktanam Parama Gatih |
Avyayah Purushah Sakshi Kshetrajño'kshara Eva Cha || 2 ||

Yogo Yogavidam Neta Pradhana Purusheshwarah |
Narasimha Vapuh Shriman Keshavah Purushottamah || 3 ||

Sarvah Sharvah Shivah Sthanur Bhootaadir Nidhir Avyayah |
Sambhavo Bhavano Bharta Prabhavah Prabhur Ishwarah || 4 ||

Swayambhooh Shambhur Adityah Pushkaraksho Mahaswanah |
Anadi Nidhanah Dhata Vidhata Dhatur Uttamah || 5 ||

Aprameyo Hrishikesah Padmanabho'mara Prabhuh |
Vishwakarma Manustvashta Sthavishtah Sthaviro Dhruvah || 6 ||

Agrahyah Shashwato Krishno Lohitakshah Pratardanah |
Prabhootas Trikakubdhama Pavitram Mangalam Param || 7 ||

Ishanah Pranadah Prano Jyeshthah Shreshthah Prajapatih |
Hiranyagarbho Bhoogarbho Madhavo Madhusoodanah || 8 ||

Ishwaro Vikrami Dhanvi Medhavi Vikramah Kramah |
Anuttamo Duradharshah Kritajnah Kritir Atmavan || 9 ||

Sureshah Sharanam Sharma Vishwaretah Prajabhavah |
Ahas Samvatsaro Vyalah Pratyayah Sarvadarshanah || 10 ||

Ajas Sarveshwarah Siddhah Siddhih Sarvadir Achyutah |
Vrishakapi Ameyatma Sarva Yoga Vinisrutah || 11 ||

Vasur Vasumanah Satyah Samatma Sammitah Samah |
Amoghah Pundarikaksho Vrishakarma Vrishakritih || 12 ||

Rudro Bahushira Babhruh Vishwayonih Shuchishravah |
Amritah Shashwata Sthanur Vararoho Mahatapah || 13 ||

Sarvagah Sarvavid Bhanur Vishwakseno Janardanah |
Vedo Vedavid Avyango Vedango Vedavit Kavih || 14 ||

Lokadhyakshah Suradhyaksho Dharmadhyakshah Kritakritah |
Chaturatma Chaturvyuhash Chaturdamshtrash Chaturbhujah || 15 ||

Bhrajishnur Bhojanam Bhokta Sahishnur Jagadadijah |
Anagho Vijayo Jeta Vishwayonih Punarvasuh || 16 ||

Upendro Vamanah Pramshur Amoghah Shuchir Oorjitah |
Atindrah Sangrahah Sargo Dhritatma Niyamo Yamah || 17 ||

Vedyo Vaidyah Sada Yogi Veeraha Madhavo Madhuh |
Atindriyo Mahamayo Mahotsaho Mahabalah || 18 ||

Mahabuddhir Mahaveeryo Mahashaktir Mahadyutih |
Anirdeshya Vapuh Shriman Ameyatma Mahadridhrik || 19 ||

Maheshvaso Maheebharta Srinivasah Satam Gatih |
Aniruddhah Suranando Govindo Govidam Patih || 20 ||

Mareechir Damano Hamsah Suparno Bhujagottamah |
Hiranyanabhah Sutapah Padmanabhah Prajapatih || 21 ||

Amrityuh Sarvadrik Simhah Sandhata Sandhiman Sthirah |
Ajo Durmarshanah Shasta Vishrutatma Surariha || 22 ||

Gurur Gurutamo Dhama Satyah Satyaparakramah |
Nimisho'nimishah Sragvi Vachaspatir Udaradhih || 23 ||

Agraneer Gramaneeh Shriman Nyayo Neta Sameeranah |
Sahasramurdha Vishwatma Sahasrakshah Sahasrapat || 24 ||

Avartano Nivrittatma Samvritah Sampramardanah |
Ahah Samvartako Vahnir Anilo Dharanidharah || 25 ||

Suprasadah Prasannatma Vishwadrig Vishwabhug Vibhuh |
Satkarta Satkritah Sadhur Jahnur Narayano Narah || 26 ||

Asankhyeyo'prameyatma Vishishtah Shishtakrich Chuchih |
Siddharthah Siddhasankalpah Siddhidah Siddhisadhanah || 27 ||

Vrishahi Vrishabho Vishnur Vrishaparva Vrishodarah |
Vardhano Vardhamanashcha Viviktah Shrutisagarah || 28 ||

Subhujo Durdharo Vagmi Mahendro Vasudo Vasuh |
Naikaroopo Brihadroopah Shipivishtah Prakashanah || 29 ||

Ojas Tejo Dyutidharah Prakashatma Pratapanah |
Riddhah Spashtaksharo Mantrash Chandramshur Bhaskaradyutih || 30 ||

Amritamshoodbhavo Bhanuh Shashabinduh Sureshwarah |
Aushadham Jagatah Setuh Satyadharma Parakramah || 31 ||

Bhoota Bhavya Bhavannathah Pavanah Pavano'nalah |
Kamaha Kamakrit Kantah Kamah Kamapradah Prabhuh || 32 ||

Yugadikrid Yugavarto Naikamayo Mahashanah |
Adrishyo Vyakta Roopashcha Sahasrajid Anantajit || 33 ||

Ishto'vishishtah Shishteshtah Shikhandi Nahusho Vrishah |
Krodhaha Krodhakrit Karta Vishwabahu Maheedharah || 34 ||

Achyutah Prathitah Pranah Pranado Vasavan Shujah |
Apam Nidhir Adhishthanam Apramattah Pratishthitah || 35 ||

Skandah Skandadharo Dhuryo Varado Vayuvahanah |
Vasudevo Brihadbhanur Adidevah Purandarah || 36 ||

Ashokas Taranas Tarah Shoorah Shaurir Janeshwarah |
Anukoolah Shatavartah Padmee Padmanibhekshanah || 37 ||

Padmanabho'ravindakshah Padmagarbhah Shareerabhrit |
Mahardhir Riddho Vriddhatma Mahaksho Garudadhwajah || 38 ||

Atulah Sharabho Bheema Samayajno Havir Harih |
Sarvalakshana Lakshanyo Lakshmivan Samitinjayah || 39 ||

Viksharo Rohito Margo Hetur Damodarah Sahah |
Maheedharo Mahabhago Vegavan Amitashanah || 40 ||

Udbhavah Kshobhano Devah Shrigarbhah Parameshwarah |
Karanam Karanam Karta Vikarta Gahano Guhah || 41 ||

Vyavasayo Vyavasthanah Samsthanah Sthanado Dhruvah |
Parardhih Paramaspashtas Tushtah Pushtah Shubhekshanah || 42 ||

Ramo Viramo Virajo Margoneyo Nayo'nayah |
Veerah Shaktimatam Shreshtho Dharmo Dharma Viduttamah || 43 ||

Vaikunthah Purushah Pranah Pranadah Pranavah Prithuh |
Hiranyagarbhah Shatrughno Vyapto Vayur Adhokshajah || 44 ||

Rituh Sudarshanah Kalah Parameshthi Parigrahah |
Ugrah Samvatsaro Daksho Vishramo Vishwadakshinah || 45 ||

Vistarah Sthavara Sthanuh Pramanam Beejam Avyayam |
Artho'nartho Mahakosho Mahabhogo Mahadhanah || 46 ||

Anirvinnah Sthavishto Bhoor Dharma Yoopo Mahamakhah |
Nakshatranemir Nakshatri Kshamah Kshamah Sameehanah || 47 ||

Yajna Ijyo Mahejyaścha Kratuh Satram Satam Gatih |
Sarvadarshi Vimuktatma Sarvajño Jnanam Uttamam || 48 ||

Suvratah Sumukhah Sookshmah Sughoshah Sukhadah Suhrut |
Manoharo Jitakrodho Veerabahur Vidaranah || 49 ||

Swapanah Swavasho Vyapi Naikatma Naikakarmakrit |
Vatsaro Vatsalo Vatsi Ratnagarbho Dhaneshwarah || 50 ||

Dharmagub Dharmakrid Dharmee Sadasat Ksharam Aksharam |
Avijñata Sahasramshur Vidhata Kritalakshanah || 51 ||

Gabhastinemih Sattvasthah Simho Bhoota Maheshwarah |
Adidevo Mahadevo Devesho Devabhrud Guruh || 52 ||

Uttaro Gopatir Gopta Jnanagamyah Puratanah |
Shareera Bhoota Bhrud Bhokta Kapeendro Bhooridakshinah || 53 ||

Somapo'mritapah Somah Purujit Purusattamah |
Vinayo Jayah Satyasandho Dasharhah Satvatam Patih || 54 ||

Jeevo Vinayita Sakshi Mukundo'mita Vikramah |
Ambhonidhir Anantatma Mahodadhi Shayo'ntakah || 55 ||

Ajo Maharhah Swabhavyo Jitamitrah Pramodanah |
Anando Nandano Nandah Satyadharma Trivikramah || 56 ||

Maharshih Kapilacharyah Kritajño Medinipatih |
Tripadas Tridashadhyaksho Mahashringah Kritantakrit || 57 ||

Mahavaraho Govindah Sushenah Kanakangadee |
Guhyo Gabhiro Gahano Guptash Chakra Gadadharah || 58 ||

Vedhah Swango'jitah Krishno Dridhah Sankarshano'chyutah |
Varuno Varuno Vrikshah Pushkaraksho Mahamanah || 59 ||

Bhagavan Bhagaha'nandee Vanamali Halayudhah |
Adityo Jyotir Adityah Sahishnur Gatisattamah || 60 ||

Sudhanva Khandaparashur Daruno Dravinapradah |
Divahsprik Sarvadrig Vyaso Vachaspatir Ayonijah || 61 ||

Trisama Samagah Sama Nirvanam Bheshajam Bhishak |
Sannyasakrich Chamah Shanto Nishtha Shantih Parayanam || 62 ||

Shubhangah Shantidah Srashta Kumudah Kuvaleshayah |
Gohito Gopatir Gopta Vrishabhaksho Vrishapriyah || 63 ||

Anivarti Nivrittatma Sankshepta Kshemakrich Shivah |
Srivatsavakshah Srivasah Sripatih Shrimatam Varah || 64 ||

Sreedah Sreesah Srinivasah Sreenidhih Sreevibhavanah |
Sreedharah Sreekarah Shreyah Sreeman Lokatrayashrayah || 65 ||

Swakshah Swangah Shatanando Nandir Jyotir Ganeshwarah |
Vijitatma'vidheyatma Satkeertish Chinna Sanshayah || 66 ||

Udeernah Sarvatash Chakshur Aneeshah Shashwata Sthirah |
Bhooshayo Bhooshano Bhootir Vishokah Shokanashanah || 67 ||

Archishman Architah Kumbho Vishuddhatma Vishodhanah |
Aniruddho'pratirathah Pradyumno'mita Vikramah || 68 ||

Kalanemi Niha Veerah Shaurih Shoora Janeshwarah |
Trilokatma Trilokeshah Keshavah Keshihari Harih || 69 ||

Kamadevah Kamapalah Kami Kantah Kritagamah |
Anirdeshya Vapur Vishnur Veero'nanto Dhananjayah || 70 ||

Brahmanyo Brahmakrid Brahma Brahma Brahma Vivardhanah |
Brahmavid Brahmano Brahmee Brahmajño Brahmana Priyah || 71 ||

Mahakramo Mahakarma Mahateja Mahoragah |
Mahakratur Mahayajva Mahayajño Mahahavih || 72 ||

Stavyah Stavapriyah Stotram Stutih Stota Ranapriyah |
Poornah Poorayita Punyah Punyakeertir Anamayah || 73 ||

Manojavas Teerthakaro Vasureta Vasupradah |
Vasuprado Vasudevo Vasur Vasumana Havih || 74 ||

Sadgatih Satkritih Satta Sadbhootih Satparayanah |
Shooraseno Yadushreshthah Sannivasah Suyamunah || 75 ||

Bhootavaso Vasudevah Sarvasunilayo'nalah |
Darpaha Darpado Dripto Durdharo'tha Parajitah || 76 ||

Vishwamurtir Mahamurtir Deeptamurtir Amurtiman |
Anekamurtir Avyaktah Shatamurtih Shatananah || 77 ||

Eko Naikah Savah Kah Kim Yat Tat Padam Anuttamam |
Lokabandhur Lokanatho Madhavo Bhaktavatsalah || 78 ||

Suvarnavarno Hemango Varangash Chandanangadee |
Veeraha Vishamah Shoonyo Ghritasheer Achalash Chalah || 79 ||

Amani Manado Manyo Lokaswami Trilokadhrik |
Sumedha Medhajo Dhanyah Satyamedha Dharadharah || 80 ||

Tejo Vrisho Dyutidharah Sarvashastra Bhrutam Varah |
Pragraho Nigraho Vyagro Naikashringo Gadagrajah || 81 ||

Chaturmurtish Chaturbahush Chaturvyuhash Chaturgatih |
Chaturatma Chaturbhavash Chaturveda Videkapaat || 82 ||

Samavarto'nivrittatma Durjayo Duratikramah |
Durlabho Durgamo Durgo Duravaso Durariha || 83 ||

Shubhangi Lokasarangah Sutantus Tantuvardhanah |
Indrakarma Mahakarma Kritakarma Kritagamah || 84 ||

Udbhavah Sundarah Sundo Ratnanabhah Sulochanah |
Arko Vajasanah Shringi Jayantah Sarvavijjayi || 85 ||

Suvarnabindu Rakshobhyah Sarvavageeshwareshwarah |
Mahahrado Mahagarto Mahabhooto Mahanidhih || 86 ||

Kumudah Kundarah Kundah Parjanyah Pavano'nilah |
Amritasho'mritavapuh Sarvajñah Sarvatomukhah || 87 ||

Sulabhah Suvratah Siddhah Shatrujich Chatrutapanah |
Nyagrodho'dumbaro'shwatthash Chanurandhra Nishoodanah || 88 ||

Sahasrarchih Saptajihvah Saptaidhah Saptavahanah |
Amurtir Anagho'chintyo Bhayakrid Bhayanashanah || 89 ||

Anur Brihat Krishah Sthoolo Gunabhrun Nirguno Mahan |
Adhritah Swadhritah Swasyah Pragvamsho Vamshavardhanah || 90 ||

Bharabhrut Kathito Yogi Yogeeshah Sarvakamadah |
Ashramah Shramanah Kshamah Suparno Vayuvahanah || 91 ||

Dhanurdharo Dhanurvedo Dando Damayita Damah |
Aparajitah Sarvasaho Niyanta'niyamo'yamah || 92 ||

Sattvavan Sattvikah Satyah Satyadharma Parayanah |
Abhiprayah Priyarho'rhah Priyakrit Preetivardhanah || 93 ||

Vihayasa Gatir Jyotih Suruchir Hutabhug Vibhuh |
Ravir Virochanah Suryah Savita Ravi Lochanah || 94 ||

Ananto Hutabhug Bhokta Sukhado Naikajo'grajah |
Anirvinnah Sadamarshee Lokadhishthanam Adbhutah || 95 ||

Sanat Sanatanatamah Kapilah Kapir Avyayah |
Svastidah Svastikrit Svastih Svastibhuk Svastidakshinah || 96 ||

Araudrah Kundali Chakri Vikramy Oorjita Shasanah |
Shabdatigah Shabdasahah Shishirah Sharvareekarah || 97 ||

Akroorah Peshalo Daksho Dakshinah Kshaminam Varah |
Vidvattamo Veetabhayah Punyashravana Keertanah || 98 ||

Uttaranah Dushkritiha Punyo Duhswapna Nashanah |
Veeraha Rakshanah Santo Jeevanah Paryavasthitah || 99 ||

Anantaroopo'nanta Shree Jitamanyur Bhayapahah |
Chaturashro Gabheeratma Vidisho Vyadisho Dishah || 100 ||

Anadir Bhoor Bhuvo Lakshmih Suveero Ruchirangadah |
Janano Janajanmadir Bheemo Bheema Parakramah || 101 ||

Adharanilayo'dhata Pushpahasah Prajagarah |
Oordhvagah Satpathacharah Pranadah Pranavah Panah || 102 ||

Pramanam Prananilayah Pranabhrut Pranajeevanah |
Tattvam Tattvavidekatma Janma Mrityu Jaratigah || 103 ||

Bhoor Bhuvah Svas Tarus Tarah Savita Prapitamahah |
Yajño Yajñapatir Yajva Yajñango Yajñavahanah || 104 ||

Yajñabhrud Yajñakrid Yajñee Yajñabhuk Yajñasadhanah |
Yajñantakrid Yajñaguhyam Annam Annada Eva Cha || 105 ||

Atmayonih Swayamjato Vaikhanah Samagayanah |
Devakeenandanah Srashta Kshiteeshah Papanashanah || 106 ||

Shankhabhrun Nandakee Chakree Sharngadhanva Gadadharah |
Rathangapani Rakshobhyah Sarvapraharanayudhah || 107 ||

Sri Sarvapraharanayudha Om Nama Iti ||

Vanamali Gadee Sharngi Shankhee Chakree Cha Nandakee |
Sriman Narayano Vishnur Vasudevo'bhirakshatu || 108 ||

Sri Vasudevo'bhirakshatu Om Nama Iti ||

UTTARA PEETHIKA

PHALASHRUTIH

Iteedam Keertaneeyasya Keshavasya Mahatmanah |
Namnam Sahasram Divyanam Asheshena Prakeertitam || 1 ||

Ya Idam Shrunuyat Nityam Yashchapi Parikeertayet |
Nashubham Prapnuyat Kinchit So'mutra Iha Cha Manavah || 2 ||

Vedantago Brahmanah Syat Kshatriyo Vijayi Bhavet |
Vaishyo Dhana Samriddhah Syat Shudrah Sukham Avapnuyat || 3 ||

Dharmarthee Prapnuyad Dharmam Artharthee Chartham Apnuyat |
Kaman Avapnuyat Kami Prajarthee Chapnuyat Prajam || 4 ||

Bhaktiman Yah Sadotthaya Shuchis Tadgata Manasah |
Sahasram Vasudevasya Namnam Etat Prakeertayet || 5 ||

Yashah Prapnoti Vipulam Yati Pradhanyam Eva Cha |
Achalam Shriyam Apnoti Shreyah Prapnoty Anuttamam || 6 ||

Na Bhayam Kwachid Apnoti Veeryam Tejashcha Vindati |
Bhavaty Arogo Dyutiman Bala Roopa Gunanvitah || 7 ||

Rogarto Muchyate Rogad Baddho Muchyeta Bandhanat |
Bhayan Muchyeta Bheetastu Muchyetapanna Apadah || 8 ||

Durgany Atitaratyashu Purushah Purushottamam |
Stuvan Nama Sahasrena Nityam Bhakti Samanvitah || 9 ||

Vasudevashrayo Martyo Vasudeva Parayanah |
Sarva Papa Vishuddhatma Yati Brahma Sanatanam || 10 ||

Na Vasudeva Bhaktanam Ashubham Vidyate Kachit |
Janma Mrityu Jara Vyadhi Bhayam Naivopajayate || 11 ||

Imam Stavam Adheeyana Shraddha Bhakti Samanvitah |
Yujyetatma Sukha Kshanti Shree Dhriti Smriti Keertibhih || 12 ||

Na Krodho Na Cha Matsaryam Na Lobho Nashubha Matih |
Bhavanti Kritapunyanaam Bhaktanam Purushottame || 13 ||

Dyauh Sachandrarka Nakshatra Kham Disho Bhoor Mahodadhih |
Vasudevasya Veeryena Vidhritani Mahatmanah || 14 ||

Sasurasura Gandharvam Sayakshoraga Rakshasam |
Jagad Vashe Vartatedam Krishnasya Sa Characharam || 15 ||

Indriyani Mano Buddhih Sattvam Tejo Balam Dhritih |
Vasudevatmakany Ahuh Kshetram Kshetrajña Eva Cha || 16 ||

Sarvagamanam Acharah Prathamam Parikalpate |
Acharaprabhavo Dharmo Dharmasya Prabhur Achyutah || 17 ||

Rishayah Pitaro Deva Mahabhutani Dhatavah |
Jangamajangamam Chedam Jagannarayano'dbhavam || 18 ||

Yogo Jnanam Tatha Sankhyam Vidyah Shilpadikarma Cha |
Vedah Shastrani Vijnanam Etat Sarvam Janardanat || 19 ||

Eko Vishnur Mahad Bhootam Prithag Bhootany Anekashah |
Treemlokan Vyapya Bhootatma Bhunkte Vishwabhug Avyayah || 20 ||

Imam Stavam Bhagavato Vishnor Vyasena Keertitam |
Pathed Ya Ichchet Purushah Shreyah Praptum Sukhani Cha || 21 ||

Vishweshwaram Ajam Devam Jagatah Prabhum Avyayam |
Bhajanti Ye Pushkaraksham Na Te Yanti Parabhavam || 22 ||

Na Te Yanti Parabhavam Om Nama Iti ||

ARJUNA UVACHA

Padmapatra Vishalaksha Padmanabha Surottama |
Bhaktanam Anuraktanam Trata Bhava Janardana || 23 ||

SRI BHAGAVAN UVACHA

Yo Mam Nama Sahasrena Stotum Ichchhati Pandava |
So'ham Ekena Shlokena Stuta Eva Na Samshayah || 24 ||

Stuta Eva Na Samshaya Om Nama Iti ||

VYASA UVACHA

Vasanad Vasudevasya Vasitam Bhuvanatrayam |
Sarvabhoota Nivaso'si Vasudeva Namo'stu Te || 25 ||

Sri Vasudeva Namo'stu Te Om Nama Iti ||

PARVATY UVACHA

Kenopayena Laghuna Vishnor Nama Sahasrakam |
Pathyate Panditair Nityam Shrotum Ichchhami Prabho || 26 ||

ISHWARA UVACHA

Sri Rama Rama Rameti Rame Rame Manorame |
Sahasranama Tat Tulyam Rama Nama Varanane || 27 ||

Sri Rama Nama Varanana Om Nama Iti ||

BRAHMA UVACHA

Namo'stv Anantaya Sahasramurtaye Sahasrapadakshi Shiroru Bahave |
Sahasranamne Purushaya Shashvate Sahasrakoti Yuga Dharine Namah || 28 ||

Sri Sahasrakoti Yuga Dharine Namah Om Nama Iti ||

SANJAYA UVACHA

Yatra Yogeshwarah Krishno Yatra Partho Dhanurdharah |
Tatra Shreer Vijayo Bhootir Dhruva Neetir Matir Mama || 29 ||

SRI BHAGAVAN UVACHA

Ananyash Chintayanto Mam Ye Janah Paryupasate |
Tesham Nityabhiyuktanam Yogakshemam Vahamyaham || 30 ||

Paritranaya Sadhunam Vinashaya Cha Dushkritam |
Dharma Samsthapanarthaya Sambhavami Yuge Yuge || 31 ||

Artah Vishannah Shithilashcha Bheetah Ghoreshu Cha Vyadhishu Vartamanah |
Sankeertya Narayana Shabdamatram Vimukta Duhkhah Sukhino Bhavanti || 32 ||

Kayena Vacha Manasendriyair Va Buddh yatmana Va Prakriteh Swabhavat |
Karomi Yadyat Sakalam Parasmai Narayanayeti Samarpayami || 33 ||

Yadakshara Padabhrashtam Matraheenam Tu Yad Bhavet |
Tat Sarvam Kshamyatam Deva Narayana Namo'stu Te |
Visarga Bindu Matrani Pada Pada Aksharani Cha |
Nyoonani Chatiriktani Kshamasva Purushottama ||

Iti Sri Mahabharate Shatasahasrikayam 
Samhitayam Vaiyasikyam Anushasana Parvantargata Anushasanika Parvani 
Mokshadharme Bhishma Yudhishthira Samvade 
Sri Vishnor Divya Sahasranama Stotram 
Nama Ekonapanchashadadhika Shatatamodhyayah ||

Sri Vishnu Sahasranama Stotram Sampurnam ||

Om Tat Sat Sarvam Sri Krishnarpanamastu ||`,audio:`/bakthimargam/audio/vishnusahasranamam.mp3`},{id:`Lalitha-sahasra-namam`,teluguTitle:`శ్రీ లలితా సహస్ర నామ స్తోత్రం`,teluguContent:`ఓమ్ ॥

అస్య శ్రీ లలితా దివ్య సహస్రనామ స్తోత్ర మహామంత్రస్య, 
వశిన్యాది వాగ్దేవతా ఋషయః, అనుష్టుప్ ఛందః, 
శ్రీ లలితా పరాభట్టారికా మహా త్రిపుర సుందరీ దేవతా, 
ఐం బీజం, క్లీం శక్తిః, సౌః కీలకం, 
మమ ధర్మార్థ కామ మోక్ష చతుర్విధ ఫలపురుషార్థ సిద్ధ్యర్థే 
లలితా త్రిపురసుందరీ పరాభట్టారికా సహస్ర నామ జపే వినియోగః

కరన్యాసః
ఐం అంగుష్టాభ్యాం నమః, క్లీం తర్జనీభ్యాం నమః, 
సౌః మధ్యమాభ్యాం నమః, సౌః అనామికాభ్యాం నమః, 
క్లీం కనిష్ఠికాభ్యాం నమః, ఐం కరతల కరపృష్ఠాభ్యాం నమః

అంగన్యాసః
ఐం హృదయాయ నమః, క్లీం శిరసే స్వాహా, సౌః శిఖాయై వషట్, 
సౌః కవచాయ హుం, క్లీం నేత్రత్రయాయ వౌషట్, 
ఐం అస్త్రాయఫట్, భూర్భువస్సువరోమితి దిగ్బంధః

ధ్యానం
అరుణాం కరుణా తరంగితాక్షీం ధృతపాశాంకుశ పుష్పబాణచాపామ్ ।
అణిమాదిభి రావృతాం మయూఖైః అహమిత్యేవ విభావయే భవానీమ్ ॥ 1 ॥

ధ్యాయేత్ పద్మాసనస్థాం వికసితవదనాం పద్మ పత్రాయతాక్షీం
హేమాభాం పీతవస్త్రాం కరకలిత లసమద్ధేమపద్మాం వరాంగీమ్ ।
సర్వాలంకారయుక్తాం సకలమభయదాం భక్తనమ్రాం భవానీం
శ్రీ విద్యాం శాంతమూర్తిం సకల సురసుతాం సర్వసంపత్-ప్రదాత్రీమ్ ॥ 2 ॥

సకుంకుమ విలేపనా మళికచుంబి కస్తూరికాం
సమంద హసితేక్షణాం సశరచాప పాశాంకుశామ్ ।
అశేష జనమోహినీ మరుణమాల్య భూషోజ్జ్వలాం
జపాకుసుమ భాసురాం జపవిధౌ స్మరే దంబికామ్ ॥ 3 ॥

సింధూరారుణ విగ్రహాం త్రిణయనాం మాణిక్య మౌళిస్ఫుర-
త్తారానాయక శేఖరాం స్మితముఖీ మాపీన వక్షోరుహామ్ ।
పాణిభ్యా మలిపూర్ణ రత్న చషకం రక్తోత్పలం బిభ్రతీం
సౌమ్యాం రత్నఘటస్థ రక్త చరణాం ధ్యాయేత్పరామంబికామ్ ॥ 4 ॥

లమిత్యాది పంచపూజాం విభావయేత్

లం పృథివీ తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై గంధం పరికల్పయామి
హం ఆకాశ తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై పుష్పం పరికల్పయామి
యం వాయు తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై ధూపం పరికల్పయామి
రం వహ్ని తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై దీపం పరికల్పయామి
వం అమృత తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై అమృత నైవేద్యం పరికల్పయామి
సం సర్వ తత్త్వాత్మికాయై శ్రీ లలితాదేవ్యై తాంబూలాది సర్వోపచారాన్ పరికల్పయామి

గురుర్బ్రహ్మ గురుర్విష్ణుః గురుర్దేవో మహేశ్వరః ।
గురుస్సాక్షాత్ పరబ్రహ్మ తస్మై శ్రీ గురవే నమః ॥

హరిః ఓం

శ్రీ మాతా, శ్రీ మహారాజ్ఞీ, శ్రీమత్-సింహాసనేశ్వరీ ।
చిదగ్ని కుండసంభూతా, దేవకార్యసముద్యతా ॥ 1 ॥

ఉద్యద్భాను సహస్రాభా, చతుర్బాహు సమన్వితా ।
రాగస్వరూప పాశాఢ్యా, క్రోధాకారాంకుశోజ్జ్వలా ॥ 2 ॥

మనోరూపేక్షుకోదండా, పంచతన్మాత్ర సాయకా ।
నిజారుణ ప్రభాపూర మజ్జద్-బ్రహ్మాండమండలా ॥ 3 ॥

చంపకాశోక పున్నాగ సౌగంధిక లసత్కచా
కురువింద మణిశ్రేణీ కనత్కోటీర మండితా ॥ 4 ॥

అష్టమీ చంద్ర విభ్రాజ దళికస్థల శోభితా ।
ముఖచంద్ర కళంకాభ మృగనాభి విశేషకా ॥ 5 ॥

వదనస్మర మాంగల్య గృహతోరణ చిల్లికా ।
వక్త్రలక్ష్మీ పరీవాహ చలన్మీనాభ లోచనా ॥ 6 ॥

నవచంపక పుష్పాభ నాసాదండ విరాజితా ।
తారాకాంతి తిరస్కారి నాసాభరణ భాసురా ॥ 7 ॥

కదంబ మంజరీకౢప్త కర్ణపూర మనోహరా ।
తాటంక యుగళీభూత తపనోడుప మండలా ॥ 8 ॥

పద్మరాగ శిలాదర్శ పరిభావి కపోలభూః ।
నవవిద్రుమ బింబశ్రీః న్యక్కారి రదనచ్ఛదా ॥ 9 ॥

శుద్ధ విద్యాంకురాకార ద్విజపంక్తి ద్వయోజ్జ్వలా ।
కర్పూరవీటి కామోద సమాకర్షద్దిగంతరా ॥ 10 ॥

నిజసల్లాప మాధుర్య వినిర్భత్సిత కచ్ఛపీ ।
మందస్మిత ప్రభాపూర మజ్జత్-కామేశ మానసా ॥ 11 ॥

అనాకలిత సాదృశ్య చుబుక శ్రీ విరాజితా ।
కామేశబద్ధ మాంగల్య సూత్రశోభిత కంథరా ॥ 12 ॥

కనకాంగద కేయూర కమనీయ భుజాన్వితా ।
రత్నగ్రైవేయ చింతాక లోలముక్తా ఫలాన్వితా ॥ 13 ॥

కామేశ్వర ప్రేమరత్న మణి ప్రతిపణస్తనీ।
నాభ్యాలవాల రోమాళి లతాఫల కుచద్వయీ ॥ 14 ॥

లక్ష్యరోమలతా ధారతా సమున్నేయ మధ్యమా ।
స్తనభార దళన్-మధ్య పట్టబంధ వళిత్రయా ॥ 15 ॥

అరుణారుణ కౌసుంభ వస్త్ర భాస్వత్-కటీతటీ ।
రత్నకింకిణి కారమ్య రశనాదామ భూషితా ॥ 16 ॥

కామేశ జ్ఞాత సౌభాగ్య మార్దవోరు ద్వయాన్వితా ।
మాణిక్య మకుటాకార జానుద్వయ విరాజితా ॥ 17 ॥

ఇంద్రగోప పరిక్షిప్త స్మర తూణాభ జంఘికా ।
గూఢగుల్భా కూర్మపృష్ఠ జయిష్ణు ప్రపదాన్వితా ॥ 18 ॥

నఖదీధితి సంఛన్న నమజ్జన తమోగుణా ।
పదద్వయ ప్రభాజాల పరాకృత సరోరుహా ॥ 19 ॥

శింజాన మణిమంజీర మండిత శ్రీ పదాంబుజా ।
మరాళీ మందగమనా, మహాలావణ్య శేవధిః ॥ 20 ॥

సర్వారుణాఽనవద్యాంగీ సర్వాభరణ భూషితా ।
శివకామేశ్వరాంకస్థా, శివా, స్వాధీన వల్లభా ॥ 21 ॥

సుమేరు మధ్యశృంగస్థా, శ్రీమన్నగర నాయికా ।
చింతామణి గృహాంతస్థా, పంచబ్రహ్మాసనస్థితా ॥ 22 ॥

మహాపద్మాటవీ సంస్థా, కదంబ వనవాసినీ ।
సుధాసాగర మధ్యస్థా, కామాక్షీ కామదాయినీ ॥ 23 ॥

దేవర్షి గణసంఘాత స్తూయమానాత్మ వైభవా ।
భండాసుర వధోద్యుక్త శక్తిసేనా సమన్వితా ॥ 24 ॥

సంపత్కరీ సమారూఢ సింధుర వ్రజసేవితా ।
అశ్వారూఢాధిష్ఠితాశ్వ కోటికోటి భిరావృతా ॥ 25 ॥

చక్రరాజ రథారూఢ సర్వాయుధ పరిష్కృతా ।
గేయచక్ర రథారూఢ మంత్రిణీ పరిసేవితా ॥ 26 ॥

కిరిచక్ర రథారూఢ దండనాథా పురస్కృతా ।
జ్వాలామాలిని కాక్షిప్త వహ్నిప్రాకార మధ్యగా ॥ 27 ॥

భండసైన్య వధోద్యుక్త శక్తి విక్రమహర్షితా ।
నిత్యా పరాక్రమాటోప నిరీక్షణ సముత్సుకా ॥ 28 ॥

భండపుత్ర వధోద్యుక్త బాలావిక్రమ నందితా ।
మంత్రిణ్యంబా విరచిత విషంగ వధతోషితా ॥ 29 ॥

విశుక్ర ప్రాణహరణ వారాహీ వీర్యనందితా ।
కామేశ్వర ముఖాలోక కల్పిత శ్రీ గణేశ్వరా ॥ 30 ॥

మహాగణేశ నిర్భిన్న విఘ్నయంత్ర ప్రహర్షితా ।
భండాసురేంద్ర నిర్ముక్త శస్త్ర ప్రత్యస్త్ర వర్షిణీ ॥ 31 ॥

కరాంగుళి నఖోత్పన్న నారాయణ దశాకృతిః ।
మహాపాశుపతాస్త్రాగ్ని నిర్దగ్ధాసుర సైనికా ॥ 32 ॥

కామేశ్వరాస్త్ర నిర్దగ్ధ సభండాసుర శూన్యకా ।
బ్రహ్మోపేంద్ర మహేంద్రాది దేవసంస్తుత వైభవా ॥ 33 ॥

హరనేత్రాగ్ని సందగ్ధ కామ సంజీవనౌషధిః ।
శ్రీమద్వాగ్భవ కూటైక స్వరూప ముఖపంకజా ॥ 34 ॥

కంఠాధః కటిపర్యంత మధ్యకూట స్వరూపిణీ ।
శక్తికూటైక తాపన్న కట్యథోభాగ ధారిణీ ॥ 35 ॥

మూలమంత్రాత్మికా, మూలకూట త్రయ కళేబరా ।
కుళామృతైక రసికా, కుళసంకేత పాలినీ ॥ 36 ॥

కుళాంగనా, కుళాంతఃస్థా, కౌళినీ, కుళయోగినీ ।
అకుళా, సమయాంతఃస్థా, సమయాచార తత్పరా ॥ 37 ॥

మూలాధారైక నిలయా, బ్రహ్మగ్రంథి విభేదినీ ।
మణిపూరాంత రుదితా, విష్ణుగ్రంథి విభేదినీ ॥ 38 ॥

ఆజ్ఞా చక్రాంతరాళస్థా, రుద్రగ్రంథి విభేదినీ ।
సహస్రారాంబుజా రూఢా, సుధాసారాభి వర్షిణీ ॥ 39 ॥

తటిల్లతా సమరుచిః, షట్-చక్రోపరి సంస్థితా ।
మహాశక్తిః, కుండలినీ, బిసతంతు తనీయసీ ॥ 40 ॥

భవానీ, భావనాగమ్యా, భవారణ్య కుఠారికా ।
భద్రప్రియా, భద్రమూర్తి, ర్భక్తసౌభాగ్య దాయినీ ॥ 41 ॥

భక్తిప్రియా, భక్తిగమ్యా, భక్తివశ్యా, భయాపహా ।
శాంభవీ, శారదారాధ్యా, శర్వాణీ, శర్మదాయినీ ॥ 42 ॥

శాంకరీ, శ్రీకరీ, సాధ్వీ, శరచ్చంద్రనిభాననా ।
శాతోదరీ, శాంతిమతీ, నిరాధారా, నిరంజనా ॥ 43 ॥

నిర్లేపా, నిర్మలా, నిత్యా, నిరాకారా, నిరాకులా ।
నిర్గుణా, నిష్కళా, శాంతా, నిష్కామా, నిరుపప్లవా ॥ 44 ॥

నిత్యముక్తా, నిర్వికారా, నిష్ప్రపంచా, నిరాశ్రయా ।
నిత్యశుద్ధా, నిత్యబుద్ధా, నిరవద్యా, నిరంతరా ॥ 45 ॥

నిష్కారణా, నిష్కళంకా, నిరుపాధి, ర్నిరీశ్వరా ।
నీరాగా, రాగమథనీ, నిర్మదా, మదనాశినీ ॥ 46 ॥

నిశ్చింతా, నిరహంకారా, నిర్మోహా, మోహనాశినీ ।
నిర్మమా, మమతాహంత్రీ, నిష్పాపా, పాపనాశినీ ॥ 47 ॥

నిష్క్రోధా, క్రోధశమనీ, నిర్లోభా, లోభనాశినీ ।
నిఃసంశయా, సంశయఘ్నీ, నిర్భవా, భవనాశినీ ॥ 48 ॥

నిర్వికల్పా, నిరాబాధా, నిర్భేదా, భేదనాశినీ ।
నిర్నాశా, మృత్యుమథనీ, నిష్క్రియా, నిష్పరిగ్రహా ॥ 49 ॥

నిస్తులా, నీలచికురా, నిరపాయా, నిరత్యయా ।
దుర్లభా, దుర్గమా, దుర్గా, దుఃఖహంత్రీ, సుఖప్రదా ॥ 50 ॥

దుష్టదూరా, దురాచార శమనీ, దోషవర్జితా ।
సర్వజ్ఞా, సాంద్రకరుణా, సమానాధికవర్జితా ॥ 51 ॥

సర్వశక్తిమయీ, సర్వమంగళా, సద్గతిప్రదా ।
సర్వేశ్వరీ, సర్వమయీ, సర్వమంత్ర స్వరూపిణీ ॥ 52 ॥

సర్వయంత్రాత్మికా, సర్వతంత్రరూపా, మనోన్మనీ ।
మాహేశ్వరీ, మహాదేవీ, మహాలక్ష్మీ, ర్మృడప్రియా ॥ 53 ॥

మహారూపా, మహాపూజ్యా, మహాపాతక నాశినీ ।
మహామాయా, మహాసత్త్వా, మహాశక్తి ర్మహారతిః ॥ 54 ॥

మహాభోగా, మహైశ్వర్యా, మహావీర్యా, మహాబలా ।
మహాబుద్ధి, ర్మహాసిద్ధి, ర్మహాయోగేశ్వరేశ్వరీ ॥ 55 ॥

మహాతంత్రా, మహామంత్రా, మహాయంత్రా, మహాసనా ।
మహాయాగ క్రమారాధ్యా, మహాభైరవ పూజితా ॥ 56 ॥

మహేశ్వర మహాకల్ప మహాతాండవ సాక్షిణీ ।
మహాకామేశ మహిషీ, మహాత్రిపుర సుందరీ ॥ 57 ॥

చతుఃషష్ట్యుపచారాఢ్యా, చతుష్షష్టి కళామయీ ।
మహా చతుష్షష్టి కోటి యోగినీ గణసేవితా ॥ 58 ॥

మనువిద్యా, చంద్రవిద్యా, చంద్రమండలమధ్యగా ।
చారురూపా, చారుహాసా, చారుచంద్ర కళాధరా ॥ 59 ॥

చరాచర జగన్నాథా, చక్రరాజ నికేతనా ।
పార్వతీ, పద్మనయనా, పద్మరాగ సమప్రభా ॥ 60 ॥

పంచప్రేతాసనాసీనా, పంచబ్రహ్మ స్వరూపిణీ ।
చిన్మయీ, పరమానందా, విజ్ఞాన ఘనరూపిణీ ॥ 61 ॥

ధ్యానధ్యాతృ ధ్యేయరూపా, ధర్మాధర్మ వివర్జితా ।
విశ్వరూపా, జాగరిణీ, స్వపంతీ, తైజసాత్మికా ॥ 62 ॥

సుప్తా, ప్రాజ్ఞాత్మికా, తుర్యా, సర్వావస్థా వివర్జితా ।
సృష్టికర్త్రీ, బ్రహ్మరూపా, గోప్త్రీ, గోవిందరూపిణీ ॥ 63 ॥

సంహారిణీ, రుద్రరూపా, తిరోధానకరీశ్వరీ ।
సదాశివానుగ్రహదా, పంచకృత్య పరాయణా ॥ 64 ॥

భానుమండల మధ్యస్థా, భైరవీ, భగమాలినీ ।
పద్మాసనా, భగవతీ, పద్మనాభ సహోదరీ ॥ 65 ॥

ఉన్మేష నిమిషోత్పన్న విపన్న భువనావళిః ।
సహస్రశీర్షవదనా, సహస్రాక్షీ, సహస్రపాత్ ॥ 66 ॥

ఆబ్రహ్మ కీటజననీ, వర్ణాశ్రమ విధాయినీ ।
నిజాజ్ఞారూపనిగమా, పుణ్యాపుణ్య ఫలప్రదా ॥ 67 ॥

శ్రుతి సీమంత సింధూరీకృత పాదాబ్జధూళికా ।
సకలాగమ సందోహ శుక్తిసంపుట మౌక్తికా ॥ 68 ॥

పురుషార్థప్రదా, పూర్ణా, భోగినీ, భువనేశ్వరీ ।
అంబికా,ఽనాది నిధనా, హరిబ్రహ్మేంద్ర సేవితా ॥ 69 ॥

నారాయణీ, నాదరూపా, నామరూప వివర్జితా ।
హ్రీంకారీ, హ్రీమతీ, హృద్యా, హేయోపాదేయ వర్జితా ॥ 70 ॥

రాజరాజార్చితా, రాజ్ఞీ, రమ్యా, రాజీవలోచనా ।
రంజనీ, రమణీ, రస్యా, రణత్కింకిణి మేఖలా ॥ 71 ॥

రమా, రాకేందువదనా, రతిరూపా, రతిప్రియా ।
రక్షాకరీ, రాక్షసఘ్నీ, రామా, రమణలంపటా ॥ 72 ॥

కామ్యా, కామకళారూపా, కదంబ కుసుమప్రియా ।
కళ్యాణీ, జగతీకందా, కరుణారస సాగరా ॥ 73 ॥

కళావతీ, కళాలాపా, కాంతా, కాదంబరీప్రియా ।
వరదా, వామనయనా, వారుణీమదవిహ్వలా ॥ 74 ॥

విశ్వాధికా, వేదవేద్యా, వింధ్యాచల నివాసినీ ।
విధాత్రీ, వేదజననీ, విష్ణుమాయా, విలాసినీ ॥ 75 ॥

క్షేత్రస్వరూపా, క్షేత్రేశీ, క్షేత్ర క్షేత్రజ్ఞ పాలినీ ।
క్షయవృద్ధి వినిర్ముక్తా, క్షేత్రపాల సమర్చితా ॥ 76 ॥

విజయా, విమలా, వంద్యా, వందారు జనవత్సలా ।
వాగ్వాదినీ, వామకేశీ, వహ్నిమండల వాసినీ ॥ 77 ॥

భక్తిమత్-కల్పలతికా, పశుపాశ విమోచనీ ।
సంహృతాశేష పాషండా, సదాచార ప్రవర్తికా ॥ 78 ॥

తాపత్రయాగ్ని సంతప్త సమాహ్లాదన చంద్రికా ।
తరుణీ, తాపసారాధ్యా, తనుమధ్యా, తమోఽపహా ॥ 79 ॥

చితి, స్తత్పదలక్ష్యార్థా, చిదేక రసరూపిణీ ।
స్వాత్మానందలవీభూత బ్రహ్మాద్యానంద సంతతిః ॥ 80 ॥

పరా, ప్రత్యక్చితీ రూపా, పశ్యంతీ, పరదేవతా ।
మధ్యమా, వైఖరీరూపా, భక్తమానస హంసికా ॥ 81 ॥

కామేశ్వర ప్రాణనాడీ, కృతజ్ఞా, కామపూజితా ।
శృంగార రససంపూర్ణా, జయా, జాలంధరస్థితా ॥ 82 ॥

ఓడ్యాణ పీఠనిలయా, బిందుమండల వాసినీ ।
రహోయాగ క్రమారాధ్యా, రహస్తర్పణ తర్పితా ॥ 83 ॥

సద్యః ప్రసాదినీ, విశ్వసాక్షిణీ, సాక్షివర్జితా ।
షడంగదేవతా యుక్తా, షాడ్గుణ్య పరిపూరితా ॥ 84 ॥

నిత్యక్లిన్నా, నిరుపమా, నిర్వాణ సుఖదాయినీ ।
నిత్యా, షోడశికారూపా, శ్రీకంఠార్ధ శరీరిణీ ॥ 85 ॥

ప్రభావతీ, ప్రభారూపా, ప్రసిద్ధా, పరమేశ్వరీ ।
మూలప్రకృతి రవ్యక్తా, వ్యక్తాఽవ్యక్త స్వరూపిణీ ॥ 86 ॥

వ్యాపినీ, వివిధాకారా, విద్యాఽవిద్యా స్వరూపిణీ ।
మహాకామేశ నయనా కుముదాహ్లాద కౌముదీ ॥ 87 ॥

భక్తహార్ద తమోభేద భానుమద్-భానుసంతతిః ।
శివదూతీ, శివారాధ్యా, శివమూర్తి, శ్శివంకరీ ॥ 88 ॥

శివప్రియా, శివపరా, శిష్టేష్టా, శిష్టపూజితా ।
అప్రమేయా, స్వప్రకాశా, మనోవాచామ గోచరా ॥ 89 ॥

చిచ్ఛక్తి, శ్చేతనారూపా, జడశక్తి, ర్జడాత్మికా ।
గాయత్రీ, వ్యాహృతి, స్సంధ్యా, ద్విజబృంద నిషేవితా ॥ 90 ॥

తత్త్వాసనా, తత్త్వమయీ, పంచకోశాంతరస్థితా ।
నిస్సీమమహిమా, నిత్యయౌవనా, మదశాలినీ ॥ 91 ॥

మదఘూర్ణిత రక్తాక్షీ, మదపాటల గండభూః ।
చందన ద్రవదిగ్ధాంగీ, చాంపేయ కుసుమ ప్రియా ॥ 92 ॥

కుశలా, కోమలాకారా, కురుకుళ్ళా, కులేశ్వరీ ।
కుళకుండాలయా, కౌళ మార్గతత్పర సేవితా ॥ 93 ॥

కుమార గణనాథాంబా, తుష్టిః, పుష్టి, ర్మతి, ర్ధృతిః ।
శాంతిః, స్వస్తిమతీ, కాంతి, ర్నందినీ, విఘ్ననాశినీ ॥ 94 ॥

తేజోవతీ, త్రినయనా, లోలాక్షీ కామరూపిణీ ।
మాలినీ, హంసినీ, మాతా, మలయాచల వాసినీ ॥ 95 ॥

సుముఖీ, నళినీ, సుభ్రూః, శోభనా, సురనాయికా ।
కాలకంఠీ, కాంతిమతీ, క్షోభిణీ, సూక్ష్మరూపిణీ ॥ 96 ॥

వజ్రేశ్వరీ, వామదేవీ, వయోఽవస్థా వివర్జితా ।
సిద్ధేశ్వరీ, సిద్ధవిద్యా, సిద్ధమాతా, యశస్వినీ ॥ 97 ॥

విశుద్ధి చక్రనిలయా,ఽఽరక్తవర్ణా, త్రిలోచనా ।
ఖట్వాంగాది ప్రహరణా, వదనైక సమన్వితా ॥ 98 ॥

పాయసాన్నప్రియా, త్వక్​స్థా, పశులోక భయంకరీ ।
అమృతాది మహాశక్తి సంవృతా, డాకినీశ్వరీ ॥ 99 ॥

అనాహతాబ్జ నిలయా, శ్యామాభా, వదనద్వయా ।
దంష్ట్రోజ్జ్వలా,ఽక్షమాలాధిధరా, రుధిర సంస్థితా ॥ 100 ॥

కాళరాత్ర్యాది శక్త్యోఘవృతా, స్నిగ్ధౌదనప్రియా ।
మహావీరేంద్ర వరదా, రాకిణ్యంబా స్వరూపిణీ ॥ 101 ॥

మణిపూరాబ్జ నిలయా, వదనత్రయ సంయుతా ।
వజ్రాధికాయుధోపేతా, డామర్యాదిభి రావృతా ॥ 102 ॥

రక్తవర్ణా, మాంసనిష్ఠా, గుడాన్న ప్రీతమానసా ।
సమస్త భక్తసుఖదా, లాకిన్యంబా స్వరూపిణీ ॥ 103 ॥

స్వాధిష్ఠానాంబు జగతా, చతుర్వక్త్ర మనోహరా ।
శూలాద్యాయుధ సంపన్నా, పీతవర్ణా,ఽతిగర్వితా ॥ 104 ॥

మేదోనిష్ఠా, మధుప్రీతా, బందిన్యాది సమన్వితా ।
దధ్యన్నాసక్త హృదయా, కాకినీ రూపధారిణీ ॥ 105 ॥

మూలా ధారాంబుజారూఢా, పంచవక్త్రా,ఽస్థిసంస్థితా ।
అంకుశాది ప్రహరణా, వరదాది నిషేవితా ॥ 106 ॥

ముద్గౌదనాసక్త చిత్తా, సాకిన్యంబాస్వరూపిణీ ।
ఆజ్ఞా చక్రాబ్జనిలయా, శుక్లవర్ణా, షడాననా ॥ 107 ॥

మజ్జాసంస్థా, హంసవతీ ముఖ్యశక్తి సమన్వితా ।
హరిద్రాన్నైక రసికా, హాకినీ రూపధారిణీ ॥ 108 ॥

సహస్రదళ పద్మస్థా, సర్వవర్ణోప శోభితా ।
సర్వాయుధధరా, శుక్ల సంస్థితా, సర్వతోముఖీ ॥ 109 ॥

సర్వౌదన ప్రీతచిత్తా, యాకిన్యంబా స్వరూపిణీ ।
స్వాహా, స్వధా,ఽమతి, ర్మేధా, శ్రుతిః, స్మృతి, రనుత్తమా ॥ 110 ॥

పుణ్యకీర్తిః, పుణ్యలభ్యా, పుణ్యశ్రవణ కీర్తనా ।
పులోమజార్చితా, బంధమోచనీ, బంధురాలకా ॥ 111 ॥

విమర్శరూపిణీ, విద్యా, వియదాది జగత్ప్రసూః ।
సర్వవ్యాధి ప్రశమనీ, సర్వమృత్యు నివారిణీ ॥ 112 ॥

అగ్రగణ్యా,ఽచింత్యరూపా, కలికల్మష నాశినీ ।
కాత్యాయినీ, కాలహంత్రీ, కమలాక్ష నిషేవితా ॥ 113 ॥

తాంబూల పూరిత ముఖీ, దాడిమీ కుసుమప్రభా ।
మృగాక్షీ, మోహినీ, ముఖ్యా, మృడానీ, మిత్రరూపిణీ ॥ 114 ॥

నిత్యతృప్తా, భక్తనిధి, ర్నియంత్రీ, నిఖిలేశ్వరీ ।
మైత్ర్యాది వాసనాలభ్యా, మహాప్రళయ సాక్షిణీ ॥ 115 ॥

పరాశక్తిః, పరానిష్ఠా, ప్రజ్ఞాన ఘనరూపిణీ ।
మాధ్వీపానాలసా, మత్తా, మాతృకా వర్ణ రూపిణీ ॥ 116 ॥

మహాకైలాస నిలయా, మృణాల మృదుదోర్లతా ।
మహనీయా, దయామూర్తీ, ర్మహాసామ్రాజ్యశాలినీ ॥ 117 ॥

ఆత్మవిద్యా, మహావిద్యా, శ్రీవిద్యా, కామసేవితా ।
శ్రీషోడశాక్షరీ విద్యా, త్రికూటా, కామకోటికా ॥ 118 ॥

కటాక్షకింకరీ భూత కమలా కోటిసేవితా ।
శిరఃస్థితా, చంద్రనిభా, ఫాలస్థేంద్ర ధనుఃప్రభా ॥ 119 ॥

హృదయస్థా, రవిప్రఖ్యా, త్రికోణాంతర దీపికా ।
దాక్షాయణీ, దైత్యహంత్రీ, దక్షయజ్ఞ వినాశినీ ॥ 120 ॥

దరాందోళిత దీర్ఘాక్షీ, దరహాసోజ్జ్వలన్ముఖీ ।
గురుమూర్తి, ర్గుణనిధి, ర్గోమాతా, గుహజన్మభూః ॥ 121 ॥

దేవేశీ, దండనీతిస్థా, దహరాకాశ రూపిణీ ।
ప్రతిపన్ముఖ్య రాకాంత తిథిమండల పూజితా ॥ 122 ॥

కళాత్మికా, కళానాథా, కావ్యాలాప వినోదినీ ।
సచామర రమావాణీ సవ్యదక్షిణ సేవితా ॥ 123 ॥

ఆదిశక్తి, రమేయా,ఽఽత్మా, పరమా, పావనాకృతిః ।
అనేకకోటి బ్రహ్మాండ జననీ, దివ్యవిగ్రహా ॥ 124 ॥

క్లీంకారీ, కేవలా, గుహ్యా, కైవల్య పదదాయినీ ।
త్రిపురా, త్రిజగద్వంద్యా, త్రిమూర్తి, స్త్రిదశేశ్వరీ ॥ 125 ॥

త్ర్యక్షరీ, దివ్యగంధాఢ్యా, సింధూర తిలకాంచితా ।
ఉమా, శైలేంద్రతనయా, గౌరీ, గంధర్వ సేవితా ॥ 126 ॥

విశ్వగర్భా, స్వర్ణగర్భా,ఽవరదా వాగధీశ్వరీ ।
ధ్యానగమ్యా,ఽపరిచ్ఛేద్యా, జ్ఞానదా, జ్ఞానవిగ్రహా ॥ 127 ॥

సర్వవేదాంత సంవేద్యా, సత్యానంద స్వరూపిణీ ।
లోపాముద్రార్చితా, లీలాకౢప్త బ్రహ్మాండమండలా ॥ 128 ॥

అదృశ్యా, దృశ్యరహితా, విజ్ఞాత్రీ, వేద్యవర్జితా ।
యోగినీ, యోగదా, యోగ్యా, యోగానందా, యుగంధరా ॥ 129 ॥

ఇచ్ఛాశక్తి జ్ఞానశక్తి క్రియాశక్తి స్వరూపిణీ ।
సర్వాధారా, సుప్రతిష్ఠా, సదసద్-రూపధారిణీ ॥ 130 ॥

అష్టమూర్తి, రజాజైత్రీ, లోకయాత్రా విధాయినీ ।
ఏకాకినీ, భూమరూపా, నిర్ద్వైతా, ద్వైతవర్జితా ॥ 131 ॥

అన్నదా, వసుదా, వృద్ధా, బ్రహ్మాత్మైక్య స్వరూపిణీ ।
బృహతీ, బ్రాహ్మణీ, బ్రాహ్మీ, బ్రహ్మానందా, బలిప్రియా ॥ 132 ॥

భాషారూపా, బృహత్సేనా, భావాభావ వివర్జితా ।
సుఖారాధ్యా, శుభకరీ, శోభనా సులభాగతిః ॥ 133 ॥

రాజరాజేశ్వరీ, రాజ్యదాయినీ, రాజ్యవల్లభా ।
రాజత్-కృపా, రాజపీఠ నివేశిత నిజాశ్రితాః ॥ 134 ॥

రాజ్యలక్ష్మీః, కోశనాథా, చతురంగ బలేశ్వరీ ।
సామ్రాజ్యదాయినీ, సత్యసంధా, సాగరమేఖలా ॥ 135 ॥

దీక్షితా, దైత్యశమనీ, సర్వలోక వశంకరీ ।
సర్వార్థదాత్రీ, సావిత్రీ, సచ్చిదానంద రూపిణీ ॥ 136 ॥

దేశకాలాఽపరిచ్ఛిన్నా, సర్వగా, సర్వమోహినీ ।
సరస్వతీ, శాస్త్రమయీ, గుహాంబా, గుహ్యరూపిణీ ॥ 137 ॥

సర్వోపాధి వినిర్ముక్తా, సదాశివ పతివ్రతా ।
సంప్రదాయేశ్వరీ, సాధ్వీ, గురుమండల రూపిణీ ॥ 138 ॥

కులోత్తీర్ణా, భగారాధ్యా, మాయా, మధుమతీ, మహీ ।
గణాంబా, గుహ్యకారాధ్యా, కోమలాంగీ, గురుప్రియా ॥ 139 ॥

స్వతంత్రా, సర్వతంత్రేశీ, దక్షిణామూర్తి రూపిణీ ।
సనకాది సమారాధ్యా, శివజ్ఞాన ప్రదాయినీ ॥ 140 ॥

చిత్కళా,ఽనందకలికా, ప్రేమరూపా, ప్రియంకరీ ।
నామపారాయణ ప్రీతా, నందివిద్యా, నటేశ్వరీ ॥ 141 ॥

మిథ్యా జగదధిష్ఠానా ముక్తిదా, ముక్తిరూపిణీ ।
లాస్యప్రియా, లయకరీ, లజ్జా, రంభాది వందితా ॥ 142 ॥

భవదావ సుధావృష్టిః, పాపారణ్య దవానలా ।
దౌర్భాగ్యతూల వాతూలా, జరాధ్వాంత రవిప్రభా ॥ 143 ॥

భాగ్యాబ్ధిచంద్రికా, భక్తచిత్తకేకి ఘనాఘనా ।
రోగపర్వత దంభోళి, ర్మృత్యుదారు కుఠారికా ॥ 144 ॥

మహేశ్వరీ, మహాకాళీ, మహాగ్రాసా, మహాఽశనా ।
అపర్ణా, చండికా, చండముండాఽసుర నిషూదినీ ॥ 145 ॥

క్షరాక్షరాత్మికా, సర్వలోకేశీ, విశ్వధారిణీ ।
త్రివర్గదాత్రీ, సుభగా, త్ర్యంబకా, త్రిగుణాత్మికా ॥ 146 ॥

స్వర్గాపవర్గదా, శుద్ధా, జపాపుష్ప నిభాకృతిః ।
ఓజోవతీ, ద్యుతిధరా, యజ్ఞరూపా, ప్రియవ్రతా ॥ 147 ॥

దురారాధ్యా, దురాదర్షా, పాటలీ కుసుమప్రియా ।
మహతీ, మేరునిలయా, మందార కుసుమప్రియా ॥ 148 ॥

వీరారాధ్యా, విరాడ్రూపా, విరజా, విశ్వతోముఖీ ।
ప్రత్యగ్రూపా, పరాకాశా, ప్రాణదా, ప్రాణరూపిణీ ॥ 149 ॥

మార్తాండ భైరవారాధ్యా, మంత్రిణీ న్యస్తరాజ్యధూః ।
త్రిపురేశీ, జయత్సేనా, నిస్త్రైగుణ్యా, పరాపరా ॥ 150 ॥

సత్యజ్ఞానాఽనందరూపా, సామరస్య పరాయణా ।
కపర్దినీ, కలామాలా, కామధుక్,కామరూపిణీ ॥ 151 ॥

కళానిధిః, కావ్యకళా, రసజ్ఞా, రసశేవధిః ।
పుష్టా, పురాతనా, పూజ్యా, పుష్కరా, పుష్కరేక్షణా ॥ 152 ॥

పరంజ్యోతిః, పరంధామ, పరమాణుః, పరాత్పరా ।
పాశహస్తా, పాశహంత్రీ, పరమంత్ర విభేదినీ ॥ 153 ॥

మూర్తా,ఽమూర్తా,ఽనిత్యతృప్తా, ముని మానస హంసికా ।
సత్యవ్రతా, సత్యరూపా, సర్వాంతర్యామినీ, సతీ ॥ 154 ॥

బ్రహ్మాణీ, బ్రహ్మజననీ, బహురూపా, బుధార్చితా ।
ప్రసవిత్రీ, ప్రచండాఽజ్ఞా, ప్రతిష్ఠా, ప్రకటాకృతిః ॥ 155 ॥

ప్రాణేశ్వరీ, ప్రాణదాత్రీ, పంచాశత్-పీఠరూపిణీ ।
విశృంఖలా, వివిక్తస్థా, వీరమాతా, వియత్ప్రసూః ॥ 156 ॥

ముకుందా, ముక్తి నిలయా, మూలవిగ్రహ రూపిణీ ।
భావజ్ఞా, భవరోగఘ్నీ భవచక్ర ప్రవర్తినీ ॥ 157 ॥

ఛందస్సారా, శాస్త్రసారా, మంత్రసారా, తలోదరీ ।
ఉదారకీర్తి, రుద్దామవైభవా, వర్ణరూపిణీ ॥ 158 ॥

జన్మమృత్యు జరాతప్త జన విశ్రాంతి దాయినీ ।
సర్వోపనిష దుద్ఘుష్టా, శాంత్యతీత కళాత్మికా ॥ 159 ॥

గంభీరా, గగనాంతఃస్థా, గర్వితా, గానలోలుపా ।
కల్పనారహితా, కాష్ఠా, కాంతా, కాంతార్ధ విగ్రహా ॥ 160 ॥

కార్యకారణ నిర్ముక్తా, కామకేళి తరంగితా ।
కనత్-కనకతాటంకా, లీలావిగ్రహ ధారిణీ ॥ 161 ॥

అజాక్షయ వినిర్ముక్తా, ముగ్ధా క్షిప్రప్రసాదినీ ।
అంతర్ముఖ సమారాధ్యా, బహిర్ముఖ సుదుర్లభా ॥ 162 ॥

త్రయీ, త్రివర్గ నిలయా, త్రిస్థా, త్రిపురమాలినీ ।
నిరామయా, నిరాలంబా, స్వాత్మారామా, సుధాసృతిః ॥ 163 ॥

సంసారపంక నిర్మగ్న సముద్ధరణ పండితా ।
యజ్ఞప్రియా, యజ్ఞకర్త్రీ, యజమాన స్వరూపిణీ ॥ 164 ॥

ధర్మాధారా, ధనాధ్యక్షా, ధనధాన్య వివర్ధినీ ।
విప్రప్రియా, విప్రరూపా, విశ్వభ్రమణ కారిణీ ॥ 165 ॥

విశ్వగ్రాసా, విద్రుమాభా, వైష్ణవీ, విష్ణురూపిణీ ।
అయోని, ర్యోనినిలయా, కూటస్థా, కులరూపిణీ ॥ 166 ॥

వీరగోష్ఠీప్రియా, వీరా, నైష్కర్మ్యా, నాదరూపిణీ ।
విజ్ఞాన కలనా, కల్యా విదగ్ధా, బైందవాసనా ॥ 167 ॥

తత్త్వాధికా, తత్త్వమయీ, తత్త్వమర్థ స్వరూపిణీ ।
సామగానప్రియా, సౌమ్యా, సదాశివ కుటుంబినీ ॥ 168 ॥

సవ్యాపసవ్య మార్గస్థా, సర్వాపద్వి నివారిణీ ।
స్వస్థా, స్వభావమధురా, ధీరా, ధీర సమర్చితా ॥ 169 ॥

చైతన్యార్ఘ్య సమారాధ్యా, చైతన్య కుసుమప్రియా ।
సదోదితా, సదాతుష్టా, తరుణాదిత్య పాటలా ॥ 170 ॥

దక్షిణా, దక్షిణారాధ్యా, దరస్మేర ముఖాంబుజా ।
కౌళినీ కేవలా,ఽనర్ఘ్యా కైవల్య పదదాయినీ ॥ 171 ॥

స్తోత్రప్రియా, స్తుతిమతీ, శ్రుతిసంస్తుత వైభవా ।
మనస్వినీ, మానవతీ, మహేశీ, మంగళాకృతిః ॥ 172 ॥

విశ్వమాతా, జగద్ధాత్రీ, విశాలాక్షీ, విరాగిణీ।
ప్రగల్భా, పరమోదారా, పరామోదా, మనోమయీ ॥ 173 ॥

వ్యోమకేశీ, విమానస్థా, వజ్రిణీ, వామకేశ్వరీ ।
పంచయజ్ఞప్రియా, పంచప్రేత మంచాధిశాయినీ ॥ 174 ॥

పంచమీ, పంచభూతేశీ, పంచ సంఖ్యోపచారిణీ ।
శాశ్వతీ, శాశ్వతైశ్వర్యా, శర్మదా, శంభుమోహినీ ॥ 175 ॥

ధరా, ధరసుతా, ధన్యా, ధర్మిణీ, ధర్మవర్ధినీ ।
లోకాతీతా, గుణాతీతా, సర్వాతీతా, శమాత్మికా ॥ 176 ॥

బంధూక కుసుమ ప్రఖ్యా, బాలా, లీలావినోదినీ ।
సుమంగళీ, సుఖకరీ, సువేషాడ్యా, సువాసినీ ॥ 177 ॥

సువాసిన్యర్చనప్రీతా, శోభనా, శుద్ధ మానసా ।
బిందు తర్పణ సంతుష్టా, పూర్వజా, త్రిపురాంబికా ॥ 178 ॥

దశముద్రా సమారాధ్యా, త్రిపురా శ్రీవశంకరీ ।
జ్ఞానముద్రా, జ్ఞానగమ్యా, జ్ఞానజ్ఞేయ స్వరూపిణీ ॥ 179 ॥

యోనిముద్రా, త్రిఖండేశీ, త్రిగుణాంబా, త్రికోణగా ।
అనఘాద్భుత చారిత్రా, వాంఛితార్థ ప్రదాయినీ ॥ 180 ॥

అభ్యాసాతి శయజ్ఞాతా, షడధ్వాతీత రూపిణీ ।
అవ్యాజ కరుణామూర్తి, రజ్ఞానధ్వాంత దీపికా ॥ 181 ॥

ఆబాలగోప విదితా, సర్వానుల్లంఘ్య శాసనా ।
శ్రీ చక్రరాజనిలయా, శ్రీమత్త్రిపుర సుందరీ ॥ 182 ॥

శ్రీ శివా, శివశక్త్యైక్య రూపిణీ, లలితాంబికా ।
ఏవం శ్రీలలితాదేవ్యా నామ్నాం సాహస్రకం జగుః ॥ 183 ॥

॥ ఇతి శ్రీ బ్రహ్మాండపురాణే, ఉత్తరఖండే, శ్రీ హయగ్రీవాగస్త్య సంవాదే, 
శ్రీ లలితా రహస్యనామ సాహస్రస్తోత్ర కథనం నామ ద్వితీయోఽధ్యాయః ॥

సింధూరారుణ విగ్రహాం త్రిణయనాం మాణిక్య మౌళిస్ఫుర-
త్తారానాయక శేఖరాం స్మితముఖీ మాపీన వక్షోరుహామ్ ।
పాణిభ్యా మలిపూర్ణ రత్న చషకం రక్తోత్పలం బిభ్రతీం
సౌమ్యాం రత్నఘటస్థ రక్త చరణాం ధ్యాయేత్పరామంబికామ్ ॥`,englishTitle:`Sri Lalita Sahasranama Stotram`,englishContent:`Om ||

Asya Sri Lalita Divya Sahasranama Stotra Mahamantrasya,
Vashinyadi Vagdevata Rishayah, Anushtup Chandah,
Sri Lalita Parabhattarika Maha Tripura Sundari Devata,
Aim Beejam, Kleem Shaktih, Sauh Keelakam,
Mama Dharmartha Kama Moksha Chaturvidha Phala Purushartha Siddhyarthe
Lalita Tripurasundari Parabhattarika Sahasranama Jape Viniyogah ||

KARANYASAH

Aim Angushthabhyam Namah, Kleem Tarjaneebhyam Namah,
Sauh Madhyamabhyam Namah, Sauh Anamikabhyam Namah,
Kleem Kanishthikabhyam Namah, Aim Karatala Karaprushtabhyam Namah ||

ANGANYASAH

Aim Hridayaya Namah, Kleem Shirase Swaha, Sauh Shikhayai Vashat,
Sauh Kavachaya Hum, Kleem Netratrayaya Vaushat,
Aim Astraya Phat, Bhoor Bhuvah Suvaromiti Digbandhah ||

DHYANAM

Arunam Karuna Tarangitaksheem Dhruta Pashankusha Pushpabanachapam |
Animadibhir Avrutam Mayukhaih Ahamityeva Vibhavaye Bhavaneem || 1 ||

Dhyayet Padmasanastham Vikasitavadanam Padmapatrayatakshim
Hemabham Peetavastram Karakalita Lasaddhema Padmam Varangeem |
Sarvalankarayuktam Sakalam Abhayadam Bhaktanamram Bhavaneem
Sri Vidyam Shantamurtim Sakala Surasutam Sarvasampat Pradatrim || 2 ||

Sakunkuma Vilepanam Alikachumbi Kasturikam
Samanda Hasitekshanam Sashara Chapa Pashankusham |
Ashesha Janamohinim Arunamalya Bhooshojjwalam
Japakusuma Bhasuram Japavidhau Smared Ambikam || 3 ||

Sindhooraruna Vigraham Trinayanam Manikya Maulisphurat-
Taranaayaka Shekharam Smitamukheem Aapeena Vakshoruham |
Panibhyam Alipoorna Ratna Chashakam Raktotpalam Bibhrateem
Soumyam Ratnaghatastha Rakta Charanam Dhyayet Paramambikam || 4 ||

LAMITYADI PANCHA POOJA

Lam Prithivi Tattvatmikayai Sri Lalitadevyai Gandham Parikalpayami |
Ham Akasha Tattvatmikayai Sri Lalitadevyai Pushpam Parikalpayami |
Yam Vayu Tattvatmikayai Sri Lalitadevyai Dhoopam Parikalpayami |
Ram Vahni Tattvatmikayai Sri Lalitadevyai Deepam Parikalpayami |
Vam Amrita Tattvatmikayai Sri Lalitadevyai 
Amrita Naivedyam Parikalpayami |
Sam Sarva Tattvatmikayai Sri Lalitadevyai 
Tambooladi Sarvopacharan Parikalpayami ||

Gurur Brahma Gurur Vishnuh Gurur Devo Maheshwarah |
Guruh Sakshat Parabrahma Tasmai Sri Gurave Namah ||

Harih Om

Sri Mata, Sri Maharajni, Srimat Simhasaneshwari |
Chidagni Kundasambhoota, Devakarya Samudyata || 1 ||

Udyadbhanu Sahasrabha, Chaturbahu Samanvita |
Ragaswaroopa Pashadhya, Krodhakarankushojjwala || 2 ||

Manoro Pekshukodanda, Panchatanmatra Sayaka |
Nijaruna Prabhapoora Majjad Brahmanda Mandala || 3 ||

Champakashoka Punnaga Saugandhika Lasatkacha |
Kuruvinda Manishreni Kanat Koteera Mandita || 4 ||

Ashtami Chandra Vibhr ajadalikasthala Shobhita |
Mukha Chandra Kalankabha Mriganabhi Visheshaka || 5 ||

Vadan smara Mangalya Gruhatorana Chillika |
Vaktralakshmi Parivaha Chalan Meenabha Lochana || 6 ||

Navachampaka Pushpabha Nasadanda Virajita |
Tarakanti Tiraskari Nasabharana Bhasura || 7 ||

Kadamba Manjari Klipta Karnapoora Manohara |
Tatanka Yugaleebhoota Tapanodupa Mandala || 8 ||

Padmaraga Shiladarsha Paribhavi Kapolabhuh |
Navavidruma Bimbashrih Nyakkari Radanachchhada || 9 ||

Shuddha Vidyankurakara Dwijapankti Dwayojjwala |
Karpuraveeti Kamoda Samakarshad Digantara || 10 ||

Nijasallapa Madhurya Vinirbhatsita Kachchhapi |
Mandasmita Prabhapoora Majjat Kamesha Manasa || 11 ||

Anakalita Sadrushya Chubuka Sri Virajita |
Kameshabaddha Mangalya Sootra Shobhita Kanthara || 12 ||

Kanakangada Keyoora Kamaneeya Bhujanvita |
Ratnagraiveya Chintaka Lolamukta Phalanvita || 13 ||

Kameshwara Premaratna Mani Pratipana Stani |
Nabhyala Vala Romali Lata Phala Kuchadwayi || 14 ||

Lakshya Romalata Dharata Samunneya Madhyama |
Stanabhara Dalan Madhya Pattabandha Valitraya || 15 ||

Arunaruna Kausumbha Vastra Bhaswat Kateetati |
Ratna Kinkini Karamya Rashanadama Bhooshita || 16 ||

Kamesha Jnata Saubhagya Mardavoru Dwayanvita |
Manikya Makutakara Janudwaya Virajita || 17 ||

Indragopa Parikshipta Smara Toonabha Janghika |
Goodhagulpha Koormaprushta Jayishnu Prapadanvita || 18 ||

Nakhadheedhiti Sanchhanna Namajjana Tamoguna |
Padadwaya Prabhajala Parakruta Saroruha || 19 ||

Shinjana Manimanjira Mandita Sri Padambuja |
Marali Mandagamana, Mahalavanya Shevadhih || 20 ||

Sarvaruna Anavadyangi Sarvabharana Bhooshita |
Shivakameshwarankastha, Shiva, Swadheena Vallabha || 21 ||

Sumeru Madhya Shrungastha, Srimannagara Nayika |
Chintamani Gruhantastha, Panchabrahmasanasthita || 22 ||

Mahapadmatavi Samstha, Kadamba Vanavasini |
Sudhasagara Madhyastha, Kamakshi Kamadayini || 23 ||

Devarshi Gana Sanghata Stooyamanatma Vaibhava |
Bhandasura Vadhodyukta Shaktisena Samanvita || 24 ||

Sampatkari Samaroodha Sindhura Vraja Sevita |
Ashwaroodhadhishthitashwa Kotikoti Bhiravrita || 25 ||

Chakraraja Ratharoodha Sarvayudha Parishkrita |
Geyachakra Ratharoodha Mantrini Parisevita || 26 ||

Kirichakra Ratharoodha Dandanatha Puraskruta |
Jwalamalini Kakshipta Vahniprakara Madhyaga || 27 ||

Bhandasainya Vadhodyukta Shakti Vikramaharshita |
Nitya Parakramatopa Nireekshana Samutsuka || 28 ||

Bhandaputra Vadhodyukta Balavikrama Nandita |
Mantrinyamba Virachita Vishanga Vadhatoshita || 29 ||

Vishukra Pranaharana Varahi Veeryanandita |
Kameshwara Mukhaloka Kalpita Sri Ganeshwara || 30 ||

Mahaganesha Nirbhinna Vighnayantra Praharshita |
Bhandasurendra Nirmukta Shastra Pratyastra Varshini || 31 ||

Karanguli Nakhotpanna Narayana Dashakrutih |
Mahapashupatastragni Nirdagdhasura Sainika || 32 ||

Kameshwarastra Nirdagdha Sabhandasura Shoonyaka |
Brahmopendra Mahendr adi Devasamstuta Vaibhava || 33 ||

Haranetragni Sandagdha Kama Sanjeevanaushadhih |
Srimad Vagbhava Kootaika Swaroopa Mukhapankaja || 34 ||

Kanthadhah Katiparyanta Madhyakoota Swaroopini |
Shaktikootaika Tapanna Katyathobhaga Dharini || 35 ||

Moolamantratmika, Moolakoota Traya Kalebara |
Kulamrutaika Rasika, Kul asanketa Palini || 36 ||

Kulangana, Kulantastha, Kaulini, Kulayogini |
Akula, Samayantastha, Samayachara Tatpara || 37 ||

Mooladharaika Nilaya, Brahmagranthi Vibhedini |
Manipooranta Rudita, Vishnugranthi Vibhedini || 38 ||

Ajna Chakrantaralastha, Rudragranthi Vibhedini |
Sahasrarambujaroodha, Sudhasar abhi Varshini || 39 ||

Tatillata Samaruchih, Shat Chakropari Samsthita |
Mahashaktih, Kundalini, Bisatantu Taneeyasi || 40 ||

Bhavani, Bhavanagamya, Bhavaranya Kutharika |
Bhadrapriya, Bhadramurti, Bhaktasaubhagya Dayini || 41 ||

Bhaktipriya, Bhaktigamya, Bhaktivashya, Bhayapaha |
Shambhavi, Sharadaradhya, Sharvani, Sharmadayini || 42 ||

Shankari, Srikari, Sadhvi, Sharachchandranibhanana |
Shatodari, Shantimati, Niradhara, Niranjana || 43 ||

Nirlepa, Nirmala, Nitya, Nirakara, Nirakula |
Nirguna, Nishkala, Shanta, Nishkama, Nirupaplava || 44 ||

Nityamukta, Nirvikara, Nishprapancha, Nirashraya |
Nityashuddha, Nityabuddha, Niravadya, Nirantara || 45 ||

Nishkarana, Nishkalanka, Nirupadhi, Nireeshwara |
Neeraga, Ragamathani, Nirmada, Madanashini || 46 ||

Nishchinta, Nirahankara, Nirmoha, Mohanashini |
Nirmama, Mamat hantri, Nishpapa, Papanashini || 47 ||

Nishkrodha, Krodhashamani, Nirlobha, Lobhanashini |
Nihsamshaya, Samshayaghni, Nirbhava, Bhavanashini || 48 ||

Nirvikalpa, Nirabadha, Nirbheda, Bhedanashini |
Nirnasha, Mrityumathani, Nishkriya, Nishparigraha || 49 ||

Nistula, Neelachikura, Nirapaya, Niratyaya |
Durlabha, Durgama, Durga, Duhkhahantri, Sukhaprada || 50 ||

Dushtadoora, Durachara Shamani, Doshavarjita |
Sarvajna, Sandrakaruna, Samanadhikavarjita || 51 ||

Sarvashaktimayi, Sarvamangala, Sadgatiprada |
Sarveshwari, Sarvamayi, Sarvamantra Swaroopini || 52 ||

Sarvayantratmika, Sarvatantraroopa, Manonmani |
Maheshwari, Mahadevi, Mahalakshmi, Mrudapriya || 53 ||

Maharupa, Mahapoojya, Mahapataka Nashini |
Mahamaya, Mahasattva, Mahashaktir Maharatih || 54 ||

Mahabhoga, Mah aishwarya, Mahaveerya, Mahabala |
Mahabuddhir, Mahasiddhir, Mahayogeshwareshwari || 55 ||

Mahatantra, Mahamantra, Mahayantra, Mahasana |
Mahayaga Kramaradhya, Mahabhairava Poojita || 56 ||

Maheshwara Mahakalpa Mahatandava Sakshini |
Mahakamesha Mahishi, Mahatripura Sundari || 57 ||

Chatushshashtyupacharadhya, Chatushshashti Kalamayi |
Maha Chatushshashti Koti Yogini Gana Sevita || 58 ||

Manuvidya, Chandravidya, Chandramandala Madhyaga |
Charurupa, Charuhasa, Charuchandra Kaladhara || 59 ||

Charachara Jagannatha, Chakraraja Niketana |
Parvati, Padmanayana, Padmaraga Samaprabha || 60 ||

Panchapretasanasina, Panchabrahma Swaroopini |
Chinmayi, Paramananda, Vijnana Ghanaroopini || 61 ||

Dhyanadhyatru Dhyeyaroopa, Dharmadharma Vivarjita |
Vishwaroopa, Jagarini, Swapanti, Taijasatmika || 62 ||

Supta, Prajnatmika, Turya, Sarvavastha Vivarjita |
Srushtikartri, Brahmaroopa, Goptri, Govindaroopini || 63 ||

Samharini, Rudraroopa, Tirodhanakareeshwari |
Sadashivanugrahada, Panchakrutya Parayana || 64 ||

Bhanumandala Madhyastha, Bhairavi, Bhagamalini |
Padmasana, Bhagavati, Padmanabha Sahodari || 65 ||

Unmesha Nimishotpanna Vipanna Bhuvanavalih |
Sahasrasheershavadana, Sahasrakshi, Sahasrapat || 66 ||

Abrahma Keetajanani, Varnashrama Vidhayini |
Nijajnarupa Nigama, Punyapunya Phalaprada || 67 ||

Shruti Seemanta Sindhooreekruta Padabja Dhoolika |
Sakalagama Sandoha Shuktisamputa Mauktika || 68 ||

Purusharthaprada, Poorna, Bhogini, Bhuvaneshwari |
Ambika, Anadi Nidhana, Haribrahmendra Sevita || 69 ||

Narayani, Nadarupa, Namarupa Vivarjita |
Hreemkari, Hreemati, Hrudya, Heyopadeya Varjita || 70 ||

Rajarajarchita, Rajni, Ramya, Rajeevalochana |
Ranjani, Ramani, Rasya, Ranat Kinkini Mekhala || 71 ||

Rama, Rakenduvadana, Ratiroopa, Ratipriya |
Rakshakari, Rakshasaghni, Rama, Ramanalampata || 72 ||

Kamya, Kamakalaroopa, Kadamba Kusumapriya |
Kalyani, Jagateekanda, Karunarasa Sagara || 73 ||

Kalavati, Kalalapa, Kanta, Kadambari Priya |
Varada, Vamanayana, Varuneemada Vihwala || 74 ||

Vishwadhika, Vedavedya, Vindhyachala Nivasini |
Vidhatri, Vedajanani, Vishnumaya, Vilasini || 75 ||

Kshetraswaroopa, Kshe treshi, Kshetra Kshetrajna Palini |
Kshaya Vruddhi Vinirmukta, Kshetrapala Samarchita || 76 ||

Vijaya, Vimala, Vandya, Vandaru Janavatsala |
Vagvadini, Vamakeshi, Vahn imandala Vasini || 77 ||

Bhaktimat Kalpalatika, Pashupasha Vimochani |
Samhritashesha Pashanda, Sadachara Pravartika || 78 ||

Tapatrayagni Santapta Samahladana Chandrika |
Taruni, Tapasaradhya, Tanumadhya, Tamopaha || 79 ||

Chiti, Tatpadalakshyartha, Chideka Rasaroopini |
Swatmanandaleebhoota Brahmadyananda Santatih || 80 ||

Para, Pratyakchiti Roopa, Pashyanti, Paradevata |
Madhyama, Vaikhariroopa, Bhaktamanasa Hamsika || 81 ||

Kameshwara Prananadi, Krutajna, Kamapoojita |
Shringara Rasasampoorna, Jaya, Jalandharasthita || 82 ||

Odyana Peethanilaya, Bindumandala Vasini |
Rahoyaga Kramaradhya, Rahastarpana Tarpita || 83 ||

Sadyah Prasadini, Vishwasakshini, Sakshiv arjita |
Shadanga Devata Yukta, Shadgunya Paripoorita || 84 ||

Nityaklinna, Nirupama, Nirvana Sukhadayini |
Nitya, Shodashikaroopa, Srikanthardha Shareerini || 85 ||

Prabhavati, Prabharupa, Prasiddha, Parameshwari |
Moolaprakritir Avyakta, Vyakta Avyakta Swaroopini || 86 ||

Vyapini, Vividhakara, Vidya Avidya Swaroopini |
Mahakamesha Nayana Kumudahlada Kaumudi || 87 ||

Bhaktaharda Tamobheda Bhanumad Bhanu Santatih |
Shivadooti, Shiv aradhya, Shivamurti, Shivankari || 88 ||

Shivapriya, Shivapara, Shishteshta, Shishtapoojita |
Aprameya, Swaprakasha, Manovacham Agochara || 89 ||

Chichchakti, Chetanaroopa, Jadashakti, Jad atmika |
Gayatri, Vyahruti, Sandhya, Dwijabrunda Nishe vita || 90 ||

Tattvasana, Tattvamayi, Panchakoshantarasthita |
Nisseema Mahima, Nityayauvana, Madashalini || 91 ||

Madaghoornita Raktakshi, Madapatala Gandabhooh |
Chandana Dravadig dhangi, Champeya Kusuma Priya || 92 ||

Kushala, Komalakara, Kurukulla, Kuleshwari |
Kulakundalaya, Kaula Margatatpara Sevita || 93 ||

Kumara Gananathamba, Tushtih, Pushtih, Matih, Dhrutih |
Shantih, Swastimati, Kantih, Nandini, Vighnanashini || 94 ||

Te jovati, Trinayana, Lolakshi Kamarupini |
Malini, Hamsini, Mata, Malayachala Vasini || 95 ||

Sumukhi, Nalini, Subhruh, Shobhana, Suranayika |
Kalakanthi, Kantimati, Kshobhini, Sookshmaroopini || 96 ||

Vajreshwari, Vamadevi, Vayo Avastha Vivarjita |
Siddheshwari, Siddhavidya, Siddhamata, Yashaswini || 97 ||

Vishuddhi Chakranilaya, Araktavarna, Trilochana |
Khatwangadi Praharana, Vadanaika Samanvita || 98 ||

Payasannapriya, Tvakstha, Pashuloka Bhayankari |
Amrutadi Mahashakti Samvruta, Dakineshwari || 99 ||

Anahatabja Nilaya, Shyamabha, Vadanadvaya |
Damsh trojjwala, Akshamaladhidhara, Rudhira Samsthita || 100 ||

Kalaratryadi Shaktyoghavruta, Snigdhodana Priya |
Mahaveerendra Varada, Rakin yamba Swaroopini || 101 ||

Manipoorabja Nilaya, Vadanatraya Samyuta |
Vajradhikayudhopeta, Damaryadibhir Avruta || 102 ||

Raktavarna, Mamsanishtha, Gudanna Preetamanasa |
Samasta Bhaktasukhada, Lakinyamba Swaroopini || 103 ||

Swadhishthanambu Jagata, Chaturvaktra Manohara |
Shooladyayudha Sampanna, Peetavarna, Atigarvita || 104 ||

Medonishtha, Madhuprita, Bandinyadi Samanvita |
Dadhyannasakta Hrudaya, Kakini Roopadh arini || 105 ||

Mooladharambujaroodha, Panchavaktra, Asthisamsthita |
Ankushadi Praharana, Varadadi Nishe vita || 106 ||

Mudgaudanasakta Chitta, Sakinyamba Swaroopini |
Ajna Chakrabjanilaya, Shuklavarna, Shadanana || 107 ||

Majjasamstha, Hamsavati Mukhya Shakti Samanvita |
Haridrannaika Rasika, Hakini Roopadharini || 108 ||

Sahasradala Padmastha, Sarvavarnopa Shobhita |
Sarvayudhadhara, Shukla Samsthita, Sarvatomukhi || 109 ||

Sarvaudana Pritachitta, Yakinyamba Swaroopini |
Swaha, Swadha, Amati, Medha, Shrutih, Smritih, Anuttama || 110 ||

Punyakeertih, Punyalabhya, Punyashravana Keertana |
Pulomajarchita, Bandhamochani, Bandhuralaka || 111 ||

Vimarsharoopini, Vidya, Viyadadi Jagatprasuh |
Sarvavyadhi Prashamani, Sarvamrityu Nivarini || 112 ||

Agraganya, Achintyarupa, Kalikalmasha Nashini |
Katyayani, Kalah antri, Kamalaksha Nishevita || 113 ||

Tamboola Poorita Mukhi, Dadimi Kusumaprabha |
Mrigakshi, Mohini, Mukhya, Mrudani, Mitrarupini || 114 ||

Nityatrupta, Bhaktanidhih, Niyantri, Nikhileshwari |
Maitryadi Vasanalabhya, Mahapralaya Sakshini || 115 ||

Parashaktih, Paran ishta, Prajnana Ghanaroopini |
Madhveepanalasa, Matta, Matrika Varna Roopini || 116 ||

Mahakailasa Nilaya, Mrunala Mrududor lata |
Mahaniya, Dayamurti, Mahasamrajya Shalini || 117 ||

Atmavidya, Mahavidya, Srividya, Kamasevita |
Sri Shodashakshari Vidya, Trikoota, Kamakotika || 118 ||

Kataksha Kinkareebhoota Kamala Kotisevita |
Shirahsthita, Chandranibha, Phalasthendra Dhanuhprabha || 119 ||

Hrudayastha, Raviprakhya, Trikonantara Deepika |
Dakshayani, Daityahantri, Dakshayajna Vinashini || 120 ||

Darandolita Deerghakshi, Darahasojjwal anmukhi |
Gurumurti, Gunanidhi, Gomata, Guhajanmabhooh || 121 ||

Deveshi, Dandanitistha, Daharakasha Roopini |
Pratipan Mukhya Rakanta Tithimandala Poojita || 122 ||

Kalatmika, Kalanatha, Kavyalapa Vinodini |
Sachamara Rama Vani Savya Dakshina Sevita || 123 ||

Adishakti, Ameya, Atma, Parama, Pavanakrutih |
Anekakoti Brahmanda Janani, Divyavigraha || 124 ||

Kleemkari, Kevala, Guhya, Kaivalya Padadayini |
Tripura, Trijagadvandya, Trimurti, Tridasheshwari || 125 ||

Tryakshari, Divyagandhadya, Sindhoora Tilakanchita |
Uma, Shailendrat anaya, Gauri, Gandharva Sevita || 126 ||

Vishwagarbha, Swarnagarbha, Avarada Vagadhishwari |
Dhyanagamya, Aparichchhedya, Jnanada, Jnanavigraha || 127 ||

Sarvavedanta Samvedya, Satyananda Swaroopini |
Lopamudrarchita, Leelaklupta Brahmanda Mandala || 128 ||

Adrishya, Drishyarahita, Vijnatri, Vedyavarjita |
Yogini, Yogada, Yogya, Yogananda, Yugandhara || 129 ||

Ichchashakti Jnanashakti Kriyashakti Swaroopini |
Sarvadhara, Supratishtha, Sadasad Roopadharini || 130 ||

Ashtamurti, Rajajaitri, Lokayatra Vidhayini |
Ekakini, Bhoomaroopa, Nirdvaita, Dvaitavarjita || 131 ||

Annada, Vasuda, Vruddha, Brahmatmaikya Swaroopini |
Bruhati, Brahmani, Brahmi, Brahmananda, Balipriya || 132 ||

Bhasharoopa, Bruhatsena, Bhavabhava Vivarjita |
Sukharadhya, Shubhakari, Shobhana Sulabhagatih || 133 ||

Rajarajeshwari, Rajyadayini, Rajyavallabha |
Rajatkrupa, Rajapeetha Niveshita Nijashritah || 134 ||

Rajyalakshmih, Koshanatha, Chaturanga Baleshwari |
Samrajyadayini, Satyasandha, Sag aramekhala || 135 ||

Deekshita, Daityashamani, Sarvaloka Vashankari |
Sarvarthadatri, Savitri, Sachchidananda Roopini || 136 ||

Deshakala Aparichchhinna, Sarvaga, Sarvamohini |
Saraswati, Shastramayi, Guhamba, Guhyarupini || 137 ||

Sarvopadhi Vinirmukta, Sadashiva Pativrata |
Sampradayeshwari, Sadhvi, Gurumandala Roopini || 138 ||

Kulotteerna, Bhagaradhya, Maya, Madhumati, Mahee |
Ganamba, Guhyakaradhya, Komalangi, Gurupriya || 139 ||

Swatantra, Sarvatan treshi, Dakshinamurti Roopini |
Sanakadi Samaradhya, Shivajnana Pradayini || 140 ||

Chitkala, Anandak alika, Premaroopa, Priyamkari |
Namaparayana Preeta, Nandividya, Nateshwari || 141 ||

Mithya Jagadadhishthana, Muktida, Muktirupini |
Lasyapriya, Layakari, Lajja, Rambhadi Vandita || 142 ||

Bhavadava Sudhavrushtih, Paparanya Davanala |
Daurbhagya Toola Vatoola, Jaradhwanta Raviprabha || 143 ||

Bhagyabdhichandrika, Bhaktachittakeki Ghanaghana |
Rogaparvata Dambholi, Mrityudaru Kutharika || 144 ||

Maheshwari, Mahakali, Mahagrasa, Mahashana |
Aparna, Chandika, Chandamunda Asura Nishoodini || 145 ||

Ksharaksharatmika, Sarvalokeshi, Vishwadharini |
Trivargadatri, Subhaga, Tryambaka, Trigunatmika || 146 ||

Swargapavargada, Shuddha, Japapushpa Nibhakrutih |
Ojovati, Dyutidhara, Yajnarupa, Priyavrata || 147 ||

Duraradhya, Duradarsha, Patali Kusumapriya |
Mahati, Merunilaya, Mandara Kusumapriya || 148 ||

Veeraradhya, Viradroopa, Viraja, Vishwatomukhi |
Pratyagroopa, Parakasha, Pranada, Pranaroopini || 149 ||

Martanda Bhairavaradhya, Mantrini Nyastarajyadhooh |
Tripureshi, Jayatsena, Nistraigunya, Parapara || 150 ||

Satyajnana Anandarupa, Samar asya Parayana |
Kapardini, Kalamala, Kamadhuk, Kamarupini || 151 ||

Kalanidhih, Kavyakala, Rasajna, Rasashevadhih |
Pushta, Puratana, Poojya, Pushkara, Pushkarekshana || 152 ||

Paramjyotih, Parandhama, Param anuh, Paratpara |
Pashahasta, Pashahantri, Param mantra Vibhedini || 153 ||

Moorta, Amoorta, Anityatrupta, Muni Manasa Hamsika |
Satyavrata, Satyaroopa, Sarv antaryamini, Sati || 154 ||

Brahmani, Brahmajanani, Bahuroopa, Budharchita |
Prasavitri, Prachanda Ajna, Pratishtha, Prakatakrutih || 155 ||

Praneshwari, Pranadatri, Panchashat Peetharoopini |
Vishrunkhala, Viviktastha, Veeramata, Viyatprasuh || 156 ||

Mukunda, Mukti Nilaya, Moolavigraha Roopini |
Bhavajna, Bhavaroghni, Bhavachakra Pravartini || 157 ||

Chhandassara, Shastr asara, Mantrasara, Talodari |
Udarakeerti, Uddamavaibhava, Varnaroopini || 158 ||

Janmamrityu Jaratapta Jana Vishranti Dayini |
Sarvopanishad Udgushta, Shantyatita Kalatmika || 159 ||

Gambheera, Gaganantastha, Garvita, Ganalolupa |
Kalpanarahita, Kashtha, Kanta, Kantardha Vigraha || 160 ||

Karyakarana Nirmukta, Kamakeli Tarangita |
Kanat Kanaka Tatanka, Leelavigraha Dharini || 161 ||

Ajakshaya Vinirmukta, Mugdha, Kshipraprasadini |
Antarmukha Samaradhya, Bahirmukha Sudurlabha || 162 ||

Trayi, Trivarga Nilaya, Tristha, Tripuramalini |
Niramaya, Nir alamba, Swatmarama, Sudhasrutih || 163 ||

Samsarapanka Nimagna Samuddharana Pandita |
Yajnapriya, Yajnakartri, Yajamana Swaroopini || 164 ||

Dharmadhara, Dhanadhyaksha, Dhanadhanya Vivardhini |
Viprapriya, Vipraroopa, Vishwabhramana Karini || 165 ||

Vishwagrasa, Vidrumabha, Vaishnavi, Vishnuroopini |
Ayonih, Yoninilaya, Kootastha, Kularoopini || 166 ||

Veeragoshthipriya, Veera, Naishkarmya, Nadarupini |
Vijnana Kalana, Kalya, Vidagdha, Baindavasana || 167 ||

Tattvadhika, Tattvamayi, Tattvamartha Swaroopini |
Samaganapriya, Soumya, Sadashiva Kutumbini || 168 ||

Savyapasavya Margastha, Sarvapadvi Nivarini |
Swastha, Swabhavamadhura, Dheera, Dheera Samarchita || 169 ||

Chaitanyarghya Samaradhya, Chaitanya Kusumapriya |
Sadodita, Sadatushta, Tarunaditya Patala || 170 ||

Dakshina, Dakshinaradhya, Darasmera Mukhambuja |
Kaulini, Kevala, Anarghya, Kaivalya Padadayini || 171 ||

Stotrapriya, Stutimati, Shrutisamstuta Vaibhava |
Manaswini, Manavati, Maheshi, Mangalakrutih || 172 ||

Vishwamata, Jagaddhatri, Vishalakshi, Viragini |
Pragalbha, Paramodara, Paramoda, Manomayi || 173 ||

Vyomakeshi, Viman astha, Vajrini, Vamakeshwari |
Panchayajnapriya, Panchapreta Manchadhishayini || 174 ||

Panchami, Panchabhuteshi, Pancha Sankhyopacharini |
Shashwati, Shashwataishwarya, Sharmada, Shambhumohini || 175 ||

Dhara, Dharasuta, Dhanya, Dharmini, Dharmavardhini |
Lokatita, Gunatita, Sarvatita, Shamatmika || 176 ||

Bandhooka Kusuma Prakhya, Bala, Leelavinodini |
Sumangali, Sukhakari, Suveshadhya, Suvasini || 177 ||

Suv asinyarchanaprita, Shobhana, Shuddhamanasa |
Bindu Tarpana Santushta, Poorvaja, Tripurambika || 178 ||

Dashamudra Samaradhya, Tripura Srivashankari |
Jnanamudra, Jnanagamya, Jnanajney a Swaroopini || 179 ||

Yonimudra, Trikhandeshi, Trigunamba, Trikonaga |
Anaghadbhuta Charitra, Vanchitartha Pradayini || 180 ||

Abhyasatishaya Jnata, Shadadhwatita Roopini |
Avyaja Karunamoorti, Ajnanadhwanta Deepika || 181 ||

Abalagopa Vidita, Sarvanullanghya Shasana |
Sri Chakrarajanilaya, Srimat Tripura Sundari || 182 ||

Sri Shiva, Shivashaktyaikya Swaroopini, Lalitambika |
Evam Sri Lalitadevya Namnam Sahasrakam Jaguh || 183 ||

Iti Sri Brahmandapurane, Uttarakhande, Sri Hayagrivagastya Samvade,
Sri Lalita Rahasyanama Sahasra Stotra Kathanam Nama Dviteeyo'dhyayah ||

Sindhooraruna Vigraham Trinayanam Manikya Maulisphurat-
Taranayaka Shekharam Smitamukheem Aapeena Vakshoruham |
Panibhyam Alipoorna Ratna Chashakam Raktotpalam Bibhrateem
Soumyam Ratnaghatastha Rakta Charanam Dhyayet Paramambikam ||`,audio:`/bakthimargam/audio/lalitha.mp3`},{id:`kanakadhara-stotram`,teluguTitle:`కనకధారా స్తోత్రం`,teluguContent:`వందే వందారు మందారమిందిరానందకందలమ్ ।
అమందానందసందోహ బంధురం సింధురాననమ్ ॥

అంగం హరేః పులకభూషణమాశ్రయంతీ
భృంగాంగనేవ ముకుళాభరణం తమాలమ్ ।
అంగీకృతాఖిలవిభూతిరపాంగలీలా
మాంగళ్యదాస్తు మమ మంగళదేవతాయాః ॥ 1 ॥

ముగ్ధా ముహుర్విదధతీ వదనే మురారేః
ప్రేమత్రపాప్రణిహితాని గతాగతాని ।
మాలా దృశోర్మధుకరీవ మహోత్పలే యా
సా మే శ్రియం దిశతు సాగరసంభవాయాః ॥ 2 ॥

ఆమీలితాక్షమధిగమ్య ముదా ముకుందం-
ఆనందకందమనిమేషమనంగతంత్రమ్ ।
ఆకేకరస్థితకనీనికపక్ష్మనేత్రం
భూత్యై భవేన్మమ భుజంగశయాంగనాయాః ॥ 3 ॥

బాహ్వంతరే మధుజితః శ్రితకౌస్తుభే యా
హారావళీవ హరినీలమయీ విభాతి ।
కామప్రదా భగవతోఽపి కటాక్షమాలా
కల్యాణమావహతు మే కమలాలయాయాః ॥ 4 ॥

కాలాంబుదాళిలలితోరసి కైటభారేః
ధారాధరే స్ఫురతి యా తటిదంగనేవ ।
మాతుస్సమస్తజగతాం మహనీయమూర్తిః
భద్రాణి మే దిశతు భార్గవనందనాయాః ॥ 5 ॥

ప్రాప్తం పదం ప్రథమతః ఖలు యత్ప్రభావాత్
మాంగళ్యభాజి మధుమాథిని మన్మథేన ।
మయ్యాపతేత్తదిహ మంథరమీక్షణార్ధం
మందాలసం చ మకరాలయకన్యకాయాః ॥ 6 ॥

విశ్వామరేంద్రపదవిభ్రమదానదక్షం
ఆనందహేతురధికం మురవిద్విషోఽపి ।
ఈషన్నిషీదతు మయి క్షణమీక్షణార్థం [క్షణమీక్షణార్ధం]
ఇందీవరోదరసహోదరమిందిరాయాః ॥ 7 ॥

ఇష్టా విశిష్టమతయోఽపి యయా దయార్ద్ర
దృష్ట్యా త్రివిష్టపపదం సులభం లభంతే ।
దృష్టిః ప్రహృష్టకమలోదరదీప్తి-రిష్టాం
పుష్టిం కృషీష్ట మమ పుష్కరవిష్టరాయాః ॥ 8 ॥

దద్యాద్దయానుపవనో ద్రవిణాంబుధారా-
మస్మి-న్నకించన విహంగశిశౌ విషణ్ణే ।
దుష్కర్మఘర్మమపనీయ చిరాయ దూరం
నారాయణప్రణయినీనయనాంబువాహః ॥ 9 ॥

గీర్దేవతేతి గరుడధ్వజసుందరీతి
శాకంభరీతి శశిశేఖరవల్లభేతి ।
సృష్టిస్థితిప్రళయకేలిషు సంస్థితాయై
తస్యై నమస్త్రిభువనైకగురోస్తరుణ్యై ॥ 10 ॥

శ్రుత్యై నమోఽస్తు శుభకర్మఫలప్రసూత్యై
రత్యై నమోఽస్తు రమణీయగుణార్ణవాయై ।
శక్త్యై నమోఽస్తు శతపత్రనికేతనాయై
పుష్ట్యై నమోఽస్తు పురుషోత్తమవల్లభాయై ॥ 11 ॥

నమోఽస్తు నాళీకనిభాననాయై
నమోఽస్తు దుగ్ధోదధిజన్మభూమ్యై ।
నమోఽస్తు సోమామృతసోదరాయై
నమోఽస్తు నారాయణవల్లభాయై ॥ 12 ॥

నమోఽస్తు హేమాంబుజపీఠికాయై
నమోఽస్తు భూమండలనాయికాయై ।
నమోఽస్తు దేవాదిదయాపరాయై
నమోఽస్తు శారంగాయుధవల్లభాయై ॥ 13 ॥

నమోఽస్తు దేవ్యై భృగునందనాయై
నమోఽస్తు విష్ణోరురసిస్థితాయై ।
నమోఽస్తు లక్ష్మ్యై కమలాలయాయై
నమోఽస్తు దామోదరవల్లభాయై ॥ 14 ॥

నమోఽస్తు కాంత్యై కమలేక్షణాయై
నమోఽస్తు భూత్యై భువనప్రసూత్యై ।
నమోఽస్తు దేవాదిభిరర్చితాయై
నమోఽస్తు నందాత్మజవల్లభాయై ॥ 15 ॥

సంపత్కరాణి సకలేంద్రియనందనాని
సామ్రాజ్యదానవిభవాని సరోరుహాక్షి ।
త్వద్వందనాని దురితోద్ధరణోద్యతాని
మామేవ మాతరనిశం కలయంతు మాన్యే ॥ 16 ॥

యత్కటాక్షసముపాసనావిధిః
సేవకస్య సకలార్థసంపదః ।
సంతనోతి వచనాంగమానసైః
త్వాం మురారిహృదయేశ్వరీం భజే ॥ 17 ॥

సరసిజనిలయే సరోజహస్తే [సరసిజనయనే]
ధవళతమాంశుకగంధమాల్యశోభే ।
భగవతి హరివల్లభే మనోజ్ఞే
త్రిభువనభూతికరి ప్రసీద మహ్యమ్ ॥ 18 ॥

దిగ్ఘస్తిభిః కనకకుంభముఖావసృష్ట
స్వర్వాహినీవిమలచారుజలప్లుతాంగీమ్ ।
ప్రాతర్నమామి జగతాం జననీమశేష
లోకాధినాథ-గృహిణీం-అమృతాబ్ధిపుత్రీమ్ ॥ 19 ॥

కమలే కమలాక్షవల్లభే త్వం
కరుణాపూరతరంగితైరపాంగైః ।
అవలోకయ మామకించనానాం
ప్రథమం పాత్రమకృత్రిమం దయాయాః ॥ 20 ॥

స్తువంతి యే స్తుతిభిరమూభిరన్వహం
త్రయీమయీం త్రిభువనమాతరం రమామ్ ।
గుణాధికా గురుతర-భాగ్య-భాగినో [భాగినః]
భవంతి తే భువి బుధభావితాశయాః ॥ 21 ॥

సువర్ణధారాస్తోత్రం యచ్ఛంకరాచార్య నిర్మితమ్ ।
త్రిసంధ్యం యః పఠేన్నిత్యం స కుబేరసమో భవేత్ ॥

ఇతి శ్రీమత్పరమహంసపరివ్రాజకాచార్యస్య 
శ్రీగోవిందభగవత్పూజ్యపాదశిష్యస్య శ్రీమచ్ఛంకరభగవతః 
కృతౌ కనకధారాస్తోత్రం సంపూర్ణమ్ ।`,englishTitle:`Kanakadhara Stotram`,englishContent:`Vande Vandaru Mandaram Indirananda Kandalam |
Amandananda Sandoha Bandhuram Sindhurananam ||

Angam Hareh Pulakabhooshanam Ashrayantee
Bhrunganganeva Mukulabharanam Tamalam |
Angeekrutakhila Vibhootir Apanga Leela
Mangalya Dastu Mama Mangala Devatayah || 1 ||

Mugdha Muhur Vidadhatee Vadane Murareh
Prema Trapa Pranihitani Gatagatani |
Mala Drushor Madhukareeva Mahotpa le Ya
Sa Me Shriyam Dishatu Sagara Sambhavayah || 2 ||

Ameel itaksham Adhigamya Muda Mukundam
Ananda Kandam Anim esham Ananga Tantram |
Aakekara Sthita Kaneenika Pakshma Netram
Bhootyai Bhaven Mama Bhujanga Shayang anayah || 3 ||

Bahvantare Madhujitah Shrita Kaustubhe Ya
Haravaleeva Harineelamayi Vibhati |
Kamaprada Bhagavato'pi Kataksha Mala
Kalyanam Avahatu Me Kamalalayayah || 4 ||

Kalambudali Lalitorasi Kaitabharer
Dharadhare Sphurati Ya Tadidanganeva |
Matus Samasta Jagatam Mahaneeya Moortih
Bhadrani Me Dishatu Bhargava Nandanayah || 5 ||

Praptam Padam Prathamatah Khalu Yat Prabhavat
Mangalya Bhaji Madhumathini Manmathena |
Mayyapatet Tad Iha Mantharam Ikshanardham
Mandalasam Cha Makaralaya Kanyakayah || 6 ||

Vishwam arendra Pada Vibhrama Dana Daksham
Ananda Hetur Adhikam Muravidvisho'pi |
Ishannishidatu Mayi Kshanam Ikshanartham
Indeevarodara Sahodaram Indiray ah || 7 ||

Ishta Vishishta Matayo'pi Yaya Dayardra
Drishtya Trivishtapa Padam Sulabham Labhante |
Drishtih Prahrushta Kamalodara Deeptir Ishtam
Pushtim Krusheeshta Mama Pushkara Vishtarayah || 8 ||

Dadyad Dayanupavano Dravinambu Dhara
Masminn Akinchana Vihanga Shishau Vishanne |
Dushkarma Gharmam Apaneeya Chiraya Dooram
Narayana Pranayinee Nayanambu Vahah || 9 ||

Geer Devateti Garudadhwaja Sundareeti
Shakambhareeti Shashishekharavallabheti |
Srushti Sthiti Pralaya Kelishu Samsth itayai
Tasyai Namah Tribhuvanaika Guroh Tarunyai || 10 ||

Shrutyai Namo'stu Shubhakarma Phala Prasootyai
Ratyai Namo'stu Ramaneeya Gunarnavayai |
Shaktyai Namo'stu Shatapatra Niketanayai
Pushtyai Namo'stu Purushottama Vallabhayai || 11 ||

Namo'stu Naleeka Nibhananayai
Namo'stu Dugdhodadhi Janmabhoomyai |
Namo'stu Somamruta Sodarayai
Namo'stu Narayana Vallabhayai || 12 ||

Namo'stu Hemambuja Peethikayai
Namo'stu Bhumandala Nayikayai |
Namo'stu Devadidayaparayai
Namo'stu Sharngayudha Vallabhayai || 13 ||

Namo'stu Devyai Bhrugu Nandanayai
Namo'stu Vishnor Urasi Sthitayai |
Namo'stu Lakshmyai Kamalalayayai
Namo'stu Damodara Vallabhayai || 14 ||

Namo'stu Kantyai Kamalekshanayai
Namo'stu Bhootyai Bhuvana Prasootyai |
Namo'stu Devadibhir Architayai
Namo'stu Nandatmaja Vallabhayai || 15 ||

Sampatkarani Sakalendriya Nandanani
Samrajya Dana Vibhavani Saroruhakshi |
Tvad Vand anani Duritoddharanodyatani
Mameva Matar Anisham Kalayantu M anye || 16 ||

Yat Kataksha Samupasana Vidhih
Sevakasya Sakalartha Sampadah |
Santanoti Vachananga Manasaih
Tvam Murari Hridayeshwareem Bhaje || 17 ||

Sarasija Nilaye Sar oja Haste
Dhavalatam Amshuka Gandha Malya Shobhe |
Bhagavati Hari Vallabhe Manojne
Tribhuvana Bhootikari Praseeda Mahyam || 18 ||

Digghastibhih Kanaka Kumbha Mukhavasrushta
Svarvahini Vimala Charu Jala Plutangim |
Pratar Namami Jagatam Jananim Ashesha
Lokadhinatha Gruhinim Amrutabdhi Putreem || 19 ||

Kamale Kamalaksha Vallabhe Tvam
Karunapoora Tarangitair Apangaih |
Avalokaya Mam Akinch ananam
Prathamam Patram Akrutrimam Dayayah || 20 ||

Stuvanti Ye Stutibhir Amoobhir Anvaham
Trayimayeem Tribhuvana Mataram Ramam |
Gunadhika Gurutara Bhagya Bhaginah
Bhavanti Te Bhuvi Budha Bhavita Ashayah || 21 ||

Suvarnadhara Stotram Yach Shankaracharya Nirm itam |
Trisandhyam Yah Pathen Nityam Sa Kubera Samo Bhavet ||

Iti Srimat Paramahamsa Parivrajakacharyasya
Sri Govinda Bhagavat Poojyapada Shishyasya
Srimachchankara Bhagavatah Krutau
Kanakadhara Stotram Sampoornam ||`,audio:`/bakthimargam/audio/kanakadhara.mp3`},{id:`varahi-kavacham`,teluguTitle:`వారాహీ కవచం`,teluguContent:`అస్య శ్రీవారాహీకవచస్య త్రిలోచన ఋషిః, 
    అనుష్టుప్ ఛందః, శ్రీవారాహీ దేవతా, 
    ఓం బీజం, గ్లౌం శక్తిః, స్వాహేతి కీలకం, 
    మమ సర్వశత్రునాశనార్థే జపే వినియోగః ॥

ధ్యానమ్ ।
ధ్యాత్వేంద్రనీలవర్ణాభాం చంద్రసూర్యాగ్నిలోచనామ్ ।
విధివిష్ణుహరేంద్రాది మాతృభైరవసేవితామ్ ॥ 1 ॥

జ్వలన్మణిగణప్రోక్తమకుటామావిలంబితామ్ ।
అస్త్రశస్త్రాణి సర్వాణి తత్తత్కార్యోచితాని చ ॥ 2 ॥

ఏతైః సమస్తైర్వివిధం బిభ్రతీం ముసలం హలమ్ ।
పాత్వా హింస్రాన్ హి కవచం భుక్తిముక్తిఫలప్రదమ్ ॥ 3 ॥

పఠేత్త్రిసంధ్యం రక్షార్థం ఘోరశత్రునివృత్తిదమ్ ।
వార్తాలీ మే శిరః పాతు ఘోరాహీ ఫాలముత్తమమ్ ॥ 4 ॥

నేత్రే వరాహవదనా పాతు కర్ణౌ తథాంజనీ ।
ఘ్రాణం మే రుంధినీ పాతు ముఖం మే పాతు జంభినీ ॥ 5 ॥

పాతు మే మోహినీ జిహ్వాం స్తంభినీ కంఠమాదరాత్ ।
స్కంధౌ మే పంచమీ పాతు భుజౌ మహిషవాహనా ॥ 6 ॥

సింహారూఢా కరౌ పాతు కుచౌ కృష్ణమృగాంచితా ।
నాభిం చ శంఖినీ పాతు పృష్ఠదేశే తు చక్రిణి ॥ 7 ॥

ఖడ్గం పాతు చ కట్యాం మే మేఢ్రం పాతు చ ఖేదినీ ।
గుదం మే క్రోధినీ పాతు జఘనం స్తంభినీ తథా ॥ 8 ॥

చండోచ్చండశ్చోరుయుగ్మం జానునీ శత్రుమర్దినీ ।
జంఘాద్వయం భద్రకాళీ మహాకాళీ చ గుల్ఫయోః ॥ 9 ॥

పాదాద్యంగుళిపర్యంతం పాతు చోన్మత్తభైరవీ ।
సర్వాంగం మే సదా పాతు కాలసంకర్షణీ తథా ॥ 10 ॥

యుక్తాయుక్తస్థితం నిత్యం సర్వపాపాత్ప్రముచ్యతే ।
సర్వే సమర్థ్య సంయుక్తం భక్తరక్షణతత్పరమ్ ॥ 11 ॥

సమస్తదేవతా సర్వం సవ్యం విష్ణోః పురార్ధనే ।
సర్వశత్రువినాశాయ శూలినా నిర్మితం పురా ॥ 12 ॥

సర్వభక్తజనాశ్రిత్య సర్వవిద్వేషసంహతిః ।
వారాహీ కవచం నిత్యం త్రిసంధ్యం యః పఠేన్నరః ॥ 13 ॥

తథా విధం భూతగణా న స్పృశంతి కదాచన ।
ఆపదః శత్రుచోరాది గ్రహదోషాశ్చ సంభవాః ॥ 14 ॥

మాతా పుత్రం యథా వత్సం ధేనుః పక్ష్మేవ లోచనమ్ ।
తథాంగమేవ వారాహీ రక్షా రక్షాతి సర్వదా ॥ 15 ॥

ఇతి శ్రీరుద్రయామలతంత్రే శ్రీ వారాహీ కవచమ్ ॥`,englishTitle:`Varahi Kavacham`,englishContent:`Asya Sri Varahi Kavachasyа Trilochana Rishih,
Anushtup Chhandah, Sri Varahi Devata,
Om Beejam, Glaum Shaktih, Swaha Iti Keelakam,
Mama Sarva Shatru Nashanarthe Jape Viniyogah ॥

Dhyanam ।
Dhyatvendraneela Varnabham Chandra Suryagni Lochanam ।
Vidhi Vishnu Harendr adi Matru Bhairava Sevitam ॥ 1 ॥

Jvalan Mani Gana Prokta Makutam Avilambitam ।
Astra Shastrani Sarvani Tattat Karyochitani Cha ॥ 2 ॥

Etaih Samastair Vividh am Bibhrateem Musalam Halam ।
Patva Himsran Hi Kavacham Bhukti Mukti Phalapradam ॥ 3 ॥

Pathet Trisandhyam Rakshartham Ghora Shatru Nivrittidam ।
Vartali Me Shirah Patu Ghorahi Phalam Uttamam ॥ 4 ॥

Netre Varaha Vadana Patu Karnau Tathanjani ।
Ghranam Me Rundhini Patu Mukham Me Patu Jambhini ॥ 5 ॥

Patu Me Mohini Jihvam Stambhini Kantham Adarat ।
Skandhau Me Panchami Patu Bhujau Mahisha Vahana ॥ 6 ॥

Simharudha Karau Patu Kuchau Krishna Mriganchita ।
Nabhim Cha Shankhini Patu Prishtha Deshe Tu Chakrini ॥ 7 ॥

Khadgam Patu Cha Katyam Me Medhram Patu Cha Khedini ।
Gudam Me Krodhini Patu Jaghanam Stambhini Tatha ॥ 8 ॥

Chandocchandash Choruyugmam Januni Shatru Mardini ।
Jangha Dvayam Bhadrakali Mahakali Cha Gulphayoh ॥ 9 ॥

Padadyanguli Paryantam Patu Chonmatta Bhairavi ।
Sarvangam Me Sada Patu Kala Sankarshini Tatha ॥ 10 ॥

Yuktayukta Sthitam Nityam Sarva Papat Pramuchyate ।
Sarve Samarthya Samyuktam Bhakta Rakshana Tatparam ॥ 11 ॥

Samasta Devata Sarvam Savyam Vishnoh Purardhane ।
Sarva Shatru Vinashaya Shoolina Nirm itam Pura ॥ 12 ॥

Sarva Bhakta Janashritya Sarva Vidvesha Samhatih ।
Varahi Kavacham Nityam Trisandhyam Yah Pathen Narah ॥ 13 ॥

Tatha Vidham Bhuta Gana Na Sprishanti Kadachana ।
Apadah Shatru Choradi Graha Doshash Cha Sambhavah ॥ 14 ॥

Mata Putram Yatha Vatsam Dhen uh Pakshm eva Lochanam ।
Tathangam Eva Varahi Raksha Rakshati Sarvada ॥ 15 ॥

Iti Sri Rudrayamale Tantre Sri Varahi Kavacham ॥`,audio:`/bakthimargam/audio/varahikavacham.mp3`},{id:`shani-stotram`,teluguTitle:`శని స్తోత్రం`,teluguContent:`నమః కృష్ణాయ నీలాయ శిఖిఖండనిభాయ చ ।
నమో నీలమధూకాయ నీలోత్పలనిభాయ చ ॥ 1 ॥

నమో నిర్మాంసదేహాయ దీర్ఘశ్రుతిజటాయ చ ।
నమో విశాలనేత్రాయ శుష్కోదర భయానక ॥ 2 ॥

నమః పౌరుషగాత్రాయ స్థూలరోమాయ తే నమః ।
నమో నిత్యం క్షుధార్తాయ నిత్యతృప్తాయ తే నమః ॥ 3 ॥

నమో ఘోరాయ రౌద్రాయ భీషణాయ కరాళినే ।
నమో దీర్ఘాయ శుష్కాయ కాలదంష్ట్ర నమోఽస్తు తే ॥ 4 ॥

నమస్తే ఘోరరూపాయ దుర్నిరీక్ష్యాయ తే నమః ।
నమస్తే సర్వభక్షాయ వలీముఖ నమోఽస్తు తే ॥ 5 ॥

సూర్యపుత్త్ర నమస్తేఽస్తు భాస్వరోభయదాయినే ।
అధోదృష్టే నమస్తేఽస్తు సంవర్తక నమోఽస్తు తే ॥ 6 ॥

నమో మందగతే తుభ్యం నిష్ప్రభాయ నమోనమః ।
తపసా జ్ఞానదేహాయ నిత్యయోగరతాయ చ ॥ 7 ॥

జ్ఞానచక్షుర్నమస్తేఽస్తు కాశ్యపాత్మజసూనవే ।
తుష్టో దదాసి రాజ్యం త్వం క్రుద్ధో హరసి తత్‍ క్షణాత్ ॥ 8 ॥

దేవాసురమనుష్యాశ్చ సిద్ధవిద్యాధరోరగాః ।
త్వయావలోకితాస్సౌరే దైన్యమాశువ్రజంతితే ॥ 9 ॥

బ్రహ్మా శక్రోయమశ్చైవ మునయః సప్తతారకాః ।
రాజ్యభ్రష్టాః పతంతీహ తవ దృష్ట్యాఽవలోకితః ॥ 10 ॥

త్వయాఽవలోకితాస్తేఽపి నాశం యాంతి సమూలతః ।
ప్రసాదం కురు మే సౌరే ప్రణత్వాహిత్వమర్థితః ॥ 11 ॥`,englishTitle:`Shani Stotram`,englishContent:`Namah Krishnaya Neelaya Shikhi Khandanibhaya Cha ।
Namo Neela Madhukaya Neelotpala Nibhaya Cha ॥ 1 ॥

Namo Nirmamsa Dehaya Deergha Shruti Jataya Cha ।
Namo Vishala Netraya Shushkodara Bhayanaka ॥ 2 ॥

Namah Paurusha Gatraya Sthoola Romaya Te Namah ।
Namo Nityam Kshudhartaya Nitya Truptaya Te Namah ॥ 3 ॥

Namo Ghoraya Raudraya Bhishanaya Karaline ।
Namo Deerghaya Shushkaya Kala Damshtra Namo'stu Te ॥ 4 ॥

Namaste Ghora Roopaya Durnireekshyaya Te Namah ।
Namaste Sarva Bhakshaya Valeemukha Namo'stu Te ॥ 5 ॥

Soorya Putra Namaste'stu Bhaswaro Bhaya Dayine ।
Adhodrishte Namaste'stu Samvartaka Namo'stu Te ॥ 6 ॥

Namo Manda Gate Tubhyam Nishprabhaya Namo Namah ।
Tapasa Jnana Dehaya Nitya Yoga Rataya Cha ॥ 7 ॥

Jnana Chakshur Namaste'stu Kashyapatmaja Soonave ।
Tushto Dadasi Rajyam Tvam Kruddho Harasi Tat Kshanat ॥ 8 ॥

Devasura Manushyashcha Siddha Vidyadhoragah ।
Tvaya Avalokitassoure Dainyam Ashu Vrajanti Te ॥ 9 ॥

Brahma Shakro Yamashchaiva Munayah Sapta Tarakah ।
Rajya Bhrashtah Patantiha Tava Drishtya Avalokitah ॥ 10 ॥

Tvaya Avalokitaste'pi Nasham Yanti Samoolatah ।
Prasadam Kuru Me Soure Pranatva Ahi Tvam Arthitah ॥ 11 ॥`,audio:`/bakthimargam/audio/shani_stotram.mp3`},{id:`makuta-dharana`,teluguTitle:`మకుట ధారణ సర్గ పారాయణం`,teluguContent:`బ్రహ్మణా నిర్మితం పూర్వం కిరీటం రత్నశోభితమ్ |
అభిషిక్తః పురా యేన మనుస్తం దీప్తతేజసమ్ || 1 ||

తస్యాన్వవాయే రాజానః క్రమాద్యేనాభిషేచితాః |
సభాయాం హేమక్లుప్తాయాం శోభితాయాం మహాధనైః || 2 ||

రత్నైర్నానావిధైశ్చైవ చిత్రితాయాం సుశోభనైః |
నానారత్నమయే పీఠే కల్పయిత్వా యథావిధి || 3 ||

కిరీటేన తతః పశ్చాద్వసిష్ఠేన మహాత్మనా |
ఋత్విగ్భిర్భూషణైశ్చైవ సమయోక్ష్యత రాఘవః || 4 ||`,englishTitle:`Makuta Dharana Sarga Parayanam`,englishContent:`Brahmana Nirmitam Poorvam Kireetam Ratna Shobhitam ।
Abhishiktah Pura Yena Manum Tam Deepta Tejasam ॥ 1 ॥

Tasyanvavaye Rajanah Kramad Yenabhishechitah ।
Sabhayam Hema Klruptayam Shobhitayam Maha Dhanaih ॥ 2 ॥

Ratnair Nana Vidhaiś Chaiva Chitritayam Su Shobhanaih ।
Nana Ratna Maye Peethe Kalpayitva Yathavidhi ॥ 3 ॥

Kireetena Tatah Pashchad Vasishtena Mahatmana ।
Ritvigbhir Bhooshanaiś Chaiva Samayokshyata Raghavah ॥ 4 ॥`,audio:`/bakthimargam/audio/makuta_dharana.mp3`},{id:`laxmi-ashtotram`,teluguTitle:`శ్రీ మహా లక్ష్మీ అష్టోత్తర శత నామావళి`,teluguContent:`ఓం ప్రకృత్యై నమః
ఓం వికృత్యై నమః
ఓం విద్యాయై నమః
ఓం సర్వభూత హితప్రదాయై నమః
ఓం శ్రద్ధాయై నమః
ఓం విభూత్యై నమః
ఓం సురభ్యై నమః
ఓం పరమాత్మికాయై నమః
ఓం వాచే నమః
ఓం పద్మాలయాయై నమః (10)

ఓం పద్మాయై నమః
ఓం శుచయే నమః
ఓం స్వాహాయై నమః
ఓం స్వధాయై నమః
ఓం సుధాయై నమః
ఓం ధన్యాయై నమః
ఓం హిరణ్మయ్యై నమః
ఓం లక్ష్మ్యై నమః
ఓం నిత్యపుష్టాయై నమః
ఓం విభావర్యై నమః (20)

ఓం అదిత్యై నమః
ఓం దిత్యై నమః
ఓం దీప్తాయై నమః [దీపాయై నమః]
ఓం వసుధాయై నమః
ఓం వసుధారిణ్యై నమః
ఓం కమలాయై నమః
ఓం కాంతాయై నమః
ఓం కామాక్ష్యై నమః
ఓం క్షీరోదసంభవాయై నమః
ఓం అనుగ్రహపరాయై నమః (30)

ఓం బుద్ధయే నమః
ఓం అనఘాయై నమః
ఓం హరివల్లభాయై నమః
ఓం అశోకాయై నమః
ఓం అమృతాయై నమః
ఓం దీప్తాయై నమః [దీపాయై నమః]
ఓం లోకశోక వినాశిన్యై నమః
ఓం ధర్మనిలయాయై నమః
ఓం కరుణాయై నమః
ఓం లోకమాత్రే నమః (40)

ఓం పద్మప్రియాయై నమః
ఓం పద్మహస్తాయై నమః
ఓం పద్మాక్ష్యై నమః
ఓం పద్మసుందర్యై నమః
ఓం పద్మోద్భవాయై నమః
ఓం పద్మముఖ్యై నమః
ఓం పద్మనాభప్రియాయై నమః
ఓం రమాయై నమః
ఓం పద్మమాలాధరాయై నమః
ఓం దేవ్యై నమః (50)

ఓం పద్మిన్యై నమః
ఓం పద్మగంధిన్యై నమః
ఓం పుణ్యగంధాయై నమః
ఓం సుప్రసన్నాయై నమః
ఓం ప్రసాదాభిముఖ్యై నమః
ఓం ప్రభాయై నమః
ఓం చంద్రవదనాయై నమః
ఓం చంద్రాయై నమః
ఓం చంద్రసహోదర్యై నమః
ఓం చతుర్భుజాయై నమః (60)

ఓం చంద్రరూపాయై నమః
ఓం ఇందిరాయై నమః
ఓం ఇందుశీతలాయై నమః
ఓం ఆహ్లాదజనన్యై నమః
ఓం పుష్ట్యై నమః
ఓం శివాయై నమః
ఓం శివకర్యై నమః
ఓం సత్యై నమః
ఓం విమలాయై నమః
ఓం విశ్వజనన్యై నమః (70)

ఓం తుష్టయే నమః
ఓం దారిద్ర్యనాశిన్యై నమః
ఓం ప్రీతిపుష్కరిణ్యై నమః
ఓం శాంతాయై నమః
ఓం శుక్లమాల్యాంబరాయై నమః
ఓం శ్రియై నమః
ఓం భాస్కర్యై నమః
ఓం బిల్వనిలయాయై నమః
ఓం వరారోహాయై నమః
ఓం యశస్విన్యై నమః (80)

ఓం వసుంధరాయై నమః
ఓం ఉదారాంగాయై నమః
ఓం హరిణ్యై నమః
ఓం హేమమాలిన్యై నమః
ఓం ధనధాన్య కర్యై నమః
ఓం సిద్ధయే నమః
ఓం స్త్రైణసౌమ్యాయై [సదాసౌమ్యాయై] నమః
ఓం శుభప్రదాయై నమః
ఓం నృపవేశ్మగతాయై నమః
ఓం నందాయై నమః (90)

ఓం వరలక్ష్మ్యై నమః
ఓం వసుప్రదాయై నమః
ఓం శుభాయై నమః
ఓం హిరణ్యప్రాకారాయై నమః
ఓం సముద్ర తనయాయై నమః
ఓం జయాయై నమః
ఓం మంగళాయై దేవ్యై నమః
ఓం విష్ణు వక్షఃస్థల స్థితాయై నమః
ఓం విష్ణుపత్న్యై నమః
ఓం ప్రసన్నాక్ష్యై నమః (100)

ఓం నారాయణ సమాశ్రితాయై నమః
ఓం దారిద్ర్య ధ్వంసిన్యై నమః
ఓం సర్వోపద్రవ వారిణ్యై నమః
ఓం నవదుర్గాయై నమః
ఓం మహాకాళ్యై నమః
ఓం బ్రహ్మ విష్ణు శివాత్మికాయై నమః
ఓం త్రికాల జ్ఞాన సంపన్నాయై నమః
ఓం భువనేశ్వర్యై నమః (108)

ఇతి శ్రీలక్ష్మ్యష్టోత్తరశతనామావళి సమాప్తమ్.`,englishTitle:`Sri Maha Lakshmi Ashtottara Shatanamavali`,englishContent:`Om Prakrityai Namah
Om Vikrityai Namah
Om Vidyayai Namah
Om Sarvabhuta Hitapradayai Namah
Om Shraddhayai Namah
Om Vibhutyai Namah
Om Surabhyai Namah
Om Paramatmikayai Namah
Om Vache Namah
Om Padmalayai Namah (10)

Om Padmayai Namah
Om Shuchaye Namah
Om Swahayai Namah
Om Swadhayai Namah
Om Sudhayai Namah
Om Dhanyayai Namah
Om Hiranmayyai Namah
Om Lakshmyai Namah
Om Nityapushtayai Namah
Om Vibhavaryai Namah (20)

Om Adityai Namah
Om Dityai Namah
Om Deeptayai Namah [Deepayai Namah]
Om Vasudhayai Namah
Om Vasudharinyai Namah
Om Kamalayai Namah
Om Kantayai Namah
Om Kamakshyai Namah
Om Ksheeroda Sambhavayai Namah
Om Anugraha Parayai Namah (30)

Om Buddhaye Namah
Om Anaghayai Namah
Om Harivallabhayai Namah
Om Ashokayai Namah
Om Amritayai Namah
Om Deeptayai Namah [Deepayai Namah]
Om Lokashoka Vinashinyai Namah
Om Dharmanilayai Namah
Om Karunayai Namah
Om Lokamatre Namah (40)

Om Padmapriyayai Namah
Om Padmahastayai Namah
Om Padmakshyai Namah
Om Padmasundaryai Namah
Om Padmodbhavayai Namah
Om Padmamukhyai Namah
Om Padmanabhapriyayai Namah
Om Ramayai Namah
Om Padmamaladhar ayai Namah
Om Devyai Namah (50)

Om Padminyai Namah
Om Padmagandhinyai Namah
Om Punyagandhayai Namah
Om Suprasannayai Namah
Om Prasadabhimukhyai Namah
Om Prabhayai Namah
Om Chandravad anayai Namah
Om Chandrayai Namah
Om Chandrasahodaryai Namah
Om Chaturbhujayai Namah (60)

Om Chandrarupayai Namah
Om Indirayai Namah
Om Indusheetalayai Namah
Om Ahlada Jananyai Namah
Om Pushtyai Namah
Om Shivayai Namah
Om Shivakaryai Namah
Om Satyai Namah
Om Vimalayai Namah
Om Vishwajananyai Namah (70)

Om Tushtaye Namah
Om Daridrya Nashinyai Namah
Om Preeti Pushkarinyai Namah
Om Shantayai Namah
Om Shukla Malyambarayai Namah
Om Shriyai Namah
Om Bhaskaryai Namah
Om Bilva Nilayai Namah
Om Vararohayai Namah
Om Yashaswinyai Namah (80)

Om Vasundharayai Namah
Om Udarangayai Namah
Om Harinyai Namah
Om Hemamalinyai Namah
Om Dhanadhanya Karyai Namah
Om Siddhaye Namah
Om Straina Saumyayai [Sada Saumyayai] Namah
Om Shubhapradayai Namah
Om Nripaveshmagatayai Namah
Om Nand ayai Namah (90)

Om Varalakshmyai Namah
Om Vasupradayai Namah
Om Shubhayai Namah
Om Hiranya Prakarayai Namah
Om Samudra Tanayayai Namah
Om Jayayai Namah
Om Mangalayai Devyai Namah
Om Vishnu Vakshahsthala Sthitayai Namah
Om Vishnupatnyai Namah
Om Prasannakshyai Namah (100)

Om Narayana Samashritayai Namah
Om Daridrya Dhwamsinyai Namah
Om Sarvopadrava Varinyai Namah
Om Navadurgayai Namah
Om Mahakalyai Namah
Om Brahma Vishnu Shivatmikayai Namah
Om Trikala Jnana Sampannayai Namah
Om Bhuvaneshwaryai Namah (108)

Iti Sri Lakshy Ashtottara Shata Namavali Samaptam.`,audio:`/bakthimargam/audio/laxmi_ashtotram.wav`}],Kn=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n,e.jsxs=n})),j=o(((e,t)=>{t.exports=Kn()}))();function qn(){let[e,t]=(0,_.useState)(`telugu`);return console.log(`Selected Language:`,e),(0,j.jsxs)(`div`,{className:`home-container`,children:[(0,j.jsx)(`h1`,{children:e===`telugu`?`భక్తి మార్గం`:`Bhakti Margam`}),(0,j.jsxs)(`div`,{className:`language-tabs`,children:[(0,j.jsx)(`button`,{className:e===`telugu`?`tab active`:`tab`,onClick:()=>t(`telugu`),children:`తెలుగు`}),(0,j.jsx)(`button`,{className:e===`english`?`tab active`:`tab`,onClick:()=>t(`english`),children:`English`})]}),(0,j.jsx)(`p`,{className:`subtitle`,children:e===`telugu`?`మీకు కావలసిన స్తోత్రాన్ని ఎంచుకోండి`:`Select your devotional prayer`}),(0,j.jsx)(`div`,{className:`stotra-list`,children:Gn.map(t=>(0,j.jsx)(Nn,{to:`/${t.id}?type=${e}`,className:`stotra-button`,children:e===`telugu`?t.teluguTitle:t.englishTitle},t.id))}),(0,j.jsx)(`p`,{className:`developer-name`,children:`Developed by Ramcherla Anusha`})]})}function Jn(){let{id:e}=St(),[t,n]=zn(),r=t.get(`type`)===`english`?`english`:`telugu`,[i,a]=(0,_.useState)(r);(0,_.useEffect)(()=>{a(t.get(`type`)===`english`?`english`:`telugu`)},[t]);let o=Gn.find(t=>t.id===e);if(!o)return(0,j.jsx)(`h2`,{children:`Page Not Found`});let s=i===`english`,c=s?o.englishTitle:o.teluguTitle,l=s?o.englishContent:o.teluguContent,u=e=>{a(e),n({type:e})};return(0,j.jsxs)(`div`,{className:`stotra-page`,children:[(0,j.jsx)(Nn,{to:`/`,className:`back-button`,children:s?`← Back to Home`:`← హోమ్‌కు తిరిగి వెళ్ళండి`}),(0,j.jsx)(`h1`,{children:s?`Bhakti Margam`:`భక్తి మార్గం`}),(0,j.jsxs)(`div`,{className:`language-tabs`,children:[(0,j.jsx)(`button`,{className:s?`tab`:`tab active`,onClick:()=>u(`telugu`),children:`తెలుగు`}),(0,j.jsx)(`button`,{className:s?`tab active`:`tab`,onClick:()=>u(`english`),children:`English`})]}),(0,j.jsx)(`h2`,{className:`stotra-title`,children:c}),(0,j.jsx)(`div`,{className:`audio-player`,children:(0,j.jsxs)(`audio`,{controls:!0,preload:`metadata`,children:[(0,j.jsx)(`source`,{src:o.audio,type:`audio/mpeg`}),`Your browser does not support audio.`]})}),(0,j.jsx)(`div`,{className:`stotra-content`,children:(0,j.jsx)(`pre`,{children:l})})]})}function Yn(){return(0,j.jsx)(Mn,{basename:`/bakthimargam/`,children:(0,j.jsxs)(Kt,{children:[(0,j.jsx)(Wt,{path:`/`,element:(0,j.jsx)(qn,{})}),(0,j.jsx)(Wt,{path:`/:id`,element:(0,j.jsx)(Jn,{})})]})})}(0,v.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(_.StrictMode,{children:(0,j.jsx)(Yn,{})}));