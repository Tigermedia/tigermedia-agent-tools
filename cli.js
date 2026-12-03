#!/usr/bin/env node
import { getPricing, searchPublicResources } from "./index.js";

const [command, ...args] = process.argv.slice(2);
const usage = "Usage: tigermedia pricing [assessment|tigerchat|tigerapi] OR tigermedia search <query>";

try {
  if (command === "pricing" && args.length <= 1) {
    process.stdout.write(JSON.stringify(await getPricing(args[0]), null, 2) + "\n");
  } else if (command === "search" && args.length) {
    process.stdout.write(JSON.stringify(await searchPublicResources(args.join(" ")), null, 2) + "\n");
  } else if (!command || command === "--help" || command === "-h") {
    process.stdout.write(usage + "\n");
  } else {
    process.stderr.write(usage + "\n");
    process.exitCode = 2;
  }
} catch (error) {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
}
