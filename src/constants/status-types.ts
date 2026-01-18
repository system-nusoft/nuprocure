export enum STATUS {
  ALL = 'ALL',
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING APPROVAL',
  INACTIVE = 'INACTIVE',
  PENDING_APPROVAL = 'PENDING APPROVAL',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}

export enum PERMISSIONS {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  READ = 'READ',
  DELETE = 'DELETE',
}

export enum COMPLIENCES {
  FDACOMPLIANCE = 'FDA COMPLIANCE',
  CERTIFIED9008 = '9008 CERTIFIED',
  ISOCERTIFICATION = 'ISO 13485 CERTIFICATION',
  FDACLEARANCE = 'FDA (510)k Clearance',
}

export enum PRODUCTTYPE {
  NEW = 'NEW PRODUCT',
  COST = 'COST SAVING',
  BULK = 'BULK PURCHASE',
}

export enum PROPOSALFILTER {
  ACTIVE = 'ACTIVE',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  ACCEPT = 'ACCEPT',
  REJECT = 'REJECT',
}

export enum MULTI_DIVERSITY {
  MULTI_DIVERSITY = 'Multi_Diversity',
}

export enum LEGAL_STRUCTURE {
  LIMITED = 'Limited Liability Company',
  SCORP = 'Corporation - S Corp',
  CCORP = 'Corporation - C Corp',
  SOLE = 'Sole Proprietorship',
}

export enum OWNER_GENDER {
  Female = 'Female',
  Male = 'Male',
  TRANSGENDERWOMAN = 'Transgender Woman',
  TRANSGENDERMAN = 'Transgender Man',
  NON_BINARY = 'Non-Binary',
  AGENDER = 'Agender/Do not identify with any gender',
  NOT_CHOOSE = 'I choose not to identify',
  OTHER = 'Other',
}

export enum RACE {
  NATIVE = 'American Indian or Alaska Native',
  ASIAN = 'Asian',
  BLACK = 'Black or African American',
  PACIFIC = 'Native Hawaiian or Other Pacific Islander',
  LATINO = 'Hispanic or Latino',
  WHITE = 'White',
  NOT_CHOOSE = 'I choose not to identify',
}

export enum MEASURE_UNIT {
  STANDARD = 'Standard',
  METRIC = 'Metric',
}

export enum INDUSTRY_TYPES {
  ADHESIVES = 'Adhesives',
  ARTIFICIAL_INTELLIGENCE = 'Artificial Intelligence',
  BIOMATERIALS_AND_MATERIALS_SOLUTIONS = 'Biomaterials and Materials Solutions',
  CAPITAL_EQUIPMENT_SERVICING = 'Capital Equipment Servicing',
  CLINICAL_IT_SYSTEMS = 'Clinical IT Systems',
  CLOUD = 'Cloud',
  CONSULTANCY_SERVICES = 'Consultancy Services',
  CYBERSECURITY = 'Cybersecurity',
  DATA_STORAGE_MANAGEMENT = 'Data storage management',
  DIAGNOSTIC_IMAGING = 'Diagnostic Imaging',
  DRUG_DELIVERY_DEVICES = 'Drug Delivery Devices',
  ELECTRONICS_AND_POWER_SUPPLY = 'Electronics and Power Supply',
  EMBEDDED_TECHNOLOGY = 'Embedded Technology',
  ENT_DEVICES = 'ENT Devices',
  ENVIRONMENTAL_SOCIAL_AND_GOVERNANCE = 'Environmental Social and Governance',
  EVENTS_AND_PUBLICATIONS = 'Events and Publications',
  FLUID_CONTROL_AND_FILTRATION = 'Fluid Control and Filtration',
  HEALTHCARE_IT = 'Healthcare IT',
  HOMECARE_AND_COMMUNITY_CARE = 'Homecare and Community Care',
  IMAGING_AND_OPTICAL_TECHNOLOGY = 'Imaging and Optical Technology',
  IOT = 'Internet of Things',
  MANUFACTURING_TECHNOLOGY = 'Manufacturing Technology',
  MANUFACTURING_DESIGN_AND_SIMULATION_SOFTWARE = 'Manufacturing Design and Simulation Software',
  MARKETS = 'Markets',
  MARKETS_REGULATIONS = 'Markets & Regulations',
  MEDICAL_DEVICE_DISTRIBUTORS = 'Medical Device Distributors',
  MEDICAL_DEVICE_LOGISTICS_AND_TRACEABILITY = 'Medical Device Logistics and Traceability',
  MEDICAL_DEVICES = 'Medical Devices',
  MICROMACHINING_MEMS_AND_NANOTECHNOLOGY = 'Micromachining MEMS and Nanotechnology',
  MOTORS_AND_MOTION_CONTROL = 'Motors and Motion Control',
  OEMS = 'OEMS',
  OUTSOURCING_AND_CONTRACT_MANUFACTURING = 'Outsourcing and Contract Manufacturing',
  PACKAGING = 'Packaging',
  PLASTIC_MANUFACTURERS = 'Plastic Manufacturers',
  PUMPS_AND_COMPRESSORS = 'Pumps and Compressors',
  RECRUITMENT_AND_TRAINING = 'Recruitment and Training',
  RETAIL_TECHNOLOGY = 'Retail Technology',
  ROBOTICS = 'Robotics',
  SERVICES = 'Services',
  STERILISATION = 'Sterilisation',
  SUPPLY_CHAIN = 'Supply Chain',
  SUPPLY_CHAIN_MANAGEMENT = 'Supply Chain Management',
  TESTING_AND_COMPLIANCE = 'Testing and Compliance',
  TRACEABILITY_AND_MARKING = 'Traceability and Marking',
  USER_INTERFACE = 'User Interface',
  WIRELESS_HEARING_AIDS = 'Wireless hearing aids',
  WOUND_CARE_MANAGEMENT = 'Wound Care Management',
  OTHER = 'Other',
}

export enum PERMISSIONS_SLUG {
  READ_CONNECT_BY_ID = 'READ_CONNECT_BY_ID',
  UPDATE_CONNECT_BY_ID = 'UPDATE_CONNECT_BY_ID',
  READ_USERS = 'READ_USERS',
  CREATE_USERS = 'CREATE_USERS',
  UPDATE_PROPOSALS_BY_ID = 'UPDATE_PROPOSALS_BY_ID',
  READ_PROPOSALS = 'READ_PROPOSALS',
  DELETE_PROPOSALS_BY_ID = 'DELETE_PROPOSALS_BY_ID',
  UPDATE_USERS_STATUS = 'UPDATE_USERS_STATUS',
  READ_CONNECT = 'READ_CONNECT',
  CREATE_PROPOSALS = 'CREATE_PROPOSALS',
  DELETE_CONNECT_BY_ID = 'DELETE_CONNECT_BY_ID',
  CREATE_CONNECT = 'CREATE_CONNECT',
  UPDATE_USERS = 'UPDATE_USERS',
  READ_PROPOSALS_BY_ID = 'READ_PROPOSALS_BY_ID',
  READ_USERS_BY_ID = 'READ_USERS_BY_ID',
  DELETE_USERS_BY_ID = 'DELETE_USERS_BY_ID',
  READ_PRODUCT = 'READ_PRODUCTS',
  READ_PRODUCT_BY_ID = 'READ_PRODUCTS_BY_ID',
  CREATE_PRODUCT = 'CREATE_PRODUCTS',
  UPDATE_PRODUCT_BY_ID = 'UPDATE_PRODUCTS_BY_ID',
  DELETE_PRODUCT_BY_ID = 'DELETE_PRODUCTS_BY_ID',
}
