export default async function useRegisterUser(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  street: string,
  houseNumber: string,
  zipcode: string,
  city: string,
  phone: string,
  foodbankId: number
) {
  try {
    const response = await fetch("http://localhost:8000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email: email,
        password: password,
        street: street,
        house_number: houseNumber,
        zipcode: zipcode,
        city: city,
        phone: phone,
        foodbank_id: foodbankId,
      }),
    })

    const data = await response.json()

    return {
      success: data.success,
      message: data.message,
    }
  } catch (error) {
    console.error("Register error:", error)
    return {
      success: false,
      message: "Er ging iets mis bij registreren",
    }
  }
}
