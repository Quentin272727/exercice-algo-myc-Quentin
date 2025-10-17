function price(d, seuil) {
  let s = 0, c = 0, moyenne = {}; //initie les valeurs a 0
  for (let i = 0; i < d.length; i++) { // parcours les chaines de caractères
    let it = d[i]; // initialise la tableau d'achat 
    if (it.price > seuil) { // si le prix est supérieur au seuil
      s += it.price; // on ajoute le prix au total
      c++; // on incrémente le compteur , car c represente le nombre d'éléments au dessus du seuil
      if (!moyenne[it.c]) {
        moyenne[it.c] = 1;
      } else {
        moyenne[it.c]++;
      }
    }
  }
  let a = s / c;
  let moyennec = null, moyennev = 0;
  for (let k in moyenne) {
    if (moyenne[k] > moyennev) {
      moyennev = moyenne[k];
      moyennec = k;
    }
  }
  console.log("avg:", a, "top:", moyennec);
}
 prix([ // il s'agit du tableau d'achat
  { price: 50, c: "tech" },
  { price: 120, c: "clothes" },
  { price: 300, c: "tech" },
  { price: 90, c: "home" },
  { price: 500, c: "tech" },
], 100);
