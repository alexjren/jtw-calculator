# JTW Trade Calculator Activity

This preview uses the existing calculator?s layout, arithmetic, and validation.
A bare launch, an empty custom_id, or the jtw-test alias opens the labeled
December 4, 2026 TEST example. Duplicate or unrecognized nonempty IDs are errors.

Financial inputs in Discord stay in each iframe's memory, even when users
share an Activity instance. The iframe does not read or write local storage.
Closing or reloading starts with blank equity and zero withdrawals. Inputs
clear on page hide before navigation or back/forward cache restoration.
Top-level browser previews use a new browser-only storage key and still
work when storage is blocked. The production calculator retains its own
persistence behavior.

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

## Daily parameters and test links

The SDK reads the iframe?s custom_id query parameter and exposes it as
discordSdk.customId. The previous preview treated the *presence* of the query
key as a dataset selection, so custom_id= was rejected. Open **Launch
diagnostics** to compare the URL classification with the SDK result.
It only shows the context, classification and length, without parameter
values, participant IDs, or financial inputs. Discord does not document
which absent-value representation every App Launcher client sends.
Discord does not document a default custom_id for managed Launch. The
App Launcher in jtw-signals supplied the literal string **undefined**.
The preview recognizes that exact value in embedded windows and loads the
default TEST dataset. For other unsupported embedded launches, **Show exact
custom_id** in **Launch diagnostics** reveals the value locally after a
click. The preview does not transmit it.


The official ShareLink SDK schema limits custom_id to 64 characters. The
Activity-link guide does not publish a separate limit or character
allowlist for manually composed links. The preview uses a 64-character
cap and URL-safe ASCII, and links should set the query value using
URLSearchParams. Test these Discord links after deployment:

- [Existing TEST alias](https://discord.com/activities/1578272387332575362?custom_id=jtw-test)
- [Encoded December 4 TEST](https://discord.com/activities/1578272387332575362?custom_id=jtw1.t.20261204.Z6.Z6.1vsb.9s.2ps.2s.fz.pu)
- [Invalid ID, should block sizing](https://discord.com/activities/1578272387332575362?custom_id=jtw-invalid)

The dot-delimited format carries a version, mode (t for TEST, p for
production), YYYYMMDD, MNQ and NQ ticker suffixes, ATR hundredths, stop and
target tick counts, risk basis points, and entry and exit minutes after
Eastern midnight. Numeric fields after the contract suffixes use canonical
lowercase base 36. The sample is 42 characters. Tests may use historical
dates. Production links disable sizing outside their trading date. At and after
the scheduled entry time, the Activity displays a warning and sizing remains available. The format validates data and bracket
consistency. It does not authenticate the sender. Verify live values against
the original signal. Do not put personal or private information in a link.

Discord documents joining and reusing an existing instance until everyone
leaves. It does not guarantee that clicking a different deep link reloads
an already open iframe or delivers changed launch data to it. For a new
signal, close the Activity and relaunch from its link, then verify the
displayed date and parameters before entering equity. Validate this with
two Discord accounts in the same Activity and with consecutive links on
desktop and mobile. Existing local tests simulate SDK launches, not the
Discord client.

After successful live validation, the daily notifier could include a
versioned link built from its validated public signal fields. Keep the
existing web calculator link as a fallback. If live Discord testing shows
that links cannot reliably transport the values, continue with the web
link or allow users to paste a validated signal locally while using the
Activity. A snapshot service is another option if approved later. This
preview publishes no JSON and contains no service or OAuth integration.

[Discord Activity deep links](https://docs.discord.com/developers/activities/development-guides/growth-and-referrals)
? [64-character SDK schema](https://github.com/discord/embedded-app-sdk/blob/main/src/generated/schemas.ts#L2420)
? [SDK URL parsing](https://github.com/discord/embedded-app-sdk/blob/main/src/Discord.ts#L1083)
? [Instance lifecycle](https://docs.discord.com/developers/activities/development-guides/multiplayer-experience#activity-instance-management)

The local browser bundle exports DiscordSDK from **@discord/embedded-app-sdk
2.5.0**, bundled with esbuild **0.28.2** as browser ESM. See SDK-LICENSES.txt
for upstream and dependency notices.
