// One base color drives shaded canvas glyphs, WebGL particles and CSS highlights.
const CardColors = (() => {
  function rgb(hex) {
    return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
  }

  // Negative amounts shade toward black. Positive amounts tint toward white.
  function tint(rgb, amount = 0) {
    return rgb.map(value => Math.round(value * (1 - Math.abs(amount)) + 255 * Math.max(0, amount)));
  }

  function paint(rgb, amount = 0, alpha = 1) {
    return 'rgba(' + tint(rgb, amount).join(',') + ',' + alpha + ')';
  }

  function shades(rgb, amounts) {
    return amounts.map(amount => paint(rgb, amount));
  }

  function apply(hexColors) {
    const colors = Object.fromEntries(Object.entries(hexColors).map(([key, hex]) => [key, rgb(hex)]));
    const style = document.documentElement.style;
    style.setProperty('--accent', colors.accent.join(','));
    style.setProperty('--heart', colors.heart.join(','));
    for (const [key, amount] of Object.entries({
      title: 0.83, text: 0.76, hint: 0.59, label: 0.65, detail: 0.44, button: -0.88,
    })) style.setProperty('--' + key, paint(colors.accent, amount));
    style.setProperty('--heart-text', paint(colors.heart, 0.8));
    return colors;
  }

  return { tint, paint, shades, apply };
})();
