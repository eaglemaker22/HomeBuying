/* ============================================================
   CT Home Loans Buyer Toolkit · Shared Chrome
   Renders header, sibling nav, footer, disclaimer.
   All three tools import this and call CTChrome.render().
   ============================================================ */

(function(window) {
  'use strict';

  const TOOLS = {
    affordability: {
      id: 'affordability',
      path: '/affordability/',
      title: 'Home Affordability',
      full: 'Home Affordability Calculator',
      eyebrow: 'Arizona · Phoenix metro',
      subtitle: 'Paste a Zillow listing or enter a price, then see the annual income needed to qualify.'
    },
    'cash-to-close': {
      id: 'cash-to-close',
      path: '/cash-to-close/',
      title: 'Cash to Close',
      full: 'Cash to Close Calculator',
      eyebrow: 'Arizona · Phoenix metro',
      subtitle: 'An Arizona-calibrated estimate of closing costs and total funds needed. Built for realtors writing offers.'
    },
    buydown: {
      id: 'buydown',
      path: '/buydown/',
      title: 'Buydown',
      full: 'Buydown Calculator',
      eyebrow: 'Arizona · Phoenix metro',
      subtitle: 'See what a temporary rate buydown costs, how it reduces payments in the early years, and whether it fits within seller contribution limits.'
    }
  };

  const SIBLING_ORDER = ['affordability', 'cash-to-close', 'buydown'];

  // ============================================================
  // Preserve URL params across sibling navigation
  // ============================================================

  const PRESERVED_PARAMS = ['partner', 'price', 'down', 'loan', 'rate', 'term', 'buydown', 'loantype', 'propType'];

  function getPreservedParams() {
    const params = new URLSearchParams(window.location.search);
    const preserved = new URLSearchParams();
    PRESERVED_PARAMS.forEach(key => {
      const val = params.get(key);
      if (val !== null && val !== '') preserved.set(key, val);
    });
    return preserved.toString();
  }

  function buildSiblingUrl(toolId) {
    const preserved = getPreservedParams();
    const path = TOOLS[toolId].path;
    return preserved ? `${path}?${preserved}` : path;
  }

  // ============================================================
  // Header
  // ============================================================

  function renderHeader(current) {
    const tool = TOOLS[current];
    if (!tool) return '';

    return `
      <header class="tk-header">
        <div class="tk-header-top">
          <a class="tk-header-brand" href="/" title="CT Home Loans Buyer Toolkit">CT <em>Toolkit</em></a>
          <a class="tk-header-contact" href="tel:6024923304" title="Call Chris">602-492-3304 &middot; chris@cthomeloans.net</a>
        </div>
        <div class="tk-header-main">
          <div class="tk-header-eyebrow">${tool.eyebrow}</div>
          <h1 class="tk-header-title">${tool.full.replace(/Calculator$/, '<em>calculator</em>')}</h1>
          <p class="tk-header-subtitle">${tool.subtitle}</p>
        </div>
      </header>
    `;
  }

  // ============================================================
  // Sibling navigation
  // ============================================================

  function renderSiblingNav(current) {
    const links = SIBLING_ORDER.map(id => {
      const tool = TOOLS[id];
      const isCurrent = id === current;
      const href = isCurrent ? '#' : buildSiblingUrl(id);
      const arrow = isCurrent ? '&middot;' : '&rarr;';
      const cls = isCurrent ? 'tk-sibling-link current' : 'tk-sibling-link';
      return `
        <a class="${cls}" href="${href}">
          <span>${tool.title}</span>
          <span class="tk-sibling-arrow">${arrow}</span>
        </a>
      `;
    }).join('');

    return `
      <nav class="tk-sibling-nav">
        <div class="tk-sibling-title">CT Home Loans Buyer Toolkit</div>
        <div class="tk-sibling-list">${links}</div>
      </nav>
    `;
  }

  // ============================================================
  // Disclaimer
  // ============================================================

  const DISCLAIMER = `This is an estimate for planning purposes, not a Loan Estimate or commitment to lend. Interest rate shown is for calculation purposes only and is not a quote. FHA upfront MIP and VA funding fees are typically financed into the loan amount and are not shown as cash due at closing. Contact Chris Theall, NMLS #392202, for a personalized Loan Estimate. CT Home Loans NMLS #2257290. Equal Housing Opportunity.`;

  function renderDisclaimer(customText) {
    return `<div class="tk-disclaimer">${customText || DISCLAIMER}</div>`;
  }

  // ============================================================
  // Footer
  // ============================================================

  function renderFooter() {
    return `
      <footer class="tk-footer">
        <div class="tk-footer-name">Chris <em>Theall</em></div>
        <div class="tk-footer-meta">
          Broker Owner &middot; CT Home Loans &middot; NMLS #392202 &middot; Company NMLS #2257290<br>
          602-492-3304 &middot; <a href="mailto:chris@cthomeloans.net">chris@cthomeloans.net</a> &middot; <a href="https://cthomeloans.net">cthomeloans.net</a>
        </div>
      </footer>
    `;
  }

  // ============================================================
  // Public API
  // ============================================================

  window.CTChrome = {
    TOOLS: TOOLS,
    SIBLING_ORDER: SIBLING_ORDER,
    buildSiblingUrl: buildSiblingUrl,
    getPreservedParams: getPreservedParams,

    renderHeader: renderHeader,
    renderSiblingNav: renderSiblingNav,
    renderFooter: renderFooter,
    renderDisclaimer: renderDisclaimer,

    /**
     * Inject header into an element by ID or selector.
     * @param {string} current - Tool ID (affordability | cash-to-close | buydown)
     * @param {string} targetId - ID of target element (default: 'tk-header-mount')
     */
    mountHeader: function(current, targetId) {
      const el = document.getElementById(targetId || 'tk-header-mount');
      if (el) el.innerHTML = renderHeader(current);
    },

    mountSiblingNav: function(current, targetId) {
      const el = document.getElementById(targetId || 'tk-sibling-mount');
      if (el) el.innerHTML = renderSiblingNav(current);
    },

    mountFooter: function(targetId) {
      const el = document.getElementById(targetId || 'tk-footer-mount');
      if (el) el.innerHTML = renderFooter();
    },

    mountDisclaimer: function(targetId, customText) {
      const el = document.getElementById(targetId || 'tk-disclaimer-mount');
      if (el) el.innerHTML = renderDisclaimer(customText);
    },

    /**
     * Convenience: mount all chrome with default IDs
     */
    mountAll: function(current) {
      this.mountHeader(current);
      this.mountSiblingNav(current);
      this.mountDisclaimer();
      this.mountFooter();
    }
  };

})(window);
