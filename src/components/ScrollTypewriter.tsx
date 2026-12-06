import { useEffect } from 'react';
import './ScrollTypewriter.css';

const TEXT_SELECTOR = 'p, li';
const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [contenteditable="true"]';

export function ScrollTypewriter() {
  useEffect(() => {
    const root = document.querySelector('main');
    if (!root) return undefined;

    const observedElements = new WeakSet<Element>();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let typewriterObserver: IntersectionObserver | null = null;

    const revealText = (element: Element) => {
      if (
        element.hasAttribute('data-scroll-typewriter')
        || element.querySelector(`${TEXT_SELECTOR}, ${INTERACTIVE_SELECTOR}`)
      ) {
        return;
      }

      const text = element.textContent?.trim();
      if (!text) return;
      element.setAttribute('data-scroll-typewriter', '');
      if (reduceMotion) return;

      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.textContent?.trim()) textNodes.push(node);
      }

      textNodes.forEach((node) => {
        const fragment = document.createDocumentFragment();
        Array.from(node.textContent ?? '').forEach((character, index) => {
          const letter = document.createElement('span');
          letter.className = 'scroll-typewriter-char';
          letter.textContent = character;
          letter.style.setProperty(
            '--scroll-typewriter-delay',
            `${Math.min(index * 7, 700)}ms`,
          );
          fragment.appendChild(letter);
        });
        node.replaceWith(fragment);
      });

      element.classList.add('is-typing');
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          observedElements.delete(entry.target);
          revealText(entry.target);
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      typewriterObserver = observer;
    }

    const observeText = (element: Element) => {
      if (
        element.hasAttribute('data-scroll-typewriter')
        || observedElements.has(element)
        || element.querySelector(`${TEXT_SELECTOR}, ${INTERACTIVE_SELECTOR}`)
      ) {
        return;
      }

      if (typewriterObserver) {
        observedElements.add(element);
        typewriterObserver.observe(element);
      } else revealText(element);
    };

    const scan = (node: Node) => {
      if (!(node instanceof Element) || node.closest('[data-scroll-typewriter]')) return;
      if (node.matches(TEXT_SELECTOR)) observeText(node);
      node.querySelectorAll(TEXT_SELECTOR).forEach(observeText);
    };

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(scan));
    });
    mutationObserver.observe(root, { childList: true, subtree: true });
    scan(root);

    return () => {
      mutationObserver.disconnect();
      typewriterObserver?.disconnect();
    };
  }, []);

  return null;
}
