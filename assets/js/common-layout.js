/**
 * Common Header & Footer Loader for DR CAREX DIAGNOSTICS & POLYCLINIC
 * Loads common-header.html and common-footer.html across all pages cleanly
 * without changing any design, styling, or JavaScript integrations.
 */
(function () {
  'use strict';

  function fetchPartial(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) {
        throw new Error('Failed to load ' + url + ' (HTTP ' + res.status + ')');
      }
      return res.text();
    });
  }

  // Start fetching immediately in <head> before <body> finishes parsing
  var headerPromise = fetchPartial('common-header.html');
  var footerPromise = fetchPartial('common-footer.html');

  function mountHeader(html) {
    var container = document.getElementById('common-header');
    if (!container) return false;
    if (container.getAttribute('data-common-loaded') === '1') return true;

    container.innerHTML = html;
    container.setAttribute('data-common-loaded', '1');

    // Initialize header interactions if carex-header.js is already loaded
    if (typeof window.initMetropolisHeader === 'function') {
      window.initMetropolisHeader();
    }
    return true;
  }

  function bindScrollTopButton() {
    var scrollTopBtn = document.getElementById('scrollTopBtn');
    if (!scrollTopBtn || scrollTopBtn.getAttribute('data-scroll-bound') === '1') return;
    scrollTopBtn.setAttribute('data-scroll-bound', '1');

    var toggleScrollBtn = function () {
      if (window.scrollY > 700) {
        scrollTopBtn.classList.add('actived');
      } else {
        scrollTopBtn.classList.remove('actived');
      }
    };

    toggleScrollBtn();
    window.addEventListener('scroll', toggleScrollBtn, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
      if (window.jQuery) {
        window.jQuery('html, body').stop().animate({ scrollTop: 0 }, 500);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  function mountFooter(html) {
    var container = document.getElementById('common-footer');
    if (!container) return false;
    if (container.getAttribute('data-common-loaded') === '1') return true;

    container.innerHTML = html;
    container.setAttribute('data-common-loaded', '1');
    bindScrollTopButton();
    return true;
  }

  function mountWhenReady(promise, mountFn) {
    promise.then(function (html) {
      if (!mountFn(html)) {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function () {
            mountFn(html);
          });
        } else {
          mountFn(html);
        }
      }
    }).catch(function (err) {
      if (window.console && console.error) {
        console.error('[DR CAREX Common Layout]', err);
      }
    });
  }

  mountWhenReady(headerPromise, mountHeader);
  mountWhenReady(footerPromise, mountFooter);
})();
