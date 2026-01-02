const DEFAULT_LINKS = {
  youtube: 'https://www.youtube.com/@UMind-Puzzles',
  email: 'umindchannel@gmail.com'
};

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

class USite extends HTMLElement {
  connectedCallback() {
    const content = document.createDocumentFragment();
    while (this.firstChild) content.append(this.firstChild);

    const youtube = this.getAttribute('youtube') ?? DEFAULT_LINKS.youtube;
    const email = this.getAttribute('email') ?? DEFAULT_LINKS.email;

    const currentPath = window.location.pathname;
    const isContact = currentPath.includes('/contact');

    this.innerHTML = /*html*/ `
      <header class="nav">
        <div class="container nav-inner">
          <a class="brand" href="/" aria-label="UMind Channel">
            <sl-icon name="lightbulb" aria-hidden="true"></sl-icon>
            <span>UMind Channel</span>
          </a>
          <nav class="nav-links" aria-label="Primary">
            <a href="/#about">About</a>
            <a href="/#network">Network</a>
            <a href="/contact/" ${isContact ? 'aria-current="page"' : ''}>Contact</a>
            <a href="mailto:${escapeHtml(email)}">Email</a>
            <a href="${escapeHtml(youtube)}" target="_blank" rel="noreferrer">YouTube</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <!-- content injected by u-site -->
      </main>

      <footer class="section" style="padding:2rem 0;">
        <div class="container" style="display:flex; gap:1rem; justify-content:space-between; flex-wrap:wrap;">
          <div class="muted">© ${new Date().getFullYear()} UMind Channel</div>
          <div class="muted">
            <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
          </div>
        </div>
      </footer>
    `;

    const main = this.querySelector('main#top');
    if (main) main.append(content);
  }
}

customElements.define('u-site', USite);
