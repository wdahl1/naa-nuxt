import * as z from 'zod'

const urchinTrackingModuleSchema = z.object({
  utmCampaign: z.string(),
  utmId: z.string(),
  utmContent: z.string(),
  utmEcd22: z.string(),
  utmInitiative: z.string(),
  utmMedium: z.string(),
  utmSource: z.string(),
  utmTerm: z.string(),
  utmAdGroupId: z.string(),
  utmGclId: z.string(),
  utmGclSrc: z.string(),
  utmPsfcId: z.string(),
  utmAdId: z.string()
}).partial()

const googleAnalyticsContextSchema = z.object({
  clientId: z.string(),
  sessionId: z.string()
}).partial()

// ADMS captures acceptLanguage and userAgent from headers. Only requestId is writable.
const cheqFormGuardUserValidationSchema = z.object({
  requestId: z.string().nullish()
}).nullable()

// JSON Merge Patch leaves omitted fields unchanged and clears nullable fields with null.
export const userPatchSchema = z.object({
  firstName: z.string(),
  middleName: z.string().nullable(),
  lastName: z.string(),
  suffix: z.string().nullable(),
  preferredFirstName: z.string().nullable(),
  dateOfBirth: z.iso.date().nullable(),
  citizenshipCountryCode: z.string().nullable(),
  birthCountryCode: z.string().nullable(),
  selfReportedEmplid: z.string().nullable(),
  primaryLanguage: z.string().nullable(),
  primaryLanguageOther: z.string().nullable(),
  sex: z.string().nullable(),
  emailAddress: z.string(),
  ssn: z.string().nullable(),
  attendedAsuStatus: z.enum(['ATTENDED', 'NOT_ATTENDED']).nullable(),
  firstGenerationStatus: z.enum(['FIRST_GENERATION', 'NOT_FIRST_GENERATION']).nullable(),
  urchinTrackingModule: urchinTrackingModuleSchema,
  googleAnalyticsContext: googleAnalyticsContextSchema,
  cheqFormGuardUserValidation: cheqFormGuardUserValidationSchema
}).partial()

export type UserPatch = z.infer<typeof userPatchSchema>
