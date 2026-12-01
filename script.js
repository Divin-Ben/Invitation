
/*
  PERSONNALISATION DU MARIAGE
  Jonathan NTALISIRE KANEGA & TSHISEKE UPEM Hornecia
*/

const CONFIG = {
  bride: "Hornecia",
  
  groom: "Jonathan ",

  date: "DIMANCHE · 20 DÉCEMBRE · 2026",
  day: "20",
  year: "2026",

  venue: "Église Communauté Missionnaire Dieu est Bon (CMDB)",

  church: "Église Communauté Missionnaire Dieu est Bon (CMDB)",

  reception: "Salle polyvalente La Bonté · Bel Air, Chaussée",

  deadline: "À préciser",

  civilDate: "VENDREDI · 18 DÉCEMBRE · 2026",
  civilTime: "14h00",
  civilVenue: "Carrefour, avenue Gambela n° 93 · Référence Espace Bahalis",
  civilTheme: "Chocolat, beige et orange",

  religiousDate: "DIMANCHE · 20 DÉCEMBRE · 2026",
  religiousTime: "09h00",

  receptionDate: "DIMANCHE · 20 DÉCEMBRE · 2026",
  receptionTime: "18h00",

  dressCode: "FULL BLACK ELEGANCE",

  groomFamily: "Famille NTALISIRE",
  brideFamily: "Famille TSHISEKE",

  // Remplacer par l'URL Web App Google Apps Script après déploiement.
  scriptUrl: "COLLE_ICI_URL_WEB_APP"
};

// Noms des mariés
document.querySelectorAll('[data-name="bride"]').forEach(el => {
  el.textContent = CONFIG.bride;
});

document.querySelectorAll('[data-name="groom"]').forEach(el => {
  el.textContent = CONFIG.groom;
});

// Informations générales
document.querySelector('[data-date]').textContent = CONFIG.date;
document.querySelector('[data-day]').textContent = CONFIG.day;
document.querySelector('[data-year]').textContent = CONFIG.year;
document.querySelector('[data-venue]').textContent = CONFIG.venue;

// Programme
document.querySelector('[data-church]').textContent = CONFIG.church;
document.querySelector('[data-reception]').textContent = CONFIG.reception;

// Date limite de confirmation, si présente dans le HTML
const deadlineElement = document.querySelector('[data-deadline]');
if (deadlineElement) {
  deadlineElement.textContent = CONFIG.deadline;
}

// Formulaire RSVP
const form = document.getElementById("rsvpForm");
const statusBox = document.getElementById("formStatus");

if (form && statusBox) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (CONFIG.scriptUrl === "COLLE_ICI_URL_WEB_APP") {
      statusBox.textContent =
        "Le formulaire est prêt. Configure d'abord l'URL Google Apps Script dans script.js.";
      return;
    }

    const button = form.querySelector("button");
    button.disabled = true;
    button.textContent = "ENVOI EN COURS…";
    statusBox.textContent = "";

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await fetch(CONFIG.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body: new URLSearchParams(data).toString()
      });

      statusBox.textContent = "Merci ! Votre réponse a été envoyée.";
      form.reset();

    } catch (error) {
      statusBox.textContent =
        "L'envoi a échoué. Vérifiez votre connexion et réessayez.";

    } finally {
      button.disabled = false;
      button.textContent = "ENVOYER MA RÉPONSE";
    }
  });
}
