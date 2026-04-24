/* ============================================================
   CT Home Loans Buyer Toolkit · URL Handoff
   Read/write URL params so tools can pass state between each other.
   ============================================================ */

(function(window) {
  'use strict';

  /**
   * Get a URL parameter as a number (for money/percent values).
   * Strips commas, dollar signs. Returns 0 if absent or invalid.
   */
  function getNum(key) {
    const val = new URLSearchParams(window.location.search).get(key);
    if (!val) return 0;
    const n = parseFloat(String(val).replace(/[^0-9.\-]/g, ''));
    return isNaN(n) ? 0 : n;
  }

  /**
   * Get a URL parameter as a string. Returns '' if absent.
   */
  function getStr(key) {
    const val = new URLSearchParams(window.location.search).get(key);
    return val ? String(val) : '';
  }

  /**
   * Check if a URL parameter is present (even if empty).
   */
  function hasParam(key) {
    return new URLSearchParams(window.location.search).has(key);
  }

  /**
   * Get the partner ID if present. Returns '' if absent.
   * Phase 1: does nothing functional. Phase 2: routes leads.
   */
  function getPartner() {
    return getStr('partner');
  }

  /**
   * Build a URL-encoded query string from an object of params.
   * Null/undefined/0/'' values are skipped.
   */
  function buildQueryString(params) {
    const sp = new URLSearchParams();
    // Always preserve partner if present
    const partner = getPartner();
    if (partner) sp.set('partner', partner);

    Object.keys(params).forEach(key => {
      const val = params[key];
      if (val !== null && val !== undefined && val !== '' && val !== 0) {
        sp.set(key, String(val));
      }
    });
    const str = sp.toString();
    return str ? '?' + str : '';
  }

  /**
   * Build a URL to a sibling tool with current state passed.
   */
  function siblingUrlWithState(toolPath, state) {
    return toolPath + buildQueryString(state || {});
  }

  window.CTHandoff = {
    getNum: getNum,
    getStr: getStr,
    hasParam: hasParam,
    getPartner: getPartner,
    buildQueryString: buildQueryString,
    siblingUrlWithState: siblingUrlWithState
  };

})(window);
