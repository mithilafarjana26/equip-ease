
"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import {
  CalendarDays,
  Package,
  User,
  MapPin,
  Loader2
} from "lucide-react";

const EquipmentRental = () => {
  const { data: session } = useSession();

  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!session?.user?.id) return;

    const getRentals = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `${BASE_URL}/my-equipment-rentals/${session.user.id}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch rentals");
        }

        const data = await res.json();
        setRentals(data);

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getRentals();
  }, [session?.user?.id, BASE_URL]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase();

    if (value === "paid" || value === "approved" || value === "completed") {
      return "bg-green-100 text-green-700";
    }

    if (value === "pending") {
      return "bg-yellow-100 text-yellow-700";
    }

    if (value === "rejected" || value === "failed" || value === "cancelled") {
      return "bg-red-100 text-red-700";
    }

    return "bg-gray-100 text-gray-600";
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <Loader2 className="animate-spin w-8 h-8 text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-white min-h-screen">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          My Equipment Rental
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all rental applications for your equipment.
        </p>
      </div>

      {/* Total Rentals */}
      <div className="mb-6 bg-indigo-50 border border-indigo-100 rounded-xl p-5">
        <p className="text-sm text-gray-600">Total Rental Applications</p>
        <h2 className="text-3xl font-bold text-indigo-700 mt-1">
          {rentals.length}
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-xl">

        <table className="w-full text-sm text-left min-w-[1100px]">

          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-4">Customer Information</th>
              <th className="p-4">Equipment Information</th>
              <th className="p-4">Rental Duration</th>
              <th className="p-4">Required Quantity</th>
              <th className="p-4">Booking Amount</th>
              <th className="p-4">Payment Status</th>
              <th className="p-4">Booking Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {rentals.length > 0 ? (
              rentals.map((rental) => (
                <tr
                  key={rental._id}
                  className="hover:bg-gray-50 transition"
                >

                  {/* Customer Information */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <User size={18} className="text-indigo-500" />

                      <div>
                        <p className="font-semibold text-gray-800">
                          {rental.customerName ||
                            rental.userName ||
                            rental.applicantName ||
                            "N/A"}
                        </p>

                        <p className="text-xs text-gray-500">
                          {rental.customerEmail ||
                            rental.userEmail ||
                            rental.applicantEmail ||
                            "N/A"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Equipment Information */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {rental.equipmentImage && (
                        <img
                          src={rental.equipmentImage}
                          alt={rental.equipmentName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {rental.equipmentName || "N/A"}
                        </p>

                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} />
                          {rental.equipmentLocation || "N/A"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Rental Duration */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <CalendarDays
                        size={17}
                        className="text-indigo-500"
                      />

                      <div className="text-xs">
                        <p>
                          {formatDate(
                            rental.rentalStartDate || rental.startDate
                          )}
                        </p>

                        <p className="text-gray-400">to</p>

                        <p>
                          {formatDate(
                            rental.rentalEndDate || rental.endDate
                          )}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Required Quantity */}
                  <td className="p-4 font-medium">
                    {rental.quantity || rental.requiredQuantity || 0}
                  </td>

                  {/* Booking Amount */}
                  <td className="p-4 font-semibold text-gray-800">
                    ৳{rental.totalAmount || rental.bookingAmount || 0}
                  </td>

                  {/* Payment Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        rental.paymentStatus
                      )}`}
                    >
                      {rental.paymentStatus || "Unknown"}
                    </span>
                  </td>

                  {/* Booking Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        rental.bookingStatus || rental.status
                      )}`}
                    >
                      {rental.bookingStatus || rental.status || "Pending"}
                    </span>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-16">
                  <Package
                    size={45}
                    className="mx-auto text-gray-300 mb-3"
                  />

                  <h3 className="text-lg font-semibold text-gray-700">
                    No Rental Applications Found
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Your equipment rental applications will appear here.
                  </p>
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

    </div>
  );
};

export default EquipmentRental;
