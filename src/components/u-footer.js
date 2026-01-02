function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

class UFooter extends HTMLElement {
  connectedCallback() {
    const youtube = this.getAttribute('youtube') ?? 'https://www.youtube.com/@UMind-Puzzles';
    const facebook = this.getAttribute('facebook') ?? 'https://www.facebook.com/umindchannel';
    const email = this.getAttribute('email') ?? 'umindchannel@gmail.com';

    this.innerHTML = /*html*/ `
      <footer class="snap-footer" aria-label="Site footer">
        <div class="container footer-grid">
          <div class="footer-brand stack" style="gap:.5rem;">
            <div class="brand" style="gap:.5rem;">
              <img class="footer-logo" src="/brand/umind-logo.jpg" alt="" aria-hidden="true" />
              <span>UMind Channel</span>
            </div>
            <div class="muted">A YouTube channel network for curious minds.</div>
          </div>

          <div class="footer-col">
            <div class="footer-title">Explore</div>
            <div class="footer-links">
              <a href="/about/">About</a>
              <a href="/network/">Network</a>
              <a href="/contact/">Contact</a>
            </div>
          </div>

          <div class="footer-col">
            <div class="footer-title">Contact</div>
            <div class="footer-links">
              <a href="mailto:${escapeHtml(email)}">Email: ${escapeHtml(email)}</a>
              <a class="icon-link" href="${escapeHtml(youtube)}" target="_blank" rel="noreferrer">
                <img class="social-icon" src="/images/svg/youtube.svg" alt="" aria-hidden="true" />
                <span>YouTube: @UMind-Puzzles</span>
              </a>
              <a class="icon-link" href="${escapeHtml(facebook)}" target="_blank" rel="noreferrer">
                <img class="social-icon" src="/images/svg/facebook.svg" alt="" aria-hidden="true" />
                <span>Facebook: /umindchannel</span>
              </a>
              <a href="https://umindchannel.com" target="_blank" rel="noreferrer">Website: umindchannel.com</a>
            </div>
          </div>
        </div>

        <div class="container footer-bottom">
          <div class="footer-bottom-left muted">
            <img class="footer-logo footer-logo--small" src="/brand/umind-logo.jpg" alt="" aria-hidden="true" />
            <span>© ${new Date().getFullYear()} UMind Channel. All rights reserved.</span>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('u-footer', UFooter);
