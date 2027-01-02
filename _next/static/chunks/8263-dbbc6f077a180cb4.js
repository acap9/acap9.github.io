(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8263],{88078:function(e,t,r){"use strict";r.d(t,{Z:function(){return E}});var n=r(63366),o=r(87462),a=r(67294),i=r(86010),l=r(70917),u=r(27192);function s(e){return String(e).match(/[\d.\-+]*\s*(.*)/)[1]||""}function c(e){return parseFloat(e)}var f=r(41796),h=r(90948),d=r(33616),p=r(28979);function m(e){return(0,p.Z)("MuiSkeleton",e)}(0,r(76087).Z)("MuiSkeleton",["root","text","rectangular","circular","pulse","wave","withChildren","fitContent","heightAuto"]);var v=r(85893);const y=["animation","className","component","height","style","variant","width"];let g,b,w,C,k=e=>e;const S=(0,l.F4)(g||(g=k`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),M=(0,l.F4)(b||(b=k`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)),A=(0,h.ZP)("span",{name:"MuiSkeleton",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:r}=e;return[t.root,t[r.variant],!1!==r.animation&&t[r.animation],r.hasChildren&&t.withChildren,r.hasChildren&&!r.width&&t.fitContent,r.hasChildren&&!r.height&&t.heightAuto]}})((({theme:e,ownerState:t})=>{const r=s(e.shape.borderRadius)||"px",n=c(e.shape.borderRadius);return(0,o.Z)({display:"block",backgroundColor:(0,f.Fq)(e.palette.text.primary,"light"===e.palette.mode?.11:.13),height:"1.2em"},"text"===t.variant&&{marginTop:0,marginBottom:0,height:"auto",transformOrigin:"0 55%",transform:"scale(1, 0.60)",borderRadius:`${n}${r}/${Math.round(n/.6*10)/10}${r}`,"&:empty:before":{content:'"\\00a0"'}},"circular"===t.variant&&{borderRadius:"50%"},t.hasChildren&&{"& > *":{visibility:"hidden"}},t.hasChildren&&!t.width&&{maxWidth:"fit-content"},t.hasChildren&&!t.height&&{height:"auto"})}),(({ownerState:e})=>"pulse"===e.animation&&(0,l.iv)(w||(w=k`
      animation: ${0} 1.5s ease-in-out 0.5s infinite;
    `),S)),(({ownerState:e,theme:t})=>"wave"===e.animation&&(0,l.iv)(C||(C=k`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 1.6s linear 0.5s infinite;
        background: linear-gradient(90deg, transparent, ${0}, transparent);
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `),M,t.palette.action.hover)));var E=a.forwardRef((function(e,t){const r=(0,d.Z)({props:e,name:"MuiSkeleton"}),{animation:a="pulse",className:l,component:s="span",height:c,style:f,variant:h="text",width:p}=r,g=(0,n.Z)(r,y),b=(0,o.Z)({},r,{animation:a,component:s,variant:h,hasChildren:Boolean(g.children)}),w=(e=>{const{classes:t,variant:r,animation:n,hasChildren:o,width:a,height:i}=e,l={root:["root",r,n,o&&"withChildren",o&&!a&&"fitContent",o&&!i&&"heightAuto"]};return(0,u.Z)(l,m,t)})(b);return(0,v.jsx)(A,(0,o.Z)({as:s,ref:t,className:(0,i.Z)(w.root,l),ownerState:b},g,{style:(0,o.Z)({width:p,height:c},f)}))}))},48418:function(e,t,r){"use strict";function n(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function o(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var r=null==e?null:"undefined"!==typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,o,a=[],i=!0,l=!1;try{for(r=r.call(e);!(i=(n=r.next()).done)&&(a.push(n.value),!t||a.length!==t);i=!0);}catch(u){l=!0,o=u}finally{try{i||null==r.return||r.return()}finally{if(l)throw o}}return a}}(e,t)||function(e,t){if(!e)return;if("string"===typeof e)return n(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);"Object"===r&&e.constructor&&(r=e.constructor.name);if("Map"===r||"Set"===r)return Array.from(r);if("Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return n(e,t)}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}t.default=void 0;var a,i=(a=r(67294))&&a.__esModule?a:{default:a},l=r(76273),u=r(90387),s=r(57190);var c={};function f(e,t,r,n){if(e&&l.isLocalURL(t)){e.prefetch(t,r,n).catch((function(e){0}));var o=n&&"undefined"!==typeof n.locale?n.locale:e&&e.locale;c[t+"%"+r+(o?"%"+o:"")]=!0}}var h=function(e){var t,r=!1!==e.prefetch,n=u.useRouter(),a=i.default.useMemo((function(){var t=o(l.resolveHref(n,e.href,!0),2),r=t[0],a=t[1];return{href:r,as:e.as?l.resolveHref(n,e.as):a||r}}),[n,e.href,e.as]),h=a.href,d=a.as,p=e.children,m=e.replace,v=e.shallow,y=e.scroll,g=e.locale;"string"===typeof p&&(p=i.default.createElement("a",null,p));var b=(t=i.default.Children.only(p))&&"object"===typeof t&&t.ref,w=o(s.useIntersection({rootMargin:"200px"}),2),C=w[0],k=w[1],S=i.default.useCallback((function(e){C(e),b&&("function"===typeof b?b(e):"object"===typeof b&&(b.current=e))}),[b,C]);i.default.useEffect((function(){var e=k&&r&&l.isLocalURL(h),t="undefined"!==typeof g?g:n&&n.locale,o=c[h+"%"+d+(t?"%"+t:"")];e&&!o&&f(n,h,d,{locale:t})}),[d,h,k,g,r,n]);var M={ref:S,onClick:function(e){t.props&&"function"===typeof t.props.onClick&&t.props.onClick(e),e.defaultPrevented||function(e,t,r,n,o,a,i,u){("A"!==e.currentTarget.nodeName.toUpperCase()||!function(e){var t=e.currentTarget.target;return t&&"_self"!==t||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.nativeEvent&&2===e.nativeEvent.which}(e)&&l.isLocalURL(r))&&(e.preventDefault(),t[o?"replace":"push"](r,n,{shallow:a,locale:u,scroll:i}))}(e,n,h,d,m,v,y,g)},onMouseEnter:function(e){t.props&&"function"===typeof t.props.onMouseEnter&&t.props.onMouseEnter(e),l.isLocalURL(h)&&f(n,h,d,{priority:!0})}};if(e.passHref||"a"===t.type&&!("href"in t.props)){var A="undefined"!==typeof g?g:n&&n.locale,E=n&&n.isLocaleDomain&&l.getDomainLocale(d,A,n&&n.locales,n&&n.domainLocales);M.href=E||l.addBasePath(l.addLocale(d,A,n&&n.defaultLocale))}return i.default.cloneElement(t,M)};t.default=h},57190:function(e,t,r){"use strict";function n(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function o(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var r=null==e?null:"undefined"!==typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,o,a=[],i=!0,l=!1;try{for(r=r.call(e);!(i=(n=r.next()).done)&&(a.push(n.value),!t||a.length!==t);i=!0);}catch(u){l=!0,o=u}finally{try{i||null==r.return||r.return()}finally{if(l)throw o}}return a}}(e,t)||function(e,t){if(!e)return;if("string"===typeof e)return n(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);"Object"===r&&e.constructor&&(r=e.constructor.name);if("Map"===r||"Set"===r)return Array.from(r);if("Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return n(e,t)}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}Object.defineProperty(t,"__esModule",{value:!0}),t.useIntersection=function(e){var t=e.rootRef,r=e.rootMargin,n=e.disabled||!l,c=a.useRef(),f=o(a.useState(!1),2),h=f[0],d=f[1],p=o(a.useState(t?t.current:null),2),m=p[0],v=p[1],y=a.useCallback((function(e){c.current&&(c.current(),c.current=void 0),n||h||e&&e.tagName&&(c.current=function(e,t,r){var n=function(e){var t,r={root:e.root||null,margin:e.rootMargin||""},n=s.find((function(e){return e.root===r.root&&e.margin===r.margin}));n?t=u.get(n):(t=u.get(r),s.push(r));if(t)return t;var o=new Map,a=new IntersectionObserver((function(e){e.forEach((function(e){var t=o.get(e.target),r=e.isIntersecting||e.intersectionRatio>0;t&&r&&t(r)}))}),e);return u.set(r,t={id:r,observer:a,elements:o}),t}(r),o=n.id,a=n.observer,i=n.elements;return i.set(e,t),a.observe(e),function(){if(i.delete(e),a.unobserve(e),0===i.size){a.disconnect(),u.delete(o);var t=s.findIndex((function(e){return e.root===o.root&&e.margin===o.margin}));t>-1&&s.splice(t,1)}}}(e,(function(e){return e&&d(e)}),{root:m,rootMargin:r}))}),[n,m,r,h]);return a.useEffect((function(){if(!l&&!h){var e=i.requestIdleCallback((function(){return d(!0)}));return function(){return i.cancelIdleCallback(e)}}}),[h]),a.useEffect((function(){t&&v(t.current)}),[t]),[y,h]};var a=r(67294),i=r(9311),l="undefined"!==typeof IntersectionObserver;var u=new Map,s=[]},41664:function(e,t,r){e.exports=r(48418)}}]);