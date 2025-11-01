document.addEventListener('DOMContentLoaded', () => {
  // الايميل اللي عايز توصلك عليه الرسالة
  const targetEmail = 'ah.wa.ah12@gmail.com';

  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // نجمع القيم من الحقول
      const name = form.querySelector('input[name="name"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const message = form.querySelector('textarea[name="message"]').value.trim();

      // نجهز العنوان والمحتوى
      const subject = `رسالة جديدة من ${name || 'زائر'}`;
      const body = 
        `الاسم: ${name || 'غير محدد'}%0D%0A` +
        `الإيميل: ${email || 'غير محدد'}%0D%0A%0D%0A` +
        `الرسالة:%0D%0A${message || '---'}`;

      // إنشاء رابط mailto
      const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

      // فتح البريد الافتراضي
      window.location.href = mailto;

      // اختيارياً: تمسح الفورم
      form.reset();
    });
  }
});
