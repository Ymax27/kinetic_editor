// Composant React correspondant
const CercleCSS = ({ pourcentage = 0, taille = 150, couleur = '#3B82F6' }) => {
  return (
    <div 
      className="cercle-progressif flex flex-col"
      style={{
        width: taille,
        height: taille,
        '--pourcentage': pourcentage,
        '--couleur': couleur
      }}
    >
      <span className="percent">{Math.round(pourcentage)}%</span>
      <span className="uppercase opacity-40 ">Health score</span>
    </div>
  );
};

export default CercleCSS;