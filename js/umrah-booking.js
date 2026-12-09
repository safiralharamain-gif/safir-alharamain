(() => {
  const form = document.getElementById('umrah-enquiry');
  if (!form) return;
  const submit = form.querySelector('button[type=submit]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('enquiry-name');
    const phone = document.getElementById('enquiry-phone');
    const month = document.getElementById('enquiry-month');
    const travelers = document.getElementById('enquiry-travelers');
    if (!name.value.trim()) { name.setCustomValidity('اكتب اسمك'); name.reportValidity(); return; }
    const digits = phone.value.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) & 15)).replace(/[\s()\-+]/g, '');
    if (!/^\d{7,15}$/.test(digits)) { phone.setCustomValidity('اكتب رقم موبايل صحيح'); phone.reportValidity(); return; }
    const message = ['السلام عليكم، عايز أستفسر عن حجز عمرة.', 'الاسم: ' + name.value.trim(), 'الموبايل: ' + phone.value.trim(), 'الشهر: ' + month.value, 'عدد المسافرين: ' + travelers.value].join('\n');
    window.location.assign('https://wa.me/201150337383?text=' + encodeURIComponent(message));
  });
  if (submit) submit.disabled = false;
  for (const id of ['enquiry-name', 'enquiry-phone']) {
    document.getElementById(id).addEventListener('input', event => event.target.setCustomValidity(''));
  }
})();
