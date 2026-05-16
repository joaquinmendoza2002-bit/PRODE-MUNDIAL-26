export function calcularPuntos(
  predHome: number,
  predAway: number,
  realHome: number,
  realAway: number,
): number {
  if (predHome === realHome && predAway === realAway) return 3

  const predDiff = predHome - predAway
  const realDiff = realHome - realAway
  if (predDiff === realDiff) return 2

  if (Math.sign(predDiff) === Math.sign(realDiff)) return 1

  return 0
}

export function calcularPuntosUsuario(
  predicciones: Array<{
    homeGoals: number
    awayGoals: number
    match: { homeGoals: number | null; awayGoals: number | null }
  }>,
): number {
  return predicciones.reduce((total, pred) => {
    if (pred.match.homeGoals === null || pred.match.awayGoals === null) return total
    return total + calcularPuntos(pred.homeGoals, pred.awayGoals, pred.match.homeGoals, pred.match.awayGoals)
  }, 0)
}
