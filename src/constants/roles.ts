// set roles according to your needs
export enum ROLES {
  SUPER_ADMIN = 'PH',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  CUSTOMER = 'CUSTOMER',
  GUEST = 'GUEST',
  BUYER = 'BUYER',
  SUPPLIER = 'SUPPLIER',
}

export enum genderTypes {
  AFRICAN = 'African American',
  NATIVE = 'Native American',
  HISPANIC = 'Hispanic American',
  ASIAN = 'Asia Pacific American',
  UNKNOWN = 'Unknown Minority',
  WOMEN = 'Women Owned',
  LGBTQ = 'LGBTQ',
  VETERAN = 'Disabled Veteran',
}

export enum SERVICECATEGORY {
  DENTAL = 'Dental Equipment and Supplies (Northwest Region only)',
  DIAGNOSTIC_IMAGING = 'Diagnostic Imaging Equipment and Supplies',
  DIAGNOSTIC_TEST_KITS = 'Diagnostic Test Kits Reagents and Supplies',
  DIETARY = 'Dietary Services',
  DRUGS = 'Drugs and Pharmaceuticals',
  MEDICAL_HEALTH = 'Medical and Health Services',
  MEDICAL_EQUIPMENT = 'Medical Equipment and Supplies',
  LABORATORY = 'Laboratory Chemicals',
  OPHTHALMIC_INSTRUMENTS = 'Ophthalmic Equipment and Instruments',
  ORTHOPEDI_SUPPLIES = 'Orthopedic Equipment and Supplies',
  OPTICAL_SUPPLIES = 'Optical Lab Equipment and Supplies',
  PHYSICAL_EQUIPMENT = 'Physical Therapy Equipment',
  SURGICAL_SUPPLIES = 'Surgical Instruments and Supplies',
}

export enum PRODUCTCONDITION {
  GREATER = 'GREATER',
  LESS = 'LESS',
}

export const serviceOptions = [
  {
    name: 'Dental Equipment and Supplies (Northwest Region only)',
  },
  {
    name: 'Diagnostic Imaging Equipment and Supplies',
  },
  {
    name: 'Diagnostic Test Kits Reagents and Supplies',
  },
  {
    name: 'Dietary Services',
  },
  {
    name: 'Drugs and Pharmaceuticals',
  },
  {
    name: 'Medical and Health Services',
  },
  {
    name: 'Medical Equipment and Supplies',
  },
  {
    name: 'Laboratory Chemicals',
  },
  {
    name: 'Ophthalmic Equipment and Instruments',
  },
  {
    name: 'Surgical Instruments and Supplies',
  },
  {
    name: 'Optical Lab Equipment and Supplies',
  },
  {
    name: 'Physical Therapy Equipment',
  },
];
