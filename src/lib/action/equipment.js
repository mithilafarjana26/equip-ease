
const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

// Create categories
export const createCategories = async (data) => {
    const res = await fetch(`${BASE_URL}/categories`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return res.json();
};

// Get all categories
export const getCategories = async (query = '') => {
    const res = await fetch(`${BASE_URL}/categories?${query}`);
    return res.json();
};

// Find one category
export const getOneCategory = async (categoriesId) => {
    const res = await fetch(`${BASE_URL}/categories/${categoriesId}`);
    return res.json();
};

// Delete category
export const deleteCategory = async (id) => {
    const res = await fetch(`${BASE_URL}/categories/${id}`, {
        method: "DELETE",
    });

    return res.json();
};

// Create application
export const createApplication = async (data) => {
    const res = await fetch(`${BASE_URL}/application`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return res.json();
};

// Get applications
export const getApplication = async (query = '') => {
    const res = await fetch(`${BASE_URL}/application?${query}`);
    return res.json();
};

// Delete application
export const deleteApplicant = async (id) => {
    const res = await fetch(`${BASE_URL}/application/${id}`, {
        method: "DELETE",
    });

    return res.json();
};

// Get application count
export const getApplicationCount = async (query = '') => {
    const res = await fetch(`${BASE_URL}/application/count?${query}`);
    return res.json();
};

// Payment verification
export const checkOutVerify = async (sessionId) => {
    const res = await fetch(`${BASE_URL}/payments/checkout-verify`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId }),
    });

    return res.json();
};

// Get user premium status
export const getUserPremiumById = async (userId) => {
    const res = await fetch(`${BASE_URL}/user/${userId}/premium`);
    return res.json();
};

// Get my equipment rentals
export const getMyEquipmentRentals = async (managerId) => {
    const res = await fetch(`${BASE_URL}/my-equipment-rentals/${managerId}`);
    return res.json();
};

// Get all rentals
export const getAllRentals = async () => {
    const res = await fetch(`${BASE_URL}/admin/all-rentals`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch rentals");
    }

    return res.json();
};
