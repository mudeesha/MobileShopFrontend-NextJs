import React from "react";
import BrandActions from "./BrandActions";

const SingleBrand = ({ brandItem, smallView, onEdit, onShow }: any) => {
  return (
    <>
      {!smallView && (
        <div className="items-center justify-between border-t border-gray-3 py-5 px-7.5 hidden md:flex">
          <div className="min-w-[111px]">
            <p className="text-custom-sm text-red">#{brandItem.id}</p>
          </div>
          <div className="min-w-[175px]">
            <p className="text-custom-sm text-dark">{brandItem.name}</p>
          </div>
          <div className="flex gap-5 items-center">
            <BrandActions 
              onViewDetails={() => onShow(brandItem)}
              onEdit={() => onEdit(brandItem)}
            />
          </div>
        </div>
      )}

      {smallView && (
        <div className="block md:hidden">
          <div className="py-4.5 px-7.5">
            <div>
              <p className="text-custom-sm text-dark">
                <span className="font-bold pr-2">ID:</span> #{brandItem.id}
              </p>
            </div>
            <div>
              <p className="text-custom-sm text-dark">
                <span className="font-bold pr-2">Name:</span> {brandItem.name}
              </p>
            </div>
            <div>
              <p className="text-custom-sm text-dark flex items-center">
                <span className="font-bold pr-2">Actions:</span>
                <BrandActions 
                  onViewDetails={() => onShow(brandItem)}
                  onEdit={() => onEdit(brandItem)}
                />
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SingleBrand;