const APPLICATION_ID = "1578272387332575362";
const status = document.getElementById("activity-status");
const launch = new URLSearchParams(location.search);

async function connectToDiscord() {
  if (window.parent === window || !launch.has("frame_id") ||
      !launch.has("instance_id") || !launch.has("platform")) return;

  status.textContent = "Connecting to Discord?";
  let timer;
  try {
    const { DiscordSDK } = await import("./embedded-app-sdk.mjs");
    const sdk = new DiscordSDK(APPLICATION_ID, { disableConsoleLogOverride: true });
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Discord SDK handshake timed out.")), 10000);
    });
    await Promise.race([sdk.ready(), timeout]);
    status.textContent = "Connected to Discord";
    const diagnostic = document.getElementById("launch-diagnostics");
    const count = sdk.customId === null ? "absent" : sdk.customId === "" ? "empty" :
      sdk.customId.length + " characters";
    diagnostic.textContent += " SDK customId: " + count + ".";
  } catch {
    status.textContent = "Discord connection unavailable. The calculator still runs locally.";
  } finally {
    clearTimeout(timer);
  }
}

connectToDiscord();
