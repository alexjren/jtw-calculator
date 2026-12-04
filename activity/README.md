# JTW Trade Calculator Activity

This separate preview reuses the calculator’s layout, sizing arithmetic,
and validation. A bare launch or the **jtw-test** launch ID opens a labeled
December 4, 2026 TEST example. Financial inputs stay in the browser. Storage
uses its own key and origin and may be partitioned or blocked in Discord.
If storage is unavailable, calculations still work until the page closes.

## Hosting and Discord setup

1. After review, publish the activity/ directory at the root of public
   **alexjren/jtw-calculator**. Keep the Pages source on **main**, **/(root)**.
   Pages serves the [Activity directory](https://alexjren.github.io/jtw-calculator/activity/)
   and its bundled SDK as static files.
2. Under [Activities → URL Mappings](https://discord.com/developers/applications/1578272387332575362/activities/url-mappings),
   add the following mapping and save:

   | Prefix | Target |
   |---|---|
   | / | alexjren.github.io/jtw-calculator/activity/ |

   Enter the directory target without a protocol. No extra mappings are
   required for this preview.
3. Under **Activities → Settings**, enable Activities and the platforms you
   intend to test. Leave the default **Launch** Entry Point on the
   Discord-managed handler. Add testers if needed and use a test server.
4. In a Discord text channel, open the **App Launcher**, select the app,
   and choose **Launch**. Look for **Connected to Discord** and the **TEST
   dataset** warning. At $25,000 equity and zero withdrawals, the example
   should show 0 NQ, 1 MNQ, $176 at risk, and $1,760 potential gross profit.
5. To preview independently, serve the public checkout from its root with
   **python -m http.server --bind 127.0.0.1 8000** and open
   [the local Activity page](http://127.0.0.1:8000/activity/).

In the Discord iframe, the page constructs **DiscordSDK** with application
ID **1578272387332575362** and **disableConsoleLogOverride: true**, then waits
for **ready()**. The SDK handles the iframe handshake. The calculator uses
no scoped Discord commands, so it does not initiate OAuth authorization or
exchange tokens. Installation and Discord launch prompts are separate.
[Discord Activity lifecycle](https://docs.discord.com/developers/activities/how-activities-work)
· [URL mapping rules](https://docs.discord.com/developers/activities/development-guides/local-development)
· [Discord Embedded App SDK](https://github.com/discord/embedded-app-sdk)

## Launching from messages

- **Text channel:** The App Launcher and default Entry Point let Discord
  handle launch without an application backend.
- **Automated notification:** Discord documents its own Activity links.
  Share [the TEST Activity link](https://discord.com/activities/1578272387332575362?custom_id=jtw-test)
  in the test channel after setup. An incoming webhook can include this
  Discord URL as message content. Discord handles eligible launch from its
  Activity link. An ordinary link button navigates to a URL and does not
  send an interaction. Rendering and launch from this webhook are still
  to be checked in Discord.
- **App-owned interactive button:** The Activity application can own a
  component and respond to its click interaction with **LAUNCH_ACTIVITY**
  (type 12). This requires an interaction handler. A future free-tier
  HTTPS serverless function, such as a Cloudflare Worker, could verify
  Discord’s Ed25519 request signature, answer PING, and return type 12 on
  eligible clicks. No such backend is required for the default Entry Point.
  [Activity launches](https://docs.discord.com/developers/activities/how-activities-work#launching-activities)
  · [Button behavior](https://docs.discord.com/developers/components/reference#button)
  · [Interaction callbacks](https://docs.discord.com/developers/interactions/receiving-and-responding)
  · [Webhook components](https://docs.discord.com/developers/resources/webhook#execute-webhook)

## Daily parameters

Discord’s supported deep-link context is **custom_id**, exposed as
**discordSdk.customId**. Arbitrary calculator URL parameters and interaction
option values are not documented as automatically forwarded to the iframe.
Use a date or opaque snapshot ID in custom_id for historical messages. This
preview recognizes **jtw-test** and rejects unknown IDs.
[Discord Activity deep links](https://docs.discord.com/developers/activities/development-guides/growth-and-referrals)

For future automatic loading, publish an allowlisted snapshot of the
validated signal fields. The default launch can read same-origin
**latest.json**. Dated links can read an immutable dated snapshot. Validate
the trading date in Eastern Time and reject stale, malformed, or TEST
snapshots in live mode. Publish fields to public Pages only if explicitly
approved for public release. If signals must remain private, a free-tier
serverless function with a small data store could accept writes from an
authenticated publisher and use Discord OAuth plus a server-side access
check for reads. Store credentials in the service’s secret storage.
Neither design needs financial inputs. Snapshot publication and retrieval
are outside this preview.

The local browser bundle exports DiscordSDK from **@discord/embedded-app-sdk
2.5.0**, bundled with esbuild **0.28.2** as browser ESM. See SDK-LICENSES.txt
for upstream and dependency notices.
