'use strict';

const presentations = [...document.querySelectorAll('video[data-video]')];
const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const visiblePresentations = new Set();

function playPresentation(video) {
  if (motionSetting.matches || !visiblePresentations.has(video)) {
    video.pause();
    return;
  }
  video.muted = true;
  video.play().catch(() => {
    if (video.closest('.hero')) document.querySelector('.hero').classList.remove('presentation-running');
  });
}

const presentationObserver = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (isIntersecting) visiblePresentations.add(target);
    else visiblePresentations.delete(target);
    playPresentation(target);
  }
}, {rootMargin: '120px 0px'});

for (const video of presentations) {
  // Load video metadata only as each presentation approaches the viewport.
  video.src = video.dataset.video;
  presentationObserver.observe(video);
  if (video.closest('.hero')) {
    video.addEventListener('playing', () => document.querySelector('.hero').classList.add('presentation-running'));
  }
}

motionSetting.addEventListener('change', () => presentations.forEach(playPresentation));
