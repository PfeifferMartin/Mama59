document.addEventListener('DOMContentLoaded',function(){
  const btn=document.getElementById('revealBtn');
  // reveal sections when clicking the new button
  if(btn){
    btn.addEventListener('click',function(){
      btn.disabled=true;
      btn.textContent='Viel Spaß!';
      const header = document.querySelector('header.reveal');
      const mainSections = Array.from(document.querySelectorAll('main section.reveal'));
      if(header) header.classList.add('visible');
      mainSections.forEach((el,i)=> setTimeout(()=> el.classList.add('visible'), i*450 + 150));
      launchConfetti(40);
    });
  }

  // Leaflet map with route from Salzburg to München
  if(window.L && document.getElementById('map')){
    try{
      const map = L.map('map', {scrollWheelZoom:false}).setView([48.5,12.0],7);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);
      const salzburg = [47.8095,13.0550];
      const bavariaFilmstadt = [48.058,11.548];
      const hellabrunn = [48.110,11.577];
      // markers
      L.marker(salzburg).addTo(map).bindPopup('<strong>Abfahrt: Salzburg</strong>');
      L.marker(bavariaFilmstadt).addTo(map).bindPopup('<strong>Bavaria Filmstadt</strong>');
      L.marker(hellabrunn).addTo(map).bindPopup('<strong>Tierpark Hellabrunn</strong>');
      // route polyline (approximate straight segments)
      const route = [salzburg, bavariaFilmstadt, hellabrunn];
      L.polyline(route, {color: '#ff7aa2', weight:4, opacity:0.8}).addTo(map);
      map.fitBounds(L.polyline(route).getBounds(),{padding:[40,40]});
    }catch(e){console.warn('Leaflet init failed',e)}
  }
});

function launchConfetti(amount){
  for(let i=0;i<amount;i++){
    const c=document.createElement('div');
    c.className='confetti';
    c.style.left=Math.random()*100+'%';
    c.style.background=color();
    c.style.transform=`rotate(${Math.random()*360}deg)`;
    c.style.top=(-10-Math.random()*10)+'%';
    document.body.appendChild(c);
    // force reflow then show
    void c.offsetWidth;
    c.classList.add('show');
    // remove after animation
    setTimeout(()=>c.remove(),1800+Math.random()*600);
  }
}

function color(){
  const palette=['#ff7aa2','#ffd57a','#9be7ff','#b8ffa8','#f6b7ff'];
  return palette[Math.floor(Math.random()*palette.length)];
}


