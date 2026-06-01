/* ================================================
   MUBTASIM FUAD KHAN — PORTFOLIO JAVASCRIPT
   
   JS er structure:
   1. DOM Selection (element dhora)
   2. Navbar — scroll effect + hamburger menu
   3. Typing Animation (Hero role text)
   4. Particle System (Hero background)
   5. Scroll Reveal Animation
   6. Active Nav Link (scroll spy)
   7. Contact Form Handler
   8. Init — shob ek sathe run kora
================================================ */


/* ================================================
   CONCEPT: DOM — Document Object Model
   
   Browser HTML parse kore ekta "tree" banay.
   JS sei tree er node gulo dhore manipulate kore.
   
   document → Entire page er root object
   document.querySelector('.navbar') → CSS selector diye element dhoro
   document.getElementById('hero') → ID diye element dhoro
   document.querySelectorAll('.card') → Sob matching elements (NodeList)
================================================ */


/* ================================================
   1. DOM ELEMENTS — Shob dorkar element ek jagay
   
   Best practice: Shurute shob element select koro
   Baar baar querySelector call costly (slow)
================================================ */

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
const navItems  = document.querySelectorAll('.nav-link');
const typingEl  = document.getElementById('typing-text');
const particles = document.getElementById('particles');
const sendBtn   = document.getElementById('send-btn');

// Sections — scroll spy er jonno
const sections  = document.querySelectorAll('section[id]');
/*
  querySelectorAll → NodeList return kore (array-like)
  'section[id]' → Attribute selector: id ache emon shob section
*/


/* ================================================
   2. NAVBAR
   
   Feature 1: Scroll korলে navbar shrink + shadow
   Feature 2: Hamburger click e mobile menu open/close
   Feature 3: Mobile menu link click e menu close
================================================ */

// --- 2a. Scroll Effect ---
/*
  window.addEventListener(event, callback)
  event: 'scroll', 'click', 'resize', 'load' etc.
  callback: event fire hoলে ja run hobe
*/
window.addEventListener('scroll', () => {
  /*
    Arrow function: () => { } = function() { }
    Shorter syntax, modern JS way
    
    window.scrollY → Koto pixel niche scroll korecho
  */
  if (window.scrollY > 50) {
    // 50px er beshi scroll korলে 'scrolled' class add
    navbar.classList.add('scrolled');
    /*
      classList → Element er class list
      .add('name')    → class add koro
      .remove('name') → class remove koro
      .toggle('name') → thakলে remove, na thakলে add
      .contains('name') → ache ki na check
    */
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --- 2b. Hamburger Menu ---
hamburger.addEventListener('click', () => {
  // Toggle → open thakলে close, close thakলে open
  navLinks.classList.toggle('open');

  // Hamburger icon animation (3 line → X)
  hamburger.classList.toggle('active');

  /*
    CSS e .hamburger.active span style korbo
    But amar CSS e add korini, so JS e directly kori:
  */
  const spans = hamburger.querySelectorAll('span');
  if (hamburger.classList.contains('active')) {
    // X shape banao
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    /*
      element.style.property = 'value'
      → Inline style directly set kore
      CSS e style.css er cheye priority beshi
    */
  } else {
    // Normal 3-line reset
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// --- 2c. Mobile menu link click e close ---
navItems.forEach(link => {
  /*
    forEach → Array/NodeList er protiti element e ekta function run kore
    link → Current element (each iteration)
  */
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    // Reset hamburger spans
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});


/* ================================================
   3. TYPING ANIMATION
   
   Concept:
   - Ekta array te role text gulo rakho
   - Ek ek kore character type koro (setInterval)
   - Puro type hoলে mecho (delete) koro
   - Next text e jao
   
   setInterval(fn, ms) → ms millisecond por por fn run kore
   setTimeout(fn, ms)  → ms millisecond pore ekbaar fn run kore
   clearInterval(id)   → Interval band kore
================================================ */

const typingTexts = [
  'ML Engineer',
  'Software Engineer',
  'Python Developer',
  'AI Enthusiast',
  'Problem Solver'
];

let textIndex    = 0;   // Ekhon kon text cholche
let charIndex    = 0;   // Ekhon kon character type hochhe
let isDeleting   = false; // Delete mode on/off
let typingTimer  = null;  // Timer reference (clear korte lagbe)

function typeEffect() {
  /*
    Function declaration:
    function name() { } → hoisting hoy (shurute define na korleo call korা jay)
    const name = () => { } → hoisting hoy na
  */

  const currentText = typingTexts[textIndex];
  // Array indexing: 0 theke shuru, [] diye access

  if (isDeleting) {
    // Delete mode: character kom koro
    charIndex--;
    typingEl.textContent = currentText.substring(0, charIndex);
    /*
      .textContent → Element er text content set/get kore
      .substring(start, end) → String er portion nao
      substring(0, 3) → 0 theke 3 (exclusive) = first 3 chars
    */
  } else {
    // Type mode: character add koro
    charIndex++;
    typingEl.textContent = currentText.substring(0, charIndex);
  }

  // Typing speed control
  let typeSpeed = isDeleting ? 60 : 100;
  // Ternary operator: condition ? value_if_true : value_if_false

  if (!isDeleting && charIndex === currentText.length) {
    // Puro text type hয়ে গেছে → Pause kore delete shuru
    typeSpeed = 1500; // 1.5 second pause
    isDeleting = true;

  } else if (isDeleting && charIndex === 0) {
    // Shob delete hয়ে গেছে → Next text e jao
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    // Modulo (%) → Array wrap around kore (last text er পরে আবার first)
    // 4 % 5 = 4, 5 % 5 = 0 (back to start)
    typeSpeed = 400; // Pause before typing next
  }

  typingTimer = setTimeout(typeEffect, typeSpeed);
  // Recursive setTimeout → setInterval er cheye better control
}

// Typing animation shuru koro
typeEffect();


/* ================================================
   4. PARTICLE SYSTEM
   
   Concept:
   - Random position e div create koro
   - CSS animation diye upore float karo
   - Ek ek kore generate koro (setInterval)
================================================ */

function createParticle() {
  const particle = document.createElement('div');
  /*
    createElement → New HTML element create kore (DOM e add hoy na ekhono)
    .classList.add → Pore CSS e particle style ache
    .style.xxx → Inline style set
    .appendChild → Parent element e add kore
  */
  particle.classList.add('particle');

  // Random horizontal position
  const xPos = Math.random() * 100;
  /*
    Math.random() → 0 to 1 (exclusive) random number
    * 100 → 0 to 100 range
  */
  particle.style.left = xPos + '%';

  // Random size (1px to 4px)
  const size = Math.random() * 3 + 1;
  particle.style.width  = size + 'px';
  particle.style.height = size + 'px';

  // Random animation duration (8s to 18s)
  const duration = Math.random() * 10 + 8;
  particle.style.animationDuration = duration + 's';

  // Random delay so they don't all start together
  const delay = Math.random() * 4;
  particle.style.animationDelay = delay + 's';

  // Random opacity
  particle.style.opacity = Math.random() * 0.6 + 0.2;

  // DOM e add koro
  particles.appendChild(particle);

  // Animation শেষে remove koro (memory leak prevent)
  setTimeout(() => {
    particle.remove();
    /*
      remove() → DOM theke element remove kore
      Memory management: unused element remove kora important
    */
  }, (duration + delay) * 1000);
  // setTimeout ms e → second * 1000
}

// Prati 600ms e ekta particle create koro
setInterval(createParticle, 600);

// Shurute kichu particle tatkhonat banao (empty feel na laguk)
for (let i = 0; i < 15; i++) {
  /*
    for loop:
    let i = 0   → initialization
    i < 15      → condition (false hoলে stop)
    i++         → after each iteration (i = i + 1)
  */
  setTimeout(createParticle, i * 100);
  // Staggered start — ek sathe na, 100ms gap e
}


/* ================================================
   5. SCROLL REVEAL ANIMATION
   
   Concept: Intersection Observer API
   
   Browser built-in API — element viewport e
   ashলে automatically callback fire kore.
   
   Amra CSS e .reveal class diyeছি (hidden)
   Element visible hoলে .visible class add korbo (show)
   
   Keno? User e scroll niche gele dhire dhire
   element appear hobe — professional feel
================================================ */

/*
  IntersectionObserver(callback, options)
  callback → Element intersect hoলে run hobe
  options  → Configuration
*/
const revealObserver = new IntersectionObserver(
  (entries) => {
    /*
      entries → Sob observed element er list
      (page e multiple .reveal element ache)
    */
    entries.forEach(entry => {
      /*
        entry.isIntersecting → true/false
        true = element viewport e ache
      */
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        /*
          entry.target → Actual DOM element
          CSS e .reveal.visible → opacity:1, transform:none
        */
        // Ek baar visible hoলে observe band koro (performance)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    /*
      threshold: 0.15 → Element er 15% viewport e ashলে trigger
      0 = 1px visible hoলei trigger
      1 = puro element visible hoলে trigger
    */
    rootMargin: '0px 0px -50px 0px'
    /*
      rootMargin → Viewport er effective boundary adjust kore
      '-50px' bottom → 50px আগে trigger korbe
      (element viewport bottom touch korার আগেই)
    */
  }
);

// Shob .reveal element observe korতে দাও
function initReveal() {
  /*
    Kon element gulo reveal animation pabe?
    Section header, cards, about content — shob
  */
  const revealElements = document.querySelectorAll(
    '.section-header, .about-container, .skill-category, ' +
    '.project-card, .contact-card, .contact-form, .about-image'
  );

  revealElements.forEach(el => {
    el.classList.add('reveal');
    // .reveal class add = initially hidden
    revealObserver.observe(el);
    // Observer ke bolo "ei element monitor koro"
  });
}


/* ================================================
   6. SCROLL SPY — Active Nav Link
   
   Concept:
   User scroll korলে, ekhon kon section e ache
   seta detect kore, sei link e 'active' class add koro
   
   CSS e .nav-link.active → highlighted style
================================================ */

// CSS e active style add kori (dynamic)
// (Style.css e add na koreছিলাম — JS diye inject kori)
const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: var(--accent-cyan) !important;
  }
  .nav-link.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(style);
/*
  document.head.appendChild → <head> er shেষে add kore
  Dynamic CSS inject — runtime e style change
*/

const scrollSpyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        // entry.target.id → Section er id attribute

        // Shob link theke active remove koro
        navItems.forEach(link => link.classList.remove('active'));

        // Matching link e active add koro
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        /*
          Template literal: `string ${variable} string`
          Backtick (`) use kore — variable embed korা jay
          `#${id}` = '#hero' or '#about' etc.
        */
        if (activeLink) activeLink.classList.add('active');
        // if (condition) statement → One line if (no braces needed)
      }
    });
  },
  {
    threshold: 0.4, // 40% visible hoলে active
    rootMargin: '-80px 0px -40% 0px'
    // Navbar height (-80px) compensate
  }
);

function initScrollSpy() {
  sections.forEach(section => {
    scrollSpyObserver.observe(section);
  });
}


/* ================================================
   7. CONTACT FORM HANDLER
   
   Concept:
   - Form data collect koro
   - Validate koro (empty check, email format)
   - Success/Error feedback dao
   
   Note: Actual email send korতে EmailJS ba
   backend lagbe — ekhon UI feedback show korbo
================================================ */

function handleFormSubmit() {
  // Input values get koro
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  /*
    .value → Input field er current value
    .trim() → Leading/trailing whitespace remove
    "  hello  " → "hello"
  */

  // --- Validation ---
  if (!name || !email || !message) {
    // Falsy values: '', null, undefined, 0, false
    showFormFeedback('⚠️ Please fill in all fields!', 'error');
    return;
    // return → Function theke ber hoye jao (stop execution)
  }

  // Email format validate — Regular Expression (RegEx)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  /*
    RegEx — Pattern matching
    /pattern/ → RegEx literal
    ^ = string start
    [^\s@]+ = one or more chars that are NOT space or @
    @ = literal @
    \. = literal dot
    $ = string end
    
    Valid: user@domain.com ✓
    Invalid: userATdomain.com ✗
  */
  if (!emailRegex.test(email)) {
    // .test(string) → RegEx match korলে true
    showFormFeedback('⚠️ Please enter a valid email!', 'error');
    return;
  }

  // --- Submit button loading state ---
  sendBtn.textContent = 'Sending... ⏳';
  sendBtn.disabled = true;
  // disabled = true → Button click hobe na

  // Simulate sending (real e EmailJS call jabe ekhane)
  setTimeout(() => {
    sendBtn.textContent = 'Send Message 🚀';
    sendBtn.disabled = false;

    showFormFeedback(
      `✅ Message sent! I'll get back to you soon, ${name}!`,
      'success'
    );

    // Form clear koro
    document.getElementById('name').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('message').value = '';

  }, 1500); // 1.5 second delay (real API call simulate)
}

function showFormFeedback(message, type) {
  /*
    Parameters:
    message → Text to show
    type → 'success' or 'error' (color change er jonno)
  */

  // Existing feedback remove (duplicate na laguk)
  const existing = document.querySelector('.form-feedback');
  if (existing) existing.remove();

  // New feedback element create
  const feedback = document.createElement('div');
  feedback.classList.add('form-feedback');
  feedback.textContent = message;

  // Style based on type
  Object.assign(feedback.style, {
    /*
      Object.assign(target, source) → source er properties target e copy
      Multiple style ek sathe set korার shortcut
    */
    padding: '0.9rem 1.2rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
    background: type === 'success'
      ? 'rgba(0, 255, 136, 0.1)'
      : 'rgba(255, 80, 80, 0.1)',
    border: `1px solid ${type === 'success' ? '#00ff88' : '#ff5050'}`,
    color: type === 'success' ? '#00ff88' : '#ff5050',
    animation: 'fadeIn 0.3s ease'
  });

  // Form er shesha add koro
  document.querySelector('.contact-form').appendChild(feedback);

  // 4 second por auto remove
  setTimeout(() => {
    feedback.style.opacity = '0';
    feedback.style.transition = 'opacity 0.3s ease';
    setTimeout(() => feedback.remove(), 300);
  }, 4000);
}

// Global scope e rakho → HTML onclick="handleFormSubmit()" access korতে
window.handleFormSubmit = handleFormSubmit;
/*
  window object = global scope (browser)
  window.fn = fn → HTML attribute theke call korতে
  parba: onclick="handleFormSubmit()"
*/


/* ================================================
   8. SMOOTH ANCHOR SCROLL (Better UX)
   
   Problem: Navbar fixed ache, so section e jump
   korলে navbar content ke cover kore
   
   Solution: Scroll position theke navbar height
   minus koro
================================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  /*
    'a[href^="#"]' → href je "#" diye shuru hoy shob a tag
    ^ = starts with (CSS attribute selector)
  */
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    /*
      preventDefault() → Browser er default behavior rokko
      Link click e default: instantly jump to section
      Amra custom smooth scroll korbo
    */

    const targetId = this.getAttribute('href');
    // this → Event target element (clicked anchor)
    const target = document.querySelector(targetId);

    if (target) {
      const navbarHeight = navbar.offsetHeight;
      // offsetHeight → Element er actual rendered height (px)

      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;
      /*
        getBoundingClientRect() → Element er position/size
        .top → Viewport top theke distance
        + window.scrollY → Current scroll position add (absolute position)
        - navbarHeight → Navbar cover na korte
        - 20 → Extra breathing room
      */

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
        // 'smooth' → CSS scroll-behavior: smooth er JS version
      });
    }
  });
});


/* ================================================
   9. CURRENT YEAR — Footer
   
   Copyright year auto-update
   2025, 2026 manually change na korতে hobe
================================================ */

const yearEl = document.querySelector('.footer-sub');
if (yearEl) {
  const year = new Date().getFullYear();
  // new Date() → Current date/time object
  // .getFullYear() → 4-digit year (2025)
  yearEl.textContent = `© ${year} All rights reserved.`;
}


/* ================================================
   10. INIT — Page load hoলে shob start koro
   
   DOMContentLoaded event:
   HTML fully parsed hoলে fire hoy
   (Images/CSS load na hoলেও)
   
   Keno? JS shurute run korলে elements exist
   na-o korতে পারে → Error!
================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /*
    DOMContentLoaded → DOM ready, JS safe to run
    'load' → Shob resources (images, CSS) ready
    
    DOMContentLoaded faster → Use this for DOM manipulation
  */

  initReveal();       // Scroll reveal setup
  initScrollSpy();    // Active nav link tracking

  // Page load hoলে first particle tatkhonat
  createParticle();

  console.log('🚀 Portfolio loaded! — Mubtasim Fuad Khan');
  /*
    console.log() → Browser DevTools Console e print kore
    Debugging er best friend
    F12 → Console tab e dekha jabe
  */
});


/* ================================================
   BONUS: Keyboard Accessibility
   
   ESC key press e mobile menu close hobe
   Good UX practice
================================================ */

document.addEventListener('keydown', (e) => {
  /*
    keydown → Key press e fire hoy
    e.key → Kon key press hoeche
  */
  if (e.key === 'Escape') {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  }
});


/* ================================================
   BONUS 2: Performance — Throttle Scroll Event
   
   Scroll event প্রতি frame e fire hoy (60fps = 60x/sec)
   Sob bar heavy calculation na kore throttle kori
   
   Throttle = minimum gap maintain kore function call
================================================ */

function throttle(fn, delay) {
  let lastCall = 0;
  return function (...args) {
    /*
      ...args → Rest parameters
      Joto argument ashuk, array e collect kore
    */
    const now = Date.now();
    // Date.now() → Current timestamp (ms since 1970)

    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
      /*
        .apply(context, args) → fn call kore
        this context ar arguments pass kore
      */
    }
  };
}

// Scroll event throttle kora (max 10 calls/sec instead of 60)
// (Already implemented above, this shows the concept)