function verifier() {

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("email").value;
    let objet = document.getElementById("objet").value;
    let message = document.getElementById("message").value;

    let valide = true;

    if (nom == "") {
        document.getElementById("erreurNom").innerHTML =
        "Last name is required";
        valide = false;
    }
    else {
        document.getElementById("erreurNom").innerHTML = "";
    }

    if (prenom == "") {
        document.getElementById("erreurPrenom").innerHTML =
        "First name is required";
        valide = false;
    }
    else {
        document.getElementById("erreurPrenom").innerHTML = "";
    }

    if (email == "") {
        document.getElementById("erreurEmail").innerHTML =
        "Email is required";
        valide = false;
    }
    else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("erreurEmail").innerHTML =
        "Invalid email";
        valide = false;
    }
    else {
        document.getElementById("erreurEmail").innerHTML = "";
    }

    if (objet == "") {
        document.getElementById("erreurObjet").innerHTML =
        "Please choose a subject";
        valide = false;
    }
    else {
        document.getElementById("erreurObjet").innerHTML = "";
    }

    if (message == "") {
        document.getElementById("erreurMessage").innerHTML =
        "Message is required";
        valide = false;
    }
    else if (message.length < 20) {
        document.getElementById("erreurMessage").innerHTML =
        "Message must contain 20 characters";
        valide = false;
    }
    else {
        document.getElementById("erreurMessage").innerHTML = "";
    }

    if (valide == true) {

        document.getElementById("feedback").innerHTML =
        "Your message has been sent successfully!";

        document.getElementById("contactForm").reset();

    }

    return false;
}
