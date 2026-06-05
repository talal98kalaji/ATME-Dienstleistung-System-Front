// Central registry of backend enums (spec section 7).
// Values MUST match the backend exactly — including the intentional
// "ON_SCHADUEL" typo for task status.

export const USER_TYPES = [
  'SECURITY',
  'CLEANER',
  'FRONTEND_DEV',
  'BACKEND_DEV',
  'AI_DEV',
  'FULLSTACK_DEV',
  'DATA_ENTRY',
]
export const USER_TYPE_LABELS = {
  SECURITY: 'Security',
  CLEANER: 'Cleaner',
  FRONTEND_DEV: 'Frontend Developer',
  BACKEND_DEV: 'Backend Developer',
  AI_DEV: 'AI Developer',
  FULLSTACK_DEV: 'Fullstack Developer',
  DATA_ENTRY: 'Data Entry',
}

export const LEVELS = ['JUNIOR', 'MID', 'SENIOR']
export const LEVEL_LABELS = { JUNIOR: 'Junior', MID: 'Mid', SENIOR: 'Senior' }

export const CUSTOMER_TYPES = [
  'COMPANY',
  'SCHOOL',
  'UNIVERSITY',
  'GOVERNMENT',
  'CHILDREN',
  'HOMELESS',
  'ORGANIZATION',
]
export const CUSTOMER_TYPE_LABELS = {
  COMPANY: 'Company',
  SCHOOL: 'School',
  UNIVERSITY: 'University',
  GOVERNMENT: 'Government',
  CHILDREN: 'Children',
  HOMELESS: 'Homeless',
  ORGANIZATION: 'Organization',
}

export const PROJECT_TYPES = ['WEB_APP', 'MOBILE_APP', 'UI_UX', 'API_DEV', 'OTHER']
export const PROJECT_TYPE_LABELS = {
  WEB_APP: 'Web App',
  MOBILE_APP: 'Mobile App',
  UI_UX: 'UI / UX',
  API_DEV: 'API Development',
  OTHER: 'Other',
}

export const PROJECT_STATUSES = ['PENDING', 'STARTED', 'ON_WORK', 'FINISHED']
export const PROJECT_STATUS_LABELS = {
  PENDING: 'Pending',
  STARTED: 'Started',
  ON_WORK: 'On Work',
  FINISHED: 'Finished',
}
export const PROJECT_STATUS_COLORS = {
  PENDING: 'default',
  STARTED: 'info',
  ON_WORK: 'warning',
  FINISHED: 'success',
}

// NOTE: "ON_SCHADUEL" is the backend's exact (misspelled) value.
export const TASK_STATUSES = ['ON_SCHADUEL', 'IN_PROGRESS', 'DONE']
export const TASK_STATUS_LABELS = {
  ON_SCHADUEL: 'On Schedule',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
}
export const TASK_STATUS_COLORS = {
  ON_SCHADUEL: 'default',
  IN_PROGRESS: 'info',
  DONE: 'success',
}

export const SITE_TYPES = [
  'BUILDING',
  'COMPANY',
  'SCHOOL',
  'UNIVERSITY',
  'GOVERNMENT',
  'HOSPITAL',
  'OTHER',
]
export const SITE_TYPE_LABELS = {
  BUILDING: 'Building',
  COMPANY: 'Company',
  SCHOOL: 'School',
  UNIVERSITY: 'University',
  GOVERNMENT: 'Government',
  HOSPITAL: 'Hospital',
  OTHER: 'Other',
}

export const SERVICE_TYPES = ['CLEANING', 'SECURITY']
export const SERVICE_TYPE_LABELS = { CLEANING: 'Cleaning', SECURITY: 'Security' }
export const SERVICE_TYPE_COLORS = { CLEANING: 'info', SECURITY: 'secondary' }

export const CONVERSATION_TYPES = ['GROUP', 'DIRECT']
export const PARTICIPANT_ROLES = ['MEMBER', 'ADMIN']

// Helpers ------------------------------------------------------------------
export const labelFor = (map, value) => map?.[value] ?? value ?? ''

// Turn a values array + labels map into [{ value, label }] for <Select> menus.
export const toOptions = (values, labels) =>
  values.map((value) => ({ value, label: labels?.[value] ?? value }))
