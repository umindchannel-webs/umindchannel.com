class UContactPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <section class="section">
        <div class="container stack">
          <h1 style="margin:0;">Contact</h1>
          <p class="muted" style="margin:0; max-width: 75ch;">
            Tell us what you're building. We'll reply within 1–2 business days.
          </p>

          <u-contact email="umindchannel@gmail.com"></u-contact>
        </div>
      </section>
    `;
  }
}

customElements.define('u-contact-page', UContactPage);
