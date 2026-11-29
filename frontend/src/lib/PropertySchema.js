import { z } from "zod";

const propertySchema = z.object({

    Name: z.string()
        .min(4, "Property name must be at least 4 characters"),

    location: z.string()
        .min(3, "Enter a valid location"),

    price: z.coerce.number()
        .positive("Rent must be greater than zero"),

    propertyType: z.enum(
        ["Apartment", "House", "Villa", "Commercial"],
        { message: "Please select a property type" }
    )

})

export default propertySchema;