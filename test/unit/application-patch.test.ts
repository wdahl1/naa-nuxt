import { expect, it } from 'vitest'
import { type ApplicationPatch, applicationPatchSchema } from '#shared/schemas/application'

it('preserves omissions, map deletions and an empty replacement list', () => {
  const patch: ApplicationPatch = {
    visaPermitTypeCode: null,
    genders: { legacy: null },
    highSchoolCourses: { 42: { highSchoolCourseGrades: { 1: null } } },
    residencyResponses: [],
    sars: { PREMED: null }
  }
  expect(applicationPatchSchema.parse({})).toEqual({})
  expect(applicationPatchSchema.parse(patch)).toEqual(patch)
})

it('accepts application fields with existing IDs and new UUIDs', () => {
  const patch: ApplicationPatch = {
    visaPermitTypeCode: 'F1',
    addresses: {
      'ec9423b4-d65a-4af4-949e-8af273c60a8f': {
        type: 'PERMANENT', addressLine1: '123 Main St', city: 'Tempe',
        stateProvinceCounty: 'AZ', postalCode: '85281', countryCode: 'USA',
        briteVerifyAddress: { corrected: false }
      }
    },
    otherNames: { 1: { firstName: 'Alex' } },
    genders: { 2: { gender: 'Nonbinary' } },
    pronouns: { 3: { pronoun: 'They/Them' } },
    phones: { 4: { type: 'MAIN', number: '4805550100', countryCode: 'US', briteVerifyPhone: null } },
    ethnicities: { 5: { culturalOriginCode: 'H', preferReported: 'Y' } },
    guardians: {
      6: {
        firstName: 'Sam', lastName: 'Lee', relation: 'OTHER', living: 'LIVING',
        highestSchoolingLevel: 'High school', previousAsuStudent: false
      }
    },
    programsOfInterest: {
      7: { priority: '1', admitTerm: '2277', session: 'REG', acadProgram: 'UG', acadPlan: 'CS', campus: 'TEMPE' }
    },
    highSchools: { 8: { extDataNumber: null, transcriptName: { nameType: 'OTHER', otherNameId: '1' } } },
    highSchoolAcademic: { gpaUnweighted: '3.5' },
    highSchoolCourses: { 9: { highSchoolCourseGrades: { 10: { grade: 'A' } } } },
    institutions: {
      11: {
        startDate: '2023-08-01', endDate: '2025-05-01', institutionName: 'College',
        degreeCode: 'AA', city: 'Mesa', state: 'AZ', countryCode: 'USA'
      }
    },
    partnerBenefits: { corporatePartnerPartnership: false },
    admappState: { currentPage: 'schools' },
    residencyResponses: [{ questionName: 'DOM_STATE', value: 'AZ' }],
    sars: { PREMED: { questionName: 'PREMED', textResponse: 'N' } }
  }
  expect(applicationPatchSchema.parse(patch)).toEqual(patch)
})

it('strips server-owned fields at each level', () => {
  expect(applicationPatchSchema.parse({
    applicationId: 42,
    ethnicities: { id: { culturalOriginCode: 'H', ethnicGroupCode: 'H', updatedTime: 1 } },
    admappState: { currentPage: 'info', infoComplete: true },
    highSchoolCourses: { id: { term: '1', highSchoolCourseGrades: { a: { grade: 'A', creditLevel: '1' } } } }
  })).toEqual({
    ethnicities: { id: { culturalOriginCode: 'H' } },
    admappState: { currentPage: 'info' },
    highSchoolCourses: { id: { highSchoolCourseGrades: { a: { grade: 'A' } } } }
  })
})

it.each([
  { addresses: { id: { type: 'PERMANENT' } } },
  { genders: { id: { gender: 'unknown' } } },
  { phones: { id: { type: 'HOME', number: '123' } } },
  { phones: { id: { type: 'MAIN', number: '1'.repeat(21) } } },
  { ethnicities: { a: { culturalOriginCode: 'H', preferReported: 'Y' }, b: { culturalOriginCode: 'W', preferReported: 'Y' } } },
  { highSchools: { id: { startDate: '2025-02-29' } } },
  { highSchools: { id: { transcriptName: { nameType: 'OTHER' } } } },
  { highSchoolCourses: { id: { highSchoolCourseGrades: { a: { grade: 1 } } } } },
  { partnerBenefits: { corporatePartnerPartnership: true, dependentPartnerEmail: 'invalid' } },
  { residencyResponses: { DOM_STATE: 'AZ' } },
  { residencyResponses: [{ questionName: 'DOM_STATE', value: 'A'.repeat(1001) }] },
  { sars: { PREMED: { questionName: 'OTHER', textResponse: 'N' } } }
])('rejects invalid application patch %#', (patch) => {
  expect(applicationPatchSchema.safeParse(patch).success).toBe(false)
})
