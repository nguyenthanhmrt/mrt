const n=l=>String(l??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);function Z(l,{onFetchGraph:x,onOpenFile:Q,onAskNode:R}){let d=null,h="project",y="all",C="",r="",v=-1;l.innerHTML=`
    <div class="cg-root">
      <div class="cg-toolbar">
        <div class="cg-scope-grp">
          <button type="button" class="cg-pill active" data-cg-scope="project">📁 Dự án hiện tại</button>
          <button type="button" class="cg-pill" data-cg-scope="hub">🏢 Toàn bộ MRT SOFT HUB</button>
        </div>
        <input type="search" class="cg-search" data-cg-search placeholder="🔍 Tìm file, hàm, lớp kiến trúc…" />
        <button type="button" class="cg-pill" data-cg-tour title="Hướng dẫn kiến trúc từng lớp (Guided Tour)">🧭 Tour kiến trúc</button>
        <button type="button" class="cg-pill" data-cg-refresh title="Quét lại mã nguồn">🔄</button>
      </div>
      <div class="cg-layers" data-cg-layers></div>
      <div class="cg-main">
        <div class="cg-canvas-pane" data-cg-canvas-pane>
          <svg class="cg-svg" data-cg-svg></svg>
        </div>
        <aside class="cg-inspector" data-cg-inspector>
          <div class="cg-empty">🕸 Bấm vào bất kỳ node nào trên sơ đồ để xem phân tích, hàm/class, phụ thuộc và mở nhanh mã nguồn.</div>
        </aside>
      </div>
      <div class="cg-tour-bar hidden" data-cg-tour-bar>
        <div class="cg-tour-text" data-cg-tour-text></div>
        <div class="cg-tour-acts">
          <button type="button" class="cg-pill" data-cg-tour-prev>◀ Trước</button>
          <button type="button" class="cg-pill" data-cg-tour-next>Tiếp ▶</button>
          <button type="button" class="cg-pill" data-cg-tour-close>✕</button>
        </div>
      </div>
    </div>
  `;const $=l.querySelector("[data-cg-svg]"),B=l.querySelector("[data-cg-layers]"),p=l.querySelector("[data-cg-inspector]"),D=l.querySelector("[data-cg-search]"),L=l.querySelector("[data-cg-tour-bar]"),U=l.querySelector("[data-cg-tour-text]");function A(){if(!d)return;const s=d.stats?.files||0,e=[`<button type="button" class="cg-layer-chip${y==="all"?" active":""}" data-cg-layer="all">Tất cả (${s} file · ${d.stats?.edges||0} liên kết)</button>`,...(d.layers||[]).map(o=>`<button type="button" class="cg-layer-chip${y===o.id?" active":""}" data-cg-layer="${n(o.id)}" style="--lc:${o.color}"><i></i>${n(o.label)} (${o.count})</button>`)];B.innerHTML=e.join(""),B.querySelectorAll("[data-cg-layer]").forEach(o=>{o.addEventListener("click",()=>{y=o.dataset.cgLayer,A(),m()})})}function I(s){if(!s||!d){p.innerHTML='<div class="cg-empty">🕸 Bấm vào 1 node trên sơ đồ để xem chi tiết kiến trúc, danh sách hàm và luồng phụ thuộc.</div>';return}const e=(d.edges||[]).filter(a=>a.from===s.id).map(a=>a.to),o=(d.edges||[]).filter(a=>a.to===s.id).map(a=>a.from),f=(s.symbols||[]).map(a=>`<span class="cg-sym"><em>${n(a.kind)}</em> ${n(a.name)}</span>`).join("");p.innerHTML=`
      <div class="cg-ins-head" style="--nc:${s.color}">
        <span class="cg-ins-badge">${n(s.layerLabel)}</span>
        <strong>${n(s.label)}</strong>
        <code class="cg-ins-path">${n(s.path)}</code>
        <div class="cg-ins-meta">${s.lineCount} dòng · ${o.length} gọi vào · ${e.length} phụ thuộc ra</div>
      </div>
      <p class="cg-ins-sum">${n(s.summary)}</p>
      ${f?`<div class="cg-ins-sec"><b>Biểu tượng / Hàm chính</b><div class="cg-syms">${f}</div></div>`:""}
      ${e.length?`<div class="cg-ins-sec"><b>Phụ thuộc ra (${e.length})</b><div class="cg-links">${e.map(a=>`<button type="button" class="cg-link-btn" data-cg-jump="${n(a)}">→ ${n(a.split("/").pop())}</button>`).join("")}</div></div>`:""}
      ${o.length?`<div class="cg-ins-sec"><b>Được gọi bởi (${o.length})</b><div class="cg-links">${o.map(a=>`<button type="button" class="cg-link-btn" data-cg-jump="${n(a)}">← ${n(a.split("/").pop())}</button>`).join("")}</div></div>`:""}
      <div class="cg-ins-acts">
        ${h==="project"?'<button type="button" class="cg-act-btn" data-cg-open>📝 Mở file Code</button>':""}
        <button type="button" class="cg-act-btn primary" data-cg-ask>💬 Hỏi AI về file này</button>
      </div>
    `,p.querySelectorAll("[data-cg-jump]").forEach(a=>{a.addEventListener("click",()=>S(a.dataset.cgJump))}),p.querySelector("[data-cg-open]")?.addEventListener("click",()=>Q?.(s.path)),p.querySelector("[data-cg-ask]")?.addEventListener("click",()=>{const a=`Giải thích chi tiết vai trò file "${s.path}" (${s.layerLabel}, phụ thuộc: ${e.slice(0,5).join(", ")||"không"}) và đề xuất cách tối ưu/nâng cấp.`;R?.(a,s)})}function S(s){r=s;const e=(d?.nodes||[]).find(o=>o.id===s);m(),I(e)}function m(){if(!d||!$)return;const s=C.trim().toLowerCase(),e=(d.nodes||[]).filter(t=>y!=="all"&&t.layer!==y?!1:s?t.path.toLowerCase().includes(s)||t.summary.toLowerCase().includes(s)||(t.symbols||[]).some(c=>c.name.toLowerCase().includes(s)):!0),o=new Set(e.map(t=>t.id)),f=(d.edges||[]).filter(t=>o.has(t.from)&&o.has(t.to)),a=["entry","ui","scene3d","sim","engine","docs"].filter(t=>e.some(c=>c.layer===t)),w=195,G=54,q=24,N=44,b=new Map;let T=1;a.forEach((t,c)=>{const i=e.filter(g=>g.layer===t).sort((g,u)=>u.inDegree+u.outDegree-(g.inDegree+g.outDegree));i.length>T&&(T=i.length),i.forEach((g,u)=>{b.set(g.id,{x:q+c*w,y:N+u*G,w:162,h:38})})});const z=Math.max(640,q*2+a.length*w),W=Math.max(320,N+T*G+30);$.setAttribute("viewBox",`0 0 ${z} ${W}`),$.style.width=`${z}px`,$.style.height=`${W}px`;const M=new Set(r?[r]:[]);if(r)for(const t of f)t.from===r&&M.add(t.to),t.to===r&&M.add(t.from);const F=a.map((t,c)=>{const i=(d.layers||[]).find(u=>u.id===t);return`<text x="${q+c*w+4}" y="24" fill="${i?.color||"#7dd3fc"}" font-size="11" font-weight="800" font-family="system-ui,sans-serif">${n(i?.label||t).toUpperCase()}</text>`}).join(""),O=f.map(t=>{const c=b.get(t.from),i=b.get(t.to);if(!c||!i)return"";const g=c.x+c.w,u=c.y+c.h/2,H=i.x,J=i.y+i.h/2,K=Math.max(36,Math.abs(H-g)*.45),j=r&&(t.from===r||t.to===r),X=j?t.from===r?"#38bdf8":"#f59e0b":"rgba(148,163,184,0.28)",Y=j?2.1:1.1,V=r&&!j?.16:.9;return`<path d="M${g},${u} C${g+K},${u} ${H-K},${J} ${H},${J}" fill="none" stroke="${X}" stroke-width="${Y}" opacity="${V}" />`}).join(""),P=e.map(t=>{const c=b.get(t.id);if(!c)return"";const i=t.id===r,g=r&&!M.has(t.id),u=t.label.length>20?`${t.label.slice(0,18)}…`:t.label;return`
          <g class="cg-node${i?" selected":""}" data-cg-node="${n(t.id)}" opacity="${g?.28:1}" style="cursor:pointer;">
            <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="8" fill="${i?"rgba(14,165,233,0.28)":"#0f172a"}" stroke="${i?"#38bdf8":t.color}" stroke-width="${i?2.2:1.2}" />
            <rect x="${c.x}" y="${c.y}" width="4" height="${c.h}" rx="2" fill="${t.color}" />
            <text x="${c.x+11}" y="${c.y+16}" fill="#f1f5f9" font-size="11" font-weight="700" font-family="JetBrains Mono,Consolas,monospace">${n(u)}</text>
            <text x="${c.x+11}" y="${c.y+30}" fill="#94a3b8" font-size="9.5" font-family="system-ui,sans-serif">${t.lineCount}d · ${t.inDegree}↓ ${t.outDegree}↑</text>
          </g>`}).join("");$.innerHTML=`${F}<g>${O}</g><g>${P}</g>`,$.querySelectorAll("[data-cg-node]").forEach(t=>{t.addEventListener("click",()=>S(t.dataset.cgNode))})}function k(s){const e=d?.tour||[];if(!e.length)return;v=(s%e.length+e.length)%e.length;const o=e[v];L.classList.remove("hidden"),U.innerHTML=`<strong>🧭 Bước ${v+1}/${e.length} — ${n(o.title)}:</strong> ${n(o.explanation)}`,S(o.nodeId)}async function E(s=h){h=s,l.querySelectorAll("[data-cg-scope]").forEach(e=>{e.classList.toggle("active",e.dataset.cgScope===h)}),p.innerHTML='<div class="cg-empty">⏳ Đang phân tích cây mã nguồn & dựng Knowledge Graph…</div>';try{const e=await x?.({scope:h});d=e,y="all",r=e?.tour?.[0]?.nodeId||e?.nodes?.[0]?.id||"",v=-1,L.classList.add("hidden"),A(),m(),I((e?.nodes||[]).find(o=>o.id===r))}catch(e){p.innerHTML=`<div class="cg-empty">⚠ Không nạp được sơ đồ code: ${n(e?.message||e)}</div>`}}return l.querySelectorAll("[data-cg-scope]").forEach(s=>{s.addEventListener("click",()=>E(s.dataset.cgScope))}),l.querySelector("[data-cg-refresh]")?.addEventListener("click",()=>E(h)),l.querySelector("[data-cg-tour]")?.addEventListener("click",()=>k(0)),l.querySelector("[data-cg-tour-prev]")?.addEventListener("click",()=>k(v-1)),l.querySelector("[data-cg-tour-next]")?.addEventListener("click",()=>k(v+1)),l.querySelector("[data-cg-tour-close]")?.addEventListener("click",()=>L.classList.add("hidden")),D?.addEventListener("input",()=>{C=D.value,m()}),{load:E}}export{Z as createCodeGraphWidget};
