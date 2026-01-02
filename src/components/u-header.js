function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

class UHeader extends HTMLElement {
  connectedCallback() {
    const youtube = this.getAttribute('youtube') ?? 'https://www.youtube.com/@UMind-Puzzles';
    const email = this.getAttribute('email') ?? 'umindchannel@gmail.com';

    const currentPath = window.location.pathname;
    const isContact = currentPath.includes('/contact');

    this.innerHTML = /*html*/ `
      <header class="nav">
        <div class="container nav-inner">
          <a class="brand" href="/" aria-label="UMind Channel">
            <img class="header-logo" src="/brand/umind-logo.png" alt="" aria-hidden="true" />
            <span>UMind Channel</span>
          </a>
          <nav class="nav-links" aria-label="Primary">
            <a href="/about/">About</a>
            <a href="/network/">Network</a>
            <a href="/contact/" ${isContact ? 'aria-current="page"' : ''}>Contact</a>
            <a href="mailto:${escapeHtml(email)}">Email</a>
            <a href="${escapeHtml(youtube)}" target="_blank" rel="noreferrer">YouTube</a>
          </nav>
        </div>
      </header>
    `;
  }
}

customElements.define('u-header', UHeader);
