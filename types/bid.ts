export interface SearchFilters {
  bidName: string
  startDate: Date | undefined
  endDate: Date | undefined
  demandAgency: string
}

export interface BidData {
  id: string
  category: string
  bidName: string
  estimatedPrice: string
  demandAgency: string
  publishDate: string
  stage: string
  detailProcedure: string
  detailStatus: string
}

export interface UseBidsReturn {
  data: BidData[]
  loading: boolean
  error: string | null
  totalItems: number
  totalPages: number
}
