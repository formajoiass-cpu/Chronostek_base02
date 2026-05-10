'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'

interface Campaign {
  id: string
  name: string
  status: string
  budget: number
  spent: number
  roi: number
  leadsGenerated: number
  conversions: number
  startDate: string
  endDate?: string
}

export default function MarketingPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('campaigns')

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const companyId = 'default' // TODO: Get from session

        // Carregar campanhas
        const campaignsRes = await fetch(`/api/marketing/campaigns?companyId=${companyId}`)
        const campaignsData = await campaignsRes.json()
        setCampaigns(campaignsData.data || [])
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value || 0)
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR')
  }

  const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.budget, 0)
  const totalSpent = campaigns.reduce((sum, campaign) => sum + campaign.spent, 0)
  const totalLeads = campaigns.reduce((sum, campaign) => sum + campaign.leadsGenerated, 0)
  const avgROI = campaigns.length > 0
    ? campaigns.reduce((sum, campaign) => sum + campaign.roi, 0) / campaigns.length
    : 0

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Marketing</h1>
            <p className="text-gray-600 mt-1">Carregando dados...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marketing</h1>
          <p className="text-gray-600 mt-1">Campanhas, ROI e attribution</p>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Campanhas Ativas</div>
            <div className="text-3xl font-bold text-gray-900">{campaigns.length}</div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Leads Gerados</div>
            <div className="text-3xl font-bold text-blue-600">{totalLeads}</div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">ROI Médio</div>
            <div className="text-3xl font-bold text-green-600">{avgROI.toFixed(1)}%</div>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Orçamento Total</div>
            <div className="text-3xl font-bold text-purple-600">{formatCurrency(totalBudget)}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('campaigns')}
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === 'campaigns'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Campanhas
              </button>
              <button
                onClick={() => setActiveTab('performance')}
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === 'performance'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Performance
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'campaigns' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Campanhas Ativas</h3>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Nova Campanha
                  </button>
                </div>

                {campaigns.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    Nenhuma campanha encontrada
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Campanha
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Orçamento
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Gasto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Leads
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            ROI
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {campaigns.map((campaign) => (
                          <tr key={campaign.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                              <div className="text-sm text-gray-500">
                                {formatDate(campaign.startDate)} - {campaign.endDate ? formatDate(campaign.endDate) : 'Em andamento'}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                campaign.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                                campaign.status === 'ACTIVE' ? 'bg-blue-100 text-blue-800' :
                                campaign.status === 'PLANNING' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {campaign.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(campaign.budget)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(campaign.spent)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {campaign.leadsGenerated}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <span className={campaign.roi >= 0 ? 'text-green-600' : 'text-red-600'}>
                                {campaign.roi.toFixed(1)}%
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Performance por Canal</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4">Leads por Origem</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Google Ads</span>
                        <span className="font-semibold">45</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Instagram</span>
                        <span className="font-semibold">32</span>
                      </div>
                      <div className="flex justify-between">
                        <span>LinkedIn</span>
                        <span className="font-semibold">18</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Indicação</span>
                        <span className="font-semibold">12</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4">CAC por Canal</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Google Ads</span>
                        <span className="font-semibold">R$ 150</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Instagram</span>
                        <span className="font-semibold">R$ 120</span>
                      </div>
                      <div className="flex justify-between">
                        <span>LinkedIn</span>
                        <span className="font-semibold">R$ 200</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Indicação</span>
                        <span className="font-semibold">R$ 50</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-4">Conversão por Funil</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                        <span>Leads</span>
                      </div>
                      <span className="font-semibold">107</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full mr-3"></div>
                        <span>Qualificados</span>
                      </div>
                      <span className="font-semibold">43 (40%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-orange-500 rounded-full mr-3"></div>
                        <span>Propostas</span>
                      </div>
                      <span className="font-semibold">18 (42%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                        <span>Convertidos</span>
                      </div>
                      <span className="font-semibold">8 (44%)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
