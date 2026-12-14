import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.46.5/dist/chat.bundle.es.js';

createChat({
  mode: 'window',
  webhookUrl: 'https://agenticflows.tokencraze.org/webhook/a34482e8-7109-4103-bb5d-422004be72f5/chat',
  loadPreviousSession: false,
  defaultLanguage: 'en',
  initialMessages: [
    'Hello! I can help you explore the JS-SEZ.',
    'Ask a question and I will point you to a playbook page.'
  ],
  i18n: {
    en: {
      title: 'JS-SEZ advisor',
      subtitle: 'A guide to setting up and operating in Johor.',
      getStarted: 'Start a conversation',
      inputPlaceholder: 'Ask about the JS-SEZ...'
    }
  }
});

const makeChatToggleAccessible = () => {
  const toggle = document.querySelector('.chat-window-toggle');
  const chatWindow = document.querySelector('.chat-window');

  if (!toggle || !chatWindow) return;

  if (!chatWindow.id) chatWindow.id = 'jssez-advisor-window';
  toggle.setAttribute('role', 'button');
  toggle.setAttribute('tabindex', '0');
  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.setAttribute('aria-controls', chatWindow.id);

  const updateExpandedState = () => {
    const isOpen = getComputedStyle(chatWindow).display !== 'none';
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', `${isOpen ? 'Close' : 'Open'} JS-SEZ advisor chat`);
  };

  updateExpandedState();
  if (toggle.dataset.accessibilityReady === 'true') return;

  toggle.dataset.accessibilityReady = 'true';
  toggle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle.click();
    }
  });

  new MutationObserver(updateExpandedState).observe(chatWindow, {
    attributes: true,
    attributeFilter: ['style']
  });
};

new MutationObserver(makeChatToggleAccessible).observe(document.documentElement, {
  childList: true,
  subtree: true
});
makeChatToggleAccessible();
