class UNetworkPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /*html*/ `
      <u-network-section></u-network-section>

      <section class="section snap">
        <div class="container stack">
          <h1 style="margin:0;">Ecosystem</h1>
          <p class="muted" style="margin:0; max-width: 85ch;">
            UMind is designed to expand audience across long-form, short-form, and community touchpoints.
            Each platform plays a role: discovery, retention, and distribution.
          </p>

          <sl-card>
            <strong slot="header">Social Platforms</strong>
            <div class="platform-grid" role="list">
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/youtube.svg" alt="YouTube" />
                <div>
                  <div class="platform-name">YouTube</div>
                  <div class="muted">Long-form series, storytelling, and deep dives.</div>
                </div>
              </div>
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/tiktok.svg" alt="TikTok" />
                <div>
                  <div class="platform-name">TikTok</div>
                  <div class="muted">Short clips for discovery and fast iteration.</div>
                </div>
              </div>
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/instagram.svg" alt="Instagram" />
                <div>
                  <div class="platform-name">Instagram</div>
                  <div class="muted">Reels, stories, and community updates.</div>
                </div>
              </div>
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/facebook.svg" alt="Facebook" />
                <div>
                  <div class="platform-name">Facebook</div>
                  <div class="muted">Community distribution and shareable posts.</div>
                </div>
              </div>
            </div>
          </sl-card>

          <sl-card>
            <strong slot="header">App Markets</strong>
            <div class="platform-grid" role="list">
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/google-play.svg" alt="Google Play" />
                <div>
                  <div class="platform-name">Play Store</div>
                  <div class="muted">Android releases and ongoing updates.</div>
                </div>
              </div>
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/apple.svg" alt="Apple App Store" />
                <div>
                  <div class="platform-name">Apple Store</div>
                  <div class="muted">iOS releases with premium polish.</div>
                </div>
              </div>
              <div class="platform-item" role="listitem">
                <img class="platform-icon" src="/images/app-icons/steam.svg" alt="Steam" />
                <div>
                  <div class="platform-name">Steam</div>
                  <div class="muted">PC releases for deeper, longer-form gameplay.</div>
                </div>
              </div>
            </div>
          </sl-card>
        </div>
      </section>
    `;
  }
}

customElements.define('u-network-page', UNetworkPage);
