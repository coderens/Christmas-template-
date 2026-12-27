// Both buttons control the same uninterrupted audio track.
function setupMusic(music) {
  if (!music.file) return;
  if (!CardSettings.isMusicPath(music.file)) {
    console.warn('Set music.file to a local path such as Music/song.mp3.');
    return;
  }
  const song = document.getElementById('song');
  const sound = document.getElementById('sound');
  const trackTitle = music.title;
  sound.hidden = false;
  const mailSound = sound.cloneNode(true);
  mailSound.id = 'mail-sound';
  document.getElementById('close-mail').before(mailSound);
  const controls = [sound, mailSound];
  const gestures = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  let manuallyPaused = false;
  song.volume = music.volume;

  function update() {
    const active = !song.paused && !song.ended && !song.error;
    const action = active ? 'Pause' : 'Play';
    const label = song.error ? 'Audio unavailable. Check ' + music.file : action + ' ' + trackTitle;
    for (const button of controls) {
      button.disabled = Boolean(song.error);
      button.classList.toggle('playing', active);
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }

  function playMusic() {
    if (manuallyPaused || !song.paused) return;
    const result = song.play();
    if (result) result.catch(update);
  }

  function toggle() {
    if (song.paused) {
      manuallyPaused = false;
      playMusic();
    } else {
      manuallyPaused = true;
      song.autoplay = false;
      song.pause();
    }
    update();
  }

  // A browser may need a real tap or key press before it permits sound.
  function firstGesture(event) {
    if (manuallyPaused || event.target.closest?.('.sound')) return;
    if (
      event.type === 'keydown' &&
      (event.repeat ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        !['Enter', ' '].includes(event.key))
    )
      return;
    if (event.type === 'pointerdown' && event.pointerType !== 'mouse') return;
    playMusic();
  }

  if (music.autoplay) {
    for (const event of gestures)
      document.addEventListener(event, firstGesture, { capture: true, passive: true });
  }
  for (const button of controls) button.addEventListener('click', toggle);
  for (const event of ['play', 'pause', 'ended', 'error']) song.addEventListener(event, update);
  song.addEventListener(
    'playing',
    () => {
      for (const event of gestures) document.removeEventListener(event, firstGesture, true);
      update();
    },
    { once: true }
  );

  song.src = './' + music.file;
  update();
  if (music.autoplay) playMusic();
}
