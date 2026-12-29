#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";

function readArgs(argv) {
  const args = {
    clips: 5,
    duration: 4,
    width: 720,
    height: 1280,
    fps: 24,
    priceRmbPerMtoken: 46,
    failedClips: 0,
    failedCharged: false,
    currency: "RMB"
  };
  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];
    if (item === "--failed-charged") {
      args.failedCharged = true;
      continue;
    }
    if (!item.startsWith("--")) continue;
    const key = item.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const value = argv[i + 1];
    i += 1;
    if (key === "priceRmbPerMtoken") args.priceRmbPerMtoken = Number(value);
    else if (key in args) args[key] = Number.isNaN(Number(value)) ? value : Number(value);
  }
  return args;
}

export function calculateCost(args) {
  const successfulClips = Number(args.clips || 0);
  const failedClips = Number(args.failedClips || 0);
  const billableFailedClips = args.failedCharged ? failedClips : 0;
  const billableClips = successfulClips + billableFailedClips;
  const tokensPerClip = Number(args.duration) * Number(args.width) * Number(args.height) * Number(args.fps) / 1024;
  const successfulTokens = tokensPerClip * successfulClips;
  const possibleFailedTokens = tokensPerClip * failedClips;
  const billableTokens = tokensPerClip * billableClips;
  const cost = billableTokens / 1_000_000 * Number(args.priceRmbPerMtoken);
  return {
    successful_clips: successfulClips,
    failed_clips: failedClips,
    failed_charged: Boolean(args.failedCharged),
    billable_clips: billableClips,
    duration_sec_per_clip: Number(args.duration),
    generated_seconds_successful: successfulClips * Number(args.duration),
    generated_seconds_billable: billableClips * Number(args.duration),
    width: Number(args.width),
    height: Number(args.height),
    fps: Number(args.fps),
    tokens_per_clip: Math.round(tokensPerClip),
    successful_tokens: Math.round(successfulTokens),
    possible_failed_tokens: Math.round(possibleFailedTokens),
    billable_tokens: Math.round(billableTokens),
    price_rmb_per_mtoken: Number(args.priceRmbPerMtoken),
    estimated_cost_rmb: Number(cost.toFixed(4))
  };
}

function main() {
  const args = readArgs(process.argv.slice(2));
  console.log(JSON.stringify(calculateCost(args), null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
