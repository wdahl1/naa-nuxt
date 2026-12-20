import * as z from 'zod'

// Existing keys can be legacy IDs. New entries use UUIDs and null deletes an entry.
function patchMap<T extends z.ZodType>(entry: T) {
  return z.record(z.string().min(1), entry.nullable())
}

const briteVerifyAddressSchema = z.object({
  address1: z.string(),
  address2: z.string(),
  city: z.string(),
  state: z.string(),
  zip: z.string(),
  status: z.string(),
  errors: z.array(z.string()),
  corrected: z.boolean()
}).partial()

const addressSchema = z.object({
  type: z.enum(['I-20', 'PERMANENT', 'SEVS']),
  addressLine1: z.string().max(50),
  addressLine2: z.string().max(50).optional(),
  city: z.string().max(30),
  stateProvinceCounty: z.string().max(30),
  postalCode: z.string().min(1).max(12),
  countryCode: z.string().length(3),
  briteVerifyAddress: briteVerifyAddressSchema.nullable().optional()
})

const otherNameSchema = z.object({
  nameId: z.string(),
  firstName: z.string(),
  lastName: z.string()
}).partial()

const genderSchema = z.object({
  gender: z.enum(['Male', 'Female', 'Nonbinary', 'Identity not listed', 'Prefer not to disclose'])
})

const pronounSchema = z.object({
  pronoun: z.enum(['He/Him', 'She/Her', 'They/Them'])
}).partial()

const briteVerifyPhoneSchema = z.object({
  number: z.string(),
  serviceType: z.string(),
  phoneLocation: z.string(),
  status: z.string(),
  errors: z.array(z.string())
}).partial()

const phoneSchema = z.object({
  number: z.string().max(20),
  type: z.enum(['MOBILE', 'MAIN']),
  countryCode: z.string().min(2).max(3).optional(),
  briteVerifyPhone: briteVerifyPhoneSchema.nullable().optional()
})

const ethnicitySchema = z.object({
  culturalOriginCode: z.string().max(10),
  preferReported: z.enum(['Y', 'N']).optional()
})

const briteVerifyEmailSchema = z.object({
  address: z.string(),
  account: z.string(),
  domain: z.string(),
  status: z.string(),
  connected: z.boolean(),
  disposable: z.boolean(),
  roleAddress: z.boolean()
}).partial()

const guardianSchema = z.object({
  firstName: z.string().max(50),
  lastName: z.string().max(50),
  relation: z.enum(['FATHER', 'MOTHER', 'OTHER', 'AUNT', 'SIBLING', 'UNCLE', 'GRANDPARENT']),
  email: z.string().max(50).optional(),
  phoneNumber: z.string().max(50).optional(),
  phoneNumberPrefix: z.string().max(5).optional(),
  phoneCountryCode: z.string().length(3).optional(),
  living: z.enum(['LIVING', 'NOT_LIVING']),
  highestSchoolingLevel: z.string(),
  previousAsuStudent: z.boolean(),
  briteVerifyPhone: briteVerifyPhoneSchema.nullable().optional(),
  briteVerifyEmail: briteVerifyEmailSchema.nullable().optional()
})

const programOfInterestSchema = z.object({
  priority: z.string(),
  admitTerm: z.string().length(4),
  session: z.string().min(3).max(4),
  acadProgram: z.string().max(10),
  acadPlan: z.string().max(10),
  acadSubPlan: z.string().optional(),
  campus: z.string().max(12),
  asuLocalLocation: z.string().max(12).optional()
})

const transcriptNameSchema = z.object({
  nameType: z.enum(['LEGAL', 'OTHER', 'FORMER']),
  otherNameId: z.string()
}).partial().refine(value => value.nameType !== 'OTHER' || !!value.otherNameId, {
  path: ['otherNameId'],
  message: 'Select the other name used on the transcript.'
})

const highSchoolSchema = z.object({
  name: z.string(),
  extOrgId: z.string(),
  ceeb: z.string(),
  sais: z.string(),
  extDataNumber: z.string().nullable(),
  city: z.string(),
  state: z.string(),
  countryCode: z.string(),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  graduationDate: z.iso.date(),
  termType: z.string(),
  transcriptName: transcriptNameSchema
}).partial()

const highSchoolAcademicSchema = z.object({
  gpaUnweighted: z.string(),
  scale: z.string(),
  classSize: z.string(),
  rank: z.string(),
  gradeSystem: z.string(),
  gpaWeighted: z.string(),
  creditId: z.string()
}).partial()

const highSchoolCourseGradeSchema = z.object({
  grade: z.string(),
  orderNumber: z.string()
}).partial()

const highSchoolCourseSchema = z.object({
  highSchoolCourseId: z.string(),
  course: z.string(),
  subject: z.string(),
  classType: z.string(),
  termType: z.string(),
  year: z.string(),
  academicYear: z.string(),
  title: z.string(),
  highSchoolCourseGrades: patchMap(highSchoolCourseGradeSchema)
}).partial()

const institutionSchema = z.object({
  institutionId: z.string().optional(),
  extOrgId: z.string().max(100).optional(),
  ceeb: z.string().max(20).optional(),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  institutionName: z.string().max(50),
  degreeCode: z.string().max(10),
  degreeConcentration: z.string().max(30).optional(),
  city: z.string().max(30),
  state: z.string().max(30),
  countryCode: z.string().length(3),
  totalCreditHours: z.string().optional(),
  transcriptName: transcriptNameSchema.optional()
})

const partnerBenefitsSchema = z.object({
  corporatePartnerPartnership: z.boolean(),
  corporatePartnerName: z.string().max(100).optional(),
  partnerType: z.enum(['Partner', 'Dependent']).optional(),
  partnerNumber: z.string().max(50).optional(),
  partnerFERPATermsAndConditionsAcknowledgment: z.boolean().optional(),
  partnerTermsAndConditionsAcknowledgment: z.boolean().optional(),
  programCommunications: z.boolean().optional(),
  dependentPartnerFirstName: z.string().max(50).optional(),
  dependentPartnerLastName: z.string().max(50).optional(),
  dependentPartnerRelationship: z.enum(['Spouse', 'Child', 'Domestic Partner']).optional(),
  dependentPartnerEmail: z.email().max(100).optional(),
  dependentTermsAndConditionsAcknowledgment: z.boolean().optional(),
  dependentFERPATermsAndConditionsAcknowledgment: z.boolean().optional()
})

const admappStateSchema = z.object({
  currentPage: z.string(),
  previousPage: z.string()
}).partial()

const residencyResponseSchema = z.object({
  questionName: z.string(),
  value: z.string().max(1000).optional()
})

const sarSchema = z.object({
  questionName: z.string(),
  questionLabel: z.string().optional(),
  textResponse: z.string(),
  order: z.string().optional()
})

// The PATCH endpoint replaces residencyResponses as a whole.
export const applicationPatchSchema = z.object({
  visaPermitTypeCode: z.string().nullable(),
  addresses: patchMap(addressSchema),
  otherNames: patchMap(otherNameSchema),
  genders: patchMap(genderSchema),
  pronouns: patchMap(pronounSchema),
  phones: patchMap(phoneSchema),
  ethnicities: patchMap(ethnicitySchema).refine(
    entries => Object.values(entries).filter(entry => entry?.preferReported === 'Y').length <= 1,
    'At most one ethnicity may be preferred.'
  ),
  guardians: patchMap(guardianSchema),
  programsOfInterest: patchMap(programOfInterestSchema),
  highSchools: patchMap(highSchoolSchema),
  highSchoolAcademic: highSchoolAcademicSchema,
  highSchoolCourses: patchMap(highSchoolCourseSchema),
  institutions: patchMap(institutionSchema),
  partnerBenefits: partnerBenefitsSchema,
  admappState: admappStateSchema,
  residencyResponses: z.array(residencyResponseSchema),
  sars: patchMap(sarSchema).refine(
    entries => Object.entries(entries).every(([key, entry]) => !entry || key === entry.questionName),
    'Each SAR must be keyed by its question name.'
  )
}).partial()

export type ApplicationPatch = z.infer<typeof applicationPatchSchema>
