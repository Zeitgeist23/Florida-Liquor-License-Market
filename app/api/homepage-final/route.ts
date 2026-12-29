export const dynamic = "force-dynamic";

const menuStyles = `<style id="home-list-license-menu-styles">
.primary-nav .home-buyer-match-link{color:#f6a700!important;font-weight:800!important;white-space:nowrap}
.primary-nav .home-buyer-match-link:focus-visible{outline:2px solid #f6a700;outline-offset:5px}
@media(min-width:821px){.site-header .primary-nav:has(.home-buyer-match-link){gap:clamp(10px,1.5vw,26px)!important}}
.site-header,.site-header .header-actions{overflow:visible!important}
.header-actions .home-contact-wrap{position:relative;display:inline-flex;align-items:center;flex:0 0 auto;padding-bottom:9px;margin-bottom:-9px}
.header-actions .home-contact-wrap::after{content:"";position:absolute;top:100%;left:0;width:100%;height:10px}
.header-actions .home-contact-menu{position:absolute;top:100%;left:0;z-index:50020;display:none;width:205px;padding:6px;border:1px solid #f6a700;border-radius:7px;background:#061728;box-shadow:0 18px 42px rgba(0,0,0,.46)}
.header-actions .home-contact-wrap:hover .home-contact-menu,.header-actions .home-contact-wrap:focus-within .home-contact-menu{display:grid;gap:4px}
.header-actions .home-contact-menu::before{content:"";position:absolute;top:-6px;left:34px;width:10px;height:10px;transform:rotate(45deg);border-left:1px solid #f6a700;border-top:1px solid #f6a700;background:#061728}
.header-actions .home-contact-menu a{position:relative;z-index:1;display:flex;align-items:center;gap:8px;width:100%;min-height:46px;padding:0 14px;border:1px solid rgba(255,255,255,.10);border-radius:5px;background:#0b2134;color:#fff!important;font:800 13px/1 Arial,Helvetica,sans-serif;text-decoration:none!important;text-transform:none!important;white-space:nowrap}
.header-actions .home-contact-menu a span{color:#f6a700;font-size:14px}
.header-actions .home-contact-menu a:hover,.header-actions .home-contact-menu a:focus-visible{background:#112c43;border-color:#f6a700;color:#f6a700!important;outline:none;transform:translateY(-1px)}
.header-actions .home-list-license-wrap{position:relative;display:inline-flex;align-items:center;flex:0 0 auto}
.header-actions .home-list-license-wrap::after{content:"";position:absolute;top:100%;right:0;width:100%;height:10px}
.header-actions .home-list-license-trigger{appearance:none;-webkit-appearance:none;font-family:inherit;cursor:default}
.header-actions .home-list-license-menu{position:absolute;top:100%;right:0;z-index:50000;display:none;width:290px;padding:6px;border:1px solid #f6a700;border-radius:7px;background:#061728;box-shadow:0 18px 42px rgba(0,0,0,.42)}
.header-actions .home-list-license-wrap:hover .home-list-license-menu,.header-actions .home-list-license-wrap:focus-within .home-list-license-menu{display:grid;gap:2px}
.header-actions .home-list-license-menu a{display:block;width:100%;padding:11px 12px;border-radius:4px;color:#f6a700!important;font:800 13.5px/1.25 Arial,Helvetica,sans-serif;text-decoration:none!important;text-transform:none!important;white-space:nowrap}
.header-actions .home-list-license-menu a:hover,.header-actions .home-list-license-menu a:focus-visible{background:#f6a700;color:#061728!important;outline:none}
.site-header .header-actions>a.btn-outline,.site-header .header-actions .home-list-license-trigger{transition:color .18s ease,background .18s ease,border-color .18s ease,box-shadow .18s ease,transform .18s ease}
.site-header .header-actions>a.btn-outline:hover,.site-header .header-actions>a.btn-outline:focus-visible{color:#061728!important;background:#f6a700!important;border-color:#ffb400!important}
.site-header .header-actions>a.btn-outline:hover,.site-header .header-actions>a.btn-outline:focus-visible,.site-header .header-actions .home-list-license-wrap:hover .home-list-license-trigger,.site-header .header-actions .home-list-license-wrap:focus-within .home-list-license-trigger{box-shadow:0 0 0 2px rgba(255,180,0,.18),0 7px 18px rgba(246,167,0,.32)!important;transform:translateY(-1px) scale(1.03)!important;outline:none}
footer .fllm-footer-phone{display:inline-flex;align-items:center;color:#f3f7fa!important;font-weight:800;text-decoration:none!important;white-space:nowrap}
footer .fllm-footer-phone::before{content:none;display:none}
footer .fllm-footer-phone:hover,footer .fllm-footer-phone:focus-visible{color:#f1a600!important;outline:none}
@media(max-width:899px){.header-actions .home-list-license-menu{right:50%;width:min(290px,calc(100vw - 28px));transform:translateX(50%)}.header-actions .home-list-license-menu a{white-space:normal}}
</style>`;

const installerScript = `<script id="home-list-license-menu-installer">
(function(){
  var SELF='/sell-your-license?method=self#listing-options';
  var HELP='/sell-your-license#broker-assistance';
  var BROKER='/brokers/list-your-license';

  function text(el){return (el&&el.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase();}

  function makeLink(label,href){
    var a=document.createElement('a');
    a.href=href;
    a.textContent=label;
    a.setAttribute('role','menuitem');
    return a;
  }

  function install(){
    var nav=document.querySelector('.site-header .primary-nav');
    if(nav&&!nav.querySelector('.home-buyer-match-link')){
      var buyerLink=document.createElement('a');
      buyerLink.className='home-buyer-match-link';
      buyerLink.href='/florida-business-buyer-match';
      buyerLink.textContent='Find a Business';
      nav.prepend(buyerLink);
    }
    var actions=document.querySelector('.site-header .header-actions');
    if(!actions)return;

    if(actions.querySelector('.home-list-license-wrap'))return;

    var oldLink=Array.prototype.find.call(actions.querySelectorAll('a'),function(a){
      return text(a)==='list your license';
    });
    if(!oldLink)return;

    var wrap=document.createElement('div');
    wrap.className='home-list-license-wrap';

    var button=document.createElement('button');
    button.type='button';
    button.className='btn btn-gold home-list-license-trigger';
    button.textContent='List Your License';
    button.setAttribute('aria-haspopup','menu');
    button.setAttribute('aria-label','List your license options');

    var menu=document.createElement('div');
    menu.className='home-list-license-menu';
    menu.setAttribute('role','menu');
    menu.setAttribute('aria-label','List your license options');
    menu.appendChild(makeLink('Self-Directed Seller',SELF));
    menu.appendChild(makeLink('Request Broker Help',HELP));
    menu.appendChild(makeLink('For Brokers — List a Client License',BROKER));

    wrap.appendChild(button);
    wrap.appendChild(menu);
    oldLink.replaceWith(wrap);
  }

  function start(){
    install();
    setTimeout(install,100);
    setTimeout(install,500);
    setTimeout(install,1200);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();

  window.addEventListener('load',start);
  window.addEventListener('pageshow',start);

  new MutationObserver(function(){install();}).observe(document.documentElement,{childList:true,subtree:true});
})();
</script>`;

const contactMenuInstallerScript = `<script id="home-contact-menu-installer">
(function(){
  function text(el){return (el&&el.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase();}

  function makeContactLink(label,href,icon){
    var a=document.createElement('a');
    a.href=href;
    var iconSpan=document.createElement('span');
    iconSpan.setAttribute('aria-hidden','true');
    iconSpan.textContent=icon;
    a.appendChild(iconSpan);
    a.appendChild(document.createTextNode(label));
    return a;
  }

  function install(){
    var actions=document.querySelector('.site-header .header-actions');
    if(!actions)return;
    if(actions.querySelector('.home-contact-wrap'))return;

    var oldLink=Array.prototype.find.call(actions.querySelectorAll('a'),function(a){
      return text(a)==='contact us';
    });
    if(!oldLink)return;

    var wrap=document.createElement('div');
    wrap.className='home-contact-wrap';

    oldLink.parentNode.insertBefore(wrap,oldLink);
    wrap.appendChild(oldLink);

    var menu=document.createElement('div');
    menu.className='home-contact-menu';
    menu.setAttribute('aria-label','Contact Florida Liquor License Market');
    menu.appendChild(makeContactLink('Email FLLM','/contact','✉'));
    menu.appendChild(makeContactLink('(407) 589-5522','tel:+14075895522','☎'));
    wrap.appendChild(menu);
  }

  function start(){
    install();
    setTimeout(install,100);
    setTimeout(install,500);
    setTimeout(install,1200);
    setTimeout(install,2500);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();

  window.addEventListener('load',start);
  window.addEventListener('pageshow',start);
  new MutationObserver(function(){install();}).observe(document.documentElement,{childList:true,subtree:true});
})();
</script>`;

const footerPhoneInstallerScript = `<script id="home-footer-phone-installer">
(function(){
  var LABEL='(407) 589-5522';
  var HREF='tel:+14075895522';
  function install(){
    document.querySelectorAll('footer').forEach(function(footer){
      var company=Array.from(footer.querySelectorAll('strong')).find(function(el){return el.textContent.trim().toLowerCase()==='company';});
      if(company && !footer.querySelector('a[href="https://www.franxplore.com/"]')){
        var fx=document.createElement('a');
        fx.href='https://www.franxplore.com/';
        fx.textContent='FranXplore · Franchise Consulting';
        fx.dataset.fxpRelated='true';
        company.parentElement.appendChild(fx);
      }
      if(footer.querySelector('[data-fllm-footer-phone],a[href="tel:+14075895522"]')||(footer.textContent||'').indexOf(LABEL)!==-1)return;
      var a=document.createElement('a');
      a.href=HREF;
      a.textContent=LABEL;
      a.className='fllm-footer-phone';
      a.setAttribute('data-fllm-footer-phone','true');
      a.setAttribute('aria-label','Call Florida Liquor License Market at 407 589 5522');
      var copyright=footer.querySelector('.copyright');
      if(copyright){copyright.appendChild(a);return;}
      var candidates=Array.prototype.filter.call(footer.querySelectorAll('span,small,p,div'),function(el){
        return /©(?:\\s+2026)?\\s+Florida Liquor License Market/i.test((el.textContent||'').trim());
      }).sort(function(x,y){return (x.textContent||'').length-(y.textContent||'').length;});
      if(candidates[0]){candidates[0].insertAdjacentElement('afterend',a);return;}
      footer.appendChild(a);
    });
  }
  function start(){install();setTimeout(install,100);setTimeout(install,500);setTimeout(install,1200);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
  window.addEventListener('load',start);
  window.addEventListener('pageshow',start);
  new MutationObserver(install).observe(document.documentElement,{childList:true,subtree:true});
})();
</script>`;

const calculatorLinkFixScript = `<script id="home-finance-calculator-link-fix">
(function(){
  var TARGET='/financing/loan-payment-calculator';
  function fix(){
    document.querySelectorAll('a').forEach(function(a){
      var label=(a.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase();
      if(label==='loan payment calculator') a.setAttribute('href',TARGET);
    });
  }
  function start(){fix();setTimeout(fix,50);setTimeout(fix,200);setTimeout(fix,700);setTimeout(fix,1600);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
  window.addEventListener('load',start);
  window.addEventListener('pageshow',start);
  new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});
})();
</script>`;

function injectEnhancement(html: string) {
  let updated = html;
  // Publish the official seal as a crawlable square PNG, including for the mirrored homepage.
  updated = updated.replace(/<link\b[^>]*\brel=["']icon["'][^>]*>/i,
    '<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png" />');

  if (!updated.includes('class="home-buyer-match-link"')) {
    updated = updated.replace(/(<nav\b[^>]*class="[^"]*\bprimary-nav\b[^"]*"[^>]*>)/i,
      '$1<a class="home-buyer-match-link" href="/florida-business-buyer-match">Find a Business</a>');
  }
  if (!updated.includes('data-fllm-footer-phone="true"')) {
    const phoneMarkup = '<a class="fllm-footer-phone" data-fllm-footer-phone="true" href="tel:+14075895522" aria-label="Call Florida Liquor License Market at 407 589 5522">(407) 589-5522</a>';
    updated = updated.replace(
      /(© 2026 Florida Liquor License Market\. All rights reserved\.)(<\/div>)/,
      `$1${phoneMarkup}$2`,
    );
    updated = updated.replace(
      /(© Florida Liquor License Market)(<\/span>|<\/div>)/,
      `$1${phoneMarkup}$2`,
    );
  }
  if (!updated.includes('id="home-list-license-menu-styles"')) {
    updated = updated.replace("</head>", `${menuStyles}</head>`);
  }
  if (!updated.includes('id="home-list-license-menu-installer"')) {
    updated = updated.replace("</body>", `${installerScript}</body>`);
  }
  if (!updated.includes('id="home-finance-calculator-link-fix"')) {
    updated = updated.replace("</body>", `${calculatorLinkFixScript}</body>`);
  }
  if (!updated.includes('id="home-contact-menu-installer"')) {
    updated = updated.replace("</body>", `${contactMenuInstallerScript}</body>`);
  }
  if (!updated.includes('id="home-footer-phone-installer"')) {
    updated = updated.replace("</body>", `${footerPhoneInstallerScript}</body>`);
  }
  if (!updated.includes('data-fxp-related="true"')) {
    updated = updated.replace(/<strong>Company<\/strong>/i, (heading) =>
      heading + '<a href="https://www.franxplore.com/" data-fxp-related="true">FranXplore · Franchise Consulting</a>');
  }
  return updated;
}

export async function GET(request: Request) {
  const sourceUrl = new URL("/api/homepage-with-buy-menu", request.url);
  sourceUrl.searchParams.set("home-list-menu-source", "1");

  const response = await fetch(sourceUrl, { cache: "no-store" });
  const sourceHtml = await response.text();

  if (!response.ok) {
    return new Response(sourceHtml, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") ?? "text/html; charset=utf-8",
      },
    });
  }

  return new Response(injectEnhancement(sourceHtml), {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
