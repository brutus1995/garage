import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { quotesAPI } from '../services/api'

export default function QuoteDetail() {
  const { id } = useParams<{ id: string }>()
  const [quote, setQuote] = useState<any>(null)

  useEffect(() => {
    if (id) {
      loadQuote(parseInt(id))
    }
  }, [id])

  const loadQuote = async (quoteId: number) => {
    try {
      const response = await quotesAPI.getById(quoteId)
      setQuote(response.data)
    } catch (error) {
      console.error('Failed to load quote:', error)
    }
  }

  if (!quote) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <div className="mb-6">
        <Link to="/quotes" className="text-blue-600 hover:text-blue-800">&larr; Back to Quotes</Link>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <div className="border-b pb-6 mb-6">
          <h1 className="text-3xl font-bold mb-2">Quote {quote.quote_number}</h1>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-sm text-gray-500">Customer</p>
              <p className="font-medium">{quote.customer_name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Project</p>
              <Link to={`/projects/${quote.project_id}`} className="font-medium text-blue-600 hover:text-blue-800">
                {quote.project_name}
              </Link>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium capitalize">{quote.status}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Valid Until</p>
              <p className="font-medium">
                {quote.valid_until ? new Date(quote.valid_until).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Line Items</h2>
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Description</th>
                <th className="px-4 py-2 text-right text-sm font-medium text-gray-500">Quantity</th>
                <th className="px-4 py-2 text-right text-sm font-medium text-gray-500">Unit Price</th>
                <th className="px-4 py-2 text-right text-sm font-medium text-gray-500">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {quote.items?.map((item: any) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">{item.description}</td>
                  <td className="px-4 py-3 text-right">{item.quantity}</td>
                  <td className="px-4 py-3 text-right">${item.unit_price.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-medium">${item.total_price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <td colSpan={3} className="px-4 py-3 text-right font-semibold">Total Amount:</td>
                <td className="px-4 py-3 text-right font-bold text-lg">${quote.total_amount.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {quote.notes && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Notes</h2>
            <p className="text-gray-700 bg-gray-50 p-4 rounded">{quote.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
