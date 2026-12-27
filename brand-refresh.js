/* Accessible fleet filters for the Ooty Cabz homepage. */
(function(){
 const filters=document.querySelectorAll('.fleet-filter');
 const cards=document.querySelectorAll('.refreshed-fleet .fleet');
 if(!filters.length||!cards.length)return;
 filters.forEach(function(button){
  button.addEventListener('click',function(){
   const selected=button.getAttribute('data-filter')||'all';
   filters.forEach(function(item){
    const active=item===button;
    item.classList.toggle('is-active',active);
    item.setAttribute('aria-pressed',String(active));
   });
   cards.forEach(function(card){
    const matches=selected==='all'||card.getAttribute('data-category')===selected;
    card.hidden=!matches;
   });
  });
 });
})();
