# Chrome Web Store Metadata — Note Tab

> Store listing reference for Note Tab.

---

## 1. Store Listing Metadata

| Field | Value |
|---|---|
| **Title** | Note Tab — Minimal Note Taking |
| **Short Description** | Quick, distraction-free notes right in your browser popup or full tab with instant auto-save. |
| **Category** | Productivity |
| **Language** | English |
| **Version** | 1.1.0 |

---

## 2. Detailed Description

```markdown
Note Tab is a lightweight, minimalist note-taking extension designed to help you jot down quick thoughts, code snippets, to-do lists, and reminders without leaving your browsing workflow.

Key Features:
- ⚡ Instant Auto-Save: Never lose a thought. Every keystroke is saved immediately to your local browser storage.
- 🌓 Dark & Light Modes: Effortlessly switch themes to match your work environment.
- 🔤 Adjustable Font Size: Change the note editor font size with an interactive slider.
- ↗️ Full Page View: Open your notes in a dedicated full tab when you need more room to write.
- 🔒 100% Private: All notes are stored entirely on your computer. No analytics, no tracking, and no external servers.
```

---

## 3. Permissions Justification

| Permission | Justification |
|---|---|
| `storage` | Required to store the user's note text, font size setting, and dark/light theme preference locally in the browser (`chrome.storage.local`). |

---

## 4. Privacy & Data Use

- **Data Collection:** None. The extension does not collect, track, or transmit any user data.
- **External Network Calls:** Zero network requests are made.
- **Data Retention:** Notes remain stored locally inside the user's browser storage until deleted by the user or when the extension is uninstalled.

---

## 5. Version History

### v1.1.0 (Initial Release)
- Minimalist note editor in popup.
- Option to open in dedicated tab.
- Dark / Light theme toggle.
- Dynamic font sizing.
- Automated versioning pipeline.
