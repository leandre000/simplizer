"use client"

import type React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Eye, ArrowUp, ArrowDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Product, SortDirection, SortField } from "@/lib/types"
import { useState } from "react"
import ProductDetails from "@/components/product-details"

interface ProductTableProps {
  products: Product[]
  isLoading: boolean
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
}

export default function ProductTable({
  products,
  isLoading,
  onEdit,
  onDelete,
  sortField,
  sortDirection,
  onSort,
}: ProductTableProps) {
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null)

  // Add safety check for products
  const safeProducts = Array.isArray(products) ? products : []

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4 inline ml-1" />
    ) : (
      <ArrowDown className="h-4 w-4 inline ml-1" />
    )
  }

  const SortableHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <TableHead
      className={`cursor-pointer hover:bg-muted/50 ${field === "description" ? "hidden md:table-cell" : ""}`}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center">
        {children}
        <SortIcon field={field} />
      </div>
    </TableHead>
  )

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (safeProducts.length === 0) {
    return (
      <div className="text-center p-10 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground">No products found. Add your first product to get started.</p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <SortableHeader field="name">Name</SortableHeader>
              <SortableHeader field="category">Category</SortableHeader>
              <SortableHeader field="description">Description</SortableHeader>
              <SortableHeader field="price">
                <div className="text-right w-full">Price</div>
              </SortableHeader>
              <SortableHeader field="stock">
                <div className="text-right w-full">Stock</div>
              </SortableHeader>
              <SortableHeader field="status">
                <div className="text-center w-full">Status</div>
              </SortableHeader>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {safeProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell className="hidden md:table-cell max-w-xs truncate">{product.description}</TableCell>
                <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                <TableCell className="text-right">{product.stock}</TableCell>
                <TableCell className="text-center">
                  <Badge variant={product.status === "Active" ? "default" : "secondary"}>{product.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => setViewingProduct(product)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onEdit(product)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(product)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {viewingProduct && <ProductDetails product={viewingProduct} onClose={() => setViewingProduct(null)} />}
    </>
  )
}
