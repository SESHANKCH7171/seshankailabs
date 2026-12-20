export function openSniperModal(tier = "Request 3-Account Live Signal Walkthrough") {
  window.dispatchEvent(
    new CustomEvent("open-sniper-dossier-modal", { detail: { tier } })
  );
}
