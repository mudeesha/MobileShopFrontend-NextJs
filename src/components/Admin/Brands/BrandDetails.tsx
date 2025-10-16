import React from "react";

const BrandDetails = ({ brandItem }: any) => {
  return (
    <>
      <div className="items-center justify-between py-4.5 px-7.5 hidden md:flex ">
        <div className="min-w-[113px]">
          <p className="text-custom-sm text-dark">{brandItem.name}</p>
        </div>

      </div>
      
    </>
  );
};

export default BrandDetails;
