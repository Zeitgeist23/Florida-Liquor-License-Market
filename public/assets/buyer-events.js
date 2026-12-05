(() => {
  const measurementId = document.currentScript?.dataset.measurementId;
  // The standalone contact page is served outside the Next.js layout.
  if (measurementId && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { page_location: location.origin + location.pathname });
    const loader = document.createElement("script");
    loader.async = true;
    loader.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(loader);
  }
  document.addEventListener("click", event => {
    const phone = event.target instanceof Element && event.target.closest('a[href^="tel:"]');
    if (phone && /^\/(counties|listings|business-market|contact)(\/|$)/.test(location.pathname)) {
      window.gtag?.("event", "buyer_phone_click", { page_path: location.pathname });
    }
  }, true);

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches(".contact-page-form")) return;
    const fields = new FormData(form);
    const reference = fields.get("listing_reference");
    if (!reference || fields.get("_honey")) return;
    const observer = new MutationObserver(() => {
      if (form.querySelector(".contact-status.sent")) {
        window.gtag?.("event", "generate_lead", { listing_reference: reference, listing_county: fields.get("listing_county") });
        observer.disconnect();
      } else if (form.querySelector(".contact-status.error")) {
        observer.disconnect();
      }
    });
    observer.observe(form, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }, true);
})();
