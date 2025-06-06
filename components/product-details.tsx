"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import type { Product } from "@/lib/types"

interface ProductDetailsProps {
  product: Product
  onClose: () => void
}

export default function ProductDetails({ product, onClose }: ProductDetailsProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="flex justify-center items-center bg-muted/20 rounded-lg p-4">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl || "/placeholder.svg"}
                alt={product.name}
                width={200}
                height={200}
                className="object-contain max-h-[200px]"
              />
            ) : (
              <div className="w-[200px] h-[200px] bg-muted flex items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">{product.category}</Badge>
                <Badge variant={product.status === "Active" ? "default" : "secondary"}>{product.status}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="font-medium">Price:</div>
              <div>${product.price.toFixed(2)}</div>

              <div className="font-medium">Stock:</div>
              <div>{product.stock} units</div>

              <div className="font-medium">ID:</div>
              <div className="truncate">{product.id}</div>
            </div>

            <div className="pt-2">
              <h4 className="text-sm font-medium mb-1">Description:</h4>
              <p className="text-sm text-muted-foreground">{product.description || "No description available."}</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
