import React from "react";
import ModelActions from "./ModelActions";

const SingleModel = ({ modelItem, smallView, onEdit, onShow }: any) => {

  return (
    <>
      {!smallView && (
        <div className="items-center justify-between border-t border-gray-3 py-5 px-7.5 hidden md:flex">
          <div className="min-w-[111px]">
            <p className="text-custom-sm text-red">#{modelItem.id}</p>
          </div>
          <div className="min-w-[175px]">
            <p className="text-custom-sm text-dark">{modelItem.name}</p>
          </div>
           <div className="min-w-[175px]">
            <p className="text-custom-sm text-dark">{modelItem.brandName}</p>
          </div>
          <div className="flex gap-5 items-center">
            <ModelActions 
              onViewDetails={() => onShow(modelItem)}
              onEdit={() => onEdit(modelItem)}
            />
          </div>
        </div>
      )}

      {smallView && (
        <div className="block md:hidden">
          <div className="py-4.5 px-7.5">
            <div>
              <p className="text-custom-sm text-dark">
                <span className="font-bold pr-2">ID:</span> #{modelItem.id}
              </p>
            </div>
            <div>
              <p className="text-custom-sm text-dark">
                <span className="font-bold pr-2">Name:</span> {modelItem.name}
              </p>
            </div>
            <div>
              <p className="text-custom-sm text-dark">
                <span className="font-bold pr-2">Brand:</span> {modelItem.brandName}
              </p>
            </div>
            <div>
              <p className="text-custom-sm text-dark flex items-center">
                <span className="font-bold pr-2">Actions:</span>
                <ModelActions 
                  onViewDetails={() => onShow(modelItem)}
                  onEdit={() => onEdit(modelItem)}
                />
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SingleModel;