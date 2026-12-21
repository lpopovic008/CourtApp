document.querySelectorAll('.ring').forEach((ring) => {
  const r = ring.r.baseVal.value;
  const c = 2 * Math.PI * r;
  ring.style.strokeDasharray = c;
  ring.style.strokeDashoffset = c;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = c * (1 - parseFloat(ring.dataset.value || 0));
  }));
});
