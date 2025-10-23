// Smooth scroll for internal links
document.addEventListener('DOMContentLoaded', function(){
  // set copyright year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // simple reveal on scroll
  const reveals = document.querySelectorAll('.reveal, section');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  },{threshold:0.12});
  reveals.forEach(r=>obs.observe(r));

  // nav toggle for mobile
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle && toggle.addEventListener('click', ()=>{
    links.style.display = (links.style.display === 'flex') ? 'none' : 'flex';
  });

  // theme (dark/light) toggle
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement; // not used but handy
  const applyTheme = (dark) => {
    if(dark){
      document.body.classList.add('dark');
      themeToggle && themeToggle.setAttribute('aria-pressed','true');
      themeToggle && (themeToggle.textContent = '☀️');
    } else {
      document.body.classList.remove('dark');
      themeToggle && themeToggle.setAttribute('aria-pressed','false');
      themeToggle && (themeToggle.textContent = '🌙');
    }
  };

  // initialize theme from localStorage or prefers-color-scheme
  try{
    const stored = localStorage.getItem('theme');
    if(stored === 'dark') applyTheme(true);
    else if(stored === 'light') applyTheme(false);
    else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark);
    }
  }catch(e){
    // ignore storage errors
  }

  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const isDark = document.body.classList.toggle('dark');
      themeToggle.setAttribute('aria-pressed', String(isDark));
      try{ localStorage.setItem('theme', isDark ? 'dark' : 'light'); }catch(e){}
      applyTheme(isDark);
    });
  }

  // keyboard shortcut: press 'T' to toggle theme (unless focus is in a form control)
  document.addEventListener('keydown', (e) => {
    if(e.key.toLowerCase() !== 't') return;
    const active = document.activeElement;
    if(!active) return;
    const tag = active.tagName && active.tagName.toLowerCase();
    const isEditable = active.isContentEditable;
    if(tag === 'input' || tag === 'textarea' || tag === 'select' || isEditable) return;
    // prevent when using modifiers (ctrl/alt/meta)
    if(e.ctrlKey || e.altKey || e.metaKey) return;
    if(themeToggle){
      themeToggle.click();
      e.preventDefault();
    }
  });

  // contact form handling (local only)
  const form = document.getElementById('contactForm');
  const status = document.querySelector('.form-status');
  if(form){
    form.addEventListener('submit', async e=>{
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name');
      const email = data.get('email');
      const message = data.get('message');
      // very basic validation
      if(!name || !email || !message){
        status.textContent = 'Please complete all fields.';
        return;
      }

      // If the form action still uses the placeholder 'your-form-id', fallback to demo behavior
      const action = (form.getAttribute('action') || '').trim();
      if(action && !action.includes('your-form-id')){
        // attempt AJAX POST to the action URL (Formspree supports this)
        status.textContent = 'Sending...';
        try{
          const resp = await fetch(action, {method:'POST', body: data, headers: { 'Accept': 'application/json' }});
          if(resp.ok){
            status.textContent = 'Thanks! Your message was sent. I will reply soon.';
            form.reset();
          } else {
            const json = await resp.json().catch(()=>null);
            status.textContent = (json && json.error) ? json.error : 'There was an error sending the message.';
          }
        }catch(err){
          status.textContent = 'Network error. Please try again later.';
        }
        return;
      }

      // demo fallback if no real action configured
      status.textContent = 'Sending...';
      setTimeout(()=>{
        status.textContent = 'Thanks! Your message was sent (demo). I will reply soon.';
        form.reset();
      },900);
    });
  }

  // resume download placeholder
  const resumeBtn = document.getElementById('downloadResume');
  if(resumeBtn){
    resumeBtn.addEventListener('click', e=>{
      e.preventDefault();
      // In a real site, point to a PDF; here we show a tiny demo interaction
      alert('This is a demo placeholder. Replace the resume link with your real PDF file.');
    });
  }
});