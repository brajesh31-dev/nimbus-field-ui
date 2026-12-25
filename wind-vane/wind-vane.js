const asset=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const cardinals=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
export class NimbusWindVane extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals;#bearing=45;#rotation=45;#drag=null;
 constructor(){super();this.#internals=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<link rel="stylesheet" href="${new URL('./wind-vane.css',import.meta.url)}"><section class="instrument"><div class="dial" aria-hidden="true"><img class="face" src="${asset('face')}" alt=""><img class="needle" src="${asset('needle')}" alt=""><img class="pivot" src="${asset('pivot')}" alt=""></div><div class="data"><p class="eyebrow">FIELD / WIND DIRECTION</p><label for="bearing">Wind bearing</label><output></output><input id="bearing" type="range" min="0" max="359" step="1" value="45"><div class="ticks"><span>0° N</span><span>180° S</span><span>359°</span></div><small>Rotate the vane or adjust the slider. Local observation only.</small></div></section>`;
 let dial=s.querySelector('.dial'),range=s.querySelector('input');const angle=e=>{let r=dial.getBoundingClientRect();return Math.round((Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI+360)%360)%360};const active=()=>!this.hasAttribute('disabled')&&!this.matches(':disabled');const emit=()=>this.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
 range.addEventListener('input',()=>{this.value=Number(range.value)});range.addEventListener('change',emit);
 dial.addEventListener('pointerdown',e=>{if(!active()||e.button!==0)return;this.#drag={id:e.pointerId,prior:this.value};dial.setPointerCapture(e.pointerId);this.value=angle(e)});
 dial.addEventListener('pointermove',e=>{if(this.#drag?.id===e.pointerId)this.value=angle(e)});
 dial.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;this.#drag=null;emit()});
 dial.addEventListener('pointercancel',e=>{if(this.#drag?.id!==e.pointerId)return;this.value=this.#drag.prior;this.#drag=null});
 }
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#bearing}set value(v){if(Number.isFinite(Number(v))){let bearing=((Math.round(Number(v))%360)+360)%360;this.#rotation+=((bearing-this.#bearing+540)%360)-180;this.#bearing=bearing;this.#paint()}}
 formResetCallback(){this.value=45}formStateRestoreCallback(v){this.value=v}formDisabledCallback(){this.#paint()}
 #paint(){let s=this.shadowRoot,d=this.hasAttribute('disabled')||this.matches(':disabled'),v=this.value,name=cardinals[Math.round(v/22.5)%16];s.querySelector('.dial').style.setProperty('--bearing',this.#rotation+'deg');let r=s.querySelector('input');r.value=v;r.disabled=d;r.setAttribute('aria-valuetext',v+' degrees '+name);s.querySelector('output').textContent=v+'° '+name;this.#internals.setFormValue(String(v))}
}
if(!customElements.get('nimbus-wind-vane'))customElements.define('nimbus-wind-vane',NimbusWindVane);
