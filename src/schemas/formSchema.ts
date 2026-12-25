import { z } from "zod";

const name = z.string().trim().min(1, "Name is required");

// A country is only required when the user is not an Australian citizen.
export const formSchema = z.discriminatedUnion("isAustralianCitizen", [
  z.object({
    name,
    isAustralianCitizen: z.literal(true),
    countryOfCitizenship: z.null(),
  }),
  z.object({
    name,
    isAustralianCitizen: z.literal(false),
    countryOfCitizenship: z
      .string()
      .trim()
      .min(1, "Country of Citizenship is required"),
  }),
]);
