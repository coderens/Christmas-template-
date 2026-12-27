(() => {
  const byId = id => document.getElementById(id);
  const form = byId('editor');
  const field = name => form.elements.namedItem(name);
  const warning = byId('warning');
  const mobile = matchMedia('(max-width: 850px)');
  const sections = [...form.querySelectorAll('section')];
  const keys = Object.keys(CardSettings.labels);
  const textFields = ['recipient', 'signoff', 'title', 'flowerCaption', 'greeting', 'language', 'bearText', 'heartText'];

  // Each row follows the field order in CardSettings.labels.
  const palettes = {
    Violet: ['A350FF', 'AF6BFF', 'CE804A', 'BB87FF', '8B27FC', '0E9750', 'F6172B', 'FFBD39',
      '5C7CFF', 'CF8DFF', 'F82C2B', 'FFC95F', 'B353EC', 'E6CCFF'],
    Rose: ['F6599A', 'FF80B9', 'EF91AA', 'FF96C6', 'FF347B', '168763', 'FF5675', 'FFCD71',
      'EF6496', 'FFF0BA', 'BE304F', 'FFB8D8', 'FF90BB', 'FFE0EC'],
    Frost: ['539EFB', '67B7FF', '568BE2', '82C9FF', '267FFF', '148472', '65CBFF', 'FFDC85',
      '4176DF', 'B4EEFF', '49A6F5', 'FFDC91', '5363EB', 'BDCCFF'],
    Holly: ['F7A144', 'FF525C', 'D48C52', 'F94E4C', 'FF303A', '168639', 'EC2833', 'FFB534',
      'DA2935', 'FFDA7E', '2CA570', 'FFEBAC', 'F39338', 'FF424A'],
  };
  const swatches = {};
  const presetButtons = [];

  if (typeof CHRISTMAS !== 'object' || !CHRISTMAS) {
    warning.hidden = false;
    warning.textContent = 'Could not read config.js. Check the quotes and commas or use this form to make a new file.';
  }
  const initial = CardSettings.normalize(warning.hidden ? CHRISTMAS : {});
  for (const key of textFields) field(key).value = initial[key];
  // Native hints disappear when the user types. Empty fields export the template tokens.
  if (initial.recipient === CardSettings.placeholder.recipient) field('recipient').value = '';
  const message = initial.messages.join('\n\n');
  field('messages').value = message === CardSettings.placeholder.message ? '' : message;
  field('file').value = initial.music.file;
  field('track').value = initial.music.title;
  field('volume').value = Math.round(initial.music.volume * 100);
  field('autoplay').checked = initial.music.autoplay;

  function setColor(key, hex) {
    const { picker, text } = swatches[key];
    text.value = hex.toUpperCase();
    picker.value = hex;
  }

  for (const key of keys) {
    const group = document.createElement('div');
    const label = document.createElement('label');
    label.textContent = CardSettings.labels[key];
    label.htmlFor = 'pick-' + key;
    const container = document.createElement('span');
    container.className = 'swatch';
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.id = label.htmlFor;
    const text = document.createElement('input');
    text.type = 'text';
    text.maxLength = 7;
    text.required = true;
    text.pattern = '#[0-9A-Fa-f]{6}';
    text.title = 'Use a six-digit hex color, such as #639BFF.';
    text.spellcheck = false;
    text.setAttribute('aria-label', label.textContent + ' hex code');
    container.append(picker, text);
    group.append(label, container);
    const main = ['accent', 'flowers', 'teddy', 'envelope', 'heart'];
    byId(main.includes(key) ? 'swatches' : 'wrapping').append(group);
    swatches[key] = { picker, text };
    setColor(key, initial.colors[key]);
    picker.addEventListener('input', () => setColor(key, picker.value));
    text.addEventListener('input', () => {
      if (text.validity.valid) picker.value = text.value;
    });
  }

  for (const [name, values] of Object.entries(palettes)) {
    const button = document.createElement('button');
    button.type = 'button';
    for (const i of [1, 2, 4]) {
      const dot = document.createElement('i');
      dot.style.backgroundColor = '#' + values[i];
      button.append(dot);
    }
    button.append(document.createElement('br'), name);
    button.addEventListener('click', () => {
      keys.forEach((key, i) => setColor(key, '#' + values[i]));
      changed();
      if (!mobile.matches) renderPreview();
    });
    byId('presets').append(button);
    presetButtons.push({ button, values });
  }

  function draft() {
    const data = Object.fromEntries(textFields.map(key => [key, field(key).value]));
    data.messages = field('messages').value.split(/\n[ \t]*\n+/);
    data.colors = Object.fromEntries(keys.map(key => [key, swatches[key].picker.value]));
    data.music = {
      file: field('file').value, title: field('track').value,
      volume: Number(field('volume').value) / 100, autoplay: field('autoplay').checked,
    };
    return CardSettings.normalize(data);
  }

  function sourceCode() {
    return [
      '// Edit the values below, or open setup.html to make this file with a form.',
      '// Replace [name] in recipient and {message} in messages. Other [name] tags fill in automatically.',
      '// Use six-digit hex colors. Each item in messages is one paragraph.',
      'const CHRISTMAS = ' + JSON.stringify(draft(), null, 2) + ';',
      '',
    ].join('\n');
  }

  function changed() {
    byId('level').value = field('volume').value + '%';
    byId('notice').textContent = '';
    byId('preview-note').textContent = 'Refresh the preview to see your changes.';
    for (const { button, values } of presetButtons) {
      const match = keys.every((key, i) => swatches[key].text.value.toUpperCase() === '#' + values[i]);
      button.setAttribute('aria-pressed', String(match));
    }
    const path = field('file').value.trim();
    field('file').setCustomValidity(!path || CardSettings.isMusicPath(path) ? ''
      : 'Use a file such as Music/song.mp3, or leave this empty for no music.');
    field('greeting').setCustomValidity(field('greeting').value.trim() ? '' : 'Please enter a greeting.');
  }

  function show(id) {
    for (const section of sections) section.hidden = section.id !== id;
    for (const button of document.querySelectorAll('nav button')) {
      if (button.dataset.step === id) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    if (id === 'save') {
      byId('code').value = sourceCode();
      if (!mobile.matches) renderPreview();
    }
    byId(id).querySelector('h2').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function valid() {
    const invalid = form.querySelector('input:invalid, textarea:invalid');
    if (!invalid) return true;
    show(invalid.closest('section').id);
    const details = invalid.closest('details');
    if (details) details.open = true;
    invalid.reportValidity();
    return false;
  }

  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.step !== 'save' || valid()) show(button.dataset.step);
    });
  });
  form.addEventListener('input', changed);
  form.addEventListener('submit', event => event.preventDefault());

  // Send the draft only to this editor's card frame. Local files have opaque origins.
  let frame;
  window.addEventListener('message', event => {
    if (!frame || event.source !== frame.contentWindow || event.data?.type !== 'card-ready') return;
    if (!CardSettings.sameOrigin(event.origin)) return;
    frame.contentWindow.postMessage({ type: 'card-draft', card: draft() }, CardSettings.targetOrigin);
  });
  function renderPreview() {
    frame = document.createElement('iframe');
    frame.title = 'Interactive Christmas card';
    frame.src = './index.html#preview';
    byId('screen').replaceChildren(frame);
    byId('preview-note').textContent = 'Open a gift to try it here.';
  }
  function closePreview() {
    document.body.classList.remove('previewing');
    document.querySelector('header').inert = false;
    document.querySelector('.editor').inert = false;
    byId('screen').replaceChildren();
    frame = null;
    if (mobile.matches) byId('preview-mobile').focus();
    else renderPreview();
  }
  byId('refresh').addEventListener('click', () => { if (valid()) renderPreview(); });
  byId('preview-mobile').addEventListener('click', () => {
    if (!valid()) return;
    document.body.classList.add('previewing');
    document.querySelector('header').inert = true;
    document.querySelector('.editor').inert = true;
    renderPreview();
    byId('close-preview').focus();
  });
  byId('close-preview').addEventListener('click', closePreview);
  mobile.addEventListener('change', closePreview);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('previewing')) closePreview();
  });

  byId('download').addEventListener('click', () => {
    if (!valid()) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([sourceCode()], { type: 'text/javascript;charset=utf-8' }));
    link.download = 'config.js';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    byId('notice').textContent = 'Put the downloaded config.js next to index.html, replacing the old file.';
  });
  byId('copy').addEventListener('click', async () => {
    if (!valid()) return;
    const code = byId('code');
    code.value = sourceCode();
    try {
      await navigator.clipboard.writeText(code.value);
      byId('notice').textContent = 'Copied. Paste over the entire config.js in your own repository.';
    } catch {
      byId('source').open = true;
      code.focus();
      code.select();
      byId('notice').textContent = 'Use Copy on the selected text below.';
    }
  });
  changed();
  if (!mobile.matches) renderPreview();
})();
