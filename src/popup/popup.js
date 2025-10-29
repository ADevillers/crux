// 🕸️ Crux Popup Logic

document.addEventListener('DOMContentLoaded', () => {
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

  // Initial load
  loadStatus();
  
  // Refresh status every 2 seconds when active
  setInterval(() => {
    if (toggleCrux.checked) {
      loadStatus();
    }
  }, 2000);
});

