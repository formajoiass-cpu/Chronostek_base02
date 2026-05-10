import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * GET /api/inovacao/timesheets
 * Lista registros de horas da empresa
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get('companyId')
    const projectId = searchParams.get('projectId')
    const userId = searchParams.get('userId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    if (!companyId) {
      return NextResponse.json({ error: 'companyId é obrigatório' }, { status: 400 })
    }

    const where = { companyId }

    if (projectId) where.projectId = projectId
    if (userId) where.userId = userId
    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    const timesheets = await prisma.timesheet.findMany({
      where,
      include: {
        user: { select: { id: true, name: true } },
        project: { select: { id: true, name: true } }
      },
      orderBy: { date: 'desc' }
    })

    const formattedTimesheets = timesheets.map(ts => ({
      id: ts.id,
      date: ts.date.toISOString(),
      hours: ts.hours,
      description: ts.description,
      projectName: ts.project.name,
      userName: ts.user.name,
      projectId: ts.projectId,
      userId: ts.userId
    }))

    return NextResponse.json({ data: formattedTimesheets })
  } catch (error) {
    console.error('Erro ao buscar timesheets:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}

/**
 * POST /api/inovacao/timesheets
 * Cria um novo registro de horas
 */
export async function POST(request) {
  try {
    const body = await request.json()
    const { companyId, userId, projectId, date, hours, description } = body

    if (!companyId || !userId || !projectId || !date || !hours || !description) {
      return NextResponse.json({ error: 'Campos obrigatórios faltando' }, { status: 400 })
    }

    const timesheet = await prisma.timesheet.create({
      data: {
        companyId,
        userId,
        projectId,
        date: new Date(date),
        hours: parseFloat(hours),
        description
      }
    })

    return NextResponse.json({ data: timesheet }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar timesheet:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}