import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectsAPI, quotesAPI } from '../services/api'
import { Project, Quote } from '../types'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const [project, setProject] = useState<any>(null)
  const [quotes, setQuotes] = useState<Quote[]>([])

  useEffect(() => {
    if (id) {
      loadProjectData(parseInt(id))
    }
  }, [id])

  const loadProjectData = async (projectId: number) => {
    try {
      const [projectRes, quotesRes] = await Promise.all([
        projectsAPI.getById(projectId),
        quotesAPI.getByProject(projectId)
      ])
      setProject(projectRes.data)
      setQuotes(quotesRes.data)
    } catch (error) {
      console.error('Failed to load project data:', error)
    }
  }

  if (!project) {
    return <div>Loading...</div>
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
      <div className="mb-6">
        <Link to="/projects" className="text-blue-600 hover:text-blue-800">&larr; Back to Projects</Link>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{project.project_name}</h1>
            <Link to={`/customers/${project.customer_id}`} className="text-blue-600 hover:text-blue-800">
              {project.customer_name}
            </Link>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Project Details</h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm text-gray-500">Priority</p>
                <p className="font-medium">{project.priority}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Estimated Value</p>
                <p className="font-medium">${(project.estimated_value || 0).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="font-medium">{project.description || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Technical Specifications</h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm text-gray-500">Pump Type</p>
                <p className="font-medium">{project.pump_type || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Flow Rate</p>
                <p className="font-medium">{project.flow_rate || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Head Pressure</p>
                <p className="font-medium">{project.head_pressure || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Power Requirements</p>
                <p className="font-medium">{project.power_requirements || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Application</p>
                <p className="font-medium">{project.application || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {project.technical_notes && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Technical Notes</h3>
            <p className="text-gray-700 bg-gray-50 p-3 rounded">{project.technical_notes}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Quotes</h2>
        </div>
        <div className="p-6">
          {quotes.length === 0 ? (
            <p className="text-gray-500">No quotes yet</p>
          ) : (
            <div className="space-y-3">
              {quotes.map((quote) => (
                <div key={quote.id} className="border rounded p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link to={`/quotes/${quote.id}`} className="font-medium text-blue-600 hover:text-blue-800">
                        {quote.quote_number}
                      </Link>
                      <p className="text-sm text-gray-600">{quote.status}</p>
                    </div>
                    <p className="font-semibold">${quote.total_amount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
