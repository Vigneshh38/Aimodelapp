// Android app glue (not part of upstream Nanosaur2 Web).
// - "Save" links (blob: URLs with a download name) go to the phone's gallery through the native bridge.
// - Links to other sites open in the phone's browser instead of replacing the app.
(() => {
  const A = window.NanosaurAndroid;
  if (!A) return;

  const toBase64 = (blob) =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(",")[1] || "");
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });

  document.addEventListener(
    "click",
    async (ev) => {
      const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a) return;
      const href = a.href;
      if (a.hasAttribute("download") && /^(blob|data):/.test(href)) {
        ev.preventDefault();
        ev.stopPropagation();
        try {
          const blob = await (await fetch(href)).blob();
          A.saveImage(await toBase64(blob), a.getAttribute("download") || "nanosaur2.png");
        } catch (e) {
          alert("Couldn't save the image: " + e);
        }
        return;
      }
      if (/^https?:/.test(href) && new URL(href).host !== location.host) {
        ev.preventDefault();
        ev.stopPropagation();
        A.openExternal(href);
      }
    },
    true
  );
})();
