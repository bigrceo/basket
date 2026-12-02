/* Single brand config. Change name, ticker, colour, links and CA here only. */
window.BRAND={
  name:'BASKET',
  ticker:'BASKET',
  tagline:'The Mag 7 stock perps on Hyperliquid, as one live basket.',
  accent:'#FF5B1F',
  x:'https://x.com/basket_ely',
  github:'https://github.com/bigrceo/basket',
  ca:'0x3a52bfe5c1c9821ea91c707467c386ae437ef500', /* set by scripts/set-ca.sh */
  chain:'elysium'
};
window.BRAND.mark='<path d="M6 30h52l-6 28H12z"/><rect x="16" y="6" width="8" height="20"/><rect x="28" y="12" width="8" height="14"/><rect x="40" y="2" width="8" height="24"/>';
window.BRAND.svg=`<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><g fill="currentColor">${window.BRAND.mark}</g><g fill="var(--bg,#0A0706)"><rect x="8" y="38" width="48" height="3.5"/><rect x="10" y="47" width="44" height="3.5"/></g></svg>`;
/* AI logo slot: /art/logo.png (square). Falls back to the vector mark until it exists. */
window.BRAND.logo=`<img class="logo" src="/art/logo.png" alt="" onerror="this.outerHTML=window.BRAND.svg">`;
(()=>{const b=window.BRAND,d=document;
const XI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zm-1.3 19.5h2L6.5 3.2H4.3z"/></svg>';
const GI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';
const social=()=>`<a href="${b.x}" target="_blank" rel="noopener" aria-label="${b.name} on X">${XI}</a><a href="${b.github}" target="_blank" rel="noopener" aria-label="${b.name} on GitHub">${GI}</a>`;
d.documentElement.style.setProperty('--signal',b.accent);
const apply=()=>{d.title=d.title.replace(/BRAND/g,b.name);
for(const el of d.querySelectorAll('[data-brand]'))el.textContent=b[el.dataset.brand]||el.textContent;
for(const el of d.querySelectorAll('.brand'))if(!el.querySelector('.logo'))el.insertAdjacentHTML('afterbegin',b.logo);
for(const el of d.querySelectorAll('[data-social]'))el.innerHTML=social();
for(const el of d.querySelectorAll('footer[data-site]'))el.innerHTML=`<div class="sf-brand"><b class="sf-name">$${b.ticker}</b><p>${b.tagline}</p></div><nav class="sf-links" aria-label="Footer"><a href="/">The basket</a><a href="/how">How it works</a><a href="/how#tokenomics">Tokenomics</a><a href="https://github.com/bigrceo/basket" target="_blank" rel="noopener">Source code</a></nav><div class="sf-social">${social()}</div><p class="sf-small">CA: ${b.ca?`<span class="sf-ca">${b.ca}</span>`:'coming soon'} · Prices: Hyperliquid HIP-3 stock perps (dex xyz), public API. Nothing simulated. $${b.ticker} is a memecoin on Elysium (chain 99901). It does not hold the stocks or the perps. Not financial advice.</p>`;
const ca=d.getElementById('caValue');if(ca)ca.textContent=b.ca||'coming soon';};
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',apply):apply();})();
