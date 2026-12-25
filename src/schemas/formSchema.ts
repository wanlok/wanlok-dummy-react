import { z } from "zod";

const name = z.string().trim().min(1, "Name is required");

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
