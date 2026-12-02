'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { updateUserRole } from '@/lib/action/user-client';

const UsersTable = ({ users }) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [loadingId, setLoadingId] = useState(null);

    const handleRoleChange = (userId, role) => {
        setLoadingId(userId);

        startTransition(async () => {
            try {
                const result = await updateUserRole(userId, role);

                if (result?.success) {
                    toast.success('User role updated successfully!');
                    router.refresh();
                } else {
                    toast.error(result?.message || 'Failed to update role');
                }
            } catch (error) {
                toast.error('Something went wrong!');
            } finally {
                setLoadingId(null);
            }
        });
    };

    return (
        <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">#</th>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Registration Date</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {users.map((user, index) => (
                            <tr
                                key={user._id}
                                className="hover:bg-gray-50 transition"
                            >
                                <td className="px-6 py-4 text-gray-500">
                                    {index + 1}
                                </td>

                                <td className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap">
                                    {user.name || user.fullName || 'N/A'}
                                </td>

                                <td className="px-6 py-4 text-gray-600">
                                    {user.email}
                                </td>

                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${user.role === 'admin'
                                            ? 'bg-purple-100 text-purple-700'
                                            : user.role === 'manager'
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'bg-green-100 text-green-700'
                                        }`}
                                    >
                                        {user.role || 'customer'}
                                    </span>
                                </td>

                                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                    {user.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString('en-GB')
                                        : 'N/A'}
                                </td>

                                <td className="px-6 py-4">
                                    <select
                                        value={user.role || 'customer'}
                                        disabled={isPending && loadingId === user._id}
                                        onChange={(e) =>
                                            handleRoleChange(user._id, e.target.value)
                                        }
                                        className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-700 disabled:opacity-50"
                                    >
                                        <option value="customer">Customer</option>
                                        <option value="manager">manager</option>
                                        <option value="admin">Admin</option>
                                    </select>

                                    {loadingId === user._id && (
                                        <span className="text-xs text-indigo-600 ml-2">
                                            Updating...
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {users.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-10 text-gray-500">
                                    No registered users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersTable;