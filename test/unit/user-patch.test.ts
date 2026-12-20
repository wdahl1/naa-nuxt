import { expect, it } from 'vitest'
import { type UserPatch, userPatchSchema } from '#shared/schemas/user'

it('preserves partial updates without filling omitted fields', () => {
  const patch: UserPatch = {
    firstName: 'Alex',
    middleName: null,
    dateOfBirth: '2000-02-29',
    attendedAsuStatus: 'NOT_ATTENDED',
    firstGenerationStatus: 'FIRST_GENERATION',
    urchinTrackingModule: { utmSource: 'web', utmEcd22: '001' },
    googleAnalyticsContext: { sessionId: '123' }
  }
  expect(userPatchSchema.parse({})).toEqual({})
  expect(userPatchSchema.parse(patch)).toEqual(patch)
})

it('strips server-owned fields and keeps the writable CHEQ request ID', () => {
  expect(userPatchSchema.parse({
    userId: 'ignored',
    emplid: 'ignored',
    selfReportedEmplid: '001',
    cheqFormGuardUserValidation: { requestId: 'abc', acceptLanguage: 'en', userAgent: 'ignored' }
  })).toEqual({
    selfReportedEmplid: '001',
    cheqFormGuardUserValidation: { requestId: 'abc' }
  })
})

it.each([null, { requestId: null }])('preserves the CHEQ clearing operation %j', (value) => {
  const patch = { cheqFormGuardUserValidation: value, dateOfBirth: null, firstGenerationStatus: null }
  expect(userPatchSchema.parse(patch)).toEqual(patch)
})

it.each([
  { firstName: null },
  { lastName: null },
  { emailAddress: null },
  { dateOfBirth: '2001-02-29' },
  { dateOfBirth: '2000-01-01T00:00:00Z' },
  { attendedAsuStatus: 'YES' },
  { firstGenerationStatus: 'UNKNOWN' },
  { urchinTrackingModule: null },
  { urchinTrackingModule: { utmId: 123 } },
  { googleAnalyticsContext: { clientId: null } },
  { cheqFormGuardUserValidation: { requestId: false } }
])('rejects invalid patch %j', (patch) => {
  expect(userPatchSchema.safeParse(patch).success).toBe(false)
})
