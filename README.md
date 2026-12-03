# Tiger Media agent tools

This package reads Tiger Media's public pricing and searches its public resource index. It uses no credentials.

## Install

```sh
npm install github:Tigermedia/tigermedia-agent-tools#v0.1.0
```

Install the repository's skills with `npx skills add Tigermedia/tigermedia-agent-tools`. For an Agent Plugins client, open the repository as a plugin to use its skills and its preconfigured public MCP server.


```js
import { getPricing, searchPublicResources } from "tigermedia-agent-tools";

const { offers } = await getPricing("tigerchat");
const { results } = await searchPublicResources("tigerAPI webhook documentation");
```

```sh
node cli.js pricing tigerapi
node cli.js search "What does TigerChat cost?"
```

- [Tiger Media developer resources](https://tigermedia.co.il/developers.md)
- [OpenAPI](https://tigermedia.co.il/openapi.json)
- [Public MCP server card](https://tigermedia.co.il/.well-known/mcp/server-card.json)
