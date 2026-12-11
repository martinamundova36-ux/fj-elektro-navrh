'use strict';

const gallery = document.querySelector('.hero-gallery');
const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
const controls = gallery.querySelector('.gallery-controls');
const count = gallery.querySelector('.gallery-count');
const motionButton = gallery.querySelector('[data-gallery-motion]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentSlide = 0;
let timer;

function showSlide(index) {
  slides[currentSlide].hidden = true;
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].hidden = false;
  count.textContent = `${currentSlide + 1} / ${slides.length}`;
}

function setPlayback(play) {
  window.clearInterval(timer);
  timer = play ? window.setInterval(() => showSlide(currentSlide + 1), 6500) : undefined;
  motionButton.textContent = play ? 'Ⅱ' : '▶';
  motionButton.setAttribute('aria-label', play ? 'Pozastaviť striedanie fotografií' : 'Spustiť striedanie fotografií');
}

gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => {
  setPlayback(false);
  showSlide(currentSlide - 1);
});
gallery.querySelector('[data-gallery-next]').addEventListener('click', () => {
  setPlayback(false);
  showSlide(currentSlide + 1);
});
motionButton.addEventListener('click', () => setPlayback(!timer));
reducedMotion.addEventListener('change', () => setPlayback(!reducedMotion.matches));

controls.hidden = false;
setPlayback(!reducedMotion.matches);

const ticker = document.querySelector('.project-ticker');
const tickerButton = ticker.querySelector('.ticker-pause');

function syncTickerMotion() {
  ticker.classList.toggle('is-moving', !reducedMotion.matches);
  tickerButton.hidden = reducedMotion.matches;
}

tickerButton.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  tickerButton.textContent = paused ? 'Spustiť pohyb' : 'Pozastaviť pohyb';
});
reducedMotion.addEventListener('change', syncTickerMotion);
syncTickerMotion();
