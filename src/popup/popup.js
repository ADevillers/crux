// 🕸️ Crux Popup Logic

document.addEventListener('DOMContentLoaded', () => {
  // Main elements
  const toggleCrux = document.getElementById('toggleCrux');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const infoSection = document.getElementById('infoSection');
  const actionsSection = document.getElementById('actionsSection');
  const agentCount = document.getElementById('agentCount');
  const corruptionLevel = document.getElementById('corruptionLevel');
  const corruptionPhase = document.getElementById('corruptionPhase');
  const exorciseBtn = document.getElementById('exorciseBtn');
  const corruptionControl = document.getElementById('corruptionControl');
  const corruptionSlider = document.getElementById('corruptionSlider');
  const sliderValue = document.getElementById('sliderValue');

  // Settings elements
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPanel = document.getElementById('settingsPanel');
  const aiStatus = document.getElementById('aiStatus');
  const aiIndicator = document.getElementById('aiIndicator');
  const aiStatusText = document.getElementById('aiStatusText');
  const apiKeyInput = document.getElementById('apiKeyInput');
  const aiEnabledToggle = document.getElementById('aiEnabledToggle');
  const testConnectionBtn = document.getElementById('testConnectionBtn');
  const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
  const connectionStatus = document.getElementById('connectionStatus');

  // Get current tab
  const getCurrentTab = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    return tab;
  };

  // Update UI based on status
  const updateUI = (status) => {
    if (status.active) {
      statusDot.classList.add('active');
      statusText.textContent = 'Possessing Page';
      toggleCrux.checked = true;
      infoSection.style.display = 'flex';
      actionsSection.style.display = 'flex';
      corruptionControl.style.display = 'flex';
      
      // Update info
      agentCount.textContent = status.agentCount || 0;
      const level = status.corruption?.level || 0;
      corruptionLevel.textContent = `Level ${level}`;
      corruptionPhase.textContent = status.corruption?.phase || 'Calm';
      
      // Update slider
      corruptionSlider.value = level;
      sliderValue.textContent = `Level ${level}`;
      
      // Color code corruption level
      if (level === 0) {
        corruptionPhase.style.color = '#10b981';
      } else if (level <= 2) {
        corruptionPhase.style.color = '#fbbf24';
      } else if (level <= 4) {
        corruptionPhase.style.color = '#f97316';
      } else {
        corruptionPhase.style.color = '#ef4444';
      }
    } else {
      statusDot.classList.remove('active');
      statusText.textContent = 'Inactive';
      toggleCrux.checked = false;
      infoSection.style.display = 'none';
      actionsSection.style.display = 'none';
      corruptionControl.style.display = 'none';
    }
  };

  // Load current status
  const loadStatus = async () => {
    try {
      const tab = await getCurrentTab();
      chrome.tabs.sendMessage(tab.id, { action: 'getStatus' }, (response) => {
        if (chrome.runtime.lastError) {
          // Content script not loaded yet
          updateUI({ active: false });
          return;
        }
        updateUI(response);
      });
    } catch (error) {
      console.error('Failed to load status:', error);
      updateUI({ active: false });
    }
  };

  // Toggle Crux on/off
  toggleCrux.addEventListener('change', async () => {
    const enabled = toggleCrux.checked;
    
    try {
      const tab = await getCurrentTab();
      
      // Send message to content script
      chrome.tabs.sendMessage(
        tab.id,
        { action: 'toggle', enabled },
        (response) => {
          if (chrome.runtime.lastError) {
            console.error('Error:', chrome.runtime.lastError);
            toggleCrux.checked = !enabled; // Revert
            return;
          }
          
          // Save preference
          chrome.storage.sync.set({ cruxEnabled: enabled });
          
          // Update UI
          setTimeout(loadStatus, 500);
        }
      );
    } catch (error) {
      console.error('Failed to toggle:', error);
      toggleCrux.checked = !enabled; // Revert
    }
  });

  // Exorcise button
  exorciseBtn.addEventListener('click', async () => {
    try {
      const tab = await getCurrentTab();
      chrome.tabs.sendMessage(tab.id, { action: 'exorcise' }, (response) => {
        if (chrome.runtime.lastError) {
          console.error('Error:', chrome.runtime.lastError);
          return;
        }
        
        // Update UI after exorcism completes
        setTimeout(() => {
          loadStatus();
        }, 3500);
      });
    } catch (error) {
      console.error('Failed to exorcise:', error);
    }
  });

  // Corruption slider
  corruptionSlider.addEventListener('input', (e) => {
    const level = parseInt(e.target.value);
    sliderValue.textContent = `Level ${level}`;
  });

  corruptionSlider.addEventListener('change', async (e) => {
    const level = parseInt(e.target.value);
    
    try {
      const tab = await getCurrentTab();
      chrome.tabs.sendMessage(
        tab.id,
        { action: 'setCorruption', level },
        (response) => {
          if (chrome.runtime.lastError) {
            console.error('Error:', chrome.runtime.lastError);
            return;
          }
          
          if (response?.success) {
            // Update UI immediately
            setTimeout(loadStatus, 200);
          }
        }
      );
    } catch (error) {
      console.error('Failed to set corruption:', error);
    }
  });

  // Settings toggle
  settingsToggle.addEventListener('click', () => {
    const isVisible = settingsPanel.style.display !== 'none';
    settingsPanel.style.display = isVisible ? 'none' : 'block';
    settingsToggle.textContent = isVisible ? '⚙️ AI Settings' : '⚙️ AI Settings ▼';
  });

  // Load AI settings
  const loadAISettings = async () => {
    try {
      const result = await chrome.storage.sync.get(['openaiApiKey', 'aiEnabled']);
      
      // Update API key field
      if (result.openaiApiKey) {
        apiKeyInput.value = result.openaiApiKey;
        aiStatus.classList.add('active');
        aiIndicator.textContent = '✅';
        aiStatusText.textContent = 'API key configured';
      } else {
        aiStatus.classList.remove('active');
        aiIndicator.textContent = '⚠️';
        aiStatusText.textContent = 'API key not configured';
      }
      
      // Update AI enabled toggle
      aiEnabledToggle.checked = result.aiEnabled || false;
    } catch (error) {
      console.error('Failed to load AI settings:', error);
    }
  };

  // Save API key
  saveApiKeyBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    const aiEnabled = aiEnabledToggle.checked;
    
    if (!apiKey) {
      showConnectionStatus('Please enter an API key', 'error');
      return;
    }
    
    if (!apiKey.startsWith('sk-')) {
      showConnectionStatus('Invalid API key format. Should start with "sk-"', 'error');
      return;
    }
    
    try {
      await chrome.storage.sync.set({ 
        openaiApiKey: apiKey,
        aiEnabled: aiEnabled
      });
      
      showConnectionStatus('✅ Settings saved successfully!', 'success');
      loadAISettings();
      
      // Reload the page to activate AI
      const tab = await getCurrentTab();
      chrome.tabs.sendMessage(tab.id, { action: 'reloadAI' }, () => {
        if (chrome.runtime.lastError) {
          // Ignore error if content script not loaded
        }
      });
    } catch (error) {
      showConnectionStatus('Failed to save settings: ' + error.message, 'error');
    }
  });

  // Test connection
  testConnectionBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
      showConnectionStatus('Please enter an API key first', 'error');
      return;
    }
    
    // Save the key temporarily to test
    await chrome.storage.sync.set({ openaiApiKey: apiKey });
    
    // Show loading state
    testConnectionBtn.textContent = '🔄 Testing...';
    testConnectionBtn.disabled = true;
    
    try {
      const response = await chrome.runtime.sendMessage({ action: 'testAIConnection' });
      
      if (response.success) {
        showConnectionStatus('✅ ' + response.message, 'success');
        loadAISettings();
      } else {
        showConnectionStatus('❌ ' + response.error, 'error');
      }
    } catch (error) {
      showConnectionStatus('❌ Connection test failed: ' + error.message, 'error');
    } finally {
      testConnectionBtn.textContent = '🔌 Test Connection';
      testConnectionBtn.disabled = false;
    }
  });

  // Show connection status message
  const showConnectionStatus = (message, type) => {
    connectionStatus.textContent = message;
    connectionStatus.className = `connection-status ${type}`;
    connectionStatus.style.display = 'block';
    
    setTimeout(() => {
      connectionStatus.style.display = 'none';
    }, 5000);
  };

  // AI enabled toggle
  aiEnabledToggle.addEventListener('change', async () => {
    const aiEnabled = aiEnabledToggle.checked;
    await chrome.storage.sync.set({ aiEnabled });
    
    // Notify content script
    const tab = await getCurrentTab();
    chrome.tabs.sendMessage(tab.id, { action: 'reloadAI' }, () => {
      if (chrome.runtime.lastError) {
        // Ignore error if content script not loaded
      }
    });
  });

  // Initial load
  loadStatus();
  loadAISettings();
  
  // Refresh status every 2 seconds when active
  setInterval(() => {
    if (toggleCrux.checked) {
      loadStatus();
    }
  }, 2000);
});

