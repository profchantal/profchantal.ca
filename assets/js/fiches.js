/* Recherche progressive, aucun service ni stockage externe. */
(() => {
 const form = document.getElementById('fiche-filtre');
 if (!form) return;
 const q = document.getElementById('fiche-recherche'), phase = document.getElementById('fiche-phase');
 const groups = [...document.querySelectorAll('.v24-fiche-group')];
 const norm = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const filter = () => {
   const terms = norm(q.value).split(/\s+/).filter(Boolean); let count = 0;
   for (const g of groups) {
     let visible = 0;
     for (const li of g.querySelectorAll('[data-fiche]')) {
       const match = (!phase.value || g.dataset.phase === phase.value) && terms.every(t => norm(li.dataset.search).includes(t));
       li.hidden = !match; if (match) visible++;
     }
     g.hidden = visible === 0; count += visible;
   }
   document.getElementById('fiche-count').textContent = count + (count === 1 ? ' notice' : ' notices');
   document.getElementById('fiche-vide').hidden = count !== 0;
 };
 q.addEventListener('input', filter); phase.addEventListener('change', filter);
 document.getElementById('fiche-reset').addEventListener('click', () => { q.value=''; phase.value=''; filter(); q.focus(); });
 form.hidden = false;
 filter();
})();
