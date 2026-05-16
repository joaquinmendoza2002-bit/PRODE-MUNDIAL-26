import { PrismaClient } from '@prisma/client'
import { generarFixture } from '../lib/fixture'

const prisma = new PrismaClient()

async function main() {
  console.log('🗑️  Borrando predicciones y partidos anteriores...')
  await prisma.prediction.deleteMany()
  await prisma.match.deleteMany()

  console.log('⚽ Cargando fixture real del Mundial 2026...')
  const fixture = generarFixture()
  await prisma.match.createMany({ data: fixture })

  console.log(`✅ ${fixture.length} partidos cargados en 12 grupos (A–L)`)
  console.log('   Usuarios y grupos conservados intactos.')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
