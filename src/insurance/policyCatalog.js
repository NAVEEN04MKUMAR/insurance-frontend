// Policies a customer can pick. `type` decides which backend table a policy is stored in
// ('common' -> CommonInsuranceData, 'building' -> BuildingInsuranceData) and `sectionId`
// groups policies into sections.

export const COMMON_POLICIES = [
  { policyId: 101, name: 'Health Insurance', type: 'common', sectionId: '1', sectionName: 'Health' },
  { policyId: 102, name: 'Car Insurance', type: 'common', sectionId: '2', sectionName: 'Motor' },
  { policyId: 103, name: 'Home Insurance', type: 'common', sectionId: '3', sectionName: 'Home' },
  { policyId: 104, name: 'Life Insurance', type: 'common', sectionId: '4', sectionName: 'Life' },
  { policyId: 105, name: 'Travel Insurance', type: 'common', sectionId: '5', sectionName: 'Travel' },
];

export const BUILDING_POLICIES = [
  { policyId: 111, name: 'Homeowners Insurance', type: 'building', sectionId: '11', sectionName: 'Homeowners' },
  { policyId: 112, name: 'Landlord Insurance', type: 'building', sectionId: '12', sectionName: 'Landlord' },
  { policyId: 113, name: 'Commercial Building Insurance', type: 'building', sectionId: '13', sectionName: 'Commercial Building' },
  { policyId: 114, name: 'Property Insurance', type: 'building', sectionId: '14', sectionName: 'Property' },
  { policyId: 115, name: 'Flood Insurance', type: 'building', sectionId: '15', sectionName: 'Flood' },
];

export const ALL_POLICIES = [...BUILDING_POLICIES, ...COMMON_POLICIES];

export const policyName = (policyId) =>
  ALL_POLICIES.find((policy) => policy.policyId === policyId)?.name ?? `Policy ${policyId}`;
