import React from "react";
import { FaBath, FaBed } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";

interface DetailPlanPopupProps {
  isOpen: boolean;
  onClose: () => void;
  property: any; 
}

const DetailPlanPopup: React.FC<DetailPlanPopupProps> = ({
  isOpen,
  onClose,
  property,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 left-96 top-20 bg-opacity-50 flex items-center justify-center overflow-scroll z-50 xs:left-32 lg:left-96 xl:left-96">
      <div className="bg-white overflow-scroll w-[270px] max-h-[75vh] rounded-lg shadow-lg relative">
        {/* Header */}
        <div className="p-4 border-b">
          <h3 className="text-sm uppercase text-gray-500">
            {/* Front Garage Conventional Collection */}
            {property.description}
          </h3>
          <h2 className="text-sm font-semibold">
            {" "}
            <span className="text-yellow-600">{property.address}</span> {property.location}
          </h2>
          <p className="text-sm text-gray-600">Edmonton, AB T6M 0T8</p>
        </div>

        {/* Icons Section */}
        <div className="p-4 flex justify-between border-b text-gray-600">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 border-r-2 border-gray-400 pr-2">
              <IoMdHome className="w-5 h-5 mr-1" />
              {property.size}
            </span>
            <span className="flex items-center gap-1 border-r-2 border-gray-400 pr-2">
              <FaBed className="w-5 h-5 mr-1" /> {property.bedrooms}
            </span>
            <span className="flex items-center gap-1 border-r-2 border-gray-400 pr-2">
              <FaBath className="w-5 h-5 mr-1" />{property.bathrooms}
            </span>
          </div>
        </div>

        <div className="p-4 grid grid-cols-2 gap-2">
          <img
            src={property.image}
            alt="House"
            className="w-full h-32 object-cover rounded"
          />
          <img
            src="/images/details-02.jpg"
            alt="Floor Plan"
            className="w-full h-32 object-cover rounded"
          />
        </div>

        {/* Model Home Gallery */}
        <div className="p-4">
          <h3 className="text-lg font-semibold border-b pb-2">
            Model Home Gallery
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <img
              src="/images/details-03.jpg"
              alt="Kitchen"
              className="col-span-2 w-full h-40 object-cover rounded"
            />
            <img
              src="/images/details-04.jpg"
              alt="Living Room"
              className="w-full h-24 object-cover rounded"
            />
            <img
              src="/images/details-05.jpg"
              alt="Stairs"
              className="w-full h-24 object-cover rounded"
            />
            <img
              src="/images/details-06.jpg"
              alt="Bedroom"
              className="col-span-2 w-full h-40 object-cover rounded"
            />
            <img
              src="/images/details-07.jpg"
              alt="Bathroom"
              className="w-full h-24 object-cover rounded"
            />
            <img
              src="/images/details-08.jpg"
              alt="Backyard"
              className="w-full h-24 object-cover rounded"
            />
            {/* Fixed Footer */}
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-11 right-4 text-gray-600 w-8 h-8 flex items-center justify-center border rounded-full"
        >
          &times;
        </button>
        {/* <div className="bottom-0 left-0 ">
          <div className="fixed w-80 bg-white p-4 border-t flex justify-between">
            <span className="text-xl font-semibold">$581,367</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-200 text-black rounded">
                View Plan Details
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">
                Request Info
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default DetailPlanPopup;
