// LION LIMO — FAQ widget
// Preset questions only. No free-text box, no backend, no API cost.
// Anything not covered here routes the visitor to text or email.
//
// To add a question: copy one { q, a } pair into FAQS below. Every entry
// automatically becomes a tappable chip — no other changes needed.

(function () {
  var PHONE = '+19704457939';
  var PHONE_DISPLAY = '(970) 445-7939';
  var EMAIL = 'lionlimo.vail@gmail.com';

  var FAQS = [
    { q: 'Where do you serve?',
      a: 'We serve Vail, Beaver Creek, Aspen, Denver, and anywhere in Colorado.' },
    { q: 'How do I get a quote?',
      a: 'Rates depend on vehicle, distance, and group size, so we quote each trip directly. Fastest way: <a href="contact.html">Request a Quote</a>, or call/text ' + PHONE_DISPLAY + '.' },
    { q: 'What vehicles do you run?',
      a: 'Executive SUVs (Suburban &amp; Escalade, up to 6 passengers) and 14-passenger Mercedes Sprinter vans. <a href="services.html">See the fleet</a>.' },
    { q: 'Do you do airport pickups?',
      a: 'Yes — meet-and-greet pickups at Denver International, Eagle County Regional, and private FBOs, with flight tracking included.' },
    { q: 'What if my flight is delayed?',
      a: 'We track your flight, so a delay or an early landing doesn\'t change the plan. No need to call us mid-travel.' },
    { q: 'Do you do weddings?',
      a: 'Yes — getaway cars and guest shuttles, timed to your day-of schedule and coordinated with your planner.' },
    { q: 'Corporate travel?',
      a: 'Yes — executive transport for meetings, conferences, and site visits, with multi-stop itineraries and account billing available.' },
    { q: 'Ski trips and gear?',
      a: 'Yes — group transport to and from Vail, Beaver Creek, or Aspen, with room to spare for boards, boots, and bags.' },
    { q: 'Can I book a one-off ride?',
      a: 'Yes — point-to-point private car service anywhere in Colorado, on your schedule. Not a shared route.' },
    { q: 'How far ahead should I book?',
      a: 'Earlier is better in ski season and on wedding weekends, but we will always try for same-day. Send us the details and we will tell you straight away what we can do.' },
    { q: 'How do I reach a person?',
      a: 'Call or text <a href="tel:' + PHONE + '">' + PHONE_DISPLAY + '</a>, or email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>. Both reach us directly.' }
  ];

  var GREETING = 'Hi! Tap a question below and I will answer it. If yours is not listed, use the text or email buttons at the bottom — those reach a real person.';
  var FOLLOW_UP = 'Anything else? Tap another question, or text/email us below.';

  document.addEventListener('DOMContentLoaded', function () {
    // Work out the path to images/ from wherever this page lives
    var icon = document.querySelector('link[rel="icon"]');
    var imgBase = icon ? icon.getAttribute('href').replace('logo.svg', '') : 'images/';

    var root = document.createElement('div');
    root.innerHTML =
      '<button class="chat-launcher" aria-label="Open common questions">' +
        '<svg class="icon-chat" viewBox="0 0 24 24" fill="none" stroke="#0b0b0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
        '<svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="#0b0b0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      '</button>' +
      '<div class="chat-panel" role="dialog" aria-label="Lion Limo common questions">' +
        '<div class="chat-head">' +
          '<button class="chat-back" type="button" aria-label="Go back to the page">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>' +
            'Back' +
          '</button>' +
          '<img src="' + imgBase + 'logo.svg" alt="">' +
          '<div class="chat-titles"><span class="title">Lion Limo</span><span class="sub">Common Questions</span></div>' +
          '<button class="chat-close" aria-label="Close">&#10005;</button>' +
        '</div>' +
        '<div class="chat-body"></div>' +
        '<div class="chat-quick-label">Tap a question</div>' +
        '<div class="chat-quick"></div>' +
        '<div class="chat-foot">' +
          '<a href="sms:' + PHONE + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
            'Text us' +
          '</a>' +
          '<a href="mailto:' + EMAIL + '?subject=Question%20for%20Lion%20Limo">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>' +
            'Email' +
          '</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);

    var launcher = root.querySelector('.chat-launcher');
    var panel = root.querySelector('.chat-panel');
    var body = root.querySelector('.chat-body');
    var quick = root.querySelector('.chat-quick');

    function addMsg(from, html) {
      var div = document.createElement('div');
      div.className = 'chat-msg ' + from;
      div.innerHTML = html;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }

    var asked = 0;
    function ask(faq) {
      addMsg('user', faq.q);
      addMsg('bot', faq.a);
      asked++;
      if (asked === 2) addMsg('bot', FOLLOW_UP);
    }

    FAQS.forEach(function (faq) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = faq.q;
      btn.addEventListener('click', function () { ask(faq); });
      quick.appendChild(btn);
    });

    addMsg('bot', GREETING);

    // --- Opening and closing ------------------------------------------------
    // On a phone the panel fills the screen, so it behaves like a page: the
    // Back button in its header closes it, and so does the phone's own back
    // button or swipe — we push a history entry on open so that gesture
    // returns to the page instead of leaving the site.

    var pushedState = false;

    function isPhone() {
      return window.matchMedia('(max-width: 640px)').matches;
    }

    function setOpen(isOpen, fromHistory) {
      panel.classList.toggle('is-open', isOpen);
      launcher.classList.toggle('is-open', isOpen);
      launcher.setAttribute('aria-label', isOpen ? 'Close common questions' : 'Open common questions');
      document.body.classList.toggle('chat-open', isOpen && isPhone());

      if (isOpen) {
        if (isPhone() && !pushedState) {
          try { history.pushState({ lionChat: true }, ''); pushedState = true; } catch (e) {}
        }
        panel.focus({ preventScroll: true });
      } else if (pushedState) {
        pushedState = false;
        // Don't unwind history if the browser already did it for us
        if (!fromHistory) { try { history.back(); } catch (e) {} }
      }
    }

    panel.setAttribute('tabindex', '-1');

    launcher.addEventListener('click', function () {
      setOpen(!panel.classList.contains('is-open'));
    });
    root.querySelector('.chat-close').addEventListener('click', function () { setOpen(false); });
    root.querySelector('.chat-back').addEventListener('click', function () { setOpen(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
    });

    window.addEventListener('popstate', function () {
      if (panel.classList.contains('is-open')) setOpen(false, true);
    });
  });
})();
