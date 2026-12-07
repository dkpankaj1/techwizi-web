/**
 * TechWizi — main.js
 * Shared JS: desktop dropdown navigation, stats, project filter, carousel and form
 * validation. The mobile drawer was removed in TASK-030 (REQ-119).
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* Focusable-element helper shared by the overlay modules (TASK-031/033). */
  function getFocusable(container) {
    return Array.prototype.slice
      .call(
        container.querySelectorAll(
          'a[href], button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return el.getClientRects().length > 0;
      });
  }

  /* Mobile drawer removed in TASK-030 (REQ-119): navigation at < lg is the
     bottom navigation plus its bottom-sheet submenus (TASK-031/032). */

  /* ---------------- Desktop dropdowns ---------------- */
  var dropdowns = Array.prototype.slice.call(
    document.querySelectorAll('[data-dropdown]')
  );

  function closeDropdown(dd) {
    var b = dd.querySelector('[data-dropdown-toggle]');
    var m = dd.querySelector('.dropdown-menu');
    if (b && m) {
      m.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    }
  }

  function closeAllDropdowns(except) {
    dropdowns.forEach(function (dd) {
      if (dd !== except) closeDropdown(dd);
    });
  }

  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector('[data-dropdown-toggle]');
    var menu = dd.querySelector('.dropdown-menu');
    if (!btn || !menu) return;

    function toggleMenu() {
      var willOpen = menu.hidden;
      closeAllDropdowns(dd);
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      toggleMenu();
    });

    // Clicking the label ("Services" / "Projects") toggles the menu instead of
    // navigating away (JS enhancement; no-JS still follows the link).
    var navLink = dd.querySelector('a.nav-link');
    if (navLink) {
      navLink.addEventListener('click', function (e) {
        e.preventDefault();
        toggleMenu();
      });
    }

    dd.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(
        menu.querySelectorAll('.dropdown-link')
      );
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        closeAllDropdowns(dd);
        menu.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        if (items.length) items[0].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length) items[items.length - 1].focus();
      } else if (e.key === 'Escape') {
        if (!menu.hidden) {
          closeDropdown(dd);
          btn.focus();
        }
      }
    });

    dd.addEventListener('focusout', function (e) {
      if (!dd.contains(e.relatedTarget)) closeDropdown(dd);
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dropdown]')) closeAllDropdowns(null);
  });

  /* ---------------- Bottom-sheet submenus (TASK-031, REQ-120/121/127/130) ----------------
     Progressive enhancement: the bottom-nav items stay real links, so with JS disabled
     they simply navigate (EC-21). With JS they are upgraded to dialog triggers that open
     a single bottom sheet whose links are cloned from the desktop dropdown menus, keeping
     one source of truth for nav content (ADR-008). Only one overlay can be open (REQ-127). */
  var bottomNav = document.querySelector(
    'nav[aria-label="Mobile bottom navigation"]'
  );
  var sheetSources = {
    services: { menu: '#services-menu', title: 'Services' },
    projects: { menu: '#projects-menu', title: 'Projects' },
    more: {
      title: 'More',
      items: [
        { href: 'about.html', label: 'About' },
        { href: 'testimonials.html', label: 'Testimonials' },
      ],
    },
  };
  var sheetTriggers = [];

  if (bottomNav) {
    Array.prototype.forEach.call(
      bottomNav.querySelectorAll('a[href]'),
      function (el) {
        var href = el.getAttribute('href') || '';
        var key = el.getAttribute('data-sheet-menu');
        if (!key) {
          key = /services\.html$/.test(href)
            ? 'services'
            : /projects\.html$/.test(href)
              ? 'projects'
              : null;
        }
        if (key) sheetTriggers.push({ el: el, key: key });
      }
    );
  }

  var sheetEl = null;
  var sheetPanel = null;
  var sheetTitle = null;
  var sheetList = null;
  var sheetStatus = null;
  var sheetKey = null;
  var sheetTrigger = null;

  function buildSheet() {
    if (sheetEl) return;
    sheetEl = document.createElement('div');
    sheetEl.className = 'sheet';
    sheetEl.id = 'bottom-sheet';
    sheetEl.hidden = true;

    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.setAttribute('data-sheet-close', '');

    sheetPanel = document.createElement('div');
    sheetPanel.className = 'sheet-panel';
    sheetPanel.setAttribute('role', 'dialog');
    sheetPanel.setAttribute('aria-modal', 'true');
    sheetPanel.setAttribute('aria-labelledby', 'bottom-sheet-title');
    sheetPanel.setAttribute('tabindex', '-1');

    var head = document.createElement('div');
    head.className = 'sheet-head';

    sheetTitle = document.createElement('h2');
    sheetTitle.className = 'sheet-title';
    sheetTitle.id = 'bottom-sheet-title';
    sheetTitle.textContent = 'Menu';

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'sheet-close';
    close.setAttribute('data-sheet-close', '');
    close.setAttribute('aria-label', 'Close menu');
    close.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    head.appendChild(sheetTitle);
    head.appendChild(close);

    sheetList = document.createElement('ul');
    sheetList.className = 'sheet-list';

    sheetStatus = document.createElement('p');
    sheetStatus.className = 'sr-only';
    sheetStatus.setAttribute('role', 'status');

    sheetPanel.appendChild(head);
    sheetPanel.appendChild(sheetList);
    sheetPanel.appendChild(sheetStatus);
    sheetEl.appendChild(backdrop);
    sheetEl.appendChild(sheetPanel);
    document.body.appendChild(sheetEl);

    sheetEl.addEventListener('click', function (e) {
      if (e.target.closest('[data-sheet-close]')) closeSheet();
    });
  }

  function populateSheet(key, trigger) {
    var def = sheetSources[key];
    if (!def) return;
    sheetList.textContent = '';
    sheetTitle.textContent = def.title;

    if (def.items) {
      /* Explicit children (More): keep the trigger's relative prefix so nested
         pages resolve correctly (TASK-032, REQ-121). */
      var base = (
        trigger && trigger.getAttribute('href')
          ? trigger.getAttribute('href')
          : ''
      ).replace(/about\.html$/, '');
      def.items.forEach(function (item) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        link.className = 'sheet-link';
        link.setAttribute('href', base + item.href);
        link.textContent = item.label;
        li.appendChild(link);
        sheetList.appendChild(li);
      });
      markSheetLinks();
      return;
    }

    var source = document.querySelector(def.menu);
    if (!source) return;
    Array.prototype.forEach.call(
      source.querySelectorAll('a[href]'),
      function (a) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        link.className = 'sheet-link';
        link.setAttribute('href', a.getAttribute('href'));
        link.textContent = (a.textContent || '').trim();
        li.appendChild(link);
        sheetList.appendChild(li);
      }
    );
    markSheetLinks();
  }

  /* Bottom-nav active-state mapping (TASK-032, REQ-122):
     Home | Services (incl. detail) | Projects (incl. detail) | More (About, Testimonials) | Contact. */
  var navMap = [
    { key: 'home', test: /(^|\/)index\.html$/ },
    { key: 'services', test: /(^|\/)services(\.html$|\/)/ },
    { key: 'projects', test: /(^|\/)projects(\.html$|\/)/ },
    { key: 'more', test: /(^|\/)(about|testimonials)\.html$/ },
    { key: 'contact', test: /(^|\/)contact\.html$/ },
  ];

  function currentNavKey() {
    var path = window.location.pathname;
    for (var i = 0; i < navMap.length; i++) {
      if (navMap[i].test.test(path)) return navMap[i].key;
    }
    return null;
  }

  function markBottomNav() {
    if (!bottomNav) return;
    var active = currentNavKey();
    Array.prototype.forEach.call(
      bottomNav.querySelectorAll('a[href]'),
      function (a) {
        var key =
          a.getAttribute('data-sheet-trigger') ||
          a.getAttribute('data-sheet-menu');
        if (!key) {
          var href = a.getAttribute('href') || '';
          if (/index\.html$/.test(href)) key = 'home';
          else if (/contact\.html$/.test(href)) key = 'contact';
        }
        if (active && key === active) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
    );
  }

  function markSheetLinks() {
    var here = window.location.pathname;
    var marked = false;
    Array.prototype.forEach.call(
      sheetList.querySelectorAll('.sheet-link'),
      function (a) {
        /* Only the first matching row is marked: several cloned entries can point
           at the same page (category placeholder links), and marking them all
           would read as "everything is current". */
        if (!marked && a.pathname === here) {
          a.setAttribute('aria-current', 'page');
          marked = true;
        } else {
          a.removeAttribute('aria-current');
        }
      }
    );
  }

  function openSheet(key, trigger) {
    buildSheet();
    closeChat();
    populateSheet(key, trigger);
    sheetKey = key;
    sheetTrigger = trigger;
    sheetEl.hidden = false;
    document.body.classList.add('sheet-open');
    Array.prototype.forEach.call(sheetTriggers, function (t) {
      t.el.setAttribute('aria-expanded', t.key === key ? 'true' : 'false');
    });
    var focusables = getFocusable(sheetPanel);
    if (focusables.length) focusables[0].focus();
    else sheetPanel.focus();
    document.addEventListener('keydown', onSheetKeydown);
    sheetStatus.textContent = sheetTitle.textContent + ' menu opened';
  }

  function closeSheet() {
    if (!sheetEl || sheetEl.hidden) return;
    sheetEl.hidden = true;
    document.body.classList.remove('sheet-open');
    Array.prototype.forEach.call(sheetTriggers, function (t) {
      t.el.setAttribute('aria-expanded', 'false');
    });
    document.removeEventListener('keydown', onSheetKeydown);
    if (sheetTrigger && typeof sheetTrigger.focus === 'function') {
      sheetTrigger.focus();
    }
    if (sheetStatus) sheetStatus.textContent = 'Menu closed';
    sheetKey = null;
  }

  function onSheetKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSheet();
      return;
    }
    if (e.key !== 'Tab') return;
    var f = getFocusable(sheetPanel);
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (sheetTriggers.length) {
    Array.prototype.forEach.call(sheetTriggers, function (t) {
      t.el.setAttribute('role', 'button');
      t.el.setAttribute('aria-haspopup', 'dialog');
      t.el.setAttribute('aria-controls', 'bottom-sheet');
      t.el.setAttribute('aria-expanded', 'false');
      t.el.setAttribute('data-sheet-trigger', t.key);
      t.el.addEventListener('click', function (e) {
        e.preventDefault();
        if (!sheetEl || sheetEl.hidden || sheetKey !== t.key) {
          openSheet(t.key, t.el);
        } else {
          closeSheet();
        }
      });
      t.el.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          t.el.click();
        }
      });
    });

    /* Apply REQ-122 active mapping for the current page. */
    markBottomNav();

    /* Exit the mobile layout while a sheet is open (EC-18). */
    var btmMq = window.matchMedia('(min-width: 1024px)');
    var onBtmMq = function (e) {
      if (e.matches) closeSheet();
    };
    if (btmMq.addEventListener) btmMq.addEventListener('change', onBtmMq);
    else if (btmMq.addListener) btmMq.addListener(onBtmMq);
  }

  /* ---------------- Floating chat widget — launcher + panel shell (TASK-033 / MOD-011) -------------
     REQ-123/124/127/129/130. Built entirely in JS so that (a) no markup is duplicated
     across the 17 pages and (b) with JS disabled no launcher or dead control is rendered
     (EC-21). The panel body is left empty on purpose: TASK-034 adds the scripted greeting,
     disclosure and quick actions. Only one overlay may be open (REQ-127). */
  var chatEl = null;
  var chatPanel = null;
  var chatLauncher = null;
  var chatBody = null;
  var chatStrip = null;
  var chatComposer = null;
  var chatStatus = null;
  var chatOpen = false;
  var chatReturnFocus = null;

  var chatIcon =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.5 9.5 0 0 1-3.4-.6L3.5 21l1.7-4.5A8.4 8.4 0 0 1 4 11.5 8.4 8.4 0 0 1 12.4 3 8.4 8.4 0 0 1 21 11.5Z"/></svg>';
  var chatCloseIcon =
    '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  /* 10 sample messages (5 exchanges) for REQ-132. Illustrative only: no real
     client data, nothing is transmitted or stored. */
  var chatDemoMessages = [
    {
      who: 'visitor',
      text: 'Hi, do you build custom web applications?',
      time: '10:24',
    },
    {
      who: 'team',
      text: 'Hello. Yes, we build web platforms, custom software and mobile apps.',
      time: '10:25',
    },
    {
      who: 'visitor',
      text: 'Roughly how long does a typical project take?',
      time: '10:27',
    },
    {
      who: 'team',
      text: 'Most engagements run four to twelve weeks depending on scope.',
      time: '10:28',
    },
    {
      who: 'visitor',
      text: 'Can you also handle hosting and security?',
      time: '10:30',
    },
    {
      who: 'team',
      text: 'We do. We set up hosting, CCTV and IT security as part of delivery.',
      time: '10:31',
    },
    {
      who: 'visitor',
      text: 'How do I get a quote?',
      time: '10:33',
    },
    {
      who: 'team',
      text: 'Send the enquiry form or call us. We reply within one business day.',
      time: '10:34',
    },
    {
      who: 'visitor',
      text: 'Do you work with small businesses too?',
      time: '10:36',
    },
    {
      who: 'team',
      text: 'Yes. We work with single-site shops as well as multi-branch teams.',
      time: '10:37',
    },
  ];

  function buildChat() {
    if (chatEl) return;

    chatLauncher = document.createElement('button');
    chatLauncher.type = 'button';
    chatLauncher.className = 'chat-launcher';
    chatLauncher.id = 'chat-launcher';
    chatLauncher.setAttribute('aria-label', 'Chat with us');
    chatLauncher.setAttribute('aria-haspopup', 'dialog');
    chatLauncher.setAttribute('aria-controls', 'chat-panel');
    chatLauncher.setAttribute('aria-expanded', 'false');
    chatLauncher.innerHTML = chatIcon;

    chatEl = document.createElement('div');
    chatEl.className = 'chat-widget';
    chatEl.id = 'chat-widget';

    var backdrop = document.createElement('div');
    backdrop.className = 'chat-backdrop';
    backdrop.setAttribute('data-chat-close', '');

    chatPanel = document.createElement('div');
    chatPanel.className = 'chat-panel';
    chatPanel.id = 'chat-panel';
    chatPanel.setAttribute('role', 'dialog');
    chatPanel.setAttribute('aria-modal', 'true');
    chatPanel.setAttribute('aria-labelledby', 'chat-title');
    chatPanel.setAttribute('tabindex', '-1');

    var head = document.createElement('div');
    head.className = 'chat-head';

    /* Messenger identity block (REQ-134): initials avatar, sender name and a
       NON-collapsible demo label. The label lives in the header, outside the
       scroll container, so it can never be scrolled out of view (REQ-126). */
    var avatar = document.createElement('span');
    avatar.className = 'chat-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = 'W';

    var headText = document.createElement('div');
    headText.className = 'chat-head-text';

    var title = document.createElement('h2');
    title.className = 'chat-title';
    title.id = 'chat-title';
    title.textContent = ((window.wiziConfig || {}).brand || 'Wizi') + ' Team';

    var demoLabel = document.createElement('p');
    demoLabel.className = 'chat-demo-label';
    demoLabel.id = 'chat-demo-label';
    demoLabel.textContent = 'Example conversation - not live chat';

    headText.appendChild(title);
    headText.appendChild(demoLabel);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'chat-close';
    close.setAttribute('data-chat-close', '');
    close.setAttribute('aria-label', 'Close chat');
    close.innerHTML = chatCloseIcon;

    head.appendChild(avatar);
    head.appendChild(headText);
    head.appendChild(close);

    /* Single scroll container for the demo thread (REQ-137). It is deliberately
       NOT a live region: only chatStatus announces, so opening the panel never
       dumps the whole transcript into a screen reader. */
    chatBody = document.createElement('div');
    chatBody.className = 'chat-thread';
    chatBody.setAttribute('data-chat-thread', '');
    chatBody.setAttribute('role', 'group');
    chatBody.setAttribute('aria-label', 'Example conversation');
    chatBody.setAttribute('tabindex', '0');

    chatStrip = document.createElement('div');
    chatStrip.className = 'chat-strip';
    chatStrip.setAttribute('data-chat-strip', '');
    chatStrip.hidden = true;

    chatComposer = document.createElement('div');
    chatComposer.className = 'chat-composer';
    chatComposer.setAttribute('data-chat-composer', '');
    chatComposer.hidden = true;

    chatStatus = document.createElement('p');
    chatStatus.className = 'sr-only';
    chatStatus.setAttribute('role', 'status');

    chatPanel.appendChild(head);
    chatPanel.appendChild(chatBody);
    chatPanel.appendChild(chatStrip);
    chatPanel.appendChild(chatComposer);
    chatPanel.appendChild(chatStatus);
    chatEl.appendChild(backdrop);
    chatEl.appendChild(chatPanel);
    chatEl.hidden = true;

    document.body.appendChild(chatLauncher);
    document.body.appendChild(chatEl);

    chatLauncher.addEventListener('click', function () {
      if (chatOpen) closeChat();
      else openChat();
    });
    chatEl.addEventListener('click', function (e) {
      if (e.target.closest('[data-chat-close]')) closeChat();
    });
  }

  /* Scripted chat content (TASK-034, REQ-125/126): no live agent, no input that could
     imply a message is sent, no storage. Links come from the centralized config (REQ-117)
     and the enquiry link reuses this page's own relative contact path so nested pages work. */
  function chatEnquiryHref() {
    var link = document.querySelector('a[href$="contact.html"]');
    var base = link ? link.getAttribute('href') : 'contact.html';
    return base + '#enquiry';
  }

  /* Messenger thread content (TASK-038 / REQ-132 amended, REQ-137): the greeting
     plus the 10 illustrative messages rendered as asymmetric bubbles with static
     timestamps. No real client data; nothing is sent, stored or requested. */
  function renderChatContent() {
    if (!chatBody || chatBody.getAttribute('data-chat-rendered')) return;
    chatBody.setAttribute('data-chat-rendered', 'true');
    var brand = (window.wiziConfig || {}).brand || 'Wizi';

    /* Exactly the 10 illustrative messages (REQ-132): no extra welcome bubble, so the
       thread count is unambiguous for QA and the panel never reads as a live chat. */
    var messages = chatDemoMessages.slice();

    messages.forEach(function (message) {
      var row = document.createElement('div');
      row.className = 'chat-row chat-row--' + message.who;

      var bubble = document.createElement('div');
      bubble.className = 'chat-bubble chat-bubble--' + message.who;

      var text = document.createElement('p');
      text.className = 'chat-bubble-text';
      text.textContent = message.text;

      var meta = document.createElement('p');
      meta.className = 'chat-bubble-meta';
      meta.textContent =
        (message.who === 'team' ? brand + ' Team' : 'Visitor') +
        ' \u00b7 ' +
        message.time;

      bubble.appendChild(text);
      bubble.appendChild(meta);
      row.appendChild(bubble);
      chatBody.appendChild(row);
    });

    renderChatStrip();
    renderChatComposer();
  }

  /* Contact strip (TASK-039 / REQ-136): one compact row of >= 44px targets that
     replaces the three stacked quick-action buttons. Every value comes from the
     centralized config (REQ-117); WhatsApp renders only when a number exists (D-09). */
  function renderChatStrip() {
    if (!chatStrip || chatStrip.getAttribute('data-chat-rendered')) return;
    chatStrip.setAttribute('data-chat-rendered', 'true');
    var cfg = window.wiziConfig || {};

    var items = [{ label: 'Send enquiry', href: chatEnquiryHref() }];
    if (cfg.email && cfg.email.href) {
      items.push({ label: 'Email', href: cfg.email.href });
    }
    if (cfg.phone && cfg.phone.href) {
      items.push({ label: 'Call', href: cfg.phone.href });
    }
    if (cfg.whatsapp) {
      items.push({ label: 'WhatsApp', href: cfg.whatsapp, external: true });
    }

    var row = document.createElement('div');
    row.className = 'chat-strip-row';

    items.forEach(function (item) {
      var link = document.createElement('a');
      link.className = 'chat-strip-link';
      link.setAttribute('href', item.href);
      link.textContent = item.label;
      if (item.external) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
      link.addEventListener('click', function () {
        closeChat();
      });
      row.appendChild(link);
    });

    chatStrip.appendChild(row);

    if (cfg.hours) {
      var note = document.createElement('p');
      note.className = 'chat-strip-note';
      note.textContent = 'Office hours: ' + cfg.hours;
      chatStrip.appendChild(note);
    }

    chatStrip.hidden = false;
  }

  /* UI-only composer (TASK-040 / REQ-135, ADR-002): the message field and the send
     control are disabled and explain themselves. The non-transmitting attach control
     (REQ-133) sits in the bar. No request, no storage, no draft retention - the
     phase-2 messaging API is what makes this live. */
  function renderChatComposer() {
    if (!chatComposer || chatComposer.getAttribute('data-chat-rendered'))
      return;
    chatComposer.setAttribute('data-chat-rendered', 'true');

    var chip = document.createElement('div');
    chip.className = 'chat-attach-chip';
    chip.hidden = true;
    chip.setAttribute('data-chat-file-chip', '');

    var chipName = document.createElement('span');
    chipName.className = 'chat-attach-name';
    chipName.setAttribute('data-chat-file-name', '');

    var chipClear = document.createElement('button');
    chipClear.type = 'button';
    chipClear.className = 'chat-attach-clear';
    chipClear.setAttribute('data-chat-file-clear', '');
    chipClear.setAttribute('aria-label', 'Remove selected file');
    chipClear.textContent = '\u00d7';

    chip.appendChild(chipName);
    chip.appendChild(chipClear);

    var note = document.createElement('p');
    note.className = 'chat-send-note';
    note.id = 'chat-send-note';
    note.textContent =
      'Sending is not available in this version - email or call us instead.';

    var bar = document.createElement('div');
    bar.className = 'chat-composer-bar';

    var attachLabel = document.createElement('label');
    attachLabel.className = 'chat-attach-btn';
    attachLabel.setAttribute('for', 'chat-file');
    attachLabel.textContent = 'Attach';

    var attachInput = document.createElement('input');
    attachInput.type = 'file';
    attachInput.id = 'chat-file';
    attachInput.className = 'chat-file';
    attachInput.setAttribute('data-chat-file', '');
    attachInput.setAttribute('aria-describedby', 'chat-file-note');

    var field = document.createElement('input');
    field.type = 'text';
    field.className = 'chat-field';
    field.id = 'chat-field';
    field.disabled = true;
    field.placeholder = 'Message';
    field.setAttribute('aria-label', 'Message (not available in this version)');
    field.setAttribute('aria-describedby', 'chat-send-note');

    var send = document.createElement('button');
    send.type = 'button';
    send.className = 'chat-send';
    send.disabled = true;
    send.setAttribute(
      'aria-label',
      'Send message (not available in this version)'
    );
    send.textContent = 'Send';

    var fileNote = document.createElement('p');
    fileNote.className = 'chat-attach-note';
    fileNote.id = 'chat-file-note';
    fileNote.textContent =
      'Files are not uploaded or stored in this version. Attach the file to your email or enquiry instead.';

    bar.appendChild(attachLabel);
    bar.appendChild(attachInput);
    bar.appendChild(field);
    bar.appendChild(send);

    chatComposer.appendChild(chip);
    chatComposer.appendChild(bar);
    chatComposer.appendChild(note);
    chatComposer.appendChild(fileNote);
    chatComposer.hidden = false;

    attachInput.addEventListener('change', function () {
      var file = attachInput.files && attachInput.files[0];
      if (!file) {
        chip.hidden = true;
        chipName.textContent = '';
        return;
      }
      var kb = Math.max(1, Math.round(file.size / 1024));
      chipName.textContent = file.name + ' \u00b7 ' + kb + ' KB';
      chip.hidden = false;
      if (chatStatus) {
        chatStatus.textContent =
          'File selected: ' + file.name + '. It is not uploaded.';
      }
    });

    chipClear.addEventListener('click', function () {
      attachInput.value = '';
      chipName.textContent = '';
      chip.hidden = true;
      attachInput.focus();
      if (chatStatus) chatStatus.textContent = 'File removed.';
    });
  }

  function openChat() {
    buildChat();
    closeSheet();
    renderChatContent();
    chatReturnFocus = document.activeElement;
    chatEl.hidden = false;
    chatOpen = true;
    /* Open at the newest message (REQ-137). Done after the panel is visible so the
       scroll container has a measurable height; instant scroll keeps reduced-motion
       users free of animation. */
    if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
    document.body.classList.add('chat-open');
    chatLauncher.setAttribute('aria-expanded', 'true');
    var focusables = getFocusable(chatPanel);
    if (focusables.length) focusables[0].focus();
    else chatPanel.focus();
    document.addEventListener('keydown', onChatKeydown);
    chatStatus.textContent = 'Chat opened';
  }

  function closeChat() {
    if (!chatEl || !chatOpen) return;
    chatEl.hidden = true;
    chatOpen = false;
    /* Reset the picker so a chosen file is not retained across opens (EC-27/EC-38).
       The picker now lives in the composer, so search the whole panel. */
    if (chatPanel) {
      var picker = chatPanel.querySelector('[data-chat-file]');
      var chip = chatPanel.querySelector('[data-chat-file-chip]');
      var chipName = chatPanel.querySelector('[data-chat-file-name]');
      if (picker) picker.value = '';
      if (chip) chip.hidden = true;
      if (chipName) chipName.textContent = '';
    }
    document.body.classList.remove('chat-open');
    chatLauncher.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onChatKeydown);
    var target = chatReturnFocus || chatLauncher;
    if (target && typeof target.focus === 'function') target.focus();
    chatStatus.textContent = 'Chat closed';
  }

  function onChatKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeChat();
      return;
    }
    if (e.key !== 'Tab') return;
    var f = getFocusable(chatPanel);
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  buildChat();

  /* ---------------- Animated stat counters (TASK-007, REQ-006) ---------------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    var runCounter = function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (prefersReduced) {
        el.textContent = target.toLocaleString();
        return;
      }
      var start = null;
      var dur = 1400;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = Math.floor(p * target).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              runCounter(en.target);
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      Array.prototype.forEach.call(counters, function (c) {
        io.observe(c);
      });
    } else {
      Array.prototype.forEach.call(counters, runCounter);
    }
  }

  /* ---------------- Project category filter (TASK-011, REQ-035/036) ---------------- */
  var filterGroup = document.querySelector('[data-filter-group]');
  var projectList = document.querySelector('[data-project-list]');
  if (filterGroup && projectList) {
    var filterButtons = filterGroup.querySelectorAll('[data-filter]');
    var projectItems = projectList.querySelectorAll('[data-category]');
    var emptyState = document.querySelector('[data-project-empty]');
    var statusEl = document.querySelector('[data-filter-status]');

    var applyFilter = function (value) {
      var shown = 0;
      Array.prototype.forEach.call(projectItems, function (item) {
        var match =
          value === 'all' || item.getAttribute('data-category') === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (emptyState) emptyState.hidden = shown !== 0;
      if (statusEl) {
        statusEl.textContent =
          shown === 1 ? '1 project shown' : shown + ' projects shown';
      }
    };

    Array.prototype.forEach.call(filterButtons, function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter') || 'all';
        Array.prototype.forEach.call(filterButtons, function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        applyFilter(value);
      });
    });

    /* Keyboard: arrow keys move between filter buttons (roving focus). */
    filterGroup.addEventListener('keydown', function (e) {
      var keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (keys.indexOf(e.key) === -1) return;
      var list = Array.prototype.slice.call(filterButtons);
      var i = list.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      if (e.key === 'ArrowRight') i = (i + 1) % list.length;
      else if (e.key === 'ArrowLeft') i = (i - 1 + list.length) % list.length;
      else if (e.key === 'Home') i = 0;
      else i = list.length - 1;
      list[i].focus();
    });

    /* Empty-state shortcut: "show all projects" (EC-10). */
    var resetBtn = document.querySelector('[data-filter-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        Array.prototype.forEach.call(filterButtons, function (b) {
          b.setAttribute(
            'aria-pressed',
            b.getAttribute('data-filter') === 'all' ? 'true' : 'false'
          );
        });
        applyFilter('all');
        if (filterButtons[0]) filterButtons[0].focus();
      });
    }

    applyFilter('all');
  }

  /* ---------------- Centralized contact config hydration (TASK-016, REQ-117) ---------------- */
  var siteConfig = window.wiziConfig;
  if (siteConfig) {
    var fillText = function (selector, value) {
      if (!value) return;
      Array.prototype.forEach.call(
        document.querySelectorAll(selector),
        function (el) {
          el.textContent = value;
        }
      );
    };
    var fillLink = function (selector, href, label) {
      if (!href) return;
      Array.prototype.forEach.call(
        document.querySelectorAll(selector),
        function (el) {
          el.setAttribute('href', href);
          if (label) el.textContent = label;
        }
      );
    };

    if (siteConfig.address) {
      fillText('[data-site="address-line1"]', siteConfig.address.line1);
      fillText('[data-site="address-line2"]', siteConfig.address.line2);
    }
    if (siteConfig.phone) {
      fillLink(
        '[data-site="phone"]',
        siteConfig.phone.href,
        siteConfig.phone.display
      );
    }
    if (siteConfig.email) {
      fillLink(
        '[data-site="email"]',
        siteConfig.email.href,
        siteConfig.email.display
      );
    }
    fillText('[data-site="hours"]', siteConfig.hours);
    fillLink('[data-site="maps"]', siteConfig.mapsUrl);

    /* href-only hooks (used where the visible text is composed in markup) */
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-site-href]'),
      function (el) {
        var key = el.getAttribute('data-site-href');
        var href = '';
        if (key === 'phone' && siteConfig.phone) href = siteConfig.phone.href;
        if (key === 'email' && siteConfig.email) href = siteConfig.email.href;
        if (key === 'maps' && siteConfig.mapsUrl) href = siteConfig.mapsUrl;
        if (href) el.setAttribute('href', href);
      }
    );

    if (siteConfig.socials) {
      Array.prototype.forEach.call(
        document.querySelectorAll('[data-site-social]'),
        function (el) {
          var key = el.getAttribute('data-site-social');
          var social = siteConfig.socials[key];
          if (!social) return;
          el.setAttribute('href', social.url);
          el.setAttribute(
            'aria-label',
            siteConfig.brand + ' on ' + social.name
          );
        }
      );
    }
  }

  /* ---------------- Testimonial carousel (TASK-013, REQ-049) ---------------- */
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var track = carousel.querySelector('[data-carousel-track]');
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    var dotsWrap = carousel.querySelector('[data-carousel-dots]');
    var statusEl = carousel.querySelector('[data-carousel-status]');
    var reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    var pageCount = 1;
    var currentPage = 0;
    var autoTimer = null;
    var paused = false;
    var slides = track.querySelectorAll('[data-carousel-slide]');

    var scrollBehavior = function () {
      return reduceMotion ? 'auto' : 'smooth';
    };

    /* Cards fully visible per view, measured from the first slide + gap. */
    var perView = function () {
      if (!slides.length) return 1;
      var slideWidth = slides[0].getBoundingClientRect().width;
      if (!slideWidth) return 1;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return Math.max(
        1,
        Math.round((track.clientWidth + gap) / (slideWidth + gap))
      );
    };

    /* Slide index a page starts at; the final page is clamped to the end. */
    var pageStart = function (page) {
      var pv = perView();
      return Math.max(0, Math.min(page * pv, slides.length - pv));
    };

    var pageOffset = function (page) {
      var slide = slides[pageStart(page)];
      return slide ? slide.offsetLeft : 0;
    };

    var goToPage = function (index) {
      var target = Math.max(0, Math.min(index, pageCount - 1));
      var left = pageOffset(target);
      if (typeof track.scrollTo === 'function') {
        track.scrollTo({ left: left, behavior: scrollBehavior() });
      } else {
        track.scrollLeft = left;
      }
    };

    var stopAuto = function () {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    var userInteracted = function () {
      paused = true;
      stopAuto();
    };

    var calcPages = function () {
      pageCount = Math.max(1, Math.ceil(slides.length / perView()));
    };

    var syncState = function () {
      calcPages();
      if (dotsWrap && dotsWrap.children.length !== pageCount) {
        renderDots();
      }
      var nearest = 0;
      var shortest = Infinity;
      for (var p = 0; p < pageCount; p += 1) {
        var distance = Math.abs(track.scrollLeft - pageOffset(p));
        if (distance < shortest) {
          shortest = distance;
          nearest = p;
        }
      }
      currentPage = Math.min(pageCount - 1, Math.max(0, nearest));
      if (dotsWrap) {
        Array.prototype.forEach.call(
          dotsWrap.querySelectorAll('[data-page]'),
          function (dot) {
            dot.setAttribute(
              'aria-current',
              parseInt(dot.getAttribute('data-page'), 10) === currentPage
                ? 'true'
                : 'false'
            );
          }
        );
      }
      if (prevBtn) prevBtn.disabled = currentPage === 0;
      if (nextBtn) nextBtn.disabled = currentPage >= pageCount - 1;
      if (statusEl) {
        statusEl.textContent =
          'Slide group ' + (currentPage + 1) + ' of ' + pageCount;
      }
    };

    var renderDots = function () {
      if (!dotsWrap) return;
      dotsWrap.textContent = '';
      for (var i = 0; i < pageCount; i += 1) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('data-page', String(i));
        dot.setAttribute('aria-label', 'Go to slide group ' + (i + 1));
        dot.addEventListener('click', function (event) {
          var idx = parseInt(event.currentTarget.getAttribute('data-page'), 10);
          userInteracted();
          goToPage(idx);
        });
        dotsWrap.appendChild(dot);
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        userInteracted();
        goToPage(currentPage - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        userInteracted();
        goToPage(currentPage + 1);
      });
    }

    /* Keyboard: arrow/Home/End keys move the carousel while it has focus. */
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        userInteracted();
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        userInteracted();
        goToPage(currentPage - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        userInteracted();
        goToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        userInteracted();
        goToPage(pageCount - 1);
      }
    });

    /* Pause auto-slide while hovering or when focus is inside. */
    carousel.addEventListener('mouseenter', function () {
      paused = true;
    });
    carousel.addEventListener('mouseleave', function () {
      paused = false;
    });
    carousel.addEventListener('focusin', function () {
      paused = true;
    });
    carousel.addEventListener('focusout', function () {
      paused = false;
    });

    var rafPending = false;
    track.addEventListener('scroll', function () {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(function () {
        rafPending = false;
        syncState();
      });
    });

    /* Index of the first slide still (partly) in view. */
    var firstVisibleIndex = function () {
      for (var i = 0; i < slides.length; i += 1) {
        if (
          slides[i].offsetLeft + slides[i].offsetWidth >
          track.scrollLeft + 2
        ) {
          return i;
        }
      }
      return 0;
    };

    var rebuild = function () {
      if (!slides.length) return;
      if (!slides[0].getBoundingClientRect().width)
        return; /* not laid out yet */
      var anchor = firstVisibleIndex();
      calcPages();
      renderDots();
      var page = Math.min(pageCount - 1, Math.floor(anchor / perView()));
      track.scrollLeft = pageOffset(page);
      syncState();
    };

    rebuild();
    window.addEventListener('resize', rebuild);
    if (document.readyState !== 'complete') {
      window.addEventListener('load', rebuild);
    }
    window.requestAnimationFrame(rebuild);

    /* Optional auto-slide - disabled when reduced motion is requested (AC-3). */
    if (!reduceMotion) {
      autoTimer = window.setInterval(function () {
        if (paused) return;
        var next = currentPage + 1 >= pageCount ? 0 : currentPage + 1;
        goToPage(next);
      }, 6000);
    }
  }

  /* ---------------- Enquiry form validation (TASK-015, REQ-050…057) ---------------- */
  var enquiryForm = document.querySelector('[data-enquiry-form]');
  if (enquiryForm) {
    var summaryBox = document.querySelector('[data-form-summary]');
    var summaryList = document.querySelector('[data-form-errors]');
    var successBox = document.querySelector('[data-form-success]');
    var submitted = false;

    var setError = function (field, message) {
      var errorEl = document.getElementById(field.id + '-error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
      field.setAttribute('aria-invalid', 'true');
      field.classList.add('is-invalid');
    };

    var clearError = function (field) {
      var errorEl = document.getElementById(field.id + '-error');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
      field.removeAttribute('aria-invalid');
      field.classList.remove('is-invalid');
    };

    var labelFor = function (field) {
      var label = enquiryForm.querySelector('label[for="' + field.id + '"]');
      return label ? label.textContent.replace('*', '').trim() : field.name;
    };

    var fieldMessage = function (field) {
      var value = (field.value || '').trim();

      if (field.type === 'checkbox') {
        return field.checked ? '' : 'Please confirm before submitting.';
      }
      if (field.required && !value) {
        return labelFor(field) + ' is required.';
      }
      if (!value) return '';

      if (field.id === 'enquiry-name') {
        if (value.length < 2) return 'Please enter at least 2 characters.';
        if (value.length > 100) return 'Please keep this under 100 characters.';
      }
      if (field.id === 'enquiry-email') {
        if (value.length > 254) return 'Please enter a valid email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          return 'Please enter a valid email address (e.g. name@example.com).';
        }
      }
      if (field.id === 'enquiry-phone') {
        if (!/^[0-9+()\-\s]+$/.test(value)) {
          return 'Please use digits, spaces and + ( ) - only.';
        }
        var digits = value.replace(/\D/g, '');
        if (digits.length < 7 || digits.length > 15) {
          return 'Please enter a phone number with 7 to 15 digits.';
        }
      }
      if (field.id === 'enquiry-message') {
        if (value.length < 10) return 'Please give us at least 10 characters.';
        if (value.length > 2000)
          return 'Please keep your message under 2000 characters.';
      }
      if (field.id === 'enquiry-subject' && value.length > 150) {
        return 'Please keep the subject under 150 characters.';
      }
      return '';
    };

    var fields = Array.prototype.slice.call(
      enquiryForm.querySelectorAll('input, select, textarea')
    );

    var validateField = function (field) {
      var message = fieldMessage(field);
      if (message) setError(field, message);
      else clearError(field);
      return message;
    };

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        if (submitted) validateField(field);
      });
      field.addEventListener('input', function () {
        if (submitted) validateField(field);
      });
    });

    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();
      submitted = true;
      var problems = [];

      fields.forEach(function (field) {
        var message = validateField(field);
        if (message) {
          problems.push({ field: field, message: message });
        }
      });

      if (problems.length) {
        if (successBox) successBox.hidden = true;
        if (summaryBox && summaryList) {
          summaryList.textContent = '';
          problems.forEach(function (problem) {
            var item = document.createElement('li');
            var link = document.createElement('a');
            link.href = '#' + problem.field.id;
            link.textContent = problem.message;
            link.className = 'underline';
            item.appendChild(link);
            summaryList.appendChild(item);
          });
          summaryBox.hidden = false;
          summaryBox.focus();
        }
        return;
      }

      if (summaryBox) summaryBox.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.focus();
      }
      /* Nothing is sent and nothing is stored (REQ-056, REQ-103). */
      enquiryForm.reset();
      submitted = false;
      fields.forEach(clearError);
    });
  }

  /* ---------------- Progressive Web App (PWA) ---------------- *
   * Registers the offline service worker. The URL is resolved from this
   * script's own location (assets/js/main.js -> site root) so it works both
   * at the domain root and under a sub-folder deployment (ADR-009 paths). */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      var script = document.querySelector('script[src*="assets/js/main.js"]');
      var swUrl;
      try {
        swUrl = script
          ? new URL('../../service-worker.js', script.src)
          : new URL('service-worker.js', document.baseURI);
      } catch (err) {
        return;
      }
      navigator.serviceWorker.register(swUrl).catch(function () {
        /* Offline support is an enhancement; ignore unsupported contexts. */
      });
    });
  }
})();
