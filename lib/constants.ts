export const EMOJIS_PERFIL = [
  '⭐', '⚡', '🔥', '🦁', '🎯',
  '🏆', '⚽', '🚀', '🌟', '🦋',
  '🐯', '🦊', '🐧', '🦅', '🐉',
  '🎮', '🎸', '🌈', '🏄', '🦄',
]

export const EMOJIS_GRUPO = [
  '🏆', '⚽', '🎉', '🔥', '⚡',
  '🌟', '🎯', '🚀', '🌈', '🦁',
  '🐯', '🦊', '🐧', '🦅', '🐉',
  '🎮', '🎸', '🏄', '🎭', '🦄',
]

export const SESSION_COOKIE = 'prode_user_id'

// June 11 2026 at noon ART (15:00 UTC) — special predictions lock
export const TOURNAMENT_CUTOFF = new Date('2026-06-11T15:00:00.000Z')

export const SPECIAL_CATEGORIES = [
  { id: 'CHAMPION',      label: 'Campeón',           points: 10, type: 'team'   as const },
  { id: 'RUNNER_UP',     label: 'Subcampeón',         points: 7,  type: 'team'   as const },
  { id: 'THIRD_PLACE',   label: 'Tercer puesto',      points: 5,  type: 'team'   as const },
  { id: 'GOLDEN_BOOT',   label: 'Goleador del torneo',points: 8,  type: 'text'   as const },
  { id: 'DISAPPOINTMENT',label: 'Equipo decepción',   points: 6,  type: 'team'   as const },
  { id: 'SURPRISE',      label: 'Equipo sorpresa',    points: 6,  type: 'team'   as const },
]

export const SPECIAL_POINTS: Record<string, number> = {
  CHAMPION: 10, RUNNER_UP: 7, THIRD_PLACE: 5,
  GOLDEN_BOOT: 8, DISAPPOINTMENT: 6, SURPRISE: 6,
}

export const GOLDEN_BOOT_PLAYERS = [
  'Kylian Mbappé', 'Erling Haaland', 'Lionel Messi', 'Cristiano Ronaldo',
  'Vinicius Jr', 'Lamine Yamal', 'Harry Kane', 'Bukayo Saka', 'Phil Foden',
  'Pedri', 'Gavi', 'Federico Valverde', 'Julián Álvarez', 'Rodrygo',
  'Raphinha', 'Darwin Núñez', 'Victor Osimhen', 'Romelu Lukaku',
  'Dušan Vlahović', 'Cody Gakpo',
]

export const TEAM_FLAG_CODES: Record<string, string> = {
  // Grupo A
  'México':               'mx',
  'Sudáfrica':            'za',
  'República de Corea':   'kr',
  'República Checa':      'cz',
  // Grupo B
  'Canadá':               'ca',
  'Bosnia y Herzegovina': 'ba',
  'Catar':                'qa',
  'Suiza':                'ch',
  // Grupo C
  'Brasil':               'br',
  'Marruecos':            'ma',
  'Haití':                'ht',
  'Escocia':              'gb-sct',
  // Grupo D
  'Estados Unidos':       'us',
  'Paraguay':             'py',
  'Australia':            'au',
  'Turquía':              'tr',
  // Grupo E
  'Alemania':             'de',
  'Curazao':              'cw',
  'Costa de Marfil':      'ci',
  'Ecuador':              'ec',
  // Grupo F
  'Países Bajos':         'nl',
  'Japón':                'jp',
  'Suecia':               'se',
  'Túnez':                'tn',
  // Grupo G
  'Bélgica':              'be',
  'Egipto':               'eg',
  'Irán':                 'ir',
  'Nueva Zelanda':        'nz',
  // Grupo H
  'España':               'es',
  'Cabo Verde':           'cv',
  'Arabia Saudí':         'sa',
  'Uruguay':              'uy',
  // Grupo I
  'Francia':              'fr',
  'Senegal':              'sn',
  'Irak':                 'iq',
  'Noruega':              'no',
  // Grupo J
  'Argentina':            'ar',
  'Argelia':              'dz',
  'Austria':              'at',
  'Jordania':             'jo',
  // Grupo K
  'Portugal':             'pt',
  'RD Congo':             'cd',
  'Uzbekistán':           'uz',
  'Colombia':             'co',
  // Grupo L
  'Inglaterra':           'gb-eng',
  'Croacia':              'hr',
  'Ghana':                'gh',
  'Panamá':               'pa',
}

// Equipos del fixture real del Mundial 2026 (nombres exactos del fixture)
export const TEAM_FLAGS: Record<string, string> = {
  // ── Grupo A ─────────────────────────────
  'México':              '🇲🇽',
  'Sudáfrica':           '🇿🇦',
  'República de Corea':  '🇰🇷',
  'República Checa':     '🇨🇿',
  // ── Grupo B ─────────────────────────────
  'Canadá':              '🇨🇦',
  'Bosnia y Herzegovina':'🇧🇦',
  'Catar':               '🇶🇦',
  'Suiza':               '🇨🇭',
  // ── Grupo C ─────────────────────────────
  'Brasil':              '🇧🇷',
  'Marruecos':           '🇲🇦',
  'Haití':               '🇭🇹',
  'Escocia':             '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  // ── Grupo D ─────────────────────────────
  'Estados Unidos':      '🇺🇸',
  'Paraguay':            '🇵🇾',
  'Australia':           '🇦🇺',
  'Turquía':             '🇹🇷',
  // ── Grupo E ─────────────────────────────
  'Alemania':            '🇩🇪',
  'Curazao':             '🇨🇼',
  'Costa de Marfil':     '🇨🇮',
  'Ecuador':             '🇪🇨',
  // ── Grupo F ─────────────────────────────
  'Países Bajos':        '🇳🇱',
  'Japón':               '🇯🇵',
  'Suecia':              '🇸🇪',
  'Túnez':               '🇹🇳',
  // ── Grupo G ─────────────────────────────
  'Bélgica':             '🇧🇪',
  'Egipto':              '🇪🇬',
  'Irán':                '🇮🇷',
  'Nueva Zelanda':       '🇳🇿',
  // ── Grupo H ─────────────────────────────
  'España':              '🇪🇸',
  'Cabo Verde':          '🇨🇻',
  'Arabia Saudí':        '🇸🇦',
  'Uruguay':             '🇺🇾',
  // ── Grupo I ─────────────────────────────
  'Francia':             '🇫🇷',
  'Senegal':             '🇸🇳',
  'Irak':                '🇮🇶',
  'Noruega':             '🇳🇴',
  // ── Grupo J ─────────────────────────────
  'Argentina':           '🇦🇷',
  'Argelia':             '🇩🇿',
  'Austria':             '🇦🇹',
  'Jordania':            '🇯🇴',
  // ── Grupo K ─────────────────────────────
  'Portugal':            '🇵🇹',
  'RD Congo':            '🇨🇩',
  'Uzbekistán':          '🇺🇿',
  'Colombia':            '🇨🇴',
  // ── Grupo L ─────────────────────────────
  'Inglaterra':          '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  'Croacia':             '🇭🇷',
  'Ghana':               '🇬🇭',
  'Panamá':              '🇵🇦',
}
