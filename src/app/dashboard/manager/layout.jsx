import { requiredRole } from '@/lib/action/user';
import React from 'react';

const ManagerLayout = async({children}) => {
       await requiredRole('manager')
        return children;
};

export default ManagerLayout;