export function openSniperModal(tier = "Free 10-Account Sniper Dossier ($0)") {
  window.dispatchEvent(
    new CustomEvent("open-sniper-dossier-modal", { detail: { tier } })
  );
}
