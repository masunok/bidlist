import { useState, useEffect } from "react"
import { SearchFilters, BidData, UseBidsReturn } from "@/types/bid"

// 목업 데이터 생성 함수
const generateMockData = (filters: SearchFilters, page: number, itemsPerPage: number): BidData[] => {
  const mockData: BidData[] = []
  const categories = ["일반용역", "물품"]
  const stages = ["입찰공고", "입찰서제출", "개찰", "계약체결"]
  const procedures = ["사전공고", "입찰공고", "입찰서제출", "개찰", "계약체결"]
  const statuses = ["진행중", "완료", "대기"]
  const agencies = [
    "한국전력공사", "한국가스공사", "한국수자원공사", "한국도로공사",
    "한국철도공사", "한국공항공사", "한국토지주택공사", "한국농어촌공사"
  ]

  const startIndex = (page - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  for (let i = startIndex; i < endIndex; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)]
    const stage = stages[Math.floor(Math.random() * stages.length)]
    const procedure = procedures[Math.floor(Math.random() * procedures.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const agency = agencies[Math.floor(Math.random() * agencies.length)]
    
    // 필터 조건에 맞는 데이터만 생성
    if (filters.bidName && !`${category} 입찰공고 ${i + 1}`.includes(filters.bidName)) {
      continue
    }
    if (filters.demandAgency && !agency.includes(filters.demandAgency)) {
      continue
    }

    const publishDate = new Date()
    publishDate.setDate(publishDate.getDate() - Math.floor(Math.random() * 30))
    
    if (filters.startDate && publishDate < filters.startDate) {
      continue
    }
    if (filters.endDate && publishDate > filters.endDate) {
      continue
    }

    mockData.push({
      id: `bid-${i + 1}`,
      category,
      bidName: `${category} 입찰공고 ${i + 1}`,
      estimatedPrice: `${(Math.random() * 100 + 40).toFixed(0)}억원`,
      demandAgency: agency,
      publishDate: publishDate.toISOString(),
      stage,
      detailProcedure: procedure,
      detailStatus: status,
    })
  }

  return mockData
}

// 전체 데이터 수 계산 (필터링된)
const getTotalItems = (filters: SearchFilters): number => {
  // 실제로는 API에서 총 개수를 받아와야 함
  // 여기서는 목업 데이터의 총 개수를 반환
  return 156 // 예시 총 개수
}

export function useBids(
  filters: SearchFilters,
  page: number,
  itemsPerPage: number
): UseBidsReturn {
  const [data, setData] = useState<BidData[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalItems, setTotalItems] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        // 실제 API 호출을 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 500))

        // 필터링된 데이터 생성
        const filteredData = generateMockData(filters, page, itemsPerPage)
        const total = getTotalItems(filters)

        setData(filteredData)
        setTotalItems(total)
      } catch (err) {
        setError(err instanceof Error ? err.message : "데이터를 불러오는 중 오류가 발생했습니다")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [filters, page, itemsPerPage])

  const totalPages = Math.ceil(totalItems / itemsPerPage)

  return {
    data,
    loading,
    error,
    totalItems,
    totalPages,
  }
}
