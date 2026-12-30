import{l as pe,r as me,u as j,a as L,v as N,w as ue,x as fe,i as M,o as ee,g as ae}from"./main-L3d9rWWO.js";let $="all",te="",oe=!1;function l(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function R(e,t="cat"){return`${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||t}-${Math.random().toString(36).slice(2,5)}`}function B(e){const t=e.trim();return t?t.startsWith("http")||t.startsWith("/")||t.startsWith("data:image/")?t:`/imagens/${t}`:"/imagens/logo.jpeg"}function X(e){const t=e.replace(/\D/g,"");if(!t)return"";const n=parseInt(t,10);return Number.isFinite(n)?(n/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):""}function ye(e,t=900,n=.82){return new Promise((m,o)=>{const r=new FileReader;r.onerror=()=>o(new Error("Erro ao ler imagem.")),r.onload=()=>{const s=new Image;s.onerror=()=>o(new Error("Imagem inválida.")),s.onload=()=>{const i=s.width>t?t/s.width:1,u=document.createElement("canvas");u.width=Math.max(1,Math.round(s.width*i)),u.height=Math.max(1,Math.round(s.height*i));const y=u.getContext("2d");if(!y){m(String(r.result));return}y.drawImage(s,0,0,u.width,u.height),m(u.toDataURL("image/jpeg",n))},s.src=String(r.result)},r.readAsDataURL(e)})}function be(){var e,t;return((t=(e=document.getElementById("wa-number"))==null?void 0:e.textContent)==null?void 0:t.trim())||"351911067110"}function ge(e){const t=`Olá, Tete Cake's! Gostaria de encomendar: ${e}.`;return`https://wa.me/${be()}?text=${encodeURIComponent(t)}`}function C(e,t){var m;if(e.categoryId)return e.categoryId;const n=t.find(o=>o.name.toLowerCase()===(e.category||"").toLowerCase());return(n==null?void 0:n.id)||((m=t[0])==null?void 0:m.id)||"doces"}function z(e){let t=document.getElementById("comidas-toast");t||(t=document.createElement("div"),t.id="comidas-toast",t.style.cssText="position:fixed;top:84px;right:20px;z-index:10001;background:#3d2518;color:#fff8f0;padding:10px 16px;border-radius:12px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,0.22);transition:opacity 0.2s;",document.body.appendChild(t)),t.textContent=e,t.style.opacity="1",window.setTimeout(()=>{t&&(t.style.opacity="0")},2400)}function A(){if(document.getElementById("comidas-modal-styles"))return;const e=document.createElement("style");e.id="comidas-modal-styles",e.textContent=`
    .cm-overlay {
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
    .cm-box {
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      background: #fff8f0;
      color: #3d2518;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      display: grid;
      gap: 12px;
    }
    .cm-box input,
    .cm-box textarea,
    .cm-box select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(90, 58, 40, 0.24);
      font-family: inherit;
      font-size: 0.96rem;
      background: #fff;
    }
    .cm-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 999px;
      border: 1.5px solid rgba(90, 58, 40, 0.2);
      background: #fff;
      color: #3d2518;
      font-weight: 600;
      font-size: 0.96rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .cm-chip:hover {
      border-color: #d65d7a;
    }
    .cm-chip.active {
      background: #3d2518;
      color: #fff8f0;
      border-color: #3d2518;
    }
    .cm-chip.hidden-cat {
      opacity: 0.65;
      border-style: dashed;
    }
    .cm-chip-add {
      background: rgba(214, 93, 122, 0.12);
      color: #9e2f4b;
      border: 1.5px dashed #d65d7a;
    }
  `,document.head.appendChild(e)}function Y(e){var n,m;A();const t=document.createElement("div");t.className="cm-overlay",t.innerHTML=`
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${e?"Editar categoria":"Nova categoria"}">
      <h2 style="margin: 0; font-size: 1.25rem;">${e?"Editar categoria":"Criar nova categoria"}</h2>
      <p style="margin: 0; font-size: 0.9rem; opacity: 0.78;">Exemplos: Doces, Salgados, Prato feito, Bebidas, Kits...</p>
      <form id="cm-cat-form" style="display: grid; gap: 12px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome da categoria</strong>
          <input type="text" id="cmc-name" required value="${l((e==null?void 0:e.name)||"")}" placeholder="Ex.: Salgados" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição curta (opcional)</strong>
          <textarea id="cmc-desc" rows="2" placeholder="Ex.: Salgados artesanais para festas e lanches.">${l((e==null?void 0:e.description)||"")}</textarea>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.92rem;">
          <input type="checkbox" id="cmc-visible" ${(e==null?void 0:e.visible)!==!1?"checked":""} style="width: auto;" />
          <span>Visível no site para os clientes</span>
        </label>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 4px;">
          <button type="button" id="cmc-cancel" class="btn btn-secondary" style="padding: 8px 14px;">Cancelar</button>
          <button type="submit" class="btn btn-primary" style="padding: 8px 16px;">${e?"Salvar categoria":"Criar categoria"}</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(t),(n=t.querySelector("#cmc-cancel"))==null||n.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()}),(m=t.querySelector("#cm-cat-form"))==null||m.addEventListener("submit",o=>{var y,b,f;o.preventDefault();const r=(((y=t.querySelector("#cmc-name"))==null?void 0:y.value)||"").trim(),s=(((b=t.querySelector("#cmc-desc"))==null?void 0:b.value)||"").trim(),i=!!((f=t.querySelector("#cmc-visible"))!=null&&f.checked);if(!r)return;const u=j();if(e)N(u.map(v=>v.id===e.id?{...v,name:r,description:s,visible:i}:v)),z("Categoria atualizada!");else{const v=R(r,"cat");N([...u,{id:v,name:r,description:s,visible:i}]),$=v,z(`Categoria "${r}" criada!`)}t.remove(),g()})}function Z(e,t){var a,d,p,E;A();const n=j(),m=e?C(e,n):t&&t!=="all"?t:((a=n[0])==null?void 0:a.id)||"doces",o=document.createElement("div");o.className="cm-overlay",o.innerHTML=`
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${e?"Editar item":"Adicionar item"}">
      <h2 style="margin: 0; font-size: 1.25rem;">${e?"Editar item":"Adicionar novo item"}</h2>
      <form id="cm-item-form" style="display: grid; gap: 10px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Categoria</strong>
          <select id="cmi-cat">
            ${n.map(c=>`<option value="${l(c.id)}" ${c.id===m?"selected":""}>${l(c.name)}${c.visible?"":" (Oculta)"}</option>`).join("")}
          </select>
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome / Título</strong>
          <input type="text" id="cmi-name" required value="${l((e==null?void 0:e.name)||"")}" placeholder="Ex.: Coxinha de Frango" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição</strong>
          <textarea id="cmi-desc" rows="3" placeholder="Descreva o sabor, recheio ou tamanho...">${l((e==null?void 0:e.description)||"")}</textarea>
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Preço (R$)</strong>
            <input type="text" id="cmi-price" inputmode="numeric" value="${e!=null&&e.price&&e.price!=="Sob consulta"?l(e.price):""}" placeholder="R$ 0,00" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Quantidade disponível</strong>
            <input type="number" id="cmi-stock" min="0" value="${typeof(e==null?void 0:e.stock)=="number"?e.stock:""}" placeholder="Ex.: 10" />
          </label>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: -2px;">
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.9rem; cursor: pointer;">
            <input type="checkbox" id="cmi-price-consult" ${(e==null?void 0:e.price)==="Sob consulta"?"checked":""} style="width: auto;" />
            <span><strong>Valor sob consulta</strong></span>
          </label>
          <label style="display: flex; align-items: center; gap: 6px; font-size: 0.9rem; cursor: pointer;">
            <input type="checkbox" id="cmi-only-order" ${e&&typeof e.stock!="number"&&!e.prontaEntrega?"checked":""} style="width: auto;" />
            <span><strong>Apenas sob encomenda</strong></span>
          </label>
        </div>
        <div style="display: grid; gap: 6px; font-size: 0.9rem;">
          <strong>Foto</strong>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <img id="cmi-preview" src="${B((e==null?void 0:e.image)||"")}" alt="Prévia" style="width: 72px; height: 54px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(90,58,40,0.2); background: #fff;" />
            <label style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; background: #3d2518; color: #fff; font-weight: 600; font-size: 0.85rem; cursor: pointer;">
              Escolher ficheiro do computador
              <input type="file" id="cmi-file" accept="image/*" style="display: none;" />
            </label>
          </div>
          <input type="text" id="cmi-image" value="${l(e!=null&&e.image&&!e.image.startsWith("data:")?e.image:"")}" placeholder="Ou cole um link/caminho (opcional)" />
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Serve quantas pessoas (opcional)</strong>
            <input type="text" id="cmi-serves" value="${l((e==null?void 0:e.serves)||"")}" placeholder="Ex.: 4 a 6 pessoas" />
          </label>
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Prazo mínimo (dias)</strong>
            <input type="number" id="cmi-notice" min="0" value="${typeof(e==null?void 0:e.minNoticeDays)=="number"?e.minNoticeDays:""}" placeholder="Ex.: 2 dias" />
          </label>
        </div>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="cmi-pronta" ${e!=null&&e.prontaEntrega?"checked":""} style="width: auto;" />
          <span>Disponível para <strong>entrega / pronta entrega</strong></span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 0.92rem; cursor: pointer;">
          <input type="checkbox" id="cmi-active" ${(e==null?void 0:e.active)!==!1?"checked":""} style="width: auto;" />
          <span><strong>Visível no site</strong> para os clientes</span>
        </label>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 4px;">
          <button type="button" id="cmi-cancel" class="btn btn-secondary" style="padding: 8px 14px;">Cancelar</button>
          <button type="submit" class="btn btn-whatsapp" style="padding: 8px 16px;">${e?"Salvar item":"Adicionar item"}</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(o);const r=o.querySelector("#cmi-price"),s=o.querySelector("#cmi-price-consult");r&&(r.value&&(r.value=X(r.value)),r.addEventListener("input",()=>{r.value=X(r.value)}));const i=()=>{const c=!!(s!=null&&s.checked);r&&(r.disabled=c,c&&(r.value=""))};s==null||s.addEventListener("change",i),i();const u=o.querySelector("#cmi-stock"),y=o.querySelector("#cmi-notice"),b=o.querySelector("#cmi-only-order"),f=o.querySelector("#cmi-pronta"),v=()=>{const c=!!(f!=null&&f.checked);y&&(y.disabled=c,c&&(y.value=""))},D=()=>{const c=!!(b!=null&&b.checked);u&&(u.disabled=c,c&&(u.value="")),c&&f&&(f.checked=!1),v()};b==null||b.addEventListener("change",D),f==null||f.addEventListener("change",()=>{f.checked&&b&&(b.checked=!1,u&&(u.disabled=!1)),v()}),D();let q=(d=e==null?void 0:e.image)!=null&&d.startsWith("data:image/")?e.image:null;const k=o.querySelector("#cmi-preview"),S=o.querySelector("#cmi-file"),h=o.querySelector("#cmi-image");S==null||S.addEventListener("change",async()=>{var w;const c=(w=S.files)==null?void 0:w[0];if(c)try{const x=await ye(c);q=x,k&&(k.src=x),h&&(h.value="")}catch{alert("Não foi possível carregar essa imagem.")}}),h==null||h.addEventListener("input",()=>{const c=h.value.trim();c&&(q=null,k&&(k.src=B(c)))}),(p=o.querySelector("#cmi-cancel"))==null||p.addEventListener("click",()=>o.remove()),o.addEventListener("click",c=>{c.target===o&&o.remove()}),(E=o.querySelector("#cm-item-form"))==null||E.addEventListener("submit",async c=>{var Q,G,K,_,J;c.preventDefault();const w=((Q=o.querySelector("#cmi-cat"))==null?void 0:Q.value)||m,x=n.find(I=>I.id===w),T=(((G=o.querySelector("#cmi-name"))==null?void 0:G.value)||"").trim(),re=(((K=o.querySelector("#cmi-desc"))==null?void 0:K.value)||"").trim(),ne=s!=null&&s.checked?"Sob consulta":((r==null?void 0:r.value)||"").trim(),H=!!(b!=null&&b.checked),P=((u==null?void 0:u.value)||"").trim(),ce=!H&&P!==""?Math.max(0,parseInt(P,10)||0):void 0,de=q||B((h==null?void 0:h.value)||(e==null?void 0:e.image)||""),le=(((_=o.querySelector("#cmi-serves"))==null?void 0:_.value)||"").trim(),F=!H&&!!(f!=null&&f.checked),O=((y==null?void 0:y.value)||"").trim(),se=!F&&O!==""?Math.max(0,parseInt(O,10)||0):void 0,ie=!!((J=o.querySelector("#cmi-active"))!=null&&J.checked),U={...e||{},id:(e==null?void 0:e.id)||R(T,"item"),categoryId:w,category:(x==null?void 0:x.name)||(e==null?void 0:e.category)||"Comida",name:T||"Novo item",description:re,price:ne,stock:ce,image:de,serves:le,prontaEntrega:F,minNoticeDays:se,active:ie},V=L(),W=e?V.map(I=>I.id===e.id?U:I):[...V,U];M(W),o.remove(),g(),z(e?"Item atualizado!":"Item adicionado!"),await ee({catalog:W},ae())})}function g(){var D,q,k,S,h;const e=document.getElementById("comidas-categories-bar"),t=document.getElementById("comidas-active-header"),n=document.getElementById("comidas-grid");if(!e||!n)return;A();const m=me(),o=j(),r=m?o:o.filter(a=>a.visible),s=L();$!=="all"&&!r.some(a=>a.id===$)&&($="all"),e.innerHTML=[`<button type="button" class="cm-chip ${$==="all"?"active":""}" data-cat="all">Todas</button>`,...r.map(a=>{const d=s.filter(p=>C(p,o)===a.id&&(m||p.active!==!1)).length;return`<button type="button" class="cm-chip ${$===a.id?"active":""} ${a.visible?"":"hidden-cat"}" data-cat="${l(a.id)}">${l(a.name)} <span style="opacity:0.7;font-size:0.85em;">(${d})</span>${a.visible?"":" · Oculta"}</button>`}),m?'<button type="button" class="cm-chip cm-chip-add" id="cm-new-cat">+ Nova categoria</button>':""].join(""),e.querySelectorAll("button[data-cat]").forEach(a=>{a.addEventListener("click",()=>{$=a.dataset.cat||"all",g()})}),(D=e.querySelector("#cm-new-cat"))==null||D.addEventListener("click",()=>Y());const i=r.find(a=>a.id===$);t&&(i?(t.innerHTML=`
        <h2 style="margin-bottom: 6px;">${l(i.name)}</h2>
        ${i.description?`<p style="color: var(--cacau-30); max-width: 60ch; margin: 0 auto;">${l(i.description)}</p>`:""}
        ${m?`
          <div style="display: flex; justify-content: center; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary" id="cm-edit-cat" style="padding: 6px 12px; font-size: 0.85rem;">Editar categoria</button>
            <button type="button" class="btn btn-secondary" id="cm-toggle-cat" style="padding: 6px 12px; font-size: 0.85rem;">${i.visible?"Ocultar categoria":"Mostrar categoria"}</button>
            <button type="button" class="btn" id="cm-del-cat" style="padding: 6px 12px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Excluir</button>
          </div>
        `:""}
      `,(q=t.querySelector("#cm-edit-cat"))==null||q.addEventListener("click",()=>Y(i)),(k=t.querySelector("#cm-toggle-cat"))==null||k.addEventListener("click",()=>{N(o.map(a=>a.id===i.id?{...a,visible:!a.visible}:a)),g(),z(i.visible?"Categoria ocultada.":"Categoria visível no site!")}),(S=t.querySelector("#cm-del-cat"))==null||S.addEventListener("click",()=>{confirm(`Excluir a categoria "${i.name}"? Os itens continuarão salvos.`)&&(N(o.filter(a=>a.id!==i.id)),$="all",g(),z("Categoria excluída."))})):t.innerHTML="");const u=new Set(r.map(a=>a.id)),y=te.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim(),f=s.filter(a=>{if(!m&&a.active===!1)return!1;const d=C(a,o);return!(!m&&!u.has(d)||$!=="all"&&d!==$||oe&&!a.prontaEntrega||y&&!`${a.name} ${a.description} ${a.category}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(y))}).sort((a,d)=>Number(d.prontaEntrega)-Number(a.prontaEntrega)).map(a=>{var w;const d=typeof a.stock=="number",p=!!(d&&a.stock===0),E=a.active===!1,c=((w=o.find(x=>x.id===C(a,o)))==null?void 0:w.name)||a.category;return`
        <article class="card" style="${E?"opacity: 0.6; border: 1.5px dashed rgba(90,58,40,0.35);":""}">
          <div class="card-media">
            <img src="${l(a.image)}" alt="${l(a.name)}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
          </div>
          <div class="card-body">
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
              <span class="badge">${l(c)}</span>
              ${a.prontaEntrega&&!p?'<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>':""}
              ${p?'<span class="badge" style="background: var(--cacau-30); color: #fff;">Esgotado</span>':""}
              ${E?'<span class="badge" style="background: #5a3a28; color: #fff;">Oculto</span>':""}
            </div>
            <h3 class="card-title">${l(a.name)}</h3>
            <p>${l(a.description)}</p>
            ${a.price?`<p style="font-size: 1.1rem;"><strong>${l(a.price)}</strong></p>`:""}
            <p style="font-size: 0.92rem;">
              <strong>${a.prontaEntrega&&!p?"Disponível para entrega":"Sob encomenda"}</strong>
              ${!a.prontaEntrega&&typeof a.minNoticeDays=="number"&&a.minNoticeDays>0?` · Mín. ${a.minNoticeDays} dia${a.minNoticeDays===1?"":"s"} de antecedência`:""}
              ${d?` · ${p?"0 disp.":`${a.stock} disp.`}`:""}
              ${a.serves?` · Serve ${l(a.serves)}`:""}
            </p>
            <div class="card-actions">
              <a href="/doce?id=${encodeURIComponent(a.id)}" class="btn btn-secondary">Ver detalhes</a>
              ${p?`<a href="${ge(a.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>`:`<button type="button" class="btn btn-primary js-cm-add-cart" data-id="${l(a.id)}">+ Carrinho</button>`}
            </div>
            ${m?`
              <div style="display: flex; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(90,58,40,0.2);">
                <button type="button" class="btn btn-secondary js-cm-edit" data-id="${l(a.id)}" style="flex: 1; padding: 6px 8px; font-size: 0.82rem;">Editar</button>
                <button type="button" class="btn btn-secondary js-cm-dup" data-id="${l(a.id)}" style="padding: 6px 8px; font-size: 0.82rem;">Duplicar</button>
                <button type="button" class="btn js-cm-del" data-id="${l(a.id)}" style="padding: 6px 8px; font-size: 0.82rem; background: var(--cacau-30); color: #fff;">Remover</button>
              </div>
            `:""}
          </div>
        </article>
      `}).join(""),v=m?`
      <button type="button" id="cm-add-item-card" class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 360px; border: 2px dashed rgba(214,93,122,0.65); background: rgba(255,248,240,0.75); cursor: pointer; gap: 10px; color: #3d2518; font-family: inherit;">
        <span style="width: 64px; height: 64px; border-radius: 999px; background: #d65d7a; color: #fff; font-size: 2.2rem; display: inline-flex; align-items: center; justify-content: center;">+</span>
        <strong style="font-size: 1.1rem;">Adicionar item</strong>
        <span style="font-size: 0.9rem; opacity: 0.75; text-align: center; padding: 0 16px;">${i?`Em "${l(i.name)}"`:"Escolha a categoria, foto, preço e estoque"}</span>
      </button>
    `:"";if(!f&&!v){n.innerHTML='<p class="text-center" style="grid-column: 1 / -1;">Nenhum item disponível nesta categoria no momento.</p>';return}n.innerHTML=f+v,(h=n.querySelector("#cm-add-item-card"))==null||h.addEventListener("click",()=>Z(void 0,$)),n.querySelectorAll(".js-cm-add-cart").forEach(a=>{a.addEventListener("click",()=>{const d=L().find(p=>p.id===a.dataset.id);d&&ue(d)})}),fe(),n.querySelectorAll(".js-cm-edit").forEach(a=>{a.addEventListener("click",()=>{const d=L().find(p=>p.id===a.dataset.id);d&&Z(d)})}),n.querySelectorAll(".js-cm-dup").forEach(a=>{a.addEventListener("click",()=>{const d=L().find(c=>c.id===a.dataset.id);if(!d)return;const p={...d,id:R(d.name,"item"),name:`${d.name} (cópia)`},E=[...L(),p];M(E),g(),z("Item duplicado!")})}),n.querySelectorAll(".js-cm-del").forEach(a=>{a.addEventListener("click",async()=>{const d=a.dataset.id;if(!d||!confirm("Remover este item?"))return;const p=L().filter(E=>E.id!==d);M(p),g(),z("Item removido!"),await ee({catalog:p},ae())})})}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("comidas-search");e==null||e.addEventListener("input",()=>{te=e.value,g()});const t=document.getElementById("comidas-only-pronta");t==null||t.addEventListener("change",()=>{oe=t.checked,g()}),g(),pe().then(n=>{n.source==="supabase"&&g()}),window.addEventListener("tetecakes:inline-unlocked",()=>g()),window.addEventListener("tetecakes:doces-rendered",()=>g())});
