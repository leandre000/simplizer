export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  status: "Active" | "Inactive" | "Out of Stock"
  imageUrl?: string
  createdAt?: string
  updatedAt?: string
}

export type SortField = "name" | "category" | "description" | "price" | "stock" | "status" | "createdAt"
export type SortDirection = "asc" | "desc"

export interface PaginationParams {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ProductsResponse {
  products: Product[]
  totalItems: number
  totalPages: number
  currentPage: number
  pageSize: number
}

export interface ProductsQueryParams {
  page?: number
  pageSize?: number
  sortField?: SortField
  sortDirection?: SortDirection
  search?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}
