/* Stationary print head + physical paper feed. Cart state is never delayed. */
(() => {
  const printer = document.getElementById('bb-printer');
  const paper = document.getElementById('bb-print-paper');
  if (!printer || !paper) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, pendingFull = false, pending = new Set(), feed = null;
  let patches = [];
  function stop() {
    if (feed) { feed.cancel(); feed = null; }
    printer.classList.remove('is-printing');
    patches.forEach(a => a.cancel()); patches = [];
    printer.querySelectorAll('.bb-reprint-line').forEach(e => e.classList.remove('bb-reprint-line'));
  }
  function printPaper() {
    stop();
    if (reduced.matches || !paper.animate) return;
    // Downward feeding naturally exposes the lower edge first. The blank bottom
    // margin emerges before any ink, and the slot clips each line until it crosses.
    const height = paper.offsetHeight;
    printer.classList.add('is-printing');
    const a = paper.animate([
      {transform:`translateY(-${height}px)`,offset:0},
      {transform:`translateY(-${height-14}px)`,offset:.11},
      {transform:'translateY(0)',offset:1}
    ],{duration:Math.min(1800,Math.max(1000,height*4)),easing:'linear',fill:'none'});
    feed = a;
    a.onfinish = () => { if(feed===a){ feed=null; printer.classList.remove('is-printing'); } };
  }
  function printPatch(el) {
    if (!el || reduced.matches || !el.animate) return;
    // A short head sweep prints only the changed row/total; other rows stay put.
    el.classList.add('bb-reprint-line');
    const a = el.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:480,easing:'linear'});
    patches.push(a);
    a.onfinish = () => { el.classList.remove('bb-reprint-line'); patches=patches.filter(x=>x!==a); };
  }
  function flush() {
    if (!visible) return;
    if (pendingFull) { pendingFull=false; pending.clear(); printPaper(); return; }
    if (!pending.size) return;
    stop();
    for (const id of pending) {
      const row=Array.from(paper.querySelectorAll('[data-print-drink]')).find(e=>e.dataset.printDrink===id);
      if(row) printPatch(row);
    }
    printPatch(document.getElementById('cart-total'));
    pending.clear();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible=entries[0].isIntersecting; if(visible) flush(); },{threshold:0.05}).observe(printer);
  } else {visible=true;}
  window.bonReceiptPrint = ({id,delta,wasEmpty,empty}) => {
    if(empty){ pendingFull=false;pending.clear();stop();return; }
    if(reduced.matches){ pendingFull=false;pending.clear();stop();return; }
    if(wasEmpty && delta>0){pendingFull=true;pending.clear();}
    else if(!pendingFull){pending.add(id);}
    flush();
  };
  reduced.addEventListener?.('change',()=>{if(reduced.matches){pendingFull=false;pending.clear();stop();}});
})();
