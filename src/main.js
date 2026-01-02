import './style.css';

import '@shoelace-style/shoelace/dist/themes/dark.css';
import { setBasePath } from '@shoelace-style/shoelace/dist/utilities/base-path.js';

import '@shoelace-style/shoelace/dist/components/alert/alert.js';
import '@shoelace-style/shoelace/dist/components/badge/badge.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/card/card.js';
import '@shoelace-style/shoelace/dist/components/divider/divider.js';
import '@shoelace-style/shoelace/dist/components/icon/icon.js';
import '@shoelace-style/shoelace/dist/components/input/input.js';
import '@shoelace-style/shoelace/dist/components/textarea/textarea.js';

import './components/u-site.js';
import './components/u-header.js';
import './components/u-footer.js';
import './components/u-parallax-section.js';
import './components/u-network-section.js';
import './components/u-home.js';
import './components/u-contact.js';
import './components/u-contact-page.js';
import './components/u-about-page.js';
import './components/u-network-page.js';

// Shoelace loads icons and other assets from this base path.
// The postinstall script copies them into public/shoelace-assets.
setBasePath('/shoelace-assets');

// Dark theme by default.
document.documentElement.classList.add('sl-theme-dark');

const appRoot = document.querySelector('#app');

const page = document.body?.dataset?.page ?? 'home';

let template = `
	<u-site>
		<u-home></u-home>
	</u-site>
`;

if (page === 'contact') {
	template = `
		<u-site>
			<u-contact-page></u-contact-page>
		</u-site>
	`;
} else if (page === 'about') {
	template = `
		<u-site>
			<u-about-page></u-about-page>
		</u-site>
	`;
} else if (page === 'network') {
	template = `
		<u-site>
			<u-network-page></u-network-page>
		</u-site>
	`;
}

appRoot.innerHTML = template;
