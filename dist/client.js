/* dsh-moonrise browser half.
 * Format contract: a client bundle registers one factory with the loader —
 * `window.__ModuleLoader__.load({ id, factory })` — and the factory returns
 * the plugin exports ({ name, inject, apply }). The `require` argument
 * resolves platform modules from the loader's module table.
 */
window.__ModuleLoader__.load({
  id: 'dsh-moonrise',
  factory: (require) => {
    const module = { exports: {} }

    const tokens = {
      // Surfaces
      '--dsw-alias-bg-base': '#0d1017',
      '--dsw-alias-bg-layer-1': '#121722',
      '--dsw-alias-bg-layer-2': '#171e2c',
      '--dsw-alias-bg-layer-3': '#1d2637',
      '--dsw-alias-bg-overlay': '#141a26',
      '--dsw-alias-bg-mask-1': 'rgba(3, 6, 12, 0.55)',
      '--dsw-alias-bg-mask-2': 'rgba(3, 6, 12, 0.70)',
      '--dsw-alias-bg-mask-3': 'rgba(3, 6, 12, 0.85)',
      '--dsw-alias-bg-mask-drop': 'rgba(3, 6, 12, 0.60)',
      '--dsw-alias-bg-mask-photo': 'rgba(3, 6, 12, 0.50)',
      '--dsw-alias-bg-skeleton': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-bg-module-platform': '#11161f',
      '--dsw-alias-bg-multi-select': 'rgba(240, 183, 95, 0.14)',
      // Borders
      '--dsw-alias-border-l1': 'rgba(255, 255, 255, 0.08)',
      '--dsw-alias-border-l2': 'rgba(255, 255, 255, 0.14)',
      '--dsw-alias-border-l3': 'rgba(255, 255, 255, 0.22)',
      '--dsw-alias-border-l4': 'rgba(255, 255, 255, 0.30)',
      '--dsw-alias-border-inverted': 'rgba(13, 16, 23, 0.85)',
      '--dsw-alias-border-inverted2': 'rgba(13, 16, 23, 0.65)',
      // Brand — rising moon amber
      '--dsw-alias-brand-primary': '#f0b75f',
      '--dsw-alias-brand-primary-invert': '#241704',
      '--dsw-alias-brand-text': '#f6c67d',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#f0b75f',
      // Labels
      '--dsw-alias-label-primary': '#edf0f6',
      '--dsw-alias-label-primary-bluish': '#dde4f0',
      '--dsw-alias-label-primary-dimmed': '#c6cede',
      '--dsw-alias-label-primary-foreground': '#241704',
      '--dsw-alias-label-primary-inverted': '#241704',
      '--dsw-alias-label-secondary': '#a6b0c3',
      '--dsw-alias-label-tertiary': '#76809a',
      '--dsw-alias-label-caption': '#8893aa',
      '--dsw-alias-label-dimmed': '#59627a',
      // States
      '--dsw-alias-state-error-primary': '#f06a6a',
      '--dsw-alias-state-error-secondary': 'rgba(240, 106, 106, 0.16)',
      '--dsw-alias-state-success-primary': '#79d39a',
      '--dsw-alias-state-success-secondary': 'rgba(121, 211, 154, 0.16)',
      '--dsw-alias-state-success-tertiary': '#2c5540',
      '--dsw-alias-state-warn-primary': '#e8b45e',
      '--dsw-alias-state-warn-secondary': 'rgba(232, 180, 94, 0.16)',
      '--dsw-alias-state-warn-tertiary': '#5a4526',
      '--dsw-alias-state-warn-label': '#f2c877',
      '--dsw-alias-state-business-primary': '#6ea8e0',
      '--dsw-alias-state-business-tertiary': '#24405f',
      // Buttons & interactions
      '--dsw-alias-button-primary-fill': '#f0b75f',
      '--dsw-alias-button-primary-hover': '#f4c67d',
      '--dsw-alias-button-primary-dimmed': 'rgba(240, 183, 95, 0.14)',
      '--dsw-alias-button-contrast-fill': '#241704',
      '--dsw-alias-button-elevated-fill': '#1b2231',
      '--dsw-alias-button-floating-fill': '#1b2231',
      '--dsw-alias-button-floating-hover': '#222b3e',
      '--dsw-alias-button-tool-bar-fill': '#161c29',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(255, 255, 255, 0)',
      '--dsw-alias-button-tool-bar-hover': '#232c40',
      '--dsw-alias-interactive-bg-hover': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-interactive-bg-active': 'rgba(255, 255, 255, 0.10)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(240, 183, 95, 0.14)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(240, 106, 106, 0.14)',
      '--dsw-alias-interactive-bg-hover-solid': '#2a3449',
      // Sidebar
      '--dsw-alias-specific-sidebar-fill': '#0f141d',
      // Overlays
      '--dsw-alias-toast-bg': '#1b2231',
      '--dsw-alias-tooltip-bg': '#1b2231',
      // Markdown
      '--dsw-alias-markdown-code-block': '#141a26',
      '--dsw-alias-markdown-code-block-banner': '#171e2c',
      '--dsw-alias-markdown-inline-code': 'rgba(240, 183, 95, 0.16)',
      '--dsw-alias-markdown-tag': 'rgba(110, 168, 224, 0.18)',
      '--dsw-alias-markdown-placeholder': '#59627a',
      '--dsw-alias-markdown-citation': '#121722',
      // Scrollbars
      '--dsw-alias-scrollbar-bg-l1': 'rgba(255, 255, 255, 0.10)',
      '--dsw-alias-scrollbar-bg-l2': 'rgba(255, 255, 255, 0.14)',
      '--dsw-alias-scrollbar-hover-l1': 'rgba(255, 255, 255, 0.22)',
      '--dsw-alias-scrollbar-hover-l2': 'rgba(255, 255, 255, 0.28)',
    }

    module.exports = {
      name: 'dsh-moonrise',
      inject: ['theme'],
      apply(ctx) {
        ctx.theme.register({
          id: 'moonrise',
          colorScheme: 'dark',
          tokens,
        })
        console.log('[dsh-moonrise] registered:', ctx.theme.getTheme().themes.map(t => t.id).join(', '))
        // Dev aid: ?theme=moonrise auto-selects this theme so the token layer
        // can be inspected without a market/theme-picker UI installed. The
        // async settings-scope adoption can overwrite the in-process
        // preference shortly after boot, so re-assert it a few times.
        if (typeof location !== 'undefined' && location.search.includes('theme=moonrise')) {
          const applyMoonrise = () => ctx.theme.setTheme('moonrise')
          applyMoonrise()
          setTimeout(applyMoonrise, 500)
          setTimeout(applyMoonrise, 2000)
        }
      },
    }

    return module.exports
  },
})
