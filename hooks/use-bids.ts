"use client"

import { useState, useEffect } from "react"

interface BidListing {
  id: number
  bidNumber: string
  bidName: string
  announcementAgency: string
  demandAgency: string
  openingDateTime: string
  announcementDateTime: string
  bidDeadline: string
  estimatedPrice: string
  status: "공고중" | "마감" | "개찰완료"
}

interface SearchFilters {
  bidName: string
  startDate: Date | undefined
  endDate: Date | undefined
  demandAgency: string
}

interface UseBidsResult {
  data: BidListing[]
  loading: boolean
  error: string | null
  totalItems: number
  totalPages: number
  currentPage: number
  refetch: () => void
}

export function useBids(filters: SearchFilters, page = 1, limit = 20): UseBidsResult {
  const [data, setData] = useState<BidListing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const fetchBids = async () => {
    try {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      })

      if (filters.bidName) params.append("bidName", filters.bidName)
      if (filters.demandAgency) params.append("demandAgency", filters.demandAgency)
      if (filters.startDate) params.append("startDate", filters.startDate.toISOString())
      if (filters.endDate) params.append("endDate", filters.endDate.toISOString())

      const response = await fetch(`/api/bids?${params.toString()}`)

      if (!response.ok) {
        throw new Error("Failed to fetch bid listings")
      }

      const result = await response.json()

      if (result.success) {
        setData(result.data)
        setTotalItems(result.pagination.totalItems)
        setTotalPages(result.pagination.totalPages)
      } else {
        throw new Error(result.error || "Unknown error occurred")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      setData([])
      setTotalItems(0)
      setTotalPages(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBids()
  }, [filters.bidName, filters.demandAgency, filters.startDate, filters.endDate, page, limit])

  return {
    data,
    loading,
    error,
    totalItems,
    totalPages,
    currentPage: page,
    refetch: fetchBids,
  }
}
