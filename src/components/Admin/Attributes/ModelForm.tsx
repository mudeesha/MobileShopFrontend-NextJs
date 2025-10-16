import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "https://localhost:7217";

const AttributeForm = ({ attributeItem, onClose, onSave, isAddMode }: any) => {
  const [typeName, setTypeName] = useState(isAddMode ? "" : attributeItem?.attributeTypeName || "");
  const [values, setValues] = useState<string[]>(isAddMode ? [] : attributeItem?.attributeValues?.map((v: any) => v.value) || []);
  const [newValue, setNewValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Add new value to the values array
  const handleAddValue = () => {
    if (newValue.trim() === "") {
      toast.error("Value cannot be empty");
      return;
    }
    
    if (values.includes(newValue.trim())) {
      toast.error("Value already added");
      return;
    }
    setValues((prev) => [...prev, newValue.trim()]);
    setNewValue("");
  };

  // Remove value from the list
  const handleRemoveValue = (val: string) => {
    setValues((prev) => prev.filter((v) => v !== val));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!typeName.trim()) {
      toast.error("Attribute type name is required");
      return;
    }

    if (values.length === 0) {
      toast.error("Please add at least one attribute value");
      return;
    }

    setIsLoading(true);
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      // Payload structure expected by backend
      const payload = {
        type: typeName.trim(),
        values: values,
      };

      if (isAddMode) {
        await axios.post(`${API_BASE}/api/AttributeValues/type-with-values`, payload, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        toast.success("Attribute type and values added successfully");
      } else {
        // You may want to implement update logic here if your backend supports it
        toast.error("Update is not implemented yet");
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
        {/* Attribute Type Name */}
        <div className="mb-4">
          <label className="block text-sm text-dark mb-2">Attribute Type Name</label>
          <input
            value={typeName}
            onChange={(e) => setTypeName(e.target.value)}
            placeholder="Attribute type name"
            className="w-full rounded-md border px-3 py-2 text-sm"
            disabled={!isAddMode} // disable editing type name in edit mode if you want
          />
        </div>

        {/* Attribute Values Input */}
        <div className="mb-4">
          <label className="block text-sm text-dark mb-2">Attribute Values</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Add new value"
              className="flex-grow rounded-md border px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={handleAddValue}
              className="inline-flex font-medium text-custom-sm py-[7px] px-4 rounded-[5px] bg-blue text-white hover:bg-blue-dark"
            >
              Add
            </button>
          </div>
          <div>
            {values.length === 0 && <p className="text-sm text-gray-500">No values added yet</p>}
            <ul className="list-disc list-inside max-h-32 overflow-auto">
              {values.map((val) => (
                <li key={val} className="flex justify-between items-center text-sm text-dark py-1">
                  <span>{val}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveValue(val)}
                    className="text-red-500 hover:text-red-700 font-bold ml-4"
                    aria-label={`Remove value ${val}`}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </div>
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
            {isLoading ? "Saving..." : isAddMode ? "Add Attribute" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AttributeForm;
