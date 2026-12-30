(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function a(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(r){if(r.ep)return;r.ep=!0;const o=a(r);fetch(r.href,o)}})();const ve=[{id:"doces",name:"Doces",description:"Brownies e doces artesanais feitos à mão.",visible:!0},{id:"personalizados",name:"Personalizados",description:"Bolos feitos sob medida para a sua comemoração. Valor sob consulta conforme tema e recheio.",visible:!0},{id:"salgados",name:"Salgados",description:"Opções salgadas sob encomenda.",visible:!1}],We=[{day:"Segunda-feira",short:"Seg",open:!0,start:"07:00",end:"20:00"},{day:"Terça-feira",short:"Ter",open:!0,start:"07:00",end:"20:00"},{day:"Quarta-feira",short:"Qua",open:!0,start:"07:00",end:"20:00"},{day:"Quinta-feira",short:"Qui",open:!1,start:"07:00",end:"20:00"},{day:"Sexta-feira",short:"Sex",open:!1,start:"07:00",end:"20:00"},{day:"Sábado",short:"Sáb",open:!1,start:"09:00",end:"17:00"},{day:"Domingo",short:"Dom",open:!1,start:"09:00",end:"14:00"}],xe=[{id:"classico",categoryId:"doces",name:"O Clássico de Camadas",category:"Brownie",description:"Brownie denso com recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.",image:"/imagens/brownie-classico.jpeg",price:"",active:!0,prontaEntrega:!1,serves:"8 a 10 pessoas",ingredients:"Cacau em pó, chocolate meio amargo, manteiga, ovos, açúcar, brigadeiro branco e preto.",allergens:"Contém ovos, leite, glúten e derivados de soja. Pode conter traços de castanhas.",conservation:"Manter em local fresco e seco, fora da geladeira, por até 5 dias."},{id:"festa",categoryId:"doces",name:"O Brownie de Festa",category:"Brownie",description:"Naked brownie coberto com brigadeiro gourmet, morangos frescos e Kinder Bueno.",image:"/imagens/brownie-festa.jpeg",price:"",active:!0,prontaEntrega:!1,serves:"12 a 15 pessoas",ingredients:"Cacau, chocolate, manteiga, morangos, Kinder Bueno e brigadeiro gourmet.",allergens:"Contém ovos, leite, glúten e avelã (Kinder Bueno). Pode conter traços de outros frutos secos.",conservation:"Consumir em até 3 dias; manter refrigerado por causa dos morangos."},{id:"amor",categoryId:"doces",name:"Mimo de Coração",category:"Brownie",description:"Mini-brownies em formato de coração, com cobertura texturizada de brigadeiro rosa e confeitos delicados.",image:"/imagens/brownie-amor.jpeg",price:"",active:!0,prontaEntrega:!1,serves:"6 a 8 pessoas",ingredients:"Cacau, chocolate, leite condensado, corante alimentício rosa e confeitos.",allergens:"Contém ovos, leite e glúten. Pode conter traços de amendoim.",conservation:"Manter em local fresco e seco por até 4 dias."},{id:"degustacao",categoryId:"doces",name:"Caixa de Degustação",category:"Brownie",description:"Caixa com mini brownies para provar vários sabores. Perfeita para presentear e compartilhar.",image:"/imagens/caixa-degustacao.jpeg",price:"",active:!0,prontaEntrega:!1,serves:"4 a 6 pessoas",ingredients:"Variedade dos sabores Tete Cake's em porções individuais.",allergens:"Contém ovos, leite e glúten. Consulte sobre outros ingredientes no ato do pedido.",conservation:"Consumir em até 4 dias em local fresco e seco."},{id:"bolo-pers-4",categoryId:"personalizados",name:"Bolo Personalizado (Pequeno)",category:"Personalizados",description:"Bolo artesanal decorado sob medida para comemorações intimistas. Recheio, massa e decoração combinados pelo WhatsApp. Valor sob consulta.",image:"/imagens/brownie-amor.jpeg",price:"Sob consulta",active:!0,prontaEntrega:!1,serves:"4 pessoas",ingredients:"Definidos conforme a sua escolha de massa e recheio.",allergens:"Contém ovos, leite e glúten. Consulte opções específicas no pedido.",conservation:"Manter refrigerado e consumir em até 3 dias."},{id:"bolo-pers-10",categoryId:"personalizados",name:"Bolo Personalizado (Médio)",category:"Personalizados",description:"Bolo personalizado ideal para aniversários e encontros em família. Tema, cores e sabores à sua escolha. Valor sob consulta.",image:"/imagens/brownie-classico.jpeg",price:"Sob consulta",active:!0,prontaEntrega:!1,serves:"8 a 10 pessoas",ingredients:"Definidos conforme a sua escolha de massa e recheio.",allergens:"Contém ovos, leite e glúten. Consulte opções específicas no pedido.",conservation:"Manter refrigerado e consumir em até 3 dias."},{id:"bolo-pers-20",categoryId:"personalizados",name:"Bolo Personalizado (Grande)",category:"Personalizados",description:"Bolo de festa personalizado para celebrar grandes momentos. Acabamento artesanal e recheio generoso. Valor sob consulta.",image:"/imagens/brownie-festa.jpeg",price:"Sob consulta",active:!0,prontaEntrega:!1,serves:"15 a 20 pessoas",ingredients:"Definidos conforme a sua escolha de massa e recheio.",allergens:"Contém ovos, leite e glúten. Consulte opções específicas no pedido.",conservation:"Manter refrigerado e consumir em até 3 dias."}],Ge=[],Le={horario:"Seg, Ter, Qua: 07:00 às 20:00",entrega:"Entregamos em regiões e horários combinados no ato do pedido.",pagamento:"A combinar pelo WhatsApp",cancelamento:"Pedidos podem ser alterados ou cancelados com até 12 horas de antecedência.",docesLabel:"Cardápio",docesTitle:"Nossos doces",docesIntro:"Encomende pelo WhatsApp e escolha o seu favorito.",catalogEmpty:"Ainda não há doces cadastrados."},Ce="tetecakes:catalog",Ae="tetecakes:categories",qe="tetecakes:dates",Ie="tetecakes:schedule",ze="tetecakes:texts";function Q(){try{const e=localStorage.getItem(Ae);if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length>0){if(!t.some(a=>a.id==="personalizados")){const a=ve.find(n=>n.id==="personalizados");if(a)return[...t,{...a}]}return t}}}catch{}return ve.map(e=>({...e}))}function Je(e){try{localStorage.setItem(Ae,JSON.stringify(e))}catch{}}const De="tetecakes:admin-token",Ve="tetecakes:inline-admin-unlocked",Te="/.netlify/functions/catalog";function Ye(){try{return sessionStorage.getItem(Ve)==="1"}catch{return!1}}function S(){try{const e=localStorage.getItem(Ce);if(e){const t=JSON.parse(e);if(Array.isArray(t)){const a=["bolo-pers-4","bolo-pers-10","bolo-pers-20"],n=xe.filter(r=>a.includes(r.id)&&!t.some(o=>o.id===r.id));return n.length>0?[...t,...n]:t}}}catch{}return xe}function se(e){try{localStorage.setItem(Ce,JSON.stringify(e))}catch{}}function J(){try{const e=localStorage.getItem(qe);if(e)return JSON.parse(e)}catch{}return Ge}function Qe(e){try{localStorage.setItem(qe,JSON.stringify(e))}catch{}}function X(){try{const e=localStorage.getItem(Ie);if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length===7)return t}}catch{}return We.map(e=>({...e}))}function Xe(e){try{localStorage.setItem(Ie,JSON.stringify(e))}catch{}}function Ne(e){if(!e.open||!e.start||!e.end)return 0;const[t,a]=e.start.split(":").map(Number),[n,r]=e.end.split(":").map(Number);if(![t,a,n,r].every(Number.isFinite))return 0;const o=n*60+r-(t*60+a);return o>0?o/60:0}function yt(e){return e.reduce((t,a)=>t+Ne(a),0)}function bt(e){const t=Math.floor(e),a=Math.round((e-t)*60);return a===0?`${t}h`:`${t}h${String(a).padStart(2,"0")}`}function ht(e){const t=e.filter(n=>n.open&&Ne(n)>0);return t.length===0?"Agenda fechada no momento":t.every(n=>n.start===t[0].start&&n.end===t[0].end)?`${t.map(r=>r.short).join(", ")}: ${t[0].start} às ${t[0].end}`:t.map(n=>`${n.short} ${n.start}-${n.end}`).join(" · ")}function q(){try{const e=localStorage.getItem(ze);if(e)return JSON.parse(e)}catch{}return Le}function re(e){try{localStorage.setItem(ze,JSON.stringify(e))}catch{}}function Y(){try{return localStorage.getItem(De)||""}catch{return""}}function Ze(e){try{localStorage.setItem(De,e)}catch{}}function Ee(e){const t=e.split("-");return t.length!==3?e:`${t[2]}/${t[1]}/${t[0]}`}async function et(){try{const e=await fetch(Te,{cache:"no-store"});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();return t&&t.source==="supabase"?(Array.isArray(t.catalog)&&se(t.catalog),Array.isArray(t.categories)&&t.categories.length>0&&Je(t.categories),Array.isArray(t.schedule)&&t.schedule.length===7&&Xe(t.schedule),Array.isArray(t.dates)&&Qe(t.dates),t.texts&&typeof t.texts=="object"&&Object.keys(t.texts).length>0&&re({...Le,...t.texts}),{source:"supabase",catalog:S(),categories:Q(),schedule:X(),dates:J(),texts:q()}):{source:"unconfigured",catalog:S(),categories:Q(),schedule:X(),dates:J(),texts:q()}}catch{return{source:"local",catalog:S(),categories:Q(),schedule:X(),dates:J(),texts:q()}}}async function ie(e,t){try{const a=await fetch(Te,{method:"POST",headers:{"Content-Type":"application/json",...t?{"x-admin-token":t}:{}},body:JSON.stringify(e)}),n=await a.json().catch(()=>({}));return a.status===401?{ok:!1,source:"error",message:"Token do painel inválido. Confira a senha configurada no Netlify."}:a.ok?n.source==="unconfigured"?{ok:!0,source:"local",message:"Salvo neste navegador. Configure o Supabase no Netlify para sincronizar online."}:{ok:!0,source:"supabase",message:"Sincronizado online com sucesso!"}:{ok:!1,source:"error",message:n.error||`Erro ao sincronizar (HTTP ${a.status}).`}}catch{return{ok:!0,source:"local",message:"Salvo neste navegador (sem conexão com a API)."}}}function Be(){var t;const e=document.getElementById("wa-number");return((t=e==null?void 0:e.textContent)==null?void 0:t.trim())||"351911067110"}function tt(e){const t=Be(),a=`Olá, Tete Cake's! Quero encomendar o ${e}.`;return`https://wa.me/${t}?text=${encodeURIComponent(a)}`}function at(e){const t=Be(),a=["Olá, Tete Cake's! Gostaria de fazer um pedido:","",`• *Doce:* ${e.productName}`,`• *Tipo:* ${e.mode==="pronta-entrega"?"Pronta entrega":"Sob encomenda"}`,`• *Quantidade:* ${e.quantity}`];return e.price&&a.push(`• *Valor unitário:* ${e.price}`),e.dateLabel&&a.push(`• *Data desejada:* ${e.dateLabel}`),e.customerName&&a.push(`• *Nome:* ${e.customerName}`),e.notes&&a.push(`• *Observações:* ${e.notes}`),a.push("","Aguardo a confirmação!"),`https://wa.me/${t}?text=${encodeURIComponent(a.join(`
`))}`}function f(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function F(e="doces-grid"){const t=document.getElementById(e);if(!t)return;const a=S().filter(i=>i.active!==!1),n=q();if(a.length===0){t.innerHTML=`<p class="text-center">${f(n.catalogEmpty)}</p>`;return}const r=[...a].sort((i,u)=>Number(u.prontaEntrega)-Number(i.prontaEntrega)),o=Ye(),s=r.map(i=>{const u=typeof i.stock=="number",d=!!(i.prontaEntrega&&u&&i.stock===0),l=u?d?"Esgotado hoje":`${i.stock} un. em estoque`:"";return`
    <article class="card" data-doce-id="${f(i.id)}">
      <div class="card-media">
        <img src="${f(i.image)}" alt="${f(i.name)}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
      </div>
      <div class="card-body">
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
          <span class="badge">${f(i.category)}</span>
          ${i.prontaEntrega&&!d?'<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>':""}
          ${d?'<span class="badge" style="background: var(--cacau-30); color: #fff;">Esgotado</span>':""}
        </div>
        <h3 class="card-title">${f(i.name)}</h3>
        <p>${f(i.description)}</p>
        ${i.price?`<p><strong>${f(i.price)}</strong></p>`:""}
        <p><strong>${i.prontaEntrega&&!d?"Pronta entrega":"Sob encomenda"}</strong>${l?` · ${f(l)}`:""}</p>
        <div class="card-actions">
          <a href="/doce?id=${encodeURIComponent(i.id)}" class="btn btn-secondary">Ver detalhes</a>
          <a href="${tt(i.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>
        </div>
        ${o?`
        <div style="display: flex; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(90,58,40,0.2);">
          <button type="button" class="btn btn-secondary js-inline-edit-doce" data-id="${f(i.id)}" style="flex: 1; padding: 6px 10px; font-size: 0.85rem;">Editar</button>
          <button type="button" class="btn js-inline-delete-doce" data-id="${f(i.id)}" style="padding: 6px 10px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Remover</button>
        </div>
        `:""}
      </div>
    </article>
  `}).join(""),y=o?`
    <button type="button" id="inline-add-doce-card" class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 360px; border: 2px dashed rgba(214,93,122,0.65); background: rgba(255,248,240,0.7); cursor: pointer; gap: 10px; color: #3d2518; font-family: inherit;">
      <span style="width: 64px; height: 64px; border-radius: 999px; background: #d65d7a; color: #fff; font-size: 2.2rem; line-height: 60px; font-weight: 400; display: inline-flex; align-items: center; justify-content: center;">+</span>
      <strong style="font-size: 1.1rem;">Adicionar item</strong>
      <span style="font-size: 0.9rem; opacity: 0.75; text-align: center; padding: 0 16px;">Clique para incluir foto, tags, nome, preço e estoque</span>
    </button>
    `:"";t.innerHTML=s+y,o&&window.dispatchEvent(new CustomEvent("tetecakes:doces-rendered"))}function je(e="doce-detail"){const t=document.getElementById(e);if(!t)return;const n=new URLSearchParams(window.location.search).get("id"),r=S().filter(m=>m.active!==!1),o=r.find(m=>m.id===n)||r[0];if(!o){t.innerHTML='<p class="text-center">Doce não encontrado.</p>';return}document.title=`${o.name} | Tete Cake's`;const s=J().filter(m=>m.active&&(m.slots==null||m.slots>0)),y=typeof o.stock=="number",i=!!(o.prontaEntrega&&(!y||(o.stock??0)>0)),u=s.length>0?[...s.map(m=>`<option value="${f(m.label||Ee(m.date))}">${f(m.label||Ee(m.date))}${typeof m.slots=="number"?` (${m.slots} vaga${m.slots===1?"":"s"})`:""}</option>`),'<option value="A combinar pelo WhatsApp">Outra data (a combinar)</option>'].join(""):'<option value="A combinar pelo WhatsApp">A combinar pelo WhatsApp</option>';t.innerHTML=`
    <div class="product-layout">
      <div>
        <div class="product-gallery">
          <img src="${f(o.image)}" alt="${f(o.name)}" loading="eager" width="800" height="600" onerror="this.src='/imagens/logo.jpeg'" />
        </div>
      </div>
      <div class="product-meta">
        <p class="section-label">${f(o.category)}</p>
        <h1>${f(o.name)}</h1>
        ${o.price?`<p style="font-size: 1.25rem; font-weight: 700; margin-bottom: var(--space-2);">${f(o.price)}</p>`:""}
        <p class="text-sub">${f(o.description)}</p>
        ${y?`<p><strong>Estoque atual:</strong> ${o.stock} unidade(s)</p>`:""}
        ${!o.prontaEntrega&&typeof o.minNoticeDays=="number"&&o.minNoticeDays>0?`<p><strong>Prazo mínimo:</strong> ${o.minNoticeDays} dia${o.minNoticeDays===1?"":"s"} de antecedência</p>`:""}
        ${o.serves?`<p><strong>Serve aproximadamente ${f(o.serves)}.</strong></p>`:""}
        <ul class="meta-list">
          ${o.ingredients?`<li><strong>Ingredientes:</strong> ${f(o.ingredients)}</li>`:""}
          ${o.allergens?`<li><strong>Alergênicos:</strong> ${f(o.allergens)}</li>`:""}
          ${o.conservation?`<li><strong>Conservação:</strong> ${f(o.conservation)}</li>`:""}
        </ul>

        <form id="wa-order-form" style="margin-top: var(--space-5); padding: var(--space-5); background: var(--leite-condensado); border-radius: var(--radius-lg); display: grid; gap: var(--space-3); border: 1px solid rgba(90,58,40,0.12);">
          <strong style="font-size: 1.05rem;">Fazer pedido pelo WhatsApp</strong>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3);">
            <label style="display: grid; gap: 4px; font-size: 0.9rem;">
              <span>Tipo</span>
              <select id="order-mode" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;">
                ${i?'<option value="pronta-entrega">Pronta entrega</option>':""}
                <option value="encomenda">Sob encomenda</option>
              </select>
            </label>
            <label style="display: grid; gap: 4px; font-size: 0.9rem;">
              <span>Quantidade</span>
              <input id="order-qty" type="number" min="1" value="1" required style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;" />
            </label>
          </div>
          <label id="order-date-wrap" style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Data desejada</span>
            <select id="order-date" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;">
              ${u}
            </select>
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Seu nome</span>
            <input id="order-name" type="text" placeholder="Ex.: Maria" style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <span>Observações (opcional)</span>
            <textarea id="order-notes" rows="2" placeholder="Ex.: retirar às 15h, sem granulado..." style="padding: var(--space-2) var(--space-3); border: 1px solid rgba(90,58,40,0.22); border-radius: var(--radius); background: #fff;"></textarea>
          </label>
          <button type="submit" class="btn btn-whatsapp" style="width: 100%; justify-content: center;">Enviar pedido no WhatsApp</button>
        </form>

        <a href="/comidas" class="btn btn-secondary" style="margin-top: var(--space-3);">Voltar para o cardápio</a>
      </div>
    </div>
  `;const d=document.getElementById("wa-order-form"),l=document.getElementById("order-mode"),E=document.getElementById("order-date-wrap"),w=()=>{!E||!l||(E.style.display=l.value==="pronta-entrega"?"none":"grid")};l==null||l.addEventListener("change",w),w(),d==null||d.addEventListener("submit",m=>{m.preventDefault();const p=(l==null?void 0:l.value)==="pronta-entrega"?"pronta-entrega":"encomenda",x=document.getElementById("order-qty"),k=document.getElementById("order-date"),$=document.getElementById("order-name"),L=document.getElementById("order-notes"),T=Math.max(1,parseInt((x==null?void 0:x.value)||"1",10)||1),c=at({productName:o.name,mode:p,quantity:T,dateLabel:p==="pronta-entrega"?"Hoje (pronta entrega)":k==null?void 0:k.value,customerName:$==null?void 0:$.value.trim(),notes:L==null?void 0:L.value.trim(),price:o.price});window.open(c,"_blank","noopener,noreferrer")})}function Me(){const e=q();document.querySelectorAll("[data-text-key]").forEach(t=>{if(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement)return;const a=t.dataset.textKey;a&&e[a]&&(t.textContent=e[a])})}const ce="acesso",ot="tetecakes",de="tetecakes:inline-admin-unlocked",Z="tete2026";function rt(){return`page:${window.location.pathname.replace(/\.html$/,"").replace(/\/+$/,"")||"/index"}`}function Re(){const e=document.querySelector("main")||document.body,t=document.querySelector("footer"),n=Array.from(e.querySelectorAll("[data-text-key], h1, h2, h3, h4, p, li, blockquote, figcaption, .section-label, .text-sub")),r=t?Array.from(t.querySelectorAll("[data-text-key]")):[];return[...n,...r].filter(s=>!(s instanceof HTMLInputElement||s instanceof HTMLTextAreaElement||s instanceof HTMLSelectElement||s.closest("#inline-admin-bar")||s.closest("#inline-admin-modal")||s.closest("#doces-grid")||s.closest("#comidas-grid")||s.closest("#comidas-categories-bar")||s.closest("#comidas-active-header")||s.closest("#doce-detail")||s.closest("#admin-catalog-list")||s.closest("#admin-dates-list")||s.closest("#admin-schedule-list")||s.closest("#admin-texts-list")||s.closest("form")||(s.textContent??"").trim()===""||s.querySelector("[data-text-key]")))}function Pe(e,t){const a=e.dataset.textKey;return a||`${rt()}:${e.tagName.toLowerCase()}:${t}`}function Oe(){const e=q();Re().forEach((a,n)=>{const r=Pe(a,n);e[r]&&e[r].trim()!==""&&(a.textContent=e[r])})}function le(){if(document.getElementById("inline-admin-styles"))return;const e=document.createElement("style");e.id="inline-admin-styles",e.textContent=`
    .inline-editable {
      outline: 1.5px dashed rgba(214, 93, 122, 0.55);
      outline-offset: 4px;
      border-radius: 6px;
      cursor: text;
      transition: outline-color 0.15s ease, background-color 0.15s ease;
    }
    .inline-editable:hover {
      outline-color: rgba(214, 93, 122, 0.95);
      background-color: rgba(214, 93, 122, 0.06);
    }
    .inline-editable:focus {
      outline: 2px solid #d65d7a;
      background-color: rgba(255, 255, 255, 0.85);
    }
    #inline-admin-bar {
      position: fixed;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      background: #3d2518;
      color: #fff8f0;
      border-radius: 999px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      font-family: inherit;
      font-size: 0.9rem;
    }
    #inline-admin-bar button,
    #inline-admin-bar a {
      border: none;
      border-radius: 999px;
      padding: 7px 14px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    #inline-admin-bar .ia-save {
      background: #25D366;
      color: #fff;
    }
    #inline-admin-bar .ia-link {
      background: rgba(255, 255, 255, 0.14);
      color: #fff8f0;
    }
    #inline-admin-bar .ia-reset {
      background: rgba(255, 255, 255, 0.12);
      color: #ffd7c2;
    }
    #inline-admin-bar .ia-exit {
      background: #d65d7a;
      color: #fff;
    }
    #inline-admin-modal {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(30, 18, 12, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    #inline-admin-modal .ia-box {
      width: 100%;
      max-width: 380px;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    #inline-admin-modal input {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.25);
      font-size: 1rem;
    }
    #inline-admin-modal .ia-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }
  `,document.head.appendChild(e)}function we(e){const t=e.replace(/\D/g,"");if(!t)return"";const a=parseInt(t,10);return Number.isFinite(a)?(a/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):""}function nt(e){e&&(e.value&&(e.value=we(e.value)),e.setAttribute("inputmode","numeric"),e.addEventListener("input",()=>{e.value=we(e.value)}))}function st(e){return`${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"item"}-${Math.random().toString(36).slice(2,6)}`}function ee(e){const t=e.trim();return t?t.startsWith("http")||t.startsWith("/")||t.startsWith("data:image/")?t:`/imagens/${t}`:"/imagens/logo.jpeg"}function it(e,t=900,a=.82){return new Promise((n,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("Não foi possível ler a imagem.")),o.onload=()=>{const s=new Image;s.onerror=()=>r(new Error("Arquivo de imagem inválido.")),s.onload=()=>{const y=s.width>t?t/s.width:1,i=Math.max(1,Math.round(s.width*y)),u=Math.max(1,Math.round(s.height*y)),d=document.createElement("canvas");d.width=i,d.height=u;const l=d.getContext("2d");if(!l){n(String(o.result));return}l.drawImage(s,0,0,i,u),n(d.toDataURL("image/jpeg",a))},s.src=String(o.result)},o.readAsDataURL(e)})}function ke(e){var l,E,w,m;le(),(l=document.getElementById("inline-product-modal"))==null||l.remove();const t=!!e,a=document.createElement("div");a.id="inline-admin-modal",a.setAttribute("data-role","product-modal"),a.innerHTML=`
    <div class="ia-box" style="max-width: 480px; max-height: 90vh; overflow-y: auto;" role="dialog" aria-modal="true" aria-label="${t?"Editar item":"Adicionar item"}">
      <h2 style="margin: 0; font-size: 1.25rem;">${t?"Editar item":"Adicionar novo item"}</h2>
      <form id="ia-product-form" style="display: grid; gap: 10px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome</strong>
          <input type="text" id="iap-name" required value="${((e==null?void 0:e.name)||"").replace(/"/g,"&quot;")}" placeholder="Ex.: Brownie de Ninho" />
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Categoria / Tags</strong>
            <input type="text" id="iap-category" value="${((e==null?void 0:e.category)||"Brownie").replace(/"/g,"&quot;")}" placeholder="Brownie, Salgado..." />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Preço (R$)</strong>
            <input type="text" id="iap-price" inputmode="numeric" value="${((e==null?void 0:e.price)||"").replace(/"/g,"&quot;")}" placeholder="R$ 0,00" />
          </label>
        </div>
        <div style="display: grid; gap: 6px; font-size: 0.9rem;">
          <strong>Foto</strong>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <img id="iap-preview" src="${ee((e==null?void 0:e.image)||"")}" alt="Prévia" style="width: 72px; height: 54px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(90,58,40,0.2); background: #fff;" />
            <label style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; background: #3d2518; color: #fff; font-weight: 600; font-size: 0.85rem; cursor: pointer;">
              Escolher ficheiro do computador
              <input type="file" id="iap-file" accept="image/*" style="display: none;" />
            </label>
          </div>
          <input type="text" id="iap-image" value="${(e!=null&&e.image&&!e.image.startsWith("data:")?e.image:"").replace(/"/g,"&quot;")}" placeholder="Ou cole um link/caminho (opcional)" />
        </div>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição</strong>
          <textarea id="iap-desc" rows="3" style="width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.25); font-family: inherit;">${(e==null?void 0:e.description)||""}</textarea>
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Estoque / Máximo</strong>
            <input type="number" id="iap-stock" min="0" value="${typeof(e==null?void 0:e.stock)=="number"?e.stock:""}" placeholder="Ex.: 10" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Serve (opcional)</strong>
            <input type="text" id="iap-serves" value="${((e==null?void 0:e.serves)||"").replace(/"/g,"&quot;")}" placeholder="Ex.: 6 a 8 pessoas" />
          </label>
        </div>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem; cursor: pointer;">
          <input type="checkbox" id="iap-only-order" ${e&&typeof e.stock!="number"&&!e.prontaEntrega?"checked":""} style="width: auto;" />
          <span><strong>Apenas sob encomenda</strong> (sem controle de quantidade)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="iap-pronta" ${e!=null&&e.prontaEntrega?"checked":""} style="width: auto;" />
          <span>Disponível para <strong>Pronta entrega</strong></span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="iap-active" ${(e==null?void 0:e.active)!==!1?"checked":""} style="width: auto;" />
          <span>Visível no site</span>
        </label>
        <div class="ia-actions" style="margin-top: 6px;">
          <button type="button" id="iap-cancel" style="padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.2); background: transparent; cursor: pointer;">Cancelar</button>
          <button type="submit" style="padding: 8px 16px; border-radius: 10px; border: none; background: #25D366; color: #fff; font-weight: 600; cursor: pointer;">${t?"Salvar alterações":"Adicionar"}</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);const n=a.querySelector("#iap-stock"),r=a.querySelector("#iap-only-order"),o=a.querySelector("#iap-pronta"),s=()=>{const p=!!(r!=null&&r.checked);n&&(n.disabled=p,p&&(n.value="")),p&&o&&(o.checked=!1)};r==null||r.addEventListener("change",s),o==null||o.addEventListener("change",()=>{o.checked&&r&&(r.checked=!1,n&&(n.disabled=!1))}),s();let y=(E=e==null?void 0:e.image)!=null&&E.startsWith("data:image/")?e.image:null;const i=a.querySelector("#iap-preview"),u=a.querySelector("#iap-file"),d=a.querySelector("#iap-image");nt(a.querySelector("#iap-price")),u==null||u.addEventListener("change",async()=>{var x;const p=(x=u.files)==null?void 0:x[0];if(p)try{const k=await it(p);y=k,i&&(i.src=k),d&&(d.value="")}catch{alert("Não foi possível carregar essa imagem. Tente outro ficheiro JPG ou PNG.")}}),d==null||d.addEventListener("input",()=>{const p=d.value.trim();p&&(y=null,i&&(i.src=ee(p)))}),(w=a.querySelector("#iap-cancel"))==null||w.addEventListener("click",()=>a.remove()),a.addEventListener("click",p=>{p.target===a&&a.remove()}),(m=a.querySelector("#ia-product-form"))==null||m.addEventListener("submit",async p=>{var D,ue,me,ge,fe,ye,be;p.preventDefault();const x=(((D=a.querySelector("#iap-name"))==null?void 0:D.value)||"").trim(),k=(((ue=a.querySelector("#iap-category"))==null?void 0:ue.value)||"").trim()||"Doce",$=(((me=a.querySelector("#iap-price"))==null?void 0:me.value)||"").trim(),L=(((ge=a.querySelector("#iap-image"))==null?void 0:ge.value)||"").trim(),T=y||ee(L||(e==null?void 0:e.image)||""),c=(((fe=a.querySelector("#iap-desc"))==null?void 0:fe.value)||"").trim(),g=!!(r!=null&&r.checked),h=((n==null?void 0:n.value)||"").trim(),O=!g&&h!==""?Math.max(0,parseInt(h,10)||0):void 0,N=(((ye=a.querySelector("#iap-serves"))==null?void 0:ye.value)||"").trim(),K=!g&&!!(o!=null&&o.checked),W=!!((be=a.querySelector("#iap-active"))!=null&&be.checked),v={...e||{},id:(e==null?void 0:e.id)||st(x),name:x||"Novo item",category:k,price:$,image:T,description:c,stock:O,serves:N,prontaEntrega:K,active:W},G=S(),H=e?G.map(he=>he.id===e.id?v:he):[...G,v];se(H),a.remove(),F();const I=document.querySelector("#ia-msg");I&&(I.textContent="Salvando item...");const z=await ie({catalog:H},Y());I&&(I.textContent=z.source==="supabase"&&z.ok?"Item salvo online!":z.ok?"Item salvo neste navegador!":z.message)})}function Se(){const e=document.getElementById("inline-add-doce-card");e&&!e.dataset.bound&&(e.dataset.bound="1",e.addEventListener("click",()=>ke())),document.querySelectorAll(".js-inline-edit-doce").forEach(t=>{t.dataset.bound||(t.dataset.bound="1",t.addEventListener("click",()=>{const a=t.dataset.id,n=S().find(r=>r.id===a);n&&ke(n)}))}),document.querySelectorAll(".js-inline-delete-doce").forEach(t=>{t.dataset.bound||(t.dataset.bound="1",t.addEventListener("click",async()=>{const a=t.dataset.id;if(!a||!confirm("Remover este item do cardápio?"))return;const n=S().filter(s=>s.id!==a);se(n),F();const r=document.querySelector("#ia-msg"),o=await ie({catalog:n},Y());r&&(r.textContent=o.source==="supabase"&&o.ok?"Item removido online!":"Item removido!")}))})}function He(){var o,s,y;le(),F(),Se(),window.addEventListener("tetecakes:doces-rendered",Se),window.dispatchEvent(new CustomEvent("tetecakes:inline-unlocked"));const e=Re(),t=new Map;if(e.forEach((i,u)=>{const d=Pe(i,u);i.dataset.inlineKey=d,i.setAttribute("contenteditable","true"),i.setAttribute("spellcheck","true"),i.classList.add("inline-editable"),t.set(i,i.textContent??""),i instanceof HTMLAnchorElement&&i.addEventListener("click",l=>{l.preventDefault()})}),document.getElementById("inline-admin-bar"))return;const a=document.createElement("div");a.id="inline-admin-bar",a.innerHTML=`
    <span style="font-weight: 700; padding: 0 6px;">Modo edição</span>
    <span id="ia-msg" style="font-size: 0.8rem; opacity: 0.9;">Clique em qualquer título ou texto</span>
    <button type="button" class="ia-save" id="ia-save-btn">Salvar alterações</button>
    <a href="/admin.html" class="ia-link">Estoque e datas</a>
    <button type="button" class="ia-reset" id="ia-reset-btn">Restaurar</button>
    <button type="button" class="ia-exit" id="ia-exit-btn">Sair</button>
  `,document.body.appendChild(a);const n=a.querySelector("#ia-msg"),r=i=>{n&&(n.textContent=i)};(o=a.querySelector("#ia-save-btn"))==null||o.addEventListener("click",async()=>{const i=q();e.forEach(l=>{const E=l.dataset.inlineKey;E&&(i[E]=(l.textContent??"").trim())}),re(i),r("Salvando...");const u=Y(),d=await ie({texts:i},u);d.source==="supabase"&&d.ok?r("Salvo online!"):d.ok?r("Salvo neste navegador!"):r(d.message)}),(s=a.querySelector("#ia-reset-btn"))==null||s.addEventListener("click",()=>{if(!confirm("Restaurar os textos desta página para o original salvo antes desta edição?"))return;const i=q();e.forEach(u=>{const d=u.dataset.inlineKey;d&&delete i[d];const l=t.get(u);l!==void 0&&(u.textContent=l)}),re(i),r("Textos restaurados.")}),(y=a.querySelector("#ia-exit-btn"))==null||y.addEventListener("click",()=>{sessionStorage.removeItem(de);const i=new URL(window.location.href);i.searchParams.delete(ce),window.location.href=i.toString()})}function ct(){var r,o;if(le(),document.getElementById("inline-admin-modal"))return;const e=document.createElement("div");e.id="inline-admin-modal",e.innerHTML=`
    <div class="ia-box" role="dialog" aria-modal="true" aria-label="Código de edição">
      <h2 style="margin: 0; font-size: 1.25rem;">Modo edição (Área da dona)</h2>
      <p style="margin: 0; font-size: 0.92rem; opacity: 0.85;">Digite o código de acesso para editar os textos desta página diretamente na tela.</p>
      <input type="password" id="ia-code-input" placeholder="Código de acesso" autocomplete="off" />
      <small id="ia-code-error" style="color: #b91c1c; display: none;">Código incorreto.</small>
      <div class="ia-actions">
        <button type="button" id="ia-cancel-btn" style="padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(90,58,40,0.2); background: transparent; cursor: pointer;">Cancelar</button>
        <button type="button" id="ia-confirm-btn" style="padding: 8px 16px; border-radius: 10px; border: none; background: #3d2518; color: #fff; font-weight: 600; cursor: pointer;">Entrar</button>
      </div>
    </div>
  `,document.body.appendChild(e);const t=e.querySelector("#ia-code-input"),a=e.querySelector("#ia-code-error");t==null||t.focus();const n=()=>{const s=((t==null?void 0:t.value)||"").trim(),y=Y(),i=[Z];if(y&&i.push(y),!s||!i.includes(s)&&!y&&s!==Z){a&&(a.style.display="block");return}s!==Z&&Ze(s),sessionStorage.setItem(de,"1"),e.remove(),He()};(r=e.querySelector("#ia-confirm-btn"))==null||r.addEventListener("click",n),t==null||t.addEventListener("keydown",s=>{s.key==="Enter"&&n()}),(o=e.querySelector("#ia-cancel-btn"))==null||o.addEventListener("click",()=>{e.remove();const s=new URL(window.location.href);s.searchParams.delete(ce),window.history.replaceState({},"",s.toString())})}function dt(){const t=new URLSearchParams(window.location.search).get(ce);if(sessionStorage.getItem(de)==="1"){He();return}t===ot&&ct()}const Ue="tetecakes:cart";function B(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function lt(){var e,t;return((t=(e=document.getElementById("wa-number"))==null?void 0:e.textContent)==null?void 0:t.trim())||"351911067110"}function j(){try{const e=localStorage.getItem(Ue);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return[]}function U(e){try{localStorage.setItem(Ue,JSON.stringify(e))}catch{}}function pe(e){return(e||"").trim().toLowerCase()==="sob consulta"}function _e(e){if(!e||pe(e))return 0;const t=e.replace(/[^\d,]/g,"").replace(",","."),a=parseFloat(t);return Number.isFinite(a)?a:0}function V(e){return e.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function pt(e){const t=new Date;t.setHours(0,0,0,0),t.setDate(t.getDate()+e);const a=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${a}-${n}-${r}`}function te(e){const t=e.split("-");return t.length!==3?e:`${t[2]}/${t[1]}/${t[0]}`}function ut(e){let t=document.getElementById("global-cart-toast");t||(t=document.createElement("div"),t.id="global-cart-toast",t.style.cssText="position:fixed;top:84px;right:20px;z-index:10002;background:#3d2518;color:#fff8f0;padding:10px 16px;border-radius:12px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,0.22);transition:opacity 0.2s;pointer-events:none;",document.body.appendChild(t)),t.textContent=e,t.style.opacity="1",window.setTimeout(()=>{t&&(t.style.opacity="0")},2400)}function mt(){if(document.getElementById("global-cart-styles"))return;const e=document.createElement("style");e.id="global-cart-styles",e.textContent=`
    .gc-overlay {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(30, 18, 12, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .gc-box {
      width: 100%;
      max-width: 520px;
      max-height: 92vh;
      overflow-y: auto;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    .gc-box input,
    .gc-box textarea,
    .gc-box select {
      width: 100%;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.24);
      font-family: inherit;
      font-size: 0.94rem;
      background: #fff;
    }
  `,document.head.appendChild(e)}function vt(e,t=1){const a=j(),n=Math.max(1,Math.floor(t)||1),r=a.find(o=>o.id===e.id);r?(r.quantity+=n,r.price=e.price,r.minNoticeDays=e.minNoticeDays,r.prontaEntrega=e.prontaEntrega):a.push({id:e.id,name:e.name,price:e.price,image:e.image,quantity:n,minNoticeDays:e.minNoticeDays,prontaEntrega:e.prontaEntrega}),U(a),M(),ut(`"${e.name}" adicionado ao carrinho!`)}function M(){const e=j(),t=e.reduce((o,s)=>o+s.quantity,0),a=e.reduce((o,s)=>o+_e(s.price)*s.quantity,0),n=e.some(o=>pe(o.price));let r=document.getElementById("comidas-cart-fab");if(r||(r=document.createElement("button"),r.id="comidas-cart-fab",r.type="button",r.style.cssText="position:fixed;bottom:24px;left:24px;z-index:9990;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;border:none;background:#3d2518;color:#fff8f0;font-weight:700;font-size:0.95rem;box-shadow:0 12px 28px rgba(0,0,0,0.28);cursor:pointer;font-family:inherit;",r.addEventListener("click",gt),document.body.appendChild(r)),t===0){r.style.display="none";return}r.style.display="inline-flex",a>0&&n?r.textContent=`Carrinho (${t}) · ${V(a)} + consulta`:a>0?r.textContent=`Carrinho (${t}) · ${V(a)}`:n?r.textContent=`Carrinho (${t}) · Sob consulta`:r.textContent=`Carrinho (${t})`}function gt(){var a;mt(),(a=document.getElementById("comidas-cart-overlay"))==null||a.remove();const e=document.createElement("div");e.id="comidas-cart-overlay",e.className="gc-overlay";const t=()=>{var $,L,T;const n=j(),r=S(),o=n.map(c=>{const g=r.find(h=>h.id===c.id);return g?{...c,price:g.price,minNoticeDays:g.minNoticeDays,prontaEntrega:g.prontaEntrega}:c}),s=o.reduce((c,g)=>c+_e(g.price)*g.quantity,0),y=o.some(c=>pe(c.price)),i=o.reduce((c,g)=>g.prontaEntrega?c:Math.max(c,typeof g.minNoticeDays=="number"?g.minNoticeDays:0),0),u=o.length>0&&o.every(c=>!!c.prontaEntrega),d=pt(i);e.innerHTML=`
      <div class="gc-box" role="dialog" aria-modal="true" aria-label="Seu carrinho">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h2 style="margin:0;font-size:1.3rem;">Seu carrinho</h2>
          <button type="button" id="cart-close" class="btn btn-secondary" style="padding:4px 10px;font-size:0.85rem;">Fechar</button>
        </div>

        ${o.length===0?`
          <p style="margin:12px 0;opacity:0.75;">Seu carrinho está vazio. Adicione itens em Comidas para montar seu pedido!</p>
          <a href="/comidas" class="btn btn-primary" style="justify-content:center;">Ver cardápio</a>
        `:`
          <div style="display:grid;gap:8px;max-height:220px;overflow-y:auto;padding-right:2px;">
            ${o.map(c=>`
              <div style="display:grid;grid-template-columns:48px 1fr auto;align-items:center;gap:10px;padding:8px;border-radius:12px;background:#fff;border:1px solid rgba(90,58,40,0.14);">
                <img src="${B(c.image)}" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px;" onerror="this.src='/imagens/logo.jpeg'" />
                <div>
                  <strong style="font-size:0.95rem;">${B(c.name)}</strong>
                  <div style="font-size:0.83rem;opacity:0.78;">
                    ${c.price?B(c.price):"Sob consulta"}
                    ${!c.prontaEntrega&&typeof c.minNoticeDays=="number"&&c.minNoticeDays>0?` · Mín. ${c.minNoticeDays} dia${c.minNoticeDays===1?"":"s"}`:""}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button type="button" class="js-cart-dec" data-id="${B(c.id)}" style="width:28px;height:28px;border-radius:999px;border:1px solid rgba(90,58,40,0.25);background:#fff;cursor:pointer;font-weight:700;">-</button>
                  <strong style="min-width:18px;text-align:center;">${c.quantity}</strong>
                  <button type="button" class="js-cart-inc" data-id="${B(c.id)}" style="width:28px;height:28px;border-radius:999px;border:1px solid rgba(90,58,40,0.25);background:#fff;cursor:pointer;font-weight:700;">+</button>
                  <button type="button" class="js-cart-rm" data-id="${B(c.id)}" title="Remover" style="margin-left:2px;border:none;background:transparent;color:#b91c1c;cursor:pointer;font-weight:700;">✕</button>
                </div>
              </div>
            `).join("")}
          </div>

          <div style="padding-top:8px;border-top:1px solid rgba(90,58,40,0.15);display:grid;gap:2px;">
            <div style="display:flex;justify-content:space-between;font-size:1.08rem;font-weight:700;">
              <span>Subtotal</span>
              <span>${s>0?V(s):"Sob consulta"}${s>0&&y?" + sob consulta":""}</span>
            </div>
            ${y?'<small style="color:#8a4f1b;">* Inclui item(ns) com valor sob consulta — confirmamos o total no WhatsApp.</small>':""}
            ${i>0?`<small style="color:#9e2f4b;">* Prazo mínimo de <strong>${i} dia${i===1?"":"s"} de antecedência</strong> (a partir de ${te(d)}).</small>`:""}
          </div>

          <form id="cart-checkout-form" style="display:grid;gap:10px;margin-top:2px;">
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Recebimento</strong>
              <select id="cart-delivery">
                <option value="retirada">Retirada no local</option>
                <option value="entrega">Entrega</option>
              </select>
            </label>
            <label id="cart-address-wrap" style="display:none;gap:4px;font-size:0.88rem;">
              <strong>Endereço de entrega</strong>
              <input type="text" id="cart-address" placeholder="Rua, número, bairro e ponto de referência" />
            </label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <label style="display:grid;gap:4px;font-size:0.88rem;">
                <strong>Tipo</strong>
                <select id="cart-mode">
                  ${u?'<option value="pronta-entrega">Pronta entrega (hoje)</option>':""}
                  <option value="encomenda">Sob encomenda</option>
                </select>
              </label>
              <label id="cart-date-wrap" style="display:grid;gap:4px;font-size:0.88rem;">
                <strong>Data desejada</strong>
                <input type="date" id="cart-date" min="${d}" value="${d}" />
              </label>
            </div>
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Seu nome</strong>
              <input type="text" id="cart-name" placeholder="Ex.: Maria" required />
            </label>
            <label style="display:grid;gap:4px;font-size:0.88rem;">
              <strong>Observações (opcional)</strong>
              <textarea id="cart-notes" rows="2" placeholder="Sabor, tema, horário de retirada, recado..."></textarea>
            </label>
            <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:4px;">
              <button type="button" id="cart-clear" class="btn btn-secondary" style="padding:8px 14px;">Limpar</button>
              <button type="submit" class="btn btn-whatsapp" style="flex:1;justify-content:center;padding:10px 16px;">Enviar pedido no WhatsApp</button>
            </div>
          </form>
        `}
      </div>
    `,($=e.querySelector("#cart-close"))==null||$.addEventListener("click",()=>e.remove()),(L=e.querySelector("#cart-clear"))==null||L.addEventListener("click",()=>{U([]),M(),t()});const l=e.querySelector("#cart-delivery"),E=e.querySelector("#cart-address-wrap"),w=e.querySelector("#cart-address"),m=()=>{const c=(l==null?void 0:l.value)==="entrega";E&&(E.style.display=c?"grid":"none"),w&&(w.required=c)};l==null||l.addEventListener("change",m),m();const p=e.querySelector("#cart-mode"),x=e.querySelector("#cart-date-wrap"),k=()=>{!x||!p||(x.style.display=p.value==="pronta-entrega"?"none":"grid")};p==null||p.addEventListener("change",k),k(),e.querySelectorAll(".js-cart-inc").forEach(c=>{c.addEventListener("click",()=>{const g=j().map(h=>h.id===c.dataset.id?{...h,quantity:h.quantity+1}:h);U(g),M(),t()})}),e.querySelectorAll(".js-cart-dec").forEach(c=>{c.addEventListener("click",()=>{const g=j().map(h=>h.id===c.dataset.id?{...h,quantity:h.quantity-1}:h).filter(h=>h.quantity>0);U(g),M(),t()})}),e.querySelectorAll(".js-cart-rm").forEach(c=>{c.addEventListener("click",()=>{const g=j().filter(h=>h.id!==c.dataset.id);U(g),M(),t()})}),(T=e.querySelector("#cart-checkout-form"))==null||T.addEventListener("submit",c=>{var H,I,z;c.preventDefault();const g=(l==null?void 0:l.value)==="entrega"?"Entrega":"Retirada no local",h=(w==null?void 0:w.value.trim())||"",O=(p==null?void 0:p.value)||"encomenda",N=((H=e.querySelector("#cart-date"))==null?void 0:H.value)||"",K=((I=e.querySelector("#cart-name"))==null?void 0:I.value.trim())||"",W=((z=e.querySelector("#cart-notes"))==null?void 0:z.value.trim())||"";if(O!=="pronta-entrega"&&N&&N<d){alert(`Este pedido precisa de pelo menos ${i} dia(s) de antecedência (a partir de ${te(d)}).`);return}const v=["Olá, Tete Cake's! Gostaria de fazer o seguinte pedido:","",...o.map(D=>`• ${D.quantity}x *${D.name}*${D.price?` (${D.price})`:""}`)];s>0?v.push("",`*Subtotal:* ${V(s)}${y?" + item(ns) sob consulta":""}`):v.push("","*Valor:* Sob consulta"),v.push(`*Tipo:* ${O==="pronta-entrega"?"Pronta entrega (hoje)":"Sob encomenda"}`),O!=="pronta-entrega"&&N&&v.push(`*Data desejada:* ${te(N)}`),v.push(`*Recebimento:* ${g}`),g==="Entrega"&&h&&v.push(`*Endereço:* ${h}`),K&&v.push(`*Nome:* ${K}`),W&&v.push(`*Observações:* ${W}`),v.push("","Aguardo a confirmação!");const G=`https://wa.me/${lt()}?text=${encodeURIComponent(v.join(`
`))}`;window.open(G,"_blank","noopener,noreferrer")})};e.addEventListener("click",n=>{n.target===e&&e.remove()}),t(),document.body.appendChild(e)}const ae=document.querySelector(".header"),R=document.querySelector(".menu-toggle"),_=document.querySelector(".mobile-menu"),oe=window.location.pathname.split("/").pop()||"index.html",$e=document.querySelectorAll(".reveal"),C=document.querySelectorAll(".js-lightbox");function Fe(){ae&&(window.scrollY>20?ae.classList.add("scrolled"):ae.classList.remove("scrolled"))}window.addEventListener("scroll",Fe,{passive:!0});Fe();function Ke(e){!R||!_||(R.setAttribute("aria-expanded",e?"true":"false"),_.classList.toggle("open",e),document.body.style.overflow=e?"hidden":"")}R==null||R.addEventListener("click",()=>{const e=R.getAttribute("aria-expanded")==="false";Ke(e)});_==null||_.querySelectorAll("a").forEach(e=>{e.addEventListener("click",()=>Ke(!1))});document.querySelectorAll(".js-nav").forEach(e=>{var a;const t=(a=e.getAttribute("href"))==null?void 0:a.split("/").pop();(t===oe||oe===""&&t==="index.html"||oe==="index.html"&&t==="index.html")&&e.setAttribute("aria-current","page")});if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)$e.forEach(e=>e.classList.add("in"));else{const e=new IntersectionObserver(t=>{t.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),e.unobserve(a.target))})},{threshold:.1,rootMargin:"0px 0px -40px 0px"});$e.forEach(t=>e.observe(t))}let b=null,A=0;function ft(){var e,t,a;b||(b=document.createElement("div"),b.className="lightbox",b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","Galeria ampliada"),b.innerHTML=`
    <button class="lightbox-btn lightbox-close" aria-label="Fechar galeria">✕</button>
    <button class="lightbox-btn lightbox-prev" aria-label="Foto anterior">‹</button>
    <img src="" alt="" loading="eager" />
    <button class="lightbox-btn lightbox-next" aria-label="Próxima foto">›</button>
  `,document.body.appendChild(b),(e=b.querySelector(".lightbox-close"))==null||e.addEventListener("click",ne),(t=b.querySelector(".lightbox-prev"))==null||t.addEventListener("click",()=>P(A-1)),(a=b.querySelector(".lightbox-next"))==null||a.addEventListener("click",()=>P(A+1)),b.addEventListener("click",n=>{n.target===b&&ne()}))}function P(e){if(!b||C.length===0)return;A=(e+C.length)%C.length;const t=C[A].getAttribute("data-full")||C[A].getAttribute("src")||"",a=C[A].getAttribute("alt")||"",n=b.querySelector("img");n&&(n.src=t,n.alt=a),b.classList.add("active"),document.body.style.overflow="hidden"}function ne(){b==null||b.classList.remove("active"),document.body.style.overflow=""}C.length&&(ft(),C.forEach((e,t)=>{e.addEventListener("click",()=>P(t)),e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.addEventListener("keydown",a=>{const n=a.key;(n==="Enter"||n===" ")&&P(t)})}),document.addEventListener("keydown",e=>{if(!(b!=null&&b.classList.contains("active")))return;const t=e.key;t==="Escape"&&ne(),t==="ArrowRight"&&P(A+1),t==="ArrowLeft"&&P(A-1)}));F();je();Me();Oe();dt();M();et().then(e=>{e.source==="supabase"&&(F(),je(),Me(),Oe())});export{Le as D,S as a,X as b,J as c,Ne as d,Ee as e,bt as f,Y as g,q as h,se as i,Xe as j,ht as k,et as l,re as m,Ze as n,ie as o,xe as p,Ge as q,Ye as r,Qe as s,yt as t,Q as u,Je as v,vt as w,M as x};
