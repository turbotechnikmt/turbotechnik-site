/* Floating "Group" return button for company pages (Smart Cloud, TurboTechnik, IPS). */
(function () {
  function addGroupReturn() {
    if (!document.body || document.querySelector('.group-return')) return;
    var style = document.createElement('style');
    style.textContent =
      '.group-return{position:fixed;left:22px;bottom:22px;z-index:9999;display:inline-flex;align-items:center;gap:11px;padding:11px 19px 11px 15px;border-radius:999px;background:linear-gradient(135deg,rgba(8,47,71,.94),rgba(3,22,36,.94));border:1px solid rgba(37,230,255,.45);color:#fff;font:700 14px/1 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.05em;text-decoration:none;backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);box-shadow:0 16px 38px rgba(0,0,0,.45),0 0 0 4px rgba(37,230,255,.08),inset 0 1px 0 rgba(255,255,255,.18);transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}' +
      '.group-return:hover{transform:translateY(-3px);border-color:rgba(37,230,255,.9);box-shadow:0 22px 46px rgba(0,0,0,.5),0 0 0 5px rgba(37,230,255,.14),inset 0 1px 0 rgba(255,255,255,.22)}' +
      '.group-return:focus-visible{outline:2px solid #25e6ff;outline-offset:3px}' +
      '.group-return .gr-arrow{font-size:17px;line-height:1;color:#25e6ff;transition:transform .25s ease}' +
      '.group-return:hover .gr-arrow{transform:translateX(-3px)}' +
      '.group-return .gr-dots{display:inline-flex;gap:4px}' +
      '.group-return .gr-dots i{width:7px;height:7px;border-radius:50%;display:block}' +
      '.group-return .gr-dots i:nth-child(1){background:#25e6ff}' +
      '.group-return .gr-dots i:nth-child(2){background:#2ee6a8}' +
      '.group-return .gr-dots i:nth-child(3){background:#ffb02e}' +
      '@media(max-width:640px){.group-return{left:16px;bottom:16px;padding:10px 16px 10px 13px;font-size:13px}}' +
      '@media(prefers-reduced-motion:reduce){.group-return,.group-return .gr-arrow{transition:none}}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.className = 'group-return';
    a.href = 'https://turbotechnikmt.com/';
    a.setAttribute('aria-label', 'Back to Group');
    a.innerHTML = '<span class="gr-arrow" aria-hidden="true">&larr;</span><span>Group</span><span class="gr-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addGroupReturn);
  } else {
    addGroupReturn();
  }
})();
