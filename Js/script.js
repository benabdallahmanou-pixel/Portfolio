//formulaire:
function verifier() {

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("email").value;
    let objet = document.getElementById("objet").value;
    let message = document.getElementById("message").value;

    let valide = true;
    //nom:
    if (nom == "") {
        document.getElementById("erreurNom").innerHTML =
        "Last name is required";
        valide = false;
    }
    else {
        document.getElementById("erreurNom").innerHTML = "";
    }
    //prenom:
    if (prenom == "") {
        document.getElementById("erreurPrenom").innerHTML =
        "First name is required";
        valide = false;
    }
    else {
        document.getElementById("erreurPrenom").innerHTML = "";
    }
    //email:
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
    //objet:
    if (objet == "") {
        document.getElementById("erreurObjet").innerHTML =
        "Please choose a subject";
        valide = false;
    }
    else {
        document.getElementById("erreurObjet").innerHTML = "";
    }
    //message:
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
    //feedback:
    if (valide == true) {

        document.getElementById("feedback").innerHTML =
        "Your message has been sent successfully!";

        document.getElementById("contactForm").reset();
    }
    return false;
}
//Caroussel:
var position = 1;//nb de card
function suivant()
{
    if (position == 1)
    {
        document.getElementById("card1").style.display = "none";
        document.getElementById("card2").style.display = "block";
        position = 2;
    }
    else if (position == 2)
    {
        document.getElementById("card2").style.display = "none";
        document.getElementById("card3").style.display = "block";
        position = 3;
    }
    else
    {
        document.getElementById("card3").style.display = "none";
        document.getElementById("card1").style.display = "block";
        position = 1;
    }
}
function precedent()
{
    if (position == 1)
    {
        document.getElementById("card1").style.display = "none";
        document.getElementById("card3").style.display = "block";
        position = 3;
    }
    else if (position == 3)
    {
        document.getElementById("card3").style.display = "none";
        document.getElementById("card2").style.display = "block";
        position = 2;
    }
    else
    {
        document.getElementById("card2").style.display = "none";
        document.getElementById("card1").style.display = "block";
        position = 1;
    }
}

