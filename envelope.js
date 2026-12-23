(() => {
  const envelope = document.getElementById('envelope');
  const envelopeBox = envelope?.querySelector('.envelope');
  const letter = document.getElementById('letter');

  if (!envelope || !envelopeBox || !letter) return;

  let isOpened = false;

  function openLetter() {
    if (isOpened) return;
    isOpened = true;

    envelope.classList.add('is-opening');
    envelopeBox.setAttribute('aria-expanded', 'true');
    letter.classList.add('is-visible');

    window.setTimeout(() => {
      envelope.hidden = true;
    }, 900);
  }

  envelopeBox.addEventListener('click', openLetter);
  envelopeBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLetter();
    }
  });
})();
