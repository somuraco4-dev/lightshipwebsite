document.querySelectorAll('[data-email-user][data-email-domain]').forEach((button) => {
  button.addEventListener('click', () => {
    const address = `${button.dataset.emailUser}@${button.dataset.emailDomain}`;
    const link = document.createElement('a');
    link.className = button.className.replace('email-reveal', '').trim();
    link.href = `mailto:${address}`;
    link.textContent = address;
    link.setAttribute('aria-label', `${address}へメールを送る`);
    button.replaceWith(link);
  }, { once: true });
});
