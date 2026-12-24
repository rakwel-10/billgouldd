// Member portal mockup. Mirrors how GoHighLevel Memberships works:
// access is granted per course (by an offer), so the free lesson is its own course.
(function () {
  var LESSONS = [
    { t: 'We Control Our Destiny', d: '5:33', a: 'Kids take risks and adults stop. Bill on why it’s easier to get wealthy than to work for a living, why change takes time, and why training is what makes the difference.' },
    { t: 'Other People’s Opinions, Efforts, Money and Ideas', d: '8:15', a: 'The Think and Grow Rich principles. Why you don’t take advice from people who don’t know, and how to prepare a new person for negative opinions at home.' },
    { t: 'Lottery, Hobby, Job, Career or Mission', d: '7:07', a: 'Results follow commitment. Work harder on yourself than on your job. The five levels of commitment.' },
    { t: 'The Hobby Mentality', d: '5:38', a: 'The lottery buyer, the hobby shop and the fly tier, the golf ball in the woods. How people dress for a job versus a career.' },
    { t: 'What Would You Wear on a Mission', d: '9:10', a: 'People on a mission expect discomfort, obstacles and friends trying to stop them. Complete the mission.' },
    { t: 'Sacrifice and the Enemy Inside You', d: '7:25', a: 'You’ll never get what you want unless you’re willing to sacrifice what you’ve got. The Camaro and the Corvette, the canoe and the race boat, testing your limits.' },
    { t: 'A Home for the Warrior', d: '6:37', a: 'Put on your helmet and defeat the voice that says “good enough”. Are there any warriors in the house?' }
  ];

  var COURSES = {
    start: { title: 'Start Here: Your Free Lesson', lessons: [0], img: 'assets/img/v5/lesson-1-frame.jpg', blurb: 'Lesson 1 of Being On a Mission for Success, free.' },
    mission: { title: 'Being On a Mission for Success', lessons: [0, 1, 2, 3, 4, 5, 6], img: 'assets/img/v5/lesson-1-cover.jpg', blurb: 'The 1999 seminar in 7 short lessons.' },
    blocks: { title: 'Basic Building Blocks: The Original Sessions', lessons: [], img: 'assets/img/v5/reel-V00006.jpg', blurb: 'Being restored now. Opens in the Vault first.', soon: true }
  };

  // Which courses each offer grants. Everyone who signs up gets the free offer first.
  var OWNS = { free: ['start'], series: ['start', 'mission'], vault: ['start', 'mission', 'blocks'] };
  var LABEL = { free: 'Free signup', series: 'Series ($59)', vault: 'Vault ($299)' };

  var q = new URLSearchParams(location.search);
  var member = q.get('member') || localStorage.getItem('bg-member') || 'free';
  if (!OWNS[member]) member = 'free';
  localStorage.setItem('bg-member', member);

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function done(c) { try { return JSON.parse(localStorage.getItem('bg-done-' + c)) || []; } catch (e) { return []; } }

  // Mockup-only bar: lets Bill see the portal as each kind of member.
  function mockbar() {
    var bar = el('<div class="mockbar" role="region" aria-label="Mockup preview"><span>Mockup preview. View the member area as:</span></div>');
    Object.keys(LABEL).forEach(function (k) {
      var b = el('<button type="button">' + LABEL[k] + '</button>');
      b.setAttribute('aria-pressed', k === member ? 'true' : 'false');
      b.addEventListener('click', function () {
        localStorage.setItem('bg-member', k);
        var u = new URL(location.href); u.searchParams.set('member', k); location.href = u.toString();
      });
      bar.appendChild(b);
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function library() {
    var grid = document.getElementById('library');
    OWNS[member].forEach(function (id) {
      var c = COURSES[id], n = c.lessons.length, pct = n ? Math.round(done(id).length / n * 100) : 0;
      var inner =
        '<img src="' + c.img + '" alt="" loading="lazy">' +
        '<span class="cc-body"><strong>' + esc(c.title) + '</strong>' +
        '<span class="muted">' + esc(c.blurb) + '</span>' +
        (c.soon ? '<span class="tag">Coming soon</span>' :
          '<span class="progress" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' +
          '<span class="muted small">' + pct + '% complete · ' + n + (n === 1 ? ' lesson' : ' lessons') + '</span>') +
        '</span>';
      grid.appendChild(el(c.soon ? '<div class="course-card is-soon">' + inner + '</div>'
        : '<a class="course-card" href="course.html?course=' + id + '">' + inner + '</a>'));
    });
    if (member !== 'vault') document.getElementById('upgrade').hidden = false;
  }

  function course() {
    var id = q.get('course') || 'start';
    if (!COURSES[id] || COURSES[id].soon) { location.replace('library.html'); return; }
    // Logged in but this course isn't in their offer yet: send them to buy it, then straight back here.
    if (OWNS[member].indexOf(id) < 0) { location.replace('checkout.html?offer=series&next=' + encodeURIComponent('course.html' + location.search.replace(/([?&])member=[^&]*&?/, '$1'))); return; }
    var c = COURSES[id], list = c.lessons;
    var pos = Math.min(Math.max(parseInt(q.get('lesson') || '1', 10) - 1, 0), list.length - 1);
    var L = LESSONS[list[pos]], num = list[pos] + 1, finished = done(id);

    document.title = L.t + ' | Bill Gouldd';
    document.getElementById('c-title').textContent = c.title;
    var pct = Math.round(finished.length / list.length * 100);
    document.getElementById('c-pct').textContent = pct + '% complete';
    document.getElementById('c-bar').style.width = pct + '%';

    var nav = document.getElementById('c-nav');
    list.forEach(function (li, i) {
      var isDone = finished.indexOf(i) >= 0;
      var a = el('<li><a href="course.html?course=' + id + '&lesson=' + (i + 1) + '"><span class="n">' + (li + 1) + '</span><span class="t">' + esc(LESSONS[li].t) + '<small>' + LESSONS[li].d + (isDone ? ' · Done' : '') + '</small></span></a></li>');
      if (i === pos) a.firstChild.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });

    var player = document.getElementById('c-player');
    if (num === 1) {
      player.innerHTML = '<video controls preload="metadata" poster="assets/img/v5/lesson-1-frame.jpg" src="assets/video/lesson-1.mp4"></video>';
    } else {
      player.innerHTML = '<img src="assets/img/v5/lesson-1-cover.jpg" alt=""><p class="player-note">Only lesson 1 plays in this mockup. In GoHighLevel each lesson has its own video.</p>';
    }

    document.getElementById('c-kicker').textContent = id === 'start' ? 'Free lesson' : 'Lesson ' + num + ' of 7';
    document.getElementById('c-h1').textContent = L.t;
    document.getElementById('c-about').textContent = L.a;

    var next = pos + 1 < list.length ? pos + 2 : null;
    var btn = document.getElementById('c-complete');
    btn.textContent = next ? 'Complete and continue' : 'Mark complete';
    btn.addEventListener('click', function () {
      if (finished.indexOf(pos) < 0) finished.push(pos);
      localStorage.setItem('bg-done-' + id, JSON.stringify(finished));
      location.href = next ? 'course.html?course=' + id + '&lesson=' + next : 'course.html?course=' + id + '&lesson=' + (pos + 1);
    });

    // The free course's lesson text carries the offer, as it would in GoHighLevel.
    if (id === 'start' && OWNS[member].indexOf('mission') < 0) {
      var up = document.getElementById('c-upsell');
      up.hidden = false;
      var ol = up.querySelector('ol');
      LESSONS.slice(1).forEach(function (x, i) { ol.appendChild(el('<li value="' + (i + 2) + '">' + esc(x.t) + ' <span class="muted">' + x.d + '</span></li>')); });
    } else if (id === 'start') {
      var go = document.getElementById('c-owned');
      go.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    mockbar();
    var who = document.getElementById('who');
    if (who) who.textContent = LABEL[member];
    if (document.getElementById('library')) library();
    if (document.getElementById('c-nav')) course();
  });
})();
