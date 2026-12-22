// Lesson 1 in the list plays the video beside it. Lessons 2-7 link to the login page.
(function () {
  var link = document.querySelector('[data-play]');
  var video = document.querySelector('#lesson-1 video');
  if (!link || !video) return;
  link.addEventListener('click', function (e) {
    e.preventDefault();
    video.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    video.focus();
    video.play();
  });
})();
