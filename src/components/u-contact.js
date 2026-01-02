class UContact extends HTMLElement {
  connectedCallback() {
    const email = this.getAttribute('email') ?? 'umindchannel@gmail.com';

    this.innerHTML = /*html*/ `
      <sl-alert variant="success" open style="display:none;" id="success">
        <sl-icon slot="icon" name="check2-circle"></sl-icon>
        Message ready — we'll take it from here.
      </sl-alert>

      <form class="stack" style="max-width: 720px;" id="form">
        <sl-input name="name" label="Name" autocomplete="name" required></sl-input>
        <sl-input name="email" label="Email" type="email" autocomplete="email" required></sl-input>
        <sl-input name="topic" label="Topic" placeholder="Creator, brand partnership, general" required></sl-input>
        <sl-textarea name="message" label="Message" rows="6" required></sl-textarea>

        <div style="display:flex; gap:.75rem; flex-wrap:wrap; align-items:center;">
          <sl-button type="submit" variant="primary">Send</sl-button>
          <a class="muted" href="mailto:${email}">Or email: ${email}</a>
        </div>
      </form>
    `;

    const form = this.querySelector('#form');
    const success = this.querySelector('#success');

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();

      // No backend in this static site.
      // Provide a friendly confirmation and open a mailto draft.
      if (success instanceof HTMLElement) success.style.display = 'block';

      const data = new FormData(form);
      const name = String(data.get('name') ?? '');
      const fromEmail = String(data.get('email') ?? '');
      const topic = String(data.get('topic') ?? '');
      const message = String(data.get('message') ?? '');

      const subject = encodeURIComponent(`[UMind Channel] ${topic}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${fromEmail}\n\n${message}`
      );

      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

      form.reset();
    });
  }
}

customElements.define('u-contact', UContact);
