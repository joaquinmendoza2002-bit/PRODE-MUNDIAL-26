import {
  Target, Check, Minus, X, Trophy, Medal, Award, Crosshair,
  TrendingDown, Sparkles, Clock, ShieldCheck, Eye, CloudLightning,
  HelpCircle, Clover, Info,
} from 'lucide-react'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-lg font-black uppercase tracking-widest text-white/60">
        {title}
      </h2>
      {children}
    </div>
  )
}

function RuleCard({
  icon,
  iconColor,
  pts,
  ptsColor,
  title,
  description,
}: {
  icon: React.ReactNode
  iconColor: string
  pts: string
  ptsColor: string
  title: string
  description: string
}) {
  return (
    <div className="glass flex items-center gap-4 rounded-2xl px-4 py-3.5">
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
        style={{ background: `${iconColor}18`, border: `1px solid ${iconColor}30` }}
      >
        <span style={{ color: iconColor }}>{icon}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-bold text-white/85">{title}</p>
        <p className="text-xs text-white/35">{description}</p>
      </div>
      <span
        className="flex-shrink-0 rounded-full px-2.5 py-0.5 text-sm font-black"
        style={{ background: `${ptsColor}15`, color: ptsColor, border: `1px solid ${ptsColor}30` }}
      >
        {pts}
      </span>
    </div>
  )
}

function BadgeCard({
  icon,
  color,
  name,
  description,
}: {
  icon: React.ReactNode
  color: string
  name: string
  description: string
}) {
  return (
    <div
      className="glass flex items-start gap-3 rounded-2xl px-4 py-3.5"
      style={{ borderTop: `2px solid ${color}50` }}
    >
      <div
        className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
        style={{ background: `${color}15`, border: `1px solid ${color}25` }}
      >
        <span style={{ color }}>{icon}</span>
      </div>
      <div>
        <p className="font-bold text-white/85">{name}</p>
        <p className="text-xs text-white/35">{description}</p>
      </div>
    </div>
  )
}

export function Reglamento() {
  return (
    <div className="space-y-8 pb-4">

      {/* Points system */}
      <Section title="Sistema de puntos — Partidos">
        <RuleCard
          icon={<Check className="h-5 w-5" />}
          iconColor="#00ff87"
          pts="+3 pts"
          ptsColor="#00ff87"
          title="Resultado exacto"
          description="Acertás el marcador completo. Ej: predecís 2-1 y termina 2-1."
        />
        <RuleCard
          icon={<Minus className="h-5 w-5" />}
          iconColor="#00d4ff"
          pts="+2 pts"
          ptsColor="#00d4ff"
          title="Diferencia de goles correcta"
          description="La diferencia es la misma. Ej: predecís 3-1 y termina 2-0 (ambos +2)."
        />
        <RuleCard
          icon={<Target className="h-5 w-5" />}
          iconColor="#fbbf24"
          pts="+1 pt"
          ptsColor="#fbbf24"
          title="Solo el ganador o empate"
          description="Acertás quién gana (o que empata) pero no la diferencia."
        />
        <RuleCard
          icon={<X className="h-5 w-5" />}
          iconColor="#f87171"
          pts="+0 pts"
          ptsColor="#f87171"
          title="Predicción errónea"
          description="El resultado no coincide en ningún aspecto."
        />
      </Section>

      {/* Special predictions */}
      <Section title="Predicciones especiales del torneo">
        <div className="glass overflow-hidden rounded-2xl">
          {[
            { icon: <Trophy className="h-4 w-4" />, color: '#ffd700', label: 'Campeón',            pts: 10 },
            { icon: <Medal className="h-4 w-4" />,  color: '#c0c0c0', label: 'Subcampeón',          pts: 7  },
            { icon: <Award className="h-4 w-4" />,  color: '#cd7f32', label: 'Tercer puesto',       pts: 5  },
            { icon: <Crosshair className="h-4 w-4" />, color: '#00ff87', label: 'Goleador del torneo', pts: 8 },
            { icon: <TrendingDown className="h-4 w-4" />, color: '#f87171', label: 'Equipo decepción', pts: 6 },
            { icon: <Sparkles className="h-4 w-4" />, color: '#a78bfa', label: 'Equipo sorpresa',   pts: 6  },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? 'border-t border-white/5' : ''}`}
            >
              <span style={{ color: item.color }}>{item.icon}</span>
              <span className="flex-1 text-sm font-semibold text-white/80">{item.label}</span>
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-black"
                style={{ background: `${item.color}15`, color: item.color }}
              >
                +{item.pts} pts
              </span>
            </div>
          ))}
        </div>
        <div className="glass flex items-start gap-3 rounded-xl px-4 py-3 text-xs text-white/35">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-white/25" />
          Las predicciones especiales se cierran el <strong className="text-white/50">11 de junio a las 12:00 hs (ART)</strong>, cuando arranca el torneo.
        </div>
      </Section>

      {/* Badges */}
      <Section title="Badges">
        <BadgeCard
          icon={<Eye className="h-4 w-4" />}
          color="#a78bfa"
          name="El Vidente"
          description="Acertaste 5 resultados exactos consecutivos. Clarividencia pura."
        />
        <BadgeCard
          icon={<CloudLightning className="h-4 w-4" />}
          color="#f87171"
          name="La Mufa"
          description="10 predicciones incorrectas seguidas. El equipo que elegís siempre pierde."
        />
        <BadgeCard
          icon={<HelpCircle className="h-4 w-4" />}
          color="#fbbf24"
          name="El Gallina"
          description="Cerraste la fase de grupos sin ningún resultado exacto. Jugaste a lo seguro."
        />
        <BadgeCard
          icon={<Clover className="h-4 w-4" />}
          color="#00ff87"
          name="¡Qué ojete!"
          description="Ganaste el grupo sin haber predicho correctamente el campeón. La suerte existe."
        />
      </Section>

      {/* General rules */}
      <Section title="Reglas generales">
        <div className="glass space-y-0 overflow-hidden rounded-2xl">
          {[
            {
              icon: <Clock className="h-4 w-4" />,
              color: '#00d4ff',
              text: 'Las predicciones se cierran automáticamente cuando empieza cada partido.',
            },
            {
              icon: <ShieldCheck className="h-4 w-4" />,
              color: '#fbbf24',
              text: 'Solo el administrador del prode puede cargar los resultados.',
            },
            {
              icon: <Trophy className="h-4 w-4" />,
              color: '#00ff87',
              text: 'Los puntos se calculan y actualizan automáticamente ni bien el admin carga el resultado.',
            },
            {
              icon: <Sparkles className="h-4 w-4" />,
              color: '#a78bfa',
              text: 'Los puntos de las predicciones especiales se suman al ranking general.',
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 px-4 py-3.5 ${i > 0 ? 'border-t border-white/5' : ''}`}
            >
              <span className="mt-0.5 flex-shrink-0" style={{ color: item.color }}>
                {item.icon}
              </span>
              <p className="text-sm text-white/55">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
