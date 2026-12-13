function goTo(id) {
  var el = document.getElementById(id);
  if (!el) return;

  el.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
  closeMenu();
}

function closeMenu() {
  var nav = document.getElementById('navLinks');
  var menuBtn = document.getElementById('hamburger');
  if (nav) nav.classList.remove('open');
  if (menuBtn) {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
}

var menuBtn = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });
}

var lineFill = document.getElementById('lineFill');
var dots = [
  document.getElementById('dot1'),
  document.getElementById('dot2'),
  document.getElementById('dot3'),
  document.getElementById('dot4')
];
var processSection = document.getElementById('process');

if (lineFill && processSection && dots.every(Boolean)) {
  window.addEventListener('scroll', function () {
    var rect = processSection.getBoundingClientRect();
    var viewport = window.innerHeight;
    var progress = (viewport * 0.6 - rect.top) / (rect.height * 0.8);
    progress = Math.max(0, Math.min(1, progress));
    lineFill.style.height = (progress * 100) + '%';

    dots.forEach(function (dot, index) {
      dot.classList.toggle('active', progress > (index + 0.2) / dots.length);
    });
  }, { passive: true });
}

var pills = document.querySelectorAll('.pill');
var budgetSelect = document.getElementById('budget');

function syncBudgetPills(value) {
  pills.forEach(function (pill) {
    pill.classList.toggle('active', pill.getAttribute('data-budget') === value);
  });
}

if (budgetSelect) {
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var value = this.getAttribute('data-budget');
      budgetSelect.value = value;
      syncBudgetPills(value);
    });
  });

  budgetSelect.addEventListener('change', function () {
    syncBudgetPills(this.value);
  });
}

var ticker = document.getElementById('tickerTrack');
var tickerToggle = document.getElementById('tickerToggle');

if (ticker && tickerToggle) {
  tickerToggle.addEventListener('click', function () {
    var paused = ticker.style.animationPlayState === 'paused';
    ticker.style.animationPlayState = paused ? 'running' : 'paused';
    tickerToggle.textContent = paused ? 'Pause' : 'Play';
    tickerToggle.setAttribute('aria-label', paused ? 'Pause concept ticker' : 'Play concept ticker');
  });

  ticker.addEventListener('mouseenter', function () {
    if (tickerToggle.textContent === 'Pause') ticker.style.animationPlayState = 'paused';
  });

  ticker.addEventListener('mouseleave', function () {
    if (tickerToggle.textContent === 'Pause') ticker.style.animationPlayState = 'running';
  });
}

function selectHouse(value) {
  var houseSelect = document.getElementById('houseType');
  if (!houseSelect) return;

  var matchingOption = Array.from(houseSelect.options).find(function (option) {
    return option.text.indexOf(value) !== -1;
  });

  if (matchingOption) houseSelect.value = matchingOption.value;
  goTo('contact');
  houseSelect.focus({ preventScroll: true });
}

var form = document.getElementById('contactForm');
var successBox = document.getElementById('successMsg');
var businessEmail = 'Phomellomokonyane9@gmail.com';

function setError(id, message) {
  var element = document.getElementById(id);
  if (element) element.textContent = message;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('emailAddress').value.trim();
    var stand = document.getElementById('stand').value.trim();
    var house = document.getElementById('houseType').value;
    var budget = document.getElementById('budget').value;
    var message = document.getElementById('message').value.trim();
    var consent = document.getElementById('consent');
    var checkedExtras = document.querySelectorAll('.extras-grid input:checked');
    var extras = [];

    setError('nameError', '');
    setError('emailError', '');
    setError('standError', '');
    setError('consentError', '');

    var valid = true;
    if (name.length < 2) {
      setError('nameError', 'Please enter your name.');
      valid = false;
    }
    if (!isValidEmail(email)) {
      setError('emailError', 'Enter a valid email address.');
      valid = false;
    }
    if (stand.length < 3) {
      setError('standError', 'Please enter the stand location.');
      valid = false;
    }
    if (!house) {
      document.getElementById('houseType').focus();
      valid = false;
    }
    if (!consent.checked) {
      setError('consentError', 'Please agree before sending your enquiry.');
      valid = false;
    }

    if (!valid) {
      var firstError = form.querySelector('.field-error:not(:empty)');
      if (firstError) firstError.previousElementSibling.focus();
      return;
    }

    checkedExtras.forEach(function (checkbox) {
      extras.push(checkbox.value);
    });

    var emailBody = [
      'Hello Bathokwa Holdings,',
      '',
      'I would like to request a site assessment.',
      'Name: ' + name,
      'Email: ' + email,
      'Stand location: ' + stand,
      'House type: ' + house,
      'Budget: ' + budget,
      'Extras: ' + (extras.length ? extras.join(', ') : 'None'),
      'Notes: ' + (message || 'No additional notes'),
      '',
      'Regards,',
      name
    ].join('\n');

    successBox.style.display = 'block';
    successBox.textContent = 'Your email draft is ready. Review it and press Send in your email app.';
    successBox.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center'
    });

    window.location.href = 'mailto:' + businessEmail
      + '?subject=' + encodeURIComponent('Site assessment enquiry')
      + '&body=' + encodeURIComponent(emailBody);
  });
}

var currentYear = document.getElementById('currentYear');
if (currentYear) currentYear.textContent = new Date().getFullYear();
