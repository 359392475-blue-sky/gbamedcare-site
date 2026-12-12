var e=document.querySelector(`[data-calc-root]`);if(e instanceof HTMLElement){let t=(e.dataset.locale||`en`)===`zh-hk`,n=JSON.parse(e.dataset.fx||`{}`),r=JSON.parse(e.dataset.copy||`{}`),i=JSON.parse(e.dataset.procedures||`[]`),a=JSON.parse(e.dataset.departures||`[]`),o=e.querySelector(`#calc-panel`),s=e.querySelector(`#calc-cta`),c=e.querySelector(`[data-summary]`);if(!(o instanceof HTMLElement)||!(s instanceof HTMLAnchorElement)||!(c instanceof HTMLElement))throw Error(`calculator markup missing`);let l=(e,t)=>{let r=e*(n[t]||1);return`${t===`HKD`?`HK$`:t===`RMB`?`¥`:`US$`}${Math.round(r).toLocaleString()}`},u=()=>Array.from(e.querySelectorAll(`[data-proc]:checked`)).map(e=>i.find(t=>t.id===e.value)).filter(Boolean),d=()=>{let t=e.querySelector(`[data-departure]:checked`),n=t instanceof HTMLInputElement?t.value:``;return a.find(e=>e.id===n)||a[1]},f=()=>{let n=e.querySelector(`[data-currency]:checked`);return n instanceof HTMLInputElement?n.value:t?`HKD`:`USD`},p=()=>{let n=u(),i=d(),a=f(),p=e.querySelector(`[data-voucher]`),m=p instanceof HTMLInputElement&&p.checked;if(!n.length){o.innerHTML=`<p>${r.empty}</p>`,s.classList.add(`hidden`),c.textContent=``;return}let h=0,g=0,_=0,v=0,y=n.every(e=>e.minor),b=n.map(e=>t?e.labelZh:e.labelEn),x=[...new Set(n.map(e=>t?e.haWaitZh:e.haWaitEn))],S=[...new Set(n.map(e=>t?e.zhWaitZh:e.zhWaitEn))];n.forEach(e=>{h+=e.zhMin,g+=e.zhMax,_+=e.hkMin,v+=e.hkMax});let C=i.travelUsdMin,w=i.travelUsdMax,T=h+C,E=g+w,D=Math.max(0,_-E),O=Math.max(0,v-T),k=y||O<=0;o.innerHTML=`
        <div class="space-y-4">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-muted">${b.join(` · `)}</p>
          <div class="grid gap-3">
            <div class="rounded-xl border border-line bg-paper p-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">${r.ha}</p>
              <p class="mt-2 text-sm font-medium text-ink">${x.join(`; `)}</p>
              <p class="mt-1 text-xs text-muted">${r.waitHa}</p>
            </div>
            <div class="rounded-xl border border-line bg-paper p-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">${r.hkPrivate}</p>
              <p class="tabular mt-2 font-display text-2xl text-ink">${l(_,a)}–${l(v,a)}</p>
              <p class="mt-1 text-xs text-muted">${t?`方向性私院參考 · 非單一醫院報價`:`Directional private reference — not a quote from one hospital`}</p>
            </div>
            <div class="rounded-xl border border-teal/40 bg-teal-soft/40 p-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal">${r.zhuhai}</p>
              <p class="tabular mt-2 font-display text-2xl text-ink">${l(h,a)}–${l(g,a)}</p>
              <p class="mt-1 text-xs text-muted">${S.join(`; `)}</p>
              <p class="mt-1 text-xs text-muted">${r.reportZh}</p>
              <p class="mt-2 text-xs text-muted">${r.travel}: ${t?i.labelZh:i.labelEn} · ${i.minsMin}–${i.minsMax} ${t?`分鐘`:`min`} · +${l(C,a)}–${l(w,a)}</p>
              <p class="mt-1 text-xs font-medium text-ink">${t?`連交通參考合計`:`With travel (reference)`}: ${l(T,a)}–${l(E,a)}</p>
              <p class="mt-1 text-xs text-muted">${r.coordFee}</p>
              ${m?`<p class="mt-2 text-xs text-teal">${t?`已開啟醫療券提示：只適用合資格臨床費；協調費不可用券。`:`Voucher note on: eligible clinical fees only; coordination fees excluded.`}</p>`:``}
            </div>
          </div>
          ${k?`<div class="rounded-xl border border-warn/40 bg-paper p-4"><p class="font-semibold text-ink">${r.notCheaper}</p><p class="mt-2 text-xs leading-relaxed text-muted">${r.notCheaperBody}</p></div>`:`<p class="tabular text-sm text-ink-soft"><span class="font-semibold text-ink">${r.savings}</span>: ${l(D,a)}–${l(O,a)} <span class="text-muted">(${t?`相對香港私院參考上限／下限粗算`:`rough vs HK private band`})</span></p>
                 <p class="text-sm text-ink-soft"><span class="font-semibold text-ink">${r.waitSaved}</span>: ${t?`由「星期／月級」公營或私院輪候，縮至即日／翌日國際路徑排程（視項目）`:`From weeks/months-style public or private waits toward same-/next-day international pathway scheduling (procedure-dependent)`}</p>`}
        </div>
      `;let A=[`Procedures: ${b.join(`, `)}`,`Departure: ${t?i.labelZh:i.labelEn} (${i.minsMin}-${i.minsMax} min)`,`Zhuhai clinical ref: US$${h}-${g}`,`HK private ref: US$${_}-${v}`,`Travel ref: US$${C}-${w}`,`Currency display: ${a}`,m?`Elderly voucher toggle: ON (clinical fees only)`:`Elderly voucher toggle: OFF`,`Estimated savings vs HK private (after travel): US$${D}-${O}`].join(`
`);c.textContent=A,s.classList.remove(`hidden`);let j=document.querySelector(`#calc-enquire textarea[name="message"]`);j instanceof HTMLTextAreaElement&&!j.dataset.touched&&(j.value=A)};e.addEventListener(`change`,p);let m=document.querySelector(`#calc-enquire textarea[name="message"]`);m instanceof HTMLTextAreaElement&&m.addEventListener(`input`,()=>{m.dataset.touched=`1`}),s.addEventListener(`click`,()=>{let e=document.querySelector(`#calc-enquire textarea[name="message"]`);e instanceof HTMLTextAreaElement&&c.textContent&&(e.value=c.textContent,e.dataset.touched=`1`)}),p()}