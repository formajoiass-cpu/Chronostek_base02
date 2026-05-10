#!/bin/bash

echo "🚀 CHRONOSTEK CRM - SETUP COMPLETO"
echo "=================================="
echo ""

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script dentro do diretório do projeto"
    echo "   cd /workspaces/Chronostek_base02/Chronsotek02/Chronsotek01-main/Chronostek-CRM_beta01/Chronostek-main/Chronostek_base/Chronostek_BuffetOS-main/saas-multitenant"
    exit 1
fi

echo "📦 [1/6] Instalando dependências..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "❌ Erro na instalação das dependências"
    exit 1
fi

echo ""
echo "🔧 [2/6] Gerando cliente Prisma..."
npx prisma generate

if [ $? -ne 0 ]; then
    echo "❌ Erro ao gerar cliente Prisma"
    exit 1
fi

echo ""
echo "🗄️  [3/6] Executando migração do banco..."
npx prisma migrate dev --name init

if [ $? -ne 0 ]; then
    echo "❌ Erro na migração do banco"
    exit 1
fi

echo ""
echo "🌱 [4/6] Populando banco com dados de exemplo..."
npm run prisma:seed

if [ $? -ne 0 ]; then
    echo "❌ Erro ao popular banco de dados"
    exit 1
fi

echo ""
echo "✅ SETUP COMPLETO!"
echo ""
echo "📋 Próximos passos:"
echo "   1. npm run dev              → Iniciar servidor"
echo "   2. http://localhost:3001    → Acessar aplicação"
echo "   3. npm run prisma:studio    → Abrir Prisma Studio (DB GUI)"
echo ""
echo "🔐 Credenciais de teste:"
echo "   Email: admin@chronostek.com.br"
echo "   Senha: 123456"
echo ""
echo "📱 Módulos disponíveis:"
echo "   • Leads - Gestão de prospects"
echo "   • Comercial - Pipeline e contratos"
echo "   • Financeiro - DRE e fluxo de caixa"
echo "   • Inovação/TI - Projetos e timesheet"
echo "   • Marketing - Campanhas e ROI"
