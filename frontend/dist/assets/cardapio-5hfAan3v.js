import{l as fe,r as ye,u as Q,a as k,v as R,w as ge,x as ie,i as P,o as W,g as G}from"./main-BgXBFem7.js";let E="all",B="",le=!1,I="table",z="all";function c(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function H(e,o="cat"){return`${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||o}-${Math.random().toString(36).slice(2,5)}`}function V(e){const o=e.trim();return o?o.startsWith("http")||o.startsWith("/")||o.startsWith("data:image/")?o:`/imagens/${o}`:"/imagens/logo.jpeg"}function se(e){const o=e.replace(/\D/g,"");if(!o)return"";const l=parseInt(o,10);return Number.isFinite(l)?(l/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):""}function ve(e,o=900,l=.82){return new Promise((y,s)=>{const d=new FileReader;d.onerror=()=>s(new Error("Erro ao ler imagem.")),d.onload=()=>{const m=new Image;m.onerror=()=>s(new Error("Imagem inválida.")),m.onload=()=>{const f=m.width>o?o/m.width:1,u=document.createElement("canvas");u.width=Math.max(1,Math.round(m.width*f)),u.height=Math.max(1,Math.round(m.height*f));const w=u.getContext("2d");if(!w){y(String(d.result));return}w.drawImage(m,0,0,u.width,u.height),y(u.toDataURL("image/jpeg",l))},m.src=String(d.result)},d.readAsDataURL(e)})}function he(){var e,o;return((o=(e=document.getElementById("wa-number"))==null?void 0:e.textContent)==null?void 0:o.trim())||"351911067110"}function $e(e){const o=`Olá, Tete Cake's! Gostaria de encomendar: ${e}.`;return`https://wa.me/${he()}?text=${encodeURIComponent(o)}`}function M(e,o){var y;if(e.categoryId)return e.categoryId;const l=o.find(s=>s.name.toLowerCase()===(e.category||"").toLowerCase());return(l==null?void 0:l.id)||((y=o[0])==null?void 0:y.id)||"doces"}function A(e){let o=document.getElementById("comidas-toast");o||(o=document.createElement("div"),o.id="comidas-toast",o.style.cssText="position:fixed;top:84px;right:20px;z-index:10001;background:#3d2518;color:#fff8f0;padding:10px 16px;border-radius:12px;font-weight:600;box-shadow:0 10px 24px rgba(0,0,0,0.22);transition:opacity 0.2s;",document.body.appendChild(o)),o.textContent=e,o.style.opacity="1",window.setTimeout(()=>{o&&(o.style.opacity="0")},2400)}function K(){if(document.getElementById("comidas-modal-styles"))return;const e=document.createElement("style");e.id="comidas-modal-styles",e.textContent=`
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
  `,document.head.appendChild(e)}function U(e){var l,y;K();const o=document.createElement("div");o.className="cm-overlay",o.innerHTML=`
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${e?"Editar categoria":"Nova categoria"}">
      <h2 style="margin: 0; font-size: 1.25rem;">${e?"Editar categoria":"Criar nova categoria"}</h2>
      <p style="margin: 0; font-size: 0.9rem; opacity: 0.78;">Exemplos: Doces, Salgados, Prato feito, Bebidas, Kits...</p>
      <form id="cm-cat-form" style="display: grid; gap: 12px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome da categoria</strong>
          <input type="text" id="cmc-name" required value="${c((e==null?void 0:e.name)||"")}" placeholder="Ex.: Salgados" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição curta (opcional)</strong>
          <textarea id="cmc-desc" rows="2" placeholder="Ex.: Salgados artesanais para festas e lanches.">${c((e==null?void 0:e.description)||"")}</textarea>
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
  `,document.body.appendChild(o),(l=o.querySelector("#cmc-cancel"))==null||l.addEventListener("click",()=>o.remove()),o.addEventListener("click",s=>{s.target===o&&o.remove()}),(y=o.querySelector("#cm-cat-form"))==null||y.addEventListener("submit",s=>{var w,v,$;s.preventDefault();const d=(((w=o.querySelector("#cmc-name"))==null?void 0:w.value)||"").trim(),m=(((v=o.querySelector("#cmc-desc"))==null?void 0:v.value)||"").trim(),f=!!(($=o.querySelector("#cmc-visible"))!=null&&$.checked);if(!d)return;const u=Q();if(e)R(u.map(x=>x.id===e.id?{...x,name:d,description:m,visible:f}:x)),A("Categoria atualizada!");else{const x=H(d,"cat");R([...u,{id:x,name:d,description:m,visible:f}]),E=x,A(`Categoria "${d}" criada!`)}o.remove(),h()})}function F(e,o){var b,q,D,a;K();const l=Q(),y=e?M(e,l):o&&o!=="all"?o:((b=l[0])==null?void 0:b.id)||"doces",s=document.createElement("div");s.className="cm-overlay",s.innerHTML=`
    <div class="cm-box" role="dialog" aria-modal="true" aria-label="${e?"Editar item":"Adicionar item"}">
      <h2 style="margin: 0; font-size: 1.25rem;">${e?"Editar item":"Adicionar novo item"}</h2>
      <form id="cm-item-form" style="display: grid; gap: 10px;">
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Categoria</strong>
          <select id="cmi-cat">
            ${l.map(n=>`<option value="${c(n.id)}" ${n.id===y?"selected":""}>${c(n.name)}${n.visible?"":" (Oculta)"}</option>`).join("")}
          </select>
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Nome / Título</strong>
          <input type="text" id="cmi-name" required value="${c((e==null?void 0:e.name)||"")}" placeholder="Ex.: Coxinha de Frango" />
        </label>
        <label style="display: grid; gap: 4px; font-size: 0.9rem;">
          <strong>Descrição</strong>
          <textarea id="cmi-desc" rows="3" placeholder="Descreva o sabor, recheio ou tamanho...">${c((e==null?void 0:e.description)||"")}</textarea>
        </label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Preço (R$)</strong>
            <input type="text" id="cmi-price" inputmode="numeric" value="${e!=null&&e.price&&e.price!=="Sob consulta"?c(e.price):""}" placeholder="R$ 0,00" />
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
            <img id="cmi-preview" src="${V((e==null?void 0:e.image)||"")}" alt="Prévia" style="width: 72px; height: 54px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(90,58,40,0.2); background: #fff;" />
            <label style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; background: #3d2518; color: #fff; font-weight: 600; font-size: 0.85rem; cursor: pointer;">
              Escolher ficheiro do computador
              <input type="file" id="cmi-file" accept="image/*" style="display: none;" />
            </label>
          </div>
          <input type="text" id="cmi-image" value="${c(e!=null&&e.image&&!e.image.startsWith("data:")?e.image:"")}" placeholder="Ou cole um link/caminho (opcional)" />
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <label style="display: grid; gap: 4px; font-size: 0.9rem;">
            <strong>Serve quantas pessoas (opcional)</strong>
            <input type="text" id="cmi-serves" value="${c((e==null?void 0:e.serves)||"")}" placeholder="Ex.: 4 a 6 pessoas" />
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
  `,document.body.appendChild(s);const d=s.querySelector("#cmi-price"),m=s.querySelector("#cmi-price-consult");d&&(d.value&&(d.value=se(d.value)),d.addEventListener("input",()=>{d.value=se(d.value)}));const f=()=>{const n=!!(m!=null&&m.checked);d&&(d.disabled=n,n&&(d.value=""))};m==null||m.addEventListener("change",f),f();const u=s.querySelector("#cmi-stock"),w=s.querySelector("#cmi-notice"),v=s.querySelector("#cmi-only-order"),$=s.querySelector("#cmi-pronta"),x=()=>{const n=!!($!=null&&$.checked);w&&(w.disabled=n,n&&(w.value=""))},L=()=>{const n=!!(v!=null&&v.checked);u&&(u.disabled=n,n&&(u.value="")),n&&$&&($.checked=!1),x()};v==null||v.addEventListener("change",L),$==null||$.addEventListener("change",()=>{$.checked&&v&&(v.checked=!1,u&&(u.disabled=!1)),x()}),L();let t=(q=e==null?void 0:e.image)!=null&&q.startsWith("data:image/")?e.image:null;const i=s.querySelector("#cmi-preview"),p=s.querySelector("#cmi-file"),r=s.querySelector("#cmi-image");p==null||p.addEventListener("change",async()=>{var g;const n=(g=p.files)==null?void 0:g[0];if(n)try{const S=await ve(n);t=S,i&&(i.src=S),r&&(r.value="")}catch{alert("Não foi possível carregar essa imagem.")}}),r==null||r.addEventListener("input",()=>{const n=r.value.trim();n&&(t=null,i&&(i.src=V(n)))}),(D=s.querySelector("#cmi-cancel"))==null||D.addEventListener("click",()=>s.remove()),s.addEventListener("click",n=>{n.target===s&&s.remove()}),(a=s.querySelector("#cm-item-form"))==null||a.addEventListener("submit",async n=>{var ae,oe,re,ne,ce;n.preventDefault();const g=((ae=s.querySelector("#cmi-cat"))==null?void 0:ae.value)||y,S=l.find(j=>j.id===g),N=(((oe=s.querySelector("#cmi-name"))==null?void 0:oe.value)||"").trim(),T=(((re=s.querySelector("#cmi-desc"))==null?void 0:re.value)||"").trim(),O=m!=null&&m.checked?"Sob consulta":((d==null?void 0:d.value)||"").trim(),_=!!(v!=null&&v.checked),J=((u==null?void 0:u.value)||"").trim(),de=!_&&J!==""?Math.max(0,parseInt(J,10)||0):void 0,pe=t||V((r==null?void 0:r.value)||(e==null?void 0:e.image)||""),ue=(((ne=s.querySelector("#cmi-serves"))==null?void 0:ne.value)||"").trim(),X=!_&&!!($!=null&&$.checked),Y=((w==null?void 0:w.value)||"").trim(),me=!X&&Y!==""?Math.max(0,parseInt(Y,10)||0):void 0,be=!!((ce=s.querySelector("#cmi-active"))!=null&&ce.checked),Z={...e||{},id:(e==null?void 0:e.id)||H(N,"item"),categoryId:g,category:(S==null?void 0:S.name)||(e==null?void 0:e.category)||"Comida",name:N||"Novo item",description:T,price:O,stock:de,image:pe,serves:ue,prontaEntrega:X,minNoticeDays:me,active:be},ee=k(),te=e?ee.map(j=>j.id===e.id?Z:j):[...ee,Z];P(te),s.remove(),h(),A(e?"Item atualizado!":"Item adicionado!"),await W({catalog:te},G())})}async function C(e,o){P(e),h(),A(o),await W({catalog:e},G())}function Ee(e,o,l){var v,$,x,L;const y=o.filter(t=>t.active!==!1).length,s=o.filter(t=>t.active===!1).length,d=o.filter(t=>!!t.prontaEntrega).length,m=B.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim(),f=o.filter(t=>{const i=M(t,l);return!(E!=="all"&&i!==E||z==="active"&&t.active===!1||z==="inactive"&&t.active!==!1||z==="pronta"&&!t.prontaEntrega||m&&!`${t.name} ${t.description} ${t.category}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(m))});e.className="",e.innerHTML=`
    <div class="bo-card">
      <div class="bo-tabs" role="tablist">
        <button type="button" class="bo-tab ${z==="all"?"active":""}" data-bo-tab="all">
          Todos <span class="bo-tab-count">${o.length}</span>
        </button>
        <button type="button" class="bo-tab ${z==="active"?"active":""}" data-bo-tab="active">
          Ativos <span class="bo-tab-count green">${y}</span>
        </button>
        <button type="button" class="bo-tab ${z==="inactive"?"active":""}" data-bo-tab="inactive">
          Inativos <span class="bo-tab-count">${s}</span>
        </button>
        <button type="button" class="bo-tab ${z==="pronta"?"active":""}" data-bo-tab="pronta">
          Pronta entrega <span class="bo-tab-count pink">${d}</span>
        </button>
      </div>

      <div class="bo-toolbar">
        <div class="bo-toolbar-left">
          <input type="search" id="bo-search-input" class="bo-input" placeholder="Buscar por nome ou descrição..." value="${c(B)}" />
          <select id="bo-cat-select" class="bo-select" aria-label="Filtrar categoria">
            <option value="all" ${E==="all"?"selected":""}>Todas as categorias</option>
            ${l.map(t=>`<option value="${c(t.id)}" ${E===t.id?"selected":""}>${c(t.name)}${t.visible?"":" (Oculta)"}</option>`).join("")}
          </select>
        </div>
        <div class="bo-toolbar-right">
          <button type="button" class="btn btn-secondary" id="bo-view-grid" style="padding: 8px 12px; font-size: 0.85rem;">Ver como cliente</button>
          <button type="button" class="btn btn-secondary" id="bo-new-cat" style="padding: 8px 12px; font-size: 0.85rem;">+ Categoria</button>
          <button type="button" class="btn btn-primary" id="bo-new-item" style="padding: 8px 14px; font-size: 0.85rem;">+ Adicionar item</button>
        </div>
      </div>

      <div class="bo-table-wrap">
        <table class="bo-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Entrega</th>
              <th>Estoque</th>
              <th style="text-align: right;">Ações</th>
            </tr>
          </thead>
          <tbody>
            ${f.length===0?`
              <tr>
                <td colspan="7" style="text-align: center; padding: 36px 16px; color: #7c6457;">
                  Nenhum item encontrado com esses filtros.
                </td>
              </tr>
            `:f.map(t=>{var q;const i=t.active!==!1,p=typeof t.stock=="number",r=p?t.stock:0,b=((q=l.find(D=>D.id===M(t,l)))==null?void 0:q.name)||t.category;return`
                <tr class="${i?"":"bo-row-inactive"}" data-id="${c(t.id)}">
                  <td>
                    <div class="bo-item-cell">
                      <img class="bo-item-thumb" src="${c(t.image)}" alt="" onerror="this.src='/imagens/logo.jpeg'" />
                      <div>
                        <div class="bo-item-name">${c(t.name)}</div>
                        <div class="bo-item-desc" title="${c(t.description)}">${c(t.description||"Sem descrição")}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="badge">${c(b)}</span></td>
                  <td><strong>${t.price?c(t.price):"Sob consulta"}</strong></td>
                  <td>
                    <button type="button" class="bo-switch ${i?"on":""}" data-bo-toggle-active="${c(t.id)}" aria-label="Alternar ativo/inativo">
                      <span class="bo-switch-track"><span class="bo-switch-thumb"></span></span>
                      <span class="bo-switch-label">${i?"Ativo":"Inativo"}</span>
                    </button>
                  </td>
                  <td>
                    <button type="button" class="bo-pill-btn ${t.prontaEntrega?"bo-pill-pronta":"bo-pill-encomenda"}" data-bo-toggle-pronta="${c(t.id)}" title="Clique para alternar">
                      ${t.prontaEntrega?"Pronta entrega":"Sob encomenda"}
                    </button>
                    ${!t.prontaEntrega&&typeof t.minNoticeDays=="number"&&t.minNoticeDays>0?`<div style="font-size:0.74rem;color:#7c6457;margin-top:3px;">Mín. ${t.minNoticeDays} dia(s)</div>`:""}
                  </td>
                  <td>
                    ${p?`
                      <div class="bo-stepper ${r===0?"zero":""}">
                        <button type="button" data-bo-stock-dec="${c(t.id)}" aria-label="Diminuir estoque">−</button>
                        <span>${r}</span>
                        <button type="button" data-bo-stock-inc="${c(t.id)}" aria-label="Aumentar estoque">+</button>
                      </div>
                    `:`
                      <button type="button" class="bo-icon-btn" data-bo-stock-init="${c(t.id)}" title="Ativar controle de estoque">Sem limite · +</button>
                    `}
                  </td>
                  <td style="text-align: right;">
                    <div class="bo-menu-wrap">
                      <button type="button" class="bo-dots-btn" data-bo-menu-toggle="${c(t.id)}" aria-label="Ações" aria-expanded="false">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <circle cx="12" cy="5" r="2"/>
                          <circle cx="12" cy="12" r="2"/>
                          <circle cx="12" cy="19" r="2"/>
                        </svg>
                      </button>
                      <div class="bo-dropdown" data-bo-menu="${c(t.id)}" role="menu">
                        <button type="button" role="menuitem" data-bo-edit="${c(t.id)}">Editar</button>
                        <button type="button" role="menuitem" data-bo-dup="${c(t.id)}">Duplicar</button>
                        <button type="button" role="menuitem" data-bo-toggle-active="${c(t.id)}">${i?"Desativar":"Ativar"}</button>
                        <button type="button" role="menuitem" data-bo-toggle-pronta="${c(t.id)}">${t.prontaEntrega?"Marcar sob encomenda":"Marcar pronta entrega"}</button>
                        <div class="bo-dropdown-sep"></div>
                        <button type="button" role="menuitem" class="danger" data-bo-del="${c(t.id)}">Remover</button>
                      </div>
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>

      <div class="bo-footer">
        <span>Mostrando <strong>${f.length}</strong> de <strong>${o.length}</strong> item(ns)</span>
        <span>Dica: clique em <strong>Ativo/Inativo</strong>, <strong>Entrega</strong> ou <strong>− / +</strong> para alterar na hora, sem abrir modal.</span>
      </div>
    </div>
  `,e.querySelectorAll("[data-bo-tab]").forEach(t=>{t.addEventListener("click",()=>{z=t.dataset.boTab||"all",h()})});const u=e.querySelector("#bo-search-input");u==null||u.addEventListener("input",()=>{B=u.value;const t=u.selectionStart;h();const i=document.getElementById("bo-search-input");i&&(i.focus(),t!==null&&i.setSelectionRange(t,t))}),(v=e.querySelector("#bo-cat-select"))==null||v.addEventListener("change",t=>{E=t.target.value||"all",h()}),($=e.querySelector("#bo-view-grid"))==null||$.addEventListener("click",()=>{I="grid",h()}),(x=e.querySelector("#bo-new-cat"))==null||x.addEventListener("click",()=>U()),(L=e.querySelector("#bo-new-item"))==null||L.addEventListener("click",()=>F(void 0,E)),e.querySelectorAll("[data-bo-toggle-active]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boToggleActive,p=k().map(b=>b.id===i?{...b,active:b.active===!1}:b),r=p.find(b=>b.id===i);C(p,(r==null?void 0:r.active)!==!1?`"${r==null?void 0:r.name}" ativado!`:`"${r==null?void 0:r.name}" marcado como inativo.`)})}),e.querySelectorAll("[data-bo-toggle-pronta]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boTogglePronta,p=k().map(b=>b.id===i?{...b,prontaEntrega:!b.prontaEntrega}:b),r=p.find(b=>b.id===i);C(p,r!=null&&r.prontaEntrega?`"${r==null?void 0:r.name}" marcado como pronta entrega!`:`"${r==null?void 0:r.name}" alterado para sob encomenda.`)})}),e.querySelectorAll("[data-bo-stock-dec]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boStockDec,p=k().map(r=>{if(r.id!==i)return r;const b=typeof r.stock=="number"?r.stock:0;return{...r,stock:Math.max(0,b-1)}});C(p,"Estoque atualizado!")})}),e.querySelectorAll("[data-bo-stock-inc]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boStockInc,p=k().map(r=>{if(r.id!==i)return r;const b=typeof r.stock=="number"?r.stock:0;return{...r,stock:b+1}});C(p,"Estoque atualizado!")})}),e.querySelectorAll("[data-bo-stock-init]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boStockInit,p=k().map(r=>r.id===i?{...r,stock:1}:r);C(p,"Controle de estoque ativado (1 un.).")})});const w=()=>{e.querySelectorAll(".bo-dropdown.open").forEach(t=>t.classList.remove("open")),e.querySelectorAll("[data-bo-menu-toggle]").forEach(t=>t.setAttribute("aria-expanded","false"))};e.querySelectorAll("[data-bo-menu-toggle]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation();const p=t.dataset.boMenuToggle,r=e.querySelector(`[data-bo-menu="${p}"]`),b=r==null?void 0:r.classList.contains("open");w(),r&&!b&&(r.classList.add("open"),t.setAttribute("aria-expanded","true"))})}),document.addEventListener("click",w,{once:!1}),e.querySelectorAll("[data-bo-edit]").forEach(t=>{t.addEventListener("click",()=>{const i=k().find(p=>p.id===t.dataset.boEdit);i&&F(i)})}),e.querySelectorAll("[data-bo-dup]").forEach(t=>{t.addEventListener("click",()=>{const i=k().find(r=>r.id===t.dataset.boDup);if(!i)return;const p={...i,id:H(i.name,"item"),name:`${i.name} (cópia)`};C([...k(),p],"Item duplicado!")})}),e.querySelectorAll("[data-bo-del]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.boDel;!i||!confirm("Remover este item?")||C(k().filter(p=>p.id!==i),"Item removido!")})}),ie()}function h(){var t,i,p,r,b,q,D;const e=document.getElementById("comidas-categories-bar"),o=document.getElementById("comidas-active-header"),l=document.getElementById("comidas-grid");if(!e||!l)return;K();const y=ye(),s=Q(),d=y?s:s.filter(a=>a.visible),m=k();E!=="all"&&!d.some(a=>a.id===E)&&(E="all"),e.innerHTML=[`<button type="button" class="cm-chip ${E==="all"?"active":""}" data-cat="all">Todas</button>`,...d.map(a=>{const n=m.filter(g=>M(g,s)===a.id&&(y||g.active!==!1)).length;return`<button type="button" class="cm-chip ${E===a.id?"active":""} ${a.visible?"":"hidden-cat"}" data-cat="${c(a.id)}">${c(a.name)} <span style="opacity:0.7;font-size:0.85em;">(${n})</span>${a.visible?"":" · Oculta"}</button>`}),y?'<button type="button" class="cm-chip cm-chip-add" id="cm-new-cat">+ Nova categoria</button>':""].join(""),e.querySelectorAll("button[data-cat]").forEach(a=>{a.addEventListener("click",()=>{E=a.dataset.cat||"all",h()})}),(t=e.querySelector("#cm-new-cat"))==null||t.addEventListener("click",()=>U());const f=d.find(a=>a.id===E);o&&(f?(o.innerHTML=`
        <h2 style="margin-bottom: 6px;">${c(f.name)}</h2>
        ${f.description?`<p style="color: var(--cacau-30); max-width: 60ch; margin: 0 auto;">${c(f.description)}</p>`:""}
        ${y?`
          <div style="display: flex; justify-content: center; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary" id="cm-edit-cat" style="padding: 6px 12px; font-size: 0.85rem;">Editar categoria</button>
            <button type="button" class="btn btn-secondary" id="cm-toggle-cat" style="padding: 6px 12px; font-size: 0.85rem;">${f.visible?"Ocultar categoria":"Mostrar categoria"}</button>
            <button type="button" class="btn" id="cm-del-cat" style="padding: 6px 12px; font-size: 0.85rem; background: var(--cacau-30); color: #fff;">Excluir</button>
            ${I==="grid"?'<button type="button" class="btn btn-primary" id="cm-switch-table" style="padding: 6px 12px; font-size: 0.85rem;">Voltar para tabela admin</button>':""}
          </div>
        `:""}
      `,(i=o.querySelector("#cm-edit-cat"))==null||i.addEventListener("click",()=>U(f)),(p=o.querySelector("#cm-toggle-cat"))==null||p.addEventListener("click",()=>{R(s.map(a=>a.id===f.id?{...a,visible:!a.visible}:a)),h(),A(f.visible?"Categoria ocultada.":"Categoria visível no site!")}),(r=o.querySelector("#cm-del-cat"))==null||r.addEventListener("click",()=>{confirm(`Excluir a categoria "${f.name}"? Os itens continuarão salvos.`)&&(R(s.filter(a=>a.id!==f.id)),E="all",h(),A("Categoria excluída."))}),(b=o.querySelector("#cm-switch-table"))==null||b.addEventListener("click",()=>{I="table",h()})):(o.innerHTML=y&&I==="grid"?'<button type="button" class="btn btn-primary" id="cm-switch-table" style="padding: 7px 14px; font-size: 0.85rem;">Voltar para tabela admin</button>':"",(q=o.querySelector("#cm-switch-table"))==null||q.addEventListener("click",()=>{I="table",h()})));const u=document.getElementById("comidas-filter-row");if(y&&I==="table"){u&&(u.style.display="none"),Ee(l,m,s);return}u&&(u.style.display="flex"),l.className="grid-3";const w=new Set(d.map(a=>a.id)),v=B.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim(),x=m.filter(a=>{if(!y&&a.active===!1)return!1;const n=M(a,s);return!(!y&&!w.has(n)||E!=="all"&&n!==E||le&&!a.prontaEntrega||v&&!`${a.name} ${a.description} ${a.category}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(v))}).sort((a,n)=>Number(n.prontaEntrega)-Number(a.prontaEntrega)).map(a=>{var T;const n=typeof a.stock=="number",g=!!(n&&a.stock===0),S=a.active===!1,N=((T=s.find(O=>O.id===M(a,s)))==null?void 0:T.name)||a.category;return`
        <article class="card" style="${S?"opacity: 0.6; border: 1.5px dashed rgba(90,58,40,0.35);":""}">
          <div class="card-media">
            <img src="${c(a.image)}" alt="${c(a.name)}" loading="lazy" width="600" height="450" onerror="this.src='/imagens/logo.jpeg'" />
          </div>
          <div class="card-body">
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
              <span class="badge">${c(N)}</span>
              ${a.prontaEntrega&&!g?'<span class="badge" style="background: var(--rosa-morango); color: #fff;">Pronta entrega</span>':""}
              ${g?'<span class="badge" style="background: var(--cacau-30); color: #fff;">Esgotado</span>':""}
              ${S?'<span class="badge" style="background: #5a3a28; color: #fff;">Oculto</span>':""}
            </div>
            <h3 class="card-title">${c(a.name)}</h3>
            <p>${c(a.description)}</p>
            ${a.price?`<p style="font-size: 1.1rem;"><strong>${c(a.price)}</strong></p>`:""}
            <p style="font-size: 0.92rem;">
              <strong>${a.prontaEntrega&&!g?"Disponível para entrega":"Sob encomenda"}</strong>
              ${!a.prontaEntrega&&typeof a.minNoticeDays=="number"&&a.minNoticeDays>0?` · Mín. ${a.minNoticeDays} dia${a.minNoticeDays===1?"":"s"} de antecedência`:""}
              ${n?` · ${g?"0 disp.":`${a.stock} disp.`}`:""}
              ${a.serves?` · Serve ${c(a.serves)}`:""}
            </p>
            <div class="card-actions">
              <a href="/doce?id=${encodeURIComponent(a.id)}" class="btn btn-secondary">Ver detalhes</a>
              ${g?`<a href="${$e(a.name)}" class="btn btn-primary" target="_blank" rel="noreferrer">Encomendar</a>`:`<button type="button" class="btn btn-primary js-cm-add-cart" data-id="${c(a.id)}">+ Carrinho</button>`}
            </div>
            ${y?`
              <div style="display: flex; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(90,58,40,0.2);">
                <button type="button" class="btn btn-secondary js-cm-edit" data-id="${c(a.id)}" style="flex: 1; padding: 6px 8px; font-size: 0.82rem;">Editar</button>
                <button type="button" class="btn btn-secondary js-cm-dup" data-id="${c(a.id)}" style="padding: 6px 8px; font-size: 0.82rem;">Duplicar</button>
                <button type="button" class="btn js-cm-del" data-id="${c(a.id)}" style="padding: 6px 8px; font-size: 0.82rem; background: var(--cacau-30); color: #fff;">Remover</button>
              </div>
            `:""}
          </div>
        </article>
      `}).join(""),L=y?`
      <button type="button" id="cm-add-item-card" class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 360px; border: 2px dashed rgba(214,93,122,0.65); background: rgba(255,248,240,0.75); cursor: pointer; gap: 10px; color: #3d2518; font-family: inherit;">
        <span style="width: 64px; height: 64px; border-radius: 999px; background: #d65d7a; color: #fff; font-size: 2.2rem; display: inline-flex; align-items: center; justify-content: center;">+</span>
        <strong style="font-size: 1.1rem;">Adicionar item</strong>
        <span style="font-size: 0.9rem; opacity: 0.75; text-align: center; padding: 0 16px;">${f?`Em "${c(f.name)}"`:"Escolha a categoria, foto, preço e estoque"}</span>
      </button>
    `:"";if(!x&&!L){l.innerHTML='<p class="text-center" style="grid-column: 1 / -1;">Nenhum item disponível nesta categoria no momento.</p>';return}l.innerHTML=x+L,(D=l.querySelector("#cm-add-item-card"))==null||D.addEventListener("click",()=>F(void 0,E)),l.querySelectorAll(".js-cm-add-cart").forEach(a=>{a.addEventListener("click",()=>{const n=k().find(g=>g.id===a.dataset.id);n&&ge(n)})}),ie(),l.querySelectorAll(".js-cm-edit").forEach(a=>{a.addEventListener("click",()=>{const n=k().find(g=>g.id===a.dataset.id);n&&F(n)})}),l.querySelectorAll(".js-cm-dup").forEach(a=>{a.addEventListener("click",()=>{const n=k().find(N=>N.id===a.dataset.id);if(!n)return;const g={...n,id:H(n.name,"item"),name:`${n.name} (cópia)`},S=[...k(),g];P(S),h(),A("Item duplicado!")})}),l.querySelectorAll(".js-cm-del").forEach(a=>{a.addEventListener("click",async()=>{const n=a.dataset.id;if(!n||!confirm("Remover este item?"))return;const g=k().filter(S=>S.id!==n);P(g),h(),A("Item removido!"),await W({catalog:g},G())})})}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("comidas-search");e==null||e.addEventListener("input",()=>{B=e.value,h()});const o=document.getElementById("comidas-only-pronta");o==null||o.addEventListener("change",()=>{le=o.checked,h()}),h(),fe().then(l=>{l.source==="supabase"&&h()}),window.addEventListener("tetecakes:inline-unlocked",()=>h()),window.addEventListener("tetecakes:doces-rendered",()=>h())});
