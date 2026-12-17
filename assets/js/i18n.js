/**
 * i18n.js - AcademicPages lightweight bilingual switcher (ZH / EN)
 * Pure vanilla JS, zero external dependencies.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'site_lang';

  function getSavedLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      /* localStorage might be blocked in private mode */
    }
    // Default to 'zh' if browser is Chinese, else 'en'
    var navLang = navigator.language || navigator.userLanguage || '';
    return navLang.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function setLanguage(lang) {
    if (lang !== 'zh' && lang !== 'en') {
      lang = 'zh';
    }
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    // Update toggle button text if present
    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      var textSpan = toggleBtn.querySelector('.lang-btn-text');
      if (textSpan) {
        textSpan.textContent = lang === 'zh' ? 'EN' : '中';
      }
      toggleBtn.setAttribute('title', lang === 'zh' ? 'Switch to English' : '切换为中文');
      toggleBtn.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换为中文');
    }

    // Dispatch a custom event in case other components (e.g. dynamic canvas or plots) need to respond
    window.dispatchEvent(new CustomEvent('site-language-change', { detail: { lang: lang } }));
  }

  // Early initialization (run immediately)
  var initialLang = getSavedLanguage();
  setLanguage(initialLang);

  // Bind toggle click once DOM is ready
  function initToggle() {
    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      // Re-apply to ensure button label reflects current state
      setLanguage(document.documentElement.getAttribute('data-lang') || initialLang);

      toggleBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var currentLang = document.documentElement.getAttribute('data-lang') || 'zh';
        var nextLang = currentLang === 'zh' ? 'en' : 'zh';
        setLanguage(nextLang);
        // Greedy navigation measures the translated link labels on resize.
        window.dispatchEvent(new Event('resize'));
      });
    }

    // When the overflow button first appears, greedy-nav still measures the
    // full row. Recalculate once the button has taken its share of the row.
    var nav = document.querySelector('.profile #site-nav');
    if (nav && window.ResizeObserver) {
      var menu = nav.querySelector('button');
      var links = nav.querySelector('.visible-links');
      var observer = new ResizeObserver(function () {
        if (menu.offsetWidth && links.querySelector('li:not(.persist)') &&
            links.getBoundingClientRect().right + 4 > menu.getBoundingClientRect().left) {
          requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
        }
      });
      observer.observe(nav);
      observer.observe(links);
      observer.observe(menu);
    }

    document.querySelectorAll('.masthead__actions-group a[role="button"]').forEach(function (button) {
      button.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          button.click();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToggle);
  } else {
    initToggle();
  }
})();
