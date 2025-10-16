import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "https://localhost:7217";

const BrandForm = ({ brand, onClose, onSave, isAddMode }: any) => {
  const [name, setName] = useState(isAddMode ? "" : brand?.name || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    setIsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;

      if (isAddMode) {
        const res = await axios.post(
          `${API_BASE}/api/brands`,
          { name },
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );
        toast.success("Brand added successfully");
      } else {
        const res = await axios.put(
          `${API_BASE}/api/brands/${brand?.id}`,
          { name },
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );
        toast.success("Brand updated successfully");
      }

      if (onSave) onSave();
      else onClose();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full px-6">
      <form onSubmit={handleSubmit} className="w-full">
        <div className="mb-4">
          <label className="block text-sm text-dark mb-2">Name</label>
          <input
            value={name}
            onChange={handleNameChange}
            placeholder="Brand name"
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end gap-3 w-full">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex font-medium text-custom-sm py-[7px] px-5 rounded-[5px] border bg-white hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex font-medium text-custom-sm py-[7px] px-5 rounded-[5px] bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : isAddMode ? "Add Brand" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BrandForm;
