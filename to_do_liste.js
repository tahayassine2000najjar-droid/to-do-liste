 const prompt = require('prompt-sync')();
let tasks = [];
const menu =`
=== To-Do List ===
1. Afficher les tâches
2. ajouter les tâches
3. Rechercher une tâche
4. Modifier une tâche
5. Supprimer une tâche
6. Marquer une tâche comme terminée
7. Afficher tâches terminées / en attente
0. Quitter
`
let compteur=0
function ajouter() {
  let description = prompt('entré un nouveau description: ');
  let titre = prompt('entré un nouveau titre: ');
  let data={
    id:compteur++,
    description:description,
    titre:titre
  }
  tasks.push(data)
console.log(tasks)
}
function afficher () {
    console.log(tasks)
}
function rechercher() {
    let titre_rechercher =prompt('entré le titre que vous chercher: ');
    const found = tasks.find(u=> u.title === titre_rechercher.toLowerCase())
    if(!found){
        console.log("n'existe pas !");
        return;
    }

    console.log(found)
}

function modifier() {
    let cible = parseInt(prompt("entré l'id que vous voulez modifié: "));
    const found = tasks.find(u=> u.id === cible)
    if(!found){
        console.log("n'existe pas !");
        return;
    }
    let Newdescription =prompt('éntré la nouvelle description: ')
    found.description=Newdescription;
    console.log(tasks) 
}

 function supprimer () {
    let cible = parseInt(prompt("entré l'id que vous voulez supprimer: "));
    const found = tasks.find(u=> u.id === cible)
    if(!found){
        console.log("n'existe pas !");
        return;
    }
    let index = tasks.indexOf(found)
    tasks.splice(index, 1);
    console.log(tasks);
}

function marquer (){
     let cible = parseInt(prompt("entré l'id que vous voulez marquer: "));
    const found = tasks.find(u=> u.id === cible)
    if(!found){
        console.log(`tâche not found`)
      }if(found){  
    let tâchee = prompt(' tâche terminé (true or false )?: ')
    if(tâchee ==="true"){
       console.log(`Tâche ajoutée avec succès ! `)
       return; 
    }else{
        console.log(`Tâche en attente `) 
    }
}
    } 
function menuPrincipale(){
while(true){
console.log(`${menu}`)
let operator = (prompt("entré votre operateur 1,2,3,4,5,6,7,ou 0 pour quitter: "));
        if (operator === "0"){
            console.log("vous avez quitter");    
            break ;
        }else{
        switch(operator){
         case"1":
        afficher();
         break;
         case"2":
        ajouter();
         break;
         case"3":
        rechercher();
         break;
         case"4":
        modifier();
         break;
         case"5":
        supprimer();
         break;
         case"6":;
        marquer()
         break;
         default:
      console.log(`error`)        
        }
        }

        }
        }
    menuPrincipale();    































































































// afficher = function() {
    
//     console.log(tasks);
// }
// rechercher = function() {
//     cible = parseInt(prompt('entré le titre du tâche rechercher: '))
//     const found = tasks.find(cible)
//        if (found=== "undefined"){
//         console.log(`tâche undefined`)
//        }else{
//      console.log(found)
//     }  
// }

// function modifier() {
//     cible = parseInt(prompt('entré le id du tâche rechercher: '))
//     const found = tasks.find(cible)
//        if (found=== "undefined"){
//         console.log(`tâche undefined`)
//        }else{
//         console.clear();
//         console.log()
//      console.log(found)
// }}
// marque_terminer = function() {
//     tâche0 = prompt('entré une nouvelle tâche: ')
//     console.log(tâche0);
//     array.push(tâche0);
// }
// supprimer = function() {
//     tâche0 = prompt('entré une nouvelle tâche: ')
//     console.log(tâche0);
//     array.push(tâche0);
// }
// terminer = function() {
//     tâche0 = prompt('entré une nouvelle tâche: ')
//     console.log(tâche0);
//     array.push(tâche0);
// }




















