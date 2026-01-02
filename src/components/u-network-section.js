class UNetworkSection extends HTMLElement {
  connectedCallback() {
    const sectionId = this.getAttribute('section-id');
    const idAttr = sectionId ? ` id="${sectionId}"` : '';

    this.innerHTML = /*html*/ `
      <u-parallax-section${idAttr} class="section snap network-parallax" aria-label="The network">
        <div class="container parallax-inner">
          <div class="parallax-copy">
            <sl-badge variant="primary">Network</sl-badge>
            <h2 style="margin:.5rem 0 0;">The network</h2>
            <p class="muted" style="margin:0.5rem 0 0; max-width:75ch;">
              A home for channels across learning, self-improvement, and thoughtful entertainment.
            </p>

            <div class="grid-3" style="margin-top:1rem;">
              <sl-card>
                <strong slot="header">Creators</strong>
                <div class="muted">Join a network that respects your voice and your audience.</div>
              </sl-card>
              <sl-card>
                <strong slot="header">Brands</strong>
                <div class="muted">Collaborate on integrations that feel native to the story.</div>
              </sl-card>
              <sl-card>
                <strong slot="header">Community</strong>
                <div class="muted">Build long-term trust through consistency and clarity.</div>
              </sl-card>
            </div>
          </div>

          <div class="parallax-layers" aria-hidden="true">
            <img class="layer layer-far" src="/images/network/umind-network-01.jpg" alt="" />
          </div>
        </div>
      </u-parallax-section>
    `;
  }
}

customElements.define('u-network-section', UNetworkSection);
