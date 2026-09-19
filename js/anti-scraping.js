/* ==========================================================================
   ANTI-SCRAPING & CONTENT PROTECTION SHIELD
   Shristhi & Ishan Royal Wedding Invitation
   ========================================================================== */

(function () {
  'use strict';

  // 1. DISABLE RIGHT-CLICK CONTEXT MENU
  document.addEventListener('contextmenu', function (e) {
    // Allow context menu only inside input / textarea if needed
    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (targetTag === 'input' || targetTag === 'textarea') {
      return true;
    }
    e.preventDefault();
    return false;
  }, { capture: true });

  // 2. BLOCK DEVELOPER & SCRAPING KEYBOARD SHORTCUTS
  document.addEventListener('keydown', function (e) {
    const isCtrlOrCmd = e.ctrlKey || e.metaKey;
    const key = e.key ? e.key.toLowerCase() : '';
    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isFormField = targetTag === 'input' || targetTag === 'textarea';

    // F12 (DevTools)
    if (e.key === 'F12' || e.keyCode === 123) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+Shift+I / J / C (Inspect / Console / Select Element)
    if (isCtrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+U (View Page Source)
    if (isCtrlOrCmd && key === 'u') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+S (Save Webpage / Assets)
    if (isCtrlOrCmd && key === 's') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+P (Print to PDF / Save as PDF)
    if (isCtrlOrCmd && key === 'p') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+A (Select All) outside of form fields
    if (isCtrlOrCmd && key === 'a' && !isFormField) {
      e.preventDefault();
      return false;
    }

    // Ctrl+C (Copy) outside of form fields
    if (isCtrlOrCmd && key === 'c' && !isFormField) {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

  // 3. DISABLE IMAGE & ASSET DRAGGING
  document.addEventListener('dragstart', function (e) {
    e.preventDefault();
    return false;
  }, { capture: true });

  // 4. DISABLE TEXT COPY & CUT OUTSIDE FORM INPUTS
  document.addEventListener('copy', function (e) {
    const targetTag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (targetTag !== 'input' && targetTag !== 'textarea') {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

  document.addEventListener('cut', function (e) {
    const targetTag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (targetTag !== 'input' && targetTag !== 'textarea') {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

  // 5. DEVTOOLS WARNING BANNER
  try {
    const warningTitle = 'font-size: 18px; font-weight: bold; color: #8B1E3F; font-family: serif;';
    const warningBody = 'font-size: 12px; color: #333333; line-height: 1.5;';
    console.log('%c⚠️ SHRISTHI & ISHAN ROYAL WEDDING INVITATION ⚠️', warningTitle);
    console.log(
      '%cThis website and all its media, artwork, audio, and content are private personal property.\n' +
      'Unauthorized scraping, automated downloading, or reproduction is strictly prohibited.',
      warningBody
    );
  } catch (err) {}

  // 6. ANTI-PRINT PROTECTION (Blocks Save as PDF)
  window.addEventListener('beforeprint', function () {
    document.body.style.display = 'none';
  });
  window.addEventListener('afterprint', function () {
    document.body.style.display = '';
  });

})();
