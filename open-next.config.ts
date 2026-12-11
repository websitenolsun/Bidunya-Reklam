import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serve the pages that are built ahead of time from the site's own files,
// instead of rebuilding them on every visit. This keeps each request well
// under the Workers free plan's CPU limit. Only /arama is still built per visit.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
