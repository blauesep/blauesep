const SERVICES=[{"id": "local", "name": "Local Taxi Ride", "category": "Local", "price": "From $18*", "desc": "Flexible local transportation concept for everyday city trips, errands, appointments, and residential pickups.", "image": "assets/services/local.svg"}, {"id": "airport", "name": "Airport Transfer", "category": "Airport", "price": "From $42*", "desc": "Scheduled airport pickup and drop-off concept with clear trip details and reservation information.", "image": "assets/services/airport.svg"}, {"id": "business", "name": "Business Ride", "category": "Business", "price": "From $35*", "desc": "Professional transportation concept for meetings, offices, hotels, and corporate travel.", "image": "assets/services/business.svg"}, {"id": "hotel", "name": "Hotel Transfer", "category": "Hotel", "price": "From $28*", "desc": "Convenient point-to-point transportation concept between hotels, airports, restaurants, and local destinations.", "image": "assets/services/hotel.svg"}, {"id": "event", "name": "Event Transportation", "category": "Events", "price": "From $39*", "desc": "Ride concept for concerts, weddings, conferences, social events, and entertainment venues.", "image": "assets/services/event.svg"}, {"id": "scheduled", "name": "Scheduled Ride", "category": "Scheduled", "price": "From $24*", "desc": "Advance reservation concept for passengers who want to plan pickup date, time, and destination.", "image": "assets/services/scheduled.svg"}];
let currentFilter="All";
const $=id=>document.getElementById(id);

function render(){
  const list=SERVICES.filter(s=>currentFilter==="All"||s.category===currentFilter);
  $("serviceGrid").innerHTML=list.map(s=>`
  <article class="card">
    <img src="${s.image}" alt="${s.name}">
    <div class="card-body">
      <div class="card-top"><h3>${s.name}</h3><b>${s.price}</b></div>
      <div class="cat">${s.category}</div>
      <p>${s.desc}</p>
      <button class="view" data-id="${s.id}">View Service</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  currentFilter=btn.dataset.filter;
  render();
}));

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b) return;
  const s=SERVICES.find(x=>x.id===b.dataset.id);
  $("mimg").src=s.image;
  $("mimg").alt=s.name;
  $("mcat").textContent=s.category;
  $("mname").textContent=s.name;
  $("mprice").textContent=s.price;
  $("mdesc").textContent=s.desc;
  $("modal").classList.add("open");
  $("overlay").classList.add("show");
});

function closeModal(){
  $("modal").classList.remove("open");
  $("overlay").classList.remove("show");
}

$("closeModal").onclick=closeModal;
$("overlay").onclick=closeModal;
$("mbook").onclick=closeModal;

$("rideForm").onsubmit=e=>{
  e.preventDefault();
  alert("Demo ride request submitted. Connect your official booking system before commercial use.");
};

$("contactForm").onsubmit=e=>{
  e.preventDefault();
  alert("Demo inquiry submitted. Connect your official contact workflow before commercial use.");
};

render();