import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar empresa padrão se não existir
  const company = await prisma.company.upsert({
    where: { slug: 'chronostek-default' },
    update: {},
    create: {
      name: 'Chronostek',
      slug: 'chronostek-default',
      email: 'contato@chronostek.com.br',
    },
  })

  console.log('✅ Empresa criada:', company.name)

  // Criar centros de custo
  const costCenters = [
    { code: '1000', name: 'Diretoria Financeira', description: 'Gestão Financeira e Faturamento' },
    { code: '2000', name: 'Diretoria Comercial', description: 'Vendas e Relacionamento' },
    { code: '3000', name: 'Diretoria Marketing', description: 'Marketing e Campanhas' },
    { code: '4000', name: 'Diretoria Inovação/TI', description: 'Desenvolvimento e Infraestrutura' },
  ]

  for (const center of costCenters) {
    const costCenter = await prisma.costCenter.upsert({
      where: { companyId_code: { companyId: company.id, code: center.code } },
      update: {},
      create: { ...center, companyId: company.id },
    })
    console.log(`✅ Centro de Custo criado: ${costCenter.code} - ${costCenter.name}`)
  }

  // Criar categorias de receita
  const recipeCategories = [
    { code: '1.1', name: 'Desenvolvimento', color: '#3B82F6' },
    { code: '1.2', name: 'Mensalidades', color: '#10B981' },
    { code: '1.3', name: 'Consultoria', color: '#F59E0B' },
    { code: '1.4', name: 'Gestão de Tráfego', color: '#8B5CF6' },
    { code: '1.5', name: 'Setup/Implantação', color: '#EC4899' },
    { code: '1.6', name: 'Automação', color: '#06B6D4' },
    { code: '1.7', name: 'Hospedagem', color: '#14B8A6' },
    { code: '1.8', name: 'Suporte', color: '#6366F1' },
  ]

  for (const category of recipeCategories) {
    const recipe = await prisma.recipeCategory.upsert({
      where: { companyId_code: { companyId: company.id, code: category.code } },
      update: {},
      create: { ...category, companyId: company.id },
    })
    console.log(`✅ Categoria de Receita criada: ${recipe.code} - ${recipe.name}`)
  }

  // Criar categorias de despesa
  const expenseCategories = [
    { code: '2.1', name: 'Comissão', color: '#EF4444' },
    { code: '2.2', name: 'VPS/Cloud', color: '#F97316' },
    { code: '2.3', name: 'APIs', color: '#FB923C' },
    { code: '2.4', name: 'Ferramentas', color: '#FBBF24' },
    { code: '2.5', name: 'Domínios', color: '#FCDCA1' },
    { code: '2.6', name: 'Marketing Interno', color: '#FDE047' },
    { code: '2.7', name: 'Contabilidade', color: '#DCFCE7' },
    { code: '2.8', name: 'Jurídico', color: '#CCE5FF' },
    { code: '2.9', name: 'Bancos/Taxas', color: '#DDD6FE' },
    { code: '2.10', name: 'Impostos', color: '#F5D0A9' },
  ]

  for (const category of expenseCategories) {
    const expense = await prisma.expenseCategory.upsert({
      where: { companyId_code: { companyId: company.id, code: category.code } },
      update: {},
      create: { ...category, companyId: company.id },
    })
    console.log(`✅ Categoria de Despesa criada: ${expense.code} - ${expense.name}`)
  }

  // Criar usuários de exemplo
  const adminRole = await prisma.role.upsert({
    where: { slug: 'admin' },
    update: {},
    create: {
      name: 'Admin',
      slug: 'admin',
      permissions: ['*']
    }
  })

  const financeiroRole = await prisma.role.upsert({
    where: { slug: 'financeiro' },
    update: {},
    create: {
      name: 'Financeiro',
      slug: 'financeiro',
      permissions: ['financeiro:*']
    }
  })

  const comercialRole = await prisma.role.upsert({
    where: { slug: 'comercial' },
    update: {},
    create: {
      name: 'Comercial',
      slug: 'comercial',
      permissions: ['comercial:*']
    }
  })

  const tiRole = await prisma.role.upsert({
    where: { slug: 'ti' },
    update: {},
    create: {
      name: 'TI',
      slug: 'ti',
      permissions: ['inovacao:*']
    }
  })

  const marketingRole = await prisma.role.upsert({
    where: { slug: 'marketing' },
    update: {},
    create: {
      name: 'Marketing',
      slug: 'marketing',
      permissions: ['marketing:*']
    }
  })

  const bdrRole = await prisma.role.upsert({
    where: { slug: 'bdr' },
    update: {},
    create: {
      name: 'BDR',
      slug: 'bdr',
      permissions: ['leads:*']
    }
  })

  // Usuários
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@chronostek.com.br' },
    update: {},
    create: {
      email: 'admin@chronostek.com.br',
      name: 'Administrador',
      password: '$2b$10$dummy.hash.for.seed', // Em produção, usar hash real
      roleId: adminRole.id,
      companyId: company.id,
      costCenterId: null // Admin vê tudo
    }
  })

  const financeiroUser = await prisma.user.upsert({
    where: { email: 'financeiro@chronostek.com.br' },
    update: {},
    create: {
      email: 'financeiro@chronostek.com.br',
      name: 'João Financeiro',
      password: '$2b$10$dummy.hash.for.seed',
      roleId: financeiroRole.id,
      companyId: company.id,
      costCenterId: (await prisma.costCenter.findFirst({ where: { code: '1000', companyId: company.id } })).id
    }
  })

  const comercialUser = await prisma.user.upsert({
    where: { email: 'comercial@chronostek.com.br' },
    update: {},
    create: {
      email: 'comercial@chronostek.com.br',
      name: 'Maria Comercial',
      password: '$2b$10$dummy.hash.for.seed',
      roleId: comercialRole.id,
      companyId: company.id,
      costCenterId: (await prisma.costCenter.findFirst({ where: { code: '2000', companyId: company.id } })).id
    }
  })

  const tiUser = await prisma.user.upsert({
    where: { email: 'ti@chronostek.com.br' },
    update: {},
    create: {
      email: 'ti@chronostek.com.br',
      name: 'Carlos TI',
      password: '$2b$10$dummy.hash.for.seed',
      roleId: tiRole.id,
      companyId: company.id,
      costCenterId: (await prisma.costCenter.findFirst({ where: { code: '4000', companyId: company.id } })).id
    }
  })

  const marketingUser = await prisma.user.upsert({
    where: { email: 'marketing@chronostek.com.br' },
    update: {},
    create: {
      email: 'marketing@chronostek.com.br',
      name: 'Ana Marketing',
      password: '$2b$10$dummy.hash.for.seed',
      roleId: marketingRole.id,
      companyId: company.id,
      costCenterId: (await prisma.costCenter.findFirst({ where: { code: '3000', companyId: company.id } })).id
    }
  })

  // Clientes de exemplo
  const client1 = await prisma.client.create({
    data: {
      companyId: company.id,
      name: 'Tech Solutions Ltda',
      email: 'contato@techsolutions.com.br',
      phone: '(11) 99999-0001',
      cnpj: '12.345.678/0001-90',
      healthScore: 85
    }
  })

  const client2 = await prisma.client.create({
    data: {
      companyId: company.id,
      name: 'E-commerce Plus',
      email: 'vendas@ecommerceplus.com.br',
      phone: '(11) 99999-0002',
      cnpj: '98.765.432/0001-10',
      healthScore: 92
    }
  })

  // Leads de exemplo
  const lead1 = await prisma.lead.create({
    data: {
      companyId: company.id,
      title: 'João Silva - Tech Solutions',
      email: 'joao@techsolutions.com.br',
      phone: '(11) 99999-0003',
      source: 'GOOGLE_ADS',
      status: 'QUALIFIED',
      probability: 75,
      budget: 25000,
      createdById: comercialUser.id,
      responsibleId: comercialUser.id,
      clientId: client1.id
    }
  })

  // Contratos de exemplo
  const contract1 = await prisma.contract.create({
    data: {
      companyId: company.id,
      number: 'CTR-2024-001',
      title: 'Desenvolvimento Sistema E-commerce',
      description: 'Sistema completo de e-commerce com integração de pagamentos',
      value: 45000,
      discountPercent: 0,
      discountValue: 0,
      finalValue: 45000,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-04-15'),
      competenceStart: new Date('2024-01-01'),
      competenceEnd: new Date('2024-04-30'),
      isRecurring: false,
      status: 'ACTIVE',
      paymentStatus: 'PAID',
      clientId: client1.id,
      createdById: comercialUser.id
    }
  })

  // Projetos de exemplo
  const project1 = await prisma.project.create({
    data: {
      companyId: company.id,
      contractId: contract1.id,
      clientId: client1.id,
      ownerId: tiUser.id,
      name: 'Sistema E-commerce v1.0',
      description: 'Desenvolvimento do sistema de e-commerce completo',
      budget: 35000,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      startDate: new Date('2024-01-15'),
      expectedEndDate: new Date('2024-04-15')
    }
  })

  // Timesheets de exemplo
  await prisma.timesheet.create({
    data: {
      companyId: company.id,
      userId: tiUser.id,
      projectId: project1.id,
      date: new Date('2024-01-20'),
      hours: 8,
      description: 'Análise de requisitos e planejamento da arquitetura'
    }
  })

  await prisma.timesheet.create({
    data: {
      companyId: company.id,
      userId: tiUser.id,
      projectId: project1.id,
      date: new Date('2024-01-21'),
      hours: 6,
      description: 'Desenvolvimento do frontend - tela de produtos'
    }
  })

  // Campanhas de exemplo
  const campaign1 = await prisma.campaign.create({
    data: {
      companyId: company.id,
      createdById: marketingUser.id,
      name: 'Google Ads - Desenvolvimento Web',
      description: 'Campanha focada em leads para desenvolvimento web',
      budget: 5000,
      spent: 3200,
      leadsGenerated: 45,
      conversions: 8,
      status: 'ACTIVE',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-31')
    }
  })

  // Pagamentos de exemplo
  await prisma.payment.create({
    data: {
      companyId: company.id,
      number: 'REC-2024-001',
      value: 15000,
      expectedDate: new Date('2024-01-31'),
      paidDate: new Date('2024-01-28'),
      competenceMonth: new Date('2024-01-01'),
      status: 'PAID',
      method: 'BANK_TRANSFER',
      contractId: contract1.id,
      clientId: client1.id,
      recipeCategoryId: (await prisma.recipeCategory.findFirst({ where: { code: '1.1', companyId: company.id } })).id,
      recordedById: financeiroUser.id
    }
  })

  // Despesas de exemplo
  await prisma.expense.create({
    data: {
      companyId: company.id,
      description: 'Comissão venda sistema e-commerce',
      value: 2250, // 5% de comissão
      date: new Date('2024-01-28'),
      competenceMonth: new Date('2024-01-01'),
      status: 'PAID',
      method: 'BANK_TRANSFER',
      costCenterId: (await prisma.costCenter.findFirst({ where: { code: '2000', companyId: company.id } })).id,
      expenseCategoryId: (await prisma.expenseCategory.findFirst({ where: { code: '2.1', companyId: company.id } })).id,
      recordedById: financeiroUser.id
    }
  })

  console.log('✨ Seed concluído com sucesso!')
  console.log('📊 Dados de exemplo criados:')
  console.log('   - 5 usuários (Admin, Financeiro, Comercial, TI, Marketing)')
  console.log('   - 2 clientes')
  console.log('   - 1 lead qualificado')
  console.log('   - 1 contrato ativo')
  console.log('   - 1 projeto em andamento')
  console.log('   - 2 registros de timesheet')
  console.log('   - 1 campanha ativa')
  console.log('   - 1 receita e 1 despesa')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Erro ao fazer seed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
