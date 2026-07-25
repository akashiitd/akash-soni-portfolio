/* ============================================================
   Akash Soni — Personal Site
   Anthropic-inspired design
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initMeetingForm();
  initPlatformPicker();
  initFooterYear();
});

/* ── NAV ──────────────────────────────────────────────────── */
function initNav() {
  const nav       = document.getElementById('nav');
  const hamburger = document.getElementById('navHamburger');
  const drawer    = document.getElementById('navDrawer');

  // scroll shadow
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // hamburger toggle
  hamburger?.addEventListener('click', () => {
    const open = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!open));
    drawer.setAttribute('aria-hidden', String(open));
  });

  // close drawer on link click (mobile)
  drawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    });
  });

  // smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // nav height + breathing room
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── REVEAL ON SCROLL ────────────────────────────────────── */
function initReveal() {
  // Stagger delay for sibling elements within same parent
  const staggerParents = [
    '.hero-inner',
    '.about-right',
    '.contact-cards',
    '.project-list',
    '.gallery-grid',
    '.hero-actions',
    '.hero-social',
  ];

  // Apply stagger delays
  staggerParents.forEach(sel => {
    const parent = document.querySelector(sel);
    if (!parent) return;
    parent.querySelectorAll('.js-reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 80}ms`;
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.js-reveal').forEach(el => observer.observe(el));
}

/* ── PLATFORM PICKER ─────────────────────────────────────── */
function initPlatformPicker() {
  const buttons  = document.querySelectorAll('.platform-btn');
  const select   = document.getElementById('platform');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (select) select.value = btn.dataset.platform;
    });
  });

  // Sync select → button highlight
  select?.addEventListener('change', () => {
    buttons.forEach(b => {
      b.classList.toggle('active', b.dataset.platform === select.value);
    });
  });
}

/* ── MEETING FORM ────────────────────────────────────────── */
function initMeetingForm() {
  const form    = document.getElementById('meetingForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  // Set date min to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Clear error state when user edits a field
  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        field.setAttribute('aria-invalid', 'false');
        const errorEl = document.getElementById(`${field.id}-error`);
        if (errorEl) { errorEl.textContent = ''; errorEl.setAttribute('hidden', ''); }
      }
    });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();

    if (!validateForm(form)) return;

    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      // EmailJS — replace with real service/template IDs
      // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', {
      //   name:     form.name.value,
      //   email:    form.email.value,
      //   platform: form.platform.value,
      //   date:     form.date.value,
      //   time:     form.time.value,
      //   duration: form.duration.value,
      //   message:  form.message.value,
      // });

      // Simulate a short delay for demo
      await new Promise(r => setTimeout(r, 800));

      // Show success
      if (success) {
        success.removeAttribute('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();

      // Generate calendar link
      const date     = form.date?.value || '';
      const time     = form.time?.value || '10:00';
      const duration = parseInt(form.duration?.value || '60', 10);
      if (date) showCalendarLinks(date, time, duration);

    } catch (err) {
      console.error('Meeting form error:', err);
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      alert('Something went wrong. Please email me directly at altruisticsoni@gmail.com');
      return;
    }

    submitBtn.textContent = 'Sent!';
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 3000);
  });
}

/* Form validation — sets aria-invalid + shows inline error messages */
function validateForm(form) {
  let valid = true;
  let firstInvalid = null;

  const ERROR_MESSAGES = {
    name:     'Please enter your name.',
    email:    'Please enter a valid email address.',
    platform: 'Please select a platform.',
    date:     'Please choose a date today or in the future.',
    time:     'Please select a preferred time.',
  };

  const requiredFields = form.querySelectorAll('[required]');

  requiredFields.forEach(field => {
    const errorEl = field.id ? document.getElementById(`${field.id}-error`) : null;
    let msg = '';

    if (!field.value.trim()) {
      msg = ERROR_MESSAGES[field.name] || 'This field is required.';
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      msg = ERROR_MESSAGES.email;
    } else if (field.type === 'date') {
      const selected = new Date(field.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) msg = ERROR_MESSAGES.date;
    }

    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) { errorEl.textContent = msg; errorEl.removeAttribute('hidden'); }
      if (!firstInvalid) firstInvalid = field;
      valid = false;
    } else {
      field.setAttribute('aria-invalid', 'false');
      field.style.borderColor = '';
      if (errorEl) { errorEl.textContent = ''; errorEl.setAttribute('hidden', ''); }
    }
  });

  if (firstInvalid) firstInvalid.focus();
  return valid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Footer year */
function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* Calendar links */
function showCalendarLinks(date, time, durationMins) {
  const [year, month, day] = date.split('-');
  const [hour, min]        = time.split(':');

  const startDate = new Date(year, month - 1, day, hour, min);
  const endDate   = new Date(startDate.getTime() + durationMins * 60000);

  const fmt = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Meeting+with+Akash+Soni&dates=${fmt(startDate)}/${fmt(endDate)}&details=Scheduled+via+akashsoni.com`;

  // Non-intrusive notification banner
  const banner = document.createElement('div');
  banner.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: #1a1a18; color: #faf9f6;
    padding: 16px 20px; border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 14px; font-weight: 500;
    display: flex; flex-direction: column; gap: 10px;
    box-shadow: 0 8px 32px rgba(0,0,0,.24);
    max-width: 300px;
  `;
  banner.innerHTML = `
    <span>Meeting request sent.</span>
    <a href="${gcal}" target="_blank" rel="noopener" style="color:#faf9f6; font-weight:600; text-underline-offset:.15em;">Add to Google Calendar →</a>
    <button onclick="this.closest('div').remove()" style="position:absolute;top:10px;right:12px;background:none;border:none;color:#aeada1;font-size:18px;cursor:pointer;line-height:1;" aria-label="Dismiss">&times;</button>
  `;
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 8000);
}
