// content.js - PDF Dark Mode Extension Content Script

// Keep track of settings
let settings = {
  enabled: true,
  mode: 'classic',
  invert: 90,
  hueRotate: 180,
  brightness: 100,
  contrast: 100,
  sepia: 0
};

// Check if the current document is a PDF page
function isPdfPage() {
  if (document.contentType === 'application/pdf') {
    return true;
  }
  // Check URL ending
  const url = window.location.href.split('?')[0].split('#')[0];
  if (url.toLowerCase().endsWith('.pdf')) {
    return true;
  }
  // Check if body contains only an embed or object of type application/pdf
  if (document.body && document.body.childNodes.length > 0) {
    const elements = Array.from(document.body.children);
    if (elements.length === 1) {
      const child = elements[0];
      if (child && (child.tagName === 'EMBED' || child.tagName === 'OBJECT') && child.type === 'application/pdf') {
        return true;
      }
    }
  }
  return false;
}

// Generate the CSS filter string based on current settings
function getFilterString() {
  if (!settings.enabled) {
    return '';
  }

  // Predefined modes or custom sliders
  let invertVal = settings.invert;
  let hueVal = settings.hueRotate;
  let brightVal = settings.brightness;
  let contrastVal = settings.contrast;
  let sepiaVal = settings.sepia;

  if (settings.mode === 'classic') {
    invertVal = 92;
    hueVal = 180;
    brightVal = 100;
    contrastVal = 100;
    sepiaVal = 0;
  } else if (settings.mode === 'high-contrast') {
    invertVal = 100;
    hueVal = 180;
    brightVal = 85;
    contrastVal = 125;
    sepiaVal = 0;
  } else if (settings.mode === 'sepia') {
    invertVal = 90;
    hueVal = 180;
    brightVal = 95;
    contrastVal = 95;
    sepiaVal = 35;
  }

  return `invert(${invertVal}%) hue-rotate(${hueVal}deg) brightness(${brightVal}%) contrast(${contrastVal}%) sepia(${sepiaVal}%)`;
}

// Apply the style to the page
function applyFilters() {
  const filterStyle = getFilterString();

  if (isPdfPage()) {
    // For direct PDF pages, apply to the root html element so the entire viewer (including toolbar) is dark
    document.documentElement.style.filter = filterStyle;
    document.documentElement.style.backgroundColor = settings.enabled ? '#121212' : '';
    
    // Ensure the body background is also dark
    if (document.body) {
      document.body.style.backgroundColor = settings.enabled ? '#121212' : '';
    }
  } else {
    // For regular HTML pages with embedded PDFs, only style the embed/object tags
    const pdfElements = document.querySelectorAll('embed[type="application/pdf"], object[type="application/pdf"]');
    pdfElements.forEach(el => {
      el.style.filter = filterStyle;
      el.style.transition = 'filter 0.3s ease';
    });
  }
}

// Load settings from storage
function loadSettingsAndApply() {
  chrome.storage.local.get(settings, (items) => {
    if (items) {
      settings = { ...settings, ...items };
    }
    applyFilters();
  });
}

// Listen for updates from the popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'UPDATE_SETTINGS') {
    settings = { ...settings, ...message.settings };
    applyFilters();
    sendResponse({ status: 'success' });
  }
});

// Set up MutationObserver to handle dynamically added PDFs in standard pages
let observer = null;
function setupObserver() {
  if (isPdfPage()) return; // Not needed for dedicated PDF tabs

  if (observer) observer.disconnect();

  observer = new MutationObserver((mutations) => {
    let shouldApply = false;
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (
            (node.tagName === 'EMBED' || node.tagName === 'OBJECT') &&
            node.type === 'application/pdf'
          ) {
            shouldApply = true;
          } else if (node.querySelector) {
            const hasPdf = node.querySelector('embed[type="application/pdf"], object[type="application/pdf"]');
            if (hasPdf) shouldApply = true;
          }
        }
      });
    });

    if (shouldApply) {
      applyFilters();
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

// Initialization
loadSettingsAndApply();

// Since PDFs can load slowly or change DOM, run again on DOMContentLoaded and load
document.addEventListener('DOMContentLoaded', () => {
  applyFilters();
  setupObserver();
});

window.addEventListener('load', () => {
  applyFilters();
});
