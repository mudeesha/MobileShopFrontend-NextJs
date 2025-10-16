"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Trash2, Plus } from "lucide-react";

interface Attribute {
  id: number;
  type: string;
  value: string;
}

interface Product {
  id: number;
  sku: string;
  brandId: number;
  brandName: string;
  modelId: number;
  modelName: string;
  attributes: Attribute[];
  stockQuantity: number;
  price: number;
}

interface EditProductModalProps {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  onSave: (updated: Product) => void;
}

const EditProductModal: React.FC<EditProductModalProps> = ({
  open,
  onClose,
  product,
  onSave,
}) => {
  const [form, setForm] = useState({
    sku: "",
    brandName: "",
    modelName: "",
    price: 0,
    stockQuantity: 0,
    attributes: [] as Attribute[],
  });

  useEffect(() => {
    if (product) {
      setForm({
        sku: product.sku,
        brandName: product.brandName,
        modelName: product.modelName,
        price: product.price,
        stockQuantity: product.stockQuantity,
        attributes: product.attributes || [],
      });
    }
  }, [product]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index?: number,
    field?: "type" | "value"
  ) => {
    const { name, value } = e.target;
    if (index !== undefined && field) {
      const newAttributes = [...form.attributes];
      newAttributes[index] = { ...newAttributes[index], [field]: value };
      setForm((prev) => ({ ...prev, attributes: newAttributes }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: e.target.type === "number" ? Number(value) : value,
      }));
    }
  };

  const handleAddAttribute = () => {
    setForm((prev) => ({
      ...prev,
      attributes: [...prev.attributes, { id: Date.now(), type: "", value: "" }],
    }));
  };

  const handleRemoveAttribute = (index: number) => {
    const newAttributes = [...form.attributes];
    newAttributes.splice(index, 1);
    setForm((prev) => ({ ...prev, attributes: newAttributes }));
  };

  const handleSave = () => {
    if (product) {
      onSave({ ...product, ...form });
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      id="edit-product-modal"
      tabIndex={-1}
      aria-hidden="true"
      className="fixed inset-0 z-[99999] flex justify-center items-center bg-[#000]/40"
    >
      <div className="relative w-full max-w-lg p-4">
        <div className="relative bg-white rounded-lg shadow-lg dark:bg-gray-700 flex flex-col max-h-[90vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b rounded-t dark:border-gray-600">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Edit Product
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            <div className="grid gap-1">
              <Label htmlFor="sku">SKU</Label>
              <Input id="sku" name="sku" value={form.sku} onChange={handleChange} />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="brandName">Brand</Label>
              <Input
                id="brandName"
                name="brandName"
                value={form.brandName}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="modelName">Model</Label>
              <Input
                id="modelName"
                name="modelName"
                value={form.modelName}
                onChange={handleChange}
              />
            </div>

            {/* Dynamic Attributes */}
            <div className="space-y-2">
              <Label>Attributes</Label>
              {form.attributes.map((attr, index) => (
                <div key={attr.id} className="flex gap-2 items-center">
                  <Input
                    placeholder="Type"
                    value={attr.type}
                    onChange={(e) => handleChange(e, index, "type")}
                  />
                  <Input
                    placeholder="Value"
                    value={attr.value}
                    onChange={(e) => handleChange(e, index, "value")}
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemoveAttribute(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="mt-2 flex items-center gap-1 bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
                onClick={handleAddAttribute}
              >
                <Plus className="h-4 w-4" />
                Add Attribute
              </Button>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="price">Price</Label>
              <Input
                type="number"
                id="price"
                name="price"
                value={form.price}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="stockQuantity">Stock Quantity</Label>
              <Input
                type="number"
                id="stockQuantity"
                name="stockQuantity"
                value={form.stockQuantity}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 p-4 border-t border-gray-200 dark:border-gray-600 rounded-b">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProductModal;
