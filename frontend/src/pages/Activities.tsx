import { useEffect, useState } from 'react'
import { activitiesAPI, customersAPI, projectsAPI } from '../services/api'
import { Activity, Customer, Project } from '../types'

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Activity>({
    activity_type: 'note',
    subject: '',
    description: '',
    customer_id: undefined,
    project_id: undefined,
    due_date: '',
    completed: false
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [activitiesRes, customersRes, projectsRes] = await Promise.all([
        activitiesAPI.getAll(),
        customersAPI.getAll(),
        projectsAPI.getAll()
      ])
      setActivities(activitiesRes.data)
      setCustomers(customersRes.data)
      setProjects(projectsRes.data)
    } catch (error) {
      console.error('Failed to load data:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await activitiesAPI.create(formData)
      setShowForm(false)
      setFormData({
        activity_type: 'note',
        subject: '',
        description: '',
        customer_id: undefined,
        project_id: undefined,
        due_date: '',
        completed: false
      })
      loadData()
    } catch (error) {
      console.error('Failed to create activity:', error)
    }
  }

  const handleComplete = async (activity: Activity) => {
    try {
      await activitiesAPI.update(activity.id!, { ...activity, completed: !activity.completed })
      loadData()
    } catch (error) {
      console.error('Failed to update activity:', error)
    }
  }

  const getActivityIcon = (type: string) => {
    const icons: Record<string, string> = {
      call: '📞',
      email: '✉️',
      meeting: '👥',
      note: '📝',
      task: '✅'
    }
    return icons[type] || '📝'
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Activities</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add Activity'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">New Activity</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
              <select
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.activity_type}
                onChange={(e) => setFormData({ ...formData, activity_type: e.target.value as any })}
              >
                <option value="call">Call</option>
                <option value="email">Email</option>
                <option value="meeting">Meeting</option>
                <option value="note">Note</option>
                <option value="task">Task</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.customer_id || ''}
                onChange={(e) => setFormData({ ...formData, customer_id: e.target.value ? parseInt(e.target.value) : undefined })}
              >
                <option value="">Select a customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.company_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.project_id || ''}
                onChange={(e) => setFormData({ ...formData, project_id: e.target.value ? parseInt(e.target.value) : undefined })}
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.project_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Create Activity
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="divide-y divide-gray-200">
          {activities.map((activity) => (
            <div key={activity.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="text-2xl">{getActivityIcon(activity.activity_type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{activity.subject}</h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {activity.activity_type}
                      </span>
                    </div>
                    {activity.description && (
                      <p className="text-gray-600 mt-1">{activity.description}</p>
                    )}
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      {activity.customer_name && (
                        <span>Customer: {activity.customer_name}</span>
                      )}
                      {activity.project_name && (
                        <span>Project: {activity.project_name}</span>
                      )}
                      {activity.due_date && (
                        <span>Due: {new Date(activity.due_date).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                </div>
                {activity.activity_type === 'task' && (
                  <button
                    onClick={() => handleComplete(activity)}
                    className={`px-4 py-2 rounded ${
                      activity.completed
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {activity.completed ? 'Completed' : 'Mark Complete'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
