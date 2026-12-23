// Habillage commun au bloc de la formation présentiel et aux blocs qui
// reprennent son style. Rassemblé ici pour qu'une retouche s'applique partout
// d'un coup, sans que les blocs divergent.
//
// Ces blocs étaient un « imprimé » (papier crème, trame de points) ; ce sont
// désormais des cartes blanches nettes, comme le reste du site. Les noms sont
// gardés parce que tous les blocs les importent ainsi.

export const PAPIER = '#ffffff'
export const ENCRE = '#333333'
// Couleur d'appui : l'accent noir du reste du site.
export const ROUGE = '#1a1812'

export const TRAME = 'none'

/** Fond de carte complet, à étaler sur un conteneur. */
export const fondPapier = {
  background: PAPIER,
  color: ENCRE,
}

export const TITRE = { fontFamily: '"Figtree", system-ui, sans-serif', fontWeight: 800, letterSpacing: '-0.01em' }
export const SERIF = { fontFamily: '"Figtree", system-ui, sans-serif', fontStyle: 'italic' }
export const MONO = { fontFamily: '"Figtree", system-ui, sans-serif' }
