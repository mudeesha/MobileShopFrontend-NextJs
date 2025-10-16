"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import EditProductModal from "./EditProductModal";

// Product type
export type Product = {
  id: number;
  sku: string;
  brandName: string;
  modelName: string;
  attributes: { id: number; type: string; value: string }[];
  stockQuantity: number;
  price: number;
};

// ✅ Actions cell component
function ProductActionsCell({ product }: { product: Product }) {
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <>
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          className="flex items-center gap-1 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
          onClick={() => setOpenEdit(true)}
        >
          <Pencil className="h-4 w-4" />
          Edit
        </Button>

        <Button
          size="sm"
          className="flex items-center gap-1 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
          onClick={() => console.log("Delete clicked")}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>

      <EditProductModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        product={product}
        onSave={(updated) => console.log("Updated product:", updated)}
      />
    </>
  );
}

// Columns definition
export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        ID
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "brandName",
    header: "Brand",
  },
  {
    accessorKey: "modelName",
    header: "Model",
  },
  {
    accessorKey: "attributes",
    header: "Attributes",
    cell: ({ row }) => {
      const attrs = row.original.attributes;
      if (!attrs || attrs.length === 0) return "—";
      return (
        <div>
          {attrs.map((a: any, index: number) => (
            <div key={index}>
              {a.type} - {a.value}
            </div>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "stockQuantity",
    header: "Stock",
  },
  {
    accessorKey: "price",
    header: "Price (Rs)",
    cell: ({ row }) => `Rs. ${row.original.price.toLocaleString()}`,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <ProductActionsCell product={row.original} />,
  },
];
