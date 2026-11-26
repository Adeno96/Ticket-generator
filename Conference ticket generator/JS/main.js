console.log("js linkato correttamentee");
//------ VARIABILI DATI INSERITI --------//
let avatarImage = document.getElementById("avatarImage");
console.log(avatarImage);
let fullName = document.getElementById("fullName");
console.log(fullName);
let email = document.getElementById("email");
console.log(email); //null(?)
let gitName = document.getElementById("gitName");
console.log(gitName);


//nota 1 - consolelog restiuiva null perche' mancava l'attributo defer su script js nel DOM (DocumentObjectModel)


//------------- GESTIONE EVENTO SUBMIT -------------//
let submit = document.getElementById("bottone");
console.log(submit);

submit.addEventListener("click", function () {
    //preventDefault();
    console.log("hai premuto!");
    console.log(fullName.value);
    console.log(email.value);
    console.log(gitName.value);

    //----- VARIABILI RIFERITO AI DATI IMMESSI -----//
    let dataNome = fullName.value;
    console.log(dataNome);
    let dataEmail = email.value;
    console.log(dataEmail);
    let dataGit = gitName.value;
    console.log(dataGit);


    //------- VARIABILI RIFERITI AI CAMPI TICKET -------//
    let nameTicket = document.getElementById('nameTicket');
    console.log(nameTicket);
    let emailTicket = document.getElementById("emailTicket");
    console.log(emailTicket);
    let gitNameTicket = document.getElementById("gitNameTicket");
    console.log(gitNameTicket);

    let hideTicket = document.getElementById("hideTicket");
    console.log(hideTicket);

    //-------- INSERIAMO I DATI MESSI NEGLI INPUT NEI CAMPI DEL TICKET --------//
    nameTicket.innerHTML = dataNome;
    emailTicket.innerHTML = dataEmail;
    gitNameTicket.innerHTML = dataGit;


    //------- GESTIONE ERRORI -------//
    let errorMsg = document.getElementsByClassName("errorMsg");
    console.log(errorMsg);

    let a;
    let b;

    //CAMPO FULL NAME
    if (fullName.value.match(/^[\p{L}]+(?:['’\- ][\p{L}]+)*$/u)) {
        console.log("campo fullName compilato correttamente");
        fullName.classList.remove("fullNameError");
        fullName.nextElementSibling.style.display = "";
        a = 5;
        console.log(a);

    } else {
        console.log("errore compilazione campo fullName");
        fullName.classList.add("fullNameError");
        fullName.nextElementSibling.style.display = "block";

    }

    //CAMPO EMAIL
    if (email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u)) {
        console.log("campo email compilato correttamente!");
        email.classList.remove("emailError");
        email.nextElementSibling.style.display = "";
        b = 5;
        console.log(b);
    } else {
        console.log("errore compilazione campo email");
        email.classList.add("emailError");
        email.nextElementSibling.style.display = "block";
    }

    //APPARIZIONE TICKET / FORM
    let form = document.getElementById("form");

    if (a + b === 10) {
        form.style.display = "none"
        hideTicket.style.display = "block";
    } else {
        console.log("i dati compilati non sono corretti");
    }

})



// gestire il ticket in modo che esca solo in assenza di errori input, trovare quindi il metodo di rilevare un errore all'interno del form alla quale poi associeremo una condizione per far apparire o meno il ticket
