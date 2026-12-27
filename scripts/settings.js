// Shared by the card and the editor. Only config.js needs to change between cards.
const CardSettings = (() => {
  const placeholder = { recipient: '[name]', message: '{message}' };
  const labels = {
    accent: 'Text & glow', flowers: 'Tulips', teddy: 'Teddy bear', envelope: 'Envelope',
    heart: 'Hearts', tree: 'Tree', garland: 'Garland', star: 'Star & lights',
    leftPaper: 'Left box', leftRibbon: 'Left ribbon', middlePaper: 'Middle box',
    middleRibbon: 'Middle ribbon', rightPaper: 'Right box', rightRibbon: 'Right ribbon',
  };

  function normalize(source) {
    const text = (value, fallback = '') =>
      typeof value === 'string' && value.trim() ? value.trim() : fallback;
    const recipient = text(source.recipient, placeholder.recipient);
    const colors = {};
    for (const key of Object.keys(labels)) {
      const hex = text(source.colors?.[key]);
      colors[key] = /^#[0-9a-f]{6}$/i.test(hex) ? hex.toUpperCase() : '#AD71FF';
    }
    const music = source.music || {};
    const lines = Array.isArray(source.messages) ? source.messages : [source.messages];
    const messages = lines.map(line => text(line)).filter(Boolean);
    return {
      recipient,
      signoff: text(source.signoff),
      title: text(source.title, 'Merry Christmas'),
      flowerCaption: text(source.flowerCaption, 'Tulips for [name]'),
      greeting: text(source.greeting, 'Merry Christmas, [name]!'),
      messages: messages.length ? messages : [placeholder.message],
      language: text(source.language, 'en'),
      bearText: text(source.bearText),
      heartText: text(source.heartText),
      colors,
      music: {
        file: text(music.file),
        title: text(music.title, 'Background music'),
        volume: Number.isFinite(music.volume) ? Math.max(0, Math.min(1, music.volume)) : 0.45,
        autoplay: music.autoplay !== false,
      },
    };
  }

  // Keep the audio next to the card. A preview must never request arbitrary URLs.
  function isMusicPath(path) {
    return path.startsWith('Music/') && /^Music\/[\p{L}\p{N} _().-]+\.(mp3|m4a|wav|ogg)$/iu.test(path);
  }

  const local = location.protocol === 'file:';
  const targetOrigin = local ? '*' : location.origin;
  const sameOrigin = origin =>
    local ? origin === 'null' || origin === 'file://' : origin === location.origin;
  return { labels, placeholder, normalize, isMusicPath, targetOrigin, sameOrigin };
})();
