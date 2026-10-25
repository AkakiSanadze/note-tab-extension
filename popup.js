document.addEventListener('DOMContentLoaded', () => {
    const noteArea = document.getElementById('note-area');
    const themeToggle = document.getElementById('theme-toggle');
    const clearBtn = document.getElementById('clear-note');
    const fontSizeInput = document.getElementById('font-size');
    const openOptionsBtn = document.getElementById('open-options');
    const body = document.body;

    // Use chrome.storage.local for persistence across popup opens
    const loadSettings = () => {
        chrome.storage.local.get(['note-content', 'font-size', 'theme'], (result) => {
            if (result['note-content']) {
                noteArea.value = result['note-content'];
            }
            if (result['font-size']) {
                fontSizeInput.value = result['font-size'];
                noteArea.style.fontSize = `${result['font-size']}px`;
            } else {
                noteArea.style.fontSize = `${fontSizeInput.value}px`;
            }
            if (result['theme']) {
                body.setAttribute('data-theme', result['theme']);
            } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                body.setAttribute('data-theme', 'dark');
            }
        });
    };

    const saveNote = () => {
        chrome.storage.local.set({ 'note-content': noteArea.value });
    };

    // Clear note
    clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your note?')) {
            noteArea.value = '';
            saveNote();
            noteArea.focus();
        }
    });

    // Font Size Change
    fontSizeInput.addEventListener('input', (e) => {
        const size = e.target.value;
        noteArea.style.fontSize = `${size}px`;
        chrome.storage.local.set({ 'font-size': size });
    });

    // Toggle Theme
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', newTheme);
        chrome.storage.local.set({ 'theme': newTheme });
    });

    // Open Options
    openOptionsBtn.addEventListener('click', () => {
        chrome.runtime.openOptionsPage();
    });

    // Open in New Tab
    const openInTabBtn = document.getElementById('open-in-tab');
    openInTabBtn.addEventListener('click', () => {
        chrome.tabs.create({ url: chrome.runtime.getURL('newtab.html') });
        window.close(); // Close the popup
    });

    // Auto-save on input
    noteArea.addEventListener('input', saveNote);

    // Initial Load
    loadSettings();
});
