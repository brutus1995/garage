import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { customersAPI, projectsAPI, activitiesAPI } from '../services/api'
import { Customer, Project, Activity } from '../types'

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [activities, setActivities] = useState<Activity[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<Customer | null>(null)

  useEffect(() => {
    if (id) {
      loadCustomerData(parseInt(id))
    }
  }, [id])

  const loadCustomerData = async (customerId: number) => {
    try {
      const [customerRes, projectsRes, activitiesRes] = await Promise.all([
        customersAPI.getById(customerId),
        projectsAPI.getByCustomer(customerId),
        activitiesAPI.getByCustomer(customerId)
      ])
      setCustomer(customerRes.data)
      setFormData(customerRes.data)
      setProjects(projectsRes.data)
      setActivities(activitiesRes.data)
    } catch (error) {
      console.error('Failed to load customer data:', error)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData || !id) return
    try {
      await customersAPI.update(parseInt(id), formData)
      setIsEditing(false)
      loadCustomerData(parseInt(id))
    } catch (error) {
      console.error('Failed to update customer:', error)
    }
  }

  if (!customer) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <div className="mb-6">
        <Link to="/customers" className="text-blue-600 hover:text-blue-800">&larr; Back to Customers</Link>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">{customer.company_name}</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {isEditing && formData ? (
          <form onSubmit={handleUpdate} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.contact_person}
                onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Contact Person</p>
              <p className="font-medium">{customer.contact_person}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{customer.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">{customer.phone || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Industry</p>
              <p className="font-medium">{customer.industry || 'N/A'}</p>
            </div>
            {customer.address && (
              <div className="col-span-2">
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium">
                  {customer.address}, {customer.city}, {customer.state} {customer.zip_code}
                </p>
              </div>
            )}
            {customer.notes && (
              <div className="col-span-2">
                <p className="text-sm text-gray-500">Notes</p>
                <p className="font-medium">{customer.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Projects</h2>
          </div>
          <div className="p-6">
            {projects.length === 0 ? (
              <p className="text-gray-500">No projects yet</p>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="border-b pb-3">
                    <Link to={`/projects/${project.id}`} className="font-medium text-blue-600 hover:text-blue-800">
                      {project.project_name}
                    </Link>
                    <p className="text-sm text-gray-600">{project.status}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Recent Activities</h2>
          </div>
          <div className="p-6">
            {activities.length === 0 ? (
              <p className="text-gray-500">No activities yet</p>
            ) : (
              <div className="space-y-3">
                {activities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="border-b pb-3">
                    <p className="font-medium">{activity.subject}</p>
                    <p className="text-sm text-gray-600">{activity.activity_type}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
