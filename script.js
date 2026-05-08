/* ============================================
   KLOK Works — Shared JS
   v2.0 · 2026-04
   ============================================ */

(function() {
  'use strict';

  // ============ MOBILE MENU ============
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ============ SCROLL REVEAL ============
  const reveals = document.querySelectorAll('.reveal');
  
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0,
      rootMargin: '0px 0px -10% 0px'
    });
    
    reveals.forEach(el => observer.observe(el));
    
    // Failsafe: ensure everything visible in initial viewport reveals after a short delay
    setTimeout(() => {
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    }, 200);
  } else {
    // Fallback: just show everything
    reveals.forEach(el => el.classList.add('visible'));
  }

  // ============ COUNTER ANIMATION ============
  const counters = document.querySelectorAll('.count-up');
  
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObs = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    counters.forEach(el => counterObs.observe(el));
    
    // Also trigger immediately for any in initial viewport (after a small delay for hero animation)
    setTimeout(() => {
      counters.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0 && el.textContent === '0') {
          animateCounter(el);
        }
      });
    }, 1000);
  } else {
    // Fallback: just set final values
    counters.forEach(el => {
      const target = parseFloat(el.dataset.target || el.textContent);
      const isFloat = target % 1 !== 0;
      const decimals = isFloat ? (el.dataset.decimals || 1) : 0;
      el.textContent = formatNum(target, decimals);
    });
  }
  
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || el.textContent);
    const isFloat = target % 1 !== 0;
    const decimals = isFloat ? (el.dataset.decimals || 1) : 0;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const startTime = performance.now();
    
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      
      el.textContent = prefix + formatNum(current, decimals) + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + formatNum(target, decimals) + suffix;
      }
    }
    
    requestAnimationFrame(update);
  }
  
  function formatNum(n, decimals) {
    if (decimals > 0) {
      return n.toFixed(decimals).replace('.', ',');
    }
    return Math.round(n).toLocaleString('nl-NL');
  }

  // ============ FAQ ACCORDION ============
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    
    question.addEventListener('click', function() {
      const isOpen = item.classList.contains('open');
      
      // Close all
      faqItems.forEach(i => i.classList.remove('open'));
      
      // Open this if it wasn't
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // ============ FORM HANDLERS ============
  const forms = document.querySelectorAll('form[data-form]');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formType = form.dataset.form;
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Even geduld...';
      }
      
      // Simulate submission
      setTimeout(() => {
        // Hide form
        form.style.display = 'none';
        
        // Show success
        const success = document.createElement('div');
        success.className = 'notice';
        success.style.padding = '32px';
        success.style.fontSize = '17px';
        
        let msg = 'Bedankt! We nemen binnen 24 uur contact met je op.';
        if (formType === 'demo') msg = 'Top! Je krijgt binnen 1 werkdag een mailtje voor het inplannen van de demo.';
        if (formType === 'contact') msg = 'Bedankt voor je bericht. We reageren binnen één werkdag.';
        if (formType === 'aanmelden-werknemer') msg = 'Welkom bij KLOK! Check je inbox voor de download-link.';
        
        success.innerHTML = '<div><strong>✓ Verzonden</strong><div style="margin-top:8px; font-weight:400;">' + msg + '</div></div>';
        form.parentNode.insertBefore(success, form);
        
      }, 800);
    });
  });

  // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target && this.getAttribute('href').length > 1) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============ SAVINGS CALCULATOR ============
  const calc = document.querySelector('.calc-widget');
  if (calc) {
    const inputs = calc.querySelectorAll('input[type=range], input[type=number]');
    
    function updateCalc() {
      const employees = parseFloat(calc.querySelector('[data-input="employees"]').value) || 0;
      const hoursPerWeek = parseFloat(calc.querySelector('[data-input="hours"]').value) || 0;
      const hourlyRate = parseFloat(calc.querySelector('[data-input="rate"]').value) || 0;
      
      const yearlyHours = hoursPerWeek * 52;
      const grossWage = employees * yearlyHours * hourlyRate;
      
      const randstadFee = grossWage * 0.30;
      const klokFee = grossWage * 0.085;
      const savings = randstadFee - klokFee;
      
      // Update displays
      const set = (sel, val) => {
        const el = calc.querySelector(sel);
        if (el) el.textContent = formatEur(val);
      };
      
      set('[data-output="randstad"]', grossWage + randstadFee);
      set('[data-output="klok"]', grossWage + klokFee);
      set('[data-output="savings"]', savings);
      
      // Update slider labels
      calc.querySelectorAll('input[type=range]').forEach(input => {
        const label = calc.querySelector(`[data-display="${input.dataset.input}"]`);
        if (label) {
          let val = input.value;
          if (input.dataset.input === 'rate') {
            val = '€ ' + val;
          } else if (input.dataset.input === 'hours') {
            val = val + ' uur';
          }
          label.textContent = val;
        }
      });
    }
    
    inputs.forEach(input => {
      input.addEventListener('input', updateCalc);
    });
    
    updateCalc();
  }
  
  function formatEur(n) {
    return '€ ' + Math.round(n).toLocaleString('nl-NL');
  }

  // ============ NAV SCROLL EFFECT ============
  const nav = document.querySelector('.nav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scroll = window.pageYOffset;
      if (scroll > 20) {
        nav.style.boxShadow = '0 1px 0 rgba(0,0,0,0.05)';
      } else {
        nav.style.boxShadow = 'none';
      }
      lastScroll = scroll;
    });
  }

  // ============ COPY EMAIL ============
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', async function(e) {
      e.preventDefault();
      const text = this.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const original = this.textContent;
        this.textContent = '✓ Gekopieerd';
        setTimeout(() => {
          this.textContent = original;
        }, 2000);
      } catch (err) {
        console.log('Copy failed', err);
      }
    });
  });

})();
