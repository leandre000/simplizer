import type { Product, ProductsResponse, ProductsQueryParams } from "./types"

// Base URL for your Java backend
const API_BASE_URL = "/api"

// Helper function to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    // Try to get error message from response
    try {
      const errorData = await response.json()
      console.error("API error response:", errorData)
      throw new Error(errorData.message || `API error: ${response.status}`)
    } catch (e) {
      console.error("Error parsing API response:", e)
      throw new Error(`API error: ${response.status}`)
    }
  }

  try {
    const data = await response.json()
    return data
  } catch (e) {
    console.error("Error parsing successful response:", e)
    throw new Error("Failed to parse API response")
  }
}

// Helper to build query string from params
function buildQueryString(params: ProductsQueryParams): string {
  const queryParams = new URLSearchParams()

  if (params.page) queryParams.append("page", params.page.toString())
  if (params.pageSize) queryParams.append("pageSize", params.pageSize.toString())
  if (params.sortField) queryParams.append("sortField", params.sortField)
  if (params.sortDirection) queryParams.append("sortDirection", params.sortDirection)
  if (params.search) queryParams.append("search", params.search)

  const queryString = queryParams.toString()
  return queryString ? `?${queryString}` : ""
}

// Get all products with pagination and sorting
export async function getAllProducts(params: ProductsQueryParams = {}): Promise<ProductsResponse> {
  try {
    const queryString = buildQueryString(params)
    const response = await fetch(`${API_BASE_URL}/products${queryString}`)
    return handleResponse<ProductsResponse>(response)
  } catch (error) {
    console.error("Error in getAllProducts:", error)
    // Return empty response instead of throwing to prevent UI from breaking
    return {
      products: [],
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
      pageSize: 10,
    }
  }
}

// Get a single product by ID
export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`)
  return handleResponse<Product>(response)
}

// Create a new product
export async function createProduct(product: Omit<Product, "id">): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  })
  return handleResponse<Product>(response)
}

// Update an existing product
export async function updateProduct(id: string, product: Partial<Product>): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  })
  return handleResponse<Product>(response)
}

// Delete a product
export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: "DELETE",
  })
  return handleResponse<void>(response)
}
