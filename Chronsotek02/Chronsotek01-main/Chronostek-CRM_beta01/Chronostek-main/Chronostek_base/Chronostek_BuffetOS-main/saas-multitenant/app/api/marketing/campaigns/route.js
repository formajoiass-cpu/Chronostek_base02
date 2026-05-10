import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * GET /api/marketing/campaigns
 * Lista campanhas da empresa
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get('companyId')

    if (!companyId) {
      return NextResponse.json({ error: 'companyId é obrigatório' }, { status: 400 })
    }

    const campaigns = await prisma.campaign.findMany({
      where: { companyId },
      include: {
        createdBy: { select: { id: true, name: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Calcular ROI baseado em leads gerados vs gasto
    // Assumindo valor médio por lead de R$ 100 (pode ser configurável)
    const campaignsWithROI = campaigns.map(campaign => {
      const estimatedRevenue = campaign.leadsGenerated * 100 // Valor médio por lead
      const roi = campaign.spent > 0 ? ((estimatedRevenue - campaign.spent) / campaign.spent) * 100 : 0

      return {
        id: campaign.id,
        name: campaign.name,
        status: campaign.status,
        budget: campaign.budget,
        spent: campaign.spent,
        roi: Math.round(roi * 10) / 10,
        leadsGenerated: campaign.leadsGenerated,
        conversions: campaign.conversions,
        startDate: campaign.startDate.toISOString(),
        endDate: campaign.endDate?.toISOString(),
        createdByName: campaign.createdBy.name
      }
    })

    return NextResponse.json({ data: campaignsWithROI })
  } catch (error) {
    console.error('Erro ao buscar campanhas:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}

/**
 * POST /api/marketing/campaigns
 * Cria uma nova campanha
 */
export async function POST(request) {
  try {
    const body = await request.json()
    const { companyId, createdById, name, description, budget, startDate, endDate } = body

    if (!companyId || !createdById || !name || !budget || !startDate) {
      return NextResponse.json({ error: 'Campos obrigatórios faltando' }, { status: 400 })
    }

    const campaign = await prisma.campaign.create({
      data: {
        companyId,
        createdById,
        name,
        description,
        budget: parseFloat(budget),
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        status: 'PLANNING'
      }
    })

    return NextResponse.json({ data: campaign }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar campanha:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}