// A single light in viewport coordinates. Only its intensity changes on hover.
const light = document.createElement('div');
light.className = 'pointer-light';
light.setAttribute('aria-hidden', 'true');
document.body.append(light);

function hideLight() {
  light.classList.remove('visible');
}

function positionLight(event) {
  if (event.pointerType === 'touch') return hideLight();
  // A popover occupies its own browser layer, above the rest of the page.
  const dialog = event.target.closest('[popover]');
  const layer = dialog || document.body;
  if (light.parentNode !== layer) layer.append(light);
  light.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
  light.classList.add('visible');
}
document.addEventListener('pointermove', positionLight, {passive:true});
document.addEventListener('pointerout', event => {
  if (!event.relatedTarget || event.relatedTarget.nodeName === 'IFRAME') hideLight();
});
document.addEventListener('pointercancel', hideLight);
document.addEventListener('beforetoggle', hideLight, true);
window.addEventListener('blur', hideLight);
