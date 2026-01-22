import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import CustomerDetail from './pages/CustomerDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Quotes from './pages/Quotes'
import QuoteDetail from './pages/QuoteDetail'
import Products from './pages/Products'
import Activities from './pages/Activities'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-8">
                <h1 className="text-xl font-bold">Pump Sales CRM</h1>
                <div className="flex space-x-4">
                  <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded">Dashboard</Link>
                  <Link to="/customers" className="hover:bg-blue-700 px-3 py-2 rounded">Customers</Link>
                  <Link to="/projects" className="hover:bg-blue-700 px-3 py-2 rounded">Projects</Link>
                  <Link to="/quotes" className="hover:bg-blue-700 px-3 py-2 rounded">Quotes</Link>
                  <Link to="/products" className="hover:bg-blue-700 px-3 py-2 rounded">Products</Link>
                  <Link to="/activities" className="hover:bg-blue-700 px-3 py-2 rounded">Activities</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/quotes/:id" element={<QuoteDetail />} />
            <Route path="/products" element={<Products />} />
            <Route path="/activities" element={<Activities />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
