// Keep opt-in fields out of broker messages, form relays and SMS consent.
(() => {
  const counties = "Alachua County,Baker County,Bay County,Bradford County,Brevard County,Broward County,Calhoun County,Charlotte County,Citrus County,Clay County,Collier County,Columbia County,DeSoto County,Dixie County,Duval County,Escambia County,Flagler County,Franklin County,Gadsden County,Gilchrist County,Glades County,Gulf County,Hamilton County,Hardee County,Hendry County,Hernando County,Highlands County,Hillsborough County,Holmes County,Indian River County,Jackson County,Jefferson County,Lafayette County,Lake County,Lee County,Leon County,Levy County,Liberty County,Madison County,Manatee County,Marion County,Martin County,Miami-Dade County,Monroe County,Nassau County,Okaloosa County,Okeechobee County,Orange County,Osceola County,Palm Beach County,Pasco County,Pinellas County,Polk County,Putnam County,Santa Rosa County,Sarasota County,Seminole County,St. Johns County,St. Lucie County,Sumter County,Suwannee County,Taylor County,Union County,Volusia County,Wakulla County,Walton County,Washington County".split(",");
  const types = ["4COP Quota", "3PS Quota / Package Store"];
  const mounted = new WeakSet();
  function notice(message, failed) {
    const box = document.createElement("div");
    box.setAttribute("role", "status");
    box.style.cssText = "position:fixed;bottom:18px;right:18px;max-width:min(360px,90vw);padding:16px;border-radius:10px;background:#102a43;color:white;z-index:2147483647";
    const link = document.createElement("a");
    link.href = "/license-alerts";
    link.style.cssText = "color:white;text-decoration:underline";
    link.textContent = message;
    box.append(link);
    document.body.append(box);
    setTimeout(() => box.remove(), failed ? 16000 : 7000);
  }

  function mount(slot) {
    const form = slot.closest("form");
    if (!form || mounted.has(slot)) return;
    mounted.add(slot);
    const es = slot.dataset.lang === "es";
    const tr = (en, sp) => es ? sp : en;
    const read = key => String(form.elements.namedItem(key)?.value || "").trim();
    slot.style.cssText = "grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;padding:10px 12px;background:#f1f7fa;color:#112f4c;border-radius:8px;margin:5px 0";
    slot.innerHTML = '<label style="display:flex;flex-direction:row;align-items:flex-start;gap:9px;margin:0;cursor:pointer;text-transform:none;color:#112f4c;font:500 14px/1.45 system-ui">' +
      '<input type="checkbox" autocomplete="off" style="width:18px;height:18px;min-height:18px;flex:none;margin:1px 0;appearance:auto;accent-color:#15625f">' +
      tr("Email me free FLLM liquor license alerts (optional). Unsubscribe anytime.", "Recibir alertas gratuitas de licencias de FLLM por correo (opcional). Puedo cancelar en cualquier momento.") + '</label>';
    const check = slot.querySelector("input");
    const fields = document.createElement("div");
    fields.hidden = true;
    slot.append(fields);
    function select(title, options) {
      const el = document.createElement("select");
      el.setAttribute("aria-label",title);
      el.style.cssText = "width:100%;height:auto;box-sizing:border-box;font-size:16px;margin-top:7px;padding:8px;color:#112f4c;background:white;border:1px solid #99b4c4;border-radius:5px";
      options.forEach(label => el.add(new Option(label,label)));
      fields.append(el);
      return el;
    }
    const county = select(tr("Alert county","Condado"), counties);
    county.insertBefore(new Option(tr("Choose alert county","Seleccione el condado"),""),county.firstChild);
    const type = select(tr("Alert type","Tipo de licencia"), [tr("Both 4COP and 3PS","4COP y 3PS"), ...types]);
    const contact = form.matches(".contact-page-form");
    function refresh() {
      slot.hidden = (contact && /sell|career/i.test(read("inquiry_type"))) || read("guide_interest") === "Seller";
      if (slot.hidden) check.checked = false;
      fields.hidden = !check.checked;
      county.required = check.checked;
      if (!check.checked) return;
      const place = read("listing_county") || read("preferred_county") || read("county") || slot.dataset.county || read("listing_requested");
      const match = counties.find(c => c.toLowerCase().replace(/ county$/, "") === place.toLowerCase().replace(/ county$/, ""))
        || counties.find(c => place.toLowerCase().includes(c.toLowerCase()));
      county.value = match || "";
    }
    check.addEventListener("change",refresh);
    const lifetime = new AbortController();
    slot.disposeOptIn = () => lifetime.abort();
    const listen = (event, fn, capture = false) => form.addEventListener(event,fn,{capture,signal:lifetime.signal});
    listen("change", e => {
      if (["inquiry_type","guide_interest","preferred_county","county"].includes(e.target.name)) refresh();
    });
    listen("reset", () => { check.checked = false; refresh(); });
    refresh();
    let snapshot;
    listen("submit", () => {
      snapshot = null;
      if (!check.checked || slot.hidden || !county.value || read("_honey") || form.matches(":invalid")) return;
      if (form.querySelector("textarea[name=message]") && !read("message")) return;
      snapshot = { source:"buyer-inquiry", consent:true, name:read("name") || read("first_name") || read("firstName"),
        email:read("email"), counties:[county.value], licenseTypes:type.selectedIndex ? [type.value] : types };
      if (contact) activate();
    }, true);
    async function activate() {
      if (!snapshot || !check.checked || !slot.isConnected) return;
      const data = snapshot;
      snapshot = null;
      try {
        const res = await fetch("/api/license-alerts", {method:"POST", headers:{"Content-Type":"application/json"},
          body:JSON.stringify(data), keepalive:true});
        if (!res.ok || !(await res.json()).ok) throw Error();
        check.checked = false;
        refresh();
        notice(tr("Free license alerts active for ","Alertas activas para ") + data.counties[0],false);
      } catch {
        notice(tr("License alerts could not be confirmed. Sign up here.", "No se pudieron confirmar las alertas. Inscríbase aquí."),true);
      }
    }
    if (!contact) listen("fllm-inquiry-accepted", activate);
  }
  function scan() {
    if (!window.document) return;
    const contact = document.querySelector("form.contact-page-form");
    if (contact && !new URLSearchParams(location.search).has("careers") && !contact.querySelector("[data-license-optin]")) {
      const slot = document.createElement("div");
      slot.dataset.licenseOptin = "";
      contact.querySelector(".contact-submit")?.before(slot);
    }
    document.querySelectorAll("[data-license-optin]").forEach(mount);
  }
  scan();
  new MutationObserver(records => {
    for (const r of records) for (const node of r.removedNodes) {
      if (node.nodeType !== 1 || node.isConnected) continue;
      node.disposeOptIn?.();
      node.querySelectorAll("[data-license-optin]").forEach(el => el.disposeOptIn?.());
    }
    if (records.some(r => r.addedNodes.length)) scan();
  }).observe(document.body,{childList:true,subtree:true});
})();
