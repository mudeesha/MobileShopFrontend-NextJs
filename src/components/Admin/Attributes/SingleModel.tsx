import React from "react";
import ModelActions from "./ModelActions";

const SingleModel = ({ attributeItem, smallView, onEdit, onShow }: any) => {
  // attributeItem example structure:
  // {
  //   attributeTypeId: 1,
  //   attributeTypeName: "RAM",
  //   attributeValues: [
  //     { id: 1, value: "4GB" },
  //     { id: 2, value: "6GB" },
  //     ...
  //   ]
  // }

  return (
    <>
      {!smallView && (
        <div className="border-t border-gray-300 py-5 px-7.5 hidden md:flex items-center justify-between">
          <div className="min-w-[111px]">
            <p className="text-custom-sm text-red">#{attributeItem.attributeTypeId}</p>
          </div>
          <div className="min-w-[175px]">
            <p className="text-custom-sm text-dark font-semibold">{attributeItem.attributeTypeName}</p>
          </div>
          <div className="flex gap-5 items-center">
            <ModelActions
              onViewDetails={() => onShow(attributeItem)}
              onEdit={() => onEdit(attributeItem)}
            />
          </div>
        </div>
      )}

      {smallView && (
        <div className="block md:hidden border-b border-gray-300 py-4.5 px-7.5">
          <div>
            <p className="text-custom-sm text-dark">
              <span className="font-bold pr-2">ID:</span> #{attributeItem.attributeTypeId}
            </p>
          </div>
          <div>
            <p className="text-custom-sm text-dark">
              <span className="font-bold pr-2">Name:</span> {attributeItem.attributeTypeName}
            </p>
          </div>
          <div className="mt-2">
            <ModelActions
              onViewDetails={() => onShow(attributeItem)}
              onEdit={() => onEdit(attributeItem)}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SingleModel;
