"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import ProductTable from "@/components/product-table"
import ProductForm from "@/components/product-form"
import DeleteConfirmation from "@/components/delete-confirmation"
import Pagination from "@/components/pagination"
import { getAllProducts, deleteProduct } from "@/lib/api"
import type { Product, SortDirection, SortField, PaginationParams } from "@/lib/types"

export default function ProductDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Sorting state
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  // Pagination state
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 1,
    pageSize: 5,
    totalItems: 0,
    totalPages: 0,
  })

  useEffect(() => {
    loadProducts()
  }, [sortField, sortDirection, pagination.page, pagination.pageSize])

  const loadProducts = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await getAllProducts({
        sortField,
        sortDirection,
        page: pagination.page,
        pageSize: pagination.pageSize,
        search: searchQuery,
      })

      if (response.products && Array.isArray(response.products)) {
        setProducts(response.products)
        setPagination({
          ...pagination,
          totalItems: response.totalItems || 0,
          totalPages: response.totalPages || 1,
        })
      } else {
        console.error("Invalid data format received:", response)
        setError("Received invalid data format from server")
      }
    } catch (err) {
      console.error("Error loading products:", err)
      setError("Failed to load products. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setShowAddForm(true)
  }

  const handleDelete = async (product: Product) => {
    setProductToDelete(product)
  }

  const confirmDelete = async () => {
    if (!productToDelete) return

    try {
      await deleteProduct(productToDelete.id)
      await loadProducts() // Reload products after deletion
      setProductToDelete(null)
    } catch (err) {
      setError("Failed to delete product. Please try again.")
      console.error(err)
    }
  }

  const handleFormClose = () => {
    setShowAddForm(false)
    setEditingProduct(null)
  }

  const handleProductSaved = async () => {
    await loadProducts() // Reload products after save
    setShowAddForm(false)
    setEditingProduct(null)
  }

  const handleSort = (field: SortField) => {
    // If clicking the same field, toggle direction
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      // If clicking a new field, set it as the sort field with asc direction
      setSortField(field)
      setSortDirection("asc")
    }
    // Reset to first page when sorting changes
    setPagination({ ...pagination, page: 1 })
  }

  const handlePageChange = (newPage: number) => {
    setPagination({ ...pagination, page: newPage })
  }

  const handlePageSizeChange = (newPageSize: number) => {
    setPagination({ ...pagination, page: 1, pageSize: newPageSize })
  }

  const handleSearch = () => {
    setPagination({ ...pagination, page: 1 }) // Reset to first page on new search
    loadProducts()
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="w-full sm:w-1/2 flex gap-2">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="w-full"
          />
          <Button onClick={handleSearch}>Search</Button>
        </div>
        <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Product
        </Button>
      </div>

      <ProductTable
        products={products}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      {!isLoading && products.length > 0 && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          pageSize={pagination.pageSize}
          totalItems={pagination.totalItems}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}

      {showAddForm && <ProductForm product={editingProduct} onClose={handleFormClose} onSave={handleProductSaved} />}

      {productToDelete && (
        <DeleteConfirmation
          itemName={productToDelete.name}
          onCancel={() => setProductToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
