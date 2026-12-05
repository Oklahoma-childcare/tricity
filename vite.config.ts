import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

/** Render source-backed metadata during both dev and production builds. */
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'tri-city-public-metadata',
      transformIndexHtml(html) {
        const b = JSON.parse(readFileSync(new URL('./content/EDIT-ME-business.json', import.meta.url), 'utf8'));
        const visibility = JSON.parse(readFileSync(new URL('./content/EDIT-ME-visibility.json', import.meta.url), 'utf8'));
        const schema: Record<string, unknown> = {
          '@context': 'https://schema.org',
          '@type': 'ChildCare',
          name: b.name,
          identifier: b.licenseNumber,
          telephone: b.phoneE164,
          address: {
            '@type': 'PostalAddress',
            streetAddress: b.street,
            addressLocality: b.city,
            addressRegion: b.state,
            postalCode: b.zip,
            addressCountry: 'US'
          }
        };
        if (visibility.showHours) {
          schema.openingHoursSpecification = [{
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '06:00', closes: '18:00'
          }];
        }
        if (visibility.showEmail && b.emailCandidate) schema.email = b.emailCandidate;
        if (visibility.showOfficialLicensingLink) schema.sameAs = [b.officialProviderURL];
        return html
          .replaceAll('__SITE_TITLE__', b.name)
          .replace('<!-- STRUCTURED_DATA -->', `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
      }
    }
  ]
});
