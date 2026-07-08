import { z } from 'zod'

export const registrationSchema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number'),
  // gender and age are optional at schema level — API validates conditionally per category
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  age: z.string().optional(),
  category: z.string().min(1, 'Select a category'),
  city: z.string().min(1, 'Select a city'),
  website: z.string().max(0).optional(), // honeypot
  // TFI Junior fields
  kidName: z.string().optional(),
  kidAge: z.string().optional(),
  kidGender: z.enum(['Male', 'Female', 'Other']).optional(),
  // Business Excellence
  companyName: z.string().optional(),
  // Best Physique
  weight: z.string().optional(),
})

export type RegistrationFormData = z.infer<typeof registrationSchema>
