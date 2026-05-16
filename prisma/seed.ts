import { PrismaClient } from '@prisma/client'
import { generarFixture } from '../lib/fixture'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Sembrando base de datos...')

  await prisma.prediction.deleteMany()
  await prisma.match.deleteMany()
  await prisma.userGroup.deleteMany()
  await prisma.group.deleteMany()
  await prisma.user.deleteMany()

  const messi = await prisma.user.create({
    data: { username: 'Messi', emoji: '⭐', isAdmin: true },
  })
  const mbappe = await prisma.user.create({
    data: { username: 'Mbappé', emoji: '⚡' },
  })
  const neymar = await prisma.user.create({
    data: { username: 'Neymar', emoji: '🔥' },
  })
  const ronaldo = await prisma.user.create({
    data: { username: 'Ronaldo', emoji: '🦁' },
  })
  const iniesta = await prisma.user.create({
    data: { username: 'Iniesta', emoji: '🎯' },
  })

  const group1 = await prisma.group.create({
    data: {
      name: 'Los Campeones',
      emoji: '🏆',
      token: 'campeones-mundial-2026',
    },
  })

  const group2 = await prisma.group.create({
    data: {
      name: 'Amigos del Barrio',
      emoji: '⚽',
      token: 'amigos-barrio-2026',
    },
  })

  const group3 = await prisma.group.create({
    data: {
      name: 'La Hinchada',
      emoji: '🎉',
      token: 'la-hinchada-2026',
    },
  })

  await prisma.userGroup.createMany({
    data: [
      { userId: messi.id, groupId: group1.id, role: 'admin' },
      { userId: mbappe.id, groupId: group1.id, role: 'member' },
      { userId: neymar.id, groupId: group1.id, role: 'member' },
      { userId: ronaldo.id, groupId: group1.id, role: 'member' },
      { userId: messi.id, groupId: group2.id, role: 'admin' },
      { userId: iniesta.id, groupId: group2.id, role: 'member' },
      { userId: neymar.id, groupId: group2.id, role: 'member' },
      { userId: ronaldo.id, groupId: group3.id, role: 'admin' },
      { userId: mbappe.id, groupId: group3.id, role: 'member' },
      { userId: iniesta.id, groupId: group3.id, role: 'member' },
    ],
  })

  const fixture = generarFixture()
  await prisma.match.createMany({ data: fixture })

  console.log('✅ Base de datos sembrada exitosamente!')
  console.log(`   👤 Usuarios: 5 (Messi⭐ es admin)`)
  console.log(`   👥 Grupos: 3`)
  console.log(`   ⚽ Partidos: ${fixture.length} (fase de grupos)`)
  console.log()
  console.log('💡 Para iniciar sesión, ingresá username: Messi')
  console.log('💡 Messi tiene acceso al panel de admin en /admin')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
