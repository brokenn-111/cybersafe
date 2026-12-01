console.log("CyberSafe est lancé !");
function verifierPassword() {
    
    let password = document.getElementById("passwordInput").value;

    let result = document.getElementById("result");

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (password.length >= 12) {
        score++;
    }

    if (password.length >= 16) {
        score++;
    }

    if (score <= 1) {
        result.innerHTML = "Mot de passe faible";
        result.style.color = "red";
    }
    else if (score == 2) {
        result.innerHTML = "Mot de passe moyen";
        result.style.color = "orange";
    }
    else {
        result.innerHTML = "Mot de passe fort";
        result.style.color = "lightgreen";
    }
}

let questions = [
    {
        question: "Quel est le rôle principal d'un antivirus ?",
        choix: [
            "Créer des fichiers",
            "Détecter les logiciels malveillants",
            "Accélérer Internet"
        ],
        reponse: 1,
        explication: "Un antivirus détecte et bloque les logiciels malveillants."
    },

    {
        question: "Que signifie HTTPS ?",
        choix: [
            "Une connexion chiffrée",
            "Un site gratuit",
            "Un antivirus"
        ],
        reponse: 0,
        explication: "HTTPS permet de sécuriser les échanges entre le navigateur et le site."
    },

    {
        question: "Qu'est-ce qu'un pare-feu ?",
        choix: [
            "Un navigateur",
            "Un jeu informatique",
            "Un système qui contrôle le trafic réseau"
        ],
        reponse: 2,
        explication: "Le pare-feu contrôle les connexions réseau."
    },

    {
        question: "Que faut-il faire devant un lien inconnu ?",
        choix: [
            "Cliquer immédiatement",
            "Vérifier sa source avant de l'ouvrir",
            "Le partager avec ses amis"
        ],
        reponse: 1,
        explication: "Il faut vérifier la source pour éviter les liens dangereux."
    },

    {
        question: "Pourquoi faut-il mettre à jour ses applications ?",
        choix: [
            "Pour corriger les failles de sécurité",
            "Pour supprimer les mots de passe",
            "Pour désactiver Internet"
        ],
        reponse: 0,
        explication: "Les mises à jour corrigent notamment des problèmes de sécurité."
    }
];

let numeroQuestion = 0;
let score = 0;
let reponseDonnee = false;

function afficherQuestion() {

    let q = questions[numeroQuestion];

    document.getElementById("question").innerHTML =
        "Question " + (numeroQuestion + 1) + " : " + q.question;

    document.getElementById("choices").innerHTML = "";

    document.getElementById("feedback").innerHTML = "";

    document.getElementById("nextButton").style.display = "none";

    for (let i = 0; i < q.choix.length; i++) {

        document.getElementById("choices").innerHTML +=
            '<button class="btn btn-outline-info" onclick="verifierReponse(' + i + ')">' +
            q.choix[i] + '</button>';
    }
}

function verifierReponse(reponse) {

    if (reponseDonnee == true) {
        return;
    }

    reponseDonnee = true;

    let q = questions[numeroQuestion];

    if (reponse == q.reponse) {

        score++;

        document.getElementById("feedback").innerHTML =
            "Bonne réponse ! " + q.explication;

        document.getElementById("feedback").style.color = "lightgreen";

    } else {

        document.getElementById("feedback").innerHTML =
            "Mauvaise réponse. " + q.explication;

        document.getElementById("feedback").style.color = "orange";
    }

    document.getElementById("nextButton").style.display = "inline-block";
}

function questionSuivante() {

    numeroQuestion++;

    if (numeroQuestion < questions.length) {

        reponseDonnee = false;

        afficherQuestion();

    } else {

        document.getElementById("question").innerHTML =
            "Quiz terminé !";

        document.getElementById("choices").innerHTML = "";

        document.getElementById("feedback").innerHTML =
            "Votre score : " + score + " / " + questions.length;

        document.getElementById("nextButton").style.display = "none";
        document.getElementById("restartButton").style.display = "inline-block";
    }
}

afficherQuestion();
function recommencerQuiz() {

    numeroQuestion = 0;
    score = 0;
    reponseDonnee = false;

    document.getElementById("restartButton").style.display = "none";

    afficherQuestion();
}
function afficherMotDePasse() {
    let password = document.getElementById("passwordInput");

    if (password.type == "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

function analyserLien() {

    let lien = document.getElementById("linkInput").value;
    let resultat = document.getElementById("phishingResult");
    let details = document.getElementById("phishingDetails");

    let score = 0;
    let message = "";

    lien = lien.toLowerCase();

    if (lien == "") {
        resultat.innerHTML = "Veuillez entrer un lien.";
        resultat.style.color = "orange";
        details.innerHTML = "";

        let barre = document.getElementById("scoreBar");
        barre.style.width = "0%";
        barre.innerHTML = "";

        return;
    }

    // Vérifier HTTP
    if (lien.includes("http://")) {
        score++;
        message += "Le lien utilise HTTP.<br>";
    }

    // Vérifier le caractère @
    if (lien.includes("@")) {
        score++;
        message += "Le lien contient le caractère @.<br>";
    }

    // Vérifier la longueur
    if (lien.length > 75) {
        score++;
        message += "Le lien est très long.<br>";
    }

    // Vérifier les mots suspects
    if (
        lien.includes("verify") ||
        lien.includes("login") ||
        lien.includes("password") ||
        lien.includes("account") ||
        lien.includes("urgent")
    ) {
        score++;
        message += "Le lien contient des mots suspects.<br>";
    }

    resultat.innerHTML = "Score : " + score + " / 4";

    if (score == 0) {
        resultat.innerHTML += "<br>Aucun signe suspect détecté.";
        resultat.style.color = "lightgreen";
    }
    else if (score <= 2) {
        resultat.innerHTML += "<br>Lien potentiellement suspect.";
        resultat.style.color = "orange";
    }
    else {
        resultat.innerHTML += "<br>Lien très suspect !";
        resultat.style.color = "red";
    }

    if (message == "") {
        details.innerHTML = "Aucun indicateur détecté.";
    } else {
        details.innerHTML = message;
    }
    let barre = document.getElementById("scoreBar");

    barre.style.width = (score * 25) + "%";
    barre.innerHTML = score + " / 4";
}
