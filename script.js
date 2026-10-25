document.addEventListener('DOMContentLoaded', () => {
    const noteArea = document.getElementById('note-area');
    const themeToggle = document.getElementById('theme-toggle');
    const clearBtn = document.getElementById('clear-note');
    const fontSizeInput = document.getElementById('font-size');
    const body = document.body;

    // Load saved settings from chrome.storage.local
    const loadSettings = () => {
        chrome.storage.local.get(['note-content', 'font-size', 'theme'], (result) => {
            // Note content
            if (result['note-content']) {
                noteArea.value = result['note-content'];
            }

            // Font size
            if (result['font-size']) {
                fontSizeInput.value = result['font-size'];
                noteArea.style.fontSize = `${result['font-size']}px`;
            } else {
                noteArea.style.fontSize = `${fontSizeInput.value}px`;
            }

            // Theme
            if (result['theme']) {
                body.setAttribute('data-theme', result['theme']);
            } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                body.setAttribute('data-theme', 'dark');
            }
        });
    };

    // Save note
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

    // Auto-save on input
    noteArea.addEventListener('input', saveNote);

    // Initial Load
    loadSettings();
});

