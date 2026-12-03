(() => {
  const gate = document.getElementById("pin-gate");
  if (!gate) return;

  // Production access is enforced by the encrypted wri-html-pages wrapper.
  // Keep this compatibility shim until the legacy gate markup is removed from
  // every page, but never embed or validate a credential in a public asset.
  gate.hidden = true;
  document.body.classList.remove("pin-locked");
  Array.from(document.body.children).forEach((el) => { el.inert = false; });
})();
