"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { DataTable } from "./data-table";
import { columns, Product } from "./columns";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "https://localhost:7217";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await axios.get(
        `${API_BASE}/api/Products?searchTerm=${encodeURIComponent(
          searchTerm
        )}&pageNumber=${pageNumber}&pageSize=${pageSize}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      setProducts(res.data.items || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("fetchProducts error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, pageNumber]);

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPageNumber(1);
          }}
          className="border rounded-md px-3 py-2 w-1/3"
        />
      </div>

      {loading ? (
        <p className="py-9.5 px-4 sm:px-7.5 xl:px-10">Loading products...</p>
      ) : products.length > 0 ? (
        <DataTable
          columns={columns}
          data={products}
          pageNumber={pageNumber}
          totalPages={totalPages}
          onPageChange={setPageNumber}
        />
      ) : (
        <p className="py-9.5 px-4 sm:px-7.5 xl:px-10">
          You don&apos;t have any products!
        </p>
      )}
    </div>
  );
};

export default Products;
