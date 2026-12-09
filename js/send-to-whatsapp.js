(() => {
  const form = document.querySelector('.whats-form');
  const input = form?.querySelector('.whats-input');
  if (!input) return;
  const openChat = event => {
    event.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    const text = 'السلام عليكم، عايز أتابع عروض سفير الحرمين. رقم واتساب: ' + input.value.trim();
    window.location.assign('https://wa.me/201150337383?text=' + encodeURIComponent(text));
  };
  form.addEventListener('submit', openChat);
  form.querySelector('.send-btn[type=button]')?.addEventListener('click', openChat);
})();
