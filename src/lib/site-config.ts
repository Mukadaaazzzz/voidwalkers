/**
 * Whitelist quest config.
 * Override tweet URL with NEXT_PUBLIC_WHITELIST_TWEET_URL in .env.local if needed.
 */
export const WHITELIST_X_ACCOUNT = "https://x.com/walkersofvoid";
export const WHITELIST_X_HANDLE = "@walkersofvoid";

const DEFAULT_TWEET =
  "https://x.com/walkersofvoid/status/2087941172136222817";

export const WHITELIST_TWEET_URL =
  process.env.NEXT_PUBLIC_WHITELIST_TWEET_URL?.trim() || DEFAULT_TWEET;

export const hasWhitelistTweet = Boolean(WHITELIST_TWEET_URL);
