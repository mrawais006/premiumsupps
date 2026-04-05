// ========================================
// PREMIUM SUPPS AUSTRALIA — COMING SOON
// ========================================

function handleNotify(form) {
  const input = form.querySelector('input');
  const btn = form.querySelector('button');
  const email = input.value;

  if (!email) return;

  btn.textContent = 'Subscribed!';
  btn.classList.remove('btn-primary');
  btn.classList.add('btn-success');
  input.value = '';
  input.disabled = true;
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Notify Me';
    btn.classList.remove('btn-success');
    btn.classList.add('btn-primary');
    input.disabled = false;
    btn.disabled = false;
  }, 3000);
}
