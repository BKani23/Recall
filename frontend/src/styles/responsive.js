const responsive = `
.mobile-bar,
.backdrop {
  display: none;
}

@media (max-width: 900px) {
  .recall-app {
    display: flex !important;
    flex-direction: column !important;
    width: 100% !important;
    height: 100dvh !important;
    overflow: hidden;
  }

  .mobile-bar {
    display: flex;
    flex-shrink: 0;
    padding: 8px 12px;
    background: var(--white);
    border-bottom: 1px solid var(--border);
  }

  .mobile-bar button {
    min-height: 40px;
    padding: 0 12px;
    background: transparent;
    border: 0;
    color: var(--text-primary);
    font-size: 16px;
    cursor: pointer;
  }

  /* Sidebar becomes a slide-out menu */
  .recall-app .sidebar {
    position: fixed !important;
    top: 0;
    bottom: 0;
    left: 0;
    width: min(280px, 85vw) !important;
    overflow-y: auto;
    z-index: 900;
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 0.25s ease, visibility 0.25s;
  }

  .recall-app.menu-open .sidebar {
    transform: translateX(0);
    visibility: visible;
  }

  .recall-app.menu-open .backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 800;
  }

  /* Note list and editor take the full width */
  .recall-app .sidebar + *,
  .recall-app .editor-panel {
    flex: 1 !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    min-height: 0;
    overflow-y: auto;
  }

  .recall-app.note-open .sidebar + * {
    display: none !important;
  }

  .recall-app.note-open .editor-panel {
    display: flex !important;
    flex-direction: column;
  }
  /* Keep the Save button on screen: only the note content scrolls */
  .recall-app.note-open .editor-panel {
    height: auto !important;
    overflow: hidden;
  }

  .recall-app .editor-content {
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
  }

  .recall-app .editor-footer {
    flex-shrink: 0;
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  }
  /* Fit both panels to the visible screen and force the footers to show */
  .recall-app .sidebar {
    height: 100dvh !important;
    max-height: 100dvh !important;
    display: flex !important;
    flex-direction: column;
    overflow-y: auto !important;
  }

  .recall-app .sidebar > * {
    flex-shrink: 0;
  }

  .recall-app .sidebar-footer {
    display: block !important;
    margin-top: auto;
    padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }

  .recall-app .dark-mode-row {
    display: flex !important;
  }

  .recall-app.note-open .editor-panel {
    max-height: calc(100dvh - 57px) !important;
  }

  .recall-app .editor-footer {
    display: flex !important;
  }
}
`;

export default responsive;