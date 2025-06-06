import { type NextRequest, NextResponse } from "next/server"
import type { Product } from "@/lib/types"

// This is a reference to the mock database in the main route handler
// In a real application, you would use a proper database
import { products } from "../route"

// GET a single product by ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    const product = products.find((p) => p.id === id)

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error("Error in GET /api/products/[id]:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// PUT update a product
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = params.id
    const body = await request.json()

    // Find product index
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    // Update product
    const updatedProduct: Product = {
      ...products[index],
      ...body,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    }

    products[index] = updatedProduct

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(updatedProduct)
  } catch (error) {
    console.error("Error in PUT /api/products/[id]:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// DELETE a product
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    // Find product index
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    // Remove product
    products.splice(index, 1)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in DELETE /api/products/[id]:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
