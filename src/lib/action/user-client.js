
const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Update user role
export const updateUserRole = async (id, role) => {
    try {
        const res = await fetch(`${BASE_URL}/users/${id}/role`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ role }),
        });

        return await res.json();

    } catch (error) {
        console.log(error);

        return {
            success: false,
            message: "Failed to update role",
        };
    }
};
