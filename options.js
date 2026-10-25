document.addEventListener('DOMContentLoaded', () => {
    const useAsNewTabToggle = document.getElementById('useAsNewTab');
    const statusDiv = document.getElementById('status');

    // Load setting
    chrome.storage.sync.get(['useAsNewTab'], (result) => {
        useAsNewTabToggle.checked = result.useAsNewTab || false;
    });

    // Save setting
    useAsNewTabToggle.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        chrome.storage.sync.set({ useAsNewTab: enabled }, () => {
            statusDiv.classList.add('show');
            statusDiv.textContent = enabled
                ? '⚠️ To enable: manually add "chrome_url_overrides" to manifest.json and reload extension.'
                : '✅ Setting saved. Reload extension if you previously enabled new tab override.';
        });
    });
});
