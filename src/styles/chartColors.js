// Couleurs des graphiques. Recharts dessine en SVG et attend ses couleurs
// dans des props JavaScript : il ne peut pas lire les variables Sass.
// Elles sont donc regroupées ici, à garder identiques à _variables.scss.

export const CHART_COLORS = {
  red: '#ff0101', // $red : radar
  redBars: '#e60000', // $red-chart : barres des calories
  redScore: '#ff0000', // arc du score (rouge de la maquette)
  dark: '#282d30', // $dark : barres du poids
  white: '#ffffff',
  black: '#000000',
  grid: '#dedede',
  axisText: '#9b9eac',
  cursor: 'rgba(196, 196, 196, 0.5)',
  whiteTransparent: 'rgba(255, 255, 255, 0.5)',
}
