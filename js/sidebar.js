/**
 * sidebar.js
 * Builds and manages the right-hand vertical LEGO brick navigation rail,
 * scroll progress bar, active section tracking, and mobile brick drawer.
 */
(function () {
  'use strict';

  var initialized = false;
  var activeSectionId = null;
  var scrollRafPending = false;
  var sectionObserver = null;
  var mobileNavOpen = false;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function getNavigationItems() {
    var data = window.PORTFOLIO_DATA;
    if (data && Array.isArray(data.navigation) && data.navigation.length) {
      return data.navigation;
    }
    return [
      { id: 'about', label: 'About', code: '01' },
      { id: 'projects', label: 'Projects', code: '02' },
      { id: 'skills', label: 'Skills', code: '03' },
      { id: 'journey', label: 'Journey', code: '04' },
      { id: 'connect', label: 'Connect', code: '05' }
    ];
  }

  function buildSidebarLinks(navItems) {
    var sidebarList = document.getElementById('brick-sidebar-list');
    var mobileNav = document.getElementById('mobile-brick-nav');

    if (sidebarList) {
      clearNode(sidebarList);
      navItems.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'brick-sidebar__item';

        var link = document.createElement('a');
        link.className = 'brick-sidebar__link';
        link.href = '#' + item.id;
        link.dataset.target = item.id;

        var stud = document.createElement('span');
        stud.className = 'brick-sidebar__stud';
        stud.setAttribute('aria-hidden', 'true');

        var label = document.createElement('span');
        label.className = 'brick-sidebar__label';
        label.textContent = (item.code ? item.code + ' · ' : '') + item.label;

        link.appendChild(stud);
        link.appendChild(label);
        li.appendChild(link);
        sidebarList.appendChild(li);
      });
    }

    if (mobileNav) {
      clearNode(mobileNav);
      var mobileList = document.createElement('ul');
      mobileList.className = 'mobile-brick-nav__list';

      navItems.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'mobile-brick-nav__item';

        var link = document.createElement('a');
        link.className = 'brick-sidebar__link mobile-brick-nav__link';
        link.href = '#' + item.id;
        link.dataset.target = item.id;

        var stud = document.createElement('span');
        stud.className = 'brick-sidebar__stud';
        stud.setAttribute('aria-hidden', 'true');

        var label = document.createElement('span');
        label.className = 'brick-sidebar__label';
        label.textContent = (item.code ? item.code + ' · ' : '') + item.label;

        link.appendChild(stud);
        link.appendChild(label);
        li.appendChild(link);
        mobileList.appendChild(li);
      });

      mobileNav.appendChild(mobileList);
    }
  }

  function setActiveLink(sectionId) {
    if (!sectionId || activeSectionId === sectionId) {
      return;
    }
    activeSectionId = sectionId;

    var links = document.querySelectorAll('.brick-sidebar__link[data-target], #mobile-brick-nav a[data-target]');
    links.forEach(function (link) {
      var isMatch = link.dataset.target === sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function setMobileNavState(open) {
    var toggle = document.getElementById('mobile-nav-toggle');
    var drawer = document.getElementById('mobile-brick-nav');
    if (!drawer) {
      return;
    }

    mobileNavOpen = Boolean(open);
    drawer.hidden = !mobileNavOpen;
    drawer.classList.toggle('is-open', mobileNavOpen);

    if (toggle) {
      toggle.setAttribute('aria-expanded', mobileNavOpen ? 'true' : 'false');
    }
  }

  function scrollToSection(sectionId) {
    var target = document.getElementById(sectionId);
    if (!target) {
      return;
    }
    setActiveLink(sectionId);
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
    if (window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState(null, '', '#' + sectionId);
    }
  }

  function updateProgressAndScrollFallback() {
    scrollRafPending = false;

    var progressBar = document.getElementById('sidebar-progress');
    var docEl = document.documentElement;
    var scrollTop = window.pageYOffset || docEl.scrollTop || 0;
    var maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

    if (progressBar) {
      progressBar.style.height = (ratio * 100).toFixed(2) + '%';
    }

    var sections = Array.prototype.slice.call(document.querySelectorAll('.portfolio-section[data-section]'));
    if (!sections.length) {
      return;
    }

    // Near bottom of page: ensure final section (#connect) is active.
    if (window.innerHeight + scrollTop >= docEl.scrollHeight - 40) {
      var last = sections[sections.length - 1];
      setActiveLink(last.dataset.section || last.id);
      return;
    }

    // Near top of page: ensure first section (#about) is active.
    if (scrollTop < 48) {
      var first = sections[0];
      setActiveLink(first.dataset.section || first.id);
    }
  }

  function scheduleScrollUpdate() {
    if (scrollRafPending) {
      return;
    }
    scrollRafPending = true;
    window.requestAnimationFrame(updateProgressAndScrollFallback);
  }

  function setupSectionObserver() {
    var sections = document.querySelectorAll('.portfolio-section[data-section]');
    if (!sections.length) {
      return;
    }

    if (sectionObserver) {
      sectionObserver.disconnect();
    }

    if (!('IntersectionObserver' in window)) {
      setActiveLink(sections[0].dataset.section || sections[0].id);
      return;
    }

    var visibleRatios = {};

    sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.dataset.section || entry.target.id;
          visibleRatios[id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        var docEl = document.documentElement;
        var scrollTop = window.pageYOffset || docEl.scrollTop || 0;
        if (window.innerHeight + scrollTop >= docEl.scrollHeight - 40) {
          var last = sections[sections.length - 1];
          setActiveLink(last.dataset.section || last.id);
          return;
        }

        var bestId = null;
        var bestScore = 0;
        sections.forEach(function (sec) {
          var id = sec.dataset.section || sec.id;
          var score = visibleRatios[id] || 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveLink(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75]
      }
    );

    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  function bindEvents() {
    document.addEventListener('click', function (event) {
      var navLink = event.target.closest('.brick-sidebar__link[data-target], #mobile-brick-nav a[data-target]');
      if (navLink) {
        event.preventDefault();
        var targetId = navLink.dataset.target;
        scrollToSection(targetId);
        if (mobileNavOpen) {
          setMobileNavState(false);
        }
        return;
      }

      var toggle = event.target.closest('#mobile-nav-toggle');
      if (toggle) {
        event.preventDefault();
        setMobileNavState(!mobileNavOpen);
        return;
      }

      if (mobileNavOpen) {
        var insideMobileNav = event.target.closest('#mobile-brick-nav');
        if (!insideMobileNav) {
          setMobileNavState(false);
        }
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNavOpen) {
        setMobileNavState(false);
        var toggle = document.getElementById('mobile-nav-toggle');
        if (toggle) {
          toggle.focus();
        }
      }
    });

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
  }

  function initSidebar() {
    var navItems = getNavigationItems();
    buildSidebarLinks(navItems);
    setupSectionObserver();

    if (!initialized) {
      initialized = true;
      bindEvents();
    }

    if (navItems.length && !activeSectionId) {
      setActiveLink(navItems[0].id);
    }
    updateProgressAndScrollFallback();
  }

  window.initSidebar = initSidebar;

  if (document.readyState !== 'loading') {
    initSidebar();
  } else {
    document.addEventListener('DOMContentLoaded', initSidebar);
  }
})();
