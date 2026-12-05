/** Repeatable reveals retain observers only for connected elements. */
export default defineNuxtPlugin((nuxtApp) => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bound = new Map<HTMLElement, boolean>();
  let disposed = false;
  const intersectionObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            if (disposed || motionPreference.matches) return;
            for (const entry of entries) {
              const element = entry.target as HTMLElement;
              if (!element.isConnected || !bound.has(element)) continue;
              setRevealed(element, entry.isIntersecting || element.contains(document.activeElement));
            }
          },
          {
            // Reset only after content has passed above the viewport; reveal before it reaches the bottom edge.
            rootMargin: '10% 0px -8% 0px',
            threshold: 0.12,
          },
        )
      : undefined;

  function visitScope(scope: ParentNode, visit: (element: HTMLElement) => void): void {
    if (scope instanceof HTMLElement && scope.matches('[data-reveal]')) visit(scope);
    scope.querySelectorAll<HTMLElement>('[data-reveal]').forEach(visit);
  }

  function setRevealed(element: HTMLElement, revealed: boolean): void {
    bound.set(element, revealed);
    if (element.classList.contains('is-revealed') !== revealed) element.classList.toggle('is-revealed', revealed);
  }

  function bindElement(element: HTMLElement): void {
    if (!element.isConnected || bound.has(element)) return;
    const revealed = motionPreference.matches || !intersectionObserver;
    setRevealed(element, revealed);
    element.dataset.revealBound = 'true';
    if (intersectionObserver && !motionPreference.matches) intersectionObserver.observe(element);
  }

  function unbindElement(element: HTMLElement): void {
    // DOM moves can appear as remove/add pairs in the same mutation batch.
    if (element.isConnected) return;
    intersectionObserver?.unobserve(element);
    bound.delete(element);
    delete element.dataset.revealBound;
  }

  const domObserver = new MutationObserver((mutations) => {
    if (disposed) return;
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.target instanceof HTMLElement) {
        const element = mutation.target;
        const revealed = bound.get(element);
        // Vue can replace class attributes on retained nodes without a new intersection event.
        if (revealed !== undefined) setRevealed(element, revealed);
        continue;
      }
      for (const node of mutation.removedNodes) if (node instanceof HTMLElement) visitScope(node, unbindElement);
      for (const node of mutation.addedNodes) if (node instanceof HTMLElement) visitScope(node, bindElement);
    }
  });

  function syncMotionPreference(): void {
    intersectionObserver?.disconnect();
    intersectionObserver?.takeRecords();
    for (const element of bound.keys()) {
      if (motionPreference.matches || !intersectionObserver) setRevealed(element, true);
      else intersectionObserver.observe(element);
    }
  }

  // Register directly: onNuxtReady's idle deferral can be delayed by animated backgrounds.
  const removeReadyHook = nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    if (disposed) return;
    document.documentElement.classList.add('motion-ready');
    visitScope(document, bindElement);
    domObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    motionPreference.addEventListener('change', syncMotionPreference);
  });

  function cleanup(): void {
    disposed = true;
    removeReadyHook();
    domObserver.disconnect();
    intersectionObserver?.disconnect();
    motionPreference.removeEventListener('change', syncMotionPreference);
    for (const element of bound.keys()) delete element.dataset.revealBound;
    bound.clear();
  }
  nuxtApp.vueApp.onUnmount(cleanup);
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
});
