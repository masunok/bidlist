"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Search } from "lucide-react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { SearchFilters } from "@/types/bid"

interface SearchHeaderProps {
  onSearch: (filters: SearchFilters) => void
}

export function SearchHeader({ onSearch }: SearchHeaderProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    bidName: "",
    startDate: undefined,
    endDate: undefined,
    demandAgency: "",
  })

  const handleSearch = () => {
    onSearch(filters)
  }

  const handleReset = () => {
    const resetFilters = {
      bidName: "",
      startDate: undefined,
      endDate: undefined,
      demandAgency: "",
    }
    setFilters(resetFilters)
    onSearch(resetFilters)
  }

  return (
    <header className="bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          {/* 로고 및 제목 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">입</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">공고 목록</h1>
          </div>

          {/* 검색 폼 */}
          <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center gap-4 w-full">
            {/* 공고명 */}
            <div className="flex-1 min-w-0">
              <Input
                placeholder="공고명을 입력하세요"
                value={filters.bidName}
                onChange={(e) => setFilters({ ...filters, bidName: e.target.value })}
                className="w-full"
              />
            </div>

            {/* 개찰일자 시작 */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full lg:w-[140px] justify-start text-left font-normal",
                      !filters.startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.startDate ? format(filters.startDate, "yyyy-MM-dd", { locale: ko }) : "시작일"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.startDate}
                    onSelect={(date) => setFilters({ ...filters, startDate: date })}
                    initialFocus
                    locale={ko}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* 개찰일자 종료 */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full lg:w-[140px] justify-start text-left font-normal",
                      !filters.endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.endDate ? format(filters.endDate, "yyyy-MM-dd", { locale: ko }) : "종료일"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.endDate}
                    onSelect={(date) => setFilters({ ...filters, endDate: date })}
                    initialFocus
                    locale={ko}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* 수요기관 */}
            <div className="flex-1 min-w-0">
              <Input
                placeholder="수요기관을 입력하세요"
                value={filters.demandAgency}
                onChange={(e) => setFilters({ ...filters, demandAgency: e.target.value })}
                className="w-full"
              />
            </div>

            {/* 검색 버튼들 */}
            <div className="flex gap-2 w-full lg:w-auto">
              <Button onClick={handleSearch} className="flex-1 lg:flex-none">
                <Search className="mr-2 h-4 w-4" />
                검색
              </Button>
              <Button variant="outline" onClick={handleReset} className="flex-1 lg:flex-none">
                초기화
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
