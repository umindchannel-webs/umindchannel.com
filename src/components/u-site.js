const DEFAULT_LINKS = {
  youtube: 'https://www.youtube.com/@UMind-Puzzles',
  facebook: 'https://www.facebook.com/umindchannel',
  email: 'umindchannel@gmail.com'
};

class USite extends HTMLElement {
  connectedCallback() {
    const content = document.createDocumentFragment();
    while (this.firstChild) content.append(this.firstChild);

    const youtube = this.getAttribute('youtube') ?? DEFAULT_LINKS.youtube;
    const facebook = this.getAttribute('facebook') ?? DEFAULT_LINKS.facebook;
    const email = this.getAttribute('email') ?? DEFAULT_LINKS.email;

    this.innerHTML = /*html*/ `
      <u-header youtube="${youtube}" email="${email}"></u-header>

      <main id="top">
        <!-- content injected by u-site -->
      </main>

      <u-footer youtube="${youtube}" facebook="${facebook}" email="${email}"></u-footer>
    `;

    const main = this.querySelector('main#top');
    if (main) main.append(content);
  }
}

customElements.define('u-site', USite);
