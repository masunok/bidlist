"use client"

import { useState } from "react"
import { SearchHeader } from "@/components/SearchHeader"
import { BidListingsTable } from "@/components/BidListingsTable"
import { ExcelExport } from "@/components/ExcelExport"
import { useBids } from "@/hooks/useBids"
import { Loader2 } from "lucide-react"
import { SearchFilters } from "@/types/bid"

export function BidListPage() {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    bidName: "",
    startDate: undefined,
    endDate: undefined,
    demandAgency: "",
  })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 20

  const { data, loading, error, totalItems, totalPages } = useBids(searchFilters, currentPage, itemsPerPage)

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters)
    setCurrentPage(1) // 검색 시 첫 페이지로 리셋
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <div className="min-h-screen bg-background">
      <SearchHeader onSearch={handleSearch} />

      <main className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-card-foreground">입찰 공고 목록</h2>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                {loading ? "로딩 중..." : `총 ${totalItems}건의 공고`}
              </div>
              {!loading && data.length > 0 && <ExcelExport data={data} />}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="ml-2 text-muted-foreground">데이터를 불러오는 중...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive mb-2">오류가 발생했습니다</p>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">검색 조건에 맞는 공고가 없습니다</p>
            </div>
          ) : (
            <BidListingsTable
              data={data}
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </main>
    </div>
  )
}
