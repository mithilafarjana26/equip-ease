import { requiredRole } from '@/lib/action/user';
import React from 'react';

const AdminLayout = async({children}) => {
       await requiredRole('admin')
        return children;
};

export default AdminLayout;