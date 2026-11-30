import { getCategories } from '@/lib/action/equipment';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const AllEquipment = async () => {
    const result = await getCategories();

    const equipments = Array.isArray(result) ? result : [];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
                        Explore Our Collection
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        All Available Equipment
                    </h1>

                    <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                        Find the right equipment for your work. Browse our
                        collection and rent quality equipment at affordable prices.
                    </p>
                </div>

                {/* Equipment Count */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        Explore Equipment
                    </h2>

                    <p className="text-sm text-gray-500">
                        {equipments.length} Equipment Found
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                    {equipments.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >

                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.equipmentName}
                                    fill
                                    unoptimized
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                <span className="absolute top-4 left-4 bg-white text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                                    {item.category}
                                </span>

                                <span className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
                                    item.status === 'Approved'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {item.status}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-5">

                                <div className="flex justify-between items-start gap-3">
                                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                                        {item.equipmentName}
                                    </h3>

                                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md whitespace-nowrap">
                                        {item.condition}
                                    </span>
                                </div>

                                <p className="text-gray-500 text-sm mt-3 line-clamp-2 min-h-10">
                                    {item.description}
                                </p>

                                {/* Location */}
                                <div className="flex items-center gap-2 text-gray-500 text-sm mt-4">
                                    <span>📍</span>
                                    <span>{item.location}</span>
                                </div>

                                {/* Details */}
                                <div className="grid grid-cols-2 gap-3 mt-5 py-4 border-y border-gray-100">

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Rental Type
                                        </p>
                                        <p className="text-sm font-semibold text-gray-700 mt-1">
                                            {item.rentalType}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Available Quantity
                                        </p>
                                        <p className="text-sm font-semibold text-gray-700 mt-1">
                                            {item.quantity} Units
                                        </p>
                                    </div>

                                </div>

                                {/* Price & Button */}
                                <div className="flex items-center justify-between mt-5">

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Starting from
                                        </p>

                                        <p className="text-xl font-bold text-indigo-600">
                                            ৳{Number(item.rentalPrice).toLocaleString('en-BD')}
                                            <span className="text-xs text-gray-400 font-normal">
                                                /{item.rentalType?.toLowerCase() === 'daily' ? 'day' : item.rentalType?.toLowerCase()}
                                            </span>
                                        </p>
                                    </div>

                                    <Link
                                        href={`/all-equipment/${item._id}`}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>
                        </div>
                    ))}

                </div>

                {/* Empty State */}
                {equipments.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-2xl border">
                        <h3 className="text-xl font-bold text-gray-700">
                            No Equipment Found
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Currently there are no available equipment.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default AllEquipment;