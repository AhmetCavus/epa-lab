# Auth Protocol Playground

Follow authentication and authorization flows step by step in the browser. The
Playground is a learning project for developers, architects, and anyone working with
identity protocols, built by [yappai in Duisburg](https://yappai.de/en/digitalization).

[Open the Playground](https://auth-playground.yappai.de/missions)

## See it in action

### Choose an OAuth flow

Open the mission catalog to explore OAuth 2.0 / OpenID Connect, SAML, or ePA / gematik.
The OAuth page groups five flows and gives Authorization Code separate simulation
and live demo entries.

![The mission catalog opens the OAuth 2.0 and OpenID Connect flow selection.](docs/design/assets/choose-a-mission.gif)

[Explore the OAuth flows](https://auth-playground.yappai.de/missions/oauth)

### Run Authorization Code with PKCE

Start the simulation and advance one step at a time. The recap shows the latest
exchange. **Flow & details** and **Inspect** let you revisit earlier steps. Once the example
session is ready, fetch the resource to see the BFF request header and synthetic response.

![Authorization Code simulation showing the PKCE recap, example token response, and synthetic resource response.](docs/design/assets/authorization-code-simulation.gif)

[Try the Code Flow simulation](https://auth-playground.yappai.de/missions/oauth-oidc/workspace?execution=simulation)

## Missions

| Mission                                                                                                | What you can explore                                                                                      |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [OAuth 2.0 / OpenID Connect](https://auth-playground.yappai.de/missions/oauth)                         | Authorization Code with PKCE, Device Flow, Client Credentials, Refresh Token, and OpenID Connect sign-in. |
| [SAML 2.0](https://auth-playground.yappai.de/missions/saml-basics/workspace?execution=simulation)      | A service-provider-initiated browser sign-in, assertion validation, and session creation.                 |
| [ePA / gematik](https://auth-playground.yappai.de/missions/epa-concept/workspace?execution=simulation) | A conceptual walkthrough of Pushed Authorization Requests, identity checks, and the VAU boundary.         |

The simulations run entirely in the browser, use synthetic examples, and require
no account. The [live Authorization Code demo](https://auth-playground.yappai.de/missions/oauth-oidc/workspace?execution=live)
uses Keycloak sign-in and an owner-provisioned demo account to access a protected synthetic
FHIR resource. German is the default language. The header lets you switch to English
or change the theme.

## Run locally

Use Node.js 24 and npm for the Playground. Run these commands from the repository root.

```sh
npm --prefix apps/playground ci
npm --prefix apps/playground run dev
```

Open [the local mission catalog](http://127.0.0.1:5173/missions) to run the simulations.
Install Playwright's Chromium browser before running the tests.

```sh
npm --prefix apps/playground exec -- playwright install chromium
npm --prefix apps/playground test
```

The test command builds the app, checks TypeScript, and runs Playwright. For the optional
private runtime and public image build, see the [Playground package guide](apps/playground/README.md).

## Architecture and hosting

- [`apps/playground`](apps/playground/README.md) contains the React and TypeScript SPA,
  the mission catalog, and the shared workspace.
- [`services/auth-client`](services/auth-client/README.md) is the NestJS backend for the
  frontend (BFF). It acts as the confidential OAuth client and holds real tokens server-side.
- [`infrastructure`](infrastructure/README.md) contains the Compose and Keycloak
  configuration. Keycloak performs sign-in and issues tokens. The HAPI FHIR resource
  server is maintained as the `services/res-server` Git submodule.

Yoster uses the [host manifest](yappai.host.json) and [host Compose profile](infrastructure/docker-compose.host.yml)
to run the public site with immutable image pins in the private `.env.live` file.
Nginx serves the SPA and proxies the approved same-origin routes. See the
[public release and rollback record](openspec/changes/public-launch-discovery-and-analytics/verification.md).

## Further reading

- [System context and trust boundaries](docs/architecture/system-context.md)
- [Mission Catalog design](docs/design/mission-catalog.md)
- [Mission Control workspace design](docs/design/mission-workspace.md)
- [Visual references and approved assets](docs/design/visual-references.md)
- [ePA / PAR integration and API examples](EPA.md)
