
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastT;
function toast(msg){ let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t);} t.textContent = msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>{t.hidden=true;}, 3500); }
function initTabs(){
  const tabs = $$('[role=tab]');
  function show(tab, focus){
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
    if (focus) tab.focus();
    if (history.replaceState) history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); show(tabs[j], true); }
    });
  });
  const h = location.hash.slice(1);
  const start = tabs.find(t => t.getAttribute('aria-controls') === h) || tabs[0];
  if (start) show(start);
}
document.addEventListener('DOMContentLoaded', initTabs);


const inv = [
  {id:'INV-2041', c:'Harbour Cafe', i:'02 Dec', d:'16 Dec', a:480, s:'Overdue', days:10},
  {id:'INV-2042', c:'Northside Dental', i:'04 Dec', d:'18 Dec', a:1250, s:'Overdue', days:8},
  {id:'INV-2043', c:'Greenfield School', i:'08 Dec', d:'22 Dec', a:320, s:'Overdue', days:4},
  {id:'INV-2044', c:'Riverside Gym', i:'12 Dec', d:'26 Dec', a:760, s:'Due', days:0},
  {id:'INV-2045', c:'Oak Street Bakery', i:'14 Dec', d:'28 Dec', a:215, s:'Due', days:0},
  {id:'INV-2040', c:'Harbour Cafe', i:'20 Nov', d:'04 Dec', a:540, s:'Paid', days:0},
  {id:'INV-2039', c:'Lakeside Vet', i:'18 Nov', d:'02 Dec', a:890, s:'Paid', days:0},
  {id:'INV-2038', c:'Northside Dental', i:'10 Nov', d:'24 Nov', a:1100, s:'Paid', days:0},
];
const stock = [
  {n:'Printer paper A4 (box)', sku:'PP-A4', q:42, r:10, p:24.5},
  {n:'Ink cartridge, black', sku:'INK-BK', q:4, r:6, p:38},
  {n:'Ink cartridge, colour', sku:'INK-CL', q:9, r:6, p:45},
  {n:'USB-C cable 1 m', sku:'USB-C1', q:2, r:8, p:9.9},
  {n:'Notebook A5', sku:'NB-A5', q:120, r:25, p:3.2},
  {n:'Desk lamp LED', sku:'DL-LED', q:7, r:5, p:29},
];
const months = [['Jul',8200,7900],['Aug',9100,8600],['Sep',7800,7500],['Oct',10400,9200],['Nov',9600,8100],['Dec',8900,5300]];
const money = v => '$' + v.toLocaleString('en-US', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2});
const sb = s => '<span class="badge ' + (s==='Paid'?'b-ok':s==='Due'?'b-warn':'b-bad') + '">' + s + '</span>';
function renderDash(){
  const sum = st => inv.filter(x => x.s===st).reduce((a,x)=>a+x.a,0);
  $('#kpis').innerHTML = '<div class="card stat"><span class="n">' + money(sum('Paid')) + '</span><span class="l">Paid (recent)</span></div><div class="card stat"><span class="n">' + money(sum('Due')) + '</span><span class="l">Due soon</span></div><div class="card stat"><span class="n">' + money(sum('Overdue')) + '</span><span class="l">Overdue</span></div><div class="card stat"><span class="n">' + stock.filter(s => s.q <= s.r).length + '</span><span class="l">Items low in stock</span></div>';
  const max = 11000, W = 520, H = 220, base = 185, left = 40, gw = (W-left-10)/months.length;
  let s = '<defs><linearGradient id="gInv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#1e40af"/></linearGradient><linearGradient id="gPaid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs><line x1="' + left + '" y1="' + base + '" x2="' + (W-5) + '" y2="' + base + '" stroke="#5d6f9c"/>';
  [0,5000,10000].forEach(v => { const y = base - v/max*(base-15); s += '<line x1="' + left + '" y1="' + y + '" x2="' + (W-5) + '" y2="' + y + '" stroke="rgba(160,190,255,.14)"/><text x="' + (left-5) + '" y="' + (y+4) + '" font-size="10" text-anchor="end" fill="#a9b6d3">' + (v/1000) + 'k</text>'; });
  months.forEach((m,k) => { const x = left + k*gw + 10; const h1 = m[1]/max*(base-15), h2 = m[2]/max*(base-15); s += '<rect x="' + x + '" y="' + (base-h1) + '" width="22" height="' + h1 + '" fill="url(#gInv)" class="chart-bar" style="animation-delay:' + (k*70) + 'ms" rx="3"><title>' + m[0] + ' invoiced ' + money(m[1]) + '</title></rect><rect x="' + (x+26) + '" y="' + (base-h2) + '" width="22" height="' + h2 + '" fill="url(#gPaid)" class="chart-bar" style="animation-delay:' + (k*70+35) + 'ms" rx="3"><title>' + m[0] + ' paid ' + money(m[2]) + '</title></rect><text x="' + (x+24) + '" y="' + (base+16) + '" font-size="11" text-anchor="middle" fill="#a9b6d3">' + m[0] + '</text>'; });
  $('#chart').innerHTML = s;
  $('#attn').innerHTML = inv.filter(x => x.s==='Overdue').map(x => '<li><strong>' + x.id + '</strong> · ' + esc(x.c) + '<br><span class="small muted">' + money(x.a) + ' · ' + x.days + ' days overdue</span></li>').join('') + stock.filter(x => x.q <= x.r).map(x => '<li><strong>' + esc(x.n) + '</strong><br><span class="small muted">Only ' + x.q + ' left (reorder at ' + x.r + ')</span></li>').join('');
}
function renderInv(){
  const f = $('#iflt').value;
  $('#invRows').innerHTML = inv.filter(x => f==='all' || x.s===f).map(x => '<tr><td>' + x.id + '</td><td>' + esc(x.c) + '</td><td>' + x.i + '</td><td>' + x.d + '</td><td>' + money(x.a) + '</td><td>' + sb(x.s) + '</td></tr>').join('');
}
function renderStock(){
  const low = $('#lowOnly').checked;
  $('#stkRows').innerHTML = stock.filter(x => !low || x.q <= x.r).map(x => '<tr><td>' + esc(x.n) + '</td><td>' + x.sku + '</td><td>' + x.q + '</td><td>' + x.r + '</td><td>' + money(x.p) + '</td><td>' + (x.q <= x.r ? '<span class="badge b-bad">Low stock</span>' : '<span class="badge b-ok">In stock</span>') + '</td></tr>').join('');
}
document.addEventListener('DOMContentLoaded', () => {
  renderDash(); renderInv(); renderStock();
  $('#iflt').addEventListener('change', renderInv);
  $('#lowOnly').addEventListener('change', renderStock);
  $('#remBtn').addEventListener('click', () => {
    const od = inv.filter(x => x.s==='Overdue');
    $('#remOut').innerHTML = od.map((x,k) => { const tone = x.days > 7 ? 'Our records show that invoice ' + x.id + ' for ' + money(x.a) + ' was due on ' + x.d + ' and is now ' + x.days + ' days overdue. Please arrange payment at your earliest convenience, or let us know if there is a problem with the invoice.' : 'A friendly reminder that invoice ' + x.id + ' for ' + money(x.a) + ' was due on ' + x.d + '. Please let us know if you have already sent payment.'; return '<div class="thread"><strong>' + esc(x.c) + '</strong> · ' + x.id + ' <span class="badge ' + (x.days>7?'b-bad':'b-warn') + '">' + (x.days>7?'Firm tone':'Friendly tone') + '</span><label for="rem-' + k + '" class="sr-only">Reminder draft for ' + esc(x.c) + '</label><textarea id="rem-' + k + '" style="margin-top:.4rem">Hello ' + esc(x.c) + ',\n\n' + tone + '\n\nThank you.</textarea><button type="button" class="small" data-copy="' + k + '" style="margin-top:.4rem">Mark as reviewed</button></div>'; }).join('');
  });
  $('#remOut').addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (b) { b.textContent = 'Reviewed ✓'; b.disabled = true; toast('Reminder marked as reviewed (not sent)'); } });
});
