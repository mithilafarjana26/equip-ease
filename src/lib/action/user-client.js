'use server'
import { protectedMutation } from "./user";

const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Update user role
export const updateUserRole = async (id, role) => {
    try {
        const api = `${BASE_URL}/users/${id}/role`
        const res = await protectedMutation(api,"PATCH",{role});

        return await res.json();

    } catch (error) {
        console.log(error);

        return {
            success: false,
            message: "Failed to update role",
        };
    }
};
