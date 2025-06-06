import type { Metadata } from "next"
import ProductDashboard from "@/components/product-dashboard"

export const metadata: Metadata = {
  title: "Product Management System",
  description: "A complete product management system with CRUD operations",
}

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Product Management System</h1>
      <ProductDashboard />
    </div>
  )
}
