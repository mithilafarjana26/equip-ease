import { getAllRentals } from "@/lib/action/equipment";
import React from "react";

const AllRentals = async () => {
  const rentals = await getAllRentals();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          All Rentals
        </h1>
        <p className="text-gray-500 mt-2">
          Manage all booked equipment and customers.
        </p>
      </div>

      {rentals.length === 0 ? (
        <p>No rentals found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {rentals.map((item) => (
            <div
              key={item._id}
              className="border rounded-xl p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.equipmentName}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h2 className="text-xl font-bold mt-4">
                {item.equipmentName}
              </h2>

              <p className="text-sm text-gray-500">
                {item.category}
              </p>

              <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">
                  Customer Information
                </h3>

                <p>Name: {item.customerName}</p>
                <p>Email: {item.customerEmail}</p>
                <p>Duration: {item.rentalDuration} Days</p>
                <p>Quantity: {item.quantity}</p>
              </div>

              <div className="mt-4 flex justify-between">
                <span>Payment</span>
                <span>{item.paymentStatus}</span>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default AllRentals;