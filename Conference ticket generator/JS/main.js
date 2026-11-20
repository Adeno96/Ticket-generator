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

//-------- SUBMIT --------//
let submit = document.getElementById("bottone");
console.log(submit);

submit.addEventListener("click", function () {
    //preventDefault();
    console.log("hai premuto!");
    console.log(fullName.value);
    console.log(email.value);
    console.log(gitName.value);

    //----- VARIABILI PER ARRAY -----//
    let dataNome = fullName.value;
    console.log(dataNome);
    let dataEmail = email.value;
    console.log(dataEmail);
    let dataGit = gitName.value;
    console.log(dataGit);

    //------- ARRAY -------//
    let datiUtente = [dataNome, dataEmail, dataGit];
    console.log(datiUtente);

    //------- TICKET -------//
    let nameTicket = document.getElementById('nameTicket');
    console.log(nameTicket);
    let emailTicket = document.getElementById("emailTicket");
    console.log(emailTicket);
    let gitNameTicket = document.getElementById("gitNameTicket");
    console.log(gitNameTicket);

    let ticket = document.getElementById("ticket");

    nameTicket.innerHTML = dataNome;
    emailTicket.innerHTML = dataEmail;
    gitNameTicket.innerHTML = dataGit;
    ticket.style.display="block";
})

