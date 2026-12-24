/* Exit gate: floating Group return, top right, blue (Smart Cloud, TurboTechnik, IPS). */
(function () {
  function addGroupReturn() {
    if (!document.body || document.querySelector('.group-return')) return;
    var style = document.createElement('style');
    style.textContent =
      '.group-return{position:fixed;top:88px;right:22px;left:auto;bottom:auto;z-index:9999;display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#0b3d91,#1677ff);color:#fff!important;text-decoration:none;font:700 14px/1.2 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;border:1px solid rgba(56,189,248,.65);box-shadow:0 10px 28px rgba(22,119,255,.38);transition:transform .2s ease,box-shadow .2s ease}' +
      '.group-return:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(22,119,255,.5)}' +
      '.group-return:focus-visible{outline:2px solid #38bdf8;outline-offset:3px}' +
      '.group-return .gr-arrow{font-size:17px;line-height:1;color:#bae6fd;transition:transform .2s ease}' +
      '.group-return:hover .gr-arrow{transform:translate(2px,-2px)}' +
      '.group-return .gr-dots{display:inline-flex;gap:5px;align-items:center}' +
      '.group-return .gr-dots i{width:7px;height:7px;border-radius:50%;display:block}' +
      '.group-return .gr-dots i:nth-child(1){background:#38bdf8}' +
      '.group-return .gr-dots i:nth-child(2){background:#60a5fa}' +
      '.group-return .gr-dots i:nth-child(3){background:#dbeafe}' +
      '@media(max-width:640px){.group-return{top:78px;right:14px;left:auto;padding:9px 13px;font-size:13px}}' +
      '@media(prefers-reduced-motion:reduce){.group-return,.group-return .gr-arrow{transition:none}}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.className = 'group-return';
    a.href = 'https://turbotechnikmt.com/';
    a.setAttribute('aria-label', 'Exit to Group');
    a.innerHTML = '<span class="gr-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>المجموعة</span><span class="gr-arrow" aria-hidden="true">\u2197</span>';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addGroupReturn);
  } else {
    addGroupReturn();
  }
})();
/* Colors from each logo, not forced blue: Smart cyan, Turbo orange, IPS green-cyan on neutral dark. */
(function(){function logoColors(){var s=document.createElement('style');s.textContent='.group-return{background:linear-gradient(135deg,#07111f,#101c2c)!important;border-color:rgba(255,255,255,.28)!important;box-shadow:0 10px 28px rgba(0,0,0,.42)!important}.group-return .gr-arrow{color:#fff!important}.group-return .gr-dots i:nth-child(1){background:#35b6ff!important}.group-return .gr-dots i:nth-child(2){background:#ff8a3d!important}.group-return .gr-dots i:nth-child(3){background:#3ddc97!important}';document.head.appendChild(s)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',logoColors);else logoColors()})();
