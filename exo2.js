// mélange un tableau et retourne une nouvelle version mélangée , il oppose deux personnes qui sont dans le tableau qui sont mélangées  
const array = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) { // parcours le tableau a l'envers
    const j = Math.floor(Math.random() * (i + 1)); // choisit un index aléatoire entre 0 et i
    [array[i], array[j]] = [array[j], array[i]]; // échange les éléments aux index i et j
  }
  return array; // retourne le tableau mélangé
}
// fonction pour faire en sorte d'afficher obligatoirement deux prénoms différents
function getTwoDifferentNames(arr) {
  const shuffled = shuffle(arr.slice()); // mélange une copie du tableau original
  return [shuffled[0], shuffled[1]]; // retourne les deux premiers éléments du tableau mélangé
}
const tab = shuffle(array);

const [name1, name2] = getTwoDifferentNames(array); // obtient deux prénoms différents
console.log("Selected names:", name1, "vs", name2); // affiche les prénoms sélectionnés 


