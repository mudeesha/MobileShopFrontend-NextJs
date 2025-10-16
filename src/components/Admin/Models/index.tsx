'use client';

import React, { useEffect, useState } from "react";
import axios from "axios";
import SingleModel from "./SingleModel";
import ModelModal from "./ModelModal";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "https://localhost:7217";

const Models = () => {
  const [models, setModels] = useState<any[]>([]);
  const [modalType, setModalType] = useState<"add" | "edit" | "show" | null>(null);
  const [currentModel, setCurrentModel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  const fetchModels = async () => {
    try {
      setLoading(true);
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await axios.get(`${API_BASE}/api/models`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      setModels(res.data);
    } catch (err: any) {
      console.error("fetchModels error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    // fetch on mount (client-side)
    fetchModels();
  }, []);

  const handleAddModel = () => {
    setModalType("add");
    setCurrentModel(null);
  };

  const handleEditModel = (models: any) => {
    setModalType("edit");
    setCurrentModel(models);
  };

  const handleShowModel = (models: any) => {
    setModalType("show");
    setCurrentModel(models);
  };

  const closeModal = () => {
    setModalType(null);
    setCurrentModel(null);
  };

  // Called by child after successful add/edit
  const handleSave = async () => {
    await fetchModels();
    closeModal();
  };

  // Avoid rendering before hydration to prevent mismatches
  if (!isMounted) return null;

  return (
    <>
      <div className="w-full overflow-x-auto">
        <div className="mb-4 flex items-center gap-3">
          <button
            className="inline-flex font-medium text-custom-sm py-[7px] px-5 rounded-[5px] bg-blue text-white ease-out duration-200 hover:bg-blue-dark"
            onClick={handleAddModel}
          >
            Add models
          </button>

        </div>

        <div className="min-w-[770px]">
          {loading ? (
            <p className="py-9.5 px-4 sm:px-7.5 xl:px-10">Loading models...</p>
          ) : models.length > 0 ? (
            <>
              <div className="items-center justify-between py-4.5 px-7.5 hidden md:flex">
                <div className="min-w-[111px]">
                  <p className="text-custom-sm text-dark">Id</p>
                </div>
                <div className="min-w-[175px]">
                  <p className="text-custom-sm text-dark">Name</p>
                </div>
                <div className="min-w-[175px]">
                  <p className="text-custom-sm text-dark">Brand</p>
                </div>
                <div className="min-w-[113px]">
                  <p className="text-custom-sm text-dark">Action</p>
                </div>
              </div>

              {models.map((modelItem) => (
                <SingleModel
                  key={modelItem.id}
                  modelItem={modelItem}
                  smallView={false}
                  onEdit={handleEditModel}
                  onShow={handleShowModel}
                />
              ))}
            </>
          ) : (
            <p className="py-9.5 px-4 sm:px-7.5 xl:px-10">You don&apos;t have any models!</p>
          )}
        </div>
        
      </div>

      {modalType && (
        <ModelModal
          type={modalType}
          model={currentModel}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default Models;
