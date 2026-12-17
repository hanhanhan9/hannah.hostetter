(() => {
  const page = document.querySelector('.automation-page');
  if (!page) return;

  // The original content remains readable with or without JavaScript.
  // When available, these controls reveal one comparison or agent at a time.
  function makeSelector(controlSelector, buttonAttribute, panelAttribute) {
    const controls = page.querySelector(controlSelector);
    if (!controls) return;
    const buttons = Array.from(controls.querySelectorAll(`button[data-${buttonAttribute}]`));
    const panels = Array.from(page.querySelectorAll(`[data-${panelAttribute}]`));

    function select(value) {
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', String(button.getAttribute(`data-${buttonAttribute}`) === value));
      });
      panels.forEach(panel => {
        panel.hidden = panel.getAttribute(`data-${panelAttribute}`) !== value;
      });
    }

    buttons.forEach(button => {
      button.addEventListener('click', () => select(button.getAttribute(`data-${buttonAttribute}`)));
    });
    const initialButton = buttons.find(button => button.getAttribute('aria-pressed') === 'true') || buttons[0];
    if (initialButton) {
      select(initialButton.getAttribute(`data-${buttonAttribute}`));
      controls.hidden = false;
    }
  }

  makeSelector('[data-metric-controls]', 'metric', 'chart-panel');
  makeSelector('[data-agent-controls]', 'agent', 'agent-panel');
})();
