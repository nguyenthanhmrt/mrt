const m=g=>String(g??"").replace(/[&<>"']/g,E=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[E]),U=[{id:"swiss-dark",name:"🧭 Swiss Linear (Tối chuẩn mực)",theme:"dark",accent:"#38bdf8",radius:"8px",font:"'Be Vietnam Pro', system-ui, sans-serif",density:"compact",brief:"Nền Graphite trung tính (#0c1017), bề mặt nâng bậc tinh tế (#141a24), viền mảnh 1px 8% opacity, 1 màu nhấn duy nhất, chữ phân cấp bằng kích thước & độ đậm 400–600, không glow/gradient lòe loẹt."},{id:"editorial-light",name:"📄 Editorial Paper (Sáng tinh gọn)",theme:"light",accent:"#0f766e",radius:"10px",font:"'Be Vietnam Pro', system-ui, sans-serif",density:"airy",brief:"Nền giấy sáng ấm (#f8f7f4), thẻ trắng tinh (#ffffff), viền hairline xám nhẹ, bóng đổ trung tính mềm, chữ mực đậm (#111827), khoảng thở rộng rãi và thanh lịch."},{id:"fintech-exec",name:"📊 Executive Fintech (Dữ liệu chuẩn)",theme:"dark",accent:"#10b981",radius:"6px",font:"'IBM Plex Sans', 'Be Vietnam Pro', sans-serif",density:"compact",brief:"Dashboard chuyên nghiệp cho quản trị & tài chính: số liệu thẳng cột tabular-nums, bảng dữ liệu rõ ràng, thẻ KPI gọn gàng, 1 biểu đồ trọng tâm giàu thông tin, chrome yên tĩnh."},{id:"native-mobile",name:"📱 Native App (Chuẩn iOS / Android)",theme:"light",accent:"#2563eb",radius:"14px",font:"'Be Vietnam Pro', system-ui, sans-serif",density:"airy",brief:"Chuẩn ứng dụng di động thực tế: vùng bấm tối thiểu 44px, thanh điều hướng Bottom Tab Bar rõ ràng, thẻ bo 14px, luồng thao tác 1 tay mượt mà, dữ liệu tiếng Việt chân thực."}],it=`NGUYÊN TẮC BẮT BUỘC CỦA CHUYÊN VIÊN THIẾT KẾ UI/UX CẤP CAO:
1. Lưới khoảng cách chuẩn bội số 4px (padding thẻ 20px, gap 12-16px, căn thẳng trục).
2. Chrome yên tĩnh: nền và thẻ dùng dải màu trung tính sạch (Graphite tối hoặc Giấy sáng), CHỈ dùng 1 màu nhấn duy nhất cho hành động chính & điểm dữ liệu quan trọng.
3. TUYỆT ĐỐI KHÔNG dùng AI slop: không gradient tím-xanh lòe loẹt trên nền/chữ, không neon glow, không nhồi emoji vào tiêu đề/nhãn, không badge "New ✨ / AI-powered".
4. Dùng icon SVG nét mảnh đồng bộ (16-18px, stroke-width 1.6) thay cho emoji.
5. Chữ viết thực tế, súc tích bằng tiếng Việt, không dấu chấm than (!), dữ liệu mẫu chân thực theo đúng ngành nghề dự án.
6. Giao diện PHẢI tương tác chạy thật bằng JavaScript thuần (chuyển tab, tìm kiếm/lọc, thêm/sửa dữ liệu, modal/toast hoạt động mượt) trong 1 file HTML hoàn chỉnh duy nhất.`;function ot({getProjectContext:g,onLoadCurrentHtml:E,onSaveHtml:H,onGenerateWithAi:P,onAnalyzeImageWithAi:M}){const a=document.createElement("section");a.id="mrt-ai-design-studio",a.className="ads-modal hidden",a.innerHTML=`
    <header class="ads-head">
      <div class="ads-head-left">
        <span class="ads-badge">PRO STUDIO</span>
        <strong>🎨 Phòng Thiết Kế Giao Diện AI — MRT Design System</strong>
        <span class="ads-proj-pill" data-ads-proj>Dự án hiện tại</span>
      </div>
      <div class="ads-head-tools">
        <button type="button" class="ads-btn active" data-ads-dev="mobile">📱 390px</button>
        <button type="button" class="ads-btn" data-ads-dev="tablet">📲 768px</button>
        <button type="button" class="ads-btn" data-ads-dev="desktop">🖥 Desktop</button>
        <button type="button" class="ads-btn" data-ads-edit title="Bật/tắt chế độ bấm sửa chữ trực tiếp như Figma">✏️ Sửa chữ trực tiếp</button>
        <button type="button" class="ads-btn primary" data-ads-save>💾 Lưu vào Dự án</button>
        <button type="button" class="ads-btn" data-ads-export>⬇️ Tải HTML</button>
        <button type="button" class="ads-btn close" data-ads-close title="Đóng Phòng Thiết kế">✕</button>
      </div>
    </header>

    <div class="ads-grid">
      <!-- Cột 1: Chuyên viên Thiết kế AI & Design Tokens -->
      <aside class="ads-left">
        <div class="ads-sec">
          <div class="ads-sec-title">1. Hệ Thiết Kế Chuẩn (Design System)</div>
          <div class="ads-preset-list" data-ads-presets>
            ${U.map((t,n)=>`
              <button type="button" class="ads-preset-btn${n===0?" active":""}" data-ads-preset="${m(t.id)}">
                <strong>${m(t.name)}</strong>
                <span>${m(t.brief.slice(0,74))}…</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="ads-sec">
          <div class="ads-sec-title">2. Ảnh Mẫu Tham Khảo (Upload / Ctrl+V)</div>
          <label class="ads-dropzone" data-ads-dropzone>
            <input type="file" accept="image/*" data-ads-img-file hidden />
            <span data-ads-drop-lbl>📷 Chọn ảnh mẫu hoặc dán Ctrl+V</span>
          </label>
          <div class="ads-ref-card hidden" data-ads-ref-card>
            <img data-ads-ref-img alt="Ảnh mẫu" />
            <div class="ads-ref-meta">
              <div data-ads-ref-name>Ảnh mẫu</div>
              <button type="button" class="ads-btn primary" data-ads-analyze>🧠 Phân tích ảnh → Dựng UI</button>
              <button type="button" class="ads-btn" data-ads-ref-clear>Xóa</button>
            </div>
          </div>
        </div>

        <div class="ads-sec">
          <div class="ads-sec-title">3. Design Tokens (Áp dụng tức thì)</div>
          <div class="ads-token-row">
            <span>Nền</span>
            <div class="ads-seg">
              <button type="button" class="ads-seg-btn active" data-ads-theme="dark">🌙 Tối</button>
              <button type="button" class="ads-seg-btn" data-ads-theme="light">☀️ Sáng</button>
            </div>
          </div>
          <div class="ads-token-row">
            <span>Màu nhấn</span>
            <div class="ads-swatches">
              <input type="color" value="#38bdf8" data-ads-color />
              <button type="button" class="ads-dot" data-ads-c="#38bdf8" style="background:#38bdf8"></button>
              <button type="button" class="ads-dot" data-ads-c="#0f766e" style="background:#0f766e"></button>
              <button type="button" class="ads-dot" data-ads-c="#10b981" style="background:#10b981"></button>
              <button type="button" class="ads-dot" data-ads-c="#2563eb" style="background:#2563eb"></button>
              <button type="button" class="ads-dot" data-ads-c="#d97706" style="background:#d97706"></button>
            </div>
          </div>
          <div class="ads-token-row">
            <span>Bo góc</span>
            <div class="ads-seg">
              <button type="button" class="ads-seg-btn" data-ads-rad="4px">4px</button>
              <button type="button" class="ads-seg-btn active" data-ads-rad="8px">8px</button>
              <button type="button" class="ads-seg-btn" data-ads-rad="14px">14px</button>
            </div>
          </div>
        </div>

        <div class="ads-sec ads-build-actions">
          <button type="button" class="ads-cta-main" data-ads-fullbuild>✨ AI Dựng Giao Diện Chuẩn Từ Đầu</button>
          <button type="button" class="ads-cta-sub" data-ads-unslop>🧹 Unslop & Chuẩn hóa UI Chuyên Gia</button>
        </div>
      </aside>

      <!-- Cột 2: Canvas Thiết kế Tương tác + Thanh lệnh AI -->
      <main class="ads-center">
        <div class="ads-status-strip">
          <span data-ads-status>Sẵn sàng thiết kế — chọn hệ thiết kế hoặc nhập lệnh AI bên dưới.</span>
          <span class="ads-dim-pill" data-ads-dim>390 × 760 · Mobile</span>
        </div>
        <div class="ads-canvas-stage mode-mobile" data-ads-stage>
          <iframe class="ads-iframe" data-ads-iframe title="AI Design Studio Live Canvas"></iframe>
        </div>
        <form class="ads-cmd-bar" data-ads-cmd-form autocomplete="off">
          <input type="text" class="ads-cmd-input" data-ads-cmd-input placeholder="Ra lệnh cho Chuyên viên Thiết kế AI (VD: thêm biểu đồ doanh thu 7 ngày, thêm modal tạo đơn, đổi header sang dạng gọn)…" />
          <button type="submit" class="ads-btn primary" data-ads-cmd-send>✨ Chỉnh sửa UI</button>
        </form>
      </main>

      <!-- Cột 3: Kiểm định chuẩn UI/UX & Phiên bản thiết kế -->
      <aside class="ads-right">
        <div class="ads-sec">
          <div class="ads-sec-title">Kiểm định Chuẩn Thiết Kế (Live Audit)</div>
          <div class="ads-score-card">
            <div class="ads-score-num" data-ads-score>—</div>
            <div class="ads-score-sub" data-ads-score-lbl>Đang đo chất lượng giao diện…</div>
          </div>
          <ul class="ads-audit-list" data-ads-audit-list></ul>
        </div>

        <div class="ads-sec">
          <div class="ads-sec-title">Phân tích Chuyên viên AI</div>
          <div class="ads-notes" data-ads-notes>Chọn hệ thiết kế hoặc tải ảnh mẫu để Chuyên viên AI phân tích hướng thiết kế chuẩn cho sản phẩm.</div>
        </div>

        <div class="ads-sec ads-versions-sec">
          <div class="ads-sec-title">Lịch sử Phiên bản (Khôi phục 1 chạm)</div>
          <div class="ads-versions" data-ads-versions></div>
        </div>
      </aside>
    </div>
  `,document.body.appendChild(a);const B=a.querySelector("[data-ads-proj]"),V=a.querySelector("[data-ads-status]"),G=a.querySelector("[data-ads-dim]"),N=a.querySelector("[data-ads-stage]"),o=a.querySelector("[data-ads-iframe]"),R=a.querySelector("[data-ads-score]"),j=a.querySelector("[data-ads-score-lbl]"),K=a.querySelector("[data-ads-audit-list]"),u=a.querySelector("[data-ads-notes]"),f=a.querySelector("[data-ads-versions]"),F=a.querySelector("[data-ads-edit]"),l=a.querySelector("[data-ads-color]"),y=a.querySelector("[data-ads-img-file]"),O=a.querySelector("[data-ads-ref-card]"),X=a.querySelector("[data-ads-ref-img]"),Y=a.querySelector("[data-ads-ref-name]"),tt=a.querySelector("[data-ads-cmd-form]"),z=a.querySelector("[data-ads-cmd-input]"),_=a.querySelector("[data-ads-cmd-send]"),C=a.querySelector("[data-ads-fullbuild]"),T=a.querySelector("[data-ads-unslop]"),$=a.querySelector("[data-ads-analyze]");let i=U[0],p="",h=!1,A=!1,b="";const c=[],s=t=>{V&&(V.textContent=t)},k=(t,n="")=>{A=t,_&&(_.disabled=t),C&&(C.disabled=t),T&&(T.disabled=t),$&&($.disabled=t),n&&s(n)},J=(t,n)=>{if(!n||n.length<40)return;const e=c[0];e&&e.html===n||(c.unshift({label:t,time:new Date().toLocaleTimeString("vi-VN",{hour12:!1}),html:n}),c.length>10&&c.pop(),nt())},nt=()=>{if(f){if(!c.length){f.innerHTML='<div class="ads-empty">Chưa có bản lưu thiết kế nào.</div>';return}f.innerHTML=c.map((t,n)=>`
        <button type="button" class="ads-ver-item${n===0?" current":""}" data-ads-ver="${n}">
          <strong>v${c.length-n} · ${m(t.label)}</strong>
          <span>${m(t.time)}</span>
        </button>`).join(""),f.querySelectorAll("[data-ads-ver]").forEach(t=>{t.addEventListener("click",()=>{const n=c[Number(t.dataset.adsVer)];n&&(S(n.html,!1),s(`↩ Đã khôi phục bản "${n.label}" (${n.time})`))})})}},W=()=>{try{const t=o?.contentDocument;if(!t||!t.body)return;const n=t.documentElement?.outerHTML||"",e=!!t.querySelector('meta[name="viewport"]'),d=t.querySelectorAll("button, a, input, select").length,r=t.querySelectorAll("svg").length,L=/background-clip:\s*text/i.test(n),et=(t.body.textContent||"").match(/[\u{1F300}-\u{1FAFF}]/gu)?.length||0,st=t.querySelectorAll("h1, h2, h3").length>0,D=[{ok:e,text:"Responsive Viewport Mobile/Desktop"},{ok:st,text:"Phân cấp tiêu đề Typography rõ ràng"},{ok:d>=3,text:`Thành phần tương tác thật (${d} controls)`},{ok:r>0||et<=4,text:r>0?`Dùng icon SVG chuẩn (${r} icon)`:"Ít emoji rác trên nhãn"},{ok:!L,text:"Không dùng gradient chữ AI slop"}],dt=D.filter(v=>v.ok).length,w=Math.round(dt/D.length*100);R&&(R.textContent=`${w}/100`),j&&(j.textContent=w>=85?"Đạt chuẩn Thiết kế Chuyên nghiệp":w>=60?"Khá — nên bấm Unslop để tinh chỉnh":"Cần dựng lại chuẩn UI/UX"),K&&(K.innerHTML=D.map(v=>`<li class="${v.ok?"pass":"warn"}">${v.ok?"✓":"⚠"} ${m(v.text)}</li>`).join(""))}catch{}},I=()=>{try{const t=o?.contentDocument;if(!t||!t.body)return;t.designMode=h?"on":"off",t.body.style.outline=h?"2px dashed #38bdf8":""}catch{}},S=(t,n="")=>{!o||!t||(p=t,o.removeAttribute("src"),o.srcdoc=t,n&&J(n,t))};o?.addEventListener("load",()=>{I(),W()});const q=(t,n)=>{try{const e=o?.contentDocument;if(!e||!e.head)return;let d=e.getElementById("mrt-ads-tokens");d||(d=e.createElement("style"),d.id="mrt-ads-tokens",e.head.appendChild(d)),d.textContent=`${d.textContent||""}
${t}`,p=`<!doctype html>
${e.documentElement.outerHTML}`,s(`✓ Đã áp dụng ${n} (bấm 💾 Lưu để chốt vào dự án)`),W()}catch{}},x=async(t,n)=>{if(A||!P)return;const e=g?.()||{};k(!0,`⏳ Chuyên viên Thiết kế AI đang thực hiện: ${n}…`);try{const d=`Dự án: "${e.name||"MRT App"}" (${(e.platforms||["web"]).join(", ")})
Mô tả nghiệp vụ: ${e.description||""}
Hệ thiết kế được chọn: ${i.name} — ${i.brief}
Tokens: nền=${i.theme}, màu nhấn=${l?.value||i.accent}, bo góc=${i.radius}.
${it}

Yêu cầu cụ thể: ${t}`,r=await P({prompt:d}),L=r?.previewHtml||r?.updatedContent||"";L?(S(L,n),u&&r?.summary&&(u.textContent=r.summary),s(`✓ Hoàn tất: ${n} — điểm kiểm định đã cập nhật!`)):s("⚠ AI chưa trả về mã HTML — hãy thử lại.")}catch(d){s(`⚠ Lỗi thiết kế AI: ${d?.message||d}`)}finally{k(!1)}};a.querySelectorAll("[data-ads-preset]").forEach(t=>{t.addEventListener("click",()=>{const n=U.find(e=>e.id===t.dataset.adsPreset);n&&(i=n,a.querySelectorAll("[data-ads-preset]").forEach(e=>e.classList.toggle("active",e===t)),l&&(l.value=n.accent),u&&(u.textContent=`${n.name}: ${n.brief}`),s(`Đã chọn hệ thiết kế: ${n.name} — bấm "✨ AI Dựng Giao Diện Chuẩn" để áp dụng toàn trang!`))})}),a.querySelectorAll("[data-ads-dev]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adsDev;a.querySelectorAll("[data-ads-dev]").forEach(e=>e.classList.toggle("active",e===t)),N?.classList.remove("mode-mobile","mode-tablet","mode-desktop"),N?.classList.add(`mode-${n}`),G&&(G.textContent=n==="mobile"?"390 × 760 · Mobile":n==="tablet"?"768 × 900 · Tablet":"100% · Desktop")})}),a.querySelectorAll("[data-ads-theme]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adsTheme;i={...i,theme:n},a.querySelectorAll("[data-ads-theme]").forEach(d=>d.classList.toggle("active",d===t)),q(n==="light"?"html,body{background:#f8f7f4!important;color:#111827!important;} .card,.panel,section,header,nav,aside{background:#ffffff!important;color:#111827!important;border-color:rgba(15,23,42,.1)!important;}":"html,body{background:#0c1017!important;color:#f1f5f9!important;} .card,.panel,section,header,nav,aside{background:#141a24!important;color:#f1f5f9!important;border-color:rgba(255,255,255,.08)!important;}",n==="light"?"Nền sáng Paper":"Nền tối Graphite")})});const Q=t=>{l&&(l.value=t),i={...i,accent:t},q(`:root{--accent:${t}!important;--primary:${t}!important;} button.primary,.btn-primary,button[type="submit"],.active{background:${t}!important;border-color:${t}!important;} a,.accent{color:${t}!important;}`,`Màu nhấn ${t}`)};l?.addEventListener("input",()=>Q(l.value)),a.querySelectorAll("[data-ads-c]").forEach(t=>t.addEventListener("click",()=>Q(t.dataset.adsC))),a.querySelectorAll("[data-ads-rad]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adsRad;i={...i,radius:n},a.querySelectorAll("[data-ads-rad]").forEach(e=>e.classList.toggle("active",e===t)),q(`button,.card,.panel,input,select,textarea{border-radius:${n}!important;}`,`Bo góc ${n}`)})});const Z=t=>{if(!t||!t.type.startsWith("image/"))return;const n=new FileReader;n.onload=()=>{b=String(n.result||""),X&&(X.src=b),Y&&(Y.textContent=t.name||"Ảnh từ Clipboard"),O?.classList.remove("hidden"),s('📷 Đã nạp ảnh mẫu — bấm "🧠 Phân tích ảnh → Dựng UI" để AI thiết kế theo mẫu!')},n.readAsDataURL(t)};y?.addEventListener("change",()=>{y.files?.[0]&&Z(y.files[0]),y.value=""}),a.addEventListener("paste",t=>{for(const n of t.clipboardData?.items||[])if(n.type?.startsWith("image/")){const e=n.getAsFile();if(e){t.preventDefault(),Z(e);break}}}),a.querySelector("[data-ads-ref-clear]")?.addEventListener("click",()=>{b="",O?.classList.add("hidden")}),$?.addEventListener("click",async()=>{if(!(!b||A||!M)){k(!0,"🧠 Vision AI đang phân tích ảnh mẫu & dựng giao diện chuẩn…");try{const t=await M({imageDataUrl:b});u&&t?.analysis&&(u.textContent=t.analysis),t?.previewHtml&&S(t.previewHtml,"Theo ảnh mẫu Vision AI"),s("✓ Đã dựng xong giao diện từ ảnh mẫu tham khảo!")}catch(t){s(`⚠ Lỗi phân tích ảnh: ${t?.message||t}`)}finally{k(!1)}}}),C?.addEventListener("click",()=>{x(`Xây dựng mới toàn bộ giao diện ứng dụng hoàn chỉnh, đẳng cấp sản phẩm thương mại theo đúng hệ thiết kế ${i.name}. Có đầy đủ thanh điều hướng, thẻ KPI/thống kê thực tế, bảng/danh sách tương tác, ô tìm kiếm, bộ lọc và form thêm mới hoạt động thật.`,`Dựng chuẩn ${i.name.split(" ")[1]||"Pro"}`)}),T?.addEventListener("click",()=>{x("Thực hiện Unslop & Tinh chỉnh chuẩn chuyên viên thiết kế cấp cao: giữ nguyên toàn bộ chức năng, nhưng loại bỏ mọi gradient/glow/emoji rác, chuẩn hóa lưới spacing 4px, viền hairline mảnh, thay emoji bằng icon SVG nét 1.5px, chuẩn tương phản WCAG 4.5:1 và căn thẳng hàng toàn bộ số liệu/nhãn.","Unslop chuẩn chuyên gia")}),tt?.addEventListener("submit",t=>{t.preventDefault();const n=z?.value.trim();n&&(z.value="",x(n,n.slice(0,26)))}),F?.addEventListener("click",()=>{h=!h,F.classList.toggle("active",h),I(),s(h?"✏️ Đang bật Sửa chữ trực tiếp — bấm vào bất kỳ chữ nào trên canvas để sửa!":"✓ Đã tắt Sửa chữ trực tiếp")}),a.querySelector("[data-ads-save]")?.addEventListener("click",async()=>{if(H)try{const t=o?.contentDocument;let n=p;if(t?.documentElement){const e=h;e&&(t.designMode="off",t.body.style.outline=""),n=`<!doctype html>
${t.documentElement.outerHTML}`,e&&I()}await H(n),J("Đã lưu dự án",n),s("💾 Đã lưu giao diện chuẩn vào dự án (đồng bộ GĐ 3, GĐ 4 & Báo cáo cuối)!")}catch(t){s(`⚠ Lỗi lưu: ${t?.message||t}`)}}),a.querySelector("[data-ads-export]")?.addEventListener("click",()=>{if(!p)return;const t=new Blob([p],{type:"text/html;charset=utf-8"}),n=URL.createObjectURL(t),e=document.createElement("a");e.href=n,e.download=`${g?.()?.slug||"mrt-design"}-ui.html`,e.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3),s("⬇️ Đã xuất file HTML hoàn chỉnh!")}),a.querySelector("[data-ads-close]")?.addEventListener("click",()=>a.classList.add("hidden"));async function at(){a.classList.remove("hidden");const t=g?.()||{};B&&(B.textContent=t.name||"Dự án hiện tại"),s("⏳ Đang nạp giao diện hiện tại vào Phòng Thiết kế AI…");try{const n=await E?.();n?.previewHtml?(S(n.previewHtml,c.length?"":"Bản gốc"),s("✓ Đã nạp giao diện vào Phòng Thiết kế AI — sẵn sàng chỉnh sửa chuẩn chuyên gia!")):n?.previewUrl&&o&&(o.removeAttribute("srcdoc"),o.src=n.previewUrl+(n.previewUrl.includes("?")?"&":"?")+"t="+Date.now(),s("✓ Đã nạp giao diện vào Phòng Thiết kế AI!"))}catch(n){s(`⚠ ${n?.message||"Không nạp được giao diện"}`)}}return{open:at,close:()=>a.classList.add("hidden")}}export{ot as createDesignStudioRoom};
