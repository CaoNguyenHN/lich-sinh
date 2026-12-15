/* Register PWA worker and present a user-controlled update prompt. */
(() => {
  if (!("serviceWorker" in navigator)) return;

  const toast = document.getElementById("pwa-update-toast");
  const applyButton = document.getElementById("pwa-update-now");
  const laterButton = document.getElementById("pwa-update-later");
  let waitingWorker = null;
  let refreshing = false;

  function showUpdate(worker) {
    waitingWorker = worker;
    if (toast) toast.hidden = false;
  }

  function hideUpdate() {
    if (toast) toast.hidden = true;
  }

  if (laterButton) laterButton.addEventListener("click", hideUpdate);

  if (applyButton) applyButton.addEventListener("click", () => {
    if (!waitingWorker) return;
    applyButton.disabled = true;
    applyButton.textContent = "Đang cập nhật…";
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", {
        scope: "./",
        updateViaCache: "none"
      });

      // A waiting worker means the new version has already been downloaded.
      if (registration.waiting && navigator.serviceWorker.controller) {
        showUpdate(registration.waiting);
      }

      registration.addEventListener("updatefound", () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" &&
              navigator.serviceWorker.controller &&
              registration.waiting) {
            showUpdate(registration.waiting);
          }
        });
      });

      // Check immediately on online launch and whenever connectivity returns.
      if (navigator.onLine) registration.update().catch(() => {});
      window.addEventListener("online", () => registration.update().catch(() => {}));

      // Periodic check while the app remains open.
      window.setInterval(() => {
        if (navigator.onLine) registration.update().catch(() => {});
      }, 60 * 60 * 1000);
    } catch (error) {
      console.warn("Không thể khởi tạo chế độ PWA:", error);
    }
  });
})();
