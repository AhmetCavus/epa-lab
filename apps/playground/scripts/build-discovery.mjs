import { readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const origin = 'https://auth-playground.yappai.de';
const repository = 'https://github.com/AhmetCavus/epa-lab';
const logo = '/assets/yappai-y-icon-64.png';
const previewImage = '/assets/auth-protocol-playground-social.jpg';
const product = 'Auth Protocol Playground';
const copy = JSON.parse(
  await readFile(new URL('../src/locales/de/common.json', import.meta.url), 'utf8'),
);
const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
const absolute = (path) => new URL(path, origin).href;
const simulation = (mission) => `/missions/${mission}/workspace?execution=simulation`;
const topicList = (topics) => `<ul>
${topics.map(([label, path, detail]) => `<li><a href="${escape(path)}">${escape(label)}</a> – ${escape(detail)}</li>`).join('\n')}
</ul>`;

const pages = [
  {
    file: 'catalog.html',
    path: '/missions',
    heading: product,
    title: copy.titles.catalog,
    description: copy.description_public,
    intro:
      'Interaktive Lernumgebung für Authentifizierung, Autorisierung und Single Sign-on. Verfolge Nachrichten, Rollen und Entscheidungen Schritt für Schritt.',
    topics: [
      [
        'OAuth 2.0 und OpenID Connect',
        '/missions/oauth',
        'Fünf interaktive Abläufe, darunter Authorization Code mit PKCE.',
      ],
      [
        'ePA / gematik',
        simulation('epa-concept'),
        'Konzeptioneller Ablauf mit PAR und der VAU-Grenze.',
      ],
      [
        'SAML 2.0',
        simulation('saml-basics'),
        'Browser-basiertes Single Sign-on mit Identity Provider und Service Provider.',
      ],
    ],
  },
  {
    file: 'oauth.html',
    path: '/missions/oauth',
    heading: 'OAuth 2.0 und OpenID Connect',
    title: copy.seo.oauthTitle,
    description: copy.seo.oauthDescription,
    intro:
      'Erkunde die Aufgaben des Clients, des Authorization Servers und des Resource Servers in fünf interaktiven Abläufen.',
    topics: [
      [
        'Authorization Code mit PKCE',
        simulation('oauth-oidc'),
        'Browser-Weiterleitung, Code-Austausch und Zugriff auf eine geschützte Beispielressource.',
      ],
      [
        'Device Flow',
        simulation('oauth-device'),
        'Code eingeben, Freigabe erteilen und den Token-Endpunkt abfragen.',
      ],
      [
        'Client Credentials Flow',
        simulation('oauth-client-credentials'),
        'Eine Anwendung fordert Zugriff in ihrer eigenen Rolle an.',
      ],
      [
        'Refresh Token Flow',
        simulation('oauth-refresh-token'),
        'Ein Client erneuert ein Access Token innerhalb einer bestehenden Autorisierung.',
      ],
      [
        'OpenID Connect',
        simulation('openid-connect'),
        'Der Client prüft ein ID Token und erkennt die Identität des Nutzers.',
      ],
    ],
  },
];

const index = await readFile(new URL('index.html', dist), 'utf8');
const metadataSlot = /<!-- page-metadata -->[\s\S]*?<!-- \/page-metadata -->/;
const rootSlot = '<div id="root"></div>';
if (!metadataSlot.test(index) || !index.includes(rootSlot)) {
  throw new Error('The SPA template is missing its metadata or application root.');
}

for (const page of pages) {
  const url = absolute(page.path);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: product,
        url: absolute('/missions'),
        inLanguage: ['de', 'en'],
        publisher: { '@id': 'https://yappai.de/#organization' },
      },
      {
        '@type': 'Organization',
        '@id': 'https://yappai.de/#organization',
        name: 'yappai',
        url: 'https://yappai.de/',
        logo: absolute('/assets/yappai-apple-touch-icon.png'),
        description: copy.seo.publisher,
        location: {
          '@type': 'Place',
          address: { '@type': 'PostalAddress', addressLocality: 'Duisburg', addressCountry: 'DE' },
        },
      },
      {
        '@type': page.path === '/missions' ? 'WebApplication' : 'WebPage',
        name: page.heading,
        url,
        description: page.description,
        image: absolute(previewImage),
        inLanguage: ['de', 'en'],
        isPartOf: { '@id': `${origin}/#website` },
        publisher: { '@id': 'https://yappai.de/#organization' },
        ...(page.path === '/missions'
          ? {
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Web Browser',
              isAccessibleForFree: true,
            }
          : {}),
      },
    ],
  };
  const metadata = `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${product}">
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:locale" content="de_DE">
    <meta property="og:image" content="${absolute(previewImage)}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="627">
    <meta property="og:image:alt" content="Auth Protocol Playground von yappai in Duisburg vor dem blauen Erdhorizont.">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escape(page.title)}">
    <meta name="twitter:description" content="${escape(page.description)}">
    <meta name="twitter:image" content="${absolute(previewImage)}">
    <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`;
  const content = `<main id="main-content" class="catalog catalog-discovery">
      <a href="/missions"><img src="${logo}" width="40" height="40" alt="yappai"></a>
      <h1>${escape(page.heading)}</h1>
      <p>${escape(page.intro)}</p>
      ${topicList(page.topics)}
      <p>Die Simulationen laufen im Browser mit Beispieldaten. Für Authorization Code gibt es zusätzlich eine OAuth-Live-Demo mit eigenen Demokonten. Die ePA-Mission erklärt die Systemgrenzen konzeptionell.</p>
      <p>Für interaktive Abläufe aktiviere JavaScript. <a href="${repository}">Quellcode und technische Dokumentation auf GitHub</a>.</p>
      <p>Ein Projekt von <a href="${copy.seo.publisherUrl}">yappai · ${escape(copy.seo.publisher)}</a>.</p>
      <nav aria-label="Rechtliche Informationen">
        <a href="https://yappai.de/de/impressum">Impressum</a> · <a href="/privacy">Datenschutz &amp; Nutzung</a>
      </nav>
    </main>`;
  const html = index
    .replace(metadataSlot, () => metadata)
    .replace(rootSlot, () => `<div id="root">${content}</div>`);
  await writeFile(new URL(page.file, dist), html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${absolute(path)}</loc></url>`).join('\n')}
</urlset>
`;
const robots = `User-agent: *
Disallow: /api/
Disallow: /realms/
Disallow: /resources/
Disallow: /admin/
Disallow: /fhir/
Sitemap: ${absolute('/sitemap.xml')}
`;
const summary = `# ${product}

> Publicly documented learning project for authentication, authorization and single sign-on by yappai in Duisburg, Germany.

Follow OAuth 2.0 (Authorization Code with PKCE, Device Flow, Client Credentials and Refresh Token), OpenID Connect, SAML 2.0 and conceptual ePA/gematik walkthroughs. The browser simulations use synthetic examples. A separate live OAuth Code Flow is available for provisioned demo accounts.

## Project links

- [Mission catalog](${absolute('/missions')})
- [OAuth 2.0 and OpenID Connect flows](${absolute('/missions/oauth')})
- [Source code and engineering documentation](${repository})
- [yappai in Duisburg](${copy.seo.publisherUrl}) — Software engineering and AI services (Softwareentwicklung und KI-Dienstleistungen).
`;
await Promise.all([
  writeFile(new URL('sitemap.xml', dist), sitemap),
  writeFile(new URL('robots.txt', dist), robots),
  writeFile(new URL('llms.txt', dist), summary),
]);
