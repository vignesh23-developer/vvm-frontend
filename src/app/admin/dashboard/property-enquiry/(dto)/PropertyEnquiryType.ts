export interface PropertyEnquiryProperty {
  title?: string
  district?: string
  city?: string
  listing_type?: string
}

export interface PropertyEnquiry extends Record<string, unknown> {
  id: number | string
  name: string
  email: string
  phone: number | string
  message?: string
  status?: string
  isRead?: boolean
  is_read?: boolean
  readAt?: string | null
  read_at?: string | null
  created_at?: string
  createdAt?: string
  updated_at?: string

  // Some API responses include property details nested under `property`
  property?: PropertyEnquiryProperty

  // Some API responses flatten these fields at the top-level
  title?: string
  district?: string
  city?: string
  listing_type?: string
}
