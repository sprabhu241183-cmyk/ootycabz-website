(function(){
const root=document.createElement('div');root.id='oc-concierge';root.innerHTML='<section id="oc-concierge-panel" role="dialog" aria-label="Ooty trip planner" aria-modal="false"><button class="oc-close" type="button" aria-label="Close">×</button><h2>Plan your Nilgiris trip</h2><p>Tell us your travel details. We will prepare a WhatsApp enquiry for the Ooty Cabz team.</p><form id="oc-trip-form"><label for="oc-pickup">Pickup location *</label><input id="oc-pickup" required placeholder="Example: Ooty Bus Stand"><label for="oc-drop">Drop / sightseeing circuit *</label><select id="oc-drop" required><option value="">Choose your trip</option><option>Ooty Local Sightseeing</option><option>Pykara Sightseeing</option><option>Coonoor Sightseeing</option><option>Mudumalai Tour</option><option>Avalanche Lake Tour</option><option>Coimbatore Airport Transfer</option><option>Mettupalayam Railway Station Transfer</option><option>Outstation / Custom Trip</option></select><label for="oc-date">Travel date *</label><input id="oc-date" type="date" required><label for="oc-time">Pickup time *</label><input id="oc-time" type="time" required><label for="oc-passengers">Number of passengers *</label><input id="oc-passengers" type="number" min="1" max="50" required placeholder="How many travellers?"><label for="oc-vehicle">Preferred vehicle *</label><select id="oc-vehicle" required><option value="">Choose vehicle</option><option>Sedan</option><option>Ertiga</option><option>Innova</option><option>Innova Crysta / Hycross</option><option>Tempo Traveller / Force Urbania</option><option>Please recommend a vehicle</option></select><button class="action" type="submit">Continue on WhatsApp</button></form><div class="oc-note">This is an enquiry, not a confirmed booking. Fare and vehicle availability will be checked by Ooty Cabz. No payment is collected here.</div></section><button id="oc-concierge-toggle" type="button" aria-expanded="false">✦ Plan my Ooty trip</button>';
document.body.appendChild(root);
const panel=root.querySelector('#oc-concierge-panel'),toggle=root.querySelector('#oc-concierge-toggle');
function setOpen(open){panel.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));}
toggle.addEventListener('click',()=>setOpen(!panel.classList.contains('open')));
root.querySelector('.oc-close').addEventListener('click',()=>setOpen(false));
const date=root.querySelector('#oc-date');const now=new Date();date.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
root.querySelector('#oc-trip-form').addEventListener('submit',function(e){e.preventDefault();const v=id=>root.querySelector('#oc-'+id).value.trim();const fields={pickup:v('pickup'),drop:v('drop'),date:v('date'),time:v('time'),passengers:v('passengers'),vehicle:v('vehicle')};if(Object.values(fields).some(x=>!x)){alert('Please complete all six trip details.');return;}if(fields.date<date.min){alert('Please choose today or a future date.');return;}const msg='Hello Ooty Cabz, I would like to plan a Nilgiris trip.\n\nPickup: '+fields.pickup+'\nDrop / Circuit: '+fields.drop+'\nDate: '+fields.date+'\nTime: '+fields.time+'\nPassengers: '+fields.passengers+'\nPreferred vehicle: '+fields.vehicle+'\n\nPlease check vehicle availability and share your exact fare. I understand this is not yet a confirmed booking.';window.open('https://wa.me/919650847369?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');});

/* Keep floating helpers from covering footer/contact details on small screens. */
const footer=document.querySelector('.footer');
if(footer && 'IntersectionObserver' in window){
 const floating=root;
 const install=document.getElementById('pwaInstall');
 const io=new IntersectionObserver(entries=>{
   const visible=entries.some(entry=>entry.isIntersecting);
   floating.style.visibility=visible?'hidden':'visible';
   floating.style.pointerEvents=visible?'none':'auto';
   if(install){install.style.visibility=visible?'hidden':'';install.style.pointerEvents=visible?'none':'';}
 },{root:null,threshold:0.08});
 io.observe(footer);
}
})();