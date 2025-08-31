import { isValidPartner } from "./utils.js";
let partners = []; // Globalna promenljiva za rad sa partnerima



export function addPartner(newPartner) {
  if (!isValidPartner(newPartner)) {
    alert("Molimo unesite sve podatke ispravno.");
    return false;
  }

  const exists = partners.some(p => p.id === newPartner.id)
  if(exists){
    alert("Partner sa ovim ID-om vec postoji")
    return false
  }

  partners.push(newPartner);
  localStorage.setItem("partners", JSON.stringify(partners));
  renderPartners(partners);
  return true;
}



//  Učitavanje partnera iz localStorage-a ili JSON fajla
export async function loadPartners() {
  const stored = localStorage.getItem("partners");

  if (stored) {
   try{
    const parsed = JSON.parse(stored)
    partners = parsed.filter(isValidPartner)
    renderPartners(partners)
    return
   }catch (err)
   {
    console.warn("Nevalidan JSON u localStorage-u", err)
    localStorage.removeItem("partners")
   }
  }

  try {
    const res = await fetch("data/partners.json");
    let json  = await res.json();
    
    json = json.map( p => ({
      ...p,
      id: parseInt(p.id),
      name: p.name || p.naziv || "",
      place: p.place || p.mesto || "",
      cooperation: parseFloat(p.cooperation || p.saradnjaRSD || 0),
      pib: parseInt(p.pib)
    }))
  
    const valid = json.filter(isValidPartner)
    partners = valid;
    localStorage.setItem("partners", JSON.stringify(valid))
    renderPartners(valid)
  } catch (err){
    console.error("Greska pri ucitavanju partnera", err)
  }
 
}

//  Renderovanje partnera u tabelu
export function renderPartners(partnersArray) {
  if (!Array.isArray(partnersArray)) {
    // console.log("Renderujem partnere:", partnersArray);

    console.warn("renderPartners očekuje niz, dobio:", partnersArray);
    return;


  }

  const validPartners = partnersArray.filter(isValidPartner);
  console.table(validPartners); // pregled u konzoli

  const tbody = document.querySelector("#partnersTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (validPartners.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">Nema partnera za prikaz.</td>`;
    tbody.appendChild(row);
    return;
  }

  validPartners.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.place}</td>
      <td>${p.cooperation}</td>
      <td>${p.pib}</td>
    `;
    tbody.appendChild(row);
  });
}

//  Prikaz forme za dodavanje partnera
document.getElementById("addPartnerBtn").addEventListener("click", () => {
  document.getElementById("partnerForm").style.display = "block";
});

//  Dodavanje novog partnera sa validacijom
document.getElementById("partnerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const newPartner = {
    id: parseInt(document.getElementById("partnerId").value),
    name: document.getElementById("partnerName").value.trim(),
    place: document.getElementById("partnerPlace").value.trim(),
    cooperation: parseFloat(document.getElementById("partnerCooperation").value),
    pib: parseInt(document.getElementById("partnerPib").value)
  };

  // Validacija unosa
  if (!isValidPartner(newPartner)) {
    alert("Molimo unesite sve podatke ispravno.");
    return;
  }

  if (addPartner(newPartner)) {
      e.target.reset();
      e.target.style.display = "none";
  }
});


