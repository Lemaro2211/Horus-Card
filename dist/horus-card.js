const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let n=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:o,getOwnPropertyDescriptor:l,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:d}=Object,p=globalThis,u=p.trustedTypes,_=u?u.emptyScript:"",g=p.reactiveElementPolyfillSupport,m=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&o(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);n?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...h(t),...c(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:f).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=s;const r=n.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const r=this.constructor;if(!1===s&&(n=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??v)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==n||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[m("elementProperties")]=new Map,x[m("finalized")]=new Map,g?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push("2.1.2");const y=globalThis,b=t=>t,w=y.trustedTypes,k=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+M,E=`<${S}>`,z=document,C=()=>z.createComment(""),L=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,H="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,U=/>/g,D=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,T=/"/g,V=/^(?:script|style|textarea|title)$/i,Z=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),j=Z(1),B=Z(2),I=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),q=new WeakMap,W=z.createTreeWalker(z,129);function K(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const Q=(t,e)=>{const i=t.length-1,s=[];let n,r=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<i;e++){const i=t[e];let o,l,h=-1,c=0;for(;c<i.length&&(a.lastIndex=c,l=a.exec(i),null!==l);)c=a.lastIndex,a===O?"!--"===l[1]?a=N:void 0!==l[1]?a=U:void 0!==l[2]?(V.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=D):void 0!==l[3]&&(a=D):a===D?">"===l[0]?(a=n??O,h=-1):void 0===l[1]?h=-2:(h=a.lastIndex-l[2].length,o=l[1],a=void 0===l[3]?D:'"'===l[3]?T:R):a===T||a===R?a=D:a===N||a===U?a=O:(a=D,n=void 0);const d=a===D&&t[e+1].startsWith("/>")?" ":"";r+=a===O?i+E:h>=0?(s.push(o),i.slice(0,h)+A+i.slice(h)+M+d):i+M+(-2===h?e:d)}return[K(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,r=0;const a=t.length-1,o=this.parts,[l,h]=Q(t,e);if(this.el=X.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&o.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(A)){const e=h[r++],i=s.getAttribute(t).split(M),a=/([.?@])?(.*)/.exec(e);o.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?et:"?"===a[1]?it:"@"===a[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(M)&&(o.push({type:6,index:n}),s.removeAttribute(t));if(V.test(s.tagName)){const t=s.textContent.split(M),e=t.length-1;if(e>0){s.textContent=w?w.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],C()),W.nextNode(),o.push({type:2,index:++n});s.append(t[e],C())}}}else if(8===s.nodeType)if(s.data===S)o.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(M,t+1));)o.push({type:7,index:n}),t+=M.length-1}n++}}static createElement(t,e){const i=z.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===I)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const r=L(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=G(t,n._$AS(t,e.values),n,s)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??z).importNode(e,!0);W.currentNode=s;let n=W.nextNode(),r=0,a=0,o=i[0];for(;void 0!==o;){if(r===o.index){let e;2===o.type?e=new J(n,n.nextSibling,this,t):1===o.type?e=new o.ctor(n,o.name,o.strings,this,t):6===o.type&&(e=new nt(n,this,t)),this._$AV.push(e),o=i[++a]}r!==o?.index&&(n=W.nextNode(),r++)}return W.currentNode=z,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),L(t)?t===F||null==t||""===t?(this._$AH!==F&&this._$AR(),this._$AH=F):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==F&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Y(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new X(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new J(this.O(C()),this.O(C()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=b(t).nextSibling;b(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=F,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(t,e=this,i,s){const n=this.strings;let r=!1;if(void 0===n)t=G(this,t,e,0),r=!L(t)||t!==this._$AH&&t!==I,r&&(this._$AH=t);else{const s=t;let a,o;for(t=n[0],a=0;a<n.length-1;a++)o=G(this,s[i+a],e,a),o===I&&(o=this._$AH[a]),r||=!L(o)||o!==this._$AH[a],o===F?t=F:t!==F&&(t+=(o??"")+n[a+1]),this._$AH[a]=o}r&&!s&&this.j(t)}j(t){t===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===F?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==F)}}class st extends tt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??F)===I)return;const i=this._$AH,s=t===F&&i!==F||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==F&&(i===F||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const rt=y.litHtmlPolyfillSupport;rt?.(X,J),(y.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class ot extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new J(e.insertBefore(C(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}ot._$litElement$=!0,ot.finalized=!0,at.litElementHydrateSupport?.({LitElement:ot});const lt=at.litElementPolyfillSupport;lt?.({LitElement:ot}),(at.litElementVersions??=[]).push("4.2.2");const ht=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)})`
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
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
`,ct={"led.off":"Off","led.night":"Night mode","led.idle":"Ready","led.lamp":"Lamp","led.muted":"Microphone muted","led.timer":"Timer ringing","led.no_connection":"No connection to Home Assistant","led.listening":"Listening …","led.thinking":"Thinking …","led.replying":"Replying …","led.error":"Error","led.notification":"Notification","led.color_picking":"Picking a colour","led.volume":"Volume","led.offline":"Offline","led.ring":"LED ring",hardware_mute:"Hardware mute",temp_short:"Temp.",temperature:"Temperature",humidity:"Humidity",pressure:"Pressure",light:"Light",co2:"CO₂",voc:"VOC index",nox:"NOx index",knock:"Knocks",people_one:"1 person",people_other:"{n} people",nobody:"Nobody here",nothing_playing:"Nothing playing",previous:"Previous",next:"Next",play:"Play",pause:"Pause",volume:"Volume",tab_sensors:"Sensors",tab_radar:"Radar & zones",online:"Online",updated:"Online · {t}",back:"Back",chart_climate:"Climate · last 24 h",chart_air:"Air quality",chart_light:"Light & presence",ventilate:"Ventilate from {n} ppm",midnight:"0:00",noon:"12:00",now:"now",hours_ago:"{n} h ago",presence:"Presence",loading:"Loading history …",no_history:"No history",targets:"3 targets possible · {n} detected",edit_zones:"Edit zones",done:"Done",add_zone:"+ Zone",delete:"Delete",edit_hint:"Drag to move, corners to resize",zone:"Zone {n}",zone_people:"{n} pers.",zone_empty:"empty",zone_written:"Zone “{name}” · written to ESPHome",no_zone:"No zone selected. Tap a zone, or add one with “+ Zone”.",target:"Target {n}",zone_mode:"Zone mode"},dt={en:ct,de:{"led.off":"Aus","led.night":"Nachtmodus","led.idle":"Bereit","led.lamp":"Lampe","led.muted":"Mikrofon stumm","led.timer":"Timer klingelt","led.no_connection":"Keine Verbindung zu Home Assistant","led.listening":"Hört zu …","led.thinking":"Denkt nach …","led.replying":"Antwortet …","led.error":"Fehler","led.notification":"Benachrichtigung","led.color_picking":"Farbe wählen","led.volume":"Lautstärke","led.offline":"Offline","led.ring":"LED-Ring",hardware_mute:"Hardware-Mute",temp_short:"Temp.",temperature:"Temperatur",humidity:"Feuchte",pressure:"Luftdruck",light:"Licht",co2:"CO₂",voc:"VOC-Index",nox:"NOx-Index",knock:"Klopfen",people_one:"1 Person",people_other:"{n} Personen",nobody:"Niemand da",nothing_playing:"Nichts läuft",previous:"Zurück",next:"Weiter",play:"Abspielen",pause:"Pause",volume:"Lautstärke",tab_sensors:"Sensoren",tab_radar:"Radar & Zonen",online:"Online",updated:"Online · {t}",back:"Zurück",chart_climate:"Klima · letzte 24 h",chart_air:"Luftqualität",chart_light:"Licht & Anwesenheit",ventilate:"Lüften ab {n} ppm",midnight:"0 Uhr",noon:"12 Uhr",now:"jetzt",hours_ago:"vor {n} h",presence:"Anwesenheit",loading:"Verlauf wird geladen …",no_history:"Kein Verlauf",targets:"3 Ziele möglich · {n} erkannt",edit_zones:"Zonen bearbeiten",done:"Fertig",add_zone:"+ Zone",delete:"Löschen",edit_hint:"Ziehen zum Verschieben, Ecken zum Ändern",zone:"Zone {n}",zone_people:"{n} Pers.",zone_empty:"leer",zone_written:"Zone „{name}“ · wird in ESPHome geschrieben",no_zone:"Keine Zone gewählt. Zone antippen oder mit „+ Zone“ anlegen.",target:"Ziel {n}",zone_mode:"Zonenmodus"}};function pt(t,e,i={}){let s=(dt[t]||ct)[e]??ct[e]??e;for(const[t,e]of Object.entries(i))s=s.replace(`{${t}}`,String(e));return s}function ut(t,e){const i=new Intl.RelativeTimeFormat(t,{numeric:"auto",style:"short"}),s=Math.round((e-Date.now())/1e3),n=Math.abs(s);return n<60?i.format(s,"second"):n<3600?i.format(Math.round(s/60),"minute"):n<86400?i.format(Math.round(s/3600),"hour"):i.format(Math.round(s/86400),"day")}function _t(t,e,i){if(!t.length)return{min:0,max:e,...i};let s=Math.min(...t.map(t=>t.v)),n=Math.max(...t.map(t=>t.v));if(n-s<e){const t=(n+s)/2;s=t-e/2,n=t+e/2}const r=.1*(n-s);return{min:s-r,max:n+r,...i}}function gt(t,e,i){let s;if(e.log){s=(Math.log10(Math.max(t,.1))-Math.log10(Math.max(e.min,.1)))/(Math.log10(e.max)-Math.log10(Math.max(e.min,.1)))}else s=(t-e.min)/(e.max-e.min||1);return i-Math.max(0,Math.min(1,s))*i}function mt(t,e,i,s,n,r){if(!t.length)return"";let a="";return t.forEach((t,o)=>{const l=(t=>(Math.max(t,e)-e)/(i-e)*n)(t.t).toFixed(1),h=gt(t.v,s,r).toFixed(1);a+=0===o?`M${l} ${h}`:`L${l} ${h}`}),a+=`H${n}`,a}function ft(t,e,i,s,n,r){const a=mt(t,e,i,s,n,r);if(!a)return"";return`${a}V${r}H${((Math.max(t[0].t,e)-e)/(i-e)*n).toFixed(1)}Z`}const vt=260,$t=318,xt=300,yt=.05,bt=4860,wt=["#66bb6a","#ff9f43","#c792ea"],kt=520,At=70,Mt="M19,11C19,12.19 18.66,13.3 18.1,14.28L16.87,13.05C17.14,12.43 17.3,11.74 17.3,11H19M15,11.16L9,5.18V5A3,3 0 0,1 12,2A3,3 0 0,1 15,5V11L15,11.16M4.27,3L21,19.73L19.73,21L15.54,16.81C14.77,17.27 13.91,17.58 13,17.72V21H11V17.72C7.72,17.23 5,14.41 5,11H6.7C6.7,14 9.24,16.1 12,16.1C12.81,16.1 13.6,15.91 14.31,15.58L12.65,13.92L12,14A3,3 0 0,1 9,11V10.28L3,4.27L4.27,3Z",St="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z",Et="M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z",zt="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",Ct="M16,18H18V6H16M6,18L14.5,12L6,6V18Z",Lt="M8,5.14V19.14L19,12.14L8,5.14Z",Pt="M14,19H18V5H14M6,19H10V5H6V19Z",Ht="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",Ot="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function Nt(t,e=20,i="icon"){return j`<svg class=${i} width=${e} height=${e} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d=${t}></path>
  </svg>`}const Ut={muted:"#ef5350",timer:"#ff7300",no_connection:"#ff9f43",listening:"#4ea1ff",thinking:"#4ea1ff",replying:"#66bb6a",error:"#ef5350",notification:"#4ea1ff",lamp:"#ffa64d",volume:"#4ea1ff"},Dt={Listening:"listening",Thinking:"thinking",Replying:"replying",Error:"error",Timer:"timer","No connection":"no_connection",Notification:"notification",Volume:"volume","Color picker":"color_picking"},Rt={single:"1",double:"2",triple:"3",quadruple:"4",multi:"5+"};class Tt extends ot{constructor(){super(...arguments),this._tab="sensors",this._expanded=!1,this._editing=!1,this._draft=null,this._drag=null,this._sel=1,this._pending={},this._history=null,this._historyError=!1,this._historyLoading=!1,this._tick=0,this._openDetail=t=>{if(t.key&&!["Enter"," "].includes(t.key))return;t.preventDefault();const e=this._config.navigation_path;e?(history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))):this._expanded=!0},this._move=t=>{if(!this._drag)return;const{mode:e,startX:i,startY:s,orig:n}=this._drag,r=this._svgPoint(t),a=r.x-i,o=r.y-s,l=Math.max(0,-60),h=(t,e,i)=>Math.max(e,Math.min(i,t)),c=this._rect(n);let{x:d,y:p,w:u,h:_}=c;"move"===e?(d=h(c.x+a,17,503-c.w),p=h(c.y+o,l,$t-c.h)):(e.includes("w")?(d=h(c.x+a,17,c.x+c.w-15),u=c.x+c.w-d):u=h(c.w+a,15,503-c.x),e.includes("n")?(p=h(c.y+o,l,c.y+c.h-15),_=c.y+c.h-p):_=h(c.h+o,15,$t-c.y));const g=this._config.mirror_x?-1:1,m=(d-vt)/yt*g,f=(d+u-vt)/yt*g;this._draft={...n,x1:Math.min(m,f),x2:Math.max(m,f),y1:($t-(p+_))/yt,y2:($t-p)/yt}},this._up=async()=>{if(!this._drag||!this._draft)return;const t=this._draft,e=this._drag.orig;this._drag=null,this._draft=null,Math.abs(t.x1-e.x1)<5&&Math.abs(t.x2-e.x2)<5&&Math.abs(t.y1-e.y1)<5&&Math.abs(t.y2-e.y2)<5||await this._saveZone(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={device:"horus",view:"main",show_media:!0,co2_warning:1e3,zones:[],...t},"radar"===this._config.view&&(this._tab="radar"),"sensors"===this._config.view&&(this._tab="sensors")}static getStubConfig(){return{device:"horus",title:"HORUS",view:"main"}}getCardSize(){return"main"===this._view()?7:12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._tick=(this._tick+1)%1e6,1e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}shouldUpdate(t){return!!this._config&&(!t.has("_tick")||1!==t.size||(this._mediaPlaying()||"main"!==this._view()||this._tick%30==0))}updated(){"sensors"===this._view()&&this._maybeLoadHistory()}get _lang(){return function(t){const e=(t||navigator.language||"en").slice(0,2).toLowerCase();return dt[e]?e:"en"}(this.hass?.locale?.language||this.hass?.language)}_t(t,e){return pt(this._lang,t,e)}_id(t,e){return`${t}.${this._config.device}_${e}`}_st(t){return this.hass?.states[t]}_val(t){const e=this._st(t);if(!e)return null;const i=parseFloat(e.state);return isNaN(i)?null:i}_fmt(t,e=0,i=""){if(null===t)return"–";const s=t.toLocaleString(this._lang,{minimumFractionDigits:e,maximumFractionDigits:e,useGrouping:!1});return i?`${s} ${i}`:s}_view(){return"main"!==this._config.view||this._expanded?this._tab:"main"}_ledState(){const t=this._st(this._id("sensor","led_state"));if(t&&"unavailable"!==t.state&&"unknown"!==t.state&&""!==t.state)return t.state;const e=this._st(this._id("light","led_ring"));if(!e||"unavailable"===e.state)return t?"offline":"off";if("on"===this._st(this._id("binary_sensor","microphone_muted"))?.state)return"muted";if("on"!==e.state)return"off";const i=e.attributes.effect;return i&&Dt[i]?Dt[i]:i&&"None"!==i?"idle":"lamp"}_led(){const t=this._ledState(),e=this._st(this._id("sensor","led_color"))?.state||"",i=/^#[0-9a-f]{6}$/i.test(e)?e:"",s=["notification","lamp","volume"].includes(t)&&i||Ut[t]||"#c792ea",n=this._t(`led.${t}`);switch(t){case"muted":case"lamp":case"volume":return{state:t,label:n,color:s,cls:"",glow:!0};case"timer":return{state:t,label:n,color:s,cls:"ring-blink",speed:"0.8s",glow:!0};case"no_connection":return{state:t,label:n,color:s,cls:"ring-pulse",speed:"2.4s",glow:!1};case"listening":return{state:t,label:n,color:s,cls:"ring-pulse",speed:"1.6s",glow:!0};case"thinking":return{state:t,label:n,color:s,cls:"ring-scan ring-spin",speed:"1.2s",glow:!0};case"replying":return{state:t,label:n,color:s,cls:"ring-wave ring-spin",speed:"3s",glow:!0};case"error":return{state:t,label:n,color:s,cls:"ring-blink",speed:"0.6s",glow:!0};case"notification":return{state:t,label:n,color:s,cls:"ring-pulse",speed:"2s",glow:!0};case"color_picking":return{state:t,label:n,color:"#c792ea",cls:"ring-rainbow ring-spin",speed:"4s",glow:!0};case"idle":{const e=this._st(this._id("select","led_effect"))?.state||"",s=e?`${n} · ${e}`:n;if("Solid"===e&&i)return{state:t,label:s,color:i,cls:"",glow:!0};if("Breathing"===e)return{state:t,label:s,color:"#ffb74d",cls:"ring-pulse",speed:"5s",glow:!0};return{state:t,label:s,color:"#c792ea",cls:"ring-rainbow ring-spin",speed:"Rotating gradient"===e?"15s":"Color fade"===e?"30s":"8s",glow:!0}}case"offline":return{state:t,label:n,color:"#9e9e9e",cls:"",glow:!1};default:{const t="on"===this._st(this._id("switch","night_mode"))?.state;return{state:t?"night":"off",label:t?this._t("led.night"):n,color:"#9e9e9e",cls:"",glow:!1}}}}_frameStyle(t){const e=!1!==this.hass?.themes?.darkMode,i=!["off","night","offline","color_picking"].includes(t.state)&&!t.cls.includes("rainbow"),s=[`--hc-eye:${t.color}`];return i&&s.push(`--hc-led:${t.color}`),t.speed&&s.push(`--hc-speed:${t.speed}`),t.glow&&i&&s.push(`--hc-glow:${t.color}${e?"66":"40"}`),s.join(";")}render(){if(!this.hass||!this._config)return F;const t=this._led(),e=this._view(),i=!1!==this.hass.themes?.darkMode;return j`
      <ha-card class="${t.cls} ${i?"dark-theme":"light-theme"}" style=${this._frameStyle(t)}>
        <div class="inner">
          ${"main"===e?this._renderMain(t):this._renderDetail(t,e)}
        </div>
      </ha-card>
    `}_header(t,e,i=F){const s="on"===this._st(this._id("binary_sensor","microphone_muted"))?.state;return j`
      <div class="head">
        <div class="eye ${e?"":"small"}">${n=e?52:36,j`<svg width=${n} height=${n} viewBox="0 0 100 100" fill="none" stroke="currentColor"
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
    ${[[31,76.5,78.5],[34.8,75.8,79.2],[38.6,76.2,78.8],[42.4,74.8,80.2],[46.2,75.8,79.2],[50,74,81],[53.8,75.5,79.5],[57.6,74.8,80.2],[61.4,76.2,78.8],[65.2,75.8,79.2],[69,76.5,78.5]].map(([t,e,i])=>B`<path d="M${t} ${e}V${i}" stroke-width="2"></path>`)}
  </svg>`}</div>
        <div class="grow">
          <div class="title">${this._config.title||"HORUS"}</div>
          ${e?j`<div class="status">${t.label}</div>`:F}
        </div>
        ${s?j`<div class="pill-mute">${Nt(Mt,14)}${this._t("hardware_mute")}</div>`:F}
        ${i}
      </div>
    `;var n}_tile(t,e,i=""){return j`<div class="tile"><div class="lbl">${t}</div><div class="val ${i}">${e}</div></div>`}_renderMain(t){const e=this._val(this._id("sensor","co2")),i=this._val(this._id("sensor","illuminance")),s=this._val(this._id("sensor","presence_target_count")),n=this._zones().filter(t=>t.active&&(t.people??0)>0).map(t=>t.name),r=null===s?"–":0===s?this._t("nobody"):1===s?this._t("people_one"):this._t("people_other",{n:s});return j`
      <div class="clickable" role="button" tabindex="0" @click=${this._openDetail} @keydown=${this._openDetail}
        style="display:flex;flex-direction:column;gap:14px">
        ${this._header(t,!0)}
        <div class="grid4">
          ${this._tile(this._t("temp_short"),this._fmt(this._val(this._id("sensor","temperature")),1,"°C"))}
          ${this._tile(this._t("humidity"),this._fmt(this._val(this._id("sensor","humidity")),0,"%"))}
          ${this._tile(this._t("co2"),this._fmt(e),null!==e&&e>=this._config.co2_warning?"warn":"")}
          ${this._tile(this._t("light"),this._fmt(i,0,"lx"),null!==i&&i>0?"lux":"")}
        </div>
        <div class="tile row">
          <span class="good">${Nt(St,20)}</span>
          <span class="grow text">${r}${n.length?` · ${n.join(", ")}`:""}</span>
          <span class="lbl">VOC ${this._fmt(this._val(this._id("sensor","voc_index")))} · NOx
            ${this._fmt(this._val(this._id("sensor","nox_index")))}</span>
        </div>
      </div>
      ${this._renderMedia()}
      <div class="ledline"><span class="dot"></span>${this._t("led.ring")}: ${t.label}</div>
    `}_mediaEntity(){if(!1!==this._config.show_media)return this._st(this._config.media_player||`media_player.${this._config.device}`)}_mediaPlaying(){return"playing"===this._mediaEntity()?.state}_media(t,e={}){const i=this._mediaEntity();i&&this.hass.callService("media_player",t,{entity_id:i.entity_id,...e})}_renderMedia(){const t=this._mediaEntity();if(!t||"unavailable"===t.state)return F;const e=t.attributes,i="playing"===t.state,s=Number(e.media_duration)||0;let n=Number(e.media_position)||0;i&&e.media_position_updated_at&&(n+=(Date.now()-Date.parse(e.media_position_updated_at))/1e3),n=Math.min(n,s||n);const r=s?n/s*100:0,a=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,o=Math.round(100*(Number(e.volume_level)||0)),l=[e.app_name||e.friendly_name,e.source].filter(Boolean).join(" · "),h=[e.media_artist,e.media_album_name].filter(Boolean).join(" · ");return j`
      <div class="tile row media">
        ${e.entity_picture?j`<img class="cover" src=${e.entity_picture} alt="" />`:j`<div class="cover">${Nt(Et,28)}</div>`}
        <div class="grow media-text">
          <div class="small">${l}</div>
          <div class="song">${e.media_title||this._t("nothing_playing")}</div>
          <div class="lbl">${h}</div>
          ${s?j`<div class="progress">
                <span>${a(n)}</span>
                <div class="bar"><div style="width:${r}%"></div></div>
                <span>${a(s)}</span>
              </div>`:F}
        </div>
      </div>
      <div class="row">
        <button class="ctl" aria-label=${this._t("previous")} @click=${()=>this._media("media_previous_track")}>
          ${Nt(zt,22)}
        </button>
        <button class="ctl play" aria-label=${i?this._t("pause"):this._t("play")}
          @click=${()=>this._media("media_play_pause")}>
          ${Nt(i?Pt:Lt,22)}
        </button>
        <button class="ctl" aria-label=${this._t("next")} @click=${()=>this._media("media_next_track")}>
          ${Nt(Ct,22)}
        </button>
        <div class="volume">
          ${Nt(Ht,18)}
          <input type="range" min="0" max="100" .value=${String(o)} aria-label=${this._t("volume")}
            @input=${t=>{const e=t.target.nextElementSibling;e&&(e.textContent=`${t.target.value} %`)}}
            @change=${t=>this._media("volume_set",{volume_level:Number(t.target.value)/100})} />
          <span>${o} %</span>
        </div>
      </div>
    `}_renderDetail(t,e){let i;if("radar"===e){const t=this._targets().length;i=j`<div class="meta">${this._t("targets",{n:t})}</div>`}else i=j`<div class="meta">${this._onlineText()}</div>`;const s="main"===this._config.view?j`<button class="ctl" aria-label=${this._t("back")} @click=${()=>{this._expanded=!1,this._editing=!1}}>${Nt(Ot,22)}</button>`:F;return j`
      <div class="row">${s}<div class="grow">${this._header(t,!1,i)}</div></div>
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected=${"sensors"===e} class=${"sensors"===e?"on":""}
          @click=${()=>this._tab="sensors"}>${this._t("tab_sensors")}</button>
        <button role="tab" aria-selected=${"radar"===e} class=${"radar"===e?"on":""}
          @click=${()=>this._tab="radar"}>${this._t("tab_radar")}</button>
      </div>
      ${"sensors"===e?this._renderSensors():this._renderRadar()}
    `}_onlineText(){const t=["temperature","humidity","co2","illuminance","led_state"].map(t=>this._id("sensor",t)),e=t.map(t=>this._st(t)).filter(t=>!!t);if(!e.length||e.every(t=>"unavailable"===t.state))return this._t("led.offline");const i=Math.max(...e.map(t=>Date.parse(t.last_updated)));return this._t("updated",{t:ut(this._lang,i)})}_knockText(){const t=this._st(this._id("event","knock"));if(!t||!t.state||"unknown"===t.state||"unavailable"===t.state)return"–";return`${Rt[t.attributes.event_type]||"?"}× · ${function(t,e){const i=Math.max(0,(Date.now()-e)/1e3);return i<60?pt(t,"now"):i<3600?`${Math.round(i/60)} min`:i<86400?`${Math.round(i/3600)} h`:`${Math.round(i/86400)} d`}(this._lang,Date.parse(t.state))}`}_renderSensors(){const t=this._val(this._id("sensor","co2")),e=this._val(this._id("sensor","voc_index")),i=this._val(this._id("sensor","nox_index")),s=this._val(this._id("sensor","illuminance")),n=null===e?"":e>250?"bad":e>150?"warn":"good",r=null===i?"":i>150?"bad":i>20?"warn":"good";return j`
      <div class="grid4">
        ${this._tile(this._t("temperature"),this._fmt(this._val(this._id("sensor","temperature")),1,"°C"))}
        ${this._tile(this._t("humidity"),this._fmt(this._val(this._id("sensor","humidity")),0,"%"))}
        ${this._tile(this._t("pressure"),this._fmt(this._val(this._id("sensor","pressure")),0,"hPa"))}
        ${this._tile(this._t("light"),this._fmt(s,0,"lx"),s?"lux":"")}
        ${this._tile(this._t("co2"),this._fmt(t,0,"ppm"),null!==t&&t>=this._config.co2_warning?"warn":"")}
        ${this._tile(this._t("voc"),this._fmt(e),n)}
        ${this._tile(this._t("nox"),this._fmt(i),r)}
        ${this._tile(this._t("knock"),this._knockText(),"accent")}
      </div>
      ${this._renderCharts()}
    `}async _maybeLoadHistory(){if(this._historyLoading||!this.hass)return;if(this._history&&Date.now()-this._history.end<3e5)return;if(this._historyError&&null===this._history&&this._tick%60!=0)return;this._historyLoading=!0;const t=[...["temperature","humidity","co2","voc_index","illuminance"].map(t=>this._id("sensor",t)),this._id("binary_sensor","presence"),this._id("event","knock")];try{this._history=await async function(t,e){const i=Date.now(),s=i-864e5,n=e.filter(e=>t.states[e]),r=n.length?await t.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(i).toISOString(),entity_ids:n,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}):{},a={num:{},raw:{},start:s,end:i};for(const[t,e]of Object.entries(r||{})){const i=e.map(t=>({t:void 0!==t.lu?1e3*t.lu:Date.parse(t.last_updated||t.last_changed||""),s:t.s})).filter(t=>!isNaN(t.t));a.raw[t]=i,a.num[t]=i.map(t=>({t:t.t,v:parseFloat(t.s)})).filter(t=>!isNaN(t.v))}return a}(this.hass,t),this._historyError=!1}catch(t){console.warn("horus-card: history",t),this._historyError=!0}finally{this._historyLoading=!1}}_axis(t){const e=function(t,e,i){const s=[],n=new Date(t);n.setMinutes(0,0,0);for(let r=n.getTime();r<=e;r+=36e5){const n=new Date(r).getHours();r>=t&&(0===n||12===n)&&s.push({x:(r-t)/(e-t)*i,hour:n})}return s}(t.start,t.end,100);return j`<div class="axis">
      <span style="left:0">${this._t("hours_ago",{n:24})}</span>
      ${e.filter(t=>t.x>8&&t.x<92).map(t=>j`<span style="left:${t.x}%">${0===t.hour?this._t("midnight"):this._t("noon")}</span>`)}
      <span style="left:100%">${this._t("now")}</span>
    </div>`}_gridLines(){return B`<line x1="0" x2=${kt} y1=${At/3} y2=${At/3} stroke="var(--hc-line)" />
      <line x1="0" x2=${kt} y1=${140/3} y2=${140/3} stroke="var(--hc-line)" />`}_renderCharts(){const t=this._history;if(!t)return j`<div class="empty">${this._historyError?this._t("no_history"):this._t("loading")}</div>`;const e=e=>t.num[this._id("sensor",e)]||[],i=e("temperature"),s=e("humidity"),n=e("co2"),r=e("voc_index"),a=e("illuminance"),o=this._config.co2_warning,l=_t(i,2),h=_t(s,10),c={min:400,max:Math.max(1.4*o,...n.map(t=>1.1*t.v))},d={min:0,max:Math.max(250,...r.map(t=>1.1*t.v))},p={min:1,max:Math.max(1e3,...a.map(t=>1.2*t.v)),log:!0},u=function(t,e,i){return gt(t,e,i)}(o,c,At),_=function(t,e,i){const s=[];if(!t)return s;let n=null;for(const i of t)"on"===i.s&&null===n&&(n=Math.max(i.t,e)),"on"!==i.s&&null!==n&&(s.push({from:n,to:i.t}),n=null);return null!==n&&s.push({from:n,to:i}),s}(t.raw[this._id("binary_sensor","presence")],t.start,t.end),g=(t.raw[this._id("event","knock")]||[]).map(t=>Date.parse(t.s)||t.t).filter(e=>e>=t.start),m=e=>(e-t.start)/(t.end-t.start)*kt,f=(t,e)=>j`<svg class="chart" viewBox="0 0 ${kt} ${At}" preserveAspectRatio="none" role="img" aria-label=${e}>
        ${t}
      </svg>`;return j`
      <div class="chart-box">
        <div class="chart-head">
          ${this._t("chart_climate")}
          <div class="legend">
            <span style="--c:#ff9f43">${this._t("temperature")}</span>
            <span style="--c:#4ea1ff">${this._t("humidity")}</span>
          </div>
        </div>
        ${f(B`${this._gridLines()}
            <path d=${mt(s,t.start,t.end,h,kt,At)} fill="none" stroke="#4ea1ff" stroke-width="2" />
            <path d=${mt(i,t.start,t.end,l,kt,At)} fill="none" stroke="#ff9f43" stroke-width="2" />`,this._t("chart_climate"))}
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
          ${f(B`<rect x="0" y="0" width=${kt} height=${u} fill="var(--hc-warn)" fill-opacity="0.12" />
              <line x1="0" x2=${kt} y1=${u} y2=${u} stroke="var(--hc-warn)" stroke-dasharray="4 4" />
              <path d=${ft(n,t.start,t.end,c,kt,At)} fill="#66bb6a" fill-opacity="0.22"
                stroke="#66bb6a" stroke-width="2" />
              <path d=${mt(r,t.start,t.end,d,kt,At)} fill="none" stroke="#c792ea" stroke-width="2" />`,this._t("chart_air"))}
          ${u>12?j`<div class="small warn" style="position:absolute;left:4px;top:2px">
                ${this._t("ventilate",{n:o})}
              </div>`:F}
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
        ${f(B`<path d=${ft(a,t.start,t.end,p,kt,58)} fill="var(--hc-lux)" fill-opacity="0.18"
              stroke="var(--hc-lux)" stroke-width="2" />
            ${_.map(t=>B`<rect x=${m(t.from)} y=${62} width=${Math.max(2,m(t.to)-m(t.from))} height="7" rx="3.5"
                  fill="#66bb6a" />`)}
            ${g.map(t=>B`<circle cx=${m(t)} cy=${65.5} r="4" fill="var(--hc-accent)" stroke="var(--hc-bg)"
                stroke-width="2" />`)}`,this._t("chart_light"))}
        ${this._axis(t)}
      </div>
    `}_targets(){return[1,2,3].map(t=>({n:t,x:this._val(this._id("sensor",`target_${t}_x`)),y:this._val(this._id("sensor",`target_${t}_y`)),d:this._val(this._id("sensor",`target_${t}_distance`))})).filter(t=>null!==t.x&&null!==t.y&&(0!==t.x||0!==t.y))}_zones(){const t=Date.now(),e=[];for(let i=1;i<=3;i++){const s=t=>this._val(this._id("number",`zone_${i}_${t}`))??0,[n,r,a,o]=[s("x1"),s("y1"),s("x2"),s("y2")],l=this._config.zones?.[i-1]||{};let h={n:i,active:!(0===n&&0===r&&0===a&&0===o),name:l.name||this._t("zone",{n:i}),color:l.color||wt[i-1],x1:Math.min(n,a),x2:Math.max(n,a),y1:Math.min(r,o),y2:Math.max(r,o),people:this._val(this._id("sensor",`zone_${i}_people`))};const c=this._pending[i];if(c){c.zone.active===h.active&&c.zone.x1===h.x1&&c.zone.x2===h.x2&&c.zone.y1===h.y1&&c.zone.y2===h.y2||t>c.until?delete this._pending[i]:h={...h,...c.zone,people:h.people,name:h.name,color:h.color}}this._draft&&this._draft.n===i&&(h=this._draft),e.push(h)}return e}_sx(t){return vt+(this._config.mirror_x?-t:t)*yt}_sy(t){return $t-t*yt}_rect(t){const e=this._sx(t.x1),i=this._sx(t.x2);return{x:Math.min(e,i),y:this._sy(t.y2),w:Math.abs(i-e),h:(t.y2-t.y1)*yt}}_svgPoint(t){const e=this.renderRoot.querySelector("svg.radar").getBoundingClientRect();return{x:520*(t.clientX-e.left)/e.width,y:330*(t.clientY-e.top)/e.height}}_down(t,e,i){if(t.stopPropagation(),this._sel=e.n,!this._editing||!e.active)return;this.renderRoot.querySelector("svg.radar").setPointerCapture(t.pointerId);const s=this._svgPoint(t);this._drag={n:e.n,mode:i,startX:s.x,startY:s.y,orig:{...e}},this._draft={...e}}async _saveZone(t){const e=t=>10*Math.round(t/10),i=t.active?{x1:e(t.x1),y1:e(t.y1),x2:e(t.x2),y2:e(t.y2)}:{x1:0,y1:0,x2:0,y2:0};this._pending[t.n]={zone:{...t,...i},until:Date.now()+4e3},this.requestUpdate(),await Promise.all(Object.entries(i).map(([e,i])=>this.hass.callService("number","set_value",{entity_id:this._id("number",`zone_${t.n}_${e}`),value:i})))}async _setField(t,e,i){if(isNaN(i))return;const s=e.startsWith("x")?[-4860,bt]:[0,7560],n=Math.max(s[0],Math.min(s[1],Math.round(i))),r={...t,[e]:n},a={...r,x1:Math.min(r.x1,r.x2),x2:Math.max(r.x1,r.x2),y1:Math.min(r.y1,r.y2),y2:Math.max(r.y1,r.y2)};this._pending[t.n]={zone:a,until:Date.now()+4e3},await this.hass.callService("number","set_value",{entity_id:this._id("number",`zone_${t.n}_${e}`),value:n})}async _addZone(){const t=this._zones().find(t=>!t.active);t&&(this._sel=t.n,this._editing=!0,await this._saveZone({...t,active:!0,x1:-500,x2:500,y1:1500,y2:2500}))}async _deleteZone(t){await this._saveZone({...t,active:!1})}_renderRadar(){const t=this._zones(),e=t.find(t=>t.n===this._sel),i=this._targets(),s=this._st(this._id("select","radar_zone_mode")),n=Math.sin(Math.PI/3),r=Math.cos(Math.PI/3),a=t=>`M${vt-t*n} ${$t-t*r} A${t} ${t} 0 0 1 ${vt+t*n} ${$t-t*r}`,o=t=>(t/1e3).toLocaleString(this._lang,{maximumFractionDigits:1}),l=t.filter(t=>t.active).map(t=>{const i=this._rect(t),s=null===t.people?"":t.people>0?this._t("zone_people",{n:t.people}):this._t("zone_empty");return B`
          <rect class="zone ${e?.n===t.n?"sel":""}" x=${i.x} y=${i.y} width=${i.w} height=${i.h} rx="6"
            style="fill:${t.color}33;stroke:${t.color};cursor:${this._editing?"move":"pointer"}"
            @pointerdown=${e=>this._down(e,t,"move")}></rect>
          <text class="zone-label" x=${i.x+8} y=${i.y+18} style="fill:${t.color}">${t.name}</text>
          <text class="zone-label sub" x=${i.x+8} y=${i.y+33} style="fill:${t.color}">${s}</text>`});let h=F;if(this._editing&&e?.active){const t=this._rect(e);h=[["nw",t.x,t.y],["ne",t.x+t.w,t.y],["sw",t.x,t.y+t.h],["se",t.x+t.w,t.y+t.h]].map(([t,i,s])=>B`<rect class="handle" x=${i-7} y=${s-7} width="14" height="14" rx="2"
          style="cursor:${"nw"===t||"se"===t?"nwse-resize":"nesw-resize"}"
          @pointerdown=${i=>this._down(i,e,t)}></rect>`)}return j`
      <div class="row wrap">
        <button class="btn ${this._editing?"on":""}" @click=${()=>this._editing=!this._editing}>
          ${this._editing?this._t("done"):this._t("edit_zones")}
        </button>
        <button class="btn" ?disabled=${t.every(t=>t.active)} @click=${this._addZone}>${this._t("add_zone")}</button>
        <button class="btn red" ?disabled=${!e?.active} @click=${()=>e&&this._deleteZone(e)}>
          ${this._t("delete")}
        </button>
        ${s?j`<select class="btn" aria-label=${this._t("zone_mode")}
              @change=${t=>this.hass.callService("select","select_option",{entity_id:s.entity_id,option:t.target.value})}>
              ${s.attributes.options?.map(t=>j`<option value=${t} ?selected=${t===s.state}>${t}</option>`)}
            </select>`:F}
        <div class="hint">${this._editing?this._t("edit_hint"):""}</div>
      </div>
      <svg class="radar" viewBox="0 0 ${520} ${330}" @pointermove=${this._move} @pointerup=${this._up}
        @pointercancel=${this._up} @pointerdown=${()=>this._sel=this._editing?this._sel:0}>
        <path class="fan" d="${a(xt)} L${vt} ${$t} Z"></path>
        <path class="grid" d=${a(100)}></path>
        <path class="grid" d=${a(200)}></path>
        <line class="grid" x1=${vt} y1=${$t} x2=${vt} y2=${18}></line>
        ${l} ${h}
        ${i.map(t=>B`<circle class="target-halo" cx=${this._sx(t.x)} cy=${this._sy(t.y)} r="13"></circle>
            <circle class="target" cx=${this._sx(t.x)} cy=${this._sy(t.y)} r="6"></circle>`)}
        <rect class="radar-dev" x=${249} y=${316} width="22" height="9" rx="2"></rect>
        <text class="radar-text" x=${278} y=${324}>HORUS</text>
      </svg>
      ${e?.active?j`
            <div class="section-title">${this._t("zone_written",{name:e.name})}</div>
            <div class="fields">
              ${["x1","y1","x2","y2"].map(t=>j`<label>${t.toUpperCase()} (mm)
                  <input class="field" type="number" step="10" .value=${String(Math.round(e[t]))}
                    @change=${i=>this._setField(e,t,parseFloat(i.target.value))} />
                </label>`)}
            </div>
          `:j`<div class="lbl">${this._t("no_zone")}</div>`}
      <div class="grid3">
        ${[1,2,3].map(t=>{const e=i.find(e=>e.n===t);return j`<div class="tile">
            <div class="lbl">${this._t("target",{n:t})}</div>
            <div class="text">${e?`${o(e.x)} m · ${o(e.y)} m`:"—"}</div>
          </div>`})}
      </div>
    `}}Tt.styles=ht,Tt.properties={hass:{attribute:!1},_config:{state:!0},_tab:{state:!0},_expanded:{state:!0},_editing:{state:!0},_draft:{state:!0},_sel:{state:!0},_history:{state:!0},_historyError:{state:!0},_tick:{state:!0}};try{CSS.registerProperty({name:"--hc-a",syntax:"<angle>",inherits:!0,initialValue:"0deg"})}catch{}customElements.get("horus-card")||customElements.define("horus-card",Tt),window.customCards=window.customCards||[],window.customCards.some(t=>"horus-card"===t.type)||window.customCards.push({type:"horus-card",name:"HORUS Card",description:"HORUS voice satellite: LED status, sensors, media and radar zones",preview:!0,documentationURL:"https://github.com/Lemaro2211/horus-card"}),console.info("%c HORUS-CARD %c 0.1.0 ","color:#fff;background:#4ea1ff;font-weight:700","color:#4ea1ff");export{Tt as HorusCard};
