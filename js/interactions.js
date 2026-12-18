/**
 * interactions.js
 * Handles clipboard copy + toast notifications, project image tab switching,
 * screenshot lightbox, live Hong Kong clock, interactive LEGO studs, and scroll reveal.
 */
(function () {
  'use strict';

  var eventsBound = false;
  var clockIntervalId = null;
  var toastTimeoutId = null;
  var revealSafetyTimeoutId = null;
  var revealObserver = null;

  var lightboxState = {
    projectId: null,
    images: [],
    index: 0,
    lastFocus: null
  };

  function copyWithTextareaFallback(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        if (!copyWithTextareaFallback(text)) {
          throw new Error('Copy failed');
        }
      });
    }
    return new Promise(function (resolve, reject) {
      if (copyWithTextareaFallback(text)) {
        resolve();
      } else {
        reject(new Error('Copy failed'));
      }
    });
  }

  function showToast(message) {
    var toast = document.getElementById('brick-toast');
    if (!toast) {
      return;
    }
    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
      toastTimeoutId = null;
    }

    toast.textContent = message;
    toast.hidden = false;
    // Force reflow so transition plays reliably on repeat triggers.
    void toast.offsetWidth;
    toast.classList.add('is-visible');

    toastTimeoutId = window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () {
        if (!toast.classList.contains('is-visible')) {
          toast.hidden = true;
        }
      }, 250);
    }, 2400);
  }

  function handleCopyButton(button) {
    var value = button.getAttribute('data-copy');
    if (!value) {
      return;
    }

    var originalText = button.dataset.originalText || button.textContent;
    button.dataset.originalText = originalText;

    copyText(value).then(
      function () {
        button.classList.add('is-copied');
        button.textContent = 'Copied!';
        showToast('Copied ' + value + ' to clipboard!');

        if (button._copyTimer) {
          window.clearTimeout(button._copyTimer);
        }
        button._copyTimer = window.setTimeout(function () {
          button.classList.remove('is-copied');
          button.textContent = button.dataset.originalText || originalText;
        }, 1800);
      },
      function () {
        showToast('Copy ' + value + ' manually.');
      }
    );
  }

  function findProjectById(projectId) {
    var data = window.PORTFOLIO_DATA;
    var projects = (data && Array.isArray(data.projects)) ? data.projects : [];
    for (var i = 0; i < projects.length; i += 1) {
      if (projects[i].id === projectId) {
        return projects[i];
      }
    }
    return null;
  }

  function handleProjectTab(tabBtn) {
    var projectId = tabBtn.dataset.projectId;
    var tabIndex = Number(tabBtn.dataset.tabIndex || 0);
    var card = tabBtn.closest('.project-card');
    var project = findProjectById(projectId);
    if (!card || !project || !Array.isArray(project.images) || !project.images[tabIndex]) {
      return;
    }

    var allTabs = card.querySelectorAll('.project-tab');
    allTabs.forEach(function (btn) {
      var isActive = btn === tabBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    var chosenImg = project.images[tabIndex];
    var imgEl = card.querySelector('.project-card__img');
    var imgBtn = card.querySelector('.project-card__img-btn');

    if (imgEl && chosenImg.src) {
      imgEl.src = chosenImg.src;
      imgEl.alt = chosenImg.alt || project.title || 'Project preview';
    }
    if (imgBtn) {
      imgBtn.dataset.imageIndex = String(tabIndex);
    }
  }

  function renderLightboxFrame() {
    var lightbox = document.getElementById('lightbox');
    var imgEl = document.getElementById('lightbox-img');
    var captionEl = document.getElementById('lightbox-caption');
    var navEl = document.getElementById('lightbox-nav');
    var counterEl = document.getElementById('lightbox-counter');

    if (!lightbox || !imgEl || !lightboxState.images.length) {
      return;
    }

    var total = lightboxState.images.length;
    var idx = ((lightboxState.index % total) + total) % total;
    lightboxState.index = idx;

    var item = lightboxState.images[idx];
    var project = findProjectById(lightboxState.projectId);
    var prefix = project && project.title ? project.title + ' — ' : '';

    imgEl.src = item.src;
    imgEl.alt = item.alt || prefix + (item.label || 'Screenshot');
    if (captionEl) {
      captionEl.textContent = prefix + (item.label ? item.label + ': ' : '') + (item.alt || '');
    }

    if (navEl) {
      navEl.hidden = total <= 1;
    }
    if (counterEl && total > 1) {
      counterEl.textContent = (idx + 1) + ' / ' + total;
    }
  }

  function openLightbox(triggerBtn) {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) {
      return;
    }

    var projectId = triggerBtn.dataset.projectId;
    var imageIndex = Number(triggerBtn.dataset.imageIndex || 0);
    var project = findProjectById(projectId);

    var images = (project && Array.isArray(project.images)) ? project.images : [];
    if (!images.length) {
      var fallbackImg = triggerBtn.querySelector('img');
      if (fallbackImg) {
        images = [{ src: fallbackImg.getAttribute('src'), alt: fallbackImg.getAttribute('alt') || '', label: '' }];
      }
    }
    if (!images.length) {
      return;
    }

    lightboxState.projectId = projectId;
    lightboxState.images = images;
    lightboxState.index = imageIndex;
    lightboxState.lastFocus = document.activeElement;

    renderLightboxFrame();
    lightbox.hidden = false;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    var closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox || lightbox.hidden) {
      return;
    }
    lightbox.classList.remove('is-open');
    lightbox.hidden = true;
    document.body.style.overflow = '';

    if (lightboxState.lastFocus && typeof lightboxState.lastFocus.focus === 'function') {
      lightboxState.lastFocus.focus();
    }
    lightboxState.lastFocus = null;
  }

  function stepLightbox(delta) {
    if (lightboxState.images.length <= 1) {
      return;
    }
    lightboxState.index += delta;
    renderLightboxFrame();
  }

  function updateHkClock() {
    var clocks = document.querySelectorAll('[data-hk-clock]');
    if (!clocks.length) {
      return;
    }
    var formatted;
    try {
      formatted = new Intl.DateTimeFormat('en-HK', {
        timeZone: 'Asia/Hong_Kong',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date()) + ' HKT';
    } catch (err) {
      formatted = 'UTC+8';
    }

    clocks.forEach(function (el) {
      el.textContent = formatted;
    });
  }

  function startHkClock() {
    updateHkClock();
    if (clockIntervalId) {
      window.clearInterval(clockIntervalId);
    }
    clockIntervalId = window.setInterval(updateHkClock, 15000);
  }

  function initScrollReveal() {
    var revealNodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!revealNodes.length) {
      return;
    }

    var viewportHeight = window.innerHeight || document.documentElement.clientHeight || 900;

    // Immediately reveal elements already in or above the viewport on load.
    revealNodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.98) {
        node.classList.add('is-visible');
      }
    });

    if (revealObserver) {
      revealObserver.disconnect();
    }

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: '0px 0px -24px 0px'
        }
      );

      revealNodes.forEach(function (node) {
        if (!node.classList.contains('is-visible')) {
          revealObserver.observe(node);
        }
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }

    if (revealSafetyTimeoutId) {
      window.clearTimeout(revealSafetyTimeoutId);
    }
    revealSafetyTimeoutId = window.setTimeout(function () {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (node) {
        node.classList.add('is-visible');
      });
    }, 1200);
  }

  function handleInteractiveStud(stud) {
    var nextPopped = !stud.classList.contains('is-popped');
    stud.classList.toggle('is-popped', nextPopped);
    stud.setAttribute('aria-pressed', nextPopped ? 'true' : 'false');
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (event) {
      var copyBtn = event.target.closest('[data-copy]');
      if (copyBtn) {
        event.preventDefault();
        handleCopyButton(copyBtn);
        return;
      }

      var tabBtn = event.target.closest('.project-tab');
      if (tabBtn) {
        event.preventDefault();
        handleProjectTab(tabBtn);
        return;
      }

      var imgBtn = event.target.closest('.project-card__img-btn');
      if (imgBtn) {
        event.preventDefault();
        openLightbox(imgBtn);
        return;
      }

      var studBtn = event.target.closest('.lego-stud--interactive');
      if (studBtn) {
        event.preventDefault();
        handleInteractiveStud(studBtn);
        return;
      }

      if (event.target.closest('#lightbox-prev')) {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }

      if (event.target.closest('#lightbox-next')) {
        event.preventDefault();
        stepLightbox(1);
        return;
      }

      if (event.target.closest('.lightbox__close') || event.target.closest('.lightbox__backdrop')) {
        event.preventDefault();
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      var lightbox = document.getElementById('lightbox');
      if (!lightbox || lightbox.hidden) {
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
    });
  }

  function initInteractions() {
    if (!eventsBound) {
      eventsBound = true;
      bindGlobalEvents();
    }
    startHkClock();
    initScrollReveal();
  }

  window.initInteractions = initInteractions;

  if (document.readyState !== 'loading') {
    initInteractions();
  } else {
    document.addEventListener('DOMContentLoaded', initInteractions);
  }
})();
