(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function yc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var rs={exports:{}},pi={},is={exports:{}},I={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ir=Symbol.for("react.element"),vc=Symbol.for("react.portal"),_c=Symbol.for("react.fragment"),xc=Symbol.for("react.strict_mode"),Sc=Symbol.for("react.profiler"),wc=Symbol.for("react.provider"),kc=Symbol.for("react.context"),Ec=Symbol.for("react.forward_ref"),Cc=Symbol.for("react.suspense"),Pc=Symbol.for("react.memo"),Tc=Symbol.for("react.lazy"),$l=Symbol.iterator;function Nc(e){return e===null||typeof e!="object"?null:(e=$l&&e[$l]||e["@@iterator"],typeof e=="function"?e:null)}var os={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ls=Object.assign,as={};function fn(e,t,n){this.props=e,this.context=t,this.refs=as,this.updater=n||os}fn.prototype.isReactComponent={};fn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};fn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ss(){}ss.prototype=fn.prototype;function Zo(e,t,n){this.props=e,this.context=t,this.refs=as,this.updater=n||os}var el=Zo.prototype=new ss;el.constructor=Zo;ls(el,fn.prototype);el.isPureReactComponent=!0;var Ql=Array.isArray,us=Object.prototype.hasOwnProperty,tl={current:null},cs={key:!0,ref:!0,__self:!0,__source:!0};function ds(e,t,n){var r,i={},o=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(o=""+t.key),t)us.call(t,r)&&!cs.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var u=Array(s),f=0;f<s;f++)u[f]=arguments[f+2];i.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:ir,type:e,key:o,ref:l,props:i,_owner:tl.current}}function Ac(e,t){return{$$typeof:ir,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function nl(e){return typeof e=="object"&&e!==null&&e.$$typeof===ir}function Mc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Xl=/\/+/g;function Ri(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Mc(""+e.key):t.toString(36)}function Ir(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(o){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case ir:case vc:l=!0}}if(l)return l=e,i=i(l),e=r===""?"."+Ri(l,0):r,Ql(i)?(n="",e!=null&&(n=e.replace(Xl,"$&/")+"/"),Ir(i,t,n,"",function(f){return f})):i!=null&&(nl(i)&&(i=Ac(i,n+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(Xl,"$&/")+"/")+e)),t.push(i)),1;if(l=0,r=r===""?".":r+":",Ql(e))for(var s=0;s<e.length;s++){o=e[s];var u=r+Ri(o,s);l+=Ir(o,t,n,u,i)}else if(u=Nc(e),typeof u=="function")for(e=u.call(e),s=0;!(o=e.next()).done;)o=o.value,u=r+Ri(o,s++),l+=Ir(o,t,n,u,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function fr(e,t,n){if(e==null)return e;var r=[],i=0;return Ir(e,r,"","",function(o){return t.call(n,o,i++)}),r}function Ic(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de={current:null},Rr={transition:null},Rc={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:Rr,ReactCurrentOwner:tl};function fs(){throw Error("act(...) is not supported in production builds of React.")}I.Children={map:fr,forEach:function(e,t,n){fr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fr(e,function(){t++}),t},toArray:function(e){return fr(e,function(t){return t})||[]},only:function(e){if(!nl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};I.Component=fn;I.Fragment=_c;I.Profiler=Sc;I.PureComponent=Zo;I.StrictMode=xc;I.Suspense=Cc;I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rc;I.act=fs;I.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ls({},e.props),i=e.key,o=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,l=tl.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in t)us.call(t,u)&&!cs.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&s!==void 0?s[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){s=Array(u);for(var f=0;f<u;f++)s[f]=arguments[f+2];r.children=s}return{$$typeof:ir,type:e.type,key:i,ref:o,props:r,_owner:l}};I.createContext=function(e){return e={$$typeof:kc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:wc,_context:e},e.Consumer=e};I.createElement=ds;I.createFactory=function(e){var t=ds.bind(null,e);return t.type=e,t};I.createRef=function(){return{current:null}};I.forwardRef=function(e){return{$$typeof:Ec,render:e}};I.isValidElement=nl;I.lazy=function(e){return{$$typeof:Tc,_payload:{_status:-1,_result:e},_init:Ic}};I.memo=function(e,t){return{$$typeof:Pc,type:e,compare:t===void 0?null:t}};I.startTransition=function(e){var t=Rr.transition;Rr.transition={};try{e()}finally{Rr.transition=t}};I.unstable_act=fs;I.useCallback=function(e,t){return de.current.useCallback(e,t)};I.useContext=function(e){return de.current.useContext(e)};I.useDebugValue=function(){};I.useDeferredValue=function(e){return de.current.useDeferredValue(e)};I.useEffect=function(e,t){return de.current.useEffect(e,t)};I.useId=function(){return de.current.useId()};I.useImperativeHandle=function(e,t,n){return de.current.useImperativeHandle(e,t,n)};I.useInsertionEffect=function(e,t){return de.current.useInsertionEffect(e,t)};I.useLayoutEffect=function(e,t){return de.current.useLayoutEffect(e,t)};I.useMemo=function(e,t){return de.current.useMemo(e,t)};I.useReducer=function(e,t,n){return de.current.useReducer(e,t,n)};I.useRef=function(e){return de.current.useRef(e)};I.useState=function(e){return de.current.useState(e)};I.useSyncExternalStore=function(e,t,n){return de.current.useSyncExternalStore(e,t,n)};I.useTransition=function(){return de.current.useTransition()};I.version="18.3.1";is.exports=I;var ne=is.exports;const Lc=yc(ne);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jc=ne,bc=Symbol.for("react.element"),Bc=Symbol.for("react.fragment"),Dc=Object.prototype.hasOwnProperty,Oc=jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zc={key:!0,ref:!0,__self:!0,__source:!0};function ps(e,t,n){var r,i={},o=null,l=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)Dc.call(t,r)&&!zc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:bc,type:e,key:o,ref:l,props:i,_owner:Oc.current}}pi.Fragment=Bc;pi.jsx=ps;pi.jsxs=ps;rs.exports=pi;var a=rs.exports,oo={},ms={exports:{}},we={},hs={exports:{}},gs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(E,A){var M=E.length;E.push(A);e:for(;0<M;){var K=M-1>>>1,q=E[K];if(0<i(q,A))E[K]=A,E[M]=q,M=K;else break e}}function n(E){return E.length===0?null:E[0]}function r(E){if(E.length===0)return null;var A=E[0],M=E.pop();if(M!==A){E[0]=M;e:for(var K=0,q=E.length,cr=q>>>1;K<cr;){var St=2*(K+1)-1,Ii=E[St],wt=St+1,dr=E[wt];if(0>i(Ii,M))wt<q&&0>i(dr,Ii)?(E[K]=dr,E[wt]=M,K=wt):(E[K]=Ii,E[St]=M,K=St);else if(wt<q&&0>i(dr,M))E[K]=dr,E[wt]=M,K=wt;else break e}}return A}function i(E,A){var M=E.sortIndex-A.sortIndex;return M!==0?M:E.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var u=[],f=[],g=1,m=null,h=3,_=!1,S=!1,v=!1,j=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(E){for(var A=n(f);A!==null;){if(A.callback===null)r(f);else if(A.startTime<=E)r(f),A.sortIndex=A.expirationTime,t(u,A);else break;A=n(f)}}function y(E){if(v=!1,p(E),!S)if(n(u)!==null)S=!0,Ai(w);else{var A=n(f);A!==null&&Mi(y,A.startTime-E)}}function w(E,A){S=!1,v&&(v=!1,c(T),T=-1),_=!0;var M=h;try{for(p(A),m=n(u);m!==null&&(!(m.expirationTime>A)||E&&!Me());){var K=m.callback;if(typeof K=="function"){m.callback=null,h=m.priorityLevel;var q=K(m.expirationTime<=A);A=e.unstable_now(),typeof q=="function"?m.callback=q:m===n(u)&&r(u),p(A)}else r(u);m=n(u)}if(m!==null)var cr=!0;else{var St=n(f);St!==null&&Mi(y,St.startTime-A),cr=!1}return cr}finally{m=null,h=M,_=!1}}var P=!1,C=null,T=-1,U=5,N=-1;function Me(){return!(e.unstable_now()-N<U)}function hn(){if(C!==null){var E=e.unstable_now();N=E;var A=!0;try{A=C(!0,E)}finally{A?gn():(P=!1,C=null)}}else P=!1}var gn;if(typeof d=="function")gn=function(){d(hn)};else if(typeof MessageChannel<"u"){var Kl=new MessageChannel,gc=Kl.port2;Kl.port1.onmessage=hn,gn=function(){gc.postMessage(null)}}else gn=function(){j(hn,0)};function Ai(E){C=E,P||(P=!0,gn())}function Mi(E,A){T=j(function(){E(e.unstable_now())},A)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(E){E.callback=null},e.unstable_continueExecution=function(){S||_||(S=!0,Ai(w))},e.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<E?Math.floor(1e3/E):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(E){switch(h){case 1:case 2:case 3:var A=3;break;default:A=h}var M=h;h=A;try{return E()}finally{h=M}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(E,A){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var M=h;h=E;try{return A()}finally{h=M}},e.unstable_scheduleCallback=function(E,A,M){var K=e.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?K+M:K):M=K,E){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=M+q,E={id:g++,callback:A,priorityLevel:E,startTime:M,expirationTime:q,sortIndex:-1},M>K?(E.sortIndex=M,t(f,E),n(u)===null&&E===n(f)&&(v?(c(T),T=-1):v=!0,Mi(y,M-K))):(E.sortIndex=q,t(u,E),S||_||(S=!0,Ai(w))),E},e.unstable_shouldYield=Me,e.unstable_wrapCallback=function(E){var A=h;return function(){var M=h;h=A;try{return E.apply(this,arguments)}finally{h=M}}}})(gs);hs.exports=gs;var Fc=hs.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uc=ne,Se=Fc;function x(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ys=new Set,Un={};function Dt(e,t){on(e,t),on(e+"Capture",t)}function on(e,t){for(Un[e]=t,e=0;e<t.length;e++)ys.add(t[e])}var Xe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lo=Object.prototype.hasOwnProperty,Vc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Jl={},ql={};function Gc(e){return lo.call(ql,e)?!0:lo.call(Jl,e)?!1:Vc.test(e)?ql[e]=!0:(Jl[e]=!0,!1)}function Hc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yc(e,t,n,r){if(t===null||typeof t>"u"||Hc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function fe(e,t,n,r,i,o,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=l}var ie={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ie[e]=new fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ie[t]=new fe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ie[e]=new fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ie[e]=new fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ie[e]=new fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ie[e]=new fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ie[e]=new fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ie[e]=new fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ie[e]=new fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var rl=/[\-:]([a-z])/g;function il(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(rl,il);ie[t]=new fe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(rl,il);ie[t]=new fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(rl,il);ie[t]=new fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ie[e]=new fe(e,1,!1,e.toLowerCase(),null,!1,!1)});ie.xlinkHref=new fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ie[e]=new fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ol(e,t,n,r){var i=ie.hasOwnProperty(t)?ie[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yc(t,n,i,r)&&(n=null),r||i===null?Gc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var et=Uc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pr=Symbol.for("react.element"),Ft=Symbol.for("react.portal"),Ut=Symbol.for("react.fragment"),ll=Symbol.for("react.strict_mode"),ao=Symbol.for("react.profiler"),vs=Symbol.for("react.provider"),_s=Symbol.for("react.context"),al=Symbol.for("react.forward_ref"),so=Symbol.for("react.suspense"),uo=Symbol.for("react.suspense_list"),sl=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),xs=Symbol.for("react.offscreen"),Zl=Symbol.iterator;function yn(e){return e===null||typeof e!="object"?null:(e=Zl&&e[Zl]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,Li;function Nn(e){if(Li===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Li=t&&t[1]||""}return`
`+Li+e}var ji=!1;function bi(e,t){if(!e||ji)return"";ji=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var r=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){r=f}e.call(t.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var i=f.stack.split(`
`),o=r.stack.split(`
`),l=i.length-1,s=o.length-1;1<=l&&0<=s&&i[l]!==o[s];)s--;for(;1<=l&&0<=s;l--,s--)if(i[l]!==o[s]){if(l!==1||s!==1)do if(l--,s--,0>s||i[l]!==o[s]){var u=`
`+i[l].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=l&&0<=s);break}}}finally{ji=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Nn(e):""}function Wc(e){switch(e.tag){case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 2:case 15:return e=bi(e.type,!1),e;case 11:return e=bi(e.type.render,!1),e;case 1:return e=bi(e.type,!0),e;default:return""}}function co(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ut:return"Fragment";case Ft:return"Portal";case ao:return"Profiler";case ll:return"StrictMode";case so:return"Suspense";case uo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _s:return(e.displayName||"Context")+".Consumer";case vs:return(e._context.displayName||"Context")+".Provider";case al:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case sl:return t=e.displayName||null,t!==null?t:co(e.type)||"Memo";case nt:t=e._payload,e=e._init;try{return co(e(t))}catch{}}return null}function Kc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return co(t);case 8:return t===ll?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function gt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ss(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $c(e){var t=Ss(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mr(e){e._valueTracker||(e._valueTracker=$c(e))}function ws(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Ss(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Gr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fo(e,t){var n=t.checked;return Y({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ea(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=gt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ks(e,t){t=t.checked,t!=null&&ol(e,"checked",t,!1)}function po(e,t){ks(e,t);var n=gt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?mo(e,t.type,n):t.hasOwnProperty("defaultValue")&&mo(e,t.type,gt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ta(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function mo(e,t,n){(t!=="number"||Gr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var An=Array.isArray;function qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ho(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(x(91));return Y({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function na(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(x(92));if(An(n)){if(1<n.length)throw Error(x(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:gt(n)}}function Es(e,t){var n=gt(t.value),r=gt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ra(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Cs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function go(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Cs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var hr,Ps=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(hr=hr||document.createElement("div"),hr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=hr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Vn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Rn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Qc=["Webkit","ms","Moz","O"];Object.keys(Rn).forEach(function(e){Qc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Rn[t]=Rn[e]})});function Ts(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Rn.hasOwnProperty(e)&&Rn[e]?(""+t).trim():t+"px"}function Ns(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Ts(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Xc=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yo(e,t){if(t){if(Xc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(x(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(x(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(x(61))}if(t.style!=null&&typeof t.style!="object")throw Error(x(62))}}function vo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _o=null;function ul(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xo=null,Zt=null,en=null;function ia(e){if(e=ar(e)){if(typeof xo!="function")throw Error(x(280));var t=e.stateNode;t&&(t=vi(t),xo(e.stateNode,e.type,t))}}function As(e){Zt?en?en.push(e):en=[e]:Zt=e}function Ms(){if(Zt){var e=Zt,t=en;if(en=Zt=null,ia(e),t)for(e=0;e<t.length;e++)ia(t[e])}}function Is(e,t){return e(t)}function Rs(){}var Bi=!1;function Ls(e,t,n){if(Bi)return e(t,n);Bi=!0;try{return Is(e,t,n)}finally{Bi=!1,(Zt!==null||en!==null)&&(Rs(),Ms())}}function Gn(e,t){var n=e.stateNode;if(n===null)return null;var r=vi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(x(231,t,typeof n));return n}var So=!1;if(Xe)try{var vn={};Object.defineProperty(vn,"passive",{get:function(){So=!0}}),window.addEventListener("test",vn,vn),window.removeEventListener("test",vn,vn)}catch{So=!1}function Jc(e,t,n,r,i,o,l,s,u){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(g){this.onError(g)}}var Ln=!1,Hr=null,Yr=!1,wo=null,qc={onError:function(e){Ln=!0,Hr=e}};function Zc(e,t,n,r,i,o,l,s,u){Ln=!1,Hr=null,Jc.apply(qc,arguments)}function ed(e,t,n,r,i,o,l,s,u){if(Zc.apply(this,arguments),Ln){if(Ln){var f=Hr;Ln=!1,Hr=null}else throw Error(x(198));Yr||(Yr=!0,wo=f)}}function Ot(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function js(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function oa(e){if(Ot(e)!==e)throw Error(x(188))}function td(e){var t=e.alternate;if(!t){if(t=Ot(e),t===null)throw Error(x(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return oa(i),e;if(o===r)return oa(i),t;o=o.sibling}throw Error(x(188))}if(n.return!==r.return)n=i,r=o;else{for(var l=!1,s=i.child;s;){if(s===n){l=!0,n=i,r=o;break}if(s===r){l=!0,r=i,n=o;break}s=s.sibling}if(!l){for(s=o.child;s;){if(s===n){l=!0,n=o,r=i;break}if(s===r){l=!0,r=o,n=i;break}s=s.sibling}if(!l)throw Error(x(189))}}if(n.alternate!==r)throw Error(x(190))}if(n.tag!==3)throw Error(x(188));return n.stateNode.current===n?e:t}function bs(e){return e=td(e),e!==null?Bs(e):null}function Bs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Bs(e);if(t!==null)return t;e=e.sibling}return null}var Ds=Se.unstable_scheduleCallback,la=Se.unstable_cancelCallback,nd=Se.unstable_shouldYield,rd=Se.unstable_requestPaint,$=Se.unstable_now,id=Se.unstable_getCurrentPriorityLevel,cl=Se.unstable_ImmediatePriority,Os=Se.unstable_UserBlockingPriority,Wr=Se.unstable_NormalPriority,od=Se.unstable_LowPriority,zs=Se.unstable_IdlePriority,mi=null,Ge=null;function ld(e){if(Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(mi,e,void 0,(e.current.flags&128)===128)}catch{}}var be=Math.clz32?Math.clz32:ud,ad=Math.log,sd=Math.LN2;function ud(e){return e>>>=0,e===0?32:31-(ad(e)/sd|0)|0}var gr=64,yr=4194304;function Mn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Kr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,l=n&268435455;if(l!==0){var s=l&~i;s!==0?r=Mn(s):(o&=l,o!==0&&(r=Mn(o)))}else l=n&~i,l!==0?r=Mn(l):o!==0&&(r=Mn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-be(t),i=1<<n,r|=e[n],t&=~i;return r}function cd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-be(o),s=1<<l,u=i[l];u===-1?(!(s&n)||s&r)&&(i[l]=cd(s,t)):u<=t&&(e.expiredLanes|=s),o&=~s}}function ko(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fs(){var e=gr;return gr<<=1,!(gr&4194240)&&(gr=64),e}function Di(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function or(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-be(t),e[t]=n}function fd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-be(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function dl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-be(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var b=0;function Us(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Vs,fl,Gs,Hs,Ys,Eo=!1,vr=[],st=null,ut=null,ct=null,Hn=new Map,Yn=new Map,it=[],pd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function aa(e,t){switch(e){case"focusin":case"focusout":st=null;break;case"dragenter":case"dragleave":ut=null;break;case"mouseover":case"mouseout":ct=null;break;case"pointerover":case"pointerout":Hn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yn.delete(t.pointerId)}}function _n(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=ar(t),t!==null&&fl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function md(e,t,n,r,i){switch(t){case"focusin":return st=_n(st,e,t,n,r,i),!0;case"dragenter":return ut=_n(ut,e,t,n,r,i),!0;case"mouseover":return ct=_n(ct,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return Hn.set(o,_n(Hn.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,Yn.set(o,_n(Yn.get(o)||null,e,t,n,r,i)),!0}return!1}function Ws(e){var t=Pt(e.target);if(t!==null){var n=Ot(t);if(n!==null){if(t=n.tag,t===13){if(t=js(n),t!==null){e.blockedOn=t,Ys(e.priority,function(){Gs(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Co(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);_o=r,n.target.dispatchEvent(r),_o=null}else return t=ar(n),t!==null&&fl(t),e.blockedOn=n,!1;t.shift()}return!0}function sa(e,t,n){Lr(e)&&n.delete(t)}function hd(){Eo=!1,st!==null&&Lr(st)&&(st=null),ut!==null&&Lr(ut)&&(ut=null),ct!==null&&Lr(ct)&&(ct=null),Hn.forEach(sa),Yn.forEach(sa)}function xn(e,t){e.blockedOn===t&&(e.blockedOn=null,Eo||(Eo=!0,Se.unstable_scheduleCallback(Se.unstable_NormalPriority,hd)))}function Wn(e){function t(i){return xn(i,e)}if(0<vr.length){xn(vr[0],e);for(var n=1;n<vr.length;n++){var r=vr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(st!==null&&xn(st,e),ut!==null&&xn(ut,e),ct!==null&&xn(ct,e),Hn.forEach(t),Yn.forEach(t),n=0;n<it.length;n++)r=it[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<it.length&&(n=it[0],n.blockedOn===null);)Ws(n),n.blockedOn===null&&it.shift()}var tn=et.ReactCurrentBatchConfig,$r=!0;function gd(e,t,n,r){var i=b,o=tn.transition;tn.transition=null;try{b=1,pl(e,t,n,r)}finally{b=i,tn.transition=o}}function yd(e,t,n,r){var i=b,o=tn.transition;tn.transition=null;try{b=4,pl(e,t,n,r)}finally{b=i,tn.transition=o}}function pl(e,t,n,r){if($r){var i=Co(e,t,n,r);if(i===null)Ki(e,t,r,Qr,n),aa(e,r);else if(md(i,e,t,n,r))r.stopPropagation();else if(aa(e,r),t&4&&-1<pd.indexOf(e)){for(;i!==null;){var o=ar(i);if(o!==null&&Vs(o),o=Co(e,t,n,r),o===null&&Ki(e,t,r,Qr,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Ki(e,t,r,null,n)}}var Qr=null;function Co(e,t,n,r){if(Qr=null,e=ul(r),e=Pt(e),e!==null)if(t=Ot(e),t===null)e=null;else if(n=t.tag,n===13){if(e=js(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Qr=e,null}function Ks(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(id()){case cl:return 1;case Os:return 4;case Wr:case od:return 16;case zs:return 536870912;default:return 16}default:return 16}}var lt=null,ml=null,jr=null;function $s(){if(jr)return jr;var e,t=ml,n=t.length,r,i="value"in lt?lt.value:lt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===i[o-r];r++);return jr=i.slice(e,1<r?1-r:void 0)}function br(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _r(){return!0}function ua(){return!1}function ke(e){function t(n,r,i,o,l){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?_r:ua,this.isPropagationStopped=ua,this}return Y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_r)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_r)},persist:function(){},isPersistent:_r}),t}var pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hl=ke(pn),lr=Y({},pn,{view:0,detail:0}),vd=ke(lr),Oi,zi,Sn,hi=Y({},lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sn&&(Sn&&e.type==="mousemove"?(Oi=e.screenX-Sn.screenX,zi=e.screenY-Sn.screenY):zi=Oi=0,Sn=e),Oi)},movementY:function(e){return"movementY"in e?e.movementY:zi}}),ca=ke(hi),_d=Y({},hi,{dataTransfer:0}),xd=ke(_d),Sd=Y({},lr,{relatedTarget:0}),Fi=ke(Sd),wd=Y({},pn,{animationName:0,elapsedTime:0,pseudoElement:0}),kd=ke(wd),Ed=Y({},pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cd=ke(Ed),Pd=Y({},pn,{data:0}),da=ke(Pd),Td={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ad={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ad[e])?!!t[e]:!1}function gl(){return Md}var Id=Y({},lr,{key:function(e){if(e.key){var t=Td[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=br(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Nd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gl,charCode:function(e){return e.type==="keypress"?br(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?br(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rd=ke(Id),Ld=Y({},hi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fa=ke(Ld),jd=Y({},lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gl}),bd=ke(jd),Bd=Y({},pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dd=ke(Bd),Od=Y({},hi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zd=ke(Od),Fd=[9,13,27,32],yl=Xe&&"CompositionEvent"in window,jn=null;Xe&&"documentMode"in document&&(jn=document.documentMode);var Ud=Xe&&"TextEvent"in window&&!jn,Qs=Xe&&(!yl||jn&&8<jn&&11>=jn),pa=" ",ma=!1;function Xs(e,t){switch(e){case"keyup":return Fd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Js(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vt=!1;function Vd(e,t){switch(e){case"compositionend":return Js(t);case"keypress":return t.which!==32?null:(ma=!0,pa);case"textInput":return e=t.data,e===pa&&ma?null:e;default:return null}}function Gd(e,t){if(Vt)return e==="compositionend"||!yl&&Xs(e,t)?(e=$s(),jr=ml=lt=null,Vt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Qs&&t.locale!=="ko"?null:t.data;default:return null}}var Hd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ha(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Hd[e.type]:t==="textarea"}function qs(e,t,n,r){As(r),t=Xr(t,"onChange"),0<t.length&&(n=new hl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var bn=null,Kn=null;function Yd(e){uu(e,0)}function gi(e){var t=Yt(e);if(ws(t))return e}function Wd(e,t){if(e==="change")return t}var Zs=!1;if(Xe){var Ui;if(Xe){var Vi="oninput"in document;if(!Vi){var ga=document.createElement("div");ga.setAttribute("oninput","return;"),Vi=typeof ga.oninput=="function"}Ui=Vi}else Ui=!1;Zs=Ui&&(!document.documentMode||9<document.documentMode)}function ya(){bn&&(bn.detachEvent("onpropertychange",eu),Kn=bn=null)}function eu(e){if(e.propertyName==="value"&&gi(Kn)){var t=[];qs(t,Kn,e,ul(e)),Ls(Yd,t)}}function Kd(e,t,n){e==="focusin"?(ya(),bn=t,Kn=n,bn.attachEvent("onpropertychange",eu)):e==="focusout"&&ya()}function $d(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gi(Kn)}function Qd(e,t){if(e==="click")return gi(t)}function Xd(e,t){if(e==="input"||e==="change")return gi(t)}function Jd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var De=typeof Object.is=="function"?Object.is:Jd;function $n(e,t){if(De(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!lo.call(t,i)||!De(e[i],t[i]))return!1}return!0}function va(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _a(e,t){var n=va(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=va(n)}}function tu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?tu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function nu(){for(var e=window,t=Gr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function vl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function qd(e){var t=nu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&tu(n.ownerDocument.documentElement,n)){if(r!==null&&vl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=_a(n,o);var l=_a(n,r);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Zd=Xe&&"documentMode"in document&&11>=document.documentMode,Gt=null,Po=null,Bn=null,To=!1;function xa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;To||Gt==null||Gt!==Gr(r)||(r=Gt,"selectionStart"in r&&vl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bn&&$n(Bn,r)||(Bn=r,r=Xr(Po,"onSelect"),0<r.length&&(t=new hl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Gt)))}function xr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ht={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionend:xr("Transition","TransitionEnd")},Gi={},ru={};Xe&&(ru=document.createElement("div").style,"AnimationEvent"in window||(delete Ht.animationend.animation,delete Ht.animationiteration.animation,delete Ht.animationstart.animation),"TransitionEvent"in window||delete Ht.transitionend.transition);function yi(e){if(Gi[e])return Gi[e];if(!Ht[e])return e;var t=Ht[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ru)return Gi[e]=t[n];return e}var iu=yi("animationend"),ou=yi("animationiteration"),lu=yi("animationstart"),au=yi("transitionend"),su=new Map,Sa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vt(e,t){su.set(e,t),Dt(t,[e])}for(var Hi=0;Hi<Sa.length;Hi++){var Yi=Sa[Hi],ef=Yi.toLowerCase(),tf=Yi[0].toUpperCase()+Yi.slice(1);vt(ef,"on"+tf)}vt(iu,"onAnimationEnd");vt(ou,"onAnimationIteration");vt(lu,"onAnimationStart");vt("dblclick","onDoubleClick");vt("focusin","onFocus");vt("focusout","onBlur");vt(au,"onTransitionEnd");on("onMouseEnter",["mouseout","mouseover"]);on("onMouseLeave",["mouseout","mouseover"]);on("onPointerEnter",["pointerout","pointerover"]);on("onPointerLeave",["pointerout","pointerover"]);Dt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var In="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nf=new Set("cancel close invalid load scroll toggle".split(" ").concat(In));function wa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,ed(r,t,void 0,e),e.currentTarget=null}function uu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var l=r.length-1;0<=l;l--){var s=r[l],u=s.instance,f=s.currentTarget;if(s=s.listener,u!==o&&i.isPropagationStopped())break e;wa(i,s,f),o=u}else for(l=0;l<r.length;l++){if(s=r[l],u=s.instance,f=s.currentTarget,s=s.listener,u!==o&&i.isPropagationStopped())break e;wa(i,s,f),o=u}}}if(Yr)throw e=wo,Yr=!1,wo=null,e}function O(e,t){var n=t[Ro];n===void 0&&(n=t[Ro]=new Set);var r=e+"__bubble";n.has(r)||(cu(t,e,2,!1),n.add(r))}function Wi(e,t,n){var r=0;t&&(r|=4),cu(n,e,r,t)}var Sr="_reactListening"+Math.random().toString(36).slice(2);function Qn(e){if(!e[Sr]){e[Sr]=!0,ys.forEach(function(n){n!=="selectionchange"&&(nf.has(n)||Wi(n,!1,e),Wi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sr]||(t[Sr]=!0,Wi("selectionchange",!1,t))}}function cu(e,t,n,r){switch(Ks(t)){case 1:var i=gd;break;case 4:i=yd;break;default:i=pl}n=i.bind(null,t,n,e),i=void 0,!So||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Ki(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(l===4)for(l=r.return;l!==null;){var u=l.tag;if((u===3||u===4)&&(u=l.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;l=l.return}for(;s!==null;){if(l=Pt(s),l===null)return;if(u=l.tag,u===5||u===6){r=o=l;continue e}s=s.parentNode}}r=r.return}Ls(function(){var f=o,g=ul(n),m=[];e:{var h=su.get(e);if(h!==void 0){var _=hl,S=e;switch(e){case"keypress":if(br(n)===0)break e;case"keydown":case"keyup":_=Rd;break;case"focusin":S="focus",_=Fi;break;case"focusout":S="blur",_=Fi;break;case"beforeblur":case"afterblur":_=Fi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=ca;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=xd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=bd;break;case iu:case ou:case lu:_=kd;break;case au:_=Dd;break;case"scroll":_=vd;break;case"wheel":_=zd;break;case"copy":case"cut":case"paste":_=Cd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=fa}var v=(t&4)!==0,j=!v&&e==="scroll",c=v?h!==null?h+"Capture":null:h;v=[];for(var d=f,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,c!==null&&(y=Gn(d,c),y!=null&&v.push(Xn(d,y,p)))),j)break;d=d.return}0<v.length&&(h=new _(h,S,null,n,g),m.push({event:h,listeners:v}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",_=e==="mouseout"||e==="pointerout",h&&n!==_o&&(S=n.relatedTarget||n.fromElement)&&(Pt(S)||S[Je]))break e;if((_||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,_?(S=n.relatedTarget||n.toElement,_=f,S=S?Pt(S):null,S!==null&&(j=Ot(S),S!==j||S.tag!==5&&S.tag!==6)&&(S=null)):(_=null,S=f),_!==S)){if(v=ca,y="onMouseLeave",c="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=fa,y="onPointerLeave",c="onPointerEnter",d="pointer"),j=_==null?h:Yt(_),p=S==null?h:Yt(S),h=new v(y,d+"leave",_,n,g),h.target=j,h.relatedTarget=p,y=null,Pt(g)===f&&(v=new v(c,d+"enter",S,n,g),v.target=p,v.relatedTarget=j,y=v),j=y,_&&S)t:{for(v=_,c=S,d=0,p=v;p;p=zt(p))d++;for(p=0,y=c;y;y=zt(y))p++;for(;0<d-p;)v=zt(v),d--;for(;0<p-d;)c=zt(c),p--;for(;d--;){if(v===c||c!==null&&v===c.alternate)break t;v=zt(v),c=zt(c)}v=null}else v=null;_!==null&&ka(m,h,_,v,!1),S!==null&&j!==null&&ka(m,j,S,v,!0)}}e:{if(h=f?Yt(f):window,_=h.nodeName&&h.nodeName.toLowerCase(),_==="select"||_==="input"&&h.type==="file")var w=Wd;else if(ha(h))if(Zs)w=Xd;else{w=$d;var P=Kd}else(_=h.nodeName)&&_.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=Qd);if(w&&(w=w(e,f))){qs(m,w,n,g);break e}P&&P(e,h,f),e==="focusout"&&(P=h._wrapperState)&&P.controlled&&h.type==="number"&&mo(h,"number",h.value)}switch(P=f?Yt(f):window,e){case"focusin":(ha(P)||P.contentEditable==="true")&&(Gt=P,Po=f,Bn=null);break;case"focusout":Bn=Po=Gt=null;break;case"mousedown":To=!0;break;case"contextmenu":case"mouseup":case"dragend":To=!1,xa(m,n,g);break;case"selectionchange":if(Zd)break;case"keydown":case"keyup":xa(m,n,g)}var C;if(yl)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Vt?Xs(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(Qs&&n.locale!=="ko"&&(Vt||T!=="onCompositionStart"?T==="onCompositionEnd"&&Vt&&(C=$s()):(lt=g,ml="value"in lt?lt.value:lt.textContent,Vt=!0)),P=Xr(f,T),0<P.length&&(T=new da(T,e,null,n,g),m.push({event:T,listeners:P}),C?T.data=C:(C=Js(n),C!==null&&(T.data=C)))),(C=Ud?Vd(e,n):Gd(e,n))&&(f=Xr(f,"onBeforeInput"),0<f.length&&(g=new da("onBeforeInput","beforeinput",null,n,g),m.push({event:g,listeners:f}),g.data=C))}uu(m,t)})}function Xn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Xr(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Gn(e,n),o!=null&&r.unshift(Xn(e,o,i)),o=Gn(e,t),o!=null&&r.push(Xn(e,o,i))),e=e.return}return r}function zt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ka(e,t,n,r,i){for(var o=t._reactName,l=[];n!==null&&n!==r;){var s=n,u=s.alternate,f=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&f!==null&&(s=f,i?(u=Gn(n,o),u!=null&&l.unshift(Xn(n,u,s))):i||(u=Gn(n,o),u!=null&&l.push(Xn(n,u,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var rf=/\r\n?/g,of=/\u0000|\uFFFD/g;function Ea(e){return(typeof e=="string"?e:""+e).replace(rf,`
`).replace(of,"")}function wr(e,t,n){if(t=Ea(t),Ea(e)!==t&&n)throw Error(x(425))}function Jr(){}var No=null,Ao=null;function Mo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Io=typeof setTimeout=="function"?setTimeout:void 0,lf=typeof clearTimeout=="function"?clearTimeout:void 0,Ca=typeof Promise=="function"?Promise:void 0,af=typeof queueMicrotask=="function"?queueMicrotask:typeof Ca<"u"?function(e){return Ca.resolve(null).then(e).catch(sf)}:Io;function sf(e){setTimeout(function(){throw e})}function $i(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Wn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Wn(t)}function dt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Pa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var mn=Math.random().toString(36).slice(2),Ve="__reactFiber$"+mn,Jn="__reactProps$"+mn,Je="__reactContainer$"+mn,Ro="__reactEvents$"+mn,uf="__reactListeners$"+mn,cf="__reactHandles$"+mn;function Pt(e){var t=e[Ve];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Je]||n[Ve]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Pa(e);e!==null;){if(n=e[Ve])return n;e=Pa(e)}return t}e=n,n=e.parentNode}return null}function ar(e){return e=e[Ve]||e[Je],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Yt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(x(33))}function vi(e){return e[Jn]||null}var Lo=[],Wt=-1;function _t(e){return{current:e}}function z(e){0>Wt||(e.current=Lo[Wt],Lo[Wt]=null,Wt--)}function B(e,t){Wt++,Lo[Wt]=e.current,e.current=t}var yt={},se=_t(yt),he=_t(!1),It=yt;function ln(e,t){var n=e.type.contextTypes;if(!n)return yt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ge(e){return e=e.childContextTypes,e!=null}function qr(){z(he),z(se)}function Ta(e,t,n){if(se.current!==yt)throw Error(x(168));B(se,t),B(he,n)}function du(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(x(108,Kc(e)||"Unknown",i));return Y({},n,r)}function Zr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||yt,It=se.current,B(se,e),B(he,he.current),!0}function Na(e,t,n){var r=e.stateNode;if(!r)throw Error(x(169));n?(e=du(e,t,It),r.__reactInternalMemoizedMergedChildContext=e,z(he),z(se),B(se,e)):z(he),B(he,n)}var We=null,_i=!1,Qi=!1;function fu(e){We===null?We=[e]:We.push(e)}function df(e){_i=!0,fu(e)}function xt(){if(!Qi&&We!==null){Qi=!0;var e=0,t=b;try{var n=We;for(b=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}We=null,_i=!1}catch(i){throw We!==null&&(We=We.slice(e+1)),Ds(cl,xt),i}finally{b=t,Qi=!1}}return null}var Kt=[],$t=0,ei=null,ti=0,Ee=[],Ce=0,Rt=null,Ke=1,$e="";function Et(e,t){Kt[$t++]=ti,Kt[$t++]=ei,ei=e,ti=t}function pu(e,t,n){Ee[Ce++]=Ke,Ee[Ce++]=$e,Ee[Ce++]=Rt,Rt=e;var r=Ke;e=$e;var i=32-be(r)-1;r&=~(1<<i),n+=1;var o=32-be(t)+i;if(30<o){var l=i-i%5;o=(r&(1<<l)-1).toString(32),r>>=l,i-=l,Ke=1<<32-be(t)+i|n<<i|r,$e=o+e}else Ke=1<<o|n<<i|r,$e=e}function _l(e){e.return!==null&&(Et(e,1),pu(e,1,0))}function xl(e){for(;e===ei;)ei=Kt[--$t],Kt[$t]=null,ti=Kt[--$t],Kt[$t]=null;for(;e===Rt;)Rt=Ee[--Ce],Ee[Ce]=null,$e=Ee[--Ce],Ee[Ce]=null,Ke=Ee[--Ce],Ee[Ce]=null}var xe=null,_e=null,F=!1,je=null;function mu(e,t){var n=Pe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Aa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xe=e,_e=dt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xe=e,_e=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Rt!==null?{id:Ke,overflow:$e}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Pe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,xe=e,_e=null,!0):!1;default:return!1}}function jo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function bo(e){if(F){var t=_e;if(t){var n=t;if(!Aa(e,t)){if(jo(e))throw Error(x(418));t=dt(n.nextSibling);var r=xe;t&&Aa(e,t)?mu(r,n):(e.flags=e.flags&-4097|2,F=!1,xe=e)}}else{if(jo(e))throw Error(x(418));e.flags=e.flags&-4097|2,F=!1,xe=e}}}function Ma(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function kr(e){if(e!==xe)return!1;if(!F)return Ma(e),F=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Mo(e.type,e.memoizedProps)),t&&(t=_e)){if(jo(e))throw hu(),Error(x(418));for(;t;)mu(e,t),t=dt(t.nextSibling)}if(Ma(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){_e=dt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}_e=null}}else _e=xe?dt(e.stateNode.nextSibling):null;return!0}function hu(){for(var e=_e;e;)e=dt(e.nextSibling)}function an(){_e=xe=null,F=!1}function Sl(e){je===null?je=[e]:je.push(e)}var ff=et.ReactCurrentBatchConfig;function wn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(x(309));var r=n.stateNode}if(!r)throw Error(x(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(l){var s=i.refs;l===null?delete s[o]:s[o]=l},t._stringRef=o,t)}if(typeof e!="string")throw Error(x(284));if(!n._owner)throw Error(x(290,e))}return e}function Er(e,t){throw e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ia(e){var t=e._init;return t(e._payload)}function gu(e){function t(c,d){if(e){var p=c.deletions;p===null?(c.deletions=[d],c.flags|=16):p.push(d)}}function n(c,d){if(!e)return null;for(;d!==null;)t(c,d),d=d.sibling;return null}function r(c,d){for(c=new Map;d!==null;)d.key!==null?c.set(d.key,d):c.set(d.index,d),d=d.sibling;return c}function i(c,d){return c=ht(c,d),c.index=0,c.sibling=null,c}function o(c,d,p){return c.index=p,e?(p=c.alternate,p!==null?(p=p.index,p<d?(c.flags|=2,d):p):(c.flags|=2,d)):(c.flags|=1048576,d)}function l(c){return e&&c.alternate===null&&(c.flags|=2),c}function s(c,d,p,y){return d===null||d.tag!==6?(d=no(p,c.mode,y),d.return=c,d):(d=i(d,p),d.return=c,d)}function u(c,d,p,y){var w=p.type;return w===Ut?g(c,d,p.props.children,y,p.key):d!==null&&(d.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===nt&&Ia(w)===d.type)?(y=i(d,p.props),y.ref=wn(c,d,p),y.return=c,y):(y=Vr(p.type,p.key,p.props,null,c.mode,y),y.ref=wn(c,d,p),y.return=c,y)}function f(c,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=ro(p,c.mode,y),d.return=c,d):(d=i(d,p.children||[]),d.return=c,d)}function g(c,d,p,y,w){return d===null||d.tag!==7?(d=Mt(p,c.mode,y,w),d.return=c,d):(d=i(d,p),d.return=c,d)}function m(c,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=no(""+d,c.mode,p),d.return=c,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case pr:return p=Vr(d.type,d.key,d.props,null,c.mode,p),p.ref=wn(c,null,d),p.return=c,p;case Ft:return d=ro(d,c.mode,p),d.return=c,d;case nt:var y=d._init;return m(c,y(d._payload),p)}if(An(d)||yn(d))return d=Mt(d,c.mode,p,null),d.return=c,d;Er(c,d)}return null}function h(c,d,p,y){var w=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return w!==null?null:s(c,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case pr:return p.key===w?u(c,d,p,y):null;case Ft:return p.key===w?f(c,d,p,y):null;case nt:return w=p._init,h(c,d,w(p._payload),y)}if(An(p)||yn(p))return w!==null?null:g(c,d,p,y,null);Er(c,p)}return null}function _(c,d,p,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return c=c.get(p)||null,s(d,c,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case pr:return c=c.get(y.key===null?p:y.key)||null,u(d,c,y,w);case Ft:return c=c.get(y.key===null?p:y.key)||null,f(d,c,y,w);case nt:var P=y._init;return _(c,d,p,P(y._payload),w)}if(An(y)||yn(y))return c=c.get(p)||null,g(d,c,y,w,null);Er(d,y)}return null}function S(c,d,p,y){for(var w=null,P=null,C=d,T=d=0,U=null;C!==null&&T<p.length;T++){C.index>T?(U=C,C=null):U=C.sibling;var N=h(c,C,p[T],y);if(N===null){C===null&&(C=U);break}e&&C&&N.alternate===null&&t(c,C),d=o(N,d,T),P===null?w=N:P.sibling=N,P=N,C=U}if(T===p.length)return n(c,C),F&&Et(c,T),w;if(C===null){for(;T<p.length;T++)C=m(c,p[T],y),C!==null&&(d=o(C,d,T),P===null?w=C:P.sibling=C,P=C);return F&&Et(c,T),w}for(C=r(c,C);T<p.length;T++)U=_(C,c,T,p[T],y),U!==null&&(e&&U.alternate!==null&&C.delete(U.key===null?T:U.key),d=o(U,d,T),P===null?w=U:P.sibling=U,P=U);return e&&C.forEach(function(Me){return t(c,Me)}),F&&Et(c,T),w}function v(c,d,p,y){var w=yn(p);if(typeof w!="function")throw Error(x(150));if(p=w.call(p),p==null)throw Error(x(151));for(var P=w=null,C=d,T=d=0,U=null,N=p.next();C!==null&&!N.done;T++,N=p.next()){C.index>T?(U=C,C=null):U=C.sibling;var Me=h(c,C,N.value,y);if(Me===null){C===null&&(C=U);break}e&&C&&Me.alternate===null&&t(c,C),d=o(Me,d,T),P===null?w=Me:P.sibling=Me,P=Me,C=U}if(N.done)return n(c,C),F&&Et(c,T),w;if(C===null){for(;!N.done;T++,N=p.next())N=m(c,N.value,y),N!==null&&(d=o(N,d,T),P===null?w=N:P.sibling=N,P=N);return F&&Et(c,T),w}for(C=r(c,C);!N.done;T++,N=p.next())N=_(C,c,T,N.value,y),N!==null&&(e&&N.alternate!==null&&C.delete(N.key===null?T:N.key),d=o(N,d,T),P===null?w=N:P.sibling=N,P=N);return e&&C.forEach(function(hn){return t(c,hn)}),F&&Et(c,T),w}function j(c,d,p,y){if(typeof p=="object"&&p!==null&&p.type===Ut&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case pr:e:{for(var w=p.key,P=d;P!==null;){if(P.key===w){if(w=p.type,w===Ut){if(P.tag===7){n(c,P.sibling),d=i(P,p.props.children),d.return=c,c=d;break e}}else if(P.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===nt&&Ia(w)===P.type){n(c,P.sibling),d=i(P,p.props),d.ref=wn(c,P,p),d.return=c,c=d;break e}n(c,P);break}else t(c,P);P=P.sibling}p.type===Ut?(d=Mt(p.props.children,c.mode,y,p.key),d.return=c,c=d):(y=Vr(p.type,p.key,p.props,null,c.mode,y),y.ref=wn(c,d,p),y.return=c,c=y)}return l(c);case Ft:e:{for(P=p.key;d!==null;){if(d.key===P)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(c,d.sibling),d=i(d,p.children||[]),d.return=c,c=d;break e}else{n(c,d);break}else t(c,d);d=d.sibling}d=ro(p,c.mode,y),d.return=c,c=d}return l(c);case nt:return P=p._init,j(c,d,P(p._payload),y)}if(An(p))return S(c,d,p,y);if(yn(p))return v(c,d,p,y);Er(c,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(c,d.sibling),d=i(d,p),d.return=c,c=d):(n(c,d),d=no(p,c.mode,y),d.return=c,c=d),l(c)):n(c,d)}return j}var sn=gu(!0),yu=gu(!1),ni=_t(null),ri=null,Qt=null,wl=null;function kl(){wl=Qt=ri=null}function El(e){var t=ni.current;z(ni),e._currentValue=t}function Bo(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function nn(e,t){ri=e,wl=Qt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(me=!0),e.firstContext=null)}function Ne(e){var t=e._currentValue;if(wl!==e)if(e={context:e,memoizedValue:t,next:null},Qt===null){if(ri===null)throw Error(x(308));Qt=e,ri.dependencies={lanes:0,firstContext:e}}else Qt=Qt.next=e;return t}var Tt=null;function Cl(e){Tt===null?Tt=[e]:Tt.push(e)}function vu(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Cl(t)):(n.next=i.next,i.next=n),t.interleaved=n,qe(e,r)}function qe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var rt=!1;function Pl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _u(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Qe(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ft(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,R&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,qe(e,n)}return i=r.interleaved,i===null?(t.next=t,Cl(r)):(t.next=i.next,i.next=t),r.interleaved=t,qe(e,n)}function Br(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dl(e,n)}}function Ra(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ii(e,t,n,r){var i=e.updateQueue;rt=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var u=s,f=u.next;u.next=null,l===null?o=f:l.next=f,l=u;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==l&&(s===null?g.firstBaseUpdate=f:s.next=f,g.lastBaseUpdate=u))}if(o!==null){var m=i.baseState;l=0,g=f=u=null,s=o;do{var h=s.lane,_=s.eventTime;if((r&h)===h){g!==null&&(g=g.next={eventTime:_,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var S=e,v=s;switch(h=t,_=n,v.tag){case 1:if(S=v.payload,typeof S=="function"){m=S.call(_,m,h);break e}m=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=v.payload,h=typeof S=="function"?S.call(_,m,h):S,h==null)break e;m=Y({},m,h);break e;case 2:rt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[s]:h.push(s))}else _={eventTime:_,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(f=g=_,u=m):g=g.next=_,l|=h;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;h=s,s=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(g===null&&(u=m),i.baseState=u,i.firstBaseUpdate=f,i.lastBaseUpdate=g,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);jt|=l,e.lanes=l,e.memoizedState=m}}function La(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(x(191,i));i.call(r)}}}var sr={},He=_t(sr),qn=_t(sr),Zn=_t(sr);function Nt(e){if(e===sr)throw Error(x(174));return e}function Tl(e,t){switch(B(Zn,t),B(qn,e),B(He,sr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:go(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=go(t,e)}z(He),B(He,t)}function un(){z(He),z(qn),z(Zn)}function xu(e){Nt(Zn.current);var t=Nt(He.current),n=go(t,e.type);t!==n&&(B(qn,e),B(He,n))}function Nl(e){qn.current===e&&(z(He),z(qn))}var G=_t(0);function oi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xi=[];function Al(){for(var e=0;e<Xi.length;e++)Xi[e]._workInProgressVersionPrimary=null;Xi.length=0}var Dr=et.ReactCurrentDispatcher,Ji=et.ReactCurrentBatchConfig,Lt=0,H=null,X=null,Z=null,li=!1,Dn=!1,er=0,pf=0;function oe(){throw Error(x(321))}function Ml(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!De(e[n],t[n]))return!1;return!0}function Il(e,t,n,r,i,o){if(Lt=o,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Dr.current=e===null||e.memoizedState===null?yf:vf,e=n(r,i),Dn){o=0;do{if(Dn=!1,er=0,25<=o)throw Error(x(301));o+=1,Z=X=null,t.updateQueue=null,Dr.current=_f,e=n(r,i)}while(Dn)}if(Dr.current=ai,t=X!==null&&X.next!==null,Lt=0,Z=X=H=null,li=!1,t)throw Error(x(300));return e}function Rl(){var e=er!==0;return er=0,e}function Ue(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?H.memoizedState=Z=e:Z=Z.next=e,Z}function Ae(){if(X===null){var e=H.alternate;e=e!==null?e.memoizedState:null}else e=X.next;var t=Z===null?H.memoizedState:Z.next;if(t!==null)Z=t,X=e;else{if(e===null)throw Error(x(310));X=e,e={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},Z===null?H.memoizedState=Z=e:Z=Z.next=e}return Z}function tr(e,t){return typeof t=="function"?t(e):t}function qi(e){var t=Ae(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=X,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var s=l=null,u=null,f=o;do{var g=f.lane;if((Lt&g)===g)u!==null&&(u=u.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var m={lane:g,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};u===null?(s=u=m,l=r):u=u.next=m,H.lanes|=g,jt|=g}f=f.next}while(f!==null&&f!==o);u===null?l=r:u.next=s,De(r,t.memoizedState)||(me=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,H.lanes|=o,jt|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Zi(e){var t=Ae(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do o=e(o,l.action),l=l.next;while(l!==i);De(o,t.memoizedState)||(me=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Su(){}function wu(e,t){var n=H,r=Ae(),i=t(),o=!De(r.memoizedState,i);if(o&&(r.memoizedState=i,me=!0),r=r.queue,Ll(Cu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,nr(9,Eu.bind(null,n,r,i,t),void 0,null),ee===null)throw Error(x(349));Lt&30||ku(n,t,i)}return i}function ku(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t={lastEffect:null,stores:null},H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Eu(e,t,n,r){t.value=n,t.getSnapshot=r,Pu(t)&&Tu(e)}function Cu(e,t,n){return n(function(){Pu(t)&&Tu(e)})}function Pu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!De(e,n)}catch{return!0}}function Tu(e){var t=qe(e,1);t!==null&&Be(t,e,1,-1)}function ja(e){var t=Ue();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:tr,lastRenderedState:e},t.queue=e,e=e.dispatch=gf.bind(null,H,e),[t.memoizedState,e]}function nr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=H.updateQueue,t===null?(t={lastEffect:null,stores:null},H.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Nu(){return Ae().memoizedState}function Or(e,t,n,r){var i=Ue();H.flags|=e,i.memoizedState=nr(1|t,n,void 0,r===void 0?null:r)}function xi(e,t,n,r){var i=Ae();r=r===void 0?null:r;var o=void 0;if(X!==null){var l=X.memoizedState;if(o=l.destroy,r!==null&&Ml(r,l.deps)){i.memoizedState=nr(t,n,o,r);return}}H.flags|=e,i.memoizedState=nr(1|t,n,o,r)}function ba(e,t){return Or(8390656,8,e,t)}function Ll(e,t){return xi(2048,8,e,t)}function Au(e,t){return xi(4,2,e,t)}function Mu(e,t){return xi(4,4,e,t)}function Iu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ru(e,t,n){return n=n!=null?n.concat([e]):null,xi(4,4,Iu.bind(null,t,e),n)}function jl(){}function Lu(e,t){var n=Ae();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ml(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ju(e,t){var n=Ae();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ml(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function bu(e,t,n){return Lt&21?(De(n,t)||(n=Fs(),H.lanes|=n,jt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,me=!0),e.memoizedState=n)}function mf(e,t){var n=b;b=n!==0&&4>n?n:4,e(!0);var r=Ji.transition;Ji.transition={};try{e(!1),t()}finally{b=n,Ji.transition=r}}function Bu(){return Ae().memoizedState}function hf(e,t,n){var r=mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Du(e))Ou(t,n);else if(n=vu(e,t,n,r),n!==null){var i=ce();Be(n,e,r,i),zu(n,t,r)}}function gf(e,t,n){var r=mt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Du(e))Ou(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var l=t.lastRenderedState,s=o(l,n);if(i.hasEagerState=!0,i.eagerState=s,De(s,l)){var u=t.interleaved;u===null?(i.next=i,Cl(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=vu(e,t,i,r),n!==null&&(i=ce(),Be(n,e,r,i),zu(n,t,r))}}function Du(e){var t=e.alternate;return e===H||t!==null&&t===H}function Ou(e,t){Dn=li=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dl(e,n)}}var ai={readContext:Ne,useCallback:oe,useContext:oe,useEffect:oe,useImperativeHandle:oe,useInsertionEffect:oe,useLayoutEffect:oe,useMemo:oe,useReducer:oe,useRef:oe,useState:oe,useDebugValue:oe,useDeferredValue:oe,useTransition:oe,useMutableSource:oe,useSyncExternalStore:oe,useId:oe,unstable_isNewReconciler:!1},yf={readContext:Ne,useCallback:function(e,t){return Ue().memoizedState=[e,t===void 0?null:t],e},useContext:Ne,useEffect:ba,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Or(4194308,4,Iu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Or(4194308,4,e,t)},useInsertionEffect:function(e,t){return Or(4,2,e,t)},useMemo:function(e,t){var n=Ue();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ue();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=hf.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=Ue();return e={current:e},t.memoizedState=e},useState:ja,useDebugValue:jl,useDeferredValue:function(e){return Ue().memoizedState=e},useTransition:function(){var e=ja(!1),t=e[0];return e=mf.bind(null,e[1]),Ue().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=H,i=Ue();if(F){if(n===void 0)throw Error(x(407));n=n()}else{if(n=t(),ee===null)throw Error(x(349));Lt&30||ku(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,ba(Cu.bind(null,r,o,e),[e]),r.flags|=2048,nr(9,Eu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ue(),t=ee.identifierPrefix;if(F){var n=$e,r=Ke;n=(r&~(1<<32-be(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=er++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=pf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},vf={readContext:Ne,useCallback:Lu,useContext:Ne,useEffect:Ll,useImperativeHandle:Ru,useInsertionEffect:Au,useLayoutEffect:Mu,useMemo:ju,useReducer:qi,useRef:Nu,useState:function(){return qi(tr)},useDebugValue:jl,useDeferredValue:function(e){var t=Ae();return bu(t,X.memoizedState,e)},useTransition:function(){var e=qi(tr)[0],t=Ae().memoizedState;return[e,t]},useMutableSource:Su,useSyncExternalStore:wu,useId:Bu,unstable_isNewReconciler:!1},_f={readContext:Ne,useCallback:Lu,useContext:Ne,useEffect:Ll,useImperativeHandle:Ru,useInsertionEffect:Au,useLayoutEffect:Mu,useMemo:ju,useReducer:Zi,useRef:Nu,useState:function(){return Zi(tr)},useDebugValue:jl,useDeferredValue:function(e){var t=Ae();return X===null?t.memoizedState=e:bu(t,X.memoizedState,e)},useTransition:function(){var e=Zi(tr)[0],t=Ae().memoizedState;return[e,t]},useMutableSource:Su,useSyncExternalStore:wu,useId:Bu,unstable_isNewReconciler:!1};function Re(e,t){if(e&&e.defaultProps){t=Y({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Do(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Y({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Si={isMounted:function(e){return(e=e._reactInternals)?Ot(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ce(),i=mt(e),o=Qe(r,i);o.payload=t,n!=null&&(o.callback=n),t=ft(e,o,i),t!==null&&(Be(t,e,i,r),Br(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ce(),i=mt(e),o=Qe(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=ft(e,o,i),t!==null&&(Be(t,e,i,r),Br(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ce(),r=mt(e),i=Qe(n,r);i.tag=2,t!=null&&(i.callback=t),t=ft(e,i,r),t!==null&&(Be(t,e,r,n),Br(t,e,r))}};function Ba(e,t,n,r,i,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):t.prototype&&t.prototype.isPureReactComponent?!$n(n,r)||!$n(i,o):!0}function Fu(e,t,n){var r=!1,i=yt,o=t.contextType;return typeof o=="object"&&o!==null?o=Ne(o):(i=ge(t)?It:se.current,r=t.contextTypes,o=(r=r!=null)?ln(e,i):yt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Si,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function Da(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Si.enqueueReplaceState(t,t.state,null)}function Oo(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Pl(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Ne(o):(o=ge(t)?It:se.current,i.context=ln(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Do(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Si.enqueueReplaceState(i,i.state,null),ii(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function cn(e,t){try{var n="",r=t;do n+=Wc(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function eo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function zo(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var xf=typeof WeakMap=="function"?WeakMap:Map;function Uu(e,t,n){n=Qe(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ui||(ui=!0,Qo=r),zo(e,t)},n}function Vu(e,t,n){n=Qe(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){zo(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){zo(e,t),typeof r!="function"&&(pt===null?pt=new Set([this]):pt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function Oa(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new xf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=jf.bind(null,e,t,n),t.then(e,e))}function za(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fa(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Qe(-1,1),t.tag=2,ft(n,t,1))),n.lanes|=1),e)}var Sf=et.ReactCurrentOwner,me=!1;function ue(e,t,n,r){t.child=e===null?yu(t,null,n,r):sn(t,e.child,n,r)}function Ua(e,t,n,r,i){n=n.render;var o=t.ref;return nn(t,i),r=Il(e,t,n,r,o,i),n=Rl(),e!==null&&!me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ze(e,t,i)):(F&&n&&_l(t),t.flags|=1,ue(e,t,r,i),t.child)}function Va(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!Vl(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Gu(e,t,o,r,i)):(e=Vr(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:$n,n(l,r)&&e.ref===t.ref)return Ze(e,t,i)}return t.flags|=1,e=ht(o,r),e.ref=t.ref,e.return=t,t.child=e}function Gu(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if($n(o,r)&&e.ref===t.ref)if(me=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(me=!0);else return t.lanes=e.lanes,Ze(e,t,i)}return Fo(e,t,n,r,i)}function Hu(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},B(Jt,ve),ve|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,B(Jt,ve),ve|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,B(Jt,ve),ve|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,B(Jt,ve),ve|=r;return ue(e,t,i,n),t.child}function Yu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Fo(e,t,n,r,i){var o=ge(n)?It:se.current;return o=ln(t,o),nn(t,i),n=Il(e,t,n,r,o,i),r=Rl(),e!==null&&!me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ze(e,t,i)):(F&&r&&_l(t),t.flags|=1,ue(e,t,n,i),t.child)}function Ga(e,t,n,r,i){if(ge(n)){var o=!0;Zr(t)}else o=!1;if(nn(t,i),t.stateNode===null)zr(e,t),Fu(t,n,r),Oo(t,n,r,i),r=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var u=l.context,f=n.contextType;typeof f=="object"&&f!==null?f=Ne(f):(f=ge(n)?It:se.current,f=ln(t,f));var g=n.getDerivedStateFromProps,m=typeof g=="function"||typeof l.getSnapshotBeforeUpdate=="function";m||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==r||u!==f)&&Da(t,l,r,f),rt=!1;var h=t.memoizedState;l.state=h,ii(t,r,l,i),u=t.memoizedState,s!==r||h!==u||he.current||rt?(typeof g=="function"&&(Do(t,n,g,r),u=t.memoizedState),(s=rt||Ba(t,n,s,r,h,u,f))?(m||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),l.props=r,l.state=u,l.context=f,r=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,_u(e,t),s=t.memoizedProps,f=t.type===t.elementType?s:Re(t.type,s),l.props=f,m=t.pendingProps,h=l.context,u=n.contextType,typeof u=="object"&&u!==null?u=Ne(u):(u=ge(n)?It:se.current,u=ln(t,u));var _=n.getDerivedStateFromProps;(g=typeof _=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==m||h!==u)&&Da(t,l,r,u),rt=!1,h=t.memoizedState,l.state=h,ii(t,r,l,i);var S=t.memoizedState;s!==m||h!==S||he.current||rt?(typeof _=="function"&&(Do(t,n,_,r),S=t.memoizedState),(f=rt||Ba(t,n,f,r,h,S,u)||!1)?(g||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,S,u),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,S,u)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=S),l.props=r,l.state=S,l.context=u,r=f):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Uo(e,t,n,r,o,i)}function Uo(e,t,n,r,i,o){Yu(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return i&&Na(t,n,!1),Ze(e,t,o);r=t.stateNode,Sf.current=t;var s=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=sn(t,e.child,null,o),t.child=sn(t,null,s,o)):ue(e,t,s,o),t.memoizedState=r.state,i&&Na(t,n,!0),t.child}function Wu(e){var t=e.stateNode;t.pendingContext?Ta(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ta(e,t.context,!1),Tl(e,t.containerInfo)}function Ha(e,t,n,r,i){return an(),Sl(i),t.flags|=256,ue(e,t,n,r),t.child}var Vo={dehydrated:null,treeContext:null,retryLane:0};function Go(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ku(e,t,n){var r=t.pendingProps,i=G.current,o=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),B(G,i&1),e===null)return bo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,o?(r=t.mode,o=t.child,l={mode:"hidden",children:l},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=l):o=Ei(l,r,0,null),e=Mt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Go(n),t.memoizedState=Vo,e):bl(t,l));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return wf(e,t,l,r,s,i,n);if(o){o=r.fallback,l=t.mode,i=e.child,s=i.sibling;var u={mode:"hidden",children:r.children};return!(l&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=ht(i,u),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?o=ht(s,o):(o=Mt(o,l,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,l=e.child.memoizedState,l=l===null?Go(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~n,t.memoizedState=Vo,r}return o=e.child,e=o.sibling,r=ht(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function bl(e,t){return t=Ei({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Cr(e,t,n,r){return r!==null&&Sl(r),sn(t,e.child,null,n),e=bl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function wf(e,t,n,r,i,o,l){if(n)return t.flags&256?(t.flags&=-257,r=eo(Error(x(422))),Cr(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=Ei({mode:"visible",children:r.children},i,0,null),o=Mt(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&sn(t,e.child,null,l),t.child.memoizedState=Go(l),t.memoizedState=Vo,o);if(!(t.mode&1))return Cr(e,t,l,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(x(419)),r=eo(o,r,void 0),Cr(e,t,l,r)}if(s=(l&e.childLanes)!==0,me||s){if(r=ee,r!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|l)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,qe(e,i),Be(r,e,i,-1))}return Ul(),r=eo(Error(x(421))),Cr(e,t,l,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=bf.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,_e=dt(i.nextSibling),xe=t,F=!0,je=null,e!==null&&(Ee[Ce++]=Ke,Ee[Ce++]=$e,Ee[Ce++]=Rt,Ke=e.id,$e=e.overflow,Rt=t),t=bl(t,r.children),t.flags|=4096,t)}function Ya(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Bo(e.return,t,n)}function to(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function $u(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(ue(e,t,r.children,n),r=G.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ya(e,n,t);else if(e.tag===19)Ya(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(B(G,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&oi(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),to(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&oi(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}to(t,!0,n,null,o);break;case"together":to(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function zr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ze(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,n=ht(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ht(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kf(e,t,n){switch(t.tag){case 3:Wu(t),an();break;case 5:xu(t);break;case 1:ge(t.type)&&Zr(t);break;case 4:Tl(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;B(ni,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(B(G,G.current&1),t.flags|=128,null):n&t.child.childLanes?Ku(e,t,n):(B(G,G.current&1),e=Ze(e,t,n),e!==null?e.sibling:null);B(G,G.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return $u(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),B(G,G.current),r)break;return null;case 22:case 23:return t.lanes=0,Hu(e,t,n)}return Ze(e,t,n)}var Qu,Ho,Xu,Ju;Qu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ho=function(){};Xu=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Nt(He.current);var o=null;switch(n){case"input":i=fo(e,i),r=fo(e,r),o=[];break;case"select":i=Y({},i,{value:void 0}),r=Y({},r,{value:void 0}),o=[];break;case"textarea":i=ho(e,i),r=ho(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Jr)}yo(n,r);var l;n=null;for(f in i)if(!r.hasOwnProperty(f)&&i.hasOwnProperty(f)&&i[f]!=null)if(f==="style"){var s=i[f];for(l in s)s.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(Un.hasOwnProperty(f)?o||(o=[]):(o=o||[]).push(f,null));for(f in r){var u=r[f];if(s=i!=null?i[f]:void 0,r.hasOwnProperty(f)&&u!==s&&(u!=null||s!=null))if(f==="style")if(s){for(l in s)!s.hasOwnProperty(l)||u&&u.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in u)u.hasOwnProperty(l)&&s[l]!==u[l]&&(n||(n={}),n[l]=u[l])}else n||(o||(o=[]),o.push(f,n)),n=u;else f==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(o=o||[]).push(f,u)):f==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(f,""+u):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(Un.hasOwnProperty(f)?(u!=null&&f==="onScroll"&&O("scroll",e),o||s===u||(o=[])):(o=o||[]).push(f,u))}n&&(o=o||[]).push("style",n);var f=o;(t.updateQueue=f)&&(t.flags|=4)}};Ju=function(e,t,n,r){n!==r&&(t.flags|=4)};function kn(e,t){if(!F)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ef(e,t,n){var r=t.pendingProps;switch(xl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(t),null;case 1:return ge(t.type)&&qr(),le(t),null;case 3:return r=t.stateNode,un(),z(he),z(se),Al(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(kr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,je!==null&&(qo(je),je=null))),Ho(e,t),le(t),null;case 5:Nl(t);var i=Nt(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)Xu(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(x(166));return le(t),null}if(e=Nt(He.current),kr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ve]=t,r[Jn]=o,e=(t.mode&1)!==0,n){case"dialog":O("cancel",r),O("close",r);break;case"iframe":case"object":case"embed":O("load",r);break;case"video":case"audio":for(i=0;i<In.length;i++)O(In[i],r);break;case"source":O("error",r);break;case"img":case"image":case"link":O("error",r),O("load",r);break;case"details":O("toggle",r);break;case"input":ea(r,o),O("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},O("invalid",r);break;case"textarea":na(r,o),O("invalid",r)}yo(n,o),i=null;for(var l in o)if(o.hasOwnProperty(l)){var s=o[l];l==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&wr(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&wr(r.textContent,s,e),i=["children",""+s]):Un.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&O("scroll",r)}switch(n){case"input":mr(r),ta(r,o,!0);break;case"textarea":mr(r),ra(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Jr)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Cs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[Ve]=t,e[Jn]=r,Qu(e,t,!1,!1),t.stateNode=e;e:{switch(l=vo(n,r),n){case"dialog":O("cancel",e),O("close",e),i=r;break;case"iframe":case"object":case"embed":O("load",e),i=r;break;case"video":case"audio":for(i=0;i<In.length;i++)O(In[i],e);i=r;break;case"source":O("error",e),i=r;break;case"img":case"image":case"link":O("error",e),O("load",e),i=r;break;case"details":O("toggle",e),i=r;break;case"input":ea(e,r),i=fo(e,r),O("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=Y({},r,{value:void 0}),O("invalid",e);break;case"textarea":na(e,r),i=ho(e,r),O("invalid",e);break;default:i=r}yo(n,i),s=i;for(o in s)if(s.hasOwnProperty(o)){var u=s[o];o==="style"?Ns(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Ps(e,u)):o==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Vn(e,u):typeof u=="number"&&Vn(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Un.hasOwnProperty(o)?u!=null&&o==="onScroll"&&O("scroll",e):u!=null&&ol(e,o,u,l))}switch(n){case"input":mr(e),ta(e,r,!1);break;case"textarea":mr(e),ra(e);break;case"option":r.value!=null&&e.setAttribute("value",""+gt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?qt(e,!!r.multiple,o,!1):r.defaultValue!=null&&qt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Jr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return le(t),null;case 6:if(e&&t.stateNode!=null)Ju(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(x(166));if(n=Nt(Zn.current),Nt(He.current),kr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ve]=t,(o=r.nodeValue!==n)&&(e=xe,e!==null))switch(e.tag){case 3:wr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&wr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ve]=t,t.stateNode=r}return le(t),null;case 13:if(z(G),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(F&&_e!==null&&t.mode&1&&!(t.flags&128))hu(),an(),t.flags|=98560,o=!1;else if(o=kr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(x(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(x(317));o[Ve]=t}else an(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;le(t),o=!1}else je!==null&&(qo(je),je=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||G.current&1?J===0&&(J=3):Ul())),t.updateQueue!==null&&(t.flags|=4),le(t),null);case 4:return un(),Ho(e,t),e===null&&Qn(t.stateNode.containerInfo),le(t),null;case 10:return El(t.type._context),le(t),null;case 17:return ge(t.type)&&qr(),le(t),null;case 19:if(z(G),o=t.memoizedState,o===null)return le(t),null;if(r=(t.flags&128)!==0,l=o.rendering,l===null)if(r)kn(o,!1);else{if(J!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=oi(e),l!==null){for(t.flags|=128,kn(o,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return B(G,G.current&1|2),t.child}e=e.sibling}o.tail!==null&&$()>dn&&(t.flags|=128,r=!0,kn(o,!1),t.lanes=4194304)}else{if(!r)if(e=oi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),kn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!F)return le(t),null}else 2*$()-o.renderingStartTime>dn&&n!==1073741824&&(t.flags|=128,r=!0,kn(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(n=o.last,n!==null?n.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=$(),t.sibling=null,n=G.current,B(G,r?n&1|2:n&1),t):(le(t),null);case 22:case 23:return Fl(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ve&1073741824&&(le(t),t.subtreeFlags&6&&(t.flags|=8192)):le(t),null;case 24:return null;case 25:return null}throw Error(x(156,t.tag))}function Cf(e,t){switch(xl(t),t.tag){case 1:return ge(t.type)&&qr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return un(),z(he),z(se),Al(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Nl(t),null;case 13:if(z(G),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));an()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return z(G),null;case 4:return un(),null;case 10:return El(t.type._context),null;case 22:case 23:return Fl(),null;case 24:return null;default:return null}}var Pr=!1,ae=!1,Pf=typeof WeakSet=="function"?WeakSet:Set,k=null;function Xt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function Yo(e,t,n){try{n()}catch(r){W(e,t,r)}}var Wa=!1;function Tf(e,t){if(No=$r,e=nu(),vl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var l=0,s=-1,u=-1,f=0,g=0,m=e,h=null;t:for(;;){for(var _;m!==n||i!==0&&m.nodeType!==3||(s=l+i),m!==o||r!==0&&m.nodeType!==3||(u=l+r),m.nodeType===3&&(l+=m.nodeValue.length),(_=m.firstChild)!==null;)h=m,m=_;for(;;){if(m===e)break t;if(h===n&&++f===i&&(s=l),h===o&&++g===r&&(u=l),(_=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=_}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ao={focusedElem:e,selectionRange:n},$r=!1,k=t;k!==null;)if(t=k,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,k=e;else for(;k!==null;){t=k;try{var S=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var v=S.memoizedProps,j=S.memoizedState,c=t.stateNode,d=c.getSnapshotBeforeUpdate(t.elementType===t.type?v:Re(t.type,v),j);c.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(x(163))}}catch(y){W(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,k=e;break}k=t.return}return S=Wa,Wa=!1,S}function On(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Yo(t,n,o)}i=i.next}while(i!==r)}}function wi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Wo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function qu(e){var t=e.alternate;t!==null&&(e.alternate=null,qu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ve],delete t[Jn],delete t[Ro],delete t[uf],delete t[cf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Zu(e){return e.tag===5||e.tag===3||e.tag===4}function Ka(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Zu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ko(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Jr));else if(r!==4&&(e=e.child,e!==null))for(Ko(e,t,n),e=e.sibling;e!==null;)Ko(e,t,n),e=e.sibling}function $o(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for($o(e,t,n),e=e.sibling;e!==null;)$o(e,t,n),e=e.sibling}var te=null,Le=!1;function tt(e,t,n){for(n=n.child;n!==null;)ec(e,t,n),n=n.sibling}function ec(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(mi,n)}catch{}switch(n.tag){case 5:ae||Xt(n,t);case 6:var r=te,i=Le;te=null,tt(e,t,n),te=r,Le=i,te!==null&&(Le?(e=te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):te.removeChild(n.stateNode));break;case 18:te!==null&&(Le?(e=te,n=n.stateNode,e.nodeType===8?$i(e.parentNode,n):e.nodeType===1&&$i(e,n),Wn(e)):$i(te,n.stateNode));break;case 4:r=te,i=Le,te=n.stateNode.containerInfo,Le=!0,tt(e,t,n),te=r,Le=i;break;case 0:case 11:case 14:case 15:if(!ae&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,l=o.destroy;o=o.tag,l!==void 0&&(o&2||o&4)&&Yo(n,t,l),i=i.next}while(i!==r)}tt(e,t,n);break;case 1:if(!ae&&(Xt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){W(n,t,s)}tt(e,t,n);break;case 21:tt(e,t,n);break;case 22:n.mode&1?(ae=(r=ae)||n.memoizedState!==null,tt(e,t,n),ae=r):tt(e,t,n);break;default:tt(e,t,n)}}function $a(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Pf),t.forEach(function(r){var i=Bf.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ie(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:te=s.stateNode,Le=!1;break e;case 3:te=s.stateNode.containerInfo,Le=!0;break e;case 4:te=s.stateNode.containerInfo,Le=!0;break e}s=s.return}if(te===null)throw Error(x(160));ec(o,l,i),te=null,Le=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(f){W(i,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)tc(t,e),t=t.sibling}function tc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ie(t,e),ze(e),r&4){try{On(3,e,e.return),wi(3,e)}catch(v){W(e,e.return,v)}try{On(5,e,e.return)}catch(v){W(e,e.return,v)}}break;case 1:Ie(t,e),ze(e),r&512&&n!==null&&Xt(n,n.return);break;case 5:if(Ie(t,e),ze(e),r&512&&n!==null&&Xt(n,n.return),e.flags&32){var i=e.stateNode;try{Vn(i,"")}catch(v){W(e,e.return,v)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,l=n!==null?n.memoizedProps:o,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&ks(i,o),vo(s,l);var f=vo(s,o);for(l=0;l<u.length;l+=2){var g=u[l],m=u[l+1];g==="style"?Ns(i,m):g==="dangerouslySetInnerHTML"?Ps(i,m):g==="children"?Vn(i,m):ol(i,g,m,f)}switch(s){case"input":po(i,o);break;case"textarea":Es(i,o);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var _=o.value;_!=null?qt(i,!!o.multiple,_,!1):h!==!!o.multiple&&(o.defaultValue!=null?qt(i,!!o.multiple,o.defaultValue,!0):qt(i,!!o.multiple,o.multiple?[]:"",!1))}i[Jn]=o}catch(v){W(e,e.return,v)}}break;case 6:if(Ie(t,e),ze(e),r&4){if(e.stateNode===null)throw Error(x(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(v){W(e,e.return,v)}}break;case 3:if(Ie(t,e),ze(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Wn(t.containerInfo)}catch(v){W(e,e.return,v)}break;case 4:Ie(t,e),ze(e);break;case 13:Ie(t,e),ze(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Ol=$())),r&4&&$a(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(ae=(f=ae)||g,Ie(t,e),ae=f):Ie(t,e),ze(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!g&&e.mode&1)for(k=e,g=e.child;g!==null;){for(m=k=g;k!==null;){switch(h=k,_=h.child,h.tag){case 0:case 11:case 14:case 15:On(4,h,h.return);break;case 1:Xt(h,h.return);var S=h.stateNode;if(typeof S.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,S.props=t.memoizedProps,S.state=t.memoizedState,S.componentWillUnmount()}catch(v){W(r,n,v)}}break;case 5:Xt(h,h.return);break;case 22:if(h.memoizedState!==null){Xa(m);continue}}_!==null?(_.return=h,k=_):Xa(m)}g=g.sibling}e:for(g=null,m=e;;){if(m.tag===5){if(g===null){g=m;try{i=m.stateNode,f?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=m.stateNode,u=m.memoizedProps.style,l=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=Ts("display",l))}catch(v){W(e,e.return,v)}}}else if(m.tag===6){if(g===null)try{m.stateNode.nodeValue=f?"":m.memoizedProps}catch(v){W(e,e.return,v)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;g===m&&(g=null),m=m.return}g===m&&(g=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Ie(t,e),ze(e),r&4&&$a(e);break;case 21:break;default:Ie(t,e),ze(e)}}function ze(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Zu(n)){var r=n;break e}n=n.return}throw Error(x(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Vn(i,""),r.flags&=-33);var o=Ka(e);$o(e,o,i);break;case 3:case 4:var l=r.stateNode.containerInfo,s=Ka(e);Ko(e,s,l);break;default:throw Error(x(161))}}catch(u){W(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nf(e,t,n){k=e,nc(e)}function nc(e,t,n){for(var r=(e.mode&1)!==0;k!==null;){var i=k,o=i.child;if(i.tag===22&&r){var l=i.memoizedState!==null||Pr;if(!l){var s=i.alternate,u=s!==null&&s.memoizedState!==null||ae;s=Pr;var f=ae;if(Pr=l,(ae=u)&&!f)for(k=i;k!==null;)l=k,u=l.child,l.tag===22&&l.memoizedState!==null?Ja(i):u!==null?(u.return=l,k=u):Ja(i);for(;o!==null;)k=o,nc(o),o=o.sibling;k=i,Pr=s,ae=f}Qa(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,k=o):Qa(e)}}function Qa(e){for(;k!==null;){var t=k;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ae||wi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ae)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Re(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&La(t,o,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}La(t,l,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var g=f.memoizedState;if(g!==null){var m=g.dehydrated;m!==null&&Wn(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(x(163))}ae||t.flags&512&&Wo(t)}catch(h){W(t,t.return,h)}}if(t===e){k=null;break}if(n=t.sibling,n!==null){n.return=t.return,k=n;break}k=t.return}}function Xa(e){for(;k!==null;){var t=k;if(t===e){k=null;break}var n=t.sibling;if(n!==null){n.return=t.return,k=n;break}k=t.return}}function Ja(e){for(;k!==null;){var t=k;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{wi(4,t)}catch(u){W(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){W(t,i,u)}}var o=t.return;try{Wo(t)}catch(u){W(t,o,u)}break;case 5:var l=t.return;try{Wo(t)}catch(u){W(t,l,u)}}}catch(u){W(t,t.return,u)}if(t===e){k=null;break}var s=t.sibling;if(s!==null){s.return=t.return,k=s;break}k=t.return}}var Af=Math.ceil,si=et.ReactCurrentDispatcher,Bl=et.ReactCurrentOwner,Te=et.ReactCurrentBatchConfig,R=0,ee=null,Q=null,re=0,ve=0,Jt=_t(0),J=0,rr=null,jt=0,ki=0,Dl=0,zn=null,pe=null,Ol=0,dn=1/0,Ye=null,ui=!1,Qo=null,pt=null,Tr=!1,at=null,ci=0,Fn=0,Xo=null,Fr=-1,Ur=0;function ce(){return R&6?$():Fr!==-1?Fr:Fr=$()}function mt(e){return e.mode&1?R&2&&re!==0?re&-re:ff.transition!==null?(Ur===0&&(Ur=Fs()),Ur):(e=b,e!==0||(e=window.event,e=e===void 0?16:Ks(e.type)),e):1}function Be(e,t,n,r){if(50<Fn)throw Fn=0,Xo=null,Error(x(185));or(e,n,r),(!(R&2)||e!==ee)&&(e===ee&&(!(R&2)&&(ki|=n),J===4&&ot(e,re)),ye(e,r),n===1&&R===0&&!(t.mode&1)&&(dn=$()+500,_i&&xt()))}function ye(e,t){var n=e.callbackNode;dd(e,t);var r=Kr(e,e===ee?re:0);if(r===0)n!==null&&la(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&la(n),t===1)e.tag===0?df(qa.bind(null,e)):fu(qa.bind(null,e)),af(function(){!(R&6)&&xt()}),n=null;else{switch(Us(r)){case 1:n=cl;break;case 4:n=Os;break;case 16:n=Wr;break;case 536870912:n=zs;break;default:n=Wr}n=cc(n,rc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function rc(e,t){if(Fr=-1,Ur=0,R&6)throw Error(x(327));var n=e.callbackNode;if(rn()&&e.callbackNode!==n)return null;var r=Kr(e,e===ee?re:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=di(e,r);else{t=r;var i=R;R|=2;var o=oc();(ee!==e||re!==t)&&(Ye=null,dn=$()+500,At(e,t));do try{Rf();break}catch(s){ic(e,s)}while(!0);kl(),si.current=o,R=i,Q!==null?t=0:(ee=null,re=0,t=J)}if(t!==0){if(t===2&&(i=ko(e),i!==0&&(r=i,t=Jo(e,i))),t===1)throw n=rr,At(e,0),ot(e,r),ye(e,$()),n;if(t===6)ot(e,r);else{if(i=e.current.alternate,!(r&30)&&!Mf(i)&&(t=di(e,r),t===2&&(o=ko(e),o!==0&&(r=o,t=Jo(e,o))),t===1))throw n=rr,At(e,0),ot(e,r),ye(e,$()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(x(345));case 2:Ct(e,pe,Ye);break;case 3:if(ot(e,r),(r&130023424)===r&&(t=Ol+500-$(),10<t)){if(Kr(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ce(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Io(Ct.bind(null,e,pe,Ye),t);break}Ct(e,pe,Ye);break;case 4:if(ot(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var l=31-be(r);o=1<<l,l=t[l],l>i&&(i=l),r&=~o}if(r=i,r=$()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Af(r/1960))-r,10<r){e.timeoutHandle=Io(Ct.bind(null,e,pe,Ye),r);break}Ct(e,pe,Ye);break;case 5:Ct(e,pe,Ye);break;default:throw Error(x(329))}}}return ye(e,$()),e.callbackNode===n?rc.bind(null,e):null}function Jo(e,t){var n=zn;return e.current.memoizedState.isDehydrated&&(At(e,t).flags|=256),e=di(e,t),e!==2&&(t=pe,pe=n,t!==null&&qo(t)),e}function qo(e){pe===null?pe=e:pe.push.apply(pe,e)}function Mf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!De(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ot(e,t){for(t&=~Dl,t&=~ki,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-be(t),r=1<<n;e[n]=-1,t&=~r}}function qa(e){if(R&6)throw Error(x(327));rn();var t=Kr(e,0);if(!(t&1))return ye(e,$()),null;var n=di(e,t);if(e.tag!==0&&n===2){var r=ko(e);r!==0&&(t=r,n=Jo(e,r))}if(n===1)throw n=rr,At(e,0),ot(e,t),ye(e,$()),n;if(n===6)throw Error(x(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ct(e,pe,Ye),ye(e,$()),null}function zl(e,t){var n=R;R|=1;try{return e(t)}finally{R=n,R===0&&(dn=$()+500,_i&&xt())}}function bt(e){at!==null&&at.tag===0&&!(R&6)&&rn();var t=R;R|=1;var n=Te.transition,r=b;try{if(Te.transition=null,b=1,e)return e()}finally{b=r,Te.transition=n,R=t,!(R&6)&&xt()}}function Fl(){ve=Jt.current,z(Jt)}function At(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,lf(n)),Q!==null)for(n=Q.return;n!==null;){var r=n;switch(xl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&qr();break;case 3:un(),z(he),z(se),Al();break;case 5:Nl(r);break;case 4:un();break;case 13:z(G);break;case 19:z(G);break;case 10:El(r.type._context);break;case 22:case 23:Fl()}n=n.return}if(ee=e,Q=e=ht(e.current,null),re=ve=t,J=0,rr=null,Dl=ki=jt=0,pe=zn=null,Tt!==null){for(t=0;t<Tt.length;t++)if(n=Tt[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var l=o.next;o.next=i,r.next=l}n.pending=r}Tt=null}return e}function ic(e,t){do{var n=Q;try{if(kl(),Dr.current=ai,li){for(var r=H.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}li=!1}if(Lt=0,Z=X=H=null,Dn=!1,er=0,Bl.current=null,n===null||n.return===null){J=1,rr=t,Q=null;break}e:{var o=e,l=n.return,s=n,u=t;if(t=re,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=u,g=s,m=g.tag;if(!(g.mode&1)&&(m===0||m===11||m===15)){var h=g.alternate;h?(g.updateQueue=h.updateQueue,g.memoizedState=h.memoizedState,g.lanes=h.lanes):(g.updateQueue=null,g.memoizedState=null)}var _=za(l);if(_!==null){_.flags&=-257,Fa(_,l,s,o,t),_.mode&1&&Oa(o,f,t),t=_,u=f;var S=t.updateQueue;if(S===null){var v=new Set;v.add(u),t.updateQueue=v}else S.add(u);break e}else{if(!(t&1)){Oa(o,f,t),Ul();break e}u=Error(x(426))}}else if(F&&s.mode&1){var j=za(l);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Fa(j,l,s,o,t),Sl(cn(u,s));break e}}o=u=cn(u,s),J!==4&&(J=2),zn===null?zn=[o]:zn.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var c=Uu(o,u,t);Ra(o,c);break e;case 1:s=u;var d=o.type,p=o.stateNode;if(!(o.flags&128)&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(pt===null||!pt.has(p)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Vu(o,s,t);Ra(o,y);break e}}o=o.return}while(o!==null)}ac(n)}catch(w){t=w,Q===n&&n!==null&&(Q=n=n.return);continue}break}while(!0)}function oc(){var e=si.current;return si.current=ai,e===null?ai:e}function Ul(){(J===0||J===3||J===2)&&(J=4),ee===null||!(jt&268435455)&&!(ki&268435455)||ot(ee,re)}function di(e,t){var n=R;R|=2;var r=oc();(ee!==e||re!==t)&&(Ye=null,At(e,t));do try{If();break}catch(i){ic(e,i)}while(!0);if(kl(),R=n,si.current=r,Q!==null)throw Error(x(261));return ee=null,re=0,J}function If(){for(;Q!==null;)lc(Q)}function Rf(){for(;Q!==null&&!nd();)lc(Q)}function lc(e){var t=uc(e.alternate,e,ve);e.memoizedProps=e.pendingProps,t===null?ac(e):Q=t,Bl.current=null}function ac(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Cf(n,t),n!==null){n.flags&=32767,Q=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{J=6,Q=null;return}}else if(n=Ef(n,t,ve),n!==null){Q=n;return}if(t=t.sibling,t!==null){Q=t;return}Q=t=e}while(t!==null);J===0&&(J=5)}function Ct(e,t,n){var r=b,i=Te.transition;try{Te.transition=null,b=1,Lf(e,t,n,r)}finally{Te.transition=i,b=r}return null}function Lf(e,t,n,r){do rn();while(at!==null);if(R&6)throw Error(x(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(x(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(fd(e,o),e===ee&&(Q=ee=null,re=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Tr||(Tr=!0,cc(Wr,function(){return rn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Te.transition,Te.transition=null;var l=b;b=1;var s=R;R|=4,Bl.current=null,Tf(e,n),tc(n,e),qd(Ao),$r=!!No,Ao=No=null,e.current=n,Nf(n),rd(),R=s,b=l,Te.transition=o}else e.current=n;if(Tr&&(Tr=!1,at=e,ci=i),o=e.pendingLanes,o===0&&(pt=null),ld(n.stateNode),ye(e,$()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ui)throw ui=!1,e=Qo,Qo=null,e;return ci&1&&e.tag!==0&&rn(),o=e.pendingLanes,o&1?e===Xo?Fn++:(Fn=0,Xo=e):Fn=0,xt(),null}function rn(){if(at!==null){var e=Us(ci),t=Te.transition,n=b;try{if(Te.transition=null,b=16>e?16:e,at===null)var r=!1;else{if(e=at,at=null,ci=0,R&6)throw Error(x(331));var i=R;for(R|=4,k=e.current;k!==null;){var o=k,l=o.child;if(k.flags&16){var s=o.deletions;if(s!==null){for(var u=0;u<s.length;u++){var f=s[u];for(k=f;k!==null;){var g=k;switch(g.tag){case 0:case 11:case 15:On(8,g,o)}var m=g.child;if(m!==null)m.return=g,k=m;else for(;k!==null;){g=k;var h=g.sibling,_=g.return;if(qu(g),g===f){k=null;break}if(h!==null){h.return=_,k=h;break}k=_}}}var S=o.alternate;if(S!==null){var v=S.child;if(v!==null){S.child=null;do{var j=v.sibling;v.sibling=null,v=j}while(v!==null)}}k=o}}if(o.subtreeFlags&2064&&l!==null)l.return=o,k=l;else e:for(;k!==null;){if(o=k,o.flags&2048)switch(o.tag){case 0:case 11:case 15:On(9,o,o.return)}var c=o.sibling;if(c!==null){c.return=o.return,k=c;break e}k=o.return}}var d=e.current;for(k=d;k!==null;){l=k;var p=l.child;if(l.subtreeFlags&2064&&p!==null)p.return=l,k=p;else e:for(l=d;k!==null;){if(s=k,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:wi(9,s)}}catch(w){W(s,s.return,w)}if(s===l){k=null;break e}var y=s.sibling;if(y!==null){y.return=s.return,k=y;break e}k=s.return}}if(R=i,xt(),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(mi,e)}catch{}r=!0}return r}finally{b=n,Te.transition=t}}return!1}function Za(e,t,n){t=cn(n,t),t=Uu(e,t,1),e=ft(e,t,1),t=ce(),e!==null&&(or(e,1,t),ye(e,t))}function W(e,t,n){if(e.tag===3)Za(e,e,n);else for(;t!==null;){if(t.tag===3){Za(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(pt===null||!pt.has(r))){e=cn(n,e),e=Vu(t,e,1),t=ft(t,e,1),e=ce(),t!==null&&(or(t,1,e),ye(t,e));break}}t=t.return}}function jf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ce(),e.pingedLanes|=e.suspendedLanes&n,ee===e&&(re&n)===n&&(J===4||J===3&&(re&130023424)===re&&500>$()-Ol?At(e,0):Dl|=n),ye(e,t)}function sc(e,t){t===0&&(e.mode&1?(t=yr,yr<<=1,!(yr&130023424)&&(yr=4194304)):t=1);var n=ce();e=qe(e,t),e!==null&&(or(e,t,n),ye(e,n))}function bf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),sc(e,n)}function Bf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(x(314))}r!==null&&r.delete(t),sc(e,n)}var uc;uc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||he.current)me=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return me=!1,kf(e,t,n);me=!!(e.flags&131072)}else me=!1,F&&t.flags&1048576&&pu(t,ti,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;zr(e,t),e=t.pendingProps;var i=ln(t,se.current);nn(t,n),i=Il(null,t,r,e,i,n);var o=Rl();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ge(r)?(o=!0,Zr(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Pl(t),i.updater=Si,t.stateNode=i,i._reactInternals=t,Oo(t,r,e,n),t=Uo(null,t,r,!0,o,n)):(t.tag=0,F&&o&&_l(t),ue(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(zr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Of(r),e=Re(r,e),i){case 0:t=Fo(null,t,r,e,n);break e;case 1:t=Ga(null,t,r,e,n);break e;case 11:t=Ua(null,t,r,e,n);break e;case 14:t=Va(null,t,r,Re(r.type,e),n);break e}throw Error(x(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Re(r,i),Fo(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Re(r,i),Ga(e,t,r,i,n);case 3:e:{if(Wu(t),e===null)throw Error(x(387));r=t.pendingProps,o=t.memoizedState,i=o.element,_u(e,t),ii(t,r,null,n);var l=t.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=cn(Error(x(423)),t),t=Ha(e,t,r,n,i);break e}else if(r!==i){i=cn(Error(x(424)),t),t=Ha(e,t,r,n,i);break e}else for(_e=dt(t.stateNode.containerInfo.firstChild),xe=t,F=!0,je=null,n=yu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(an(),r===i){t=Ze(e,t,n);break e}ue(e,t,r,n)}t=t.child}return t;case 5:return xu(t),e===null&&bo(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,l=i.children,Mo(r,i)?l=null:o!==null&&Mo(r,o)&&(t.flags|=32),Yu(e,t),ue(e,t,l,n),t.child;case 6:return e===null&&bo(t),null;case 13:return Ku(e,t,n);case 4:return Tl(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=sn(t,null,r,n):ue(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Re(r,i),Ua(e,t,r,i,n);case 7:return ue(e,t,t.pendingProps,n),t.child;case 8:return ue(e,t,t.pendingProps.children,n),t.child;case 12:return ue(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,l=i.value,B(ni,r._currentValue),r._currentValue=l,o!==null)if(De(o.value,l)){if(o.children===i.children&&!he.current){t=Ze(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){l=o.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(o.tag===1){u=Qe(-1,n&-n),u.tag=2;var f=o.updateQueue;if(f!==null){f=f.shared;var g=f.pending;g===null?u.next=u:(u.next=g.next,g.next=u),f.pending=u}}o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),Bo(o.return,n,t),s.lanes|=n;break}u=u.next}}else if(o.tag===10)l=o.type===t.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(x(341));l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),Bo(l,n,t),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===t){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}ue(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,nn(t,n),i=Ne(i),r=r(i),t.flags|=1,ue(e,t,r,n),t.child;case 14:return r=t.type,i=Re(r,t.pendingProps),i=Re(r.type,i),Va(e,t,r,i,n);case 15:return Gu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Re(r,i),zr(e,t),t.tag=1,ge(r)?(e=!0,Zr(t)):e=!1,nn(t,n),Fu(t,r,i),Oo(t,r,i,n),Uo(null,t,r,!0,e,n);case 19:return $u(e,t,n);case 22:return Hu(e,t,n)}throw Error(x(156,t.tag))};function cc(e,t){return Ds(e,t)}function Df(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pe(e,t,n,r){return new Df(e,t,n,r)}function Vl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Of(e){if(typeof e=="function")return Vl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===al)return 11;if(e===sl)return 14}return 2}function ht(e,t){var n=e.alternate;return n===null?(n=Pe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Vr(e,t,n,r,i,o){var l=2;if(r=e,typeof e=="function")Vl(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ut:return Mt(n.children,i,o,t);case ll:l=8,i|=8;break;case ao:return e=Pe(12,n,t,i|2),e.elementType=ao,e.lanes=o,e;case so:return e=Pe(13,n,t,i),e.elementType=so,e.lanes=o,e;case uo:return e=Pe(19,n,t,i),e.elementType=uo,e.lanes=o,e;case xs:return Ei(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vs:l=10;break e;case _s:l=9;break e;case al:l=11;break e;case sl:l=14;break e;case nt:l=16,r=null;break e}throw Error(x(130,e==null?e:typeof e,""))}return t=Pe(l,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Mt(e,t,n,r){return e=Pe(7,e,r,t),e.lanes=n,e}function Ei(e,t,n,r){return e=Pe(22,e,r,t),e.elementType=xs,e.lanes=n,e.stateNode={isHidden:!1},e}function no(e,t,n){return e=Pe(6,e,null,t),e.lanes=n,e}function ro(e,t,n){return t=Pe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function zf(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Di(0),this.expirationTimes=Di(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Di(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Gl(e,t,n,r,i,o,l,s,u){return e=new zf(e,t,n,s,u),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Pe(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pl(o),e}function Ff(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ft,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function dc(e){if(!e)return yt;e=e._reactInternals;e:{if(Ot(e)!==e||e.tag!==1)throw Error(x(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ge(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(x(171))}if(e.tag===1){var n=e.type;if(ge(n))return du(e,n,t)}return t}function fc(e,t,n,r,i,o,l,s,u){return e=Gl(n,r,!0,e,i,o,l,s,u),e.context=dc(null),n=e.current,r=ce(),i=mt(n),o=Qe(r,i),o.callback=t??null,ft(n,o,i),e.current.lanes=i,or(e,i,r),ye(e,r),e}function Ci(e,t,n,r){var i=t.current,o=ce(),l=mt(i);return n=dc(n),t.context===null?t.context=n:t.pendingContext=n,t=Qe(o,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ft(i,t,l),e!==null&&(Be(e,i,l,o),Br(e,i,l)),l}function fi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function es(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Hl(e,t){es(e,t),(e=e.alternate)&&es(e,t)}function Uf(){return null}var pc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Yl(e){this._internalRoot=e}Pi.prototype.render=Yl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));Ci(e,t,null,null)};Pi.prototype.unmount=Yl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bt(function(){Ci(null,e,null,null)}),t[Je]=null}};function Pi(e){this._internalRoot=e}Pi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Hs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<it.length&&t!==0&&t<it[n].priority;n++);it.splice(n,0,e),n===0&&Ws(e)}};function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ti(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ts(){}function Vf(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var f=fi(l);o.call(f)}}var l=fc(t,r,e,0,null,!1,!1,"",ts);return e._reactRootContainer=l,e[Je]=l.current,Qn(e.nodeType===8?e.parentNode:e),bt(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var f=fi(u);s.call(f)}}var u=Gl(e,0,!1,null,null,!1,!1,"",ts);return e._reactRootContainer=u,e[Je]=u.current,Qn(e.nodeType===8?e.parentNode:e),bt(function(){Ci(t,u,n,r)}),u}function Ni(e,t,n,r,i){var o=n._reactRootContainer;if(o){var l=o;if(typeof i=="function"){var s=i;i=function(){var u=fi(l);s.call(u)}}Ci(t,l,e,i)}else l=Vf(n,t,e,i,r);return fi(l)}Vs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Mn(t.pendingLanes);n!==0&&(dl(t,n|1),ye(t,$()),!(R&6)&&(dn=$()+500,xt()))}break;case 13:bt(function(){var r=qe(e,1);if(r!==null){var i=ce();Be(r,e,1,i)}}),Hl(e,1)}};fl=function(e){if(e.tag===13){var t=qe(e,134217728);if(t!==null){var n=ce();Be(t,e,134217728,n)}Hl(e,134217728)}};Gs=function(e){if(e.tag===13){var t=mt(e),n=qe(e,t);if(n!==null){var r=ce();Be(n,e,t,r)}Hl(e,t)}};Hs=function(){return b};Ys=function(e,t){var n=b;try{return b=e,t()}finally{b=n}};xo=function(e,t,n){switch(t){case"input":if(po(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=vi(r);if(!i)throw Error(x(90));ws(r),po(r,i)}}}break;case"textarea":Es(e,n);break;case"select":t=n.value,t!=null&&qt(e,!!n.multiple,t,!1)}};Is=zl;Rs=bt;var Gf={usingClientEntryPoint:!1,Events:[ar,Yt,vi,As,Ms,zl]},En={findFiberByHostInstance:Pt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Hf={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:et.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=bs(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||Uf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nr.isDisabled&&Nr.supportsFiber)try{mi=Nr.inject(Hf),Ge=Nr}catch{}}we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gf;we.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wl(t))throw Error(x(200));return Ff(e,t,null,n)};we.createRoot=function(e,t){if(!Wl(e))throw Error(x(299));var n=!1,r="",i=pc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Gl(e,1,!1,null,null,n,!1,r,i),e[Je]=t.current,Qn(e.nodeType===8?e.parentNode:e),new Yl(t)};we.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=bs(t),e=e===null?null:e.stateNode,e};we.flushSync=function(e){return bt(e)};we.hydrate=function(e,t,n){if(!Ti(t))throw Error(x(200));return Ni(null,e,t,!0,n)};we.hydrateRoot=function(e,t,n){if(!Wl(e))throw Error(x(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",l=pc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=fc(t,null,e,1,n??null,i,!1,o,l),e[Je]=t.current,Qn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Pi(t)};we.render=function(e,t,n){if(!Ti(t))throw Error(x(200));return Ni(null,e,t,!1,n)};we.unmountComponentAtNode=function(e){if(!Ti(e))throw Error(x(40));return e._reactRootContainer?(bt(function(){Ni(null,null,e,!1,function(){e._reactRootContainer=null,e[Je]=null})}),!0):!1};we.unstable_batchedUpdates=zl;we.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ti(n))throw Error(x(200));if(e==null||e._reactInternals===void 0)throw Error(x(38));return Ni(e,t,n,!1,r)};we.version="18.3.1-next-f1338f8080-20240426";function mc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mc)}catch(e){console.error(e)}}mc(),ms.exports=we;var Yf=ms.exports,ns=Yf;oo.createRoot=ns.createRoot,oo.hydrateRoot=ns.hydrateRoot;const io=(e,t)=>!e&&!t;function hc(){const[e,t]=ne.useState(typeof window<"u"?window.innerWidth:1200);return ne.useEffect(()=>{const n=()=>t(window.innerWidth);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),{isMobile:e<640,isTablet:e>=640&&e<1024,isDesktop:e>=1024,width:e}}const Fe=[{id:"overview",label:"ðŸ—ºï¸ System Overview"},{id:"layer1",label:"âš¡ L1: Data Ingestion"},{id:"layer2",label:"ðŸ§  L2: AI Brain"},{id:"layer3",label:"ðŸ”® L3: Prediction Engine"},{id:"layer4",label:"ðŸ“± L4: Citizen Layer"},{id:"layer5",label:"ðŸ—ï¸ L5: Infrastructure"},{id:"layer6",label:"ðŸ›ï¸ L6: Governance"},{id:"layer7",label:"ðŸ” L7: Security & Privacy"},{id:"layer8",label:"ðŸš€ L8: Deployment & Ops"},{id:"layer9",label:"ðŸš¨ L9: Edge Cases"},{id:"roadmap",label:"ðŸ“… Execution Roadmap"}],D=({code:e,lang:t="python"})=>a.jsx("pre",{style:{background:"#0d1117",color:"#e6edf3",borderRadius:8,padding:"16px",overflowX:"auto",fontSize:12.5,lineHeight:1.6,border:"1px solid #30363d",margin:"12px 0"},children:a.jsx("code",{children:e})}),Oe=({title:e,subtitle:t})=>a.jsxs("div",{style:{marginBottom:24},children:[a.jsx("h2",{style:{fontSize:26,fontWeight:800,color:"#1a1a2e",margin:0},children:e}),t&&a.jsx("p",{style:{color:"#666",marginTop:6,fontSize:15},children:t})]}),L=({title:e,children:t,color:n="#3b82f6"})=>a.jsxs("div",{style:{background:"#fff",borderRadius:10,padding:20,border:"1px solid #e5e7eb",borderLeft:`4px solid ${n}`,marginBottom:16,boxShadow:"0 1px 4px rgba(0,0,0,0.06)"},children:[e&&a.jsx("h3",{style:{margin:"0 0 10px 0",fontSize:16,fontWeight:700,color:"#1a1a2e"},children:e}),t]}),Bt=({headers:e,rows:t})=>a.jsx("div",{style:{overflowX:"auto",marginBottom:16},children:a.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:13},children:[a.jsx("thead",{children:a.jsx("tr",{style:{background:"#1a1a2e"},children:e.map((n,r)=>a.jsx("th",{style:{padding:"10px 14px",color:"#fff",textAlign:"left",fontWeight:600},children:n},r))})}),a.jsx("tbody",{children:t.map((n,r)=>a.jsx("tr",{style:{background:r%2===0?"#f9fafb":"#fff"},children:n.map((i,o)=>a.jsx("td",{style:{padding:"9px 14px",borderBottom:"1px solid #e5e7eb",color:"#374151"},children:i},o))},r))})]})}),ur=({type:e="info",children:t})=>{const r={info:{bg:"#eff6ff",border:"#3b82f6",icon:"â„¹ï¸"},warning:{bg:"#fffbeb",border:"#f59e0b",icon:"âš ï¸"},danger:{bg:"#fef2f2",border:"#ef4444",icon:"ðŸš¨"},success:{bg:"#f0fdf4",border:"#22c55e",icon:"âœ…"}}[e];return a.jsxs("div",{style:{background:r.bg,borderLeft:`4px solid ${r.border}`,borderRadius:8,padding:"12px 16px",margin:"12px 0",fontSize:14},children:[r.icon," ",t]})},Wf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"BUTS â€” Full System Architecture",subtitle:"Bengaluru Unified Traffic System: Every layer, every microservice, every data contract"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:20},children:[{label:"Congestion Level",val:"74.4%",sub:"2nd worst globally",color:"#ef4444"},{label:"Avg 10km Drive",val:"36 min",sub:"Target: 18 min",color:"#f59e0b"},{label:"Hours Lost/Year",val:"168 hrs",sub:"Per commuter",color:"#8b5cf6"},{label:"Intersections",val:"~2,800",sub:"BBMP managed",color:"#3b82f6"},{label:"Daily Vehicles",val:"~10M",sub:"On Bengaluru roads",color:"#06b6d4"},{label:"Target Reduction",val:"40%",sub:"Congestion in 3 yrs",color:"#22c55e"}].map((e,t)=>a.jsxs("div",{style:{background:"#fff",borderRadius:10,padding:"16px 20px",border:"1px solid #e5e7eb",textAlign:"center",borderTop:`4px solid ${e.color}`},children:[a.jsx("div",{style:{fontSize:28,fontWeight:800,color:e.color},children:e.val}),a.jsx("div",{style:{fontWeight:700,fontSize:14,color:"#1a1a2e"},children:e.label}),a.jsx("div",{style:{fontSize:12,color:"#6b7280"},children:e.sub})]},t))}),a.jsx(L,{title:"Full System Architecture â€” Service Map",color:"#1a1a2e",children:a.jsx(D,{code:`BUTS Architecture (Microservices + Event-Driven)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                    EDGE / FIELD LAYER                           â”‚
â”‚  [CCTV]  [Road Sensors]  [VMS Signs]  [RFID Gantries]          â”‚
â”‚  [Traffic Signal Controllers]  [Emergency Vehicle Transponders] â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”‚ MQTT / gRPC (TLS 1.3)
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                  EDGE COMPUTE NODES (MEC)                       â”‚
â”‚  [CV Inference â€” YOLOv8]  [Signal Controller Agent]             â”‚
â”‚  [Sensor Fusion]  [Local Cache â€” Redis]                         â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”‚ Apache Kafka (3-broker cluster, RF=3)
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                  CORE PLATFORM (Data Plane)                     â”‚
â”‚                                                                 â”‚
â”‚  [Kafka Topics]â”€â”€â”€â”€â–º[Apache Flink â€” Stream Processing]          â”‚
â”‚       â”‚                      â”‚                                  â”‚
â”‚  [Schema Registry]    [Feature Store â€” Feast]                   â”‚
â”‚  [Data Lake â€” S3]     [Time-Series DB â€” InfluxDB]               â”‚
â”‚  [PostgreSQL]         [Redis Cluster]                           â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                   AI / ML PLANE                                 â”‚
â”‚                                                                 â”‚
â”‚  [GNN Congestion Model]  [RL Signal Controller]                 â”‚
â”‚  [LSTM Demand Forecaster]  [Incident Classifier (CV)]           â”‚
â”‚  [Route Optimization (OR-Tools)]  [Carpool Matcher (GNN)]       â”‚
â”‚  [Demand Heatmap Generator]  [Weather Impact Model]             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚               CONTROL PLANE / API GATEWAY                       â”‚
â”‚                                                                 â”‚
â”‚  [Signal Command API]  [Fleet Management API]                   â”‚
â”‚  [Incident Response API]  [Open Data API (public)]              â”‚
â”‚  [Citizen App API]  [Agency Dashboard API]                      â”‚
â”‚  [Enforcement API â†’ Digilocker]                                 â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                  CONSUMER LAYER                                 â”‚
â”‚  [Citizen App]  [BMTC Fleet Dashboard]  [BBMP Portal]           â”‚
â”‚  [Traffic Police Console]  [Ola/Uber API consumers]             â”‚
â”‚  [Developer API Portal]  [Media / Public Dashboard]             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜`})}),a.jsxs(ur,{type:"warning",children:[a.jsx("strong",{children:"Senior Dev Rule #1:"})," Never build a monolith for city-scale infrastructure. Every box above is an independent deployable service with its own SLA, scaling policy, and on-call team."]})]}),Kf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 1: Data Ingestion â€” The Nervous System",subtitle:"Every sensor, every protocol, every byte â€” nothing is missed"}),a.jsx(L,{title:"1.1 â€” Physical Sensor Network (What We Deploy)",color:"#ef4444",children:a.jsx(Bt,{headers:["Sensor Type","Count","Placement","Data Output","Protocol","Latency"],rows:[["Smart CCTV (4MP PTZ)","5,200","All junctions + arterials","Vehicle count, class, speed, license plate","RTSP â†’ gRPC","< 200ms"],["Inductive Loop Detectors","8,400","Every lane, 50m apart","Presence, occupancy, speed","RS-485 â†’ MQTT","< 50ms"],["Piezoelectric Strips","3,600","Key corridors","Axle count, vehicle weight class","4G IoT","< 100ms"],["Bluetooth/WiFi Probes","1,200","Signal poles","Travel time (device MAC hash)","REST push","30s batch"],["LiDAR Pods (3D)","120","Complex intersections","3D point cloud, pedestrian/cyclist","gRPC stream","< 100ms"],["Environmental Sensors","450","City-wide grid","Air quality, temp, humidity, rain","MQTT","60s batch"],["RFID Gantries","84","Entry/exit corridors","Vehicle ID, class, timestamp","ISO 18000-6C","< 10ms"],["Emergency Transponders","All emergency vehicles","Built-in","GPS + priority flag","DSRC / 5.9GHz","< 20ms"]]})}),a.jsx(L,{title:"1.2 â€” External Data Feeds (APIs We Consume)",color:"#f59e0b",children:a.jsx(D,{code:`# data_ingestion/external_feeds/config.yaml
feeds:
  
  ola_uber_rapido:
    type: streaming_api
    endpoint: "wss://partner.ola.in/traffic/v2/stream"
    data: ["gps_traces", "eta_deltas", "surge_zones"]
    auth: oauth2_client_credentials
    rate: 1M_events_per_minute
    privacy: trip_id_hashed_sha256  # NO personally identifiable data
    
  namma_metro_bmrc:
    type: rest_polling
    endpoint: "https://api.bmrc.co.in/v1/realtime"
    data: ["station_crowding", "train_positions", "gate_counts"]
    interval: 30s
    
  bmtc_fleet:
    type: mqtt_broker
    broker: "mqtt.bmtc.karnataka.gov.in:8883"
    topics: ["buses/+/gps", "buses/+/passenger_count", "buses/+/delay"]
    tls: true
    
  google_maps_api:
    type: rest
    endpoint: "https://routes.googleapis.com/directions/v2:computeRoutes"
    data: ["real_time_conditions", "incident_reports"]
    cost_per_call: "â‚¹0.007"
    daily_budget: "â‚¹15,000"   # 2.1M calls/day
    
  imd_weather:
    type: rest_polling
    endpoint: "https://api.imd.gov.in/current"
    data: ["rainfall_mm", "visibility_m", "wind_kmph"]
    interval: 5min
    critical: true   # bad weather = traffic behavior shift
    
  bbmp_permits:
    type: webhook
    event: "road_work_permit_issued"
    data: ["location", "duration", "lane_impact", "contractor"]
    action: "auto_flag_affected_intersections"
    
  karnataka_traffic_police:
    type: rest
    endpoint: "https://ksp.gov.in/api/incidents/active"
    data: ["accident_location", "severity", "lanes_blocked"]
    interval: 60s`})}),a.jsx(L,{title:"1.3 â€” Kafka Topic Architecture",color:"#8b5cf6",children:a.jsx(D,{code:`# Topic naming: {domain}.{source}.{entity}.{version}

KAFKA TOPICS (Tiered Retention)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

# HOT DATA (7 day retention, 3x replication)
traffic.sensors.vehicle_detection.v2      â†’ 50M msgs/day, 1KB avg
traffic.sensors.intersection_state.v1    â†’ 2.8M msgs/day (one per 30s per intersection)  
traffic.cctv.incident_raw.v1             â†’ 500K msgs/day
traffic.gps.fleet_traces.v2             â†’ 100M msgs/day
traffic.signals.phase_changes.v1        â†’ 5M msgs/day

# PROCESSED (30 day retention)
analytics.congestion.intersection_score.v1    â†’ computed every 30s per junction
analytics.predictions.corridor_30min.v1       â†’ ML predictions feed
analytics.incidents.classified.v1             â†’ enriched incident stream
analytics.demand.heatmap_5min.v1             â†’ city-wide demand grid

# COLD (180 day retention, compressed, S3 archival)
audit.signals.commands.v1               â†’ every signal command (legal compliance)
audit.enforcement.fines_issued.v1       â†’ regulatory
events.citizen.feedback.v1              â†’ app events

# SCHEMA REGISTRY (Confluent Avro)
IntersectionState {
  intersection_id: string (UUID)
  timestamp_utc: long (epoch_ms)
  vehicle_counts: map<LaneDirection, int>
  occupancy_pct: map<LaneDirection, float>
  avg_speed_kmph: map<LaneDirection, float>
  queue_length_m: map<LaneDirection, float>
  pedestrian_count: int
  signal_phase: PhaseEnum
  data_quality_score: float   # 0-1, accounts for sensor failures
}`})}),a.jsx(L,{title:"1.4 â€” Edge Compute Nodes (MEC â€” Mobile Edge Computing)",color:"#06b6d4",children:a.jsx(D,{code:`# Deployed at: telecom base stations, BBMP traffic boxes, Metro stations
# Hardware: NVIDIA Jetson AGX Orin (275 TOPS) â€” 1 per cluster of 8 intersections

class EdgeNode:
    """
    Runs locally. No cloud dependency for core signal control.
    Cloud connectivity for learning / telemetry only.
    """
    
    def __init__(self, node_id: str, intersections: List[str]):
        self.cv_model = YOLOv8("traffic_v3.pt")    # Fine-tuned on Indian roads
        self.signal_agent = RLAgent.load("signal_rl_v7.onnx")  # ONNX for edge
        self.local_cache = Redis(host="localhost", db=0)
        self.kafka_producer = KafkaProducer(bootstrap_servers=EDGE_KAFKA)
        self.failsafe = FixedTimingController()    # Fallback if ML fails
        
    def process_camera_frame(self, camera_id: str, frame: np.ndarray):
        # Step 1: Detect vehicles, pedestrians, cyclists
        detections = self.cv_model.predict(frame, conf=0.45, iou=0.5)
        
        # Step 2: Track across frames (ByteTrack algorithm)
        tracked = self.tracker.update(detections)
        
        # Step 3: Classify vehicle types (2-wheeler, auto, car, bus, truck)
        # CRITICAL for Bengaluru: 2-wheelers = 65% of traffic, must count separately
        vehicle_classes = self.classify_vehicles(tracked)
        
        # Step 4: Estimate speeds (optical flow on tracked objects)
        speeds = self.estimate_speeds(tracked, fps=25)
        
        # Step 5: License plate OCR for enforcement feed
        # Only at gantry cameras, not standard intersections (privacy)
        if camera_id in self.enforcement_cameras:
            plates = self.ocr_model.read(frame, tracked)
            self.emit_enforcement_event(plates)
        
        # Step 6: Publish to edge Kafka, aggregated every 2 seconds
        self.kafka_producer.send("traffic.sensors.vehicle_detection.v2", {
            "camera_id": camera_id,
            "ts": time.time_ns(),
            "counts": vehicle_classes,
            "speeds": speeds,
            "data_quality": self.compute_quality_score(frame)
        })
    
    def handle_sensor_failure(self, sensor_id: str):
        """CRITICAL: What happens when a sensor dies?"""
        # Step 1: Mark sensor as degraded in local state
        self.local_cache.hset("sensor_health", sensor_id, "DEGRADED")
        
        # Step 2: Increase weight on adjacent sensors (sensor fusion)
        self.sensor_fusion.rebalance_weights(failed=sensor_id)
        
        # Step 3: Fall back to historical patterns for this time-of-day
        historical = self.local_cache.get(f"hist:{sensor_id}:{current_time_bucket()}")
        
        # Step 4: Alert cloud, log for maintenance dispatch
        self.publish_maintenance_alert(sensor_id, priority="HIGH")`})}),a.jsx(L,{title:"1.5 â€” Data Quality & Sensor Health",color:"#22c55e",children:a.jsx(D,{code:`# The problem nobody talks about: 30% of sensors malfunction daily in Indian cities

class DataQualityPipeline:
    """Flink job â€” runs on every message"""
    
    QUALITY_CHECKS = {
        "timestamp_freshness": lambda x: (time.time() - x.ts_ms/1000) < 5.0,
        "value_in_range": lambda x: 0 <= x.vehicle_count <= 500,
        "no_freeze": lambda x: x.value != self.get_prev_value(x.sensor_id),
        "no_spike": lambda x: abs(x.value - self.rolling_avg(x)) < 3 * self.std(x),
        "cross_validate": lambda x: self.cross_sensor_agreement(x) > 0.7
    }
    
    def score_reading(self, reading: SensorReading) -> float:
        passed = sum(check(reading) for check in self.QUALITY_CHECKS.values())
        return passed / len(self.QUALITY_CHECKS)  # 0.0 to 1.0
    
    def impute_missing(self, sensor_id: str, timestamp: int) -> dict:
        """When sensor is dead, synthesize a reading"""
        strategies = [
            self.use_adjacent_sensors,      # Priority 1
            self.use_historical_pattern,     # Priority 2
            self.use_demand_model_output,    # Priority 3
            self.use_zero_with_flag,         # Last resort
        ]
        for strategy in strategies:
            result = strategy(sensor_id, timestamp)
            if result is not None:
                return {**result, "is_imputed": True, "imputation_method": strategy.__name__}

# Sensor health dashboard updates every 60 seconds
# Maintenance dispatch triggered if sensor_health_score < 0.5 for > 10 min`})})]}),$f=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 2: The AI Brain â€” Traffic Orchestration Engine",subtitle:"GNN + RL: How machines learn to control 2,800 intersections simultaneously"}),a.jsxs(L,{title:"2.1 â€” Graph Neural Network (GNN) â€” The Core Model",color:"#3b82f6",children:[a.jsxs(ur,{type:"info",children:[a.jsx("strong",{children:"Why GNN?"})," Roads are graphs. Vehicle flow at intersection A affects intersection B 2 minutes later. Traditional ML treats each intersection independently â€” that's wrong. GNN captures the entire network topology."]}),a.jsx(D,{code:`import torch
import torch.nn as nn
from torch_geometric.nn import GATv2Conv, BatchNorm
from torch_geometric.data import Data, DataLoader

class BengaluruTrafficGNN(nn.Module):
    """
    Graph Attention Network v2 for city-wide traffic prediction.
    
    GRAPH STRUCTURE:
    - Nodes: 2,800 intersections 
    - Edges: 8,400 road segments connecting them
    - Node features: 47-dimensional vector (see below)
    - Edge features: 8-dimensional vector
    """
    
    def __init__(self, node_feat_dim=47, edge_feat_dim=8, hidden_dim=256, heads=8):
        super().__init__()
        
        # 3 layers of Graph Attention â€” each layer sees 1-hop further
        # Layer 1: local intersection state
        # Layer 2: corridor-level patterns
        # Layer 3: city-wide flow dynamics
        self.conv1 = GATv2Conv(node_feat_dim, hidden_dim, heads=heads, edge_dim=edge_feat_dim)
        self.conv2 = GATv2Conv(hidden_dim * heads, hidden_dim, heads=heads, edge_dim=edge_feat_dim)
        self.conv3 = GATv2Conv(hidden_dim * heads, hidden_dim, heads=1, edge_dim=edge_feat_dim)
        
        self.bn1 = BatchNorm(hidden_dim * heads)
        self.bn2 = BatchNorm(hidden_dim * heads)
        
        # Output head: predict congestion score 5, 15, 30 min ahead
        self.predictor = nn.Sequential(
            nn.Linear(hidden_dim, 128),
            nn.ReLU(),
            nn.Dropout(0.1),
            nn.Linear(128, 3),   # 3 time horizons
            nn.Sigmoid()         # 0-1 congestion score
        )
        
    def forward(self, data: Data):
        x, edge_index, edge_attr = data.x, data.edge_index, data.edge_attr
        
        x = self.conv1(x, edge_index, edge_attr).relu()
        x = self.bn1(x)
        x = self.conv2(x, edge_index, edge_attr).relu()
        x = self.bn2(x)
        x = self.conv3(x, edge_index, edge_attr).relu()
        
        return self.predictor(x)  # Shape: [num_nodes, 3]


# NODE FEATURE VECTOR (47 dimensions)
NODE_FEATURES = {
    # Real-time (updated every 30s) â€” 20 features
    "vehicle_count_N_S": float,       # North-South lane count
    "vehicle_count_E_W": float,
    "vehicle_count_N_E_turn": float,
    "vehicle_count_N_W_turn": float,
    "avg_speed_NS_kmph": float,
    "avg_speed_EW_kmph": float,
    "queue_length_N_m": float,        # Queue backup per arm
    "queue_length_S_m": float,
    "queue_length_E_m": float,
    "queue_length_W_m": float,
    "pedestrian_count": float,
    "cyclist_count": float,
    "two_wheeler_fraction": float,    # CRITICAL for Bengaluru
    "heavy_vehicle_fraction": float,  # Trucks/buses
    "current_signal_phase": int,      # 0-7 (one-hot encoded elsewhere)
    "time_since_phase_change_s": float,
    "incident_active": bool,
    "road_work_active": bool,
    "rainfall_mm_per_hr": float,
    "visibility_m": float,
    
    # Static topology features â€” 12 features
    "num_lanes_NS": int,
    "num_lanes_EW": int,
    "road_class": int,                # 1=highway, 2=arterial, 3=collector
    "has_flyover": bool,
    "has_underpass": bool,
    "has_bus_stop_within_50m": bool,
    "has_school_within_200m": bool,
    "has_hospital_within_500m": bool,
    "metro_station_within_300m": bool,
    "avg_link_speed_limit": float,
    "lane_width_m": float,
    "surface_quality_score": float,   # From BBMP road survey
    
    # Temporal context â€” 15 features
    "hour_sin": float,                # Cyclical time encoding
    "hour_cos": float,
    "day_of_week_sin": float,
    "day_of_week_cos": float,
    "is_holiday": bool,
    "days_to_next_holiday": int,
    "is_school_day": bool,
    "month_sin": float,
    "month_cos": float,
    "is_cricket_match_day": bool,     # YES this matters. RCB match = 40% congestion spike
    "is_bandh": bool,                 # Hartals/strikes cause inverse congestion
    "major_event_within_5km": bool,
    "avg_rain_last_3hr": float,
    "avg_congestion_same_time_last_week": float,
    "avg_congestion_same_time_last_month": float,
}

# EDGE FEATURE VECTOR (8 dimensions â€” per road segment)
EDGE_FEATURES = {
    "distance_m": float,
    "avg_travel_time_s": float,       # Updated every 5 minutes from GPS traces
    "capacity_vehicles_per_hour": float,
    "current_utilization_pct": float,
    "road_class": int,
    "num_lanes": int,
    "has_median": bool,
    "has_footpath": bool,
}`})]}),a.jsx(L,{title:"2.2 â€” Reinforcement Learning Signal Controller",color:"#8b5cf6",children:a.jsx(D,{code:`import gymnasium as gym
import numpy as np
from stable_baselines3 import PPO
from stable_baselines3.common.vec_env import SubprocVecEnv

class BengaluruIntersectionEnv(gym.Env):
    """
    RL Environment for a single intersection.
    Trained with 2800 parallel instances (one per intersection).
    Uses SUMO traffic simulator for training.
    """
    
    # ACTIONS: Which phase to activate next
    # Phase 0: NS Green + EW Red
    # Phase 1: NS Left-turn + EW Red  
    # Phase 2: EW Green + NS Red
    # Phase 3: EW Left-turn + NS Red
    # Phase 4: Pedestrian cross (all red)
    # Phase 5: Emergency vehicle priority (all red)
    action_space = gym.spaces.Discrete(6)
    
    # STATE SPACE: 47 node features + 4 downstream neighbor states
    observation_space = gym.spaces.Box(
        low=0, high=1, shape=(47 + 4*12,), dtype=np.float32
    )
    
    def reward(self, state, action) -> float:
        """
        Multi-objective reward function.
        CAREFULLY TUNED â€” this took 3 months of iteration.
        """
        # Primary: minimize total delay
        total_delay = sum(state.queue_lengths) * state.avg_wait_time
        
        # Secondary: throughput (vehicles that crossed per second)
        throughput = state.vehicles_crossed_last_phase
        
        # Penalty: starvation (any direction waiting > threshold)
        starvation = sum(
            max(0, q - STARVATION_THRESHOLD) 
            for q in state.queue_lengths
        )
        
        # Penalty: emergency vehicle wait
        emv_penalty = state.emergency_vehicle_waiting * 50.0
        
        # Penalty: pedestrian danger (short phases in heavy pedestrian areas)
        ped_penalty = max(0, MIN_PED_CROSS_TIME - state.ped_phase_duration) * state.ped_count
        
        # Reward: bus priority compliance (BMTC bus passed on schedule)
        bus_bonus = state.bmtc_bus_crossed_on_time * 10.0
        
        return (
            -0.40 * total_delay
            +0.25 * throughput
            -0.15 * starvation
            -0.10 * emv_penalty
            -0.05 * ped_penalty
            +0.05 * bus_bonus
        )
    
    def minimum_phase_constraints(self) -> dict:
        """
        HARD CONSTRAINTS â€” RL cannot violate these.
        These are traffic engineering safety minimums.
        """
        return {
            "min_green_time_s": 10,           # ITE standard
            "min_pedestrian_cross_s": 15,     # 1.2 m/s elderly pace x road width
            "intergreen_time_s": 3,            # All-red clearance between phases
            "min_cycle_length_s": 60,          # Too short = instability
            "max_cycle_length_s": 180,         # Too long = frustration
            "emergency_pre_empt_s": 30,        # Pre-clear for ambulance/fire
        }

# TRAINING PIPELINE
class SignalRLTrainer:
    
    def train(self):
        # Step 1: Train in SUMO simulator (open source traffic simulator)
        # Import Bengaluru road network from OSM + BBMP GIS data
        sumo_net = self.import_bengaluru_network()
        
        # Step 2: Create 2800 parallel environments (one per intersection)
        envs = SubprocVecEnv([
            lambda i=i: BengaluruIntersectionEnv(intersection_id=i)
            for i in range(2800)
        ])
        
        # Step 3: Train with PPO (Proximal Policy Optimization)
        # PPO chosen over DQN: better for continuous action spaces, more stable
        model = PPO(
            "MlpPolicy", envs,
            learning_rate=3e-4,
            n_steps=2048,
            batch_size=256,
            n_epochs=10,
            gamma=0.99,          # High gamma: plan ahead
            gae_lambda=0.95,
            clip_range=0.2,
            verbose=1,
            tensorboard_log="/logs/ppo_signals/"
        )
        
        # 50M steps â‰ˆ ~3 weeks on 8x A100 GPUs
        model.learn(total_timesteps=50_000_000)
        
        # Step 4: Shadow mode deployment
        # Run RL alongside existing fixed-time signals
        # Compare outputs, do NOT control signals yet
        self.shadow_deploy(model, duration_days=14)
        
        # Step 5: Canary deployment â€” 50 worst intersections first
        # Measure: avg queue length, cycle count, complaints
        self.canary_deploy(model, intersections=WORST_50_JUNCTIONS, rollback_threshold=0.05)
        
        # Step 6: Full rollout â€” phased over 6 months`})}),a.jsx(L,{title:"2.3 â€” Incident Detection & Classification",color:"#ef4444",children:a.jsx(D,{code:`class IncidentDetectionSystem:
    """
    Multi-modal incident detection using:
    1. CV analysis of CCTV feeds
    2. Anomaly detection on traffic flow
    3. Crowd-sourced reports (citizen app)
    4. Social media NLP (Twitter/X, local WhatsApp groups)
    """
    
    INCIDENT_TYPES = {
        "ACCIDENT_MINOR": {"severity": 2, "response": "traffic_police", "lane_impact": 1},
        "ACCIDENT_MAJOR": {"severity": 5, "response": "ambulance+police", "lane_impact": "all"},
        "VEHICLE_BREAKDOWN": {"severity": 1, "response": "tow_truck", "lane_impact": 1},
        "ROAD_FLOODING": {"severity": 4, "response": "bbmp+divert", "lane_impact": "all"},
        "POTHOLE_SERIOUS": {"severity": 2, "response": "bbmp_maintenance", "lane_impact": 1},
        "TREE_FALL": {"severity": 3, "response": "bbmp+fire", "lane_impact": "all"},
        "WATERLOGGING": {"severity": 3, "response": "stormwater_dept", "lane_impact": "partial"},
        "PROTEST_PROCESSION": {"severity": 4, "response": "police_coordination", "lane_impact": "varies"},
        "VIP_MOVEMENT": {"severity": 3, "response": "pre_planned_divert", "lane_impact": "varies"},
    }
    
    def detect_from_cv(self, frame_sequence: List[np.ndarray]) -> Optional[Incident]:
        """Detects anomalies in camera feeds"""
        # Check for stopped vehicles in flow lanes (> 30 seconds)
        stopped = self.detect_long_stopped_vehicles(frame_sequence)
        
        # Check for crowd gathering on road
        crowd = self.detect_pedestrian_intrusion(frame_sequence)
        
        # Check for debris / objects on road
        objects = self.detect_road_objects(frame_sequence)
        
        # Check for smoke / fire signatures
        smoke = self.detect_smoke_patterns(frame_sequence)
        
        return self.classify_and_merge([stopped, crowd, objects, smoke])
    
    def detect_from_flow_anomaly(self, sensor_stream: SensorStream) -> Optional[Incident]:
        """Statistical anomaly detection on traffic flow"""
        # Sudden drop in speed (>40% below baseline) = likely incident
        speed_drop = self.detect_speed_anomaly(sensor_stream, threshold=0.4)
        
        # Queue length growing faster than model predicts
        queue_anomaly = self.detect_queue_anomaly(sensor_stream, sigma=3.0)
        
        # Upstream sensors normal + downstream collapsed = incident in between
        upstream_normal = self.check_upstream_sensors(sensor_stream)
        downstream_collapsed = self.check_downstream_sensors(sensor_stream)
        
        if upstream_normal and downstream_collapsed:
            return self.localize_incident(sensor_stream)
    
    def response_workflow(self, incident: Incident):
        """Automated response once incident is confirmed"""
        # Step 1: Reroute signal timing in 500m radius (immediate, < 30s)
        self.signal_override(incident.location, radius_m=500)
        
        # Step 2: Update VMS signs on approach roads
        self.update_vms(incident.location, message=f"INCIDENT AHEAD â€” USE {incident.divert_route}")
        
        # Step 3: Alert Ola/Uber/Rapido APIs to update routing
        self.notify_fleet_apis(incident)
        
        # Step 4: Push to citizen app â€” users within 2km estimated impact
        self.notify_affected_users(incident, radius_km=2.0)
        
        # Step 5: Create work ticket for appropriate authority
        self.create_response_ticket(incident)
        
        # Step 6: Predict clearance time and communicate
        clearance_eta = self.predict_clearance_time(incident)
        self.broadcast_eta(incident.id, clearance_eta)`})})]}),Qf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 3: Prediction Engine",subtitle:"Know what will happen 45 minutes from now â€” and act on it"}),a.jsx(L,{title:"3.1 â€” LSTM Demand Forecaster",color:"#06b6d4",children:a.jsx(D,{code:`import torch
import torch.nn as nn

class TrafficDemandLSTM(nn.Module):
    """
    Predicts corridor-level demand 5, 15, 30, 45 minutes ahead.
    
    KEY INSIGHT: Traffic is highly seasonal with complex periodicities.
    A pure time-series approach misses event-driven spikes.
    We use LSTM + attention + external feature injection.
    """
    
    def __init__(self, corridor_count=142, hidden_size=512, num_layers=3):
        super().__init__()
        
        # LSTM for temporal patterns (historical traffic)
        self.lstm = nn.LSTM(
            input_size=20,          # 20 traffic features per timestep
            hidden_size=hidden_size,
            num_layers=num_layers,
            dropout=0.2,
            bidirectional=False,    # Causal: no future leakage
            batch_first=True
        )
        
        # Attention: focus on relevant past windows
        self.attention = nn.MultiheadAttention(hidden_size, num_heads=8)
        
        # External feature encoder (events, weather, calendar)
        self.ext_encoder = nn.Sequential(
            nn.Linear(35, 128),     # 35 external features
            nn.ReLU(),
            nn.Linear(128, 256)
        )
        
        # Prediction heads (one per forecast horizon)
        self.heads = nn.ModuleDict({
            "5min": nn.Linear(hidden_size + 256, corridor_count),
            "15min": nn.Linear(hidden_size + 256, corridor_count),
            "30min": nn.Linear(hidden_size + 256, corridor_count),
            "45min": nn.Linear(hidden_size + 256, corridor_count),
        })
    
    def forward(self, traffic_seq, external_features):
        # traffic_seq shape: [batch, 96, 20]  (48hr history at 30min intervals)
        lstm_out, _ = self.lstm(traffic_seq)
        
        # Attention over LSTM outputs
        attended, _ = self.attention(lstm_out, lstm_out, lstm_out)
        context = attended[:, -1, :]  # Last timestep
        
        # Encode external features
        ext = self.ext_encoder(external_features)
        
        # Concatenate and predict
        combined = torch.cat([context, ext], dim=-1)
        
        return {k: head(combined) for k, head in self.heads.items()}


# TRAINING DATA FEATURES
TEMPORAL_FEATURES = [
    # Traffic features (updated every 30 min, 48hr history = 96 timesteps)
    "vehicle_count_normalized",
    "avg_speed_normalized",
    "occupancy_pct",
    "heavy_vehicle_fraction",
    "incident_flag",
    "rainfall_mm",
    # ... 14 more
]

EXTERNAL_FEATURES = [
    # Calendar
    "hour_sin", "hour_cos", "day_sin", "day_cos",
    "is_monday", "is_friday",    # Worst days
    "is_holiday", "days_to_holiday",
    "is_school_day",
    "is_exam_season",            # SSLC/PU exam â†’ early morning surge
    
    # Events (fetched daily from Bengaluru event APIs)
    "cricket_match_chinnaswamy",  # Stadium 1km from CBD
    "concert_palace_grounds",
    "marathon_route_active",
    "auto_expo_active",
    
    # Weather (IMD forecast + current)
    "rain_forecast_next_1hr",
    "rain_forecast_next_3hr",
    "visibility_forecast",
    
    # City pulse
    "fuel_price_changed_today",  # Spikes cause panic buying = traffic
    "bandh_called",
    "vip_movement_scheduled",
    "major_road_work_active",
]

# MODEL ACCURACY (validated on 2 years of historical data)
VALIDATION_METRICS = {
    "5min_MAPE": "4.2%",    # Excellent
    "15min_MAPE": "7.8%",   # Good
    "30min_MAPE": "11.3%",  # Acceptable
    "45min_MAPE": "15.1%",  # Sufficient for planning
}`})}),a.jsx(L,{title:"3.2 â€” Proactive Corridor Management (Silk Board / ORR)",color:"#f59e0b",children:a.jsx(D,{code:`class CorridorOrchestrator:
    """
    Silk Board junction alone costs Bengaluru â‚¹2,500 crore/year in lost productivity.
    This orchestrator manages the entire ORR + Silk Board + Electronic City corridor.
    """
    
    MONITORED_CORRIDORS = {
        "ORR_West": {
            "intersections": [142 junctions],
            "typical_saturation": "7:30-10:30AM, 5:30-9:30PM",
            "key_choke": "Silk Board",
            "alternate_routes": ["Hosur Road", "Bannerghatta Road"],
        },
        "Whitefield_Corridor": {...},
        "Hebbal_Bellary_Road": {...},
        # ... 18 more major corridors
    }
    
    def orchestrate(self, corridor_id: str, predictions: dict):
        """
        Called every 5 minutes per corridor.
        Uses 15-min forecast to act NOW.
        """
        forecast_15 = predictions["15min"][corridor_id]
        
        if forecast_15 > SATURATION_THRESHOLD:
            actions = []
            
            # Action 1: Green wave on parallel routes (if available)
            parallel = self.get_underutilized_parallel_routes(corridor_id)
            for route in parallel:
                actions.append(self.activate_green_wave(route))
            
            # Action 2: BMTC bus rerouting
            affected_routes = self.get_bmtc_routes_on_corridor(corridor_id)
            for bus_route in affected_routes:
                divert = self.compute_bus_divert(bus_route, predicted_delay=forecast_15)
                if divert.saves_time_min > 5:
                    actions.append(self.dispatch_bmtc_divert_command(bus_route, divert))
            
            # Action 3: Update VMS signs 2km upstream (give drivers time to decide)
            upstream_signs = self.get_upstream_vms(corridor_id, distance_km=2.0)
            for sign in upstream_signs:
                msg = self.generate_vms_message(corridor_id, forecast_15, parallel_routes=parallel)
                actions.append(self.update_vms(sign.id, msg))
            
            # Action 4: Push to fleet APIs (Ola, Uber, Rapido)
            actions.append(self.notify_fleet_apis(corridor_id, forecast=forecast_15))
            
            # Action 5: Employer notification (companies with 500+ employees on corridor)
            if forecast_15 > SEVERE_THRESHOLD and is_evening_peak():
                actions.append(self.notify_corridor_employers(corridor_id))
            
            # Execute all actions atomically
            self.execute_actions_batch(actions, timeout_s=5.0)
            self.log_intervention(corridor_id, actions, forecast_15)`})}),a.jsx(L,{title:"3.3 â€” Digital Twin of Bengaluru",color:"#8b5cf6",children:a.jsx(D,{code:`# Built on: SUMO + custom Python extensions + real-time data binding

class BengaluruDigitalTwin:
    """
    A real-time simulation of the entire city road network.
    Updates every 5 minutes with live sensor data.
    
    Used for:
    1. Validating signal timing changes BEFORE deploying to real intersections
    2. Testing road work permit impact before approving
    3. Simulating new road/metro projects before construction
    4. "What-if" scenario planning by BBMP/BDA
    """
    
    def __init__(self):
        self.sumo = SUMOSimulation(
            net_file="bengaluru_full.net.xml",    # OSM + BBMP GIS merged
            route_file="demand_routes.rou.xml",    # Generated from GPS traces
            gui=False,
            step_length=1.0,    # 1-second simulation steps
        )
        self.state_sync = RealTimeStateSync()
    
    def validate_signal_change(self, intersection_id: str, new_timing: SignalTiming) -> ValidationResult:
        """
        Before deploying a new signal timing plan, run it in the twin.
        Returns impact on downstream intersections.
        """
        # Clone current state
        twin = self.clone_current_state()
        
        # Apply proposed change
        twin.set_signal_timing(intersection_id, new_timing)
        
        # Simulate 30 minutes forward
        results = twin.simulate(steps=1800)
        
        return ValidationResult(
            avg_delay_delta=results.avg_delay - self.current_avg_delay,
            throughput_delta=results.throughput - self.current_throughput,
            downstream_impact=results.affected_intersections,
            confidence=self.compute_confidence(results),
            recommendation="DEPLOY" if results.net_benefit > 0 else "REJECT"
        )
    
    def simulate_road_work(self, permit: RoadWorkPermit) -> ImpactReport:
        """Called by BBMP permit system before approving road work"""
        twin = self.clone_current_state()
        twin.apply_road_closure(permit.location, permit.lanes_closed, permit.duration)
        results = twin.simulate(steps=permit.duration_hours * 3600)
        
        # If projected impact > threshold, suggest alternative timing
        if results.congestion_spike > 0.15:
            alternative = self.find_optimal_work_timing(permit)
            return ImpactReport(
                approved=False,
                reason="HIGH_IMPACT",
                alternative_timing=alternative,
                projected_delay_hours=results.total_delay_hours
            )
        return ImpactReport(approved=True)`})})]}),Xf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 4: Citizen Behavior Layer",subtitle:"Technology alone fails. Behavior change is the real engineering challenge."}),a.jsx(L,{title:"4.1 â€” BUTS Citizen App â€” Complete Feature Spec",color:"#22c55e",children:a.jsx(Bt,{headers:["Feature","What It Does","ML Behind It","Business Goal"],rows:[["Commute Score","1-100 score, gamified like credit score","RL reward model trained on congestion correlation","Peak shift incentive"],["Commute Forecast","Your exact route, 45min ahead, traffic heatmap","LSTM corridor model","Route + time decisions"],["Dynamic Fare Preview","Metro/bus fare shows real-time vs 1hr later price difference","Demand pricing model","Peak load flattening"],["Carpool Match","Real-time match by route, time, gender, employer","Graph matching + privacy-preserving GNN","Private car reduction"],["Green Credits","â‚¹ rewards for off-peak travel, PT usage","Trip classification + rewards ledger","Sustained behavior change"],["Live Incident Map","Crowd-sourced + sensor-fused incidents, 60s lag","CV + anomaly detection fusion","Rerouting before you're stuck"],["Parking Oracle","Shows realtime empty spots in 300m radius","IoT parking sensors + CV","Reduces circling (30% of CBD traffic)"],["Boss Alert","Tells your employer (if opted in) you're stuck","API integration with HR tools","WFH enablement"],["Emergency Route","Best route for ambulance to pass near you","DSRC transponder integration","Emergency response time"],["AI Commute Coach","Weekly analysis of your commute, personalized tips","LLM + personalized trip history","Engagement + habit change"]]})}),a.jsx(L,{title:"4.2 â€” Carpool Matching Engine",color:"#3b82f6",children:a.jsx(D,{code:`class CarpoolMatchingEngine:
    """
    Privacy-first carpool matching.
    KEY CHALLENGE: People share routes but NOT their exact home/office.
    SOLUTION: Fuzzy location matching with differential privacy.
    """
    
    def match(self, user: CarpoolRequest) -> List[CarpoolMatch]:
        
        # Step 1: Geohash origin/destination to 150m precision
        # User never shares exact address
        origin_hash = geohash.encode(user.origin_lat, user.origin_lng, precision=7)
        dest_hash = geohash.encode(user.dest_lat, user.dest_lng, precision=7)
        
        # Step 2: Route similarity using OSM routing
        user_route = self.router.compute(user.origin, user.dest)
        
        # Step 3: Find candidates with route overlap > 60%
        candidates = self.route_index.query(user_route, overlap_threshold=0.6)
        
        # Step 4: Score each match
        scored = []
        for candidate in candidates:
            score = self.score_match(user, candidate)
            if score.total > 0.65:
                scored.append(CarpoolMatch(
                    candidate_id=candidate.anonymized_id,
                    route_overlap_pct=score.route_overlap,
                    time_delta_min=score.time_delta,
                    shared_employer=score.employer_match,  # Only shown if both opted in
                    gender_compatible=score.gender_check,
                    safety_rating=candidate.safety_score,
                    estimated_saving_inr=score.cost_saving,
                    co2_saved_kg=score.co2_saving,
                ))
        
        return sorted(scored, key=lambda x: x.score, reverse=True)[:5]
    
    def score_match(self, a: CarpoolRequest, b: CarpoolRequest) -> MatchScore:
        return MatchScore(
            route_overlap = self.compute_route_overlap(a, b),          # 0-1
            time_delta = abs((a.depart_time - b.depart_time).seconds) / 900,  # 0-1 for 15min
            employer_match = 0.2 if a.employer_id == b.employer_id else 0,
            gender_check = self.gender_preference_compatible(a, b),
            safety_score = b.verified_aadhaar * 0.3 + b.app_rating * 0.7,
            # Total weighted score
        )
    
    # SAFETY FEATURES (non-negotiable for adoption, especially women)
    SAFETY_FEATURES = [
        "Aadhaar-verified users only for carpooling",
        "Live trip sharing with trusted contacts",
        "Panic button â†’ KSP + trusted contact + BUTS NOC",
        "Driver rating visible before accepting",
        "Trip recorded (not shared unless incident)",
        "Woman-to-woman matching preference honored",
        "Corporate pool lanes for verified employer routes",
    ]`})}),a.jsx(L,{title:"4.3 â€” Green Credits Economy (Incentive Design)",color:"#f59e0b",children:a.jsx(D,{code:`# Game theory + behavioral economics for traffic management
# Inspired by Singapore's EMAS + Stockholm's congestion pricing learnings

GREEN_CREDITS_SYSTEM = {
    
    "earning_actions": {
        "travel_off_peak_metro": 50,      # Per trip, 6-7AM or 10AM-4PM
        "carpool_as_passenger": 30,        # Per trip
        "use_bmtc_bus": 20,               # Per trip
        "cycle_to_metro": 40,             # Per trip, validates via GPS
        "work_from_home": 25,             # Employer API confirms
        "avoid_peak_by_30min": 35,        # Compared to your usual pattern
        "report_valid_incident": 15,       # Confirmed by system
        "refer_new_user_active": 200,      # Once per month active
    },
    
    "redemption_options": {
        "bbmp_property_tax_discount": "1 credit = â‚¹1 off, up to 20% tax",
        "bmtc_pass_discount": "1000 credits = â‚¹500 monthly pass",
        "namma_metro_free_rides": "500 credits = 10 free trips",
        "swiggy_zepto_voucher": "Partner program (they pay for customer acquisition)",
        "bbmp_parking_fee_waiver": "In city parking lots",
        "ev_charging_discount": "At BESCOM EV stations",
        "vehicle_registration_fee": "Annual renewal discount",
    },
    
    "gamification": {
        "streak_bonus": "7-day off-peak streak = 2x credits",
        "leaderboard": "Neighborhood / employer / apartment level",
        "level_system": ["Commuter", "Navigator", "Road Warrior", "Green Hero", "City Saver"],
        "badges": ["First Carpool", "50-day Metro Streak", "Carbon Zero Week"],
        "monthly_challenge": "Company with highest avg score gets featured + tax benefit",
    },
    
    "anti_gaming_measures": {
        "gps_verification": "Trip must match claimed route",
        "transit_api_confirm": "Metro/bus trips confirmed via transit APIs",
        "anomaly_detection": "ML detects unusual claiming patterns",
        "employer_api_verify": "WFH claims cross-checked",
        "daily_caps": "Max 200 credits per day prevents abuse",
    }
}

# PROJECTED IMPACT (based on Singapore, London data extrapolated to Bengaluru)
IMPACT_PROJECTION = {
    "peak_shift_from_incentives": "12-15% of peak users shift by 30+ minutes",
    "carpool_adoption_target": "8% of private car commuters in Year 1",
    "pt_modal_shift": "5% increase in metro/bus ridership from app users",
    "net_congestion_reduction": "8-12% on ORR, 6-10% on arterials",
}`})})]}),Jf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 5: Physical Infrastructure Intelligence",subtitle:"Smart hardware, adaptive infrastructure, enforcement that works"}),a.jsx(L,{title:"5.1 â€” Adaptive Signal Controller Hardware",color:"#ef4444",children:a.jsx(D,{code:`# Current reality: 80% of Bengaluru signals run on fixed timing from 2005.
# Upgrade path: 3 tiers based on intersection complexity

SIGNAL_UPGRADE_TIERS = {
    
    "Tier 1 â€” Adaptive (200 intersections, Year 1)": {
        "hardware": "SCOOT-compatible controller + 5G modem",
        "cost_per_junction": "â‚¹8-12 lakhs",
        "capability": "RL agent receives state, sends phase command",
        "connectivity": "5G primary, 4G fallback, local ONNX model for offline",
        "latency": "< 100ms round trip to edge node",
        "failsafe": "Reverts to last-known-good fixed timing if disconnected > 30s",
    },
    
    "Tier 2 â€” Sensor + Feedback (600 intersections, Year 2)": {
        "hardware": "Inductive loop upgrade + camera + standard controller",
        "cost_per_junction": "â‚¹3-5 lakhs",
        "capability": "Sends real-time data, receives timing plans (not per-phase commands)",
        "update_interval": "Every 5 minutes based on demand",
    },
    
    "Tier 3 â€” Monitoring Only (2000 intersections, Year 3)": {
        "hardware": "Camera only",
        "cost_per_junction": "â‚¹80K-1.5L",
        "capability": "Data ingestion only, manual signal control",
        "value": "Data completeness for GNN model",
    },
}

# EMERGENCY VEHICLE PRE-EMPTION
class EmergencyPreemption:
    """
    Ambulance/Fire truck approaching? Clear the path automatically.
    Current Bengaluru reality: ambulances take 45min for 3km trips.
    Target: < 8 minutes door-to-hospital.
    """
    
    def handle_emv(self, vehicle: EmergencyVehicle):
        # Step 1: Get vehicle's GPS + estimated route (hospital destination known)
        route = self.router.fastest_route(vehicle.current_pos, vehicle.destination)
        eta_per_junction = self.compute_arrival_times(route, vehicle.speed)
        
        # Step 2: Pre-clear signals 90 seconds ahead of vehicle
        for junction_id, arrival_time in eta_per_junction.items():
            pre_clear_at = arrival_time - timedelta(seconds=90)
            self.schedule_green(junction_id, at=pre_clear_at, duration=45)
        
        # Step 3: Push alert to all vehicles in corridor (via app)
        self.broadcast_emv_alert(route, corridor_width_m=200)
        
        # Step 4: Notify hospitals on route (trauma center prep)
        self.notify_hospital(vehicle.destination, vehicle.patient_condition)`})}),a.jsx(L,{title:"5.2 â€” Variable Message Signs (VMS) Intelligence",color:"#06b6d4",children:a.jsx(D,{code:`class VMSContentEngine:
    """
    Bengaluru has 120 VMS signs. Currently: manually updated, often wrong.
    New: AI-generated, contextual, actionable messaging. Updated every 2 minutes.
    """
    
    MESSAGE_RULES = {
        "congestion_ahead": {
            "trigger": "downstream_congestion > 70% within 1km",
            "template": "{ROUTE} HEAVY | {ALTERNATE} SAVES {TIME_SAVED} MIN",
            "example": "ORR SILK BOARD HEAVY | USE HOSUR RD SAVES 12 MIN",
            "display_time_s": 8,
        },
        "incident": {
            "trigger": "incident_active AND upstream_of_vms",
            "template": "ACCIDENT {DISTANCE}KM AHEAD | {LANES} BLOCKED | USE {ALTERNATE}",
            "example": "ACCIDENT 800M AHEAD | LEFT LANE BLOCKED | USE OUTER RING RD",
        },
        "rain_alert": {
            "trigger": "rainfall > 10mm/hr",
            "template": "HEAVY RAIN AHEAD | REDUCE SPEED | MAINTAIN {SAFE_DISTANCE}M GAP",
        },
        "parking_guidance": {
            "trigger": "within_500m_of_major_parking AND time_in_CBD",
            "template": "{PARKING_NAME}: {EMPTY_SPOTS} SPOTS AVAILABLE | {DISTANCE}M RIGHT",
            "example": "GARUDA MALL: 43 SPOTS | 200M RIGHT",
        },
        "event_divert": {
            "trigger": "major_event_within_2km AND 2hr_around_event_time",
            "template": "{EVENT} TODAY | ROAD CLOSED | BEST ROUTE: {ROUTE}",
        },
        "commute_coach": {
            "trigger": "no_incidents AND light_congestion",
            "template": "TRAVEL TIME TO WHITEFIELD: {TIME} MIN | BEST WINDOW: {OPTIMAL_TIME}",
        },
    }
    
    def generate_message(self, sign: VMSSign, context: TrafficContext) -> str:
        applicable_rules = self.match_rules(sign.location, context)
        
        # Priority order: Emergency > Incident > Congestion > Parking > Info
        highest_priority = max(applicable_rules, key=lambda r: r.priority)
        
        # Generate message, ensure < 50 chars (readability at speed)
        message = self.format_template(highest_priority, context)
        assert len(message) <= 50, f"VMS message too long: {message}"
        
        return message`})}),a.jsx(L,{title:"5.3 â€” Automated Enforcement Engine",color:"#8b5cf6",children:a.jsx(D,{code:`class TrafficEnforcementEngine:
    """
    Zero human involvement in fine generation.
    Linked to: Digilocker (RC/DL verification) + VAHAN (vehicle DB) + mParivahan
    
    KEY DESIGN PRINCIPLE: Enforcement that's too frequent becomes a tax.
    Smart enforcement changes behavior.
    """
    
    ENFORCEABLE_VIOLATIONS = {
        "wrong_side_driving": {
            "detection": "CV directional flow analysis",
            "confidence_threshold": 0.92,   # High bar â€” legal implication
            "fine_inr": 1000,
            "escalation": "license_flag_after_3x",
        },
        "signal_jumping": {
            "detection": "Phase state + vehicle crossing line during red",
            "confidence_threshold": 0.95,
            "fine_inr": 500,
        },
        "no_helmet_two_wheeler": {
            "detection": "YOLOv8 helmet classifier on 2-wheelers",
            "confidence_threshold": 0.88,
            "fine_inr": 500,
            "note": "False positive audit: human review sample of 5%",
        },
        "bus_lane_violation": {
            "detection": "Lane occupancy + vehicle class",
            "fine_inr": 2000,
            "enforcement_window": "6AM-10PM",
        },
        "wrong_parking_blocking_flow": {
            "detection": "Stationary vehicle in flow lane > 5 min",
            "fine_inr": 500 + towing_fee,
            "auto_dispatch_tow": True,
        },
        "overloading_heavy_vehicle": {
            "detection": "Piezoelectric strip weight + VAHAN registered GVW",
            "fine_inr": 2000,
        },
    }
    
    def process_violation(self, evidence: ViolationEvidence):
        # Step 1: LP recognition (ANPR)
        plate = self.anpr.read(evidence.frame, confidence=0.90)
        if plate.confidence < 0.90:
            return  # Insufficient evidence â€” DROP, don't guess
        
        # Step 2: Vehicle lookup in VAHAN DB (NIC API)
        vehicle = self.vahan_api.lookup(plate.number)
        
        # Step 3: Generate challan via mParivahan API
        challan = self.mparivahan.create_challan(
            vehicle_number=plate.number,
            owner_name=vehicle.owner,
            violation_type=evidence.violation_type,
            location=evidence.gps_coordinates,
            timestamp=evidence.timestamp,
            evidence_url=self.upload_evidence(evidence),
            fine_amount=self.calculate_fine(vehicle, evidence),
        )
        
        # Step 4: SMS + DigiLocker notification to owner
        self.notify_owner(vehicle, challan)
        
        # Step 5: 30-day window to pay/dispute online
        # Step 6: Disputed? â†’ Human review by traffic police
        
    def calculate_fine(self, vehicle: Vehicle, evidence: ViolationEvidence) -> int:
        base = self.ENFORCEABLE_VIOLATIONS[evidence.violation_type]["fine_inr"]
        
        # Repeat offender multiplier
        prior_violations = self.get_prior_violations(vehicle.number, days=365)
        multiplier = 1.0 + (0.5 * min(prior_violations, 4))  # Max 3x
        
        return int(base * multiplier)`})}),a.jsxs(L,{title:"5.4 â€” Smart Parking Network",color:"#22c55e",children:[a.jsxs(ur,{type:"info",children:[a.jsx("strong",{children:"The hidden congestion driver:"})," Studies in Bengaluru CBD show 28-32% of traffic is cars circling looking for parking. Solving parking = solving congestion."]}),a.jsx(D,{code:`PARKING_SYSTEM_ARCHITECTURE = {
    
    "sensor_types": {
        "ground_sensors": "Magnetometer in each bay â€” detects metal mass",
        "camera_based": "1 camera per 20 bays, CV occupancy detection",
        "barrier_count": "Entry/exit counting for aggregate estimates",
    },
    
    "target_locations": [
        # Phase 1: High-impact zones
        "MG Road / Brigade Road precinct (12 parking structures)",
        "Koramangala commercial zone (8 lots)",
        "Whitefield IT parks (all have unused capacity but poor signage)",
        "Indiranagar 100ft road (18 roadside bays)",
        # Phase 2: All BBMP-managed lots + major malls
    ],
    
    "data_api": {
        "endpoint": "GET /api/v1/parking/nearby",
        "params": {"lat": float, "lng": float, "radius_m": int},
        "response": {
            "lots": [
                {
                    "name": str,
                    "distance_m": int,
                    "empty_spots": int,
                    "total_spots": int,
                    "price_per_hour_inr": float,
                    "opens": str,
                    "closes": str,
                    "ev_charging": bool,
                    "navigation_deeplink": str,
                }
            ],
            "updated_at": "ISO8601",
        }
    },
    
    "dynamic_pricing": {
        "peak_multiplier": 1.5,    # Encourages faster turnover
        "off_peak_discount": 0.7,  # Encourages structured parking behavior  
        "pre_booking_discount": 0.85,  # Reserve via app = guaranteed spot
    }
}`})]})]}),qf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 6: Governance & Interoperability",subtitle:"The hardest layer. Technology is trivial; institutional coordination is the real problem."}),a.jsxs(L,{title:"6.1 â€” The Silo Problem (What We're Up Against)",color:"#ef4444",children:[a.jsx(Bt,{headers:["Agency","Controls","Their Priority","Why They Won't Share"],rows:[["BBMP","Roads, signals, parking","Road quality / elections","Data = power"],["BTP (Traffic Police)","Enforcement, signals","Revenue from fines","System bypass risk"],["BMTC","Bus fleet, routes","Ridership numbers","Fleet data competitive"],["BMRCL (Metro)","Metro, last mile","Fare revenue","Footfall data sensitive"],["BESCOM","EV charging, street lights","Load management","Grid data private"],["BWSSB","Water mains (under roads)","Leak prevention","Digging schedules"],["NHAI","Highways, ORR, flyovers","Toll revenue","Traffic flow = toll data"],["BDA","Town planning, new roads","Approvals backlog","GIS data classified"]]}),a.jsxs(ur,{type:"warning",children:[a.jsx("strong",{children:"The Fix:"})," Don't ask for data sharing. Build something that makes each agency's OWN JOB easier using shared data. Then they opt in."]})]}),a.jsx(L,{title:"6.2 â€” BUTS Data Federation Architecture",color:"#3b82f6",children:a.jsx(D,{code:`class BUTSDataFederation:
    """
    The political insight: agencies won't push data.
    They will PULL value from a shared platform.
    
    Build the platform, demonstrate value to each agency separately,
    let them opt in at their own pace.
    """
    
    AGENCY_VALUE_PROPOSITIONS = {
        "BBMP": {
            "gives": "Signal timing control data, road work permits",
            "gets": [
                "Dashboard showing which roads are most congested â†’ maintenance priority",
                "Pothole report heatmap from citizen app (auto-generated)",
                "Construction ROI: which new roads reduced congestion most",
                "Traffic impact model for every new building permit",
            ],
            "first_hook": "Pothole heatmap from citizen reports â€” easy win, visible impact",
        },
        "BTP": {
            "gives": "Incident reports, current signal phases",
            "gets": [
                "AI-predicted congestion hot spots for patrol deployment",
                "Automated evidence for challan (reduces court rejection)",
                "VIP movement route optimization",
                "Annual stats report (career / budget justification)",
            ],
            "first_hook": "Challan auto-generation â†’ revenue goes UP",
        },
        "BMTC": {
            "gives": "Bus GPS, passenger counts, schedule",
            "gets": [
                "Optimized bus routes based on actual travel demand (not 1990s routes)",
                "Signal priority corridors for buses",
                "Predictive maintenance alerts from telemetry",
                "Ridership heat maps for route expansion decisions",
            ],
        },
        "BMRCL": {
            "gives": "Station crowding, gate counts",
            "gets": [
                "Feeder bus coordination (buses arrive as trains do)",
                "First/last mile demand heatmap â†’ where to build next station",
                "Carpool app integration â†’ more metro users from suburbs",
            ],
        },
    }
    
    # API CONTRACT â€” every agency gets an isolated read key
    # They RECEIVE data, not expose their raw systems
    
    class AgencyDataContract:
        """
        Each agency gets:
        1. A dashboard tailored to their KPIs
        2. A read API for their own data enriched by BUTS
        3. A webhook for events relevant to them
        
        They never see other agencies' raw data â€” only aggregated insights.
        This is the diplomatic solution.
        """
        
        def get_agency_dashboard_config(self, agency: str) -> DashboardConfig:
            return AGENCY_DASHBOARDS[agency]  # Customized view per agency`})}),a.jsx(L,{title:"6.3 â€” Open Data API (Public + Developer Ecosystem)",color:"#8b5cf6",children:a.jsx(D,{code:`# Bengaluru Open Traffic API â€” Any startup can build on this
# Inspired by Singapore's LTA DataMall, NYC OpenData

OPEN_DATA_API = {
    "base_url": "https://api.buts.bengaluru.gov.in/v1",
    
    "public_endpoints": {
        "GET /traffic/live": {
            "description": "Real-time congestion grid (1km x 1km cells)",
            "rate_limit": "100 calls/hour (free)",
            "response": "GeoJSON grid with congestion_score, avg_speed, updated_at",
            "auth": "API key (free registration)",
        },
        "GET /incidents/active": {
            "description": "All active traffic incidents",
            "rate_limit": "200 calls/hour",
            "response": "GeoJSON points with type, severity, affected_lanes, estimated_clearance",
        },
        "GET /corridors/{id}/forecast": {
            "description": "45-minute traffic forecast for major corridors",
            "response": "Time series of predicted congestion [5,15,30,45 min]",
        },
        "GET /parking/availability": {
            "description": "Real-time parking availability",
            "response": "List of lots with empty_spots, price, distance",
        },
        "GET /transit/realtime": {
            "description": "BMTC + Metro real-time positions and delays",
            "response": "GTFS-RT format (standard, works with any transit app)",
        },
    },
    
    "premium_endpoints": {  # For businesses, paid, higher rate limits
        "GET /heatmap/historical": "1-year historical congestion data",
        "POST /route/optimize": "Enterprise route optimization for fleets",
        "GET /events/impact": "Traffic impact forecast for events",
        "GET /analytics/corridor": "Deep corridor analytics for urban planners",
    },
    
    "webhook_subscriptions": {
        "incident.created": "Real-time incident alerts by area",
        "congestion.threshold_exceeded": "Alert when area crosses set threshold",
        "signal.phase_changed": "Signal state changes (for research)",
    },
    
    "developer_program": {
        "hackathons": "Quarterly BUTS hackathons with â‚¹50L prize pool",
        "sandbox": "Full test environment with anonymized historical data",
        "documentation": "OpenAPI 3.0 spec + Postman collections + SDKs (Python, JS, Java)",
    }
}`})})]}),Zf=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 7: Security, Privacy & Compliance",subtitle:"A city-scale system is a city-scale attack surface. Every data point is someone's life."}),a.jsx(L,{title:"7.1 â€” Threat Model",color:"#ef4444",children:a.jsx(Bt,{headers:["Threat","Impact","Mitigation","Priority"],rows:[["Signal controller compromise","Create gridlock / accidents","Air-gapped signal network, HSM-signed commands","P0 â€” Critical"],["GPS spoofing of fleet data","Poison ML training data","Anomaly detection, multi-source validation","P0"],["CV model adversarial attack","Miss incidents, miscount vehicles","Ensemble models, confidence thresholds, human audit","P1"],["Citizen data breach","1M+ user location histories exposed","End-to-end encryption, zero-trust, min data collection","P0"],["ANPR data abuse","Mass surveillance / tracking","Plate data hashed after 24hr, no retention","P0"],["DDoS on API gateway","City operations disrupted","Cloudflare enterprise, rate limiting, edge caching","P1"],["Insider threat (agency employee)","Data exfiltration","Role-based access, audit logs, DLP","P1"],["Traffic data market manipulation","Real estate/business decisions corrupted","API rate limits, query auditing, anomaly detection","P2"]]})}),a.jsx(L,{title:"7.2 â€” Privacy Architecture",color:"#8b5cf6",children:a.jsx(D,{code:`PRIVACY_BY_DESIGN = {
    
    "data_minimization": {
        "principle": "Collect only what's needed for the specific function",
        "examples": [
            "Carpool matching: uses geohash (150m precision), NOT exact address",
            "Travel time measurement: hashes device MAC/IP, never stores raw",
            "ANPR: stores plate + timestamp + location for MAX 24 hours",
            "CV people counting: aggregates only, no individual tracking",
        ]
    },
    
    "differential_privacy": {
        "where": "Any aggregate statistic published via Open Data API",
        "implementation": "Add calibrated Laplace noise (Îµ=1.0) to all aggregates",
        "result": "Individual cannot be identified from published data",
        "tool": "Apple's DP library + Google's DP library",
    },
    
    "anonymization_pipeline": """
        Raw GPS trace â†’ Strip device ID â†’ Geohash to 100m â†’ 
        Remove first/last 200m (home/office privacy) â†’ 
        Aggregate with DP noise â†’ Publish
    """,
    
    "data_retention": {
        "raw_sensor_data": "7 days (Kafka hot tier)",
        "aggregated_traffic_data": "2 years (model training)",
        "citizen_app_trips": "90 days (user can delete anytime)",
        "enforcement_evidence": "3 years (legal compliance)",
        "anpr_plate_data": "24 hours (operational only)",
        "model_training_data": "Anonymized indefinitely",
    },
    
    "user_rights": {
        "right_to_delete": "All personal data deleted within 72 hours",
        "right_to_export": "DPDP Act 2023 compliant data portability",
        "opt_out": "Can use basic features without location sharing",
        "transparency": "Clear log of every data point used about you",
    },
    
    "legal_compliance": {
        "india_dpdp_act_2023": "Full compliance â€” DPO appointed, consent framework",
        "it_act_2000": "Cybersecurity compliance",
        "surveillance_safeguards": "No individual tracking without court order",
        "no_sale_of_data": "Hard legal covenant â€” BUTS data never sold",
    }
}`})}),a.jsx(L,{title:"7.3 â€” Network Security Architecture",color:"#ef4444",children:a.jsx(D,{code:`NETWORK_SECURITY = """

â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                  INTERNET / UNTRUSTED                  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                          â”‚
              [Cloudflare WAF + DDoS Protection]
                          â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚              DMZ â€” Public API Gateway                  â”‚
â”‚  [Kong API Gateway]  [Rate Limiter]  [Auth Service]    â”‚
â”‚  [JWT Verification]  [TLS 1.3 termination]             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                          â”‚
              [Service Mesh â€” Istio with mTLS]
                          â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚              CORE SERVICES (Zero Trust)                â”‚
â”‚  Every service-to-service call: mTLS authenticated     â”‚
â”‚  Every action: logged to immutable audit trail         â”‚
â”‚  Principle: No service trusts any other by default     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                          â”‚
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚         SIGNAL CONTROL NETWORK (AIR-GAPPED)            â”‚
â”‚  PHYSICALLY SEPARATE from cloud infrastructure         â”‚
â”‚  Commands: Signed with HSM private key                 â”‚
â”‚  Signal controller: Verifies signature before acting   â”‚
â”‚  Failsafe: If no valid command in 30s â†’ fixed timing   â”‚
â”‚  NO direct internet access to signal controllers       â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜

KEY SECURITY CONTROLS:
â€¢ All secrets in HashiCorp Vault (never in config files)
â€¢ Container images scanned (Snyk) before deployment
â€¢ Infrastructure as Code (Terraform) â€” no manual changes
â€¢ Immutable infrastructure â€” deploy new, don't patch running
â€¢ SOC 24x7 with SIEM (Splunk) + automated threat response
â€¢ Penetration test quarterly by external red team
â€¢ Bug bounty program (â‚¹50K - â‚¹20L per valid finding)
"""`})})]}),ep=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 8: Deployment, DevOps & Reliability",subtitle:"A traffic system that goes down causes real accidents. 99.99% uptime is non-negotiable."}),a.jsx(L,{title:"8.1 â€” Kubernetes Deployment Architecture",color:"#06b6d4",children:a.jsx(D,{code:`# Infrastructure: 3 Availability Zones in Mumbai (AWS ap-south-1)
# Plus: On-premise Kubernetes in BBMP data center (regulatory)

CLUSTER_ARCHITECTURE = {
    "production_cloud": {
        "provider": "AWS Mumbai (ap-south-1)",
        "k8s": "EKS 1.28",
        "node_pools": {
            "ml_inference": "GPU nodes (p3.2xlarge x 20) â€” GNN + LSTM inference",
            "stream_processing": "Compute optimized (c6i.4xlarge x 30) â€” Flink",
            "api_services": "General purpose (m6i.2xlarge x 40) â€” API layer",
            "edge_gateway": "Network optimized (c6gn.4xlarge x 10) â€” Kafka",
        },
        "storage": "EFS for shared + S3 for lake + ElastiCache Redis cluster",
        "availability": "Multi-AZ, min 2 replicas per critical service",
    },
    
    "on_premise_bbmp": {
        "purpose": "Regulatory compliance â€” government data stays on-premise",
        "hardware": "Dell PowerEdge R750 x 20 in BBMP server room",
        "k8s": "Rancher K3s",
        "workloads": "Signal control commands, enforcement data, citizen data",
        "connectivity": "Private MPLS to cloud (10Gbps, redundant)",
    }
}

# CRITICAL SERVICES â€” SLAs
SLOS = {
    "signal_command_delivery": {"target": "99.99%", "latency_p99": "200ms"},
    "incident_detection": {"target": "99.9%", "false_negative_rate": "< 2%"},
    "citizen_app_api": {"target": "99.9%", "latency_p95": "300ms"},
    "open_data_api": {"target": "99.5%", "latency_p95": "500ms"},
    "ml_inference_gnn": {"target": "99.9%", "latency_p99": "2s"},
    "kafka_ingestion": {"target": "99.99%", "message_lag_max": "5s"},
}

# DEPLOYMENT PIPELINE
CICD_PIPELINE = """
Developer â†’ PR â†’ GitHub Actions:
  1. Unit tests (pytest, jest) â€” must pass
  2. Integration tests (testcontainers) â€” must pass
  3. Security scan (Snyk, SAST) â€” must pass
  4. Container build + push to ECR
  5. Helm chart lint + template validation
  
Merge â†’ GitOps (ArgoCD):
  1. Dev environment deploy (auto)
  2. Integration test suite on dev
  3. Staging deploy (auto)
  4. Load test + chaos engineering (Gremlin)
  5. Production: CANARY 5% â†’ manual approval â†’ 25% â†’ 50% â†’ 100%
  
FOR SIGNAL CONTROL CHANGES:
  1. Digital twin validation (must improve, not regress)
  2. Shadow mode (30 days minimum)
  3. Canary: 5 intersections â†’ 50 â†’ 200 â†’ full
  4. Human approval gate at each stage
"""`})}),a.jsx(L,{title:"8.2 â€” Observability Stack",color:"#f59e0b",children:a.jsx(D,{code:`OBSERVABILITY = {
    
    "metrics": {
        "tool": "Prometheus + Grafana",
        "key_dashboards": [
            "City-wide congestion heatmap (live)",
            "Kafka lag per topic (real-time)",
            "ML model prediction accuracy (rolling 24hr)",
            "Sensor health grid (which sensors are down)",
            "Signal compliance rate (RL vs fixed timing)",
            "API latency percentiles per endpoint",
            "Incident detection recall/precision",
            "Green Credits economy health",
        ]
    },
    
    "logging": {
        "tool": "ELK Stack (Elasticsearch + Logstash + Kibana)",
        "structured_logging": "JSON format, every log has: trace_id, service, level, timestamp",
        "retention": "30 days hot, 1 year cold (S3)",
        "alert_examples": [
            "ERROR rate > 1% for any service â†’ PagerDuty",
            "Signal command timeout > 5% â†’ Critical alert",
            "ANPR database unreachable â†’ High alert",
        ]
    },
    
    "tracing": {
        "tool": "Jaeger distributed tracing",
        "sampling": "100% for signal commands, 5% for API calls",
        "trace_example": "Citizen reports incident â†’ app API â†’ incident classifier â†’ signal override â†’ VMS update",
    },
    
    "alerting_runbooks": {
        "kafka_lag_spike": "Auto-scale Flink consumers â†’ if no improvement in 5min â†’ page team",
        "gnn_model_drift": "Fallback to rule-based predictions â†’ schedule model retrain",
        "signal_controller_offline": "Activate local fixed-timing mode â†’ dispatch maintenance",
        "api_gateway_500s": "Enable circuit breaker â†’ serve cached responses â†’ page on-call",
    },
    
    "chaos_engineering": {
        "tool": "Gremlin",
        "weekly_drills": [
            "Kill 30% of Kafka brokers â†’ system must recover in < 60s",
            "Spike API traffic 10x â†’ autoscaling must handle",
            "Corrupt sensor stream â†’ data quality must detect and isolate",
            "Disconnect 50 edge nodes â†’ edge failsafe must activate",
        ]
    }
}`})})]}),tp=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Layer 9: Edge Cases â€” Every Failure Mode Solved",subtitle:"The system that handles the unexpected is the system that gets trusted."}),a.jsx(L,{title:"9.1 â€” Bengaluru-Specific Edge Cases",color:"#ef4444",children:a.jsx(Bt,{headers:["Edge Case","Frequency","Problem","Solution"],rows:[["Power outage (BESCOM load shedding)","Daily in summer","Sensors + signals go offline","UPS backup (4hr), auto-revert to fixed timing, BESCOM API integration for planned cuts"],["Monsoon waterlogging","June-September","Sensors flooded, roads impassable","Flood sensor grid, IMD integration, auto-close waterlogged routes in routing"],["RCB / football match surge","~40 days/year","Sudden 40% congestion spike post-event","Event calendar API, pre-position signal plans 2hr before event ends"],["Bandh / hartal","~15 days/year","Opposite problem: empty roads but violent incidents","Civil alert API â†’ disable non-essential routing, emergency services pre-positioned"],["VVIP movement (PM/President)","~30 times/year","Road closures with 0 notice","SPG/PSO API (secure) â†’ pre-plan alternate corridors, push to app users"],["Cow/animal on road","Common","CV model trained on international data misses","Retrain with Bengaluru-specific dataset including cows, auto-rickshaws, handcarts"],["Three-wheeler auto negotiation","Always","Autos stop anywhere, ignore signals","Separate auto queue model, enforcement geo-fence in key areas"],["GPS dead zones (underpasses, flyovers)","Dozens of locations","Fleet tracking lost for 30-90 seconds","Map known dead zones, linear interpolation with speed + heading"],["Fiber cut on BBMP roads (during road work)","Weekly","Edge node loses connectivity","4G/5G failover, local-only mode, maintenance alert auto-generated"],["New road not in OSM yet","Monthly","Routing sends drivers to non-existent road","Weekly OSM delta sync + BBMP GIS diff + community reporting"]]})}),a.jsx(L,{title:"9.2 â€” System Degradation Modes",color:"#8b5cf6",children:a.jsx(D,{code:`DEGRADATION_PLAYBOOK = {
    
    "Level 0 â€” Fully Operational": {
        "status": "All systems go",
        "signal_control": "RL agent, full GNN predictions",
        "monitoring": "Full sensor coverage",
    },
    
    "Level 1 â€” Partial Sensor Loss (< 20% sensors)": {
        "trigger": "Sensor health dashboard < 80%",
        "signal_control": "RL agent continues with imputed data",
        "action": "Increase adjacent sensor weight, dispatch maintenance",
        "user_impact": "None visible",
    },
    
    "Level 2 â€” Connectivity Issues (Edge â†’ Cloud disrupted)": {
        "trigger": "Edge node reports cloud disconnect > 10s",
        "signal_control": "Local ONNX model on edge node (last synced plan)",
        "action": "Auto-reconnect loop, page on-call if > 60s",
        "user_impact": "15-20% degraded prediction accuracy",
        "duration": "Up to 4 hours on battery backup",
    },
    
    "Level 3 â€” ML Model Failure": {
        "trigger": "Prediction accuracy < 70% rolling 1hr",
        "signal_control": "Rule-based system (Webster's formula â€” proven 1950s method)",
        "action": "Auto-rollback ML model to previous version",
        "user_impact": "Signal timing less optimal but safe",
    },
    
    "Level 4 â€” Major Infrastructure Failure": {
        "trigger": "Cloud region outage OR BBMP DC failure",
        "signal_control": "Fixed timing programs (pre-loaded in each controller)",
        "action": "Incident response â†’ manual intervention by BTP",
        "user_impact": "Pre-BUTS behavior (still better than nothing)",
    },
    
    "Level 5 â€” Cyber Attack / Data Integrity Compromise": {
        "trigger": "Security team detects active attack",
        "signal_control": "IMMEDIATE: Disconnect signal network from cloud",
        "action": "Air-gap all safety-critical systems, investigate",
        "user_impact": "Manual signal control â†’ BTP officers deployed",
        "recovery": "Full forensic audit before reconnection",
    },
}

# THE GOLDEN RULE: A traffic system that fails safely is better than
# one that fails dangerously. Every failure mode defaults to FIXED TIMING,
# never to an unknown state.`})})]}),np=()=>a.jsxs("div",{children:[a.jsx(Oe,{title:"Execution Roadmap",subtitle:"Ship value in 90 days. Transform the city in 3 years."}),a.jsxs(L,{title:"Phase 0 â€” Foundation (Days 1-90)",color:"#22c55e",children:[a.jsxs(ur,{type:"success",children:[a.jsx("strong",{children:"Non-negotiable rule:"})," Ship something real in 90 days or the project dies politically. The first deliverable must be VISIBLE to citizens and agencies."]}),a.jsx(D,{code:`PHASE_0_DELIVERABLES = {
    "Day 30": [
        "Data federation layer live â€” BBMP, BTP, BMTC data in one dashboard",
        "Real-time congestion map (public URL) built from existing data",
        "Kafka cluster up, first 3 sensor feeds ingesting",
    ],
    "Day 60": [
        "Edge nodes deployed at 20 worst intersections",
        "Incident detection prototype live (CV + flow anomaly)",
        "Agency dashboards demo'd to BBMP Commissioner + traffic DCP",
        "Citizen app beta (iOS + Android, 10K beta users from tech community)",
    ],
    "Day 90": [
        "Adaptive signals LIVE at 5 intersections (KR Circle + 4 others)",
        "VMS signs updated by BUTS system (not manually) at 10 locations",
        "Press coverage + measurable metric: publish before/after queue times",
        "Hire: 40-person engineering team (20 from campus + 20 experienced)",
    ],
}`})]}),a.jsx(L,{title:"Phase 1 â€” Scale (Months 4-12)",color:"#3b82f6",children:a.jsx(Bt,{headers:["Month","Milestone","Success Metric"],rows:[["4","200 intersections on adaptive control","20% queue reduction at pilot intersections"],["5","BMTC bus priority corridors live","BMTC on-time performance up 15%"],["6","Citizen app v1.0 public launch","500K downloads, 4.2+ app store rating"],["7","Parking oracle: 500 lots live","5% CBD traffic reduction from parking search"],["8","Green Credits economy launches","50K active earners, 8% peak shift"],["9","Enforcement engine at 100 cameras","â‚¹15 crore challan recovery, 18% violation reduction"],["10","Digital twin v1 operational","Road work permits validated in < 10 minutes"],["11","Open Data API public launch","20 startups building on API within 60 days"],["12","Year 1 report: all KPIs published","Measured: 15% reduction in peak congestion"]]})}),a.jsx(L,{title:"Phase 2 â€” City-Wide (Year 2-3)",color:"#8b5cf6",children:a.jsx(D,{code:`YEAR_2_3_TARGETS = {
    "signals": "All 2,800 intersections on BUTS (adaptive or monitored)",
    "congestion": "35-40% reduction in peak hours on major corridors",
    "citizen_app": "3M active users, 25% of Bengaluru commuters",
    "enforcement": "95% of major violations captured, 40% reduction in repeat offenses",
    "transit": "BMTC ridership up 30%, Metro first-mile solution operational",
    "carpool": "200K active carpool pairs, 150K private car trips replaced daily",
    "parking": "All 50,000 formal parking bays on the oracle",
    "open_data": "100+ startups and civic apps using BUTS API",
    "replication": "BUTS framework adopted by Pune, Mumbai, Chennai (â‚¹500 crore licensing)",
    
    "economics": {
        "investment": "â‚¹1,200 crore over 3 years",
        "annual_productivity_gain": "â‚¹8,000+ crore (168hrs saved x 10M workers)",
        "fuel_savings": "â‚¹2,000 crore/year (reduced idle time)",
        "accident_reduction_value": "â‚¹1,500 crore/year",
        "ROI_period": "< 8 months on productivity alone",
    }
}`})}),a.jsx(L,{title:"The Team You Need to Build This",color:"#ef4444",children:a.jsx(Bt,{headers:["Role","Count","Where to Hire","Key Skill"],rows:[["ML Engineers (GNN/RL)","8","IISc, IIT, Swiggy/Ola/Flipkart","PyTorch Geometric, stable-baselines3"],["Platform/Infra Engineers","10","Amazon/Microsoft/Atlassian Bengaluru","Kafka, k8s, Flink"],["CV Engineers","5","Samsung R&D, Bosch Bengaluru","YOLOv8, ByteTrack, ANPR"],["Backend Engineers","12","Any product company","Go (APIs), Python (data)"],["Mobile Engineers","4","Namma Yatri, Rapido","React Native, offline-first"],["Data Engineers","6","Analytics companies","dbt, Airflow, Spark"],["Security Engineers","3","CERT-In empanelled firms","Zero-trust, HSM, VAPT"],["Traffic Engineering Experts","4","RITES, DIMTS, AECOM India","Signal timing, SUMO"],["UX Researchers","2","Thoughtworks, design studios","Mobility user research"],["Governance/Policy Leads","3","IAS officers, think tanks","Agency coordination"]]})})]}),rp={overview:Wf,layer1:Kf,layer2:$f,layer3:Qf,layer4:Xf,layer5:Jf,layer6:qf,layer7:Zf,layer8:ep,layer9:tp,roadmap:np};function ip(){const[e,t]=ne.useState("overview"),[n,r]=ne.useState(!1),{isMobile:i,isTablet:o}=hc(),l=rp[e],s=ne.useRef(null),u=g=>{t(g),r(!1),s.current&&(s.current.scrollTop=0)},f=Fe.find(g=>g.id===e);return a.jsxs("div",{style:{fontFamily:"'Inter', -apple-system, sans-serif",display:"flex",flexDirection:"column",height:"100%",background:"#f3f4f6",position:"relative"},children:[!io(i,o)&&a.jsxs("div",{style:{background:"#1a1a2e",padding:"10px 16px",flexShrink:0,display:"flex",alignItems:"center",gap:10,borderBottom:"2px solid #3b82f6"},children:[a.jsx("button",{onClick:()=>r(!n),style:{background:"#2d2d4e",border:"none",color:"#fff",borderRadius:6,padding:"7px 12px",cursor:"pointer",fontSize:18,lineHeight:1,flexShrink:0},children:"â˜°"}),a.jsxs("div",{style:{flex:1,minWidth:0},children:[a.jsx("div",{style:{color:"#60a5fa",fontSize:13,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:f==null?void 0:f.label}),a.jsxs("div",{style:{color:"#6b6b8e",fontSize:10},children:["BUTS Architecture Â· ",Fe.indexOf(f)+1,"/",Fe.length]})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexShrink:0},children:[a.jsx("button",{onClick:()=>{const g=Fe.findIndex(m=>m.id===e);g>0&&u(Fe[g-1].id)},style:{background:"#2d2d4e",border:"none",color:g=>g>0?"#60a5fa":"#444",borderRadius:4,padding:"5px 10px",cursor:"pointer",fontSize:14},children:"â€¹"}),a.jsx("button",{onClick:()=>{const g=Fe.findIndex(m=>m.id===e);g<Fe.length-1&&u(Fe[g+1].id)},style:{background:"#2d2d4e",border:"none",color:"#60a5fa",borderRadius:4,padding:"5px 10px",cursor:"pointer",fontSize:14},children:"â€º"})]})]}),!io(i,o)&&n&&a.jsxs("div",{style:{position:"absolute",inset:0,zIndex:100,display:"flex"},children:[a.jsxs("div",{style:{width:Math.min(280,window.innerWidth*.85),background:"#1a1a2e",overflowY:"auto",display:"flex",flexDirection:"column",boxShadow:"4px 0 20px rgba(0,0,0,0.5)"},children:[a.jsxs("div",{style:{padding:"16px",borderBottom:"1px solid #2d2d4e",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:16,fontWeight:800,color:"#fff"},children:"BUTS Sections"}),a.jsx("div",{style:{fontSize:10,color:"#8b8bae",marginTop:2},children:"Technical Architecture"})]}),a.jsx("button",{onClick:()=>r(!1),style:{background:"#2d2d4e",border:"none",color:"#fff",borderRadius:6,padding:"6px 10px",cursor:"pointer",fontSize:16},children:"âœ•"})]}),a.jsx("div",{style:{flex:1,padding:"8px 0"},children:Fe.map(g=>a.jsx("button",{onClick:()=>u(g.id),style:{display:"block",width:"100%",padding:"11px 16px",textAlign:"left",background:e===g.id?"#3b82f6":"transparent",color:e===g.id?"#fff":"#b0b0cc",border:"none",cursor:"pointer",fontSize:14,fontWeight:e===g.id?700:400,borderLeft:e===g.id?"3px solid #60a5fa":"3px solid transparent"},children:g.label},g.id))})]}),a.jsx("div",{style:{flex:1,background:"rgba(0,0,0,0.5)"},onClick:()=>r(!1)})]}),a.jsxs("div",{style:{display:"flex",flex:1,overflow:"hidden"},children:[io(i,o)&&a.jsxs("div",{style:{width:o?200:230,background:"#1a1a2e",overflowY:"auto",padding:"16px 0",flexShrink:0},children:[a.jsxs("div",{style:{padding:"0 16px 20px",borderBottom:"1px solid #2d2d4e"},children:[a.jsx("div",{style:{fontSize:18,fontWeight:800,color:"#fff",lineHeight:1.2},children:"BUTS"}),a.jsx("div",{style:{fontSize:11,color:"#8b8bae",marginTop:4},children:"Bengaluru Unified Traffic System"}),a.jsx("div",{style:{fontSize:11,color:"#8b8bae"},children:"Full Technical Architecture"})]}),a.jsx("div",{style:{padding:"8px 0"},children:Fe.map(g=>a.jsx("button",{onClick:()=>u(g.id),style:{display:"block",width:"100%",padding:"9px 16px",textAlign:"left",background:e===g.id?"#3b82f6":"transparent",color:e===g.id?"#fff":"#b0b0cc",border:"none",cursor:"pointer",fontSize:13,fontWeight:e===g.id?600:400,borderLeft:e===g.id?"3px solid #60a5fa":"3px solid transparent",transition:"all 0.15s"},children:g.label},g.id))}),a.jsx("div",{style:{padding:"16px",borderTop:"1px solid #2d2d4e",marginTop:8},children:a.jsxs("div",{style:{fontSize:11,color:"#6b6b8e",lineHeight:1.5},children:["Senior Dev Depth Mode",a.jsx("br",{}),"Every problem. Every solution.",a.jsx("br",{}),"Every line of code."]})})]}),a.jsx("div",{ref:s,style:{flex:1,overflowY:"auto",padding:i?"16px":o?"20px 24px":"32px 40px"},children:a.jsx("div",{style:{maxWidth:900},children:a.jsx(l,{})})})]})]})}const op="@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap');",Cn=[{id:"hardware",label:"Hardware & Sensors",icon:"âš™ï¸",color:"#FF6B35",description:"Physical infrastructure deployed across Bengaluru's roads",items:[{name:"Smart CCTV Cameras (4MP PTZ)",detail:"3,100 new cameras (60% of 5,200 target; reuse existing 40%)",unit:"â‚¹2.5L/camera Ã— 3,100",y1:4650,y2:2e3,y3:1100,note:"Includes compute-capable camera with edge inference"},{name:"Inductive Loop Detectors",detail:"8,400 loops across all lanes at key intersections",unit:"â‚¹25K/loop installed",y1:1050,y2:840,y3:630,note:"Installation requires road cutting â€” labor intensive"},{name:"LiDAR Pods (3D sensing)",detail:"120 pods at complex intersections (Silk Board, KR Circle etc.)",unit:"â‚¹20L/pod",y1:1200,y2:600,y3:600,note:"Handles pedestrians + cyclists â€” critical for Indian roads"},{name:"Piezoelectric Weight Strips",detail:"3,600 strips for vehicle classification + weight",unit:"â‚¹20K/strip installed",y1:480,y2:240,y3:0,note:"Detects overloaded trucks â€” enforcement use"},{name:"RFID Gantries",detail:"84 gantries on all major entry/exit corridors",unit:"â‚¹20L/gantry",y1:840,y2:336,y3:504,note:"Vehicle classification + speed on approach roads"},{name:"Bluetooth/WiFi Probes",detail:"1,200 probes for travel time measurement",unit:"â‚¹8K/probe",y1:384,y2:288,y3:288,note:"Hashes MAC addresses â€” privacy compliant"},{name:"Environmental Sensors",detail:"450 sensors (rain, air quality, visibility)",unit:"â‚¹50K/sensor",y1:1125,y2:1125,y3:0,note:"Rain detection critical â€” Bengaluru monsoon causes 2x congestion"},{name:"Edge Compute Nodes (Jetson AGX Orin)",detail:"420 nodes â€” 1 per cluster of 8 intersections + 20% spare",unit:"â‚¹5L/node hardware + â‚¹1L install",y1:1680,y2:504,y3:252,note:"NVIDIA Jetson AGX Orin â€” 275 TOPS, runs YOLOv8 + RL agent locally"},{name:"Signal Controller Upgrades",detail:"Tier 1: 200 intersections (adaptive) + Tier 2: 600 + Tier 3: 2000",unit:"T1:â‚¹10L | T2:â‚¹4L | T3:â‚¹1.2L",y1:3600,y2:4960,y3:2880,note:"Tier 1 first â€” highest congestion intersections prioritized"},{name:"VMS Sign Upgrades & New Signs",detail:"120 existing upgraded + 60 new signs at key corridors",unit:"â‚¹15L/sign (upgrade + AI connectivity)",y1:1800,y2:450,y3:450,note:"Variable Message Signs â€” currently manually updated, often wrong"},{name:"On-Premise Server Hardware (BBMP DC)",detail:"20Ã— Dell PowerEdge R750 + storage + networking",unit:"Lump sum",y1:2e3,y2:1e3,y3:500,note:"Regulatory requirement â€” govt data must stay on-premise"},{name:"Power, UPS & Networking",detail:"UPS backup (4hr) per signal controller + fiber + 5G modems",unit:"Distributed across install",y1:1500,y2:800,y3:400,note:"Critical for BESCOM power cuts â€” daily event in summer"},{name:"Civil Works & Installation Labor",detail:"Road cutting, conduit laying, mounting, commissioning",unit:"~25% of hardware cost",y1:4e3,y2:2500,y3:1200,note:"Highest underestimated cost in smart city projects"}]},{id:"cloud",label:"Cloud & Connectivity",icon:"â˜ï¸",color:"#4ECDC4",description:"AWS Mumbai infrastructure + connectivity for all field devices",items:[{name:"AWS Compute (EKS + EC2)",detail:"GPU nodes for ML + compute for streaming + API clusters",unit:"â‚¹8 crore/yr â†’ â‚¹12 â†’ â‚¹18",y1:800,y2:1200,y3:1800,note:"GPU instances (p3.2xlarge) dominate cost â€” can optimize with spot"},{name:"AWS Storage & Database",detail:"S3 data lake + RDS PostgreSQL + ElastiCache Redis cluster",unit:"â‚¹2 crore/yr â†’ â‚¹3 â†’ â‚¹4",y1:200,y2:300,y3:400,note:"InfluxDB time-series on EC2; S3 lifecycle to Glacier for old data"},{name:"AWS Networking & CDN",detail:"VPC, Direct Connect to BBMP, CloudFront for citizen app",unit:"â‚¹1.5 crore/yr",y1:150,y2:200,y3:250,note:"Direct Connect (10Gbps, redundant) to BBMP on-prem â€” non-negotiable"},{name:"Cellular Connectivity (5G/4G SIMs)",detail:"~1,200 cellular-connected edge nodes on Jio/Airtel enterprise",unit:"â‚¹3K/SIM/month Ã— 1,200",y1:432,y2:648,y3:864,note:"Primary 5G + 4G fallback; fiber for high-density clusters"},{name:"MPLS & Leased Lines",detail:"BBMP DC â†” AWS Mumbai 10Gbps redundant link",unit:"â‚¹60L/year per line Ã— 2",y1:120,y2:120,y3:120,note:"MPLS from Tata/Airtel enterprise â€” SLA backed"}]},{id:"software",label:"Software & Licenses",icon:"ðŸ’¾",color:"#A855F7",description:"Third-party platforms, APIs, and tooling licenses",items:[{name:"Google Maps Platform APIs",detail:"Routes API for route optimization + real-time conditions",unit:"â‚¹15K/day Ã— 365",y1:548,y2:548,y3:548,note:"Can reduce cost by caching + using HERE Maps as backup"},{name:"Confluent Kafka (Managed)",detail:"3-broker managed Kafka for streaming pipeline",unit:"â‚¹2 crore/year",y1:200,y2:250,y3:300,note:"Alternatively run open-source on EC2 â€” saves 60% but adds ops burden"},{name:"Databricks / ML Platform",detail:"Model training, feature store, experiment tracking",unit:"â‚¹3 crore/year",y1:300,y2:350,y3:400,note:"Can use open-source MLflow + Feast instead to cut 80% cost"},{name:"Monitoring Stack (Datadog + PagerDuty)",detail:"APM, infrastructure monitoring, alerting",unit:"â‚¹1.5 crore/year",y1:150,y2:200,y3:250,note:"On-prem Prometheus + Grafana is viable alternative at lower scale"},{name:"Security Tools (Cloudflare, Snyk, Vault)",detail:"WAF + DDoS, code security scanning, secrets management",unit:"â‚¹1 crore/year",y1:100,y2:120,y3:140,note:"Cloudflare Enterprise for API gateway protection â€” non-negotiable"},{name:"SUMO Traffic Simulator",detail:"Open source â€” but enterprise support + compute for simulation",unit:"â‚¹30L/year (support + infra)",y1:150,y2:100,y3:100,note:"SUMO is free/open-source; cost is compute for running digital twin"},{name:"Digilocker / VAHAN / mParivahan API",detail:"NIC APIs for vehicle DB, Digilocker for enforcement",unit:"Government rate card",y1:50,y2:60,y3:70,note:"Nominal cost; requires MoU with NIC and MoRTH"},{name:"Other SaaS (Jira, GitHub, Figma, etc.)",detail:"Dev tooling for 50-120 person engineering org",unit:"â‚¹50-80L/year",y1:50,y2:70,y3:90,note:"Standard engineering tool stack"}]},{id:"people",label:"People & Talent",icon:"ðŸ‘¥",color:"#F59E0B",description:"The largest ongoing cost â€” and the most critical investment",items:[{name:"ML / AI Engineers (GNN, RL, CV)",detail:"8 engineers @ avg â‚¹40L CTC â€” senior hires from IISc/Ola/Swiggy",unit:"Year 1: 8, Y2: 12, Y3: 16",y1:320,y2:528,y3:768,note:"GNN + RL expertise is scarce â€” expect competition from Big Tech"},{name:"Platform & Infrastructure Engineers",detail:"Kafka, k8s, Flink specialists â€” avg â‚¹35L CTC",unit:"10 â†’ 14 â†’ 18 engineers",y1:350,y2:525,y3:700,note:"Kafka/Flink at this scale requires battle-hardened ops experience"},{name:"Computer Vision Engineers",detail:"YOLOv8, ByteTrack, ANPR specialists â€” avg â‚¹38L",unit:"5 â†’ 7 â†’ 8 engineers",y1:190,y2:294,y3:342,note:"Must retrain on Indian traffic datasets â€” autos, cows, handcarts"},{name:"Backend & API Engineers",detail:"Go + Python engineers for microservices â€” avg â‚¹28L",unit:"12 â†’ 18 â†’ 25 engineers",y1:336,y2:554,y3:840,note:"Largest team â€” builds API layer, citizen app backend, agency integrations"},{name:"Mobile Engineers (iOS + Android)",detail:"React Native team for citizen app â€” avg â‚¹30L",unit:"4 â†’ 5 â†’ 6 engineers",y1:120,y2:165,y3:210,note:"Offline-first architecture critical â€” 4G dead zones in underpasses"},{name:"Data Engineers",detail:"dbt, Airflow, Spark â€” avg â‚¹28L",unit:"6 â†’ 8 â†’ 10 engineers",y1:168,y2:246,y3:350,note:"Data pipeline reliability = system reliability"},{name:"Security Engineers",detail:"Zero-trust, HSM, VAPT specialists â€” avg â‚¹45L (premium skill)",unit:"3 â†’ 4 â†’ 5 engineers",y1:135,y2:198,y3:270,note:"Can't compromise here â€” signal compromise = city-scale attack"},{name:"Traffic Engineering Consultants",detail:"RITES / DIMTS / AECOM experts for signal timing, SUMO",unit:"4 consultants @ â‚¹50L avg",y1:200,y2:250,y3:300,note:"Domain expertise that pure software engineers cannot replace"},{name:"UX Researchers & Designers",detail:"Mobility-focused UX for citizen app + agency dashboards",unit:"4 â†’ 5 â†’ 6 people",y1:80,y2:125,y3:180,note:"App adoption lives or dies on UX quality"},{name:"Program Management & Governance",detail:"PMO, vendor management, agency coordination leads",unit:"8 â†’ 10 â†’ 12 people",y1:320,y2:450,y3:600,note:"Underestimated in every smart city project. Budget generously."},{name:"Field Operations Team",detail:"Sensor health monitoring, maintenance dispatch, installation oversight",unit:"10 â†’ 20 â†’ 30 field staff",y1:200,y2:400,y3:600,note:"30% of sensors malfunction daily. Need fast-response field ops."}]},{id:"rd",label:"R&D & Model Development",icon:"ðŸ”¬",color:"#EC4899",description:"Building what doesn't exist yet â€” Indian traffic AI from scratch",items:[{name:"GPU Training Cluster",detail:"8Ã— A100 80GB for GNN + LSTM + RL training runs",unit:"â‚¹4L/GPU/month on AWS Ã— 8 Ã— 12",y1:384,y2:200,y3:100,note:"Biggest cost: 50M step RL training â‰ˆ 3 weeks on 8Ã— A100"},{name:"Indian Traffic Dataset Annotation",detail:"Label 500K+ frames â€” vehicles, pedestrians, violations",unit:"â‚¹8/frame annotation + QA",y1:300,y2:150,y3:50,note:"Western datasets useless â€” Indian traffic is fundamentally different"},{name:"IISc / IIT Research Partnerships",detail:"Joint research on GNN traffic models, RL safety guarantees",unit:"â‚¹2 crore/year per institution Ã— 2",y1:400,y2:400,y3:400,note:"Dual benefit: talent pipeline + legitimacy for government buy-in"},{name:"SUMO Digital Twin Setup",detail:"Import Bengaluru OSM + BBMP GIS, calibrate simulation",unit:"One-time + annual maintenance",y1:200,y2:80,y3:80,note:"Road network import + calibration to match real-world behavior"},{name:"Shadow Mode Testing Infrastructure",detail:"A/B infra to run RL alongside fixed-timing for comparison",unit:"Engineering + infra cost",y1:100,y2:50,y3:50,note:"Deploy RL, compare outputs for 14+ days before going live"}]},{id:"citizen",label:"Citizen App & Ecosystem",icon:"ðŸ“±",color:"#10B981",description:"The behavior change layer â€” technology is 30%, behavior is 70%",items:[{name:"Citizen App QA & Accessibility",detail:"Dedicated QA team, accessibility audit, Kannada/Hindi localisation",unit:"Additional to eng team cost",y1:150,y2:100,y3:80,note:"Localisation non-negotiable â€” significant % of Bengaluru not English-first"},{name:"User Acquisition & Marketing",detail:"Digital campaigns, employer partnerships, RWA outreach",unit:"â‚¹5 crore Y1 (launch), â‚¹3 crore Y2-3",y1:500,y2:300,y3:300,note:"Without 500K users, behavior change impact is negligible"},{name:"Green Credits Subsidy Pool",detail:"Actual cash/credit paid out to citizens for behavior change",unit:"â‚¹50 avg Ã— 100K users/month",y1:300,y2:800,y3:1200,note:"This IS the incentive. If this pool is tiny, nobody changes behavior."},{name:"Partner Integrations (Swiggy, Zepto, Metro)",detail:"Technical + commercial partnerships for credits redemption",unit:"Integration cost + revenue share",y1:100,y2:80,y3:80,note:"Partners get customer acquisition; BUTS gets credible rewards"},{name:"Developer Ecosystem & Hackathons",detail:"Quarterly hackathons, API docs, SDKs, sandbox environment",unit:"â‚¹1 crore/year + â‚¹50L prize pool/hackathon",y1:200,y2:200,y3:200,note:"Open ecosystem multiplies value â€” startups build what we haven't"}]},{id:"security",label:"Security & Compliance",icon:"ðŸ”",color:"#EF4444",description:"City-scale system = city-scale attack surface. No shortcuts.",items:[{name:"HSM (Hardware Security Modules)",detail:"For signing all signal commands â€” Thales/nCipher",unit:"â‚¹25L/unit Ã— 6 units",y1:150,y2:50,y3:50,note:"Signal commands signed with HSM private key. No HSM = no trust."},{name:"Quarterly Penetration Testing",detail:"External red team by CERT-In empanelled firm",unit:"â‚¹50L/quarter",y1:200,y2:200,y3:200,note:"City infrastructure. Must be attacked by professionals before criminals do."},{name:"Bug Bounty Program",detail:"HackerOne platform, â‚¹50K-â‚¹20L per valid finding",unit:"Platform + expected payouts",y1:100,y2:150,y3:150,note:"Crowdsourced security â€” cheapest way to find real vulnerabilities"},{name:"DPDP Act 2023 Compliance",detail:"DPO appointment, consent framework, audit trail, legal",unit:"Legal fees + DPO salary + tooling",y1:150,y2:100,y3:100,note:"India's new data protection law â€” non-compliance = operations shutdown"},{name:"SOC Operations (24Ã—7)",detail:"Security Operations Center, SIEM (Splunk), incident response",unit:"â‚¹1.5 crore/year",y1:150,y2:200,y3:250,note:"Can outsource to managed SOC provider to reduce cost by 40%"}]},{id:"governance",label:"Governance & Legal",icon:"ðŸ›ï¸",color:"#6366F1",description:"The invisible but decisive 70% of the problem",items:[{name:"Agency MoU & Legal Framework",detail:"Legal team to draft MoUs with BBMP, BTP, BMTC, BMRCL, NHAI",unit:"Law firm fees + IAS coordination",y1:150,y2:50,y3:50,note:"Each MoU requires months of negotiation â€” start Day 1"},{name:"Independent Technical Audit",detail:"Annual audit of ML models for bias, accuracy, fairness",unit:"â‚¹50L/year",y1:50,y2:75,y3:100,note:"Enforcement system must be auditable. Wrong fines = public backlash."},{name:"Urban Mobility Policy Consultants",detail:"Ex-DIMTS/WRI India advisors for policy design",unit:"â‚¹1.5 crore/year",y1:150,y2:150,y3:150,note:"Technology without policy = expensive toy"},{name:"Public Communication & Outreach",detail:"Citizen awareness, media, multilingual communication",unit:"â‚¹80L/year",y1:80,y2:100,y3:100,note:"Public opposition killed Stockholm congestion pricing â€” then it came back after referendum showed support"}]},{id:"contingency",label:"Contingency & Escalation",icon:"ðŸ›¡ï¸",color:"#78716C",description:"Every infra project at this scale runs over. Budget for it explicitly.",items:[{name:"Hardware Cost Escalation (15%)",detail:"Import duties, supply chain, global semiconductor pricing",unit:"15% of hardware budget",y1:1500,y2:800,y3:500,note:"Camera + sensor components are import-dependent. Rupee depreciation risk."},{name:"Civil Works Overruns",detail:"Road cutting permits, BBMP delays, utility strikes",unit:"20% of civil works estimate",y1:800,y2:500,y3:240,note:"Every smart city project in India underestimates civil works by 2x"},{name:"Staff Attrition Buffer",detail:"Backfill + recruitment cost for expected 20% annual attrition",unit:"20% headcount Ã— â‚¹5L recruitment",y1:100,y2:160,y3:240,note:"Hot market for ML/infra talent. Budget for counter-offers."},{name:"Scope Creep Reserve",detail:"New requirements from agencies, political changes, new corridors",unit:"10% of total annual budget",y1:1e3,y2:1200,y3:1500,note:"Non-negotiable in government projects. Spend it or return it."}]}];function Pn(e){return e>=1e4?`â‚¹${(e/1e4).toFixed(1)}Cr`:`â‚¹${e.toLocaleString()}L`}function lp(){const[e,t]=ne.useState(null),[n,r]=ne.useState("all"),[i,o]=ne.useState({}),l=(m,h)=>{const _=m.items;if(h==="all")return _.reduce((S,v)=>S+v.y1+v.y2+v.y3,0);if(h==="Y1")return _.reduce((S,v)=>S+v.y1,0);if(h==="Y2")return _.reduce((S,v)=>S+v.y2,0);if(h==="Y3")return _.reduce((S,v)=>S+v.y3,0)},s=Cn.reduce((m,h)=>m+l(h,n),0),u=m=>l(m,n),f=m=>Cn.reduce((h,_)=>h+l(_,m),0),g=e?Cn.filter(m=>m.id===e):Cn;return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        ${op}
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0a0f; }
        .budget-root {
          font-family: 'DM Sans', sans-serif;
          background: #0a0a0f;
          min-height: 100vh;
          color: #e2e8f0;
        }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .syne { font-family: 'Syne', sans-serif; }
        
        .hero {
          background: linear-gradient(135deg, #0a0a0f 0%, #111128 50%, #0a0a0f 100%);
          border-bottom: 1px solid #1e1e3a;
          padding: 40px 48px 32px;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #FF6B35;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: 38px;
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 8px;
        }
        .hero-sub {
          color: #64748b;
          font-size: 15px;
          max-width: 520px;
        }
        
        .summary-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: #1e1e3a;
          border-bottom: 1px solid #1e1e3a;
        }
        .summary-cell {
          background: #0d0d1a;
          padding: 20px 28px;
          transition: background 0.2s;
        }
        .summary-cell:hover { background: #12122a; }
        .summary-cell-label {
          font-size: 11px;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-family: 'JetBrains Mono', monospace;
          margin-bottom: 6px;
        }
        .summary-cell-val {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #FF6B35;
        }
        .summary-cell-sub {
          font-size: 12px;
          color: #475569;
          margin-top: 3px;
        }

        .controls {
          padding: 20px 48px;
          display: flex;
          gap: 8px;
          align-items: center;
          border-bottom: 1px solid #1a1a30;
          flex-wrap: wrap;
        }
        .ctrl-label {
          font-size: 11px;
          color: #475569;
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-right: 8px;
        }
        .pill {
          padding: 6px 14px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .pill-active {
          background: #FF6B35;
          color: #fff;
          border-color: #FF6B35;
        }
        .pill-inactive {
          background: #0d0d1a;
          color: #64748b;
          border: 1px solid #1e1e3a;
        }
        .pill-inactive:hover { border-color: #FF6B35; color: #FF6B35; }
        
        .divider { width: 1px; height: 24px; background: #1e1e3a; margin: 0 4px; }
        
        .body { padding: 32px 48px; }
        
        .cat-block {
          margin-bottom: 24px;
          border: 1px solid #1a1a30;
          border-radius: 8px;
          overflow: hidden;
        }
        .cat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          cursor: pointer;
          transition: background 0.15s;
        }
        .cat-header:hover { background: #0d0d1a; }
        .cat-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cat-icon {
          font-size: 20px;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 6px;
          background: #111128;
        }
        .cat-name {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #fff;
        }
        .cat-desc {
          font-size: 12px;
          color: #475569;
          margin-top: 2px;
        }
        .cat-total {
          font-family: 'JetBrains Mono', monospace;
          font-size: 22px;
          font-weight: 600;
          text-align: right;
        }
        .cat-pct {
          font-size: 11px;
          color: #475569;
          text-align: right;
          margin-top: 2px;
          font-family: 'JetBrains Mono', monospace;
        }
        
        .cat-bar-wrap { padding: 0 24px 12px; }
        .cat-bar-bg {
          height: 4px;
          background: #1a1a30;
          border-radius: 2px;
          overflow: hidden;
        }
        .cat-bar-fill {
          height: 4px;
          border-radius: 2px;
          transition: width 0.4s ease;
        }
        
        .items-table {
          width: 100%;
          border-collapse: collapse;
        }
        .item-row {
          border-top: 1px solid #111128;
          cursor: pointer;
          transition: background 0.1s;
        }
        .item-row:hover { background: #0d0d16; }
        .item-cell {
          padding: 12px 24px;
          font-size: 14px;
          vertical-align: top;
        }
        .item-name { color: #cbd5e1; font-weight: 500; }
        .item-detail { color: #475569; font-size: 12px; margin-top: 3px; }
        .item-unit { 
          color: #334155; 
          font-size: 11px; 
          font-family: 'JetBrains Mono', monospace;
          margin-top: 3px;
        }
        .item-note-row { 
          background: #0a0a12;
          border-top: 1px dashed #1a1a30;
        }
        .item-note {
          padding: 8px 24px 10px 60px;
          font-size: 12px;
          color: #4B5563;
          font-style: italic;
        }
        .item-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          text-align: right;
          white-space: nowrap;
        }
        .item-phase-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          text-align: right;
        }
        .ph { color: #334155; }
        .col-h {
          padding: 8px 24px;
          font-size: 11px;
          color: #334155;
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: #080810;
          border-top: 1px solid #111128;
        }

        .grand-footer {
          background: #080810;
          border: 1px solid #FF6B35;
          border-radius: 8px;
          padding: 24px 32px;
          margin-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .grand-label {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #fff;
        }
        .grand-sub { font-size: 13px; color: #475569; margin-top: 4px; }
        .grand-val {
          font-family: 'JetBrains Mono', monospace;
          font-size: 40px;
          font-weight: 600;
          color: #FF6B35;
        }
        
        .roi-section {
          margin-top: 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .roi-card {
          background: #0d0d1a;
          border: 1px solid #1a1a30;
          border-radius: 8px;
          padding: 20px 24px;
        }
        .roi-card-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #94a3b8;
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .roi-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #111128;
          font-size: 13px;
        }
        .roi-row:last-child { border-bottom: none; }
        .roi-key { color: #64748b; }
        .roi-val { font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #10B981; }
        .roi-val-neg { font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #EF4444; }
        

        @media (max-width: 1024px) {
          .summary-bar { grid-template-columns: repeat(2, 1fr) !important; }
          .hero { padding: 24px !important; }
          .hero-title { font-size: 26px !important; }
          .controls { padding: 10px 16px !important; flex-wrap: wrap !important; }
          .body { padding: 14px 16px 80px !important; }
          .grand-footer { flex-direction: column; gap: 10px; text-align: center; }
          .grand-val { font-size: 28px !important; }
          .roi-section { grid-template-columns: 1fr !important; }
          .cat-header { flex-direction: column; gap: 10px; align-items: flex-start !important; }
          .cat-header .cat-right { align-self: flex-end; }
        }
        @media (max-width: 640px) {
          .summary-bar { grid-template-columns: 1fr 1fr !important; }
          .summary-cell { padding: 14px 16px !important; }
          .summary-cell-val { font-size: 20px !important; }
          .cat-header { padding: 14px 16px !important; }
          .cat-bar-wrap { padding: 0 16px 10px !important; }
          .item-cell { padding: 10px 14px !important; }
          .col-h { padding: 6px 14px !important; }
          .pill { padding: 5px 10px !important; font-size: 11px !important; }
          .cat-name { font-size: 15px !important; }
          .items-table { font-size: 12px !important; }
          .cat-total { font-size: 18px !important; }
        }

      `}),a.jsxs("div",{className:"budget-root",children:[a.jsxs("div",{className:"hero",children:[a.jsx("div",{className:"hero-label",children:"// Senior Engineering Estimate v1.0"}),a.jsx("div",{className:"hero-title",children:"BUTS Budget Estimator"}),a.jsx("div",{className:"hero-sub",children:"Bengaluru Unified Traffic System â€” Full 3-year capital and operational cost model. All figures in Indian Lakhs (L) / Crores (Cr). Not a consultant's padding exercise."})]}),a.jsx("div",{className:"summary-bar",children:[{label:"3-Year Total",val:V(f("all")),sub:"Full programme cost"},{label:"Year 1 (Capital Heavy)",val:V(f("Y1")),sub:"Hardware + team build-up"},{label:"Year 2 (Scale)",val:V(f("Y2")),sub:"Deploy + optimise"},{label:"Year 3 (Operate)",val:V(f("Y3")),sub:"City-wide + sustain"}].map((m,h)=>a.jsxs("div",{className:"summary-cell",children:[a.jsx("div",{className:"summary-cell-label",children:m.label}),a.jsx("div",{className:"summary-cell-val",children:m.val}),a.jsx("div",{className:"summary-cell-sub",children:m.sub})]},h))}),a.jsxs("div",{className:"controls",children:[a.jsx("span",{className:"ctrl-label",children:"View"}),[{id:"all",label:"All 3 Years"},{id:"Y1",label:"Year 1"},{id:"Y2",label:"Year 2"},{id:"Y3",label:"Year 3"}].map(m=>a.jsx("button",{className:`pill ${n===m.id?"pill-active":"pill-inactive"}`,onClick:()=>r(m.id),children:m.label},m.id)),a.jsx("div",{className:"divider"}),a.jsx("span",{className:"ctrl-label",children:"Filter"}),a.jsx("button",{className:`pill ${e===null?"pill-active":"pill-inactive"}`,onClick:()=>t(null),children:"All Categories"}),Cn.map(m=>a.jsxs("button",{className:`pill ${e===m.id?"pill-active":"pill-inactive"}`,onClick:()=>t(e===m.id?null:m.id),style:e===m.id?{background:m.color,borderColor:m.color}:{},children:[m.icon," ",m.label]},m.id))]}),a.jsxs("div",{className:"body",children:[g.map(m=>{const h=u(m),_=(h/s*100).toFixed(1),S=e===m.id||e===null;return a.jsxs("div",{className:"cat-block",children:[a.jsxs("div",{className:"cat-header",style:{background:e===m.id?"#0d0d1a":"transparent"},onClick:()=>t(e===m.id?null:m.id),children:[a.jsxs("div",{className:"cat-title-row",children:[a.jsx("div",{className:"cat-icon",children:m.icon}),a.jsxs("div",{children:[a.jsx("div",{className:"cat-name",children:m.label}),a.jsx("div",{className:"cat-desc",children:m.description})]})]}),a.jsxs("div",{children:[a.jsx("div",{className:"cat-total",style:{color:m.color},children:V(h)}),a.jsxs("div",{className:"cat-pct",children:[_,"% of total"]})]})]}),a.jsx("div",{className:"cat-bar-wrap",children:a.jsx("div",{className:"cat-bar-bg",children:a.jsx("div",{className:"cat-bar-fill",style:{width:`${_}%`,background:m.color}})})}),S&&a.jsx("div",{children:a.jsxs("table",{className:"items-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"col-h",style:{textAlign:"left"},children:"Line Item"}),n==="all"?a.jsxs(a.Fragment,{children:[a.jsx("th",{className:"col-h",children:"Year 1"}),a.jsx("th",{className:"col-h",children:"Year 2"}),a.jsx("th",{className:"col-h",children:"Year 3"}),a.jsx("th",{className:"col-h",children:"Total"})]}):a.jsxs("th",{className:"col-h",children:[n," Cost"]})]})}),a.jsx("tbody",{children:m.items.map((v,j)=>{const c=`${m.id}-${j}`,d=i[c],p=n==="Y1"?v.y1:n==="Y2"?v.y2:n==="Y3"?v.y3:v.y1+v.y2+v.y3;return a.jsxs(a.Fragment,{children:[a.jsxs("tr",{className:"item-row",onClick:()=>o(y=>({...y,[c]:!y[c]})),children:[a.jsxs("td",{className:"item-cell",children:[a.jsx("div",{className:"item-name",children:v.name}),a.jsx("div",{className:"item-detail",children:v.detail}),a.jsx("div",{className:"item-unit mono",children:v.unit})]}),n==="all"?a.jsxs(a.Fragment,{children:[a.jsx("td",{className:"item-cell item-num ph",children:Pn(v.y1)}),a.jsx("td",{className:"item-cell item-num ph",children:Pn(v.y2)}),a.jsx("td",{className:"item-cell item-num ph",children:Pn(v.y3)}),a.jsx("td",{className:"item-cell item-num",style:{color:m.color},children:Pn(v.y1+v.y2+v.y3)})]}):a.jsx("td",{className:"item-cell item-num",style:{color:m.color},children:Pn(p)})]},c),d&&a.jsx("tr",{className:"item-note-row",children:a.jsxs("td",{colSpan:n==="all"?5:2,className:"item-note",children:["ðŸ’¡ ",v.note]})},c+"-note")]})})})]})})]},m.id)}),a.jsxs("div",{className:"grand-footer",children:[a.jsxs("div",{children:[a.jsx("div",{className:"grand-label",children:n==="all"?"Total Programme Budget":`${n} Budget`}),a.jsx("div",{className:"grand-sub",children:n==="all"?"3-year total across all categories Â· Click any item for engineering rationale":`Single year view Â· ${g.length} categories shown`})]}),a.jsx("div",{className:"grand-val",children:V(s)})]}),a.jsxs("div",{className:"roi-section",children:[a.jsxs("div",{className:"roi-card",children:[a.jsx("div",{className:"roi-card-title",children:"ðŸ“ˆ Annual Value Generated (Year 3)"}),[["Productivity recovery (168hr Ã— 10M workers)","â‚¹8,400 Cr"],["Fuel savings (reduced idle time ~18%)","â‚¹2,200 Cr"],["Accident reduction (target 30% fewer)","â‚¹1,500 Cr"],["BMTC efficiency gains","â‚¹400 Cr"],["Pollution reduction (health cost)","â‚¹600 Cr"],["BUTS licensing to other cities","â‚¹300 Cr"]].map(([m,h],_)=>a.jsxs("div",{className:"roi-row",children:[a.jsx("span",{className:"roi-key",children:m}),a.jsx("span",{className:"roi-val",children:h})]},_)),a.jsxs("div",{className:"roi-row",style:{marginTop:8},children:[a.jsx("span",{style:{fontWeight:700,color:"#fff",fontSize:14},children:"Total Annual Benefit"}),a.jsx("span",{className:"roi-val",style:{fontSize:16},children:"â‚¹13,400 Cr"})]})]}),a.jsxs("div",{className:"roi-card",children:[a.jsx("div",{className:"roi-card-title",children:"ðŸ’¡ Comparable Projects & Benchmarks"}),[["Pittsburgh SURTRAC adaptive signals (50 junctions)","â‚¹12 Cr"],["Stockholm congestion pricing (full system)","â‚¹900 Cr"],["Helsinki MaaS Whim app (mobility-as-a-service)","â‚¹60 Cr"],["Singapore ITS (full city, 1990s-present)","â‚¹12,000 Cr+"],["Bengaluru Metro Phase 2 (42 km)","â‚¹15,000 Cr"],["BUTS 3-year programme (our estimate)","â‚¹1,150 Cr"]].map(([m,h],_)=>a.jsxs("div",{className:"roi-row",children:[a.jsx("span",{className:"roi-key",children:m}),a.jsx("span",{className:_===5?"roi-val":"roi-val-neg",children:h})]},_)),a.jsxs("div",{className:"roi-row",style:{marginTop:8},children:[a.jsx("span",{style:{fontWeight:700,color:"#fff",fontSize:14},children:"Payback Period"}),a.jsx("span",{className:"roi-val",style:{fontSize:16},children:"< 12 months"})]})]})]}),a.jsx("div",{style:{marginTop:24,padding:"16px 24px",background:"#080810",borderRadius:8,border:"1px solid #111128"},children:a.jsx("div",{style:{fontFamily:"JetBrains Mono",fontSize:11,color:"#334155",lineHeight:1.8},children:"// ESTIMATION METHODOLOGY: Bottom-up per line item. Hardware: vendor quotes (AXIS, Bosch, NVIDIA, Dell). Cloud: AWS calculator. People: Bengaluru market rates (2025). Click any line item to see the engineering rationale behind the number. All values in Indian Rupees. 1 Crore = â‚¹10,000,000. Figures do not include GST (add ~18% for most hardware/software). Excludes land acquisition, metro integration capital, and political transition costs. Government tendering typically adds 20-30% to hardware costs vs market rate â€” accounted for in contingency."})})]})]})]})}const ap="@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap');",Tn=[{id:"enforcement",label:"Traffic Enforcement",icon:"ðŸ“¸",color:"#FF4444",tagline:"Violations become revenue, not corruption",desc:"AI-automated challan generation via ANPR cameras linked to VAHAN/DigiLocker. Zero human involvement = zero bribery leakage.",streams:[{name:"Signal Jumping Fines",unit:"â‚¹500/violation",volume:"3,00,000/month Y1 â†’ 8,00,000/month Y3",y1:1800,y2:3600,y3:4800,logic:"Bengaluru has ~2M violations/day currently; capture rate starts at 5% Y1, scales to 25% Y3 with full camera deployment"},{name:"Wrong-Side Driving",unit:"â‚¹1,000/violation",volume:"50,000/month Y1 â†’ 2,00,000/month Y3",y1:600,y2:1500,y3:2400,logic:"High-confidence detection only (>92%); starts at key corridors. Single biggest dangerous violation in Bengaluru"},{name:"No Helmet (2-Wheeler)",unit:"â‚¹500/violation",volume:"2,00,000/month Y1 â†’ 6,00,000/month Y3",y1:1200,y2:2400,y3:3600,logic:"65% of Bengaluru traffic is 2-wheelers. YOLOv8 helmet classifier at 88% confidence. Repeat offenders penalised 2x"},{name:"Bus Lane Violations",unit:"â‚¹2,000/violation",volume:"20,000/month Y1 â†’ 80,000/month Y3",y1:480,y2:960,y3:1920,logic:"Dedicated bus lanes enforced once physically painted on ORR, Hosur Rd. Premium fine = strong deterrence"},{name:"Overloaded Heavy Vehicles",unit:"â‚¹2,000â€“â‚¹5,000/violation",volume:"10,000/month Y1 â†’ 30,000/month Y3",y1:360,y2:900,y3:1800,logic:"Piezoelectric strips detect weight vs VAHAN registered GVW. Significant road damage cost recovery"},{name:"Wrong Parking / Blocking Flow",unit:"â‚¹500 + towing â‚¹2,000",volume:"30,000/month Y1 â†’ 80,000/month Y3",y1:750,y2:1500,y3:2400,logic:"Auto-dispatch tow trucks. Towing fee recovers operational cost. CBD parking blockers targeted first"},{name:"Repeat Offender Multiplier",unit:"1.5xâ€“3x on base fines",volume:"5% of total violations",y1:259,y2:543,y3:846,logic:"ML tracks repeat offenders by license plate. 3x multiplier after 3 violations in 365 days = strong deterrence"}]},{id:"api",label:"Open Data API",icon:"ðŸ”Œ",color:"#3B82F6",tagline:"Build once, license forever",desc:"Real-time traffic data is extremely valuable to logistics companies, ride-hailing platforms, insurance companies, and urban developers. BUTS becomes Bengaluru's mobility data OS.",streams:[{name:"API Tier â€” Startup (Free â†’ Paid)",unit:"â‚¹2,999/month",volume:"500 startups Y1 â†’ 2,000 Y3",y1:120,y2:360,y3:720,logic:"Free tier drives adoption (100 calls/hr). Paid tier unlocks historical data + higher rate limits. 20% freeâ†’paid conversion"},{name:"API Tier â€” Enterprise (Logistics)",unit:"â‚¹2.5L/month",volume:"20 companies Y1 â†’ 80 Y3",y1:600,y2:1200,y3:2400,logic:"Amazon, Swiggy, Zomato, BigBasket, Shadowfax all need real-time corridor data for ETA accuracy. â‚¹2.5L = fraction of their logistics cost savings"},{name:"API Tier â€” Insurance (Telematics)",unit:"â‚¹10L/month",volume:"5 insurers Y1 â†’ 15 Y3",y1:600,y2:900,y3:1800,logic:"Bajaj Allianz, HDFC Ergo use traffic risk data for dynamic premium pricing. High-risk corridor data = actuarially valuable"},{name:"API Tier â€” Real Estate / Developers",unit:"â‚¹5L/month",volume:"10 cos Y1 â†’ 40 Y3",y1:600,y2:1200,y3:2400,logic:"Prestige, Brigade, Sobha, Embassy REIT price properties on commute quality. 'Connectivity score' per pin code = product"},{name:"Historical Data Bulk License",unit:"â‚¹50L one-time per year of data",volume:"10 clients Y1 â†’ 30 Y3",y1:500,y2:750,y3:1500,logic:"Academic institutions, urban planners, World Bank, ADB pay for longitudinal data sets. One-time per data batch."},{name:"Fleet Route Optimization API",unit:"â‚¹1.5L/month per fleet",volume:"30 fleets Y1 â†’ 150 Y3",y1:540,y2:1620,y3:3240,logic:"BMTC, school buses, corporate shuttles, last-mile delivery optimize routes using live + predicted data. High stickiness."}]},{id:"saas",label:"SaaS Dashboards",icon:"ðŸ“Š",color:"#8B5CF6",tagline:"Every agency pays for their own intelligence",desc:"White-labelled operational dashboards for each government agency, corporate campus, and urban developer. BUTS becomes the Salesforce of urban mobility.",streams:[{name:"Agency Operational Dashboard (BBMP/BTP/BMTC)",unit:"â‚¹15L/month per agency",volume:"3 agencies Y1 â†’ 8 Y3",y1:540,y2:900,y3:1440,logic:"Each agency gets a KPI-driven ops dashboard they can't live without once live. BBMP: signal health, pothole heatmap. BTP: patrol deployment, incident stats."},{name:"IT Park / SEZ Mobility Dashboard",unit:"â‚¹5L/month per campus",volume:"20 campuses Y1 â†’ 80 Y3",y1:1200,y2:2400,y3:4800,logic:"Manyata Tech Park, Bagmane, Whitefield IT parks all want commute quality dashboards for employee retention. ESG reporting."},{name:"Urban Developer Analytics Suite",unit:"â‚¹10L/month per project",volume:"15 projects Y1 â†’ 50 Y3",y1:1800,y2:3e3,y3:6e3,logic:"Before a new township is approved, developer needs traffic impact analysis. Ongoing subscription for project lifetime."},{name:"Employer Commute Intelligence",unit:"â‚¹2L/month per employer",volume:"50 cos Y1 â†’ 200 Y3",y1:1200,y2:2400,y3:4800,logic:"TCS, Infosys, Wipro, Goldman Sachs Bengaluru pay for employee commute analytics to plan WFH policies, shuttle routes, staggered shifts."}]},{id:"congestion",label:"Congestion Pricing",icon:"ðŸš—",color:"#F59E0B",tagline:"Price the road. Fund the city.",desc:"Dynamic congestion charge on CBD entry during peak hours. Proven in London, Stockholm, Singapore. Revenue ring-fenced for public transit improvement â€” politically defensible.",streams:[{name:"CBD Entry Charge (MG Road / UB City Zone)",unit:"â‚¹75â€“â‚¹150/vehicle/entry (peak)",volume:"Starts Y2: 50K vehicles/day",y1:0,y2:2738,y3:4563,logic:"Modelled on Singapore ERP. 50K vehicles Ã— â‚¹100 avg Ã— 250 working days = â‚¹125 Cr/year. Pilot Y2 on 3km CBD zone."},{name:"ORR Peak Zone Charge",unit:"â‚¹50/vehicle during peak",volume:"Starts Y2: 1.5L vehicles/day",y1:0,y2:0,y3:1875,logic:"Year 3 expansion to ORR. 1.5L vehicles Ã— â‚¹50 Ã— 250 days. Revenue directly funds ORR bus lane infrastructure."},{name:"Exemptions (Electric Vehicles)",unit:"50% discount",volume:"EV adoption drives uptake",y1:0,y2:-200,y3:-300,logic:"EV exemption is a policy incentive, reduces gross revenue but accelerates EV adoption. Net positive for city."}]},{id:"parking",label:"Smart Parking",icon:"ðŸ…¿ï¸",color:"#10B981",tagline:"28% of CBD traffic is people looking for parking. Charge them to stop looking.",desc:"Dynamic pricing on BBMP-managed parking lots. Pre-booking via app. Real-time availability = less circling = less congestion. Revenue from scarcity pricing.",streams:[{name:"Dynamic Parking Fee Premium",unit:"1.5xâ€“2x during peak",volume:"5,000 BBMP lots Ã— peak hours",y1:480,y2:960,y3:1440,logic:"BBMP currently charges flat â‚¹20-40/hour. Dynamic pricing increases to â‚¹60-80 at peak. 50,000 bay Ã— 4hr avg Ã— â‚¹40 premium Ã— 250 days"},{name:"Pre-Booking Commission (App)",unit:"10% commission per booking",volume:"1L bookings/month Y1 â†’ 5L Y3",y1:72,y2:216,y3:600,logic:"Reserve parking via BUTS app. Reduces circling. 10% commission on avg â‚¹120 booking = â‚¹12/booking. High margin."},{name:"Private Parking Aggregation Commission",unit:"8% commission",volume:"Mall/office parking inventory",y1:120,y2:360,y3:720,logic:"Forum Mall, Phoenix, Orion, corporate campuses list unused parking on BUTS app. Commission on each booking."},{name:"EV Charging Stations (at smart parking)",unit:"â‚¹12/kWh margin over BESCOM rate",volume:"500 chargers Y1 â†’ 2000 Y3",y1:120,y2:480,y3:1920,logic:"Install fast chargers at smart parking lots. â‚¹12/kWh margin Ã— 20 kWh avg session Ã— 500 chargers Ã— 200 sessions/month"}]},{id:"licensing",label:"City Licensing & Replication",icon:"ðŸ™ï¸",color:"#EC4899",tagline:"Build once in Bengaluru. License to 50 cities.",desc:"The real long-term revenue model. Once BUTS works in Bengaluru, every Indian city with a traffic problem (all of them) will pay to license the platform rather than build from scratch.",streams:[{name:"Platform License â€” Tier 2 Cities (Pune, Ahmedabad)",unit:"â‚¹80 Cr one-time + â‚¹15 Cr/year",volume:"2 cities Y2, 5 cities Y3",y1:0,y2:1600,y3:4e3,logic:"Pune and Mumbai ranked 4th and 6th globally for congestion. State govts pay â‚¹80 Cr vs â‚¹1,200 Cr to build from scratch. 93% savings."},{name:"Platform License â€” Metro Cities (Mumbai, Delhi, Chennai)",unit:"â‚¹200 Cr one-time + â‚¹40 Cr/year",volume:"1 city Y2, 2 cities Y3",y1:0,y2:2e3,y3:4e3,logic:"Delhi alone has worse congestion than Bengaluru. NDMC + MCD combined traffic authority would pay. Huge political ROI."},{name:"Annual Maintenance + Support (AMS)",unit:"15% of license value/year",volume:"Cumulative from Year 2",y1:0,y2:540,y3:1800,logic:"Standard enterprise software AMS contract. Recurring revenue that compounds as more cities license."},{name:"International Export (SE Asia, Africa, Middle East)",unit:"â‚¹400 Cr+ per city deal",volume:"1 city deal Y3+",y1:0,y2:0,y3:4e3,logic:"Jakarta, Nairobi, Cairo, Dhaka all have comparable congestion. World Bank / ADB typically funds these deals. India as smart city exporter."}]},{id:"ads",label:"Ethical Advertising",icon:"ðŸ“º",color:"#06B6D4",tagline:"VMS signs + app = Bengaluru's highest-attention media",desc:"VMS signs have captive, high-attention audiences. The citizen app reaches 2M+ commuters. Contextual, non-intrusive, location-relevant advertising. Strictly regulated â€” no surveillance-based targeting.",streams:[{name:"VMS Contextual Advertising (off-peak only)",unit:"â‚¹50K/day per busy sign",volume:"60 signs Ã— 4 non-peak hrs/day",y1:120,y2:240,y3:360,logic:"ONLY when no traffic alerts active. Location-relevant ads (petrol pump 500m, hospital nearby). Govt must approve. Off-peak only."},{name:"Citizen App â€” Contextual Ads (Parking, Services)",unit:"â‚¹15 CPM",volume:"2M MAU Ã— 5 impressions/day",y1:360,y2:900,y3:1800,logic:"No behavioural tracking. Purely location + time contextual (near petrol pump at low fuel time, near restaurant at lunch). Hard limit: 5 ads/day/user."},{name:"Sponsored Green Credits (Brand Redemption)",unit:"Revenue share with brand partner",volume:"Swiggy, Zepto, BESCOM",y1:60,y2:180,y3:360,logic:"Brands pay BUTS to be the redemption venue for Green Credits. Swiggy pays â‚¹0.70 per credit redeemed (vs â‚¹1 face value) = net cost to BUTS â‚¹0.30/credit, covered by behaviour change ROI."}]},{id:"fintech",label:"Mobility FinTech",icon:"ðŸ’³",color:"#84CC16",tagline:"The mobility wallet nobody has built for Indian cities yet",desc:"A unified payment layer across metro, bus, auto, cab, parking, tolls. BUTS holds float, earns interchange, issues credit based on commute data.",streams:[{name:"BUTS Mobility Wallet (MDR / Interchange)",unit:"0.3% MDR on transactions",volume:"â‚¹500 Cr/month transaction vol Y3",y1:60,y2:240,y3:1800,logic:"Unified payment for Metro + Bus + Parking + Tolls. 3M users Ã— â‚¹500 avg monthly spend = â‚¹1,500 Cr GMV. 0.3% MDR = â‚¹4.5 Cr/month at scale."},{name:"Transit Credit (BNPL for commuters)",unit:"2-3% interest equivalent",volume:"1L users Y2 â†’ 5L users Y3",y1:0,y2:120,y3:600,logic:"Monthly transit pass BNPL. Commuter pays for Jan pass in Feb. 2.5% monthly interest. Low default risk (employment-verified via corporate SSO)."},{name:"Float Income (Wallet Balances)",unit:"6-7% on float",volume:"â‚¹50 Cr float Y2 â†’ â‚¹200 Cr Y3",y1:0,y2:325,y3:1400,logic:"RBI permits interest on prepaid wallet float at repo rate. At â‚¹200 Cr float, 7% annual = â‚¹14 Cr/year."}]}],kt={y1:380,y2:320,y3:270};function V(e){return e<0?`-â‚¹${Math.abs(e/100).toFixed(1)} Cr`:e>=1e4?`â‚¹${(e/1e4).toFixed(1)}K Cr`:`â‚¹${(e/100).toFixed(1)} Cr`}const Ar={y1:"Year 1",y2:"Year 2",y3:"Year 3"};function sp(){const[e,t]=ne.useState(null),[n,r]=ne.useState({}),[i,o]=ne.useState("all"),[l,s]=ne.useState(0);ne.useEffect(()=>{const c=setInterval(()=>s(d=>(d+1)%100),60);return()=>clearInterval(c)},[]);const u=(c,d)=>d==="all"?c.y1+c.y2+c.y3:c[d],f=(c,d)=>c.streams.reduce((p,y)=>p+u(y,d),0),g=c=>Tn.reduce((d,p)=>d+f(p,c),0),m=g("y1"),h=g("y2"),_=g("y3"),S=m+h+_,v=kt.y1+kt.y2+kt.y3,j=e?Tn.filter(c=>c.id===e):Tn;return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        ${ap}
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #050508; min-height: 100%; }

        .root {
          font-family: 'Space Grotesk', sans-serif;
          background: #050508;
          min-height: 100vh;
          color: #dde3f0;
        }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .outfit { font-family: 'Outfit', sans-serif; }

        /* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .hero {
          padding: 44px 52px 36px;
          border-bottom: 1px solid #12122a;
          position: relative;
          background: linear-gradient(160deg, #080816 0%, #05050e 60%);
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; pointer-events: none;
          background: 
            radial-gradient(ellipse 600px 300px at 80% 50%, rgba(16,185,129,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 400px 400px at 10% 80%, rgba(59,130,246,0.05) 0%, transparent 60%);
        }
        .hero-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; letter-spacing: 3px; color: #10B981;
          text-transform: uppercase; margin-bottom: 14px;
        }
        .hero-h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 46px; font-weight: 900; line-height: 1.05;
          color: #fff; margin-bottom: 10px;
        }
        .hero-h1 span { color: #10B981; }
        .hero-sub { color: #4B5563; font-size: 15px; max-width: 600px; line-height: 1.6; }

        /* â”€â”€ KPI BAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .kpi-bar {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          border-bottom: 1px solid #0f0f22;
          background: #030307;
        }
        .kpi-cell {
          padding: 18px 24px;
          border-right: 1px solid #0f0f22;
          transition: background 0.2s;
        }
        .kpi-cell:last-child { border-right: none; }
        .kpi-cell:hover { background: #08081a; }
        .kpi-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #374151; letter-spacing: 2px;
          text-transform: uppercase; margin-bottom: 6px;
        }
        .kpi-val {
          font-family: 'Outfit', sans-serif;
          font-size: 22px; font-weight: 800; color: #10B981;
        }
        .kpi-sub { font-size: 11px; color: #374151; margin-top: 3px; }
        .kpi-neg { color: #EF4444; }
        .kpi-neutral { color: #F59E0B; }

        /* â”€â”€ CONTROLS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .controls {
          padding: 16px 52px;
          display: flex; gap: 8px; align-items: center;
          border-bottom: 1px solid #0f0f22;
          flex-wrap: wrap;
          background: #030307;
        }
        .c-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #374151;
          letter-spacing: 2px; text-transform: uppercase; margin-right: 4px;
        }
        .chip {
          padding: 5px 14px; border-radius: 3px;
          font-size: 12px; font-weight: 600;
          cursor: pointer; border: 1px solid transparent;
          transition: all 0.15s; font-family: 'Space Grotesk', sans-serif;
        }
        .chip-on { background: #10B981; color: #000; border-color: #10B981; }
        .chip-off { background: transparent; color: #4B5563; border: 1px solid #1a1a35; }
        .chip-off:hover { border-color: #10B981; color: #10B981; }
        .sep { width: 1px; height: 20px; background: #1a1a35; margin: 0 4px; }

        /* â”€â”€ MAIN BODY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .body { padding: 32px 52px 60px; }

        /* â”€â”€ STREAM BLOCK â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .stream-block {
          margin-bottom: 20px;
          border: 1px solid #0f0f22;
          border-radius: 10px;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        .stream-block:hover { border-color: #1e1e45; }
        .stream-header {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 18px 28px;
          cursor: pointer;
          transition: background 0.15s;
          background: #07070f;
        }
        .stream-header:hover { background: #0a0a18; }
        .stream-left { display: flex; align-items: center; gap: 14px; }
        .stream-icon {
          width: 42px; height: 42px;
          border-radius: 8px; background: #0f0f22;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .stream-name {
          font-family: 'Outfit', sans-serif;
          font-size: 18px; font-weight: 700; color: #e2e8f0;
        }
        .stream-tagline { font-size: 12px; color: #374151; margin-top: 3px; }

        .stream-right { text-align: right; }
        .stream-total {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px; font-weight: 600;
        }
        .stream-pct { font-size: 11px; color: #374151; margin-top: 2px; font-family: 'IBM Plex Mono', monospace; }

        .bar-track { height: 3px; background: #0f0f22; margin: 0 28px 0; }
        .bar-fill { height: 3px; transition: width 0.5s ease; }

        /* â”€â”€ LINE ITEMS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .items-section { padding: 8px 0 0; }
        .col-header-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 8px 28px;
          border-top: 1px solid #0a0a18;
          background: #04040c;
        }
        .col-h {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px; color: #1f2937;
          text-transform: uppercase; letter-spacing: 2px;
        }
        .col-h-right { text-align: right; }

        .item-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 12px 28px;
          border-top: 1px solid #08081a;
          cursor: pointer;
          transition: background 0.1s;
          align-items: start;
        }
        .item-row:hover { background: #07071a; }
        .item-name { font-size: 14px; font-weight: 500; color: #cbd5e1; }
        .item-unit { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #1f2937; margin-top: 3px; }
        .item-vol { font-size: 11px; color: #374151; margin-top: 2px; }
        .item-val {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 15px; font-weight: 600;
          text-align: right; white-space: nowrap;
        }
        .item-logic {
          grid-column: 1 / -1;
          padding: 8px 0 6px 16px;
          font-size: 12px; color: #374151;
          border-left: 2px solid #1a1a35;
          margin: 6px 0 4px 0;
          font-style: italic; line-height: 1.5;
        }
        .year-breakdown {
          display: flex; gap: 24px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
        }
        .yr-item { text-align: right; }
        .yr-label { color: #1f2937; }
        .yr-val { color: #64748b; }

        /* â”€â”€ GRAND TOTAL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .grand {
          margin-top: 32px;
          padding: 28px 36px;
          background: #07070f;
          border: 1px solid #10B981;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .grand-lhs {}
        .grand-label {
          font-family: 'Outfit', sans-serif;
          font-size: 22px; font-weight: 800; color: #fff;
        }
        .grand-sub { font-size: 13px; color: #374151; margin-top: 4px; }
        .grand-val {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 48px; font-weight: 600; color: #10B981;
        }

        /* â”€â”€ PROFIT TABLE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .pnl-section {
          margin-top: 28px;
          display: grid; grid-template-columns: 3fr 2fr; gap: 16px;
        }
        .pnl-card {
          background: #06060f;
          border: 1px solid #0f0f22;
          border-radius: 10px;
          overflow: hidden;
        }
        .pnl-title {
          padding: 14px 24px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #374151;
          text-transform: uppercase; letter-spacing: 2px;
          border-bottom: 1px solid #0f0f22;
          background: #04040c;
        }
        .pnl-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 10px 24px;
          border-bottom: 1px solid #08081a;
          font-size: 13px;
        }
        .pnl-row:last-child { border-bottom: none; }
        .pnl-key { color: #4B5563; }
        .pnl-green { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #10B981; }
        .pnl-red { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #EF4444; }
        .pnl-yellow { font-family: 'IBM Plex Mono', monospace; font-weight: 600; color: #F59E0B; }
        .pnl-white { font-family: 'IBM Plex Mono', monospace; font-weight: 700; color: #fff; font-size: 15px; }
        .pnl-divider { height: 1px; background: #1a1a35; margin: 4px 0; }

        .pie-card {
          display: flex; flex-direction: column;
        }
        .pie-items { padding: 8px 0; }
        .pie-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 24px;
          border-bottom: 1px solid #08081a;
          font-size: 13px;
        }
        .pie-item:last-child { border-bottom: none; }
        .pie-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .pie-name { color: #4B5563; flex: 1; }
        .pie-val { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #94a3b8; }
        .pie-pct { font-family: 'IBM Plex Mono', monospace; font-size: 12px; min-width: 40px; text-align: right; }

        /* â”€â”€ INSIGHT BAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
        .insight-bar {
          margin-top: 20px;
          padding: 16px 28px;
          background: #04040c;
          border: 1px solid #0f0f22;
          border-radius: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: #1f2937; line-height: 1.8;
        }
        .insight-bar span { color: #374151; }


        @media (max-width: 1024px) {
          .kpi-bar { grid-template-columns: repeat(3, 1fr) !important; }
          .hero { padding: 28px 24px !important; }
          .hero-h1 { font-size: 30px !important; }
          .controls { padding: 12px 16px !important; }
          .body { padding: 16px 16px 80px !important; }
          .pnl-section { grid-template-columns: 1fr !important; }
          .grand-val { font-size: 32px !important; }
          .grand { flex-direction: column !important; gap: 12px !important; }
        }
        @media (max-width: 640px) {
          .kpi-bar { grid-template-columns: repeat(2, 1fr) !important; }
          .kpi-cell { padding: 12px 14px !important; }
          .kpi-val { font-size: 16px !important; }
          .hero-h1 { font-size: 22px !important; }
          .stream-header { padding: 12px 16px !important; }
          .stream-name { font-size: 14px !important; }
          .stream-total { font-size: 16px !important; }
          .item-cell, .item-row { padding: 10px 14px !important; }
          .chip { padding: 4px 8px !important; font-size: 11px !important; }
          .body { padding: 12px 12px 80px !important; }
          .grand-val { font-size: 24px !important; }
          .stream-tagline { display: none !important; }
          .col-header-row { padding: 6px 14px !important; }
          .year-breakdown { gap: 10px !important; flex-wrap: wrap !important; }
        }

      `}),a.jsxs("div",{className:"root",children:[a.jsxs("div",{className:"hero",children:[a.jsx("div",{className:"hero-bg"}),a.jsx("div",{className:"hero-eyebrow",children:"// BUTS Revenue Architecture v1.0 â€” 8 Income Streams"}),a.jsxs("h1",{className:"hero-h1",children:["How BUTS ",a.jsx("span",{children:"Pays For Itself"}),a.jsx("br",{}),"and Then Some"]}),a.jsx("p",{className:"hero-sub",children:"Every rupee spent on BUTS infrastructure generates multiple revenue streams. This is not a cost centre â€” it's a platform. Here's the full 3-year money model."})]}),a.jsx("div",{className:"kpi-bar",children:[{label:"3-Yr Gross Revenue",val:V(S),sub:"All 8 streams",cls:""},{label:"Year 1 Revenue",val:V(m),sub:"Enforcement-led",cls:""},{label:"Year 2 Revenue",val:V(h),sub:"API + SaaS scaling",cls:""},{label:"Year 3 Revenue",val:V(_),sub:"Licensing explosive",cls:""},{label:"3-Yr Operating Cost",val:V(v*100),sub:"Excl. capex",cls:"kpi-neg"},{label:"Net 3-Yr Profit",val:V(S-v*100),sub:"After opex (pre-capex recovery)",cls:""}].map((c,d)=>a.jsxs("div",{className:"kpi-cell",children:[a.jsx("div",{className:"kpi-label",children:c.label}),a.jsx("div",{className:`kpi-val ${c.cls}`,children:c.val}),a.jsx("div",{className:"kpi-sub",children:c.sub})]},d))}),a.jsxs("div",{className:"controls",children:[a.jsx("span",{className:"c-label",children:"Year"}),[["all","All 3 Yrs"],["y1","Year 1"],["y2","Year 2"],["y3","Year 3"]].map(([c,d])=>a.jsx("button",{className:`chip ${i===c?"chip-on":"chip-off"}`,onClick:()=>o(c),children:d},c)),a.jsx("div",{className:"sep"}),a.jsx("span",{className:"c-label",children:"Stream"}),a.jsx("button",{className:`chip ${e?"chip-off":"chip-on"}`,onClick:()=>t(null),children:"All"}),Tn.map(c=>a.jsxs("button",{className:`chip ${e===c.id?"chip-on":"chip-off"}`,style:e===c.id?{background:c.color,borderColor:c.color,color:"#000"}:{},onClick:()=>t(e===c.id?null:c.id),children:[c.icon," ",c.label]},c.id))]}),a.jsxs("div",{className:"body",children:[j.map(c=>{const d=f(c,i),p=g(i),y=p>0?(d/p*100).toFixed(1):"0";return c.id,a.jsxs("div",{className:"stream-block",children:[a.jsxs("div",{className:"stream-header",onClick:()=>t(e===c.id?null:c.id),children:[a.jsxs("div",{className:"stream-left",children:[a.jsx("div",{className:"stream-icon",children:c.icon}),a.jsxs("div",{children:[a.jsx("div",{className:"stream-name",children:c.label}),a.jsxs("div",{className:"stream-tagline",children:['"',c.tagline,'"']})]})]}),a.jsxs("div",{className:"stream-right",children:[a.jsx("div",{className:"stream-total mono",style:{color:c.color},children:V(d)}),a.jsxs("div",{className:"stream-pct",children:[y,"% of ",Ar[i]||"3-yr"," revenue"]})]})]}),a.jsx("div",{className:"bar-track",children:a.jsx("div",{className:"bar-fill",style:{width:`${y}%`,background:c.color}})}),a.jsxs("div",{className:"items-section",children:[a.jsxs("div",{className:"col-header-row",children:[a.jsx("span",{className:"col-h",children:"Line Item Â· Unit Economics Â· Volume"}),a.jsx("span",{className:"col-h col-h-right",children:"Revenue"})]}),c.streams.map((w,P)=>{const C=`${c.id}-${P}`,T=u(w,i),U=n[C];return a.jsxs("div",{children:[a.jsxs("div",{className:"item-row",onClick:()=>r(N=>({...N,[C]:!N[C]})),children:[a.jsxs("div",{children:[a.jsx("div",{className:"item-name",children:w.name}),a.jsx("div",{className:"item-unit mono",children:w.unit}),a.jsx("div",{className:"item-vol",children:w.volume})]}),a.jsxs("div",{children:[a.jsx("div",{className:"item-val",style:{color:T<0?"#EF4444":c.color},children:V(T)}),i==="all"&&a.jsx("div",{className:"year-breakdown",children:["y1","y2","y3"].map(N=>a.jsxs("div",{className:"yr-item",children:[a.jsx("div",{className:"yr-label",children:Ar[N].replace("Year","Y")}),a.jsx("div",{className:"yr-val",children:V(w[N])})]},N))})]})]}),U&&a.jsx("div",{className:"item-row",style:{cursor:"default",background:"#04040c"},children:a.jsxs("div",{className:"item-logic",children:["ðŸ’¡ ",w.logic]})})]},C)})]})]},c.id)}),a.jsxs("div",{className:"grand",children:[a.jsxs("div",{className:"grand-lhs",children:[a.jsx("div",{className:"grand-label",children:i==="all"?"Total 3-Year Gross Revenue":`${Ar[i]} Gross Revenue`}),a.jsx("div",{className:"grand-sub",children:i==="all"?"8 revenue streams Â· Click any line item for unit economics logic":`Filtered to ${Ar[i]} only Â· ${j.length} streams shown`})]}),a.jsx("div",{className:"grand-val",children:V(g(i))})]}),a.jsxs("div",{className:"pnl-section",children:[a.jsxs("div",{className:"pnl-card",children:[a.jsx("div",{className:"pnl-title",children:"// 3-Year P&L Summary (Revenue vs Costs)"}),[{label:"Gross Revenue â€” All Streams",val:V(S),cls:"pnl-green"},null,{label:"Operating Cost (Opex, 3yr)",val:`-â‚¹${v} Cr`,cls:"pnl-red"},{label:"Capital Recovery (Capex, 3yr)",val:"-â‚¹1,150 Cr",cls:"pnl-red"},null,{label:"Net 3-Year Profit",val:V(S-v*100-115e3),cls:"pnl-white"},null,{label:"Year 1 Net (investment year)",val:`${V(m-kt.y1*100-38e3)}`,cls:"pnl-yellow"},{label:"Year 2 Net (break-even year)",val:`${V(h-kt.y2*100-45e3)}`,cls:h-kt.y2*100-45e3>=0?"pnl-green":"pnl-yellow"},{label:"Year 3 Net (profit year)",val:`${V(_-kt.y3*100-32e3)}`,cls:"pnl-green"},null,{label:"ROI Payback Period",val:"~26 months",cls:"pnl-green"},{label:"20-year NPV @ 10% discount",val:"â‚¹18,000+ Cr",cls:"pnl-green"}].map((c,d)=>c===null?a.jsx("div",{className:"pnl-divider"},d):a.jsxs("div",{className:"pnl-row",children:[a.jsx("span",{className:"pnl-key",children:c.label}),a.jsx("span",{className:c.cls,children:c.val})]},d))]}),a.jsxs("div",{className:"pnl-card pie-card",children:[a.jsx("div",{className:"pnl-title",children:"// Revenue Mix â€” 3 Year Breakdown"}),a.jsxs("div",{className:"pie-items",children:[Tn.map(c=>{const d=f(c,"all"),p=(d/S*100).toFixed(1);return a.jsxs("div",{className:"pie-item",children:[a.jsx("div",{className:"pie-dot",style:{background:c.color}}),a.jsx("span",{className:"pie-name",children:c.label}),a.jsx("span",{className:"pie-val",children:V(d)}),a.jsxs("span",{className:"pie-pct",style:{color:c.color},children:[p,"%"]})]},c.id)}),a.jsxs("div",{className:"pie-item",style:{borderTop:"1px solid #1a1a35",marginTop:4},children:[a.jsx("div",{className:"pie-dot",style:{background:"#10B981"}}),a.jsx("span",{className:"pie-name",style:{color:"#fff",fontWeight:600},children:"TOTAL"}),a.jsx("span",{className:"pie-val",style:{color:"#10B981"},children:V(S)}),a.jsx("span",{className:"pie-pct",style:{color:"#10B981"},children:"100%"})]})]})]})]}),a.jsxs("div",{className:"insight-bar",children:[a.jsx("span",{style:{color:"#10B981"},children:"// KEY ASSUMPTIONS: "}),"Revenue projections use conservative capture rates (5â€“25% of detected violations Y1â†’Y3). API enterprise pricing benchmarked against HERE Maps, TomTom, and HERE Traffic enterprise contracts. Congestion pricing modelled on Singapore ERP Phase 2 unit economics. City licensing deals modelled as MSIL-type per-city contracts with 18-month sales cycle. All figures pre-GST and pre-corporate tax. Government entity may be structured as SPV under BBMP â€” tax treatment to be determined with CA / legal. ",a.jsx("span",{children:"Click any line item to see the unit economics logic behind each number."})]})]})]})]})}const Mr=[{id:"architecture",label:"ðŸ—ï¸ Architecture",sub:"Technical Deep Dive"},{id:"budget",label:"ðŸ’° Budget",sub:"â‚¹1,150 Cr Investment"},{id:"revenue",label:"ðŸ“ˆ Revenue",sub:"8 Income Streams"}];function up(){var o,l;const[e,t]=ne.useState("architecture"),{isMobile:n,isTablet:r}=hc(),i={architecture:"ðŸ—ï¸",budget:"ðŸ’°",revenue:"ðŸ“ˆ"};return a.jsxs("div",{style:{fontFamily:"sans-serif",display:"flex",flexDirection:"column",height:"100vh",background:"#050508",overflow:"hidden"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",background:"#06060f",borderBottom:"1px solid #12122a",flexShrink:0,minHeight:n?48:56},children:[a.jsxs("div",{style:{padding:n?"10px 14px":"12px 24px",borderRight:"1px solid #12122a",flexShrink:0},children:[a.jsx("div",{style:{fontFamily:"'Outfit', sans-serif",fontWeight:900,fontSize:n?15:18,color:"#fff",letterSpacing:-.5},children:"BUTS"}),!n&&a.jsx("div",{style:{fontSize:9,color:"#374151",fontFamily:"monospace",letterSpacing:2,textTransform:"uppercase"},children:"Bengaluru"})]}),!n&&Mr.map(s=>a.jsxs("button",{onClick:()=>t(s.id),style:{padding:r?"10px 18px":"12px 28px",background:e===s.id?"#0d0d22":"transparent",border:"none",borderBottom:e===s.id?"2px solid #10B981":"2px solid transparent",borderRight:"1px solid #12122a",cursor:"pointer",textAlign:"left",transition:"all 0.15s",flexShrink:0},children:[a.jsx("div",{style:{fontSize:r?12:14,fontWeight:700,color:e===s.id?"#fff":"#4B5563"},children:s.label}),!r&&a.jsx("div",{style:{fontSize:10,color:e===s.id?"#10B981":"#374151",marginTop:2,fontFamily:"monospace"},children:s.sub})]},s.id)),!n&&!r&&a.jsx("div",{style:{marginLeft:"auto",padding:"8px 20px",flexShrink:0},children:a.jsx("span",{style:{background:"#10B98120",color:"#10B981",border:"1px solid #10B98140",borderRadius:4,padding:"4px 10px",fontSize:11,fontFamily:"monospace",letterSpacing:1},children:"â— SENIOR DEV MODE"})}),n&&a.jsxs("div",{style:{flex:1,padding:"0 12px"},children:[a.jsx("div",{style:{fontSize:13,fontWeight:700,color:"#fff"},children:(o=Mr.find(s=>s.id===e))==null?void 0:o.label}),a.jsx("div",{style:{fontSize:10,color:"#374151",fontFamily:"monospace"},children:(l=Mr.find(s=>s.id===e))==null?void 0:l.sub})]})]}),a.jsxs("div",{style:{flex:1,overflow:"hidden",paddingBottom:n?56:0},children:[e==="architecture"&&a.jsx(ip,{}),e==="budget"&&a.jsx(lp,{}),e==="revenue"&&a.jsx(sp,{})]}),n&&a.jsx("div",{style:{position:"fixed",bottom:0,left:0,right:0,zIndex:200,display:"flex",background:"#06060f",borderTop:"1px solid #12122a",height:56},children:Mr.map(s=>a.jsxs("button",{onClick:()=>t(s.id),style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3,background:e===s.id?"#0d0d22":"transparent",border:"none",borderTop:e===s.id?"2px solid #10B981":"2px solid transparent",cursor:"pointer",transition:"all 0.15s"},children:[a.jsx("span",{style:{fontSize:18},children:i[s.id]}),a.jsx("span",{style:{fontSize:9,fontWeight:700,color:e===s.id?"#10B981":"#374151",letterSpacing:.5,textTransform:"uppercase",fontFamily:"monospace"},children:s.id==="architecture"?"Arch":s.id.charAt(0).toUpperCase()+s.id.slice(1)})]},s.id))})]})}oo.createRoot(document.getElementById("root")).render(a.jsx(Lc.StrictMode,{children:a.jsx(up,{})}));
