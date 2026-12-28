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
}
`;

export default responsive;
