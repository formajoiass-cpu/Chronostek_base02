import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * GET /api/inovacao/projects
 * Lista projetos da empresa
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get('companyId')

    if (!companyId) {
      return NextResponse.json({ error: 'companyId é obrigatório' }, { status: 400 })
    }

    const projects = await prisma.project.findMany({
      where: { companyId },
      include: {
        contract: { select: { id: true, title: true } },
        client: { select: { id: true, name: true } },
        owner: { select: { id: true, name: true } },
        timesheets: {
          select: {
            hours: true,
            user: { select: { name: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Calcular margem para cada projeto
    const projectsWithMargin = projects.map(project => {
      const totalHours = project.timesheets.reduce((sum, ts) => sum + ts.hours, 0)
      // Assumindo custo por hora de R$ 50 (pode ser configurável)
      const estimatedCost = totalHours * 50
      const margin = project.budget > 0 ? ((project.budget - estimatedCost) / project.budget) * 100 : 0

      return {
        id: project.id,
        name: project.name,
        status: project.status,
        budget: project.budget,
        spent: estimatedCost,
        margin: Math.round(margin * 10) / 10,
        startDate: project.startDate.toISOString(),
        endDate: project.endDate?.toISOString(),
        contractTitle: project.contract.title,
        clientName: project.client.name,
        ownerName: project.owner.name,
        totalHours
      }
    })

    return NextResponse.json({ data: projectsWithMargin })
  } catch (error) {
    console.error('Erro ao buscar projetos:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}

/**
 * POST /api/inovacao/projects
 * Cria um novo projeto
 */
export async function POST(request) {
  try {
    const body = await request.json()
    const { companyId, contractId, clientId, ownerId, name, description, budget, startDate, endDate, priority } = body

    if (!companyId || !contractId || !clientId || !ownerId || !name || !budget || !startDate) {
      return NextResponse.json({ error: 'Campos obrigatórios faltando' }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        companyId,
        contractId,
        clientId,
        ownerId,
        name,
        description,
        budget: parseFloat(budget),
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        priority: priority || 'MEDIUM',
        status: 'PLANNING'
      }
    })

    return NextResponse.json({ data: project }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar projeto:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}