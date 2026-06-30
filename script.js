// récupération DOM


let inputNom =
document.getElementById("inputNom");


let inputEmail =
document.getElementById("inputEmail");


let inputTelephone =
document.getElementById("inputTelephone");


let inputProfil =
document.getElementById("inputProfil");


let inputCompetences =
document.getElementById("inputCompetences");





let cvNom =
document.getElementById("cvNom");


let cvEmail =
document.getElementById("cvEmail");


let cvTelephone =
document.getElementById("cvTelephone");


let cvProfil =
document.getElementById("cvProfil");


let cvCompetences =
document.getElementById("cvCompetences");






// affichage dynamique


function afficherCV(){


cvNom.innerText = inputNom.value;


cvEmail.innerText = inputEmail.value;


cvTelephone.innerText = inputTelephone.value;


cvProfil.innerText = inputProfil.value;




cvCompetences.innerHTML="";



let liste =

inputCompetences.value.split(",");



liste.forEach(function(comp){


let li = document.createElement("li");


li.innerText = comp;


cvCompetences.appendChild(li);



});



}





// bouton générer


document

.getElementById("btnGenerer")

.addEventListener("click",function(){



if(inputNom.value=="" ||

inputEmail.value==""){


alert("Veuillez remplir le nom et l'email");


}

else{


afficherCV();


alert("CV généré avec succès");


}



});





// aperçu temps réel


inputNom.addEventListener("input",afficherCV);


inputEmail.addEventListener("input",afficherCV);


inputTelephone.addEventListener("input",afficherCV);


inputProfil.addEventListener("input",afficherCV);


inputCompetences.addEventListener("input",afficherCV);







// photo profil


document

.getElementById("inputPhoto")

.addEventListener("change",function(){


let image = URL.createObjectURL(this.files[0]);


document.getElementById("photoCV").src=image;



});






// thème sombre


document

.getElementById("theme")

.addEventListener("click",function(){


document.body.classList.toggle("sombre");


});







// export PDF


document

.getElementById("pdf")

.addEventListener("click",function(){


window.print();


});

