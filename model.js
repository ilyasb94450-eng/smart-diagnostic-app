
// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a, b) {
  // Vérification des dimensions
  if (a.length !== 10 || b.length !== 10) {
    throw new Error("Chaque signature doit contenir 10 nombres.");
  }

  // Calcul de la distance euclidienne
  let somme = 0;

  for (let i = 0; i < 10; i++) {
    somme += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(somme);
}

function classify(samples, v, k, maxDistance) {
  // Vérification du nombre d'exemples
  if (samples.length < k) {
    throw new Error("Le nombre d'exemples est inférieur à k.");
  }

  // Calcul des distances sans modifier le tableau initial
  const voisins = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri croissant des distances
  voisins.sort((a, b) => a.d - b.d);

  // Sélection des k voisins les plus proches
  const proches = voisins.slice(0, k);

  // Comptage des votes pour chaque classe
  const votes = [0, 0, 0];

  for (const voisin of proches) {
    votes[voisin.label]++;
  }

  // Distance du voisin le plus proche
  const d = proches[0].d;

  // Recherche d'une majorité strictement supérieure à 50 %
  let label = -1;

  for (let i = 0; i < 3; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  // Rejet si la distance dépasse le seuil maximal
  if (d > maxDistance) {
    label = -1;
  }

  return {
    label: label,
    votes: votes,
    d: d
  };
}
