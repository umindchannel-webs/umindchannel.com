class UHome extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <section class="hero snap" data-hero>
        <div class="container stack hero-content" style="gap: 1.25rem;">
          <div class="hero-logos" aria-label="Brand logos">
            <img class="hero-logo" src="/brand/umind-logo.png" alt="UMind Channel logo" />
            <img class="hero-logo" src="/brand/mindpuzzles-Logo_01.jpg" alt="UMind Puzzles logo" />
          </div>

          <div class="stack" style="gap: .75rem;">
            <h1>Ideas that stick. Stories that grow.</h1>
            <p class="muted">
              UMind Channel is a YouTube channel network for puzzle lovers and curious minds — built around strong series, clean storytelling, and audience-first growth.
            </p>
          </div>

          <div style="display:flex; gap:.75rem; flex-wrap:wrap;">
            <sl-button variant="primary" size="large" href="https://www.youtube.com/@UMind-Puzzles" target="_blank" rel="noreferrer">
              Watch on YouTube
            </sl-button>
            <sl-button variant="default" size="large" href="/contact/">
              Contact
            </sl-button>
          </div>
        </div>
      </section>

      <section id="about" class="section snap">
        <div class="container stack">
          <h2 style="margin:0;">About UMind</h2>
          <p class="muted" style="margin:0; max-width:75ch;">
            We partner with creators to develop consistent formats, sharpen storytelling, and scale production — without losing authenticity.
          </p>

          <div class="grid-3">
            <sl-card>
              <strong slot="header">Strategy</strong>
              <div class="muted">Content pillars, series planning, and channel positioning.</div>
            </sl-card>
            <sl-card>
              <strong slot="header">Production</strong>
              <div class="muted">Editing support, packaging, and publishing workflows.</div>
            </sl-card>
            <sl-card>
              <strong slot="header">Growth</strong>
              <div class="muted">Thumbnail/title iteration and audience feedback loops.</div>
            </sl-card>
          </div>
        </div>
      </section>

      <u-parallax-section class="section explorer snap" aria-label="Explorer">
        <div class="container parallax-inner">
          <div class="parallax-copy">
            <sl-badge variant="primary">Explorer</sl-badge>
            <h2 style="margin: .5rem 0 0;">Explorer</h2>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Space-scale curiosity: universes, worlds, and the ideas that connect them.
            </p>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Deep dives into “how it works” — from mind-bending facts to puzzle-like mysteries that make the cosmos feel close.
            </p>

            <div style="margin-top: 1rem;">
              <sl-button variant="warning" size="medium" href="https://www.youtube.com/@UMind-Puzzles" target="_blank" rel="noreferrer">More…</sl-button>
            </div>
          </div>

          <div class="parallax-layers" aria-hidden="true">
            <img class="layer layer-far" src="/images/explorer/mind-explorer-02.png" alt="" />
            <img class="layer layer-back layer-blend" src="/images/svg/explorer-stars.svg" alt="" />
            <img class="layer layer-mid" src="/images/svg/explorer-planets.svg" alt="" />
            <img class="layer layer-front" src="/images/svg/explorer-ship.svg" alt="" />
          </div>
        </div>
      </u-parallax-section>

      <u-parallax-section class="section tricked snap" aria-label="Tricked">
        <div class="container parallax-inner">
          <div class="parallax-copy">
            <sl-badge variant="success">Tricked</sl-badge>
            <h2 style="margin: .5rem 0 0;">Tricked</h2>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Sleights, puzzles, and misdirection — the kind that makes you rewind.
            </p>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Card illusions, surprising reveals, and "wait… how?!" moments — designed for maximum replay value.
            </p>

            <div style="margin-top: 1rem;">
              <sl-button variant="warning" size="medium" href="https://www.youtube.com/@UMind-Puzzles" target="_blank" rel="noreferrer">More…</sl-button>
            </div>
          </div>

          <div class="parallax-layers" aria-hidden="true">
            <img class="layer layer-far" src="/images/tricked/tricked-hero-01.png" alt="" />
            <img class="layer layer-back layer-blend" src="/images/svg/tricked-sparkles.svg" alt="" />
            <img class="layer layer-mid" src="/images/svg/tricked-cards.svg" alt="" />
            <img class="layer layer-front" src="/images/svg/tricked-hands.svg" alt="" />
          </div>
        </div>
      </u-parallax-section>

      <u-parallax-section class="section explained snap" aria-label="Explained">
        <div class="container parallax-inner">
          <div class="parallax-copy">
            <sl-badge variant="warning">Explained</sl-badge>
            <h2 style="margin: .5rem 0 0;">Explained</h2>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Math, patterns, and diagrams — made clear and memorable.
            </p>
            <p class="muted" style="margin: .5rem 0 0; max-width: 70ch;">
              Visual explanations with a “main character” in the center — connecting numbers, shapes, and intuition.
            </p>

            <div style="margin-top: 1rem;">
              <sl-button variant="warning" size="medium" href="https://www.youtube.com/@UMind-Puzzles" target="_blank" rel="noreferrer">More…</sl-button>
            </div>
          </div>

          <div class="parallax-layers" aria-hidden="true">
            <img class="layer layer-far" src="/images/explained/explained-02.png" alt="" />
            <img class="layer layer-back layer-blend" src="/images/svg/explained-grid.svg" alt="" />
            <img class="layer layer-mid" src="/images/svg/explained-numbers.svg" alt="" />
            <img class="layer layer-front" src="/images/svg/explained-character.svg" alt="" />
          </div>
        </div>
      </u-parallax-section>

      <section id="network" class="section snap">
        <div class="container stack">
          <h2 style="margin:0;">The network</h2>
          <p class="muted" style="margin:0; max-width:75ch;">
            A home for channels across learning, self-improvement, and thoughtful entertainment.
          </p>

          <div class="grid-3">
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
      </section>
    `;
  }
}

customElements.define('u-home', UHome);
