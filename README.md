# Prode Mundial 2026 🏆⚽

App web para jugar el prode del Mundial 2026 con amigos. Fase 1: autenticación, grupos y links de invitación.

## Stack

- **Next.js 14** – App Router + Server Actions + TypeScript
- **Tailwind CSS** + **shadcn/ui** – estilos y componentes
- **Prisma** + **SQLite** – base de datos local
- **Cookies** – sesión sin contraseña

---

## Cómo correr el proyecto

### Requisitos previos

- Node.js 18.17 o superior
- npm 9 o superior

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar la base de datos

```bash
# Crear las tablas en SQLite
npx prisma db push

# Cargar datos de ejemplo (5 usuarios, 3 grupos)
npm run db:seed
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Setup rápido (un solo comando)

```bash
npm run setup
```

Este comando ejecuta `npm install`, genera el cliente de Prisma, crea la base de datos y carga el seed.

---

## Usuarios de prueba

Después del seed podés ingresar con cualquiera de estos usuarios (solo escribí el username, sin contraseña):

| Username | Avatar |
|----------|--------|
| Messi    | ⭐     |
| Mbappé   | ⚡     |
| Neymar   | 🔥     |
| Ronaldo  | 🦁     |
| Iniesta  | 🎯     |

---

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo en puerto 3000 |
| `npm run build` | Construye la app para producción |
| `npm run start` | Inicia el servidor de producción |
| `npm run db:push` | Crea/actualiza las tablas en la base de datos |
| `npm run db:seed` | Carga los datos de ejemplo |
| `npm run db:studio` | Abre Prisma Studio (explorador visual de la BD) |
| `npm run setup` | Setup completo desde cero |

---

## Estructura del proyecto

```
├── app/
│   ├── login/          # Página de login (sin contraseña)
│   ├── dashboard/      # Dashboard con los grupos del usuario
│   ├── group/[id]/     # Página de un grupo
│   └── join/[token]/   # Unirse a un grupo vía link
├── components/
│   ├── ui/             # Componentes shadcn/ui
│   ├── header.tsx      # Header con avatar y username
│   ├── login-form.tsx  # Formulario de login
│   ├── emoji-picker.tsx
│   ├── create-group-dialog.tsx
│   ├── group-card.tsx
│   ├── join-group-form.tsx
│   └── copy-link-button.tsx
├── lib/
│   ├── actions.ts      # Server Actions (login, crear grupo, unirse)
│   ├── auth.ts         # Manejo de sesión con cookies
│   ├── db.ts           # Cliente Prisma
│   ├── constants.ts    # Emojis predefinidos
│   └── utils.ts        # Utilidades (cn)
└── prisma/
    ├── schema.prisma   # Modelos User, Group, UserGroup
    └── seed.ts         # Datos de ejemplo
```

---

## Flujo de uso

1. **Login**: Ingresás tu username y elegís un avatar (emoji). Si el usuario no existe, se crea automáticamente.
2. **Dashboard**: Ves todos los grupos en los que participás. Podés crear un grupo nuevo.
3. **Crear grupo**: Elegís nombre y emoji. Se genera un link único de invitación.
4. **Invitar amigos**: Compartís el link `/join/[token]` con tus amigos.
5. **Unirse a grupo**: El amigo entra al link, ve la info del grupo y confirma que quiere unirse.

---

## Base de datos (Prisma Studio)

Para explorar y editar la base de datos visualmente:

```bash
npm run db:studio
```

Se abre en [http://localhost:5555](http://localhost:5555).
