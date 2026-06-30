// popup.js - PDF Dark Mode Extension Controller

// Default settings
let settings = {
  enabled: true,
  mode: 'classic',
  invert: 90,
  hueRotate: 180,
  brightness: 100,
  contrast: 100,
  sepia: 0
};

// Preset definition mappings for slider values
const PRESETS = {
  classic: { invert: 92, hueRotate: 180, brightness: 100, contrast: 100, sepia: 0 },
  'high-contrast': { invert: 100, hueRotate: 180, brightness: 85, contrast: 125, sepia: 0 },
  sepia: { invert: 90, hueRotate: 180, brightness: 95, contrast: 95, sepia: 35 }
};

// DOM Elements
const appContainer = document.querySelector('.app-container');
const powerToggle = document.getElementById('power-toggle');
const presetButtons = document.querySelectorAll('.preset-btn');
const customControls = document.getElementById('custom-controls');
const helpToggle = document.getElementById('help-toggle');
const helpContent = document.getElementById('help-content');
const extLink = document.getElementById('ext-link');

// Sliders and Value Displays
const sliders = {
  invert: { input: document.getElementById('slider-invert'), display: document.getElementById('val-invert'), suffix: '%' },
  brightness: { input: document.getElementById('slider-brightness'), display: document.getElementById('val-brightness'), suffix: '%' },
  contrast: { input: document.getElementById('slider-contrast'), display: document.getElementById('val-contrast'), suffix: '%' },
  sepia: { input: document.getElementById('slider-sepia'), display: document.getElementById('val-sepia'), suffix: '%' },
  hueRotate: { input: document.getElementById('slider-hueRotate'), display: document.getElementById('val-hueRotate'), suffix: '°' }
};

// Initialize Popup
document.addEventListener('DOMContentLoaded', () => {
  // Load settings from storage
  chrome.storage.local.get(settings, (items) => {
    if (items) {
      settings = { ...settings, ...items };
    }
    updateUI();
  });

  setupEventListeners();
});

// Update the UI controls based on the current settings object
function updateUI() {
  // 1. Power toggle status
  powerToggle.checked = settings.enabled;
  if (settings.enabled) {
    appContainer.classList.remove('disabled-app');
  } else {
    appContainer.classList.add('disabled-app');
  }

  // 2. Preset active state
  presetButtons.forEach(btn => {
    if (btn.dataset.mode === settings.mode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // 3. Custom panel display
  if (settings.mode === 'custom' && settings.enabled) {
    customControls.classList.remove('collapsed');
  } else {
    customControls.classList.add('collapsed');
  }

  // 4. Update Sliders and value labels
  // If we are in a preset mode, show the presets' values on the sliders (but keep them disabled or locked)
  const currentValues = settings.mode === 'custom' ? settings : { ...settings, ...PRESETS[settings.mode] };
  
  for (const [key, slider] of Object.entries(sliders)) {
    if (slider.input && currentValues[key] !== undefined) {
      slider.input.value = currentValues[key];
      slider.display.textContent = `${currentValues[key]}${slider.suffix}`;
      
      // Disable sliders if not in custom mode or if app is disabled
      slider.input.disabled = (settings.mode !== 'custom') || !settings.enabled;
    }
  }
}

// Send updated settings to the active tab content script and save to local storage
function saveAndApplySettings() {
  // Save to storage
  chrome.storage.local.set(settings, () => {
    // Notify the active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs && tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          type: 'UPDATE_SETTINGS',
          settings: settings
        }, (response) => {
          // Ignore chrome.runtime.lastError if content script isn't loaded (e.g. settings tab)
          if (chrome.runtime.lastError) {
            // No action needed
          }
        });
      }
    });
  });
}

// Setup Interactive Handlers
function setupEventListeners() {
  // Power Switch Event
  powerToggle.addEventListener('change', (e) => {
    settings.enabled = e.target.checked;
    updateUI();
    saveAndApplySettings();
  });

  // Preset Mode Buttons
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!settings.enabled) return;
      
      const newMode = btn.dataset.mode;
      settings.mode = newMode;
      
      // If switching to custom from a preset, copy the current preset values to the custom settings
      if (newMode === 'custom') {
        const lastPreset = PRESETS[btn.previousElementSibling?.dataset.mode || 'classic'];
        settings.invert = lastPreset.invert;
        settings.hueRotate = lastPreset.hueRotate;
        settings.brightness = lastPreset.brightness;
        settings.contrast = lastPreset.contrast;
        settings.sepia = lastPreset.sepia;
      }
      
      updateUI();
      saveAndApplySettings();
    });
  });

  // Sliders Change Handler
  for (const [key, slider] of Object.entries(sliders)) {
    if (slider.input) {
      slider.input.addEventListener('input', (e) => {
        if (settings.mode !== 'custom') return;
        
        const value = parseInt(e.target.value);
        settings[key] = value;
        slider.display.textContent = `${value}${slider.suffix}`;
        
        // Save and apply settings in real-time
        saveAndApplySettings();
      });
    }
  }

  // Help Accordion Toggle
  helpToggle.addEventListener('click', () => {
    const isCollapsed = helpContent.classList.contains('collapsed');
    if (isCollapsed) {
      helpContent.classList.remove('collapsed');
    } else {
      helpContent.classList.add('collapsed');
    }
  });

  // Click URL copies link to clipboard (Edge extensions url)
  extLink.addEventListener('click', () => {
    navigator.clipboard.writeText('edge://extensions').then(() => {
      const originalText = extLink.textContent;
      extLink.textContent = '¡Copiado!';
      setTimeout(() => {
        extLink.textContent = originalText;
      }, 1500);
    });
  });
}
