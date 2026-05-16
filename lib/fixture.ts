// Fixture real del Mundial 2026 — 12 grupos × 4 equipos × 6 partidos = 72 partidos
// Horarios en UTC (hora argentina + 3h)

export function generarFixture() {
  return [
    // ─── JORNADA 1 ───────────────────────────────────────────────────────────

    // Grupo A
    { homeTeam: 'México',             awayTeam: 'Sudáfrica',         matchDate: new Date('2026-06-11T18:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 1 },
    { homeTeam: 'República de Corea', awayTeam: 'República Checa',   matchDate: new Date('2026-06-12T01:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 1 },
    // Grupo B
    { homeTeam: 'Canadá',             awayTeam: 'Bosnia y Herzegovina', matchDate: new Date('2026-06-12T18:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 1 },
    { homeTeam: 'Catar',              awayTeam: 'Suiza',              matchDate: new Date('2026-06-13T18:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 1 },
    // Grupo C
    { homeTeam: 'Brasil',             awayTeam: 'Marruecos',          matchDate: new Date('2026-06-13T21:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 1 },
    { homeTeam: 'Haití',              awayTeam: 'Escocia',            matchDate: new Date('2026-06-14T00:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 1 },
    // Grupo D
    { homeTeam: 'Estados Unidos',     awayTeam: 'Paraguay',           matchDate: new Date('2026-06-13T00:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 1 },
    { homeTeam: 'Australia',          awayTeam: 'Turquía',            matchDate: new Date('2026-06-14T03:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 1 },
    // Grupo E
    { homeTeam: 'Alemania',           awayTeam: 'Curazao',            matchDate: new Date('2026-06-14T16:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 1 },
    { homeTeam: 'Costa de Marfil',    awayTeam: 'Ecuador',            matchDate: new Date('2026-06-14T22:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 1 },
    // Grupo F
    { homeTeam: 'Países Bajos',       awayTeam: 'Japón',              matchDate: new Date('2026-06-14T19:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 1 },
    { homeTeam: 'Suecia',             awayTeam: 'Túnez',              matchDate: new Date('2026-06-15T01:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 1 },
    // Grupo G
    { homeTeam: 'Bélgica',            awayTeam: 'Egipto',             matchDate: new Date('2026-06-15T18:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 1 },
    { homeTeam: 'Irán',               awayTeam: 'Nueva Zelanda',      matchDate: new Date('2026-06-16T00:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 1 },
    // Grupo H
    { homeTeam: 'España',             awayTeam: 'Cabo Verde',         matchDate: new Date('2026-06-15T15:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 1 },
    { homeTeam: 'Arabia Saudí',       awayTeam: 'Uruguay',            matchDate: new Date('2026-06-15T21:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 1 },
    // Grupo I
    { homeTeam: 'Francia',            awayTeam: 'Senegal',            matchDate: new Date('2026-06-16T18:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 1 },
    { homeTeam: 'Irak',               awayTeam: 'Noruega',            matchDate: new Date('2026-06-16T21:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 1 },
    // Grupo J
    { homeTeam: 'Argentina',          awayTeam: 'Argelia',            matchDate: new Date('2026-06-17T00:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 1 },
    { homeTeam: 'Austria',            awayTeam: 'Jordania',           matchDate: new Date('2026-06-17T03:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 1 },
    // Grupo K
    { homeTeam: 'Portugal',           awayTeam: 'RD Congo',           matchDate: new Date('2026-06-17T16:00:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 1 },
    { homeTeam: 'Uzbekistán',         awayTeam: 'Colombia',           matchDate: new Date('2026-06-18T01:00:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 1 },
    // Grupo L
    { homeTeam: 'Inglaterra',         awayTeam: 'Croacia',            matchDate: new Date('2026-06-17T19:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 1 },
    { homeTeam: 'Ghana',              awayTeam: 'Panamá',             matchDate: new Date('2026-06-17T22:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 1 },

    // ─── JORNADA 2 ───────────────────────────────────────────────────────────

    // Grupo A
    { homeTeam: 'República Checa',    awayTeam: 'Sudáfrica',          matchDate: new Date('2026-06-18T15:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 2 },
    { homeTeam: 'México',             awayTeam: 'República de Corea', matchDate: new Date('2026-06-19T00:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 2 },
    // Grupo B
    { homeTeam: 'Suiza',              awayTeam: 'Bosnia y Herzegovina', matchDate: new Date('2026-06-18T18:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 2 },
    { homeTeam: 'Canadá',             awayTeam: 'Catar',              matchDate: new Date('2026-06-18T21:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 2 },
    // Grupo C
    { homeTeam: 'Escocia',            awayTeam: 'Marruecos',          matchDate: new Date('2026-06-19T21:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 2 },
    { homeTeam: 'Brasil',             awayTeam: 'Haití',              matchDate: new Date('2026-06-20T00:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 2 },
    // Grupo D
    { homeTeam: 'Estados Unidos',     awayTeam: 'Australia',          matchDate: new Date('2026-06-19T18:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 2 },
    { homeTeam: 'Turquía',            awayTeam: 'Paraguay',           matchDate: new Date('2026-06-20T03:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 2 },
    // Grupo E
    { homeTeam: 'Alemania',           awayTeam: 'Costa de Marfil',    matchDate: new Date('2026-06-20T19:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 2 },
    { homeTeam: 'Ecuador',            awayTeam: 'Curazao',            matchDate: new Date('2026-06-21T01:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 2 },
    // Grupo F
    { homeTeam: 'Países Bajos',       awayTeam: 'Suecia',             matchDate: new Date('2026-06-20T16:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 2 },
    { homeTeam: 'Túnez',              awayTeam: 'Japón',              matchDate: new Date('2026-06-21T03:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 2 },
    // Grupo G
    { homeTeam: 'Bélgica',            awayTeam: 'Irán',               matchDate: new Date('2026-06-21T18:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 2 },
    { homeTeam: 'Nueva Zelanda',      awayTeam: 'Egipto',             matchDate: new Date('2026-06-22T00:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 2 },
    // Grupo H
    { homeTeam: 'España',             awayTeam: 'Arabia Saudí',       matchDate: new Date('2026-06-21T15:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 2 },
    { homeTeam: 'Uruguay',            awayTeam: 'Cabo Verde',         matchDate: new Date('2026-06-21T21:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 2 },
    // Grupo I
    { homeTeam: 'Francia',            awayTeam: 'Irak',               matchDate: new Date('2026-06-22T20:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 2 },
    { homeTeam: 'Noruega',            awayTeam: 'Senegal',            matchDate: new Date('2026-06-22T23:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 2 },
    // Grupo J
    { homeTeam: 'Argentina',          awayTeam: 'Austria',            matchDate: new Date('2026-06-22T16:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 2 },
    { homeTeam: 'Jordania',           awayTeam: 'Argelia',            matchDate: new Date('2026-06-23T03:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 2 },
    // Grupo K
    { homeTeam: 'Portugal',           awayTeam: 'Uzbekistán',         matchDate: new Date('2026-06-23T16:00:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 2 },
    { homeTeam: 'Colombia',           awayTeam: 'RD Congo',           matchDate: new Date('2026-06-24T01:00:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 2 },
    // Grupo L
    { homeTeam: 'Inglaterra',         awayTeam: 'Ghana',              matchDate: new Date('2026-06-23T19:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 2 },
    { homeTeam: 'Panamá',             awayTeam: 'Croacia',            matchDate: new Date('2026-06-23T22:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 2 },

    // ─── JORNADA 3 (simultáneos por grupo) ───────────────────────────────────

    // Grupo A
    { homeTeam: 'República Checa',    awayTeam: 'México',             matchDate: new Date('2026-06-25T00:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 3 },
    { homeTeam: 'Sudáfrica',          awayTeam: 'República de Corea', matchDate: new Date('2026-06-25T00:00:00Z'), phase: 'grupos', matchGroup: 'A', matchday: 3 },
    // Grupo B
    { homeTeam: 'Suiza',              awayTeam: 'Canadá',             matchDate: new Date('2026-06-24T18:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 3 },
    { homeTeam: 'Bosnia y Herzegovina', awayTeam: 'Catar',            matchDate: new Date('2026-06-24T18:00:00Z'), phase: 'grupos', matchGroup: 'B', matchday: 3 },
    // Grupo C
    { homeTeam: 'Escocia',            awayTeam: 'Brasil',             matchDate: new Date('2026-06-24T21:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 3 },
    { homeTeam: 'Marruecos',          awayTeam: 'Haití',              matchDate: new Date('2026-06-24T21:00:00Z'), phase: 'grupos', matchGroup: 'C', matchday: 3 },
    // Grupo D
    { homeTeam: 'Turquía',            awayTeam: 'Estados Unidos',     matchDate: new Date('2026-06-26T01:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 3 },
    { homeTeam: 'Paraguay',           awayTeam: 'Australia',          matchDate: new Date('2026-06-26T01:00:00Z'), phase: 'grupos', matchGroup: 'D', matchday: 3 },
    // Grupo E
    { homeTeam: 'Curazao',            awayTeam: 'Costa de Marfil',    matchDate: new Date('2026-06-25T19:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 3 },
    { homeTeam: 'Ecuador',            awayTeam: 'Alemania',           matchDate: new Date('2026-06-25T19:00:00Z'), phase: 'grupos', matchGroup: 'E', matchday: 3 },
    // Grupo F
    { homeTeam: 'Japón',              awayTeam: 'Suecia',             matchDate: new Date('2026-06-25T22:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 3 },
    { homeTeam: 'Túnez',              awayTeam: 'Países Bajos',       matchDate: new Date('2026-06-25T22:00:00Z'), phase: 'grupos', matchGroup: 'F', matchday: 3 },
    // Grupo G
    { homeTeam: 'Egipto',             awayTeam: 'Irán',               matchDate: new Date('2026-06-27T02:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 3 },
    { homeTeam: 'Nueva Zelanda',      awayTeam: 'Bélgica',            matchDate: new Date('2026-06-27T02:00:00Z'), phase: 'grupos', matchGroup: 'G', matchday: 3 },
    // Grupo H
    { homeTeam: 'Cabo Verde',         awayTeam: 'Arabia Saudí',       matchDate: new Date('2026-06-26T23:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 3 },
    { homeTeam: 'Uruguay',            awayTeam: 'España',             matchDate: new Date('2026-06-26T23:00:00Z'), phase: 'grupos', matchGroup: 'H', matchday: 3 },
    // Grupo I
    { homeTeam: 'Noruega',            awayTeam: 'Francia',            matchDate: new Date('2026-06-26T18:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 3 },
    { homeTeam: 'Senegal',            awayTeam: 'Irak',               matchDate: new Date('2026-06-26T18:00:00Z'), phase: 'grupos', matchGroup: 'I', matchday: 3 },
    // Grupo J
    { homeTeam: 'Argelia',            awayTeam: 'Austria',            matchDate: new Date('2026-06-28T01:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 3 },
    { homeTeam: 'Jordania',           awayTeam: 'Argentina',          matchDate: new Date('2026-06-28T01:00:00Z'), phase: 'grupos', matchGroup: 'J', matchday: 3 },
    // Grupo K
    { homeTeam: 'Colombia',           awayTeam: 'Portugal',           matchDate: new Date('2026-06-27T22:30:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 3 },
    { homeTeam: 'RD Congo',           awayTeam: 'Uzbekistán',         matchDate: new Date('2026-06-27T22:30:00Z'), phase: 'grupos', matchGroup: 'K', matchday: 3 },
    // Grupo L
    { homeTeam: 'Panamá',             awayTeam: 'Inglaterra',         matchDate: new Date('2026-06-27T20:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 3 },
    { homeTeam: 'Croacia',            awayTeam: 'Ghana',              matchDate: new Date('2026-06-27T20:00:00Z'), phase: 'grupos', matchGroup: 'L', matchday: 3 },
  ]
}
