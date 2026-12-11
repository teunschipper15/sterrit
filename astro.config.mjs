// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// =====================================================================
// HOSTING: GitHub Pages
// ---------------------------------------------------------------------
// Op GitHub Pages staat je site op:
//   https://<gebruikersnaam>.github.io/<repository-naam>/
// Vul daarom hieronder je GitHub-gebruikersnaam en repo-naam in.
//
// LATER EEN EIGEN DOMEIN (bijv. sterritsibculo.nl)?
//   1. Zet  site: 'https://sterritsibculo.nl'
//   2. Verwijder de regel  base: ...  (of zet base: '/')
//   3. Maak het bestand public/CNAME met als enige inhoud:  sterritsibculo.nl
//   4. Stel in GitHub (Settings → Pages) het custom domain in en zet bij
//      je domeinprovider de DNS-records (zie README).
// =====================================================================
export default defineConfig({
  site: 'https://GEBRUIKERSNAAM.github.io', // PLACEHOLDER
  base: '/sterritsite', // PLACEHOLDER: de naam van je GitHub-repository
  integrations: [sitemap()],
});
