const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let a=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:o,getOwnPropertyDescriptor:l,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:d}=Object,_=globalThis,p=_.trustedTypes,u=p?p.emptyScript:"",g=_.reactiveElementPolyfillSupport,m=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?u:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!r(t,e),$={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&o(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);a?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...h(t),...c(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),a=t.litNonce;void 0!==a&&s.setAttribute("nonce",a),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:f).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=s;const n=a.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const n=this.constructor;if(!1===s&&(a=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==a||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[m("elementProperties")]=new Map,b[m("finalized")]=new Map,g?.({ReactiveElement:b}),(_.reactiveElementVersions??=[]).push("2.1.2");const y=globalThis,x=t=>t,w=y.trustedTypes,k=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+S,E=`<${M}>`,C=document,z=()=>C.createComment(""),L=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,H="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,P=/>/g,D=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),T=/'/g,U=/"/g,I=/^(?:script|style|textarea|title)$/i,V=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),Z=V(1),F=V(2),B=Symbol.for("lit-noChange"),j=Symbol.for("lit-nothing"),q=new WeakMap,W=C.createTreeWalker(C,129);function K(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,s=[];let a,n=2===e?"<svg>":3===e?"<math>":"",r=O;for(let e=0;e<i;e++){const i=t[e];let o,l,h=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===O?"!--"===l[1]?r=R:void 0!==l[1]?r=P:void 0!==l[2]?(I.test(l[2])&&(a=RegExp("</"+l[2],"g")),r=D):void 0!==l[3]&&(r=D):r===D?">"===l[0]?(r=a??O,h=-1):void 0===l[1]?h=-2:(h=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?D:'"'===l[3]?U:T):r===U||r===T?r=D:r===R||r===P?r=O:(r=D,a=void 0);const d=r===D&&t[e+1].startsWith("/>")?" ":"";n+=r===O?i+E:h>=0?(s.push(o),i.slice(0,h)+A+i.slice(h)+S+d):i+S+(-2===h?e:d)}return[K(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,n=0;const r=t.length-1,o=this.parts,[l,h]=Y(t,e);if(this.el=X.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&o.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(A)){const e=h[n++],i=s.getAttribute(t).split(S),r=/([.?@])?(.*)/.exec(e);o.push({type:1,index:a,name:r[2],strings:i,ctor:"."===r[1]?et:"?"===r[1]?it:"@"===r[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(S)&&(o.push({type:6,index:a}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=w?w.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],z()),W.nextNode(),o.push({type:2,index:++a});s.append(t[e],z())}}}else if(8===s.nodeType)if(s.data===M)o.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)o.push({type:7,index:a}),t+=S.length-1}a++}}static createElement(t,e){const i=C.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===B)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const n=L(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=G(t,a._$AS(t,e.values),a,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??C).importNode(e,!0);W.currentNode=s;let a=W.nextNode(),n=0,r=0,o=i[0];for(;void 0!==o;){if(n===o.index){let e;2===o.type?e=new Q(a,a.nextSibling,this,t):1===o.type?e=new o.ctor(a,o.name,o.strings,this,t):6===o.type&&(e=new at(a,this,t)),this._$AV.push(e),o=i[++r]}n!==o?.index&&(a=W.nextNode(),n++)}return W.currentNode=C,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),L(t)?t===j||null==t||""===t?(this._$AH!==j&&this._$AR(),this._$AH=j):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==j&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new X(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new Q(this.O(z()),this.O(z()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=j,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=j}_$AI(t,e=this,i,s){const a=this.strings;let n=!1;if(void 0===a)t=G(this,t,e,0),n=!L(t)||t!==this._$AH&&t!==B,n&&(this._$AH=t);else{const s=t;let r,o;for(t=a[0],r=0;r<a.length-1;r++)o=G(this,s[i+r],e,r),o===B&&(o=this._$AH[r]),n||=!L(o)||o!==this._$AH[r],o===j?t=j:t!==j&&(t+=(o??"")+a[r+1]),this._$AH[r]=o}n&&!s&&this.j(t)}j(t){t===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===j?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==j)}}class st extends tt{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??j)===B)return;const i=this._$AH,s=t===j&&i!==j||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==j&&(i===j||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const nt=y.litHtmlPolyfillSupport;nt?.(X,Q),(y.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class ot extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new Q(e.insertBefore(z(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}ot._$litElement$=!0,ot.finalized=!0,rt.litElementHydrateSupport?.({LitElement:ot});const lt=rt.litElementPolyfillSupport;lt?.({LitElement:ot}),(rt.litElementVersions??=[]).push("4.2.2");const ht=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new a(s,t,i)})`
  :host {
    --hc-tile: var(--secondary-background-color, #242424);
    --hc-text: var(--primary-text-color, #e1e1e1);
    --hc-grey: var(--secondary-text-color, #a8a8a8);
    --hc-line: var(--divider-color, #2c2c2c);
    --hc-accent: var(--primary-color, #4ea1ff);
    --hc-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --hc-led: var(--hc-line);
    --hc-glow: transparent;
    --hc-warn: #ffd166;
    --hc-red: #ef5350;
    --hc-green: #66bb6a;
    --hc-lux: #ffe082;
    display: block;
  }

  /* ---- LED frame: the 3 px card border shows what the ring does ---- */
  ha-card {
    position: relative;
    padding: 3px;
    border: none;
    border-radius: var(--ha-card-border-radius, 15px);
    background: var(--hc-ring, var(--hc-led));
    box-shadow: 0 0 var(--hc-glow-size, 18px) var(--hc-glow);
    overflow: hidden;
    transition: box-shadow 0.4s;
  }
  ha-card.light-theme {
    --hc-glow-size: 10px;
  }
  .inner {
    background: var(--hc-bg);
    color: var(--hc-text);
    border-radius: calc(var(--ha-card-border-radius, 15px) - 3px);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .clickable {
    cursor: pointer;
  }

  /* Rotating frames use a conic gradient with an animated angle. --hc-a is
     registered in horus-card.ts (@property doesn't work in shadow DOM). */
  @keyframes hc-spin {
    to {
      --hc-a: 360deg;
    }
  }
  @keyframes hc-pulse {
    50% {
      opacity: 0.55;
    }
  }
  @keyframes hc-blink {
    50% {
      --hc-ring: var(--hc-line);
      --hc-glow: transparent;
    }
  }
  .ring-pulse::before,
  .ring-blink {
    content: "";
  }
  /* pulsing: a layer under the inner card fades in and out */
  ha-card.ring-pulse::before {
    position: absolute;
    inset: 0;
    background: var(--hc-led);
    animation: hc-pulse var(--hc-speed, 1.6s) ease-in-out infinite;
  }
  ha-card.ring-pulse {
    background: var(--hc-line);
  }
  ha-card.ring-pulse .inner {
    position: relative;
  }
  ha-card.ring-blink {
    animation: hc-blink var(--hc-speed, 1s) steps(1) infinite;
  }
  ha-card.ring-spin {
    animation: hc-spin var(--hc-speed, 8s) linear infinite;
  }
  ha-card.ring-rainbow {
    --hc-ring: conic-gradient(from var(--hc-a, 0deg), #ff6b9d, #c792ea, #4ea1ff, #66bb6a, #ffd166, #ff6b9d);
    --hc-glow: rgba(199, 146, 234, 0.35);
  }
  ha-card.ring-scan {
    --hc-ring: conic-gradient(from var(--hc-a, 0deg), var(--hc-led) 0deg 40deg, var(--hc-line) 80deg 360deg);
  }
  ha-card.ring-wave {
    --hc-ring: conic-gradient(
      from var(--hc-a, 0deg),
      var(--hc-led),
      color-mix(in srgb, var(--hc-led) 35%, var(--hc-line)),
      var(--hc-led),
      color-mix(in srgb, var(--hc-led) 35%, var(--hc-line)),
      var(--hc-led)
    );
  }
  @media (prefers-reduced-motion: reduce) {
    ha-card,
    ha-card::before {
      animation: none !important;
    }
  }

  /* ---- header ---- */
  .head,
  .row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .eye {
    flex: none;
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    color: var(--hc-eye, var(--hc-accent));
  }
  .eye.small {
    width: 36px;
    height: 36px;
  }
  .title {
    font-size: 20px;
    font-weight: 500;
    line-height: 1.2;
  }
  .status {
    font-size: 14px;
    font-weight: 500;
    color: var(--hc-eye, var(--hc-accent));
  }
  .meta {
    font-size: 12px;
    color: var(--hc-grey);
    text-align: right;
  }
  .pill-mute {
    display: flex;
    gap: 6px;
    align-items: center;
    padding: 6px 10px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hc-red) 20%, transparent);
    color: var(--hc-red);
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }

  /* ---- tiles ---- */
  .grid4 {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  @container (max-width: 340px) {
    .grid4 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .inner {
    container-type: inline-size;
  }
  .tile {
    background: var(--hc-tile);
    border-radius: 10px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .tile.row {
    flex-direction: row;
    padding: 12px;
  }
  .lbl {
    font-size: 12px;
    color: var(--hc-grey);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .val {
    font-size: 18px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .warn {
    color: var(--hc-warn);
  }
  .good {
    color: var(--hc-green);
  }
  .bad {
    color: var(--hc-red);
  }
  .accent {
    color: var(--hc-accent);
  }
  .lux {
    color: var(--hc-lux);
  }
  ha-card.light-theme {
    --hc-lux: #e0a100;
  }
  ha-card.light-theme .warn {
    color: #c77800;
  }
  .text {
    font-size: 14px;
  }
  .icon {
    flex: none;
    display: block;
  }

  /* ---- media ---- */
  .media {
    gap: 12px;
    padding: 10px;
  }
  .cover {
    flex: none;
    width: 72px;
    height: 72px;
    border-radius: 8px;
    object-fit: cover;
    background: var(--hc-line);
    display: grid;
    place-items: center;
    color: var(--hc-grey);
  }
  .media-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .media-text > * {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .song {
    font-size: 15px;
    font-weight: 500;
  }
  .small {
    font-size: 11px;
    color: var(--hc-grey);
  }
  .progress {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--hc-grey);
  }
  .bar {
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: var(--hc-line);
  }
  .bar > div {
    height: 4px;
    border-radius: 2px;
    background: var(--hc-text);
  }
  .ctl {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: var(--hc-text);
    cursor: pointer;
    display: grid;
    place-items: center;
    padding: 0;
  }
  .ctl.play {
    width: 48px;
    height: 48px;
    background: var(--hc-text);
    color: var(--hc-bg);
  }
  .ctl:focus-visible,
  .btn:focus-visible,
  .tabs button:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
  }
  .volume {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding-left: 8px;
    color: var(--hc-grey);
    font-size: 12px;
  }
  input[type="range"] {
    flex: 1;
    min-width: 0;
    accent-color: var(--hc-accent);
    height: 24px;
  }
  .ledline {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--hc-grey);
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--hc-eye, var(--hc-led));
    flex: none;
  }

  /* ---- tabs and buttons ---- */
  .tabs {
    display: flex;
    border-bottom: 1px solid var(--hc-line);
  }
  .tabs button {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    color: var(--hc-grey);
    background: none;
    border: 0;
    border-bottom: 2px solid transparent;
    padding: 12px 16px;
    cursor: pointer;
    min-height: 44px;
  }
  .tabs button.on {
    color: var(--hc-accent);
    border-bottom-color: var(--hc-accent);
  }
  .btn {
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    background: var(--hc-tile);
    color: var(--hc-text);
    border: 1px solid var(--hc-line);
    border-radius: 8px;
    padding: 0 14px;
    min-height: 40px;
    cursor: pointer;
    white-space: nowrap;
  }
  .btn.on {
    background: color-mix(in srgb, var(--hc-accent) 25%, var(--hc-tile));
    border-color: transparent;
  }
  .btn.red {
    color: var(--hc-red);
  }
  .btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .hint {
    font-size: 12px;
    color: var(--hc-grey);
    margin-left: auto;
    text-align: right;
  }
  .wrap {
    flex-wrap: wrap;
  }

  /* ---- charts ---- */
  .chart-head {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-size: 14px;
    font-weight: 500;
  }
  .legend {
    margin-left: auto;
    display: flex;
    gap: 12px;
    font-size: 12px;
    font-weight: 400;
    color: var(--hc-grey);
  }
  .legend span::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 3px;
    border-radius: 2px;
    margin-right: 5px;
    vertical-align: middle;
    background: var(--c);
  }
  svg.chart {
    width: 100%;
    height: 80px;
    display: block;
    overflow: visible;
  }
  svg.chart path,
  svg.chart line,
  svg.chart rect,
  svg.chart circle {
    vector-effect: non-scaling-stroke;
  }
  .axis {
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: var(--hc-grey);
    position: relative;
    height: 14px;
  }
  .axis span {
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .axis span:first-child {
    transform: none;
  }
  .axis span:last-child {
    transform: translateX(-100%);
  }
  .chart-box {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .empty {
    font-size: 12px;
    color: var(--hc-grey);
    padding: 24px 0;
    text-align: center;
  }

  /* ---- radar ---- */
  svg.radar {
    width: 100%;
    display: block;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    background: var(--hc-tile);
    border-radius: 10px;
  }
  .fan {
    fill: color-mix(in srgb, var(--hc-accent) 10%, transparent);
    stroke: color-mix(in srgb, var(--hc-accent) 30%, transparent);
  }
  .grid {
    fill: none;
    stroke: color-mix(in srgb, var(--hc-accent) 22%, transparent);
    stroke-dasharray: 4 5;
  }
  .zone {
    stroke-width: 1.5;
  }
  .zone.sel {
    stroke-width: 2.5;
  }
  .zone-label {
    font-size: 12px;
    font-weight: 500;
    pointer-events: none;
  }
  .zone-label.sub {
    font-weight: 400;
    opacity: 0.85;
  }
  .handle {
    fill: #fff;
    stroke: #111;
    stroke-width: 1;
  }
  .target {
    fill: var(--hc-accent);
    pointer-events: none;
  }
  .target-halo {
    fill: color-mix(in srgb, var(--hc-accent) 25%, transparent);
    pointer-events: none;
  }
  .radar-dev {
    fill: var(--hc-accent);
  }
  .radar-text {
    font-size: 11px;
    fill: var(--hc-grey);
  }
  .field {
    font: inherit;
    font-size: 15px;
    width: 100%;
    box-sizing: border-box;
    background: var(--hc-tile);
    color: var(--hc-text);
    border: 1px solid var(--hc-line);
    border-radius: 8px;
    padding: 10px;
    min-height: 44px;
  }
  .field:focus {
    outline: 2px solid var(--hc-accent);
    border-color: transparent;
  }
  .section-title {
    font-size: 14px;
    font-weight: 500;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .fields label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
    color: var(--hc-grey);
  }
  .grid3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .mono {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  }
  textarea.yaml {
    font-size: 12px;
    line-height: 1.45;
    resize: vertical;
    white-space: pre;
    overflow: auto;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }

  /* ---- toggles ---- */
  .toggle {
    font: inherit;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: none;
    border: 0;
    color: var(--hc-text);
    padding: 6px 4px;
    min-height: 44px;
    cursor: pointer;
    text-align: left;
  }
  .toggle:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .toggle:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
    border-radius: 8px;
  }
  .knob {
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--hc-line);
    position: relative;
    transition: background 0.2s;
  }
  .knob::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  }
  .knob.on {
    background: var(--hc-accent);
  }
  .knob.on::after {
    transform: translateX(16px);
  }
  .toggle-text {
    display: flex;
    flex-direction: column;
  }
  .toggles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 12px;
  }
  @container (max-width: 420px) {
    .toggles {
      grid-template-columns: 1fr;
    }
  }

  /* ---- air quality ---- */
  .air-pill,
  .air-line {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
  }
  .air-pill {
    padding: 6px 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--c) 18%, transparent);
    color: var(--c);
  }
  .air-line {
    font-size: 11px;
    color: var(--c);
    white-space: nowrap;
    overflow: hidden;
  }
  .air-good {
    --c: var(--hc-green);
  }
  .air-medium {
    --c: var(--hc-warn);
  }
  .air-bad {
    --c: var(--hc-red);
  }
  ha-card.light-theme .air-good {
    --c: #2e7d32;
  }

  /* ---- chips (effects, ranges) ---- */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .chip {
    font: inherit;
    font-size: 13px;
    min-height: 36px;
    padding: 0 12px;
    border-radius: 18px;
    border: 1px solid var(--hc-line);
    background: var(--hc-tile);
    color: var(--hc-text);
    cursor: pointer;
  }
  .chip.on {
    background: color-mix(in srgb, var(--hc-accent) 25%, var(--hc-tile));
    border-color: var(--hc-accent);
  }
  .chip:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .chip:focus-visible {
    outline: 2px solid var(--hc-accent);
    outline-offset: 2px;
  }

  /* ---- LED tab ---- */
  .led-top {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  svg.preview {
    width: 120px;
    height: 120px;
    flex: none;
  }
  @keyframes pv-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes pv-pulse {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes pv-blink {
    50% {
      opacity: 0;
    }
  }
  @keyframes pv-fade {
    to {
      filter: hue-rotate(360deg);
    }
  }
  .pv-spin,
  .pv-pulse,
  .pv-blink,
  .pv-fade {
    transform-origin: 60px 60px;
  }
  .pv-spin {
    animation: pv-spin var(--hc-speed, 3s) linear infinite;
  }
  .pv-pulse {
    animation: pv-pulse var(--hc-speed, 2s) ease-in-out infinite;
  }
  .pv-blink {
    animation: pv-blink var(--hc-speed, 1s) steps(1) infinite;
  }
  .pv-fade {
    animation: pv-fade 12s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .pv-spin,
    .pv-pulse,
    .pv-blink,
    .pv-fade {
      animation: none;
    }
  }
  .wheels {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  @container (max-width: 420px) {
    .wheels {
      grid-template-columns: 1fr;
    }
  }
  .wheel-box {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .wheel-wrap {
    position: relative;
    width: min(100%, 200px);
    aspect-ratio: 1;
    margin: 4px auto;
    touch-action: none;
    cursor: crosshair;
  }
  .wheel-wrap.disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .wheel {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(circle, #fff 0%, rgba(255, 255, 255, 0) 70%), conic-gradient(var(--stops));
  }
  .wheel.ring {
    background: conic-gradient(var(--stops));
    -webkit-mask: radial-gradient(circle, transparent 66%, #000 67%);
    mask: radial-gradient(circle, transparent 66%, #000 67%);
  }
  .wheel-handle {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: -13px 0 0 -13px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.4);
    pointer-events: none;
  }
  .slider {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 14px;
  }
  .slider.disabled {
    opacity: 0.5;
  }
  .slider input[type="range"] {
    width: 100%;
    height: 32px;
  }

  /* ---- heatmap ---- */
  .heat-legend {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
  }
  .heat-bar {
    width: 64px;
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(255, 90, 54, 0.15), rgba(255, 90, 54, 0.85));
  }
  .custom-range label {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`,ct={"led.off":"Off","led.night":"Night mode","led.idle":"Ready","led.lamp":"Lamp","led.muted":"Microphone muted","led.timer":"Timer ringing","led.no_connection":"No connection to Home Assistant","led.listening":"Listening …","led.thinking":"Thinking …","led.replying":"Replying …","led.error":"Error","led.notification":"Notification","led.co2_warning":"CO₂ high: ventilate soon","led.co2_alert":"CO₂ too high: ventilate now","led.color_picking":"Picking a colour","led.volume":"Volume","led.offline":"Offline","led.ring":"LED ring",hardware_mute:"Hardware mute",temp_short:"Temp.",temperature:"Temperature",humidity:"Humidity",pressure:"Pressure",light:"Light",co2:"CO₂",voc:"VOC index",nox:"NOx index",knock:"Knocks",people_one:"1 person",people_other:"{n} people",nobody:"Nobody here",nothing_playing:"Nothing playing",previous:"Previous",next:"Next",play:"Play",pause:"Pause",volume:"Volume",tab_sensors:"Sensors",tab_radar:"Radar & zones",online:"Online",updated:"Online · {t}",back:"Back",chart_climate:"Climate · last 24 h",chart_air:"Air quality",chart_light:"Light & presence",ventilate:"Ventilate from {n} ppm",midnight:"0:00",noon:"12:00",now:"now",hours_ago:"{n} h ago",presence:"Presence",loading:"Loading history …",no_history:"No history",targets:"3 targets possible · {n} detected",edit_zones:"Edit zones",done:"Done",add_zone:"+ Zone",delete:"Delete",edit_hint:"Drag to move, corners to resize",zone:"Zone {n}",zone_people:"{n} pers.",zone_empty:"empty",zone_written:"Zone “{name}” · written to ESPHome",no_zone:"No zone selected. Tap a zone, or add one with “+ Zone”.",target:"Target {n}",zone_mode:"Zone mode",tab_ir:"IR",ir_learn:"Learn IR code",ir_learn_stop:"Stop learning",ir_learn_hint:"Point the remote at HORUS and press a button once",ir_last:"Last IR code",ir_name:"Name of the button in Home Assistant",ir_name_placeholder:"e.g. TV power",ir_send_test:"Send test",ir_create:"Create config",ir_copy:"Copy",ir_copied:"Copied",ir_copy_manual:"Select the text and copy it by hand",ir_sent:"Sent",ir_send_failed:"Sending failed:",ir_paste_hint:"Paste this under button: in horus.yaml, then install the firmware. HORUS then has a button that sends the code.",ir_raw_hint:"Raw code with {n} timings: no known protocol, so the block contains the whole signal. It's long, but works the same. Carrier assumed 38 kHz.",ir_raw_need_event:"Raw code: the timings only arrive with the event. Enable “Allow the device to perform Home Assistant actions” in the ESPHome device options and learn it again.",ir_raw_admin:"Raw code: the timings only arrive with the event, which needs an admin user in Home Assistant.",ir_no_firmware:"This HORUS firmware has no IR learn mode yet. Update the firmware from Project-HORUS.",tab_led:"LED",led_preview:"Preview",led_effect:"Idle effect",solid_color:"Solid colour",solid_hint:"Only used by the effect “Solid”",volume_color:"Volume bar colour",effect_brightness:"Effect brightness",night_brightness:"Night brightness",night_limits:"Night mode is on: brightness is limited to {n} %",night_mode:"Night mode",auto_brightness:"Auto brightness",auto_night:"Auto night mode",idle_presence:"Idle LEDs only when someone is here",idle_presence_hint:"Turn off if no radar is fitted",night_idle:"Idle effects in night mode",hue:"Hue",saturation:"Saturation",air_quality:"Air quality",air_good:"Air: good",air_medium:"Ventilate soon",air_bad:"Ventilate now",air_short_good:"Good",air_short_medium:"Soon",air_short_bad:"Now",heatmap:"Heatmap",range_1h:"1 h",range_24h:"24 h",range_7d:"7 days",range_30d:"30 days",range_custom:"Custom",range_from:"From",range_to:"To",apply:"Apply",range_too_long:"Longer ranges are off: Home Assistant keeps {n} days of history (option recorder_days).",heat_loading:"Loading heatmap … {p} %",heat_empty:"No position history in this range. The target X/Y sensors must be recorded (see README).",heat_less:"less time",heat_more:"more time"},dt={en:ct,de:{"led.off":"Aus","led.night":"Nachtmodus","led.idle":"Bereit","led.lamp":"Lampe","led.muted":"Mikrofon stumm","led.timer":"Timer klingelt","led.no_connection":"Keine Verbindung zu Home Assistant","led.listening":"Hört zu …","led.thinking":"Denkt nach …","led.replying":"Antwortet …","led.error":"Fehler","led.notification":"Benachrichtigung","led.co2_warning":"CO₂ hoch: bald lüften","led.co2_alert":"CO₂ zu hoch: jetzt lüften","led.color_picking":"Farbe wählen","led.volume":"Lautstärke","led.offline":"Offline","led.ring":"LED-Ring",hardware_mute:"Hardware-Mute",temp_short:"Temp.",temperature:"Temperatur",humidity:"Feuchte",pressure:"Luftdruck",light:"Licht",co2:"CO₂",voc:"VOC-Index",nox:"NOx-Index",knock:"Klopfen",people_one:"1 Person",people_other:"{n} Personen",nobody:"Niemand da",nothing_playing:"Nichts läuft",previous:"Zurück",next:"Weiter",play:"Abspielen",pause:"Pause",volume:"Lautstärke",tab_sensors:"Sensoren",tab_radar:"Radar & Zonen",online:"Online",updated:"Online · {t}",back:"Zurück",chart_climate:"Klima · letzte 24 h",chart_air:"Luftqualität",chart_light:"Licht & Anwesenheit",ventilate:"Lüften ab {n} ppm",midnight:"0 Uhr",noon:"12 Uhr",now:"jetzt",hours_ago:"vor {n} h",presence:"Anwesenheit",loading:"Verlauf wird geladen …",no_history:"Kein Verlauf",targets:"3 Ziele möglich · {n} erkannt",edit_zones:"Zonen bearbeiten",done:"Fertig",add_zone:"+ Zone",delete:"Löschen",edit_hint:"Ziehen zum Verschieben, Ecken zum Ändern",zone:"Zone {n}",zone_people:"{n} Pers.",zone_empty:"leer",zone_written:"Zone „{name}“ · wird in ESPHome geschrieben",no_zone:"Keine Zone gewählt. Zone antippen oder mit „+ Zone“ anlegen.",target:"Ziel {n}",zone_mode:"Zonenmodus",tab_ir:"IR",ir_learn:"IR-Code lernen",ir_learn_stop:"Lernen beenden",ir_learn_hint:"Fernbedienung auf HORUS richten und eine Taste einmal drücken",ir_last:"Letzter IR-Code",ir_name:"Name des Buttons in Home Assistant",ir_name_placeholder:"z. B. TV an/aus",ir_send_test:"Test senden",ir_create:"Config erstellen",ir_copy:"Kopieren",ir_copied:"Kopiert",ir_copy_manual:"Text markieren und von Hand kopieren",ir_sent:"Gesendet",ir_send_failed:"Senden fehlgeschlagen:",ir_paste_hint:"Unter button: in horus.yaml einfügen und die Firmware installieren. Dann hat HORUS einen Button, der den Code sendet.",ir_raw_hint:"Raw-Code mit {n} Zeiten: kein bekanntes Protokoll, deshalb enthält der Block das ganze Signal. Er ist lang, funktioniert aber genauso. Trägerfrequenz 38 kHz angenommen.",ir_raw_need_event:"Raw-Code: die Zeiten kommen nur mit dem Event. In den ESPHome-Geräteoptionen „Dem Gerät erlauben, Home-Assistant-Aktionen auszuführen“ aktivieren und neu lernen.",ir_raw_admin:"Raw-Code: die Zeiten kommen nur mit dem Event, und das braucht einen Admin-Benutzer in Home Assistant.",ir_no_firmware:"Diese HORUS-Firmware hat noch keinen IR-Lernmodus. Firmware aus Project-HORUS aktualisieren.",tab_led:"LED",led_preview:"Vorschau",led_effect:"Ruheeffekt",solid_color:"Farbe für „Solid“",solid_hint:"Wird nur vom Effekt „Solid“ benutzt",volume_color:"Farbe der Lautstärkeanzeige",effect_brightness:"Effekt-Helligkeit",night_brightness:"Nacht-Helligkeit",night_limits:"Nachtmodus ist an: Helligkeit ist auf {n} % begrenzt",night_mode:"Nachtmodus",auto_brightness:"Automatische Helligkeit",auto_night:"Automatischer Nachtmodus",idle_presence:"Ruhe-LEDs nur, wenn jemand da ist",idle_presence_hint:"Ohne Radar ausschalten",night_idle:"Ruheeffekte im Nachtmodus",hue:"Farbton",saturation:"Sättigung",air_quality:"Luftqualität",air_good:"Luft: gut",air_medium:"Bald lüften",air_bad:"Jetzt lüften",air_short_good:"Gut",air_short_medium:"Bald lüften",air_short_bad:"Lüften!",heatmap:"Heatmap",range_1h:"1 h",range_24h:"24 h",range_7d:"7 Tage",range_30d:"30 Tage",range_custom:"Eigene",range_from:"Von",range_to:"Bis",apply:"Anwenden",range_too_long:"Längere Zeiträume sind aus: Home Assistant speichert {n} Tage Verlauf (Option recorder_days).",heat_loading:"Heatmap wird geladen … {p} %",heat_empty:"Kein Positionsverlauf in diesem Zeitraum. Die X/Y-Sensoren der Ziele müssen aufgezeichnet werden (siehe README).",heat_less:"wenig Zeit",heat_more:"viel Zeit"}};function _t(t,e,i={}){let s=(dt[t]||ct)[e]??ct[e]??e;for(const[t,e]of Object.entries(i))s=s.replace(`{${t}}`,String(e));return s}function pt(t,e){const i=new Intl.RelativeTimeFormat(t,{numeric:"auto",style:"short"}),s=Math.round((e-Date.now())/1e3),a=Math.abs(s);return a<60?i.format(s,"second"):a<3600?i.format(Math.round(s/60),"minute"):a<86400?i.format(Math.round(s/3600),"hour"):i.format(Math.round(s/86400),"day")}function ut(t,e,i){if(!t.length)return{min:0,max:e,...i};let s=Math.min(...t.map(t=>t.v)),a=Math.max(...t.map(t=>t.v));if(a-s<e){const t=(a+s)/2;s=t-e/2,a=t+e/2}const n=.1*(a-s);return{min:s-n,max:a+n,...i}}function gt(t,e,i){let s;if(e.log){s=(Math.log10(Math.max(t,.1))-Math.log10(Math.max(e.min,.1)))/(Math.log10(e.max)-Math.log10(Math.max(e.min,.1)))}else s=(t-e.min)/(e.max-e.min||1);return i-Math.max(0,Math.min(1,s))*i}function mt(t,e,i,s,a,n){if(!t.length)return"";let r="";return t.forEach((t,o)=>{const l=(t=>(Math.max(t,e)-e)/(i-e)*a)(t.t).toFixed(1),h=gt(t.v,s,n).toFixed(1);r+=0===o?`M${l} ${h}`:`L${l} ${h}`}),r+=`H${a}`,r}function ft(t,e,i,s,a,n){const r=mt(t,e,i,s,a,n);if(!r)return"";return`${r}V${n}H${((Math.max(t[0].t,e)-e)/(i-e)*a).toFixed(1)}Z`}function vt(t,e,i){return gt(t,e,i)}const $t=["nec","samsung","sony","rc5","rc6","lg","panasonic","raw"];const bt=t=>parseInt(t||"0",16);function yt(t){return`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function xt(t,e,i="ir_tx"){const s=e.trim()||"IR button",a=[`  # Learned IR code: ${t.summary}`,"  - platform: template",`    name: ${yt(s)}`,"    icon: mdi:remote","    on_press:",`      - remote_transmitter.transmit_${t.protocol}:`,`          transmitter_id: ${i}`],n=(t,e)=>void 0!==e&&a.push(`          ${t}: ${e}`);switch(t.protocol){case"nec":case"rc5":case"rc6":n("address",t.address),n("command",t.command);break;case"samsung":case"sony":case"lg":n("data",t.data),n("nbits",t.nbits);break;case"panasonic":n("address",t.address),n("command",t.command),n("nbits",t.nbits),t.address2&&0!==bt(t.address2)&&n("address_2",t.address2);break;case"raw":{n("carrier_frequency",`${Math.round(t.carrier/1e3)}kHz`);const e=t.raw||[];a.push("          code: [");for(let t=0;t<e.length;t+=10){const i=e.slice(t,t+10).join(", ");a.push(`            ${i}${t+10<e.length?",":""}`)}a.push("          ]");break}}return a.join("\n")+"\n"}const wt=(t,e)=>t*(1+e)>>8&255;function kt(t,e,i=255){const[s,a,n]=function(t,e,i=255){t=255&Math.round(t),e=Math.max(0,Math.min(255,Math.round(e))),i=Math.max(0,Math.min(255,Math.round(i)));const s=(31&t)<<3,a=wt(s,85),n=wt(s,170);let r=0,o=0,l=0;switch(t>>5){case 0:r=255-a,o=a,l=0;break;case 1:r=171,o=85+a,l=0;break;case 2:r=171-n,o=170+a,l=0;break;case 3:r=0,o=255-a,l=a;break;case 4:r=0,o=171-n,l=85+n;break;case 5:r=a,o=0,l=255-a;break;case 6:r=85+a,o=0,l=171-a;break;default:r=170+a,o=0,l=85-a}r=wt(r,e),o=wt(o,e),l=wt(l,e);const h=wt(255-e,255-e);return r=Math.min(255,r+h),o=Math.min(255,o+h),l=Math.min(255,l+h),[wt(r,i),wt(o,i),wt(l,i)]}(t,e,i);return"#"+[s,a,n].map(t=>t.toString(16).padStart(2,"0")).join("")}const At=100,St=-6e3,Mt=120,Et=60,Ct=216e5,zt={"1h":36e5,"24h":864e5,"7d":6048e5,"30d":2592e6};class Lt{constructor(t){this.grid=t,this.x=null,this.y=null,this.since=0}flush(t){if(null===this.x||null===this.y||!this.since)return;const e=Math.min((t-this.since)/1e3,300);if(e<=0)return;const i=Math.floor((this.x-St)/At),s=Math.floor(this.y/At);i>=0&&i<Mt&&s>=0&&s<Et&&(this.grid[s*Mt+i]+=e)}set(t,e,i){this.flush(i),this[t]=e,this.since=i}}const Nt=t=>void 0!==t.lu?1e3*t.lu:Date.parse(t.last_updated||"");function Ht(t,e,i){const s=document.createElement("canvas");s.width=Mt,s.height=Et;const a=s.getContext("2d");if(!a||t.max<=0)return"";const n=a.createImageData(Mt,Et);for(let s=0;s<Et;s++)for(let a=0;a<Mt;a++){const r=t.grid[s*Mt+a];if(r<=0)continue;const o=Math.sqrt(r/t.max),l=4*((59-s)*Mt+(i?119-a:a));n.data[l]=e[0],n.data[l+1]=e[1],n.data[l+2]=e[2],n.data[l+3]=Math.round(40+175*o)}return a.putImageData(n,0,0),s.toDataURL("image/png")}const Ot=new Map;const Rt=260,Pt=318,Dt=300,Tt=.05,Ut=4860,It=["#66bb6a","#ff9f43","#c792ea"],Vt=520,Zt=70,Ft="M19,11C19,12.19 18.66,13.3 18.1,14.28L16.87,13.05C17.14,12.43 17.3,11.74 17.3,11H19M15,11.16L9,5.18V5A3,3 0 0,1 12,2A3,3 0 0,1 15,5V11L15,11.16M4.27,3L21,19.73L19.73,21L15.54,16.81C14.77,17.27 13.91,17.58 13,17.72V21H11V17.72C7.72,17.23 5,14.41 5,11H6.7C6.7,14 9.24,16.1 12,16.1C12.81,16.1 13.6,15.91 14.31,15.58L12.65,13.92L12,14A3,3 0 0,1 9,11V10.28L3,4.27L4.27,3Z",Bt="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z",jt="M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z",qt="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",Wt="M16,18H18V6H16M6,18L14.5,12L6,6V18Z",Kt="M8,5.14V19.14L19,12.14L8,5.14Z",Yt="M14,19H18V5H14M6,19H10V5H6V19Z",Xt="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",Gt="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",Jt="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",Qt="M13,14H11V10H13M13,18H11V16H13M1,21H23L12,2L1,21Z",te="M13,13H11V7H13M13,17H11V15H13M15.73,3H8.27L3,8.27V15.73L8.27,21H15.73L21,15.73V8.27L15.73,3Z";function ee(t,e=20,i="icon"){return Z`<svg class=${i} width=${e} height=${e} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d=${t}></path>
  </svg>`}const ie={muted:"#ef5350",timer:"#ff7300",no_connection:"#ff9f43",listening:"#4ea1ff",thinking:"#4ea1ff",replying:"#66bb6a",error:"#ef5350",notification:"#4ea1ff",co2_warning:"#ffd166",co2_alert:"#ef5350",lamp:"#ffa64d",volume:"#4ea1ff"},se={Listening:"listening",Thinking:"thinking",Replying:"replying",Error:"error",Timer:"timer","No connection":"no_connection",Notification:"notification",Volume:"volume","Color picker":"color_picking"},ae={single:"1",double:"2",triple:"3",quadruple:"4",multi:"5+"},ne=[255,90,54];class re extends ot{constructor(){super(...arguments),this._tab="sensors",this._expanded=!1,this._editing=!1,this._draft=null,this._drag=null,this._sel=1,this._pending={},this._history=null,this._historyError=!1,this._historyLoading=!1,this._tick=0,this._irEvent=null,this._irName="",this._irYaml="",this._irNote="",this._irSubscribed=!1,this._irEventsFailed=!1,this._airOn=!0,this._heatOn=!0,this._heatRange={kind:"24h"},this._heat=null,this._heatImg="",this._heatKey="",this._heatProgress=null,this._heatToken=0,this._heatError=!1,this._customFrom="",this._customTo="",this._ledDraft={},this._previewMode="live",this._previewUntil=0,this._openDetail=t=>{if(t.key&&!["Enter"," "].includes(t.key))return;t.preventDefault();const e=this._config.navigation_path;e?(history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))):this._expanded=!0},this._move=t=>{if(!this._drag)return;const{mode:e,startX:i,startY:s,orig:a}=this._drag,n=this._svgPoint(t),r=n.x-i,o=n.y-s,l=Math.max(0,-60),h=(t,e,i)=>Math.max(e,Math.min(i,t)),c=this._rect(a);let{x:d,y:_,w:p,h:u}=c;"move"===e?(d=h(c.x+r,17,503-c.w),_=h(c.y+o,l,Pt-c.h)):(e.includes("w")?(d=h(c.x+r,17,c.x+c.w-15),p=c.x+c.w-d):p=h(c.w+r,15,503-c.x),e.includes("n")?(_=h(c.y+o,l,c.y+c.h-15),u=c.y+c.h-_):u=h(c.h+o,15,Pt-c.y));const g=this._config.mirror_x?-1:1,m=(d-Rt)/Tt*g,f=(d+p-Rt)/Tt*g;this._draft={...a,x1:Math.min(m,f),x2:Math.max(m,f),y1:(Pt-(_+u))/Tt,y2:(Pt-_)/Tt}},this._up=async()=>{if(!this._drag||!this._draft)return;const t=this._draft,e=this._drag.orig;this._drag=null,this._draft=null,Math.abs(t.x1-e.x1)<5&&Math.abs(t.x2-e.x2)<5&&Math.abs(t.y1-e.y1)<5&&Math.abs(t.y2-e.y2)<5||await this._saveZone(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={device:"horus",view:"main",show_media:!0,co2_warning:1e3,co2_alert:1500,voc_warning:150,voc_alert:250,recorder_days:10,heatmap_range:"24h",zones:[],...t};const e=this._load("air_quality");this._airOn=null!==e?"1"===e:!1!==this._config.air_quality;const i=this._load("heatmap");this._heatOn=null!==i?"1"===i:!1!==this._config.heatmap;let s={kind:this._config.heatmap_range||"24h"};try{const t=JSON.parse(this._load("heatmap_range")||"null");t&&t.kind&&(s=t)}catch{}this._heatRange=s,"led"===this._config.view&&(this._tab="led"),"radar"===this._config.view&&(this._tab="radar"),"sensors"===this._config.view&&(this._tab="sensors"),"ir"===this._config.view&&(this._tab="ir")}static getStubConfig(){return{device:"horus",title:"HORUS",view:"main"}}getCardSize(){return"main"===this._view()?7:12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._tick=(this._tick+1)%1e6,1e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),this._irUnsub?.then(t=>t()).catch(()=>{}),this._irUnsub=void 0,this._irSubscribed=!1}shouldUpdate(t){return!!this._config&&(!t.has("_tick")||1!==t.size||(this._mediaPlaying()||"main"!==this._view()||this._tick%30==0))}updated(){"sensors"===this._view()&&this._maybeLoadHistory(),"ir"===this._view()&&this._subscribeIr(),"radar"===this._view()&&this._maybeLoadHeatmap()}get _lang(){return function(t){const e=(t||navigator.language||"en").slice(0,2).toLowerCase();return dt[e]?e:"en"}(this.hass?.locale?.language||this.hass?.language)}_t(t,e){return _t(this._lang,t,e)}_id(t,e){return`${t}.${this._config.device}_${e}`}_st(t){return this.hass?.states[t]}_val(t){const e=this._st(t);if(!e)return null;const i=parseFloat(e.state);return isNaN(i)?null:i}_fmt(t,e=0,i=""){if(null===t)return"–";const s=t.toLocaleString(this._lang,{minimumFractionDigits:e,maximumFractionDigits:e,useGrouping:!1});return i?`${s} ${i}`:s}_view(){return"main"!==this._config.view||this._expanded?this._tab:"main"}_ledState(){const t=this._st(this._id("sensor","led_state"));if(t&&"unavailable"!==t.state&&"unknown"!==t.state&&""!==t.state)return t.state;const e=this._st(this._id("light","led_ring"));if(!e||"unavailable"===e.state)return t?"offline":"off";if("on"===this._st(this._id("binary_sensor","microphone_muted"))?.state)return"muted";if("on"!==e.state)return"off";const i=e.attributes.effect;return i&&se[i]?se[i]:i&&"None"!==i?"idle":"lamp"}_led(){const t=this._ledState(),e=this._st(this._id("sensor","led_color"))?.state||"",i=/^#[0-9a-f]{6}$/i.test(e)?e:"",s=["notification","lamp","volume"].includes(t)&&i||ie[t]||"#c792ea",a=this._t(`led.${t}`);switch(t){case"muted":case"lamp":case"volume":return{state:t,label:a,color:s,cls:"",glow:!0};case"timer":return{state:t,label:a,color:s,cls:"ring-blink",speed:"0.8s",glow:!0};case"no_connection":return{state:t,label:a,color:s,cls:"ring-pulse",speed:"2.4s",glow:!1};case"listening":return{state:t,label:a,color:s,cls:"ring-pulse",speed:"1.6s",glow:!0};case"thinking":return{state:t,label:a,color:s,cls:"ring-scan ring-spin",speed:"1.2s",glow:!0};case"replying":return{state:t,label:a,color:s,cls:"ring-wave ring-spin",speed:"3s",glow:!0};case"error":return{state:t,label:a,color:s,cls:"ring-blink",speed:"0.6s",glow:!0};case"co2_warning":return{state:t,label:a,color:s,cls:"ring-pulse",speed:"4s",glow:!0};case"co2_alert":return{state:t,label:a,color:s,cls:"ring-pulse",speed:"1.5s",glow:!0};case"notification":return{state:t,label:a,color:s,cls:"ring-pulse",speed:"2s",glow:!0};case"color_picking":return{state:t,label:a,color:"#c792ea",cls:"ring-rainbow ring-spin",speed:"4s",glow:!0};case"idle":{const e=this._st(this._id("select","led_effect"))?.state||"",s=e?`${a} · ${e}`:a;if("Solid"===e&&i)return{state:t,label:s,color:i,cls:"",glow:!0};if("Breathing"===e)return{state:t,label:s,color:"#ffb74d",cls:"ring-pulse",speed:"5s",glow:!0};return{state:t,label:s,color:"#c792ea",cls:"ring-rainbow ring-spin",speed:"Rotating gradient"===e?"15s":"Color fade"===e?"30s":"8s",glow:!0}}case"offline":return{state:t,label:a,color:"#9e9e9e",cls:"",glow:!1};default:{const t="on"===this._st(this._id("switch","night_mode"))?.state;return{state:t?"night":"off",label:t?this._t("led.night"):a,color:"#9e9e9e",cls:"",glow:!1}}}}_frameStyle(t){const e=!1!==this.hass?.themes?.darkMode,i=!["off","night","offline","color_picking"].includes(t.state)&&!t.cls.includes("rainbow"),s=[`--hc-eye:${t.color}`];return i&&s.push(`--hc-led:${t.color}`),t.speed&&s.push(`--hc-speed:${t.speed}`),t.glow&&i&&s.push(`--hc-glow:${t.color}${e?"66":"40"}`),s.join(";")}render(){if(!this.hass||!this._config)return j;const t=this._led(),e=this._view(),i=!1!==this.hass.themes?.darkMode;return Z`
      <ha-card class="${t.cls} ${i?"dark-theme":"light-theme"}" style=${this._frameStyle(t)}>
        <div class="inner">
          ${"main"===e?this._renderMain(t):this._renderDetail(t,e)}
        </div>
      </ha-card>
    `}_header(t,e,i=j){const s="on"===this._st(this._id("binary_sensor","microphone_muted"))?.state;return Z`
      <div class="head">
        <div class="eye ${e?"":"small"}">${a=e?52:36,Z`<svg width=${a} height=${a} viewBox="0 0 100 100" fill="none" stroke="currentColor"
    stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="97,50 73.5,90.7 26.5,90.7 3,50 26.5,9.3 73.5,9.3" stroke-width="2.4"></polygon>
    <polygon points="91,50 70.5,85.51 29.5,85.51 9,50 29.5,14.49 70.5,14.49" stroke-width="1.3"></polygon>
    <g transform="translate(50 43) scale(.66) translate(-50 -50)">
      <path d="M8 54 Q50 14 92 54 Q50 84 8 54Z" stroke-width="3.2"></path>
      <path d="M16 36 Q50 6 84 36" stroke-width="4.2"></path>
      <circle cx="50" cy="52" r="13" stroke-width="3"></circle>
      <path d="M50 52 L52.26 39.2 A13 13 0 0 1 62.8 49.74Z" fill="currentColor" stroke="none"></path>
      <circle cx="50" cy="52" r="3" fill="currentColor" stroke="none"></circle>
      <path d="M42 70 V90" stroke-width="3.2"></path>
      <path d="M62 70 Q74 94 90 82 Q96 76 90 70" stroke-width="3.2"></path>
    </g>
    ${[[31,76.5,78.5],[34.8,75.8,79.2],[38.6,76.2,78.8],[42.4,74.8,80.2],[46.2,75.8,79.2],[50,74,81],[53.8,75.5,79.5],[57.6,74.8,80.2],[61.4,76.2,78.8],[65.2,75.8,79.2],[69,76.5,78.5]].map(([t,e,i])=>F`<path d="M${t} ${e}V${i}" stroke-width="2"></path>`)}
  </svg>`}</div>
        <div class="grow">
          <div class="title">${this._config.title||"HORUS"}</div>
          ${e?Z`<div class="status">${t.label}</div>`:j}
        </div>
        ${s?Z`<div class="pill-mute">${ee(Ft,14)}${this._t("hardware_mute")}</div>`:j}
        ${i}
      </div>
    `;var a}_tile(t,e,i=""){return Z`<div class="tile"><div class="lbl">${t}</div><div class="val ${i}">${e}</div></div>`}_renderMain(t){const e=this._val(this._id("sensor","co2")),i=this._val(this._id("sensor","illuminance")),s=this._val(this._id("sensor","presence_target_count")),a=this._zones().filter(t=>t.active&&(t.people??0)>0).map(t=>t.name),n=null===s?"–":0===s?this._t("nobody"):1===s?this._t("people_one"):this._t("people_other",{n:s});return Z`
      <div class="clickable" role="button" tabindex="0" @click=${this._openDetail} @keydown=${this._openDetail}
        style="display:flex;flex-direction:column;gap:14px">
        ${this._header(t,!0)}
        <div class="grid4">
          ${this._tile(this._t("temp_short"),this._fmt(this._val(this._id("sensor","temperature")),1,"°C"))}
          ${this._tile(this._t("humidity"),this._fmt(this._val(this._id("sensor","humidity")),0,"%"))}
          ${this._co2Tile(e,!1)}
          ${this._tile(this._t("light"),this._fmt(i,0,"lx"),null!==i&&i>0?"lux":"")}
        </div>
        <div class="tile row">
          <span class="good">${ee(Bt,20)}</span>
          <span class="grow text">${n}${a.length?` · ${a.join(", ")}`:""}</span>
          <span class="lbl">VOC ${this._fmt(this._val(this._id("sensor","voc_index")))} · NOx
            ${this._fmt(this._val(this._id("sensor","nox_index")))}</span>
        </div>
      </div>
      ${this._renderMedia()}
      <div class="ledline"><span class="dot"></span>${this._t("led.ring")}: ${t.label}</div>
    `}_mediaEntity(){if(!1!==this._config.show_media)return this._st(this._config.media_player||`media_player.${this._config.device}`)}_mediaPlaying(){return"playing"===this._mediaEntity()?.state}_media(t,e={}){const i=this._mediaEntity();i&&this.hass.callService("media_player",t,{entity_id:i.entity_id,...e})}_renderMedia(){const t=this._mediaEntity();if(!t||"unavailable"===t.state)return j;const e=t.attributes,i="playing"===t.state,s=Number(e.media_duration)||0;let a=Number(e.media_position)||0;i&&e.media_position_updated_at&&(a+=(Date.now()-Date.parse(e.media_position_updated_at))/1e3),a=Math.min(a,s||a);const n=s?a/s*100:0,r=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,o=Math.round(100*(Number(e.volume_level)||0)),l=[e.app_name||e.friendly_name,e.source].filter(Boolean).join(" · "),h=[e.media_artist,e.media_album_name].filter(Boolean).join(" · ");return Z`
      <div class="tile row media">
        ${e.entity_picture?Z`<img class="cover" src=${e.entity_picture} alt="" />`:Z`<div class="cover">${ee(jt,28)}</div>`}
        <div class="grow media-text">
          <div class="small">${l}</div>
          <div class="song">${e.media_title||this._t("nothing_playing")}</div>
          <div class="lbl">${h}</div>
          ${s?Z`<div class="progress">
                <span>${r(a)}</span>
                <div class="bar"><div style="width:${n}%"></div></div>
                <span>${r(s)}</span>
              </div>`:j}
        </div>
      </div>
      <div class="row">
        <button class="ctl" aria-label=${this._t("previous")} @click=${()=>this._media("media_previous_track")}>
          ${ee(qt,22)}
        </button>
        <button class="ctl play" aria-label=${i?this._t("pause"):this._t("play")}
          @click=${()=>this._media("media_play_pause")}>
          ${ee(i?Yt:Kt,22)}
        </button>
        <button class="ctl" aria-label=${this._t("next")} @click=${()=>this._media("media_next_track")}>
          ${ee(Wt,22)}
        </button>
        <div class="volume">
          ${ee(Xt,18)}
          <input type="range" min="0" max="100" .value=${String(o)} aria-label=${this._t("volume")}
            @input=${t=>{const e=t.target.nextElementSibling;e&&(e.textContent=`${t.target.value} %`)}}
            @change=${t=>this._media("volume_set",{volume_level:Number(t.target.value)/100})} />
          <span>${o} %</span>
        </div>
      </div>
    `}_renderDetail(t,e){let i;if("radar"===e){const t=this._targets().length;i=Z`<div class="meta">${this._t("targets",{n:t})}</div>`}else i=Z`<div class="meta">${this._onlineText()}</div>`;const s="main"===this._config.view?Z`<button class="ctl" aria-label=${this._t("back")} @click=${()=>{this._expanded=!1,this._editing=!1}}>${ee(Gt,22)}</button>`:j;return Z`
      <div class="row">${s}<div class="grow">${this._header(t,!1,i)}</div></div>
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected=${"sensors"===e} class=${"sensors"===e?"on":""}
          @click=${()=>this._tab="sensors"}>${this._t("tab_sensors")}</button>
        <button role="tab" aria-selected=${"radar"===e} class=${"radar"===e?"on":""}
          @click=${()=>this._tab="radar"}>${this._t("tab_radar")}</button>
        ${!1!==this._config.show_ir?Z`<button role="tab" aria-selected=${"ir"===e} class=${"ir"===e?"on":""}
              @click=${()=>this._tab="ir"}>${this._t("tab_ir")}</button>`:j}
        ${!1!==this._config.show_led?Z`<button role="tab" aria-selected=${"led"===e} class=${"led"===e?"on":""}
              @click=${()=>this._tab="led"}>${this._t("tab_led")}</button>`:j}
      </div>
      ${"sensors"===e?this._renderSensors():"radar"===e?this._renderRadar():"ir"===e?this._renderIr():this._renderLed()}
    `}_onlineText(){const t=["temperature","humidity","co2","illuminance","led_state"].map(t=>this._id("sensor",t)),e=t.map(t=>this._st(t)).filter(t=>!!t);if(!e.length||e.every(t=>"unavailable"===t.state))return this._t("led.offline");const i=Math.max(...e.map(t=>Date.parse(t.last_updated)));return this._t("updated",{t:pt(this._lang,i)})}_knockText(){const t=this._st(this._id("event","knock"));if(!t||!t.state||"unknown"===t.state||"unavailable"===t.state)return"–";return`${ae[t.attributes.event_type]||"?"}× · ${function(t,e){const i=Math.max(0,(Date.now()-e)/1e3);return i<60?_t(t,"now"):i<3600?`${Math.round(i/60)} min`:i<86400?`${Math.round(i/3600)} h`:`${Math.round(i/86400)} d`}(this._lang,Date.parse(t.state))}`}_renderSensors(){const t=this._val(this._id("sensor","co2")),e=this._val(this._id("sensor","voc_index")),i=this._val(this._id("sensor","nox_index")),s=this._val(this._id("sensor","illuminance")),a=null===e?"":e>this._config.voc_alert?"bad":e>this._config.voc_warning?"warn":"good",n=this._airLevel(),r=null===i?"":i>150?"bad":i>20?"warn":"good";return Z`
      ${!1!==this._config.show_air_quality?Z`<div class="row wrap">
            ${this._toggle(this._t("air_quality"),this._airOn,()=>{this._airOn=!this._airOn,this._save("air_quality",this._airOn?"1":"0")})}
            ${this._airOn&&n?this._airPill(n,!0):j}
          </div>`:j}
      <div class="grid4">
        ${this._tile(this._t("temperature"),this._fmt(this._val(this._id("sensor","temperature")),1,"°C"))}
        ${this._tile(this._t("humidity"),this._fmt(this._val(this._id("sensor","humidity")),0,"%"))}
        ${this._tile(this._t("pressure"),this._fmt(this._val(this._id("sensor","pressure")),0,"hPa"))}
        ${this._tile(this._t("light"),this._fmt(s,0,"lx"),s?"lux":"")}
        ${this._co2Tile(t,!0)}
        ${this._tile(this._t("voc"),this._fmt(e),a)}
        ${this._tile(this._t("nox"),this._fmt(i),r)}
        ${this._tile(this._t("knock"),this._knockText(),"accent")}
      </div>
      ${this._renderCharts()}
    `}async _maybeLoadHistory(){if(this._historyLoading||!this.hass)return;if(this._history&&Date.now()-this._history.end<3e5)return;if(this._historyError&&null===this._history&&this._tick%60!=0)return;this._historyLoading=!0;const t=[...["temperature","humidity","co2","voc_index","illuminance"].map(t=>this._id("sensor",t)),this._id("binary_sensor","presence"),this._id("event","knock")];try{this._history=await async function(t,e){const i=Date.now(),s=i-864e5,a=e.filter(e=>t.states[e]),n=a.length?await t.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}):{},r={num:{},raw:{},start:s,end:i};for(const[t,e]of Object.entries(n||{})){const i=e.map(t=>({t:void 0!==t.lu?1e3*t.lu:Date.parse(t.last_updated||t.last_changed||""),s:t.s})).filter(t=>!isNaN(t.t));r.raw[t]=i,r.num[t]=i.map(t=>({t:t.t,v:parseFloat(t.s)})).filter(t=>!isNaN(t.v))}return r}(this.hass,t),this._historyError=!1}catch(t){console.warn("horus-card: history",t),this._historyError=!0}finally{this._historyLoading=!1}}_axis(t){const e=function(t,e,i){const s=[],a=new Date(t);a.setMinutes(0,0,0);for(let n=a.getTime();n<=e;n+=36e5){const a=new Date(n).getHours();n>=t&&(0===a||12===a)&&s.push({x:(n-t)/(e-t)*i,hour:a})}return s}(t.start,t.end,100);return Z`<div class="axis">
      <span style="left:0">${this._t("hours_ago",{n:24})}</span>
      ${e.filter(t=>t.x>8&&t.x<92).map(t=>Z`<span style="left:${t.x}%">${0===t.hour?this._t("midnight"):this._t("noon")}</span>`)}
      <span style="left:100%">${this._t("now")}</span>
    </div>`}_gridLines(){return F`<line x1="0" x2=${Vt} y1=${Zt/3} y2=${Zt/3} stroke="var(--hc-line)" />
      <line x1="0" x2=${Vt} y1=${140/3} y2=${140/3} stroke="var(--hc-line)" />`}_renderCharts(){const t=this._history;if(!t)return Z`<div class="empty">${this._historyError?this._t("no_history"):this._t("loading")}</div>`;const e=e=>t.num[this._id("sensor",e)]||[],i=e("temperature"),s=e("humidity"),a=e("co2"),n=e("voc_index"),r=e("illuminance"),o=this._co2Warn(),l=ut(i,2),h=ut(s,10),c={min:400,max:Math.max(1.4*o,this._airActive()?1.15*this._co2Alert():0,...a.map(t=>1.1*t.v))},d={min:0,max:Math.max(250,...n.map(t=>1.1*t.v))},_={min:1,max:Math.max(1e3,...r.map(t=>1.2*t.v)),log:!0},p=vt(o,c,Zt),u=vt(this._co2Alert(),c,Zt),g=this._airActive(),m=function(t,e,i){const s=[];if(!t)return s;let a=null;for(const i of t)"on"===i.s&&null===a&&(a=Math.max(i.t,e)),"on"!==i.s&&null!==a&&(s.push({from:a,to:i.t}),a=null);return null!==a&&s.push({from:a,to:i}),s}(t.raw[this._id("binary_sensor","presence")],t.start,t.end),f=(t.raw[this._id("event","knock")]||[]).map(t=>Date.parse(t.s)||t.t).filter(e=>e>=t.start),v=e=>(e-t.start)/(t.end-t.start)*Vt,$=(t,e)=>Z`<svg class="chart" viewBox="0 0 ${Vt} ${Zt}" preserveAspectRatio="none" role="img" aria-label=${e}>
        ${t}
      </svg>`;return Z`
      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_climate")}
          <div class="legend">
            <span style="--c:#ff9f43">${this._t("temperature")}</span>
            <span style="--c:#4ea1ff">${this._t("humidity")}</span>
          </div>
        </div>
        ${$(F`${this._gridLines()}
            <path d=${mt(s,t.start,t.end,h,Vt,Zt)} fill="none" stroke="#4ea1ff" stroke-width="2" />
            <path d=${mt(i,t.start,t.end,l,Vt,Zt)} fill="none" stroke="#ff9f43" stroke-width="2" />`,this._t("chart_climate"))}
        ${this._axis(t)}
      </div>

      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_air")}
          <div class="legend">
            <span style="--c:#66bb6a">CO₂ (SCD41)</span>
            <span style="--c:#c792ea">${this._t("voc")} (SGP41)</span>
          </div>
        </div>
        <div style="position:relative">
          ${$(F`${g?F`<rect x="0" y=${u} width=${Vt} height=${Math.max(0,p-u)} fill="var(--hc-warn)"
                      fill-opacity="0.14" />
                    <rect x="0" y="0" width=${Vt} height=${u} fill="var(--hc-red)" fill-opacity="0.14" />
                    <line x1="0" x2=${Vt} y1=${u} y2=${u} stroke="var(--hc-red)" stroke-dasharray="4 4" />`:F`<rect x="0" y="0" width=${Vt} height=${p} fill="var(--hc-warn)" fill-opacity="0.12" />`}
              <line x1="0" x2=${Vt} y1=${p} y2=${p} stroke="var(--hc-warn)" stroke-dasharray="4 4" />
              <path d=${ft(a,t.start,t.end,c,Vt,Zt)} fill="#66bb6a" fill-opacity="0.22"
                stroke="#66bb6a" stroke-width="2" />
              <path d=${mt(n,t.start,t.end,d,Vt,Zt)} fill="none" stroke="#c792ea" stroke-width="2" />`,this._t("chart_air"))}
          ${p>12?Z`<div class="small warn" style="position:absolute;left:4px;top:2px">
                ${this._t("ventilate",{n:o})}
              </div>`:j}
        </div>
        ${this._axis(t)}
      </div>

      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_light")}
          <div class="legend">
            <span style="--c:var(--hc-lux)">${this._t("light")}</span>
            <span style="--c:#66bb6a">${this._t("presence")}</span>
            <span style="--c:var(--hc-accent)">${this._t("knock")}</span>
          </div>
        </div>
        ${$(F`<path d=${ft(r,t.start,t.end,_,Vt,58)} fill="var(--hc-lux)" fill-opacity="0.18"
              stroke="var(--hc-lux)" stroke-width="2" />
            ${m.map(t=>F`<rect x=${v(t.from)} y=${62} width=${Math.max(2,v(t.to)-v(t.from))} height="7" rx="3.5"
                  fill="#66bb6a" />`)}
            ${f.map(t=>F`<circle cx=${v(t)} cy=${65.5} r="4" fill="var(--hc-accent)" stroke="var(--hc-bg)"
                stroke-width="2" />`)}`,this._t("chart_light"))}
        ${this._axis(t)}
      </div>
    `}_irDevice(){return this._config.esphome_name||this._config.device}_subscribeIr(){!this._irSubscribed&&this.hass?.connection&&(this._irSubscribed=!0,this._irUnsub=this.hass.connection.subscribeEvents(t=>{if(t.data.device&&t.data.device!==this._irDevice())return;const e=function(t,e){const i=(t.protocol||"").toLowerCase();if(!$t.includes(i))return null;const s=parseInt(t.nbits||"",10),a="raw"===i&&t.raw?t.raw.split(",").map(t=>parseInt(t,10)).filter(t=>!isNaN(t)):void 0;return{protocol:i,summary:t.summary||i,address:t.address||void 0,command:t.command||void 0,data:t.data||void 0,nbits:isNaN(s)||0===s?void 0:s,address2:t.address_2||void 0,raw:a,carrier:parseInt(t.carrier_frequency||"",10)||38e3,time:e}}(t.data,Date.parse(t.time_fired)||Date.now());e&&(this._irEvent=e,this._irYaml="",this._irNote="")},"esphome.horus_ir_received"),this._irUnsub.catch(t=>{console.warn("horus-card: can't subscribe to IR events, using the text sensor",t),this._irEventsFailed=!0,this.requestUpdate()}))}_irCode(){const t=this._st(this._id("sensor","last_ir_code"));let e=null;t&&t.state&&!["unknown","unavailable",""].includes(t.state)&&(e=function(t,e){const i=t.match(/^(\w+)\s*(.*)$/);if(!i)return null;const s=i[1].toLowerCase();if(!$t.includes(s))return null;const a={};for(const t of i[2].matchAll(/(\w+)=(\S+)/g))a[t[1]]=t[2];const n=parseInt(a.nbits||"",10);return{protocol:s,summary:t,address:a.addr,command:a.cmd,data:a.data,nbits:isNaN(n)?void 0:n,carrier:38e3,time:e}}(t.state,Date.parse(t.last_changed)));const i=this._irEvent;return i&&(!e||i.summary===e.summary||i.time>=e.time-2e3)?i:e}async _irToggleLearn(){const t=this._id("switch","ir_learn_mode");await this.hass.callService("switch","on"===this._st(t)?.state?"turn_off":"turn_on",{entity_id:t})}async _irSend(t){const e=function(t){switch(t.protocol){case"nec":case"rc5":case"rc6":return{service:`send_ir_${t.protocol}`,data:{address:bt(t.address),command:bt(t.command)}};case"samsung":case"sony":case"lg":return{service:`send_ir_${t.protocol}`,data:{data:t.data,nbits:t.nbits??0}};case"panasonic":return{service:"send_ir_panasonic",data:{address:bt(t.address),command:t.command,nbits:t.nbits??48,address_2:bt(t.address2)}};default:return{service:"send_ir_raw",data:{code:t.raw||[],carrier_frequency:t.carrier}}}}(t);try{await this.hass.callService("esphome",`${this._irDevice()}_${e.service}`,e.data),this._irNote=this._t("ir_sent")}catch(t){this._irNote=`${this._t("ir_send_failed")} ${t?.message||""}`}}async _irCopy(){const t=this._irYaml;let e=!1;try{await navigator.clipboard.writeText(t),e=!0}catch{const t=this.renderRoot.querySelector("textarea.yaml");if(t){t.focus(),t.select();try{e=document.execCommand("copy")}catch{e=!1}}}this._irNote=e?this._t("ir_copied"):this._t("ir_copy_manual")}_renderIr(){const t=this._st(this._id("switch","ir_learn_mode")),e="on"===t?.state,i=this._irCode(),s=!!i&&function(t){switch(t.protocol){case"raw":return!!t.raw&&t.raw.length>0;case"samsung":case"sony":case"lg":return!!t.data;default:return!!t.address&&!!t.command}}(i),a="raw"===i?.protocol&&!s;return t||this._st(this._id("sensor","last_ir_code"))?Z`
      <div class="row wrap">
        <button class="btn ${e?"on":""}" ?disabled=${!t} @click=${this._irToggleLearn}>
          ${e?this._t("ir_learn_stop"):this._t("ir_learn")}
        </button>
        <div class="hint">${e?this._t("ir_learn_hint"):""}</div>
      </div>
      <div class="tile">
        <div class="lbl">${this._t("ir_last")}</div>
        <div class="val mono">${i?i.summary:"—"}</div>
        ${i?Z`<div class="small">${i.protocol.toUpperCase()} · ${pt(this._lang,i.time)}</div>`:j}
      </div>
      ${"raw"===i?.protocol&&s?Z`<div class="small">${this._t("ir_raw_hint",{n:i.raw.length})}</div>`:j}
      ${a?Z`<div class="small warn">
            ${this._irEventsFailed?this._t("ir_raw_admin"):this._t("ir_raw_need_event")}
          </div>`:j}
      ${i?Z`
            <label class="lbl" for="irname">${this._t("ir_name")}</label>
            <input id="irname" class="field" type="text" placeholder=${this._t("ir_name_placeholder")}
              .value=${this._irName}
              @input=${t=>{this._irName=t.target.value,this._irYaml&&(this._irYaml=xt(i,this._irName))}} />
            <div class="row wrap">
              <button class="btn" ?disabled=${!s} @click=${()=>this._irSend(i)}>${this._t("ir_send_test")}</button>
              <button class="btn on" ?disabled=${!s}
                @click=${()=>{this._irYaml=xt(i,this._irName),this._irNote=""}}>${this._t("ir_create")}</button>
              <div class="hint">${this._irNote}</div>
            </div>
          `:j}
      ${this._irYaml?Z`
            <div class="small">${this._t("ir_paste_hint")}</div>
            <textarea class="field yaml mono" readonly rows=${Math.min(18,this._irYaml.split("\n").length)}
              .value=${this._irYaml}></textarea>
            <div class="row"><button class="btn" @click=${this._irCopy}>${this._t("ir_copy")}</button></div>
          `:j}
    `:Z`<div class="lbl">${this._t("ir_no_firmware")}</div>`}_storeKey(t){return`horus-card:${this._config.device}:${t}`}_load(t){try{return window.localStorage.getItem(this._storeKey(t))}catch{return null}}_save(t,e){try{window.localStorage.setItem(this._storeKey(t),e)}catch{}}_toggle(t,e,i,s=!1,a=""){return Z`<button class="toggle" role="switch" aria-checked=${e?"true":"false"} ?disabled=${s}
      @click=${i}>
      <span class="knob ${e?"on":""}"></span>
      <span class="toggle-text">${t}${a?Z`<span class="small">${a}</span>`:j}</span>
    </button>`}_co2Warn(){return this._val(this._id("number","co2_warning"))??this._config.co2_warning}_co2Alert(){return this._val(this._id("number","co2_alert"))??this._config.co2_alert}_airActive(){return!1!==this._config.show_air_quality&&this._airOn}_airLevel(){const t=this._val(this._id("sensor","co2")),e=this._val(this._id("sensor","voc_index"));if(null===t&&null===e)return null;const i={good:0,medium:1,bad:2},s=null===t?"good":t>=this._co2Alert()?"bad":t>=this._co2Warn()?"medium":"good",a=null===e?"good":e>this._config.voc_alert?"bad":e>this._config.voc_warning?"medium":"good";return i[s]>=i[a]?s:a}_airIcon(t){return ee("good"===t?Jt:"medium"===t?Qt:te,16)}_airPill(t,e){const i=e?this._t("good"===t?"air_good":"medium"===t?"air_medium":"air_bad"):this._t("good"===t?"air_short_good":"medium"===t?"air_short_medium":"air_short_bad");return Z`<span class="air-pill air-${t}" role="status">${this._airIcon(t)}${i}</span>`}_co2Tile(t,e){const i=this._fmt(t,0,e?"ppm":"");if(!this._airActive())return this._tile(this._t("co2"),i,null!==t&&t>=this._co2Warn()?"warn":"");const s=this._airLevel(),a=null===t?null:t>=this._co2Alert()?"bad":t>=this._co2Warn()?"medium":"good",n="bad"===a?"bad":"medium"===a?"warn":"";return Z`<div class="tile">
      <div class="lbl">${this._t("co2")}</div>
      <div class="val ${n}">${i}</div>
      ${!e&&s?Z`<div class="air-line air-${s}">${this._airIcon(s)}${this._t("good"===s?"air_short_good":"medium"===s?"air_short_medium":"air_short_bad")}</div>`:j}
    </div>`}_ledValue(t){const e=this._st(t),i=this._ledDraft[t];if(i)if(e&&String(e.state)===String(i.value))delete this._ledDraft[t];else{if(Date.now()<i.until)return String(i.value);delete this._ledDraft[t]}return e?.state}_ledNum(t,e=0){const i=parseFloat(this._ledValue(t)??"");return isNaN(i)?e:i}_ledSet(t,e,i="idle"){this._ledDraft={...this._ledDraft,[t]:{value:e,until:Date.now()+5e3}},this._previewMode=i,this._previewUntil=Date.now()+5e3}async _setNumber(t,e){this._ledSet(t,e,t.endsWith("volume_color")?"volume":"idle"),await this.hass.callService("number","set_value",{entity_id:t,value:e})}_wheel(t,e,i){const s=this._ledNum(t),a=e?this._ledNum(e,255):255,n=Array.from({length:33},(t,e)=>kt(8*e%256,255)).join(","),r=s/256*2*Math.PI,o=e?a/255:.84,l=50+Math.sin(r)*o*50,h=50-Math.cos(r)*o*50,c=(i,s)=>{const a=i.currentTarget.getBoundingClientRect(),n=i.clientX-(a.left+a.width/2),r=i.clientY-(a.top+a.height/2);let o=180*Math.atan2(n,-r)/Math.PI;o<0&&(o+=360);const l=Math.round(o/360*256)%256,h=Math.round(255*Math.min(1,Math.hypot(n,r)/(a.width/2))),c=t.endsWith("volume_color")?"volume":"idle";this._ledSet(t,l,c),e&&this._ledSet(e,h,c),s&&(this.hass.callService("number","set_value",{entity_id:t,value:l}),e&&this.hass.callService("number","set_value",{entity_id:e,value:h}))};return Z`<div class="wheel-wrap ${i?"disabled":""}" role="img" aria-label=${this._t("hue")}
      @pointerdown=${t=>{i||(t.currentTarget.setPointerCapture(t.pointerId),c(t,!1))}}
      @pointermove=${t=>{!i&&t.currentTarget.hasPointerCapture(t.pointerId)&&c(t,!1)}}
      @pointerup=${t=>!i&&c(t,!0)}>
      <div class="wheel ${e?"":"ring"}" style="--stops:${n}"></div>
      <span class="wheel-handle" style="left:${l}%;top:${h}%;background:${kt(s,a)}"></span>
    </div>`}_slider(t,e,i=!1,s=""){const a=this._st(t);if(!a)return j;const n=Number(a.attributes.min??0),r=Number(a.attributes.max??100),o=Number(a.attributes.step??1),l=a.attributes.unit_of_measurement??"",h=this._ledNum(t,n);return Z`<label class="slider ${i?"disabled":""}">
      <span class="row"><span class="grow">${e}</span><span class="lbl">${this._fmt(h)}${l?` ${l}`:""}</span></span>
      <input type="range" min=${n} max=${r} step=${o} .value=${String(h)} ?disabled=${i}
        @input=${e=>this._ledSet(t,Number(e.target.value),t.endsWith("volume_color")?"volume":"idle")}
        @change=${e=>this._setNumber(t,Number(e.target.value))} />
      ${s?Z`<span class="small">${s}</span>`:j}
    </label>`}_switchEntity(t,e,i=""){const s=this._st(t);if(!s)return j;const a="on"===this._ledValue(t);return this._toggle(e,a,()=>{this._ledSet(t,a?"off":"on"),this.hass.callService("switch",a?"turn_off":"turn_on",{entity_id:t})},"unavailable"===s.state,i)}_preview(t){const e=16,i=this._id("select","led_effect"),s=this._ledValue(i)||"",a="on"===this._ledValue(this._id("switch","night_mode"));let n=this._ledNum(this._id("number","led_effect_brightness"),50)/100;a&&(n=Math.min(n,this._ledNum(this._id("number","night_brightness"),10)/100)),"live"!==this._previewMode&&Date.now()>this._previewUntil&&(this._previewMode="live");let r=this._previewMode;"live"!==r||"idle"!==t.state&&"off"!==t.state&&"night"!==t.state||(r="idle");let o=Array(e).fill("var(--hc-line)"),l="",h=1;if("volume"===r){const t=kt(this._ledNum(this._id("number","volume_color")),255);o=o.map((e,i)=>i<10?t:e)}else if("idle"===r){if(h=.25+.75*n,!("Off"===s||"off"===t.state||"night"===t.state)||"idle"===this._previewMode){const t=Array.from({length:e},(t,i)=>kt(256*i/e,255));switch(s){case"Off":break;case"Solid":o.fill(kt(this._ledNum(this._id("number","solid_color"),20),this._ledNum(this._id("number","solid_saturation"),255)));break;case"Color fade":o.fill("#ff0000"),l="pv-fade";break;case"Breathing":o.fill("#ffb74d"),l="pv-pulse";break;case"Rotating gradient":o=t,l="pv-spin";break;case"Level meter":o=o.map((e,i)=>i<9?t[Math.floor(i/2)]:e),l="pv-pulse";break;default:o=t,l="pv-pulse"}}}else t.cls.includes("rainbow")?o=Array.from({length:e},(t,i)=>kt(256*i/e,255)):o.fill(t.color),t.cls.includes("scan")&&(o=o.map((t,e)=>e<4?t:"var(--hc-line)")),l=t.cls.includes("spin")?"pv-spin":t.cls.includes("pulse")?"pv-pulse":t.cls.includes("blink")?"pv-blink":"";const c=o.map((t,i)=>{const s=i/e*2*Math.PI;return F`<circle cx=${60+46*Math.sin(s)} cy=${60-46*Math.cos(s)} r="7.5" fill=${t}></circle>`});return Z`<svg class="preview" viewBox="0 0 120 120" role="img" aria-label=${this._t("led_preview")}>
      <circle cx="60" cy="60" r="56" fill="var(--hc-tile)"></circle>
      <g class=${l} style="opacity:${h};--hc-speed:${t.speed||"3s"}">${c}</g>
    </svg>`}_renderLed(){const t=this._led(),e=this._id("select","led_effect"),i=this._st(e),s=this._ledValue(e)||"",a="on"===this._ledValue(this._id("switch","night_mode")),n=this._ledNum(this._id("number","night_brightness"),10),r=!!this._st(this._id("number","solid_color")),o=!!this._st(this._id("number","volume_color")),l=this._st(this._id("number","solid_saturation"))?this._id("number","solid_saturation"):null;return Z`
      <div class="led-top">
        ${this._preview(t)}
        <div class="grow">
          <div class="lbl">${this._t("led_preview")}</div>
          <div class="text">${"live"===this._previewMode?t.label:`${this._t("led_effect")}: ${s}`}</div>
        </div>
      </div>
      ${i?Z`<div class="section-title">${this._t("led_effect")}</div>
            <div class="chips" role="radiogroup" aria-label=${this._t("led_effect")}>
              ${(i.attributes.options||[]).map(t=>Z`<button class="chip ${t===s?"on":""}" role="radio" aria-checked=${t===s}
                  @click=${()=>{this._ledSet(e,t),this.hass.callService("select","select_option",{entity_id:e,option:t})}}>${t}</button>`)}
            </div>`:j}
      <div class="wheels">
        ${r?Z`<div class="wheel-box">
              <div class="section-title">${this._t("solid_color")}</div>
              ${this._wheel(this._id("number","solid_color"),l,"Solid"!==s)}
              ${"Solid"!==s?Z`<div class="small">${this._t("solid_hint")}</div>`:j}
              ${this._slider(this._id("number","solid_color"),this._t("hue"),"Solid"!==s)}
              ${l?this._slider(l,this._t("saturation"),"Solid"!==s):j}
            </div>`:j}
        ${o?Z`<div class="wheel-box">
              <div class="section-title">${this._t("volume_color")}</div>
              ${this._wheel(this._id("number","volume_color"),null,!1)}
              ${this._slider(this._id("number","volume_color"),this._t("hue"))}
            </div>`:j}
      </div>
      ${this._slider(this._id("number","led_effect_brightness"),this._t("effect_brightness"),a,a?this._t("night_limits",{n:this._fmt(n)}):"")}
      ${this._slider(this._id("number","night_brightness"),this._t("night_brightness"))}
      <div class="toggles">
        ${this._switchEntity(this._id("switch","night_mode"),this._t("night_mode"))}
        ${this._switchEntity(this._id("switch","idle_effects_in_night_mode"),this._t("night_idle"))}
        ${this._switchEntity(this._id("switch","auto_brightness"),this._t("auto_brightness"))}
        ${this._switchEntity(this._id("switch","auto_night_mode"),this._t("auto_night"))}
        ${this._switchEntity(this._id("switch","idle_leds_only_when_someone_is_here"),this._t("idle_presence"),this._t("idle_presence_hint"))}
      </div>
    `}_heatAvailable(){return!1!==this._config.show_heatmap}_rangeAllowed(t){return"custom"===t||zt[t]<=24*this._config.recorder_days*36e5}_setRange(t){this._heatRange=t,this._save("heatmap_range",JSON.stringify(t))}_maybeLoadHeatmap(){if(!this._heatAvailable()||!this._heatOn||!this.hass)return;const t=function(t,e){return"custom"===e.kind?`${t}|custom|${e.start}|${e.end}`:`${t}|${e.kind}`}(this._config.device,this._heatRange),e="custom"!==this._heatRange.kind,i=function(t){return Ot.get(t)}(t);if(i&&(!e||Date.now()-i.computed<3e5))return void(this._heatKey===t&&this._heat===i||(this._heat=i,this._heatKey=t,this._heatImg=Ht(i,ne,!!this._config.mirror_x),this._heatError=!1));if(null!==this._heatProgress&&this._heatKey===t)return;if(this._heatError&&this._heatKey===t&&this._tick%60!=0)return;const s=++this._heatToken;this._heatKey=t,this._heatProgress=0,i||(this._heat=null,this._heatImg="");const{start:a,end:n}=function(t,e=Date.now()){return"custom"===t.kind&&t.start&&t.end&&t.end>t.start?{start:t.start,end:Math.min(t.end,e)}:{start:e-zt["custom"===t.kind?"24h":t.kind],end:e}}(this._heatRange);(async function(t,e,i,s,a,n){const r=new Float32Array(7200),o=[1,2,3].map(()=>new Lt(r)),l=[];for(let i=1;i<=3;i++)for(const s of["x","y"]){const a=`sensor.${e}_target_${i}_${s}`;t.states[a]&&l.push({id:a,target:i-1,axis:s})}if(!l.length)return{grid:r,max:0,total:0,start:i,end:s,computed:Date.now()};const h=Math.max(1,Math.ceil((s-i)/Ct));for(let e=0;e<h;e++){if(n())return null;const r=i+e*Ct,c=Math.min(s,r+Ct),d=await t.callWS({type:"history/history_during_period",start_time:new Date(r).toISOString(),end_time:new Date(c).toISOString(),entity_ids:l.map(t=>t.id),minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),_=[];for(const{id:t,target:e,axis:i}of l)for(const s of d?.[t]||[]){const t=Nt(s);if(isNaN(t))continue;const a=parseFloat(s.s);_.push({t:Math.max(t,r),target:e,axis:i,v:isNaN(a)?null:a})}_.sort((t,e)=>t.t-e.t);for(const t of _)o[t.target].set(t.axis,t.v,t.t);a((e+1)/h)}for(const t of o)t.flush(s);let c=0,d=0;const _=Math.floor(60);r[_]=0;for(let t=0;t<r.length;t++)d+=r[t],r[t]>c&&(c=r[t]);return{grid:r,max:c,total:d,start:i,end:s,computed:Date.now()}})(this.hass,this._config.device,a,n,t=>s===this._heatToken&&(this._heatProgress=t),()=>s!==this._heatToken).then(e=>{e&&s===this._heatToken&&(!function(t,e){Ot.set(t,e),Ot.size>8&&Ot.delete(Ot.keys().next().value)}(t,e),this._heat=e,this._heatImg=Ht(e,ne,!!this._config.mirror_x),this._heatError=!1)}).catch(t=>{console.warn("horus-card: heatmap",t),s===this._heatToken&&(this._heatError=!0)}).finally(()=>{s===this._heatToken&&(this._heatProgress=null)})}_heatLayer(){if(!this._heatAvailable()||!this._heatOn||!this._heatImg)return j;return F`<image href=${this._heatImg} x=${-40} y=${18} width=${600} height=${300} preserveAspectRatio="none"
      clip-path="url(#hc-fan)" style="pointer-events:none"></image>`}_heatControls(){if(!this._heatAvailable()||!this._heatOn)return j;const t=["1h","24h","7d","30d","custom"],e=t.some(t=>!this._rangeAllowed(t)),i=t=>new Date(t-6e4*new Date(t).getTimezoneOffset()).toISOString().slice(0,16),s=this._heat;return Z`
      <div class="chips" role="radiogroup" aria-label=${this._t("heatmap")}>
        ${t.map(t=>Z`<button class="chip ${this._heatRange.kind===t?"on":""}" role="radio"
            aria-checked=${this._heatRange.kind===t} ?disabled=${!this._rangeAllowed(t)}
            title=${this._rangeAllowed(t)?"":this._t("range_too_long",{n:this._config.recorder_days})}
            @click=${()=>{if("custom"===t){const t=Date.now();this._customFrom=this._customFrom||i(t-864e5),this._customTo=this._customTo||i(t),this._setRange({kind:"custom",start:Date.parse(this._customFrom),end:Date.parse(this._customTo)})}else this._setRange({kind:t})}}>${this._t(`range_${t}`)}</button>`)}
        <span class="legend heat-legend"><span class="small">${this._t("heat_less")}</span><span class="heat-bar"></span
          ><span class="small">${this._t("heat_more")}</span></span>
      </div>
      ${e?Z`<div class="small">${this._t("range_too_long",{n:this._config.recorder_days})}</div>`:j}
      ${"custom"===this._heatRange.kind?Z`<div class="row wrap custom-range">
            <label class="lbl">${this._t("range_from")}
              <input class="field" type="datetime-local" .value=${this._customFrom||(this._heatRange.start?i(this._heatRange.start):"")}
                @change=${t=>this._customFrom=t.target.value} /></label>
            <label class="lbl">${this._t("range_to")}
              <input class="field" type="datetime-local" .value=${this._customTo||(this._heatRange.end?i(this._heatRange.end):"")}
                @change=${t=>this._customTo=t.target.value} /></label>
            <button class="btn" @click=${()=>{const t=Date.parse(this._customFrom),e=Date.parse(this._customTo);!isNaN(t)&&!isNaN(e)&&e>t&&this._setRange({kind:"custom",start:t,end:e})}}>${this._t("apply")}</button>
          </div>`:j}
      ${null===this._heatProgress&&(this._heatError||s&&0===s.total)?Z`<div class="small">${this._t("heat_empty")}</div>`:j}
    `}_targets(){return[1,2,3].map(t=>({n:t,x:this._val(this._id("sensor",`target_${t}_x`)),y:this._val(this._id("sensor",`target_${t}_y`)),d:this._val(this._id("sensor",`target_${t}_distance`))})).filter(t=>null!==t.x&&null!==t.y&&(0!==t.x||0!==t.y))}_zones(){const t=Date.now(),e=[];for(let i=1;i<=3;i++){const s=t=>this._val(this._id("number",`zone_${i}_${t}`))??0,[a,n,r,o]=[s("x1"),s("y1"),s("x2"),s("y2")],l=this._config.zones?.[i-1]||{};let h={n:i,active:!(0===a&&0===n&&0===r&&0===o),name:l.name||this._t("zone",{n:i}),color:l.color||It[i-1],x1:Math.min(a,r),x2:Math.max(a,r),y1:Math.min(n,o),y2:Math.max(n,o),people:this._val(this._id("sensor",`zone_${i}_people`))};const c=this._pending[i];if(c){c.zone.active===h.active&&c.zone.x1===h.x1&&c.zone.x2===h.x2&&c.zone.y1===h.y1&&c.zone.y2===h.y2||t>c.until?delete this._pending[i]:h={...h,...c.zone,people:h.people,name:h.name,color:h.color}}this._draft&&this._draft.n===i&&(h=this._draft),e.push(h)}return e}_sx(t){return Rt+(this._config.mirror_x?-t:t)*Tt}_sy(t){return Pt-t*Tt}_rect(t){const e=this._sx(t.x1),i=this._sx(t.x2);return{x:Math.min(e,i),y:this._sy(t.y2),w:Math.abs(i-e),h:(t.y2-t.y1)*Tt}}_svgPoint(t){const e=this.renderRoot.querySelector("svg.radar").getBoundingClientRect();return{x:520*(t.clientX-e.left)/e.width,y:330*(t.clientY-e.top)/e.height}}_down(t,e,i){if(t.stopPropagation(),this._sel=e.n,!this._editing||!e.active)return;this.renderRoot.querySelector("svg.radar").setPointerCapture(t.pointerId);const s=this._svgPoint(t);this._drag={n:e.n,mode:i,startX:s.x,startY:s.y,orig:{...e}},this._draft={...e}}async _saveZone(t){const e=t=>10*Math.round(t/10),i=t.active?{x1:e(t.x1),y1:e(t.y1),x2:e(t.x2),y2:e(t.y2)}:{x1:0,y1:0,x2:0,y2:0};this._pending[t.n]={zone:{...t,...i},until:Date.now()+4e3},this.requestUpdate(),await Promise.all(Object.entries(i).map(([e,i])=>this.hass.callService("number","set_value",{entity_id:this._id("number",`zone_${t.n}_${e}`),value:i})))}async _setField(t,e,i){if(isNaN(i))return;const s=e.startsWith("x")?[-4860,Ut]:[0,7560],a=Math.max(s[0],Math.min(s[1],Math.round(i))),n={...t,[e]:a},r={...n,x1:Math.min(n.x1,n.x2),x2:Math.max(n.x1,n.x2),y1:Math.min(n.y1,n.y2),y2:Math.max(n.y1,n.y2)};this._pending[t.n]={zone:r,until:Date.now()+4e3},await this.hass.callService("number","set_value",{entity_id:this._id("number",`zone_${t.n}_${e}`),value:a})}async _addZone(){const t=this._zones().find(t=>!t.active);t&&(this._sel=t.n,this._editing=!0,await this._saveZone({...t,active:!0,x1:-500,x2:500,y1:1500,y2:2500}))}async _deleteZone(t){await this._saveZone({...t,active:!1})}_renderRadar(){const t=this._zones(),e=t.find(t=>t.n===this._sel),i=this._targets(),s=this._st(this._id("select","radar_zone_mode")),a=Math.sin(Math.PI/3),n=Math.cos(Math.PI/3),r=t=>`M${Rt-t*a} ${Pt-t*n} A${t} ${t} 0 0 1 ${Rt+t*a} ${Pt-t*n}`,o=t=>(t/1e3).toLocaleString(this._lang,{maximumFractionDigits:1}),l=t.filter(t=>t.active).map(t=>{const i=this._rect(t),s=null===t.people?"":t.people>0?this._t("zone_people",{n:t.people}):this._t("zone_empty");return F`
          <rect class="zone ${e?.n===t.n?"sel":""}" x=${i.x} y=${i.y} width=${i.w} height=${i.h} rx="6"
            style="fill:${t.color}33;stroke:${t.color};cursor:${this._editing?"move":"pointer"}"
            @pointerdown=${e=>this._down(e,t,"move")}></rect>
          <text class="zone-label" x=${i.x+8} y=${i.y+18} style="fill:${t.color}">${t.name}</text>
          <text class="zone-label sub" x=${i.x+8} y=${i.y+33} style="fill:${t.color}">${s}</text>`});let h=j;if(this._editing&&e?.active){const t=this._rect(e);h=[["nw",t.x,t.y],["ne",t.x+t.w,t.y],["sw",t.x,t.y+t.h],["se",t.x+t.w,t.y+t.h]].map(([t,i,s])=>F`<rect class="handle" x=${i-7} y=${s-7} width="14" height="14" rx="2"
          style="cursor:${"nw"===t||"se"===t?"nwse-resize":"nesw-resize"}"
          @pointerdown=${i=>this._down(i,e,t)}></rect>`)}return Z`
      <div class="row wrap">
        <button class="btn ${this._editing?"on":""}" @click=${()=>this._editing=!this._editing}>
          ${this._editing?this._t("done"):this._t("edit_zones")}
        </button>
        <button class="btn" ?disabled=${t.every(t=>t.active)} @click=${this._addZone}>${this._t("add_zone")}</button>
        <button class="btn red" ?disabled=${!e?.active} @click=${()=>e&&this._deleteZone(e)}>
          ${this._t("delete")}
        </button>
        ${s?Z`<select class="btn" aria-label=${this._t("zone_mode")}
              @change=${t=>this.hass.callService("select","select_option",{entity_id:s.entity_id,option:t.target.value})}>
              ${s.attributes.options?.map(t=>Z`<option value=${t} ?selected=${t===s.state}>${t}</option>`)}
            </select>`:j}
        ${this._heatAvailable()?this._toggle(this._t("heatmap"),this._heatOn,()=>{this._heatOn=!this._heatOn,this._save("heatmap",this._heatOn?"1":"0")}):j}
        <div class="hint">${this._editing?this._t("edit_hint"):""}</div>
      </div>
      ${this._heatControls()}
      <svg class="radar" viewBox="0 0 ${520} ${330}" @pointermove=${this._move} @pointerup=${this._up}
        @pointercancel=${this._up} @pointerdown=${()=>this._sel=this._editing?this._sel:0}>
        <defs><clipPath id="hc-fan"><path d="${r(Dt)} L${Rt} ${Pt} Z"></path></clipPath></defs>
        <path class="fan" d="${r(Dt)} L${Rt} ${Pt} Z"></path>
        ${this._heatLayer()}
        <path class="grid" d=${r(100)}></path>
        <path class="grid" d=${r(200)}></path>
        <line class="grid" x1=${Rt} y1=${Pt} x2=${Rt} y2=${18}></line>
        ${l} ${h}
        ${i.map(t=>F`<circle class="target-halo" cx=${this._sx(t.x)} cy=${this._sy(t.y)} r="13"></circle>
            <circle class="target" cx=${this._sx(t.x)} cy=${this._sy(t.y)} r="6"></circle>`)}
        <rect class="radar-dev" x=${249} y=${316} width="22" height="9" rx="2"></rect>
        <text class="radar-text" x=${278} y=${324}>HORUS</text>
        ${this._heatOn&&null!==this._heatProgress?F`<text class="radar-text" x="12" y="22">${this._t("heat_loading",{p:Math.round(100*this._heatProgress)})}</text>`:j}
      </svg>
      ${e?.active?Z`
            <div class="section-title">${this._t("zone_written",{name:e.name})}</div>
            <div class="fields">
              ${["x1","y1","x2","y2"].map(t=>Z`<label>${t.toUpperCase()} (mm)
                  <input class="field" type="number" step="10" .value=${String(Math.round(e[t]))}
                    @change=${i=>this._setField(e,t,parseFloat(i.target.value))} />
                </label>`)}
            </div>
          `:Z`<div class="lbl">${this._t("no_zone")}</div>`}
      <div class="grid3">
        ${[1,2,3].map(t=>{const e=i.find(e=>e.n===t);return Z`<div class="tile">
            <div class="lbl">${this._t("target",{n:t})}</div>
            <div class="text">${e?`${o(e.x)} m · ${o(e.y)} m`:"—"}</div>
          </div>`})}
      </div>
    `}}re.styles=ht,re.properties={hass:{attribute:!1},_config:{state:!0},_tab:{state:!0},_expanded:{state:!0},_editing:{state:!0},_draft:{state:!0},_sel:{state:!0},_history:{state:!0},_historyError:{state:!0},_tick:{state:!0},_irEvent:{state:!0},_irName:{state:!0},_irYaml:{state:!0},_irNote:{state:!0},_airOn:{state:!0},_heatOn:{state:!0},_heatRange:{state:!0},_heat:{state:!0},_heatProgress:{state:!0},_customFrom:{state:!0},_customTo:{state:!0},_ledDraft:{state:!0},_previewMode:{state:!0}};try{CSS.registerProperty({name:"--hc-a",syntax:"<angle>",inherits:!0,initialValue:"0deg"})}catch{}customElements.get("horus-card")||customElements.define("horus-card",re),window.customCards=window.customCards||[],window.customCards.some(t=>"horus-card"===t.type)||window.customCards.push({type:"horus-card",name:"HORUS Card",description:"HORUS voice satellite: LED status, sensors, media and radar zones",preview:!0,documentationURL:"https://github.com/Lemaro2211/Horus-Card"}),console.info("%c HORUS-CARD %c 0.3.1 ","color:#fff;background:#4ea1ff;font-weight:700","color:#4ea1ff");export{re as HorusCard};
