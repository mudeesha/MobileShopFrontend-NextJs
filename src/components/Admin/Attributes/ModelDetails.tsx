import React from "react";

const ModelDetails = ({ attributeItem }: any) => {
  return (
    <>
      <div className="items-center justify-between py-4.5 px-7.5 hidden md:flex ">
        <div className="min-w-[113px]">
          <p className="text-custom-sm text-dark font-semibold">
            {attributeItem.attributeTypeName}
          </p>
          <ul className="list-disc list-inside max-h-40 overflow-auto mt-2">
            {attributeItem.attributeValues.map((val: any) => (
              <li key={val.id} className="text-custom-sm text-dark">
                {val.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ModelDetails;
