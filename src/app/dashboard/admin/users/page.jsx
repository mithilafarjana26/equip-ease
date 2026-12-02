
import React from 'react';
import UsersTable from './users-table/page';
import { getUsers, requiredRole } from '@/lib/action/user';


const AllUsers = async () => {
    await requiredRole("admin");
    const result = await getUsers();

    const users = Array.isArray(result) ? result : result?.data || [];

    return (
        <div className="p-4 md:p-6">
            <div className="mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                    All Users
                </h1>
                <p className="text-gray-500 mt-2">
                    Manage all registered users and their roles.
                </p>
            </div>

            <div className="bg-white rounded-xl border shadow-sm p-4 mb-5">
                <p className="text-sm text-gray-500">Total Registered Users</p>
                <h2 className="text-3xl font-bold text-indigo-600 mt-1">
                    {users.length}
                </h2>
            </div>

            <UsersTable users={users} />
        </div>
    );
};

export default AllUsers;