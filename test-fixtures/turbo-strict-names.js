// Emulates engines that apply the older DOM rule and reject attribute names
// such as "@click" in setAttribute() (older Chrome, Safari and Firefox
// releases, and jsdom). Installed before Turbo and Helium load.
const nativeSetAttribute = Element.prototype.setAttribute;
Element.prototype.setAttribute = function (name, value) {
  if (String(name).startsWith("@")) {
    throw new DOMException(`'${name}' is not a valid attribute name.`, "InvalidCharacterError");
  }
  return nativeSetAttribute.call(this, name, value);
};

const Turbo = await import("/node_modules/@hotwired/turbo/dist/turbo.es2017-esm.js");
const { default: helium } = await import("/dist/helium-turbo.min.js");
window.Turbo = Turbo;
window.__turboRenders = 0;
document.addEventListener("turbo:render", () => window.__turboRenders++);
if (document.readyState === "loading") {
  await new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
}
await helium();
window.__turboReady = true;
