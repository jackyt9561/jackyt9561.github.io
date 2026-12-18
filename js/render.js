/**
 * render.js
 * Renders portfolio content from window.PORTFOLIO_DATA into index.html mount points.
 * Classic script (no ES modules) so the site works cleanly via HTTP or file://.
 */
(function () {
  'use strict';

  var STUD_COUNT = 8;

  /**
   * Create a DOM element safely using properties/attributes and text nodes.
   */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === undefined || val === null || val === false) {
          return;
        }
        if (key === 'className') {
          node.className = val;
        } else if (key === 'dataset' && typeof val === 'object') {
          Object.keys(val).forEach(function (dataKey) {
            if (val[dataKey] !== undefined && val[dataKey] !== null) {
              node.dataset[dataKey] = String(val[dataKey]);
            }
          });
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }

    if (children !== undefined && children !== null) {
      appendChildren(node, children);
    }
    return node;
  }

  function appendChildren(parent, children) {
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        appendChildren(parent, child);
      });
      return;
    }
    if (children === undefined || children === null || children === false) {
      return;
    }
    if (typeof children === 'string' || typeof children === 'number') {
      parent.appendChild(document.createTextNode(String(children)));
    } else if (children instanceof Node) {
      parent.appendChild(children);
    }
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  /**
   * Allow safe http(s), mailto, hash, and relative asset URLs only.
   */
  function sanitizeUrl(url) {
    if (!url || typeof url !== 'string') {
      return '#';
    }
    var trimmed = url.trim();
    if (
      trimmed.indexOf('#') === 0 ||
      trimmed.indexOf('/') === 0 ||
      trimmed.indexOf('./') === 0 ||
      trimmed.indexOf('assets/') === 0
    ) {
      return trimmed;
    }
    if (/^(https?:|mailto:)/i.test(trimmed)) {
      return trimmed;
    }
    return '#';
  }

  function createStudStrip(count) {
    var total = count || 4;
    var studs = [];
    for (var i = 0; i < total; i += 1) {
      studs.push(el('span', { className: 'lego-stud', 'aria-hidden': 'true' }));
    }
    return el('div', { className: 'lego-studs', 'aria-hidden': 'true' }, studs);
  }

  function createSectionHeader(eyebrow, title, subtitle) {
    return el('header', { className: 'section-header reveal' }, [
      eyebrow ? el('p', { className: 'section-eyebrow' }, eyebrow) : null,
      el('h2', { className: 'section-title' }, title),
      subtitle ? el('p', { className: 'section-subtitle' }, subtitle) : null
    ]);
  }

  function renderHeader(data) {
    var profile = data.profile || {};
    var socials = data.socials || {};
    var discordUser = (socials.discord && socials.discord.username) || 'jackytam538';

    var statusEl = document.getElementById('header-status');
    if (statusEl && profile.status) {
      clearNode(statusEl);
      if (!statusEl.classList.contains('status-brick')) {
        statusEl.classList.add('status-brick');
      }
      statusEl.appendChild(el('span', { className: 'status-brick__dot', 'aria-hidden': 'true' }));
      statusEl.appendChild(el('span', {}, profile.status));
    }

    var discordBtn = document.getElementById('header-discord-btn');
    if (discordBtn) {
      discordBtn.setAttribute('data-copy', discordUser);
      discordBtn.setAttribute('data-copy-label', 'Discord: ' + discordUser);
      if (!discordBtn.getAttribute('type')) {
        discordBtn.setAttribute('type', 'button');
      }
      if (!discordBtn.textContent.trim()) {
        discordBtn.textContent = 'Discord: ' + discordUser;
      }
    }
  }

  function renderAbout(data) {
    var section = document.getElementById('about');
    if (!section) {
      return;
    }
    clearNode(section);

    var profile = data.profile || {};
    var socials = data.socials || {};
    var discordUser = (socials.discord && socials.discord.username) || 'jackytam538';
    var linkedinUrl = sanitizeUrl(socials.linkedin && socials.linkedin.url);

    var metaItems = [];
    if (profile.location) {
      metaItems.push(
        el('div', { className: 'meta-brick lego-brick' }, [
          el('span', { className: 'meta-brick__label' }, profile.location + ' (' + (profile.timezoneLabel || 'UTC+8') + ')'),
          el('span', { className: 'meta-brick__clock', 'data-hk-clock': '' }, '--:-- HKT')
        ])
      );
    }

    if (Array.isArray(profile.highlights)) {
      profile.highlights.forEach(function (item) {
        metaItems.push(el('div', { className: 'meta-brick lego-brick' }, item));
      });
    }

    var actions = el('div', { className: 'hero-actions reveal' }, [
      el('a', { className: 'lego-btn lego-btn--primary', href: '#projects' }, 'Explore Projects'),
      socials.linkedin && socials.linkedin.url
        ? el(
            'a',
            {
              className: 'lego-btn lego-btn--secondary',
              href: linkedinUrl,
              target: '_blank',
              rel: 'noopener noreferrer'
            },
            'LinkedIn'
          )
        : null,
      el(
        'button',
        {
          type: 'button',
          className: 'lego-btn lego-btn--discord copy-btn',
          'data-copy': discordUser,
          'data-copy-label': 'Copy Discord: ' + discordUser
        },
        'Copy Discord: ' + discordUser
      )
    ]);

    var contentCol = el('div', { className: 'hero-content' }, [
      profile.status
        ? el('div', { className: 'status-brick reveal' }, [
            el('span', { className: 'status-brick__dot', 'aria-hidden': 'true' }),
            el('span', {}, profile.status)
          ])
        : null,
      profile.headline ? el('p', { className: 'section-eyebrow reveal' }, profile.headline) : null,
      el('h1', { className: 'hero-headline reveal' }, profile.name || 'Jacky Tam'),
      profile.tagline ? el('p', { className: 'section-subtitle reveal' }, profile.tagline) : null,
      profile.bio ? el('p', { className: 'hero-bio reveal' }, profile.bio) : null,
      metaItems.length ? el('div', { className: 'hero-meta-row reveal' }, metaItems) : null,
      actions
    ]);

    var interactiveStuds = [];
    for (var i = 0; i < STUD_COUNT; i += 1) {
      interactiveStuds.push(
        el('button', {
          type: 'button',
          className: 'lego-stud lego-stud--interactive',
          'aria-pressed': 'false',
          'aria-label': 'Snap LEGO stud ' + (i + 1)
        })
      );
    }

    var portraitSrc = sanitizeUrl(profile.portrait || 'assets/images/jacky-portrait.png');
    var visualCol = el('div', { className: 'hero-visual reveal' }, [
      el('div', { className: 'portrait-frame lego-brick' }, [
        createStudStrip(4),
        el('img', {
          className: 'portrait-img',
          src: portraitSrc,
          alt: profile.portraitAlt || 'Portrait of Jacky Tam',
          loading: 'eager',
          decoding: 'async'
        }),
        el(
          'div',
          { className: 'portrait-badge lego-tag lego-tag--blue' },
          (profile.location || 'Hong Kong') + ' · ' + (profile.timezoneLabel || 'UTC+8')
        )
      ]),
      el('div', { className: 'stud-playground lego-brick', role: 'group', 'aria-label': 'Interactive LEGO studs' }, [
        el('span', { className: 'stud-playground__label' }, 'Tap studs to snap'),
        el('div', { className: 'lego-studs' }, interactiveStuds)
      ])
    ]);

    section.appendChild(el('div', { className: 'container' }, el('div', { className: 'hero-grid' }, [contentCol, visualCol])));
  }

  function buildProjectCard(project, isFeatured) {
    var images = Array.isArray(project.images) ? project.images : [];
    var firstImg = images[0] || { src: '', alt: project.title || 'Project screenshot', label: 'Overview' };
    var projectId = project.id || 'project';

    var mediaChildren = [];
    if (images.length > 1) {
      var tabs = images.map(function (img, idx) {
        return el(
          'button',
          {
            type: 'button',
            role: 'tab',
            className: 'project-tab' + (idx === 0 ? ' is-active' : ''),
            'aria-selected': idx === 0 ? 'true' : 'false',
            dataset: {
              projectId: projectId,
              tabIndex: idx
            }
          },
          img.label || 'View ' + (idx + 1)
        );
      });
      mediaChildren.push(
        el('div', { className: 'project-card__tabs', role: 'tablist', 'aria-label': (project.title || 'Project') + ' screenshots' }, tabs)
      );
    }

    if (firstImg && firstImg.src) {
      mediaChildren.push(
        el(
          'button',
          {
            type: 'button',
            className: 'project-card__img-btn',
            'aria-label': 'Inspect ' + (project.title || 'project') + ' screenshot in lightbox',
            dataset: {
              projectId: projectId,
              imageIndex: 0
            }
          },
          [
            el('img', {
              className: 'project-card__img',
              src: sanitizeUrl(firstImg.src),
              alt: firstImg.alt || project.title || 'Project preview',
              loading: 'lazy',
              decoding: 'async'
            })
          ]
        )
      );
    }

    var highlightsNode = null;
    if (Array.isArray(project.highlights) && project.highlights.length) {
      highlightsNode = el(
        'ul',
        { className: 'project-card__highlights' },
        project.highlights.map(function (point) {
          return el('li', {}, point);
        })
      );
    }

    var tagsNode = null;
    if (Array.isArray(project.tools) && project.tools.length) {
      tagsNode = el(
        'div',
        { className: 'project-card__tags' },
        project.tools.map(function (tool, idx) {
          return el('span', { className: idx === 0 ? 'lego-tag lego-tag--blue' : 'lego-tag lego-tag--outline' }, tool);
        })
      );
    }

    var linksNode = null;
    if (Array.isArray(project.links) && project.links.length) {
      linksNode = el(
        'div',
        { className: 'project-card__links' },
        project.links.map(function (link) {
          var btnClass = link.primary ? 'lego-btn lego-btn--primary' : 'lego-btn lego-btn--secondary';
          return el(
            'a',
            {
              className: btnClass,
              href: sanitizeUrl(link.url),
              target: '_blank',
              rel: 'noopener noreferrer'
            },
            link.label || 'Open Link'
          );
        })
      );
    }

    var body = el('div', { className: 'project-card__body' }, [
      createStudStrip(4),
      project.setCode ? el('p', { className: 'project-card__set-id' }, project.setCode) : null,
      el('h3', { className: 'project-card__title' }, project.title || 'Untitled Build'),
      project.subtitle ? el('p', { className: 'project-card__subtitle' }, project.subtitle) : null,
      project.role ? el('p', { className: 'project-card__role' }, project.role) : null,
      project.description ? el('p', { className: 'project-card__desc' }, project.description) : null,
      highlightsNode,
      tagsNode,
      linksNode
    ]);

    var cardClasses = [
      'project-card',
      'lego-brick',
      'reveal',
      isFeatured ? 'project-card--featured lego-brick--featured' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return el('article', { className: cardClasses, dataset: { projectId: projectId } }, [
      el('div', { className: 'project-card__media' }, mediaChildren),
      body
    ]);
  }

  function renderProjects(data) {
    var section = document.getElementById('projects');
    if (!section) {
      return;
    }
    clearNode(section);

    var projects = Array.isArray(data.projects) ? data.projects : [];
    var featured = projects.filter(function (p) {
      return Boolean(p.featured);
    });
    var secondary = projects.filter(function (p) {
      return !p.featured;
    });

    var stackChildren = [];
    featured.forEach(function (project) {
      stackChildren.push(buildProjectCard(project, true));
    });

    if (secondary.length) {
      stackChildren.push(
        el(
          'div',
          { className: 'projects-secondary-grid' },
          secondary.map(function (project) {
            return buildProjectCard(project, false);
          })
        )
      );
    }

    section.appendChild(
      el('div', { className: 'container' }, [
        createSectionHeader(
          '02 · FEATURED SETS',
          'Projects & Creative Builds',
          'Interactive web experiences, video storytelling, and AI-assisted prototypes.'
        ),
        el('div', { className: 'projects-stack' }, stackChildren)
      ])
    );
  }

  function renderSkills(data) {
    var section = document.getElementById('skills');
    if (!section) {
      return;
    }
    clearNode(section);

    var groups = Array.isArray(data.skillGroups) ? data.skillGroups : [];
    var trays = groups.map(function (group) {
      var skills = Array.isArray(group.skills) ? group.skills : [];
      return el('article', { className: 'skill-tray lego-brick reveal' }, [
        el('div', { className: 'skill-tray__header' }, [
          createStudStrip(3),
          group.setCode ? el('span', { className: 'lego-tag lego-tag--blue' }, group.setCode) : null,
          el('h3', { className: 'skill-tray__title' }, group.title || 'Skills'),
          group.description ? el('p', { className: 'skill-tray__desc' }, group.description) : null
        ]),
        el(
          'div',
          { className: 'skill-tray__list' },
          skills.map(function (skill) {
            return el('div', { className: 'skill-brick' }, [
              el('span', { className: 'skill-brick__name' }, skill.name || ''),
              skill.detail ? el('span', { className: 'skill-brick__detail' }, skill.detail) : null
            ]);
          })
        )
      ]);
    });

    section.appendChild(
      el('div', { className: 'container' }, [
        createSectionHeader(
          '03 · BRICK INVENTORY',
          'Skills & Toolkit',
          'Organized across creative production, collaboration, and AI-powered development.'
        ),
        el('div', { className: 'skills-grid' }, trays)
      ])
    );
  }

  function renderJourney(data) {
    var section = document.getElementById('journey');
    if (!section) {
      return;
    }
    clearNode(section);

    var journey = Array.isArray(data.journey) ? data.journey : [];
    var certs = Array.isArray(data.certifications) ? data.certifications : [];

    var timelineBricks = journey.map(function (item) {
      var isExp = String(item.type || '').toLowerCase() === 'experience';
      return el('article', { className: 'timeline-brick lego-brick reveal' }, [
        el('div', { className: 'timeline-brick__meta' }, [
          el(
            'span',
            { className: 'timeline-brick__type lego-tag ' + (isExp ? 'lego-tag--blue' : 'lego-tag--outline') },
            item.type || 'Milestone'
          ),
          item.period ? el('span', { className: 'timeline-brick__period' }, item.period) : null
        ]),
        el('h3', { className: 'timeline-brick__role' }, item.role || ''),
        item.org ? el('p', { className: 'timeline-brick__org' }, item.org) : null,
        item.description ? el('p', { className: 'timeline-brick__desc' }, item.description) : null
      ]);
    });

    var certBricks = certs.map(function (cert) {
      return el('article', { className: 'cert-brick lego-brick lego-brick--blue reveal' }, [
        createStudStrip(2),
        cert.badgeCode ? el('span', { className: 'lego-tag lego-tag--outline' }, cert.badgeCode) : null,
        el('h3', { className: 'cert-brick__name' }, cert.name || ''),
        cert.issuer ? el('p', { className: 'cert-brick__issuer' }, cert.issuer) : null
      ]);
    });

    var layoutChildren = [el('div', { className: 'timeline-stack' }, timelineBricks)];
    if (certBricks.length) {
      layoutChildren.push(
        el('aside', { className: 'cert-shelf', 'aria-label': 'Certifications' }, certBricks)
      );
    }

    section.appendChild(
      el('div', { className: 'container' }, [
        createSectionHeader(
          '04 · BUILD LOG',
          'Experience, Education & Certifications',
          'A steady progression from Non-JUPAS IT foundations to HKBU BCDA and enterprise tech.'
        ),
        el('div', { className: 'journey-layout' }, layoutChildren)
      ])
    );
  }

  function renderConnect(data) {
    var section = document.getElementById('connect');
    if (!section) {
      return;
    }
    clearNode(section);

    var socials = data.socials || {};
    var discordUser = (socials.discord && socials.discord.username) || 'jackytam538';
    var discordUrl = socials.discord && socials.discord.url ? sanitizeUrl(socials.discord.url) : '';
    var emailAddr = (socials.email && socials.email.address) || 'jackytam538@gmail.com';
    var linkedinUrl = sanitizeUrl((socials.linkedin && socials.linkedin.url) || 'https://www.linkedin.com/in/jackytam538/');
    var linkedinHandle = (socials.linkedin && socials.linkedin.handle) || 'in/jackytam538';

    var cards = [
      el('article', { className: 'connect-card connect-card--discord lego-brick reveal' }, [
        createStudStrip(3),
        el('span', { className: 'lego-tag lego-tag--blue' }, 'FASTEST CHAT'),
        el('h3', { className: 'connect-card__title' }, (socials.discord && socials.discord.label) || 'Discord'),
        el('p', { className: 'connect-card__desc' }, 'Say hi for tech collabs, hackathon ideas, or NBA 2K & Genshin.'),
        el('div', { className: 'discord-pill' }, discordUser),
        el('div', { className: 'project-card__links' }, [
          discordUrl && discordUrl !== '#'
            ? el(
                'a',
                {
                  className: 'lego-btn lego-btn--discord',
                  href: discordUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer'
                },
                'Open Discord'
              )
            : null,
          el(
            'button',
            {
              type: 'button',
              className: 'lego-btn lego-btn--ghost copy-btn',
              'data-copy': discordUser,
              'data-copy-label': 'Copy Username'
            },
            'Copy Username'
          )
        ])
      ]),
      el('article', { className: 'connect-card connect-card--linkedin lego-brick reveal' }, [
        createStudStrip(3),
        el('span', { className: 'lego-tag lego-tag--blue' }, 'PROFESSIONAL'),
        el('h3', { className: 'connect-card__title' }, (socials.linkedin && socials.linkedin.label) || 'LinkedIn'),
        el('p', { className: 'connect-card__desc' }, 'Connect for internships, UX/AI projects, and campus collaborations.'),
        el('div', { className: 'discord-pill' }, linkedinHandle),
        el(
          'a',
          {
            className: 'lego-btn lego-btn--primary',
            href: linkedinUrl,
            target: '_blank',
            rel: 'noopener noreferrer'
          },
          'Open LinkedIn'
        )
      ]),
      el('article', { className: 'connect-card connect-card--email lego-brick reveal' }, [
        createStudStrip(3),
        el('span', { className: 'lego-tag lego-tag--outline' }, 'DIRECT MAIL'),
        el('h3', { className: 'connect-card__title' }, (socials.email && socials.email.label) || 'Email'),
        el('p', { className: 'connect-card__desc' }, 'Best for formal inquiries, tutoring requests, and project briefs.'),
        el('div', { className: 'discord-pill' }, emailAddr),
        el('div', { className: 'project-card__links' }, [
          el('a', { className: 'lego-btn lego-btn--secondary', href: sanitizeUrl('mailto:' + emailAddr) }, 'Send Email'),
          el(
            'button',
            {
              type: 'button',
              className: 'lego-btn lego-btn--ghost copy-btn',
              'data-copy': emailAddr,
              'data-copy-label': 'Copy Email'
            },
            'Copy Email'
          )
        ])
      ])
    ];

    var quickSocials = [];
    if (socials.github && socials.github.url) {
      quickSocials.push(
        el(
          'a',
          {
            className: 'lego-btn lego-btn--secondary',
            href: sanitizeUrl(socials.github.url),
            target: '_blank',
            rel: 'noopener noreferrer'
          },
          'GitHub (' + (socials.github.handle || '@jackyt9561') + ')'
        )
      );
    }
    if (socials.youtube && socials.youtube.url) {
      quickSocials.push(
        el(
          'a',
          {
            className: 'lego-btn lego-btn--secondary',
            href: sanitizeUrl(socials.youtube.url),
            target: '_blank',
            rel: 'noopener noreferrer'
          },
          'YouTube (' + (socials.youtube.handle || '@jackyt538') + ')'
        )
      );
    }

    section.appendChild(
      el('div', { className: 'container' }, [
        createSectionHeader(
          '05 · CO-OP MODE',
          "Let's Connect",
          'Open to internships, freelance AI/STEM tutoring, and thoughtful UX builds.'
        ),
        el('div', { className: 'connect-grid' }, cards),
        quickSocials.length
          ? el('div', { className: 'connect-quick-links reveal' }, quickSocials)
          : null
      ])
    );
  }

  function renderFooter(data) {
    var footer = document.getElementById('site-footer');
    if (!footer) {
      return;
    }
    clearNode(footer);

    var profile = data.profile || {};
    var year = new Date().getFullYear();
    footer.appendChild(
      el('div', { className: 'container' }, [
        el('div', { className: 'site-footer__inner' }, [
          el('p', { className: 'site-footer__copy' }, '© ' + year + ' ' + (profile.name || 'Jacky Tam') + '. All rights reserved.'),
          el('p', { className: 'site-footer__tagline' }, 'Built with bricks & vibe-coding'),
          el('a', { className: 'lego-btn lego-btn--ghost', href: '#about' }, 'Back to Top')
        ])
      ])
    );
  }

  function renderPortfolio() {
    var data = window.PORTFOLIO_DATA;
    if (!data) {
      return;
    }

    renderHeader(data);
    renderAbout(data);
    renderProjects(data);
    renderSkills(data);
    renderJourney(data);
    renderConnect(data);
    renderFooter(data);

    window.__PORTFOLIO_RENDERED__ = true;
    document.dispatchEvent(new CustomEvent('portfolio:rendered'));

    if (typeof window.initSidebar === 'function') {
      window.initSidebar();
    }
    if (typeof window.initInteractions === 'function') {
      window.initInteractions();
    }
  }

  window.renderPortfolio = renderPortfolio;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderPortfolio);
  } else {
    renderPortfolio();
  }
})();
