const BASE_URL= process.env.NEXT_PUBLIC_API_BASE_URL|| 'http://localhost:5000'
//create categories

export const createCategories = async(data)=>{
    const res = await fetch(`${BASE_URL}/categories`,{
        method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(data),
    })
    return res.json()
}

//get all categories

export const getCategories = async(query = '')=>{
    const res = await fetch(`${BASE_URL}/categories?${query}`)
    return res.json()
}

//find one jobsa

export const getOneCategory = async(categoriesId)=>{
    const res=await fetch(`${BASE_URL}/categories/${categoriesId}`)
    return res.json()
}

//delete jobs api
export const deleteCategory = async(id)=>{
    const res = await fetch(`${BASE_URL}/categories/${id}`,{
        method:"DELETE",
    })
    return res.json()
}

//applications post

export const createApplication = async(data) =>{
    const res = await fetch(`${BASE_URL}/application`,{
         method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(data),
    })
    return res.json()
}

//get application by users

export const  getApplication = async(query = '') =>{
    const res = await fetch(`${BASE_URL}/application?${query}`)
    return res.json()
}
//get  users

export const  getUsers = async() =>{
    const res = await fetch(`${BASE_URL}/user`)
    return res.json()
}

//update user table

export const updateUserRole = async (id, role) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/${id}/role`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ role })
            }
        );

        const data = await res.json();

        return data;

    } catch (error) {
        console.log(error);

        return {
            success: false,
            message: 'Failed to update role'
        };
    }
};



//delete application api
export const deleteApplicant = async(id)=>{
    const res = await fetch(`${BASE_URL}/application/${id}`,{
        method:"DELETE",
    })
    return res.json()
}

//count
export const  getApplicationCount = async(query = '') =>{
    const res = await fetch(`${BASE_URL}/application/count?${query}`)
    return res.json()
}

//payment 

export const checkOutVerify=async(sessionId)=>{
    const res=await fetch(`${BASE_URL}/payments/checkout-verify`,{
         method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({sessionId}),
    })
    return res.json()
}


//payment user verification

export const getUserPremiumById=async(userId)=>{
    const res= await fetch(`${BASE_URL}/user/${userId}/premium`)
    return res.json()
}



//equipment rental

export const getMyEquipmentRentals = async (managerId) => {
  const res = await fetch(`${BASE_URL}/my-equipment-rentals/${managerId}`);
 return res.json();
};


export const getAllRentals = async () => {
 const res = await fetch(`${BASE_URL}/admin/all-rentals`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch rentals");
  }

  return res.json();
};
