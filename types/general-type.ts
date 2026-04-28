export type Subdomain = 'superadmin' | 'user'

export interface Anchor {
  id: string
  title: string
}

export interface AuthActionResult {
  error?: string
  success?: boolean
}

export interface LoginFormValues {
  email: string
  password: string
}

export interface SignupFormValues {
  name: string
  email: string
  password: string
}

// License API responses
export interface LicenseValidateSuccess {
  status: 'valid' | 'expired'
  license_key: string
  validity: string
  days_remaining: number
}

export interface LicenseValidateError {
  error: 'invalid_key' | 'suspended' | 'server_error'
  message: string
}

export type LicenseValidateResponse =
  | LicenseValidateSuccess
  | LicenseValidateError

// Admin overview KPIs
export interface AdminOverviewStats {
  total_licenses: number
  active_licenses: number
  total_members: number
  revenue_all_time: number
  revenue_this_month: number
}
