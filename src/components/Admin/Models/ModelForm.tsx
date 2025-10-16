import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "https://localhost:7217";

const ModelForm = ({ model, onClose, onSave, isAddMode }: any) => {
  const [name, setName] = useState(isAddMode ? "" : model?.name || "");
  const [brandId, setBrandId] = useState(isAddMode ? "" : model?.brandId || "");
  const [brands, setBrands] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load brands on mount
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const res = await axios.get(`${API_BASE}/api/brands`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        setBrands(res.data);

        // Preselect brand in edit mode
        if (!isAddMode && model?.brandId) {
          setBrandId(model.brandId);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load brands");
      }
    };
    fetchBrands();
  }, [isAddMode, model]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Model name is required");
      return;
    }
    if (!brandId) {
      toast.error("Brand is required");
      return;
    }

    setIsLoading(true);
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const payload = { name, brandId };

      if (isAddMode) {
        await axios.post(`${API_BASE}/api/models`, payload, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        toast.success("Model added successfully");
      } else {
        await axios.put(`${API_BASE}/api/models/${model?.id}`, payload, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        toast.success("Model updated successfully");
      }

      onSave?.();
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
        {/* Model Name */}
        <div className="mb-4">
          <label className="block text-sm text-dark mb-2">Model Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Model name"
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        {/* Brand Dropdown */}
        <div className="mb-4">
          <label className="block text-sm text-dark mb-2">Brand</label>
          <select
            value={brandId}
            onChange={(e) => setBrandId(Number(e.target.value))}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option value="">Select a brand</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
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
            {isLoading ? "Saving..." : isAddMode ? "Add Model" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModelForm;
