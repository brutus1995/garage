import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectsAPI, customersAPI, quotesAPI } from '../services/api'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalProjects: 0,
    activeProjects: 0,
    totalQuotes: 0,
    pipelineValue: 0
  })
  const [recentProjects, setRecentProjects] = useState<any[]>([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [customersRes, projectsRes, quotesRes] = await Promise.all([
        customersAPI.getAll(),
        projectsAPI.getAll(),
        quotesAPI.getAll()
      ])

      const projects = projectsRes.data
      const activeProjects = projects.filter((p: any) =>
        ['lead', 'qualified', 'proposal', 'negotiation'].includes(p.status)
      )
      const pipelineValue = activeProjects.reduce((sum: number, p: any) =>
        sum + (p.estimated_value || 0), 0
      )

      setStats({
        totalCustomers: customersRes.data.length,
        totalProjects: projects.length,
        activeProjects: activeProjects.length,
        totalQuotes: quotesRes.data.length,
        pipelineValue
      })

      setRecentProjects(projects.slice(0, 5))
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      lead: 'bg-gray-200 text-gray-800',
      qualified: 'bg-blue-200 text-blue-800',
      proposal: 'bg-yellow-200 text-yellow-800',
      negotiation: 'bg-orange-200 text-orange-800',
      won: 'bg-green-200 text-green-800',
      lost: 'bg-red-200 text-red-800'
    }
    return colors[status] || 'bg-gray-200 text-gray-800'
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-gray-500 text-sm mb-2">Total Customers</div>
          <div className="text-3xl font-bold text-blue-600">{stats.totalCustomers}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-gray-500 text-sm mb-2">Active Projects</div>
          <div className="text-3xl font-bold text-green-600">{stats.activeProjects}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-gray-500 text-sm mb-2">Total Quotes</div>
          <div className="text-3xl font-bold text-purple-600">{stats.totalQuotes}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-gray-500 text-sm mb-2">Pipeline Value</div>
          <div className="text-3xl font-bold text-orange-600">
            ${stats.pipelineValue.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Recent Projects</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">{project.project_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{project.customer_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    ${(project.estimated_value || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link to={`/projects/${project.id}`} className="text-blue-600 hover:text-blue-800">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
