// Each gift has one button, one wrapping style and one destination.
function startChristmasCard(source) {
  const card = CardSettings.normalize(source);
  const colors = CardColors.apply(card.colors);
  // Also support the original {name} spelling in previously saved cards.
  const format = text => text.replace(/\[name\]|\{name\}/g, () => card.recipient);
  const bearText = card.bearText ? format(card.bearText) : card.recipient;
  const gifts = [
    { name: 'flowers', paper: colors.leftPaper, ribbon: colors.leftRibbon, height: 1.68, yaw: -0.48 },
    { name: 'letter', paper: colors.middlePaper, ribbon: colors.middleRibbon, height: 1.56, yaw: 0.29 },
    { name: 'heart', paper: colors.rightPaper, ribbon: colors.rightRibbon, height: 1.88, yaw: 0.68 },
  ];
  const byId = id => document.getElementById(id);
  const home = byId('christmas');
  const flowers = byId('flowers');
  const heart = byId('surprise');
  const exit = byId('exit');
  const canvas = byId('gl');
  const bouquetLabel = canvas.getAttribute('aria-label');
  const buttons = [...document.querySelectorAll('.present')];

  // Write plain text, including quotes, emojis and angle brackets in the letter.
  document.title = format(card.greeting);
  byId('title').textContent = format(card.title);
  byId('badge').textContent = format(card.flowerCaption);
  byId('name').textContent = card.heartText ? format(card.heartText) : card.recipient;
  byId('note').lang = card.language;
  byId('greeting').textContent = format(card.greeting);
  for (const message of card.messages) {
    const paragraph = document.createElement('p');
    paragraph.textContent = format(message);
    byId('signoff').before(paragraph);
  }
  for (const id of ['signoff', 'signature']) {
    byId(id).textContent = format(card.signoff);
    byId(id).hidden = !card.signoff;
  }
  heart.setAttribute('aria-label', 'A surprise for ' + card.recipient);
  byId('mail').setAttribute('aria-label', 'A letter for ' + card.recipient);
  setupMusic(card.music);

  // Re-measure only visible text. Use the original type size for short names.
  function fitText(id, width) {
    const el = byId(id);
    el.style.fontSize = '';
    el.style.maxWidth = '';
    el.style.whiteSpace = '';
    el.style.overflowWrap = '';
    if (el.scrollWidth > width) {
      const size = parseFloat(getComputedStyle(el).fontSize);
      const target = size * width / el.scrollWidth;
      el.style.fontSize = Math.max(12, target) + 'px';
      if (target < 12) {
        el.style.maxWidth = width + 'px';
        el.style.whiteSpace = 'normal';
        el.style.overflowWrap = 'anywhere';
      }
    }
  }
  function fitLabels() {
    if (!home.hidden) fitText('title', innerWidth * 0.94);
    if (!heart.hidden) fitText('name', byId('sky').clientWidth * 0.55);
    if (!flowers.hidden) fitText('badge', innerWidth - 136);
  }
  window.addEventListener('resize', fitLabels);
  fitLabels();

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const presents = createPresents(buttons, gifts);
  const tree = createTree(byId('ascii'), presents, motion, colors);
  const particles = createParticles(canvas, motion, colors);
  const opening = createOpening(byId('unwrap'), gifts, motion, colors, bearText);
  const showLetter = createLetter(returnHome, motion, colors);
  let scene = 'tree';
  let selected = 0;

  function returnHome() {
    scene = 'tree';
    particles.stop();
    flowers.hidden = heart.hidden = exit.hidden = true;
    flowers.inert = home.inert = false;
    home.hidden = false;
    fitLabels();
    tree.refresh();
    buttons[selected].focus({ preventScroll: true });
  }

  function showHeart() {
    heart.hidden = false;
    fitLabels();
    byId('sky').prepend(canvas);
    canvas.setAttribute('aria-label', 'A heart of lights for ' + card.recipient + '.');
    heart.classList.remove('in');
    void heart.offsetWidth;
    heart.classList.add('in');
    particles.show('heart');
  }

  function reveal(name) {
    home.hidden = true;
    if (name === 'letter') {
      showLetter();
    } else if (name === 'heart') {
      showHeart();
    } else {
      flowers.hidden = false;
      fitLabels();
      flowers.inert = true;
      flowers.prepend(canvas);
      canvas.setAttribute('aria-label', bouquetLabel);
      particles.show('flowers');
    }
  }

  function openGift(index) {
    if (scene !== 'tree') return;
    const { name } = gifts[index];
    const bounds = buttons[index].querySelector('canvas').getBoundingClientRect();
    selected = index;
    scene = 'opening';
    home.inert = true;
    opening.start(index, bounds, {
      onReveal: () => reveal(name),
      onCancel: returnHome,
      onFinish() {
        scene = name;
        if (scene === 'letter') return;
        flowers.inert = false;
        exit.hidden = false;
        exit.focus({ preventScroll: true });
      },
    });
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    if (scene === 'tree') tree.frame(now);
    if (scene === 'opening') opening.frame(now);
    if (!flowers.hidden || !heart.hidden) particles.frame(now);
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => openGift(index)));
  exit.addEventListener('click', returnHome);
  heart.addEventListener('click', showHeart);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (scene === 'opening') opening.cancel();
    else if (scene === 'flowers' || scene === 'heart') returnHome();
  });

  tree.refresh();
  requestAnimationFrame(frame);
  requestAnimationFrame(particles.warmBouquet);
}

// Only the editor's preview frame waits for a draft. No names or messages go in URLs.
if (location.hash === '#preview' && window.parent !== window) {
  function receiveDraft(event) {
    if (event.source !== window.parent || !CardSettings.sameOrigin(event.origin)) return;
    if (event.data?.type !== 'card-draft') return;
    window.removeEventListener('message', receiveDraft);
    startChristmasCard(event.data.card);
  }
  window.addEventListener('message', receiveDraft);
  window.parent.postMessage({ type: 'card-ready' }, CardSettings.targetOrigin);
} else if (typeof CHRISTMAS === 'object' && CHRISTMAS) {
  startChristmasCard(CHRISTMAS);
} else {
  document.getElementById('christmas').hidden = true;
  document.getElementById('config-error').hidden = false;
}
