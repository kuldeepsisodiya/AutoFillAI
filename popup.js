// =============================================================================
// AutoFillAI - Popup Controller
// 100% Client-Side Privacy | Apple SF Pro Typography & Ink Dark Palette
// =============================================================================

// DOM Elements: Navigation & Status
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
const statusIndicator = document.getElementById('status-indicator');
const statusText = statusIndicator.querySelector('.status-text');
const footerMessage = document.getElementById('footer-message');

// DOM Elements: Profile Tab
const inputName = document.getElementById('input-name');
const inputEnrollment = document.getElementById('input-enrollment');
const customFieldsList = document.getElementById('custom-fields-list');
const btnAddField = document.getElementById('btn-add-field');

// DOM Elements: AI Settings Tab
const selectApiProvider = document.getElementById('select-api-provider');
const btnDeleteProvider = document.getElementById('btn-delete-provider');
const bannerAppleAi = document.getElementById('banner-apple-ai');
const containerApiUrl = document.getElementById('container-api-url');
const inputApiUrl = document.getElementById('input-api-url');
const groupApiKey = document.getElementById('group-api-key') || document.querySelector('.form-group:has(#input-api-key)');
const labelApiKey = document.getElementById('label-api-key');
const hintApiKey = document.getElementById('hint-api-key');
const inputApiKey = document.getElementById('input-api-key');
const btnTogglePassword = document.getElementById('btn-toggle-password');
const badgeKeysCount = document.getElementById('badge-keys-count');
const linkGetApiKey = document.getElementById('link-get-api-key');
const containerSelectModel = document.getElementById('container-select-model');
const selectModel = document.getElementById('select-model');
const containerInputModel = document.getElementById('container-input-model');
const inputModel = document.getElementById('input-model');
const inputInstructions = document.getElementById('input-instructions');
const btnCopyInstructions = document.getElementById('btn-copy-instructions');

// DOM Elements: Action Buttons
const btnFillProfile = document.getElementById('btn-fill-profile');
const btnSolveQuestions = document.getElementById('btn-solve-questions');
const btnClearForm = document.getElementById('btn-clear-form');
const btnResetSettings = document.getElementById('btn-reset-settings');

// DOM Elements: Import & Copy Prompt Drawer
const btnCopyProviderPrompt = document.getElementById('btn-copy-provider-prompt');
const textCopyPrompt = document.getElementById('text-copy-prompt');
const btnImportProvider = document.getElementById('btn-import-provider');
const panelImportProvider = document.getElementById('panel-import-provider');
const btnCloseImport = document.getElementById('btn-close-import');
const inputImportJson = document.getElementById('input-import-json');
const btnPasteClipboard = document.getElementById('btn-paste-clipboard');
const btnApplyImport = document.getElementById('btn-apply-import');

// =============================================================================
// Built-in Providers Catalog
// =============================================================================
const BUILTIN_PROVIDERS = {
  mistral: {
    id: 'mistral',
    name: 'Mistral AI (Free Tier)',
    api_url: 'https://api.mistral.ai/v1',
    model: 'ministral-3b-2512',
    requiresKey: true,
    keyLabel: 'Mistral API key',
    keyPlaceholder: 'Enter Mistral API key(s) (1 per line for backup failover)',
    getKeyUrl: 'https://console.mistral.ai/api-keys/',
    getKeyText: 'Get free Mistral API key',
    urlHint: 'Mistral base endpoint URL (https://api.mistral.ai/v1)',
    modelHint: 'Specify Mistral model ID (e.g. ministral-3b-2512, mistral-small-latest)'
  },
  groq: {
    id: 'groq',
    name: 'Groq (High-Speed Free Tier)',
    api_url: 'https://api.groq.com/openai/v1',
    model: 'llama-3.1-8b-instant',
    requiresKey: true,
    keyLabel: 'Groq API key',
    keyPlaceholder: 'Enter Groq API key(s) (1 per line for backup failover)',
    getKeyUrl: 'https://console.groq.com/keys',
    getKeyText: 'Get free Groq API key',
    urlHint: 'Groq OpenAI-compatible endpoint URL',
    modelHint: 'Specify Groq model ID (e.g. llama-3.1-8b-instant, mixtral-8x7b-32768)'
  },
  gemini: {
    id: 'gemini',
    name: 'Google Gemini API (Free Tier)',
    api_url: '',
    model: 'gemini-2.5-flash',
    requiresKey: true,
    keyLabel: 'Gemini API key',
    keyPlaceholder: 'Enter Gemini API key(s) (1 per line for backup failover)',
    getKeyUrl: 'https://aistudio.google.com/app/apikey',
    getKeyText: 'Get free Gemini API key',
    urlHint: '',
    modelHint: ''
  },
  apple: {
    id: 'apple',
    name: 'Apple Foundation Models (Local fm serve)',
    api_url: 'http://127.0.0.1:1976/v1',
    model: 'system',
    requiresKey: false,
    keyLabel: '',
    keyPlaceholder: '',
    getKeyUrl: '',
    getKeyText: '',
    urlHint: 'Apple fm serve endpoint (e.g. http://127.0.0.1:1976/v1)',
    modelHint: 'Apple FM model identifier (default: system, or pcc)'
  },
  ollama: {
    id: 'ollama',
    name: 'Local Ollama (Free & Offline)',
    api_url: 'http://localhost:11434/v1',
    model: 'qwen3:4b',
    requiresKey: false,
    keyLabel: '',
    keyPlaceholder: '',
    getKeyUrl: '',
    getKeyText: '',
    urlHint: 'Default local Ollama server address (http://localhost:11434/v1)',
    modelHint: 'Enter your downloaded local model name (e.g., qwen3:4b, llama3, mistral)'
  },
  custom: {
    id: 'custom',
    name: 'Custom Endpoint (Manual)',
    api_url: 'https://api.groq.com/openai/v1',
    model: 'llama-3.1-8b-instant',
    requiresKey: true,
    keyLabel: 'API Key / Token',
    keyPlaceholder: 'Enter API key(s) (Leave blank if not required)',
    getKeyUrl: 'https://console.groq.com/keys',
    getKeyText: 'Get API key',
    urlHint: 'The base endpoint URL (e.g. https://api.deepseek.com/v1)',
    modelHint: 'Specify the exact model ID for the custom provider'
  }
};

const DEFAULT_SOLVER_PROMPT = `You are an expert professor in Electronics and Communication Engineering.
Analyze and solve each quiz question based on standard B.Tech ECE curriculum concepts (e.g. mobile networks, cellular communication, signals & systems, embedded systems, microprocessors).
Be highly accurate, select the most academically correct option, and write precise, correct text answers.`;

// Template prompt for generating custom provider config with AI
const AI_PROVIDER_SETUP_PROMPT = `Generate an API provider JSON configuration for the AutoFillAI browser extension. The extension connects to any OpenAI-compatible endpoint or Google Gemini.
Target Provider: [Specify Provider Name, e.g. DeepSeek, OpenRouter, Groq, Together, Ollama, LM Studio, vLLM]

Return ONLY a valid JSON object matching this schema:
{
  "name": "Provider Name",
  "api_provider": "custom",
  "api_url": "https://api.example.com/v1",
  "model": "exact-model-identifier"
}`;

// Application State
let customFields = [];
let isPasswordMasked = true;
let currentProviderId = 'mistral';
let providersConfig = {};
let customProviders = [];

// =============================================================================
// Helper Utilities
// =============================================================================

// Parse multi-line or comma-separated API keys
function parseApiKeys(keyString) {
  if (!keyString) return [];
  return keyString
    .split(/[\r\n,;]+/)
    .map(k => k.trim())
    .filter(k => k.length > 0);
}

// Update the keys count badge in the UI
function updateKeysBadge(activeKeyIndex = 0) {
  if (!badgeKeysCount) return;
  const keys = parseApiKeys(inputApiKey.value);
  if (keys.length === 0) {
    badgeKeysCount.style.display = 'none';
  } else if (keys.length === 1) {
    badgeKeysCount.style.display = 'inline-flex';
    badgeKeysCount.className = 'keys-count-badge single';
    badgeKeysCount.textContent = '1 key active';
    badgeKeysCount.removeAttribute('title');
  } else {
    badgeKeysCount.style.display = 'inline-flex';
    badgeKeysCount.className = 'keys-count-badge multiple';
    const currentActiveNum = (activeKeyIndex % keys.length) + 1;
    badgeKeysCount.textContent = `⚡ ${keys.length} keys (#${currentActiveNum} active)`;
    badgeKeysCount.title = 'Automatic failover enabled: rotates to next key if quota or rate limit is hit';
  }
}

// Get user-facing display name for provider
function getProviderDisplayName(providerId) {
  if (BUILTIN_PROVIDERS[providerId]) {
    return BUILTIN_PROVIDERS[providerId].name;
  }
  const custom = customProviders.find(p => p.id === providerId);
  if (custom && custom.name) return custom.name;
  return providerId;
}

// Rebuild the <select id="select-api-provider"> options
function rebuildProviderDropdown(selectedId) {
  selectApiProvider.innerHTML = '';

  // Built-in standard options
  Object.keys(BUILTIN_PROVIDERS).forEach(id => {
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = BUILTIN_PROVIDERS[id].name;
    selectApiProvider.appendChild(opt);
  });

  // Custom imported options
  if (customProviders && customProviders.length > 0) {
    customProviders.forEach(cp => {
      const opt = document.createElement('option');
      opt.value = cp.id;
      opt.textContent = `✨ ${cp.name || cp.id}`;
      selectApiProvider.appendChild(opt);
    });
  }

  selectApiProvider.value = selectedId;
}

// Save active form values into the currently active provider's memory slot
function saveCurrentProviderSlot() {
  if (!currentProviderId) return;

  const activeModel = (currentProviderId === 'gemini') 
    ? selectModel.value 
    : inputModel.value.trim();

  const slotData = {
    id: currentProviderId,
    name: getProviderDisplayName(currentProviderId),
    api_url: inputApiUrl.value.trim(),
    model: activeModel,
    api_key: inputApiKey.value.trim()
  };

  providersConfig[currentProviderId] = slotData;

  // If it's a custom provider, keep the customProviders array synced
  const customIdx = customProviders.findIndex(p => p.id === currentProviderId);
  if (customIdx !== -1) {
    customProviders[customIdx] = { ...customProviders[customIdx], ...slotData };
  }
}

// Load a provider's slot values into the UI input fields
function loadProviderSlot(providerId) {
  currentProviderId = providerId;
  const isCustomImport = customProviders.some(p => p.id === providerId);
  const builtin = BUILTIN_PROVIDERS[providerId];
  const saved = providersConfig[providerId] || (isCustomImport ? customProviders.find(p => p.id === providerId) : null);

  // 1. Base URL
  if (providerId === 'gemini') {
    inputApiUrl.value = '';
  } else {
    inputApiUrl.value = (saved && saved.api_url !== undefined) 
      ? saved.api_url 
      : (builtin ? builtin.api_url : 'https://api.openai.com/v1');
  }

  // 2. Model
  if (providerId === 'gemini') {
    selectModel.value = (saved && saved.model) ? saved.model : 'gemini-2.5-flash';
  } else {
    inputModel.value = (saved && saved.model) 
      ? saved.model 
      : (builtin ? builtin.model : 'gpt-4o-mini');
  }

  // 3. API Key
  inputApiKey.value = (saved && saved.api_key !== undefined) ? saved.api_key : '';

  // 4. Update UI visibility and hints
  updateApiProviderUI(providerId);
  updateKeysBadge();
}

// Update UI elements visibility, hints, and labels based on provider
function updateApiProviderUI(providerId) {
  const isCustomImport = customProviders.some(p => p.id === providerId);
  const builtin = BUILTIN_PROVIDERS[providerId];
  const targetGroupApiKey = groupApiKey || (labelApiKey ? labelApiKey.closest('.form-group') : null);

  // Toggle Apple local banner
  if (bannerAppleAi) {
    bannerAppleAi.style.display = (providerId === 'apple') ? 'flex' : 'none';
  }

  // Toggle Delete Provider button (visible only for custom imported providers)
  if (btnDeleteProvider) {
    btnDeleteProvider.style.display = isCustomImport ? 'inline-flex' : 'none';
  }

  if (providerId === 'gemini') {
    containerApiUrl.style.display = 'none';
    containerInputModel.style.display = 'none';
    containerSelectModel.style.display = 'block';

    if (targetGroupApiKey) targetGroupApiKey.style.display = 'block';
    if (labelApiKey) labelApiKey.textContent = 'Gemini API key';
    if (hintApiKey) hintApiKey.textContent = 'Add multiple keys (1 per line) for auto-failover';
    if (inputApiKey) inputApiKey.placeholder = 'Enter Gemini API key(s)';

    if (linkGetApiKey) {
      linkGetApiKey.href = 'https://aistudio.google.com/app/apikey';
      const textSpan = linkGetApiKey.querySelector('span');
      if (textSpan) textSpan.textContent = 'Get free Gemini API key';
      linkGetApiKey.style.display = 'inline-flex';
    }
  } else if (providerId === 'apple' || providerId === 'ollama') {
    containerApiUrl.style.display = 'block';
    containerInputModel.style.display = 'block';
    containerSelectModel.style.display = 'none';

    // Local providers do not need API keys
    if (targetGroupApiKey) targetGroupApiKey.style.display = 'none';
    if (badgeKeysCount) badgeKeysCount.style.display = 'none';
    if (linkGetApiKey) linkGetApiKey.style.display = 'none';

    if (builtin) {
      const urlHint = containerApiUrl.querySelector('.field-hint');
      if (urlHint) urlHint.textContent = builtin.urlHint;
      const modelHint = containerInputModel.querySelector('.field-hint');
      if (modelHint) modelHint.textContent = builtin.modelHint;
    }
  } else {
    // OpenAI-compatible providers (Mistral, Groq, Custom, or Imported)
    containerApiUrl.style.display = 'block';
    containerInputModel.style.display = 'block';
    containerSelectModel.style.display = 'none';

    if (targetGroupApiKey) targetGroupApiKey.style.display = 'block';

    const providerName = getProviderDisplayName(providerId);
    if (labelApiKey) labelApiKey.textContent = `${providerName} API key`;
    if (hintApiKey) hintApiKey.textContent = 'Add backup keys on separate lines for automatic failover';
    if (inputApiKey) inputApiKey.placeholder = `Enter ${providerName} API key(s) (1 per line)`;

    if (linkGetApiKey) {
      if (builtin && builtin.getKeyUrl) {
        linkGetApiKey.href = builtin.getKeyUrl;
        const textSpan = linkGetApiKey.querySelector('span');
        if (textSpan) textSpan.textContent = builtin.getKeyText;
        linkGetApiKey.style.display = 'inline-flex';
      } else {
        linkGetApiKey.style.display = 'none';
      }
    }

    const urlHint = containerApiUrl.querySelector('.field-hint');
    if (urlHint) {
      urlHint.textContent = (builtin && builtin.urlHint) 
        ? builtin.urlHint 
        : `${providerName} base endpoint URL (e.g. https://api.deepseek.com/v1)`;
    }
    const modelHint = containerInputModel.querySelector('.field-hint');
    if (modelHint) {
      modelHint.textContent = (builtin && builtin.modelHint) 
        ? builtin.modelHint 
        : `Specify model identifier for ${providerName}`;
    }
  }
}

// =============================================================================
// Resilient Multi-Stage JSON Parser (Manifest V3 Safe, Zero eval)
// =============================================================================
function parseProviderConfig(raw) {
  if (!raw || typeof raw !== 'string') throw new Error('Empty input');
  let s = raw.trim();

  // Strip markdown code fences (e.g. ```json ... ```)
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  const braceMatch = s.match(/\{[\s\S]*\}/);
  if (braceMatch) s = braceMatch[0];

  // Stage 1: Native JSON.parse
  try {
    return JSON.parse(s);
  } catch (e1) {}

  // Stage 2: Normalization for common AI paste quirks
  let cleaned = s;
  // Replace smart quotes
  cleaned = cleaned.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, '"');
  // Remove single line and multiline comments
  cleaned = cleaned.replace(/\/\/[^\r\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  // Replace single-quoted string values/keys with double quotes
  cleaned = cleaned.replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, '"$1"');
  // Quote unquoted object keys: { name: "DeepSeek" } -> { "name": "DeepSeek" }
  cleaned = cleaned.replace(/([{,]\s*)([a-zA-Z0-9_$-]+)\s*:/g, '$1"$2":');
  // Remove trailing commas before closing braces/brackets
  cleaned = cleaned.replace(/,\s*([}\]])/g, '$1');

  try {
    return JSON.parse(cleaned);
  } catch (e2) {}

  // Stage 3: Fallback Regex Extraction (Handles YAML-like, markdown lists, or broken JSON)
  const result = {};
  const extractField = (patterns) => {
    for (const pat of patterns) {
      const match = raw.match(pat);
      if (match && match[1]) return match[1].trim();
    }
    return '';
  };

  result.name = extractField([
    /(?:["']?name["']?\s*[:=]\s*["']?([^"'\r\n,]+)["']?)/i,
    /(?:provider(?:\s*name)?\s*[:=]\s*["']?([^"'\r\n,]+)["']?)/i
  ]);
  result.api_url = extractField([
    /(?:["']?(?:api_url|url|endpoint|base_url)["']?\s*[:=]\s*["']?([^"'\r\n,\s]+)["']?)/i
  ]);
  result.model = extractField([
    /(?:["']?(?:model|model_name|model_id)["']?\s*[:=]\s*["']?([^"'\r\n,]+)["']?)/i
  ]);
  result.api_key = extractField([
    /(?:["']?(?:api_key|key|token)["']?\s*[:=]\s*["']?([^"'\r\n,]+)["']?)/i
  ]);
  result.instructions = extractField([
    /(?:["']?(?:instructions|prompt|system_prompt)["']?\s*[:=]\s*["']([^"'\r\n]+)["']?)/i
  ]);

  if (result.name || result.api_url || result.model) return result;
  throw new Error('Could not parse configuration. Please check your JSON syntax.');
}

// =============================================================================
// Settings Persistence & Loading
// =============================================================================

async function loadSettings() {
  try {
    const settings = await chrome.storage.local.get([
      'name', 'enrollment', 'custom_fields',
      'api_provider', 'providers_config', 'custom_providers',
      'api_key', 'api_url', 'model', 'custom_model', 'instructions', 'active_key_index'
    ]);

    // 1. Profile Data
    inputName.value = settings.name || '';
    inputEnrollment.value = settings.enrollment || '';
    customFieldsList.innerHTML = '';
    customFields = settings.custom_fields || [];
    customFields.forEach(field => {
      createCustomFieldRow(field.key, field.value);
    });

    // 2. Custom Solver Instructions (shared across all API providers)
    const genericFallback = 'You are an expert tutor. Analyze each question in context and select the most accurate answer.';
    const savedInstructions = (settings.instructions || '').trim();
    inputInstructions.value = (!savedInstructions || savedInstructions === genericFallback)
      ? DEFAULT_SOLVER_PROMPT
      : settings.instructions;

    // 3. Providers State
    customProviders = settings.custom_providers || [];
    providersConfig = settings.providers_config || {};

    // Migrate legacy single-slot configuration if providers_config is empty
    if (Object.keys(providersConfig).length === 0) {
      providersConfig.mistral = {
        id: 'mistral',
        name: BUILTIN_PROVIDERS.mistral.name,
        api_url: 'https://api.mistral.ai/v1',
        model: 'ministral-3b-2512',
        api_key: settings.api_key || ''
      };
      if (settings.api_provider === 'groq') {
        providersConfig.groq = {
          id: 'groq',
          name: BUILTIN_PROVIDERS.groq.name,
          api_url: settings.api_url || 'https://api.groq.com/openai/v1',
          model: settings.custom_model || 'llama-3.1-8b-instant',
          api_key: settings.api_key || ''
        };
      }
    }

    currentProviderId = settings.api_provider || 'mistral';
    
    // Check if currentProviderId is valid, fallback to mistral
    const isValid = BUILTIN_PROVIDERS[currentProviderId] || customProviders.some(p => p.id === currentProviderId);
    if (!isValid) currentProviderId = 'mistral';

    // 4. Rebuild Dropdown & Load Slot
    rebuildProviderDropdown(currentProviderId);
    loadProviderSlot(currentProviderId);
    updateKeysBadge(settings.active_key_index || 0);

  } catch (error) {
    console.error('Error loading settings:', error);
    showStatus('Error loading configs', 'error');
  }
}

// Save Profile
function saveProfile() {
  const fields = [];
  const rows = customFieldsList.querySelectorAll('.custom-field-row');
  rows.forEach(row => {
    const key = row.querySelector('.field-key').value.trim();
    const value = row.querySelector('.field-val').value.trim();
    if (key || value) {
      fields.push({ key, value });
    }
  });
  customFields = fields;

  chrome.storage.local.set({
    name: inputName.value.trim(),
    enrollment: inputEnrollment.value.trim(),
    custom_fields: customFields
  }, () => {
    showStatus('Profile Saved', 'success');
  });
}

// Save AI Settings (including isolated per-provider slot)
function saveAISettings() {
  saveCurrentProviderSlot();

  chrome.storage.local.set({
    api_provider: currentProviderId,
    providers_config: providersConfig,
    custom_providers: customProviders,
    api_url: inputApiUrl.value.trim(),
    api_key: inputApiKey.value.trim(),
    model: selectModel.value,
    custom_model: inputModel.value.trim(),
    instructions: inputInstructions.value.trim()
  }, () => {
    showStatus('Settings Saved', 'success');
  });
}

// =============================================================================
// Import & Provider Handlers
// =============================================================================

// Apply Imported Provider Configuration
async function handleApplyImport() {
  if (!inputImportJson) return;
  const rawInput = inputImportJson.value.trim();
  if (!rawInput) {
    showStatus('Empty Config', 'error');
    updateFooterMessage('Please paste provider JSON first.');
    return;
  }

  try {
    const config = parseProviderConfig(rawInput);

    if (!config.api_url && !config.model && !config.name) {
      throw new Error('Config must contain at least "name", "api_url", or "model".');
    }

    const providerName = config.name || 'Custom AI';
    
    // Save current active slot before switching
    saveCurrentProviderSlot();

    // Generate unique ID for this imported provider
    const safeName = providerName.toLowerCase().replace(/[^a-z0-9_-]/g, '_').substring(0, 20);
    const newId = `${safeName}_${Date.now().toString().slice(-4)}`;

    const newProviderEntry = {
      id: newId,
      name: providerName,
      api_url: config.api_url || 'https://api.openai.com/v1',
      model: config.model || 'gpt-4o-mini',
      api_key: config.api_key || ''
    };

    // Store in custom providers and providers config
    customProviders.push(newProviderEntry);
    providersConfig[newId] = { ...newProviderEntry };

    // IMPORTANT: Never overwrite the user's existing solver prompt.
    // The imported config's "instructions" field is stored on the provider
    // slot only as a suggestion — the global solver prompt stays untouched.
    if (config.instructions) {
      newProviderEntry.instructions = String(config.instructions).trim();
      providersConfig[newId].instructions = newProviderEntry.instructions;
    }

    // Switch to the newly imported provider
    currentProviderId = newId;
    rebuildProviderDropdown(newId);
    loadProviderSlot(newId);

    // Save to storage — do NOT include "instructions" here; that field
    // is owned by the user's solver prompt, not the provider import.
    await chrome.storage.local.set({
      api_provider: newId,
      providers_config: providersConfig,
      custom_providers: customProviders,
      api_url: newProviderEntry.api_url,
      api_key: newProviderEntry.api_key,
      custom_model: newProviderEntry.model
    });

    showStatus('Provider Imported', 'success');
    updateFooterMessage(`Successfully imported ${providerName}!`);

    if (panelImportProvider) panelImportProvider.style.display = 'none';
    inputImportJson.value = '';

  } catch (err) {
    console.error('Import parse error:', err);
    showStatus('Invalid Format', 'error');
    updateFooterMessage(err.message || 'Check JSON formatting and try again.');
  }
}

// Delete Selected Custom Provider
async function handleDeleteCustomProvider() {
  const isCustomImport = customProviders.some(p => p.id === currentProviderId);
  if (!isCustomImport) return;

  const targetName = getProviderDisplayName(currentProviderId);
  if (!confirm(`Are you sure you want to delete "${targetName}"?`)) return;

  // Remove from arrays and map
  customProviders = customProviders.filter(p => p.id !== currentProviderId);
  delete providersConfig[currentProviderId];

  // Revert to mistral
  currentProviderId = 'mistral';
  rebuildProviderDropdown('mistral');
  loadProviderSlot('mistral');

  await chrome.storage.local.set({
    api_provider: 'mistral',
    providers_config: providersConfig,
    custom_providers: customProviders
  });

  saveAISettings();
  showStatus('Provider Deleted', 'success');
  updateFooterMessage(`Deleted ${targetName}. Reverted to Mistral AI.`);
}

// =============================================================================
// DOM & Event Initialization
// =============================================================================
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Tab Switching Logic
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const targetPane = document.getElementById(`tab-${targetTab}`);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // 2. Password Toggle for API Key Textarea
  if (btnTogglePassword) {
    btnTogglePassword.addEventListener('click', () => {
      isPasswordMasked = !isPasswordMasked;
      inputApiKey.style.webkitTextSecurity = isPasswordMasked ? 'disc' : 'none';
      btnTogglePassword.querySelector('svg').style.color = isPasswordMasked ? 'var(--text-muted)' : 'var(--accent-cyan)';
      btnTogglePassword.setAttribute('title', isPasswordMasked ? 'Show API keys' : 'Hide API keys');
    });
  }

  // 3. Tappable Link to Get API Key
  if (linkGetApiKey) {
    linkGetApiKey.addEventListener('click', (e) => {
      e.preventDefault();
      const url = linkGetApiKey.href;
      if (chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url });
      } else {
        window.open(url, '_blank');
      }
    });
  }

  // 4. API Provider Change Logic (with clean slot saving)
  if (selectApiProvider) {
    selectApiProvider.addEventListener('change', () => {
      saveCurrentProviderSlot();
      loadProviderSlot(selectApiProvider.value);
      saveAISettings();
    });
  }

  // 5. Delete Custom Provider Button
  if (btnDeleteProvider) {
    btnDeleteProvider.addEventListener('click', handleDeleteCustomProvider);
  }

  // 6. Copy AI Provider Prompt
  if (btnCopyProviderPrompt) {
    btnCopyProviderPrompt.addEventListener('click', () => {
      navigator.clipboard.writeText(AI_PROVIDER_SETUP_PROMPT).then(() => {
        if (textCopyPrompt) {
          const original = textCopyPrompt.textContent;
          textCopyPrompt.textContent = '✓ Copied!';
          setTimeout(() => { textCopyPrompt.textContent = original; }, 2000);
        }
        showStatus('Prompt Copied', 'success');
        updateFooterMessage('Paste prompt into ChatGPT/Claude to generate provider JSON.');
      }).catch(err => {
        console.error('Failed to copy prompt:', err);
      });
    });
  }

  // 7. Copy Custom Solver Instructions
  if (btnCopyInstructions && inputInstructions) {
    btnCopyInstructions.addEventListener('click', () => {
      const text = inputInstructions.value.trim();
      if (text) {
        navigator.clipboard.writeText(text).then(() => {
          showStatus('Prompt Copied', 'success');
          updateFooterMessage('Solver instructions copied to clipboard.');
        }).catch(err => console.error(err));
      }
    });
  }

  // 8. Import Provider Panel Toggle
  if (btnImportProvider && panelImportProvider) {
    btnImportProvider.addEventListener('click', () => {
      const isVisible = panelImportProvider.style.display !== 'none';
      panelImportProvider.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible && inputImportJson) {
        inputImportJson.focus();
      }
    });
  }

  if (btnCloseImport && panelImportProvider) {
    btnCloseImport.addEventListener('click', () => {
      panelImportProvider.style.display = 'none';
    });
  }

  // 9. Paste Clipboard into Import Textarea
  if (btnPasteClipboard && inputImportJson) {
    btnPasteClipboard.addEventListener('click', async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          inputImportJson.value = text;
          inputImportJson.focus();
        }
      } catch (err) {
        inputImportJson.focus();
      }
    });
  }

  // 10. Apply Imported Configuration
  if (btnApplyImport) {
    btnApplyImport.addEventListener('click', handleApplyImport);
  }

  // 11. Add Custom Field in Profile
  if (btnAddField) {
    btnAddField.addEventListener('click', () => {
      createCustomFieldRow('', '');
      saveProfile();
    });
  }

  // 12. Main Action Triggers
  if (btnFillProfile) btnFillProfile.addEventListener('click', handleFillProfile);
  if (btnSolveQuestions) btnSolveQuestions.addEventListener('click', handleSolveQuestions);
  if (btnClearForm) btnClearForm.addEventListener('click', handleClearForm);
  if (btnResetSettings) btnResetSettings.addEventListener('click', handleResetSettings);

  // 13. Auto-Save Listeners
  [inputName, inputEnrollment].forEach(input => {
    if (input) input.addEventListener('input', debounce(() => saveProfile(), 500));
  });

  if (inputApiKey) {
    inputApiKey.addEventListener('input', () => {
      updateKeysBadge();
      debounce(() => saveAISettings(), 500)();
    });
  }

  [selectModel, inputModel, inputApiUrl, inputInstructions].forEach(input => {
    if (input) input.addEventListener('input', debounce(() => saveAISettings(), 500));
  });

  // 14. Initial Load
  await loadSettings();
});

// =============================================================================
// Profile Custom Field Elements
// =============================================================================
function createCustomFieldRow(key = '', val = '') {
  const row = document.createElement('div');
  row.className = 'custom-field-row';

  const keyInput = document.createElement('input');
  keyInput.type = 'text';
  keyInput.className = 'field-key';
  keyInput.placeholder = 'Label (e.g. Email)';
  keyInput.value = key;
  keyInput.autocomplete = 'off';

  const valInput = document.createElement('input');
  valInput.type = 'text';
  valInput.className = 'field-val';
  valInput.placeholder = 'Value';
  valInput.value = val;
  valInput.autocomplete = 'off';

  const removeBtn = document.createElement('button');
  removeBtn.className = 'btn-remove-field';
  removeBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

  row.appendChild(keyInput);
  row.appendChild(valInput);
  row.appendChild(removeBtn);
  customFieldsList.appendChild(row);

  [keyInput, valInput].forEach(input => {
    input.addEventListener('input', debounce(() => saveProfile(), 500));
  });

  removeBtn.addEventListener('click', () => {
    row.remove();
    saveProfile();
  });
}

// =============================================================================
// Actions: Fill Profile, Solve Questions, Clear Form, Reset
// =============================================================================

async function handleFillProfile() {
  const settings = await chrome.storage.local.get(['name', 'enrollment', 'custom_fields']);
  const hasCustom = settings.custom_fields && settings.custom_fields.some(f => f.key && f.value);
  if (!settings.name && !settings.enrollment && !hasCustom) {
    showStatus('Profile Empty', 'error');
    updateFooterMessage('Please enter your details in the Profile tab first.');
    const profileTabBtn = document.querySelector('.tab-btn[data-tab="profile"]');
    if (profileTabBtn) profileTabBtn.click();
    return;
  }

  showStatus('Filling profile...', 'loading');
  const response = await sendMessageToActiveTab({ action: 'fill_profile' });
  if (response && response.success) {
    if (response.filledCount > 0) {
      showStatus('Profile Filled', 'success');
      updateFooterMessage(`Successfully filled ${response.filledCount} fields.`);
    } else {
      showStatus('No Fields Matched', 'error');
      updateFooterMessage('No matching profile inputs detected on this page.');
    }
  } else {
    showStatus('Fill Failed', 'error');
    if (response && response.error) {
      updateFooterMessage(response.error);
    }
  }
}

async function handleSolveQuestions() {
  // Check if API Key is required for the active provider
  const requiresKey = currentProviderId !== 'apple' && currentProviderId !== 'ollama';
  const keys = parseApiKeys(inputApiKey.value);

  if (requiresKey && keys.length === 0) {
    const providerName = getProviderDisplayName(currentProviderId);
    showStatus('API Key Required', 'error');
    updateFooterMessage(`Please enter your ${providerName} API key in AI Settings.`);
    const settingsTabBtn = document.querySelector('.tab-btn[data-tab="ai-settings"]');
    if (settingsTabBtn) settingsTabBtn.click();
    if (inputApiKey) inputApiKey.focus();
    return;
  }

  showStatus('Analyzing Form...', 'loading');
  updateFooterMessage('Extracting questions from page...');
  
  const response = await sendMessageToActiveTab({ action: 'solve_questions' });
  if (response) {
    if (response.success) {
      showStatus('Form Filled', 'success');
      updateFooterMessage(`Solved and filled ${response.filledCount} questions.`);
    } else {
      showStatus('Solve Failed', 'error');
      updateFooterMessage(response.error || 'Check extension background logs.');
    }
  }
}

async function handleClearForm() {
  showStatus('Clearing...', 'loading');
  const response = await sendMessageToActiveTab({ action: 'clear_form' });
  if (response && response.success) {
    showStatus('Ready', 'success');
    updateFooterMessage(response.clearedCount > 0 ? `Cleared ${response.clearedCount} form elements.` : 'Form elements cleared.');
  } else {
    showStatus('Clear Failed', 'error');
    if (response && response.error) {
      updateFooterMessage(response.error);
    }
  }
}

async function handleResetSettings() {
  if (confirm('Are you sure you want to reset all extension storage and inputs?')) {
    await chrome.storage.local.clear();
    await loadSettings();
    showStatus('Reset Done', 'success');
    updateFooterMessage('All configurations reset to defaults.');
  }
}

// Utility: Send message to content script in the active tab (broadcasts across all frames)
async function sendMessageToActiveTab(message) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab) {
      showStatus('No Tab Found', 'error');
      updateFooterMessage('Navigate to a web page first.');
      return null;
    }
    
    // Check for restricted URLs
    if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('edge://') || tab.url.startsWith('https://chromewebstore.google.com') || tab.url.startsWith('https://microsoftedge.microsoft.com') || tab.url.startsWith('about:')) {
      showStatus('Protected Page', 'error');
      updateFooterMessage('Extensions cannot run on internal browser system pages.');
      return null;
    }

    // Get all frames in the tab
    let frames = [];
    try {
      frames = await chrome.webNavigation.getAllFrames({ tabId: tab.id });
    } catch (e) {
      frames = [];
    }

    if (!frames || frames.length === 0) {
      const response = await chrome.tabs.sendMessage(tab.id, message);
      return response;
    }

    // Send the message to all frames in parallel and collect responses
    const promises = frames.map(async (frame) => {
      try {
        const response = await chrome.tabs.sendMessage(tab.id, message, { frameId: frame.frameId });
        return response;
      } catch (err) {
        return null;
      }
    });

    const results = await Promise.all(promises);
    const activeResults = results.filter(r => r !== null && r !== undefined);
    
    if (activeResults.length === 0) {
      throw new Error('Could not connect to the page. Please refresh the page.');
    }

    const successResponses = activeResults.filter(r => r.success);
    
    if (successResponses.length > 0) {
      let totalFilled = 0;
      let totalCleared = 0;
      successResponses.forEach(r => {
        if (r.filledCount) totalFilled += r.filledCount;
        if (r.clearedCount) totalCleared += r.clearedCount;
      });

      return {
        success: true,
        filledCount: totalFilled,
        clearedCount: totalCleared
      };
    } else {
      const nonDefaultError = activeResults.find(r => r.error && !r.error.includes('No questions'));
      const errorMsg = nonDefaultError ? nonDefaultError.error : (activeResults[0]?.error || 'No questions or form fields detected.');
      return {
        success: false,
        error: errorMsg
      };
    }

  } catch (error) {
    console.error('Error sending message:', error);
    showStatus('Refresh Page', 'error');
    updateFooterMessage(error.message || 'Click refresh on the page to initialize the scripts.');
    return null;
  }
}

// Utility: Update Status Badge
function showStatus(text, type = 'success') {
  statusIndicator.className = 'status-badge';
  statusIndicator.classList.add(type);
  statusText.textContent = text;
}

// Utility: Update Footer Message
function updateFooterMessage(msg) {
  footerMessage.textContent = msg;
}

// Utility: Debounce for auto-saving
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Listen for progress updates from content.js or background.js
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'solve_progress') {
    showStatus(message.statusText || 'Solving...', 'loading');
    updateFooterMessage(message.detailText || 'Analyzing form...');
    if (message.activeKeyIndex !== undefined) {
      updateKeysBadge(message.activeKeyIndex);
    }
  }
});
