import { type NextRequest, NextResponse } from "next/server"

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

// Mock data - in production this would come from a database
const mockBidData: BidListing[] = [
  {
    id: 1,
    bidNumber: "20240001-001",
    bidName: "2024년 정보시스템 구축 및 운영 사업 (클라우드 기반 통합관리시스템)",
    announcementAgency: "조달청",
    demandAgency: "행정안전부",
    openingDateTime: "2024-02-15T14:00",
    announcementDateTime: "2024-01-15T09:00",
    bidDeadline: "2024-02-14T17:00",
    estimatedPrice: "5,000,000,000",
    status: "공고중",
  },
  {
    id: 2,
    bidNumber: "20240001-002",
    bidName: "사무용품 및 소모품 구매 (연간 단가계약)",
    announcementAgency: "조달청",
    demandAgency: "교육부",
    openingDateTime: "2024-02-20T10:00",
    announcementDateTime: "2024-01-16T09:00",
    bidDeadline: "2024-02-19T15:00",
    estimatedPrice: "1,500,000,000",
    status: "공고중",
  },
  {
    id: 3,
    bidNumber: "20240001-003",
    bidName: "청사 시설 유지보수 및 관리 용역",
    announcementAgency: "조달청",
    demandAgency: "국토교통부",
    openingDateTime: "2024-02-25T11:00",
    announcementDateTime: "2024-01-17T09:00",
    bidDeadline: "2024-02-24T16:00",
    estimatedPrice: "800,000,000",
    status: "공고중",
  },
  {
    id: 4,
    bidNumber: "20240001-004",
    bidName: "의료장비 구매 및 설치 사업",
    announcementAgency: "조달청",
    demandAgency: "보건복지부",
    openingDateTime: "2024-02-28T13:00",
    announcementDateTime: "2024-01-18T09:00",
    bidDeadline: "2024-02-27T17:00",
    estimatedPrice: "3,200,000,000",
    status: "마감",
  },
  {
    id: 5,
    bidNumber: "20240001-005",
    bidName: "도로 포장 및 보수 공사",
    announcementAgency: "조달청",
    demandAgency: "국토교통부",
    openingDateTime: "2024-03-05T14:30",
    announcementDateTime: "2024-01-19T09:00",
    bidDeadline: "2024-03-04T17:00",
    estimatedPrice: "2,100,000,000",
    status: "공고중",
  },
  {
    id: 6,
    bidNumber: "20240001-006",
    bidName: "학교 급식 식재료 공급 사업",
    announcementAgency: "조달청",
    demandAgency: "교육부",
    openingDateTime: "2024-03-10T15:00",
    announcementDateTime: "2024-01-20T09:00",
    bidDeadline: "2024-03-09T17:00",
    estimatedPrice: "2,800,000,000",
    status: "공고중",
  },
  {
    id: 7,
    bidNumber: "20240001-007",
    bidName: "공공건물 에너지 효율화 사업",
    announcementAgency: "조달청",
    demandAgency: "산업통상자원부",
    openingDateTime: "2024-03-15T11:30",
    announcementDateTime: "2024-01-21T09:00",
    bidDeadline: "2024-03-14T16:00",
    estimatedPrice: "4,200,000,000",
    status: "공고중",
  },
  {
    id: 8,
    bidNumber: "20240001-008",
    bidName: "환경오염 모니터링 시스템 구축",
    announcementAgency: "조달청",
    demandAgency: "환경부",
    openingDateTime: "2024-03-20T13:00",
    announcementDateTime: "2024-01-22T09:00",
    bidDeadline: "2024-03-19T17:00",
    estimatedPrice: "1,900,000,000",
    status: "개찰완료",
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Extract query parameters
  const bidName = searchParams.get("bidName") || ""
  const demandAgency = searchParams.get("demandAgency") || ""
  const startDate = searchParams.get("startDate")
  const endDate = searchParams.get("endDate")
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "20")

  try {
    // Filter data based on search parameters
    const filteredData = mockBidData.filter((bid) => {
      const matchesBidName = !bidName || bid.bidName.toLowerCase().includes(bidName.toLowerCase())
      const matchesDemandAgency = !demandAgency || bid.demandAgency.toLowerCase().includes(demandAgency.toLowerCase())

      // Date filtering logic would be implemented here
      let matchesDateRange = true
      if (startDate && endDate) {
        const bidOpeningDate = new Date(bid.openingDateTime)
        const filterStartDate = new Date(startDate)
        const filterEndDate = new Date(endDate)
        matchesDateRange = bidOpeningDate >= filterStartDate && bidOpeningDate <= filterEndDate
      }

      return matchesBidName && matchesDemandAgency && matchesDateRange
    })

    // Calculate pagination
    const totalItems = filteredData.length
    const totalPages = Math.ceil(totalItems / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)

    // Return response
    return NextResponse.json({
      success: true,
      data: paginatedData,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
      filters: {
        bidName,
        demandAgency,
        startDate,
        endDate,
      },
    })
  } catch (error) {
    console.error("Error fetching bids:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch bid listings" }, { status: 500 })
  }
}
