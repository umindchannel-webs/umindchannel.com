class UParallaxSection extends HTMLElement {
  #raf = 0;

  connectedCallback() {
    this.classList.add('parallax');

    const onScroll = () => {
      if (this.#raf) return;
      this.#raf = window.requestAnimationFrame(() => {
        this.#raf = 0;

        const rect = this.getBoundingClientRect();
        const viewH = window.innerHeight || 1;

        // 0 when centered, -1 above, +1 below.
        const centerY = rect.top + rect.height / 2;
        const raw = (centerY - viewH / 2) / (viewH / 2);
        const t = Math.max(-1, Math.min(1, raw));
        const abs = Math.abs(t);
        const focus = 1 - abs;

        this.style.setProperty('--parallax-t', String(t));
        this.style.setProperty('--parallax-abs', String(abs));
        this.style.setProperty('--parallax-focus', String(focus));
      });
    };

    this._onScroll = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this._onScroll);
    window.removeEventListener('resize', this._onScroll);
    if (this.#raf) window.cancelAnimationFrame(this.#raf);
  }
}

customElements.define('u-parallax-section', UParallaxSection);
