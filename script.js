// Récupération du formulaire
let formulaire = document.getElementById("formulaire");

// Écoute de l’envoi du formulaire
formulaire.addEventListener("submit", function(event){

    // Empêche le rechargement de la page
    event.preventDefault();

    // Récupération des valeurs
    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Vérification des champs vides
    if(nom === "" || email === "" || message === ""){

        alert("Veuillez remplir tous les champs.");

        return;

    }

    // Vérification de l’adresse email
    let emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailValide.test(email)){

        alert("Veuillez entrer une adresse e-mail valide.");

        return;

    }

    // Si tout est correct
    alert("Votre message a été envoyé avec succès !");

    // Réinitialisation du formulaire
    formulaire.reset();

});
function demanderMotDePasse(){
	let motDePasse = prompt ("Le mot de passe est dans le README:");
	if (motDePasse === "1234"){
		window.location.href = "assets/projets/index.html";
	}else{
		alert("Mot de passe incorrect");
	}
}

