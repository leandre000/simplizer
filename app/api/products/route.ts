import { type NextRequest, NextResponse } from "next/server"
import type { Product, SortField, SortDirection, ProductsResponse } from "@/lib/types"

// Mock database for demonstration
export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    price: 199.99,
    stock: 45,
    category: "Electronics",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Fitness tracker with heart rate monitoring and sleep analysis",
    price: 149.99,
    stock: 30,
    category: "Electronics",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Laptop Backpack",
    description: "Water-resistant backpack with USB charging port and anti-theft design",
    price: 59.99,
    stock: 78,
    category: "Accessories",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Bluetooth Speaker",
    description: "Portable waterproof speaker with 360° sound",
    price: 79.99,
    stock: 0,
    category: "Electronics",
    status: "Out of Stock",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Ergonomic Keyboard",
    description: "Mechanical keyboard with customizable RGB lighting",
    price: 129.99,
    stock: 15,
    category: "Electronics",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with adjustable DPI",
    price: 49.99,
    stock: 25,
    category: "Electronics",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "7",
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness and color temperature",
    price: 39.99,
    stock: 40,
    category: "Home & Kitchen",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "8",
    name: "Coffee Mug",
    description: "Ceramic coffee mug with temperature retention",
    price: 19.99,
    stock: 100,
    category: "Home & Kitchen",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "9",
    name: "Notebook",
    description: "Premium hardcover notebook with 240 pages",
    price: 14.99,
    stock: 200,
    category: "Books",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "10",
    name: "Water Bottle",
    description: "Insulated stainless steel water bottle, 24oz",
    price: 29.99,
    stock: 75,
    category: "Sports",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "11",
    name: "Yoga Mat",
    description: "Non-slip yoga mat with carrying strap",
    price: 34.99,
    stock: 0,
    category: "Sports",
    status: "Out of Stock",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "12",
    name: "Desk Organizer",
    description: "Wooden desk organizer with multiple compartments",
    price: 24.99,
    stock: 30,
    category: "Home & Kitchen",
    status: "Active",
    imageUrl: "https://placeholder.svg?height=200&width=200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Helper function to sort products
function sortProducts(
  productsToSort: Product[],
  sortField: SortField = "name",
  sortDirection: SortDirection = "asc",
): Product[] {
  return [...productsToSort].sort((a, b) => {
    let valueA = a[sortField]
    let valueB = b[sortField]

    // Handle string comparisons
    if (typeof valueA === "string" && typeof valueB === "string") {
      valueA = valueA.toLowerCase()
      valueB = valueB.toLowerCase()
    }

    // Handle numeric comparisons
    if (sortDirection === "asc") {
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0
    } else {
      return valueA < valueB ? 1 : valueA > valueB ? -1 : 0
    }
  })
}

// Helper function to filter products by search term
function filterProducts(productsToFilter: Product[], searchTerm: string): Product[] {
  if (!searchTerm) return productsToFilter

  const lowerCaseSearch = searchTerm.toLowerCase()
  return productsToFilter.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerCaseSearch) ||
      product.description.toLowerCase().includes(lowerCaseSearch) ||
      product.category.toLowerCase().includes(lowerCaseSearch),
  )
}

// Helper function to paginate products
function paginateProducts(
  productsToPage: Product[],
  page = 1,
  pageSize = 10,
): { paginatedProducts: Product[]; totalPages: number } {
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedProducts = productsToPage.slice(startIndex, endIndex)
  const totalPages = Math.ceil(productsToPage.length / pageSize)

  return { paginatedProducts, totalPages }
}

// GET all products with sorting, filtering, and pagination
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const pageSize = Number.parseInt(searchParams.get("pageSize") || "5")
    const sortField = (searchParams.get("sortField") || "name") as SortField
    const sortDirection = (searchParams.get("sortDirection") || "asc") as SortDirection
    const search = searchParams.get("search") || ""

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Filter products by search term
    const filteredProducts = filterProducts(products, search)

    // Sort products
    const sortedProducts = sortProducts(filteredProducts, sortField, sortDirection)

    // Paginate products
    const { paginatedProducts, totalPages } = paginateProducts(sortedProducts, page, pageSize)

    // Prepare response
    const response: ProductsResponse = {
      products: paginatedProducts,
      totalItems: filteredProducts.length,
      totalPages,
      currentPage: page,
      pageSize,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Error in GET /api/products:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// POST create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.category || body.price === undefined) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Create new product
    const newProduct: Product = {
      id: Date.now().toString(),
      name: body.name,
      description: body.description || "",
      price: body.price,
      stock: body.stock || 0,
      category: body.category,
      status: body.status || "Active",
      imageUrl: body.imageUrl || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Add to "database"
    products.push(newProduct)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(newProduct, { status: 201 })
  } catch (error) {
    console.error("Error in POST /api/products:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
