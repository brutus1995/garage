import { useEffect, useState } from 'react'
import { productsAPI } from '../services/api'
import { Product } from '../types'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await productsAPI.getAll()
      setProducts(response.data)
    } catch (error) {
      console.error('Failed to load products:', error)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold">{product.name}</h3>
                  <span className="text-sm text-gray-500">{product.product_code}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{product.category}</p>
                <div className="space-y-1 text-sm">
                  {product.pump_type && (
                    <p><span className="text-gray-500">Type:</span> {product.pump_type}</p>
                  )}
                  {product.max_flow_rate && (
                    <p><span className="text-gray-500">Flow:</span> {product.max_flow_rate}</p>
                  )}
                  {product.max_head && (
                    <p><span className="text-gray-500">Head:</span> {product.max_head}</p>
                  )}
                  {product.power_rating && (
                    <p><span className="text-gray-500">Power:</span> {product.power_rating}</p>
                  )}
                </div>
                {product.price && (
                  <p className="mt-3 text-xl font-bold text-blue-600">${product.price.toLocaleString()}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          {selectedProduct ? (
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h2 className="text-2xl font-bold mb-4">{selectedProduct.name}</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Product Code</p>
                  <p className="font-medium">{selectedProduct.product_code}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium">{selectedProduct.category}</p>
                </div>
                {selectedProduct.pump_type && (
                  <div>
                    <p className="text-sm text-gray-500">Pump Type</p>
                    <p className="font-medium">{selectedProduct.pump_type}</p>
                  </div>
                )}
                {selectedProduct.max_flow_rate && (
                  <div>
                    <p className="text-sm text-gray-500">Maximum Flow Rate</p>
                    <p className="font-medium">{selectedProduct.max_flow_rate}</p>
                  </div>
                )}
                {selectedProduct.max_head && (
                  <div>
                    <p className="text-sm text-gray-500">Maximum Head</p>
                    <p className="font-medium">{selectedProduct.max_head}</p>
                  </div>
                )}
                {selectedProduct.power_rating && (
                  <div>
                    <p className="text-sm text-gray-500">Power Rating</p>
                    <p className="font-medium">{selectedProduct.power_rating}</p>
                  </div>
                )}
                {selectedProduct.material && (
                  <div>
                    <p className="text-sm text-gray-500">Material</p>
                    <p className="font-medium">{selectedProduct.material}</p>
                  </div>
                )}
                {selectedProduct.description && (
                  <div>
                    <p className="text-sm text-gray-500">Description</p>
                    <p className="font-medium">{selectedProduct.description}</p>
                  </div>
                )}
                {selectedProduct.specifications && (
                  <div>
                    <p className="text-sm text-gray-500">Specifications</p>
                    <p className="font-medium text-sm">{selectedProduct.specifications}</p>
                  </div>
                )}
                {selectedProduct.price && (
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="text-3xl font-bold text-blue-600">${selectedProduct.price.toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
              Select a product to view details
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
