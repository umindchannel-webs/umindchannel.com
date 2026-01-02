class UAboutPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <u-parallax-section class="section snap about-page-parallax" aria-label="About UMind">
        <div class="container parallax-inner">
          <div class="parallax-copy">
            <sl-badge variant="primary">About</sl-badge>
            <h1 style="margin:.5rem 0 0;">About UMind</h1>
            <p class="muted" style="margin:.75rem 0 0; max-width: 80ch;">
              We’re a small indie studio based in Atlanta, GA (USA) — building puzzle-first stories, games, and a creator ecosystem.
            </p>

            <div class="grid-3" style="margin-top:1rem;">
              <sl-card>
                <strong slot="header">Writer</strong>
                <div class="muted">Narrative cases, characters, and worlds that feel like mysteries.</div>
              </sl-card>
              <sl-card>
                <strong slot="header">Games</strong>
                <div class="muted">Playable detective experiences designed around clarity and twists.</div>
              </sl-card>
              <sl-card>
                <strong slot="header">Puzzles</strong>
                <div class="muted">Logic-first design: setup → misdirection → “aha!”.</div>
              </sl-card>
            </div>
          </div>

          <div class="parallax-layers" aria-hidden="true">
            <img class="layer layer-back" src="/images/svg/explorer-stars.svg" alt="" />
            <img class="layer layer-mid" src="/images/svg/explained-grid.svg" alt="" />
            <img class="layer layer-front" src="/images/svg/tricked-sparkles.svg" alt="" />
          </div>
        </div>
      </u-parallax-section>

      <section class="section snap">
        <div class="container stack">
          <sl-card>
            <strong slot="header">Timeline</strong>
            <div class="timeline" role="list">
              <div class="timeline-item" role="listitem">
                <div class="timeline-mark" aria-hidden="true">
                  <svg class="timeline-ring" viewBox="0 0 64 64" width="56" height="56">
                    <circle class="timeline-ring-base" cx="32" cy="32" r="22" />
                    <circle class="timeline-ring-pulse" cx="32" cy="32" r="22" />
                  </svg>
                  <div class="timeline-year">2023</div>
                </div>
                <div class="timeline-body">
                  <div class="timeline-title">Three founders</div>
                  <div class="muted">We teamed up to build a studio around mystery, logic, and story-driven puzzles.</div>
                </div>
              </div>
                <div class="timeline-item" role="listitem">
                <div class="timeline-mark" aria-hidden="true">
                  <svg class="timeline-ring" viewBox="0 0 64 64" width="56" height="56">
                  <circle class="timeline-ring-base" cx="32" cy="32" r="22" />
                  <circle class="timeline-ring-pulse" cx="32" cy="32" r="22" />
                  </svg>
                  <div class="timeline-year">2023</div>
                </div>
                <div class="timeline-body">
                  <div class="timeline-title">Indie studio</div>
                  <div
                  role="img"
                  aria-label="UMind indie studio"
                  style="
                    margin-top: .75rem;
                    min-height: 540px;
                    border-radius: var(--sl-border-radius-medium);
                    background: url('/images/about/indie-studio.jpg') center / cover no-repeat;
                  "
                  ></div>
                  <div class="muted">We launched UMind as an indie studio focused on puzzle-first stories and games.</div>
                </div>
                </div>
              <div class="timeline-item" role="listitem">
                <div class="timeline-mark" aria-hidden="true">
                  <svg class="timeline-ring" viewBox="0 0 64 64" width="56" height="56">
                    <circle class="timeline-ring-base" cx="32" cy="32" r="22" />
                    <circle class="timeline-ring-pulse" cx="32" cy="32" r="22" />
                  </svg>
                  <div class="timeline-year">2023–24</div>
                </div>
                <div class="timeline-body">
                  <div class="timeline-title">Detective games & stories</div>
                  <div class="muted">We wrote and prototyped many detective-style games and narrative cases while refining our visual style and production workflow.</div>
                </div>
              </div>

              <div class="timeline-item" role="listitem">
                <div class="timeline-mark" aria-hidden="true">
                  <svg class="timeline-ring" viewBox="0 0 64 64" width="56" height="56">
                    <circle class="timeline-ring-base" cx="32" cy="32" r="22" />
                    <circle class="timeline-ring-pulse" cx="32" cy="32" r="22" />
                  </svg>
                  <div class="timeline-year">2024–25</div>
                </div>
                <div class="timeline-body">
                  <div class="timeline-title">Community</div>
                  <div class="muted">We built up a community around recurring series, playable mysteries, and “aha!” moments.</div>
                </div>
              </div>

              <div class="timeline-item" role="listitem">
                <div class="timeline-mark" aria-hidden="true">
                  <svg class="timeline-ring" viewBox="0 0 64 64" width="56" height="56">
                    <circle class="timeline-ring-base" cx="32" cy="32" r="22" />
                    <circle class="timeline-ring-pulse" cx="32" cy="32" r="22" />
                  </svg>
                  <div class="timeline-year">Now</div>
                </div>
                <div class="timeline-body">
                  <div class="timeline-title">YouTube channel & ecosystem</div>
                  <div class="muted">We’re expanding into a full content ecosystem — videos, short-form, and apps — designed to grow audiences across platforms.</div>
                </div>
              </div>
            </div>
          </sl-card>

          <sl-card>
            <strong slot="header">Location</strong>
            <div class="muted">Atlanta, GA, USA</div>
          </sl-card>
        </div>
      </section>
    `;
  }
}

customElements.define('u-about-page', UAboutPage);
