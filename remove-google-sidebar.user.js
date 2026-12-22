// ==UserScript==
// @name         Remove Google Sidebar
// @namespace    https://github.com/mugen2698/ai-team-public
// @version      1.0.1
// @description  Hide Google AI Mode left sidebar on homepage and search results
// @author       chen
// @include      /^https://www\.google\.[^/]+/.*/
// @run-at       document-start
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/mugen2698/ai-team-public/main/remove-google-sidebar.user.js
// @updateURL    https://raw.githubusercontent.com/mugen2698/ai-team-public/main/remove-google-sidebar.user.js
// ==/UserScript==

(function () {
  'use strict';
  const css = `
    body > div > div > div:has(.aim-lhs-panel-container, [data-lhsb]):not(:has(form)) { display: none !important; }
    [data-xid="m3fCN"] { display: none !important; }
    [jsname="lz2xLb"] { display: none !important; }
    [data-lhsb] { display: none !important; }
    body > div:has(.aim-lhs-panel-container, [data-lhsb]) { margin-inline-start: 0 !important; padding-inline-start: 0 !important; }
    .plsC5e[jsname="dtlGSb"] { margin-inline-start: 0 !important; padding-inline-start: 0 !important; }
    #gsr.K9MSg { margin-inline-start: 0 !important; padding-inline-start: 0 !important; }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
})();
