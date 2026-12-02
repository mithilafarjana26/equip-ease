import { requiredRole } from '@/lib/action/user';
import React from 'react';

const CustomerLayout = async({children}) => {
    await requiredRole('customer')
    return children;
};

export default CustomerLayout;