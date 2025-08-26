"use client"

import type React from "react"

import { useState } from "react"
import { Search, Calendar, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { format } from "date-fns"
import { ko } from "date-fns/locale"

interface SearchHeaderProps {
  onSearch: (filters: {
    bidName: string
    startDate: Date | undefined
    endDate: Date | undefined
    demandAgency: string
  }) => void
}

export function SearchHeader({ onSearch }: SearchHeaderProps) {
  const [bidName, setBidName] = useState("")
  const [startDate, setStartDate] = useState<Date>(new Date())
  const [endDate, setEndDate] = useState<Date>(() => {
    const twoMonthsLater = new Date()
    twoMonthsLater.setMonth(twoMonthsLater.getMonth() + 2)
    return twoMonthsLater
  })
  const [demandAgency, setDemandAgency] = useState("")
  const [isStartCalendarOpen, setIsStartCalendarOpen] = useState(false)
  const [isEndCalendarOpen, setIsEndCalendarOpen] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)

  const validateDates = (start: Date, end: Date) => {
    if (start > end) {
      setShowErrorModal(true)
      return false
    }
    return true
  }

  const handleSearch = () => {
    onSearch({
      bidName,
      startDate,
      endDate,
      demandAgency,
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <>
      <header className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">공고 목록</h1>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2">
              <Label htmlFor="bid-name" className="text-sm font-medium text-foreground">
                공고명
              </Label>
              <Input
                id="bid-name"
                placeholder="공고명을 입력하세요"
                value={bidName}
                onChange={(e) => setBidName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-input border-border"
              />
            </div>

            <div className="flex-1 space-y-2">
              <Label className="text-sm font-medium text-foreground">개찰일자 (시작)</Label>
              <Popover open={isStartCalendarOpen} onOpenChange={setIsStartCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-input border-border"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {format(startDate, "yyyy년 MM월 dd일", { locale: ko })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-popover" align="start">
                  <CalendarComponent
                    key={`start-${startDate.getTime()}`}
                    mode="single"
                    selected={startDate}
                    onSelect={(date) => {
                      if (date) {
                        const newDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
                        setStartDate(newDate)
                        if (validateDates(newDate, endDate)) {
                          setIsStartCalendarOpen(false)
                        } else {
                          setIsStartCalendarOpen(false)
                        }
                      }
                    }}
                    defaultMonth={startDate}
                    initialFocus
                    locale={ko}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex-1 space-y-2">
              <Label className="text-sm font-medium text-foreground">개찰일자 (종료)</Label>
              <Popover open={isEndCalendarOpen} onOpenChange={setIsEndCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-input border-border"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {endDate ? (
                      format(endDate, "yyyy년 MM월 dd일", { locale: ko })
                    ) : (
                      <span className="text-muted-foreground">종료일을 선택하세요</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-popover" align="start">
                  <CalendarComponent
                    key={`end-${endDate?.getTime()}`}
                    mode="single"
                    selected={endDate}
                    onSelect={(date) => {
                      if (date) {
                        const newDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
                        setEndDate(newDate)
                        if (validateDates(startDate, newDate)) {
                          setIsEndCalendarOpen(false)
                        } else {
                          setIsEndCalendarOpen(false)
                        }
                      }
                    }}
                    defaultMonth={endDate}
                    initialFocus
                    locale={ko}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex-1 space-y-2">
              <Label htmlFor="demand-agency" className="text-sm font-medium text-foreground">
                수요기관
              </Label>
              <Input
                id="demand-agency"
                placeholder="수요기관을 입력하세요"
                value={demandAgency}
                onChange={(e) => setDemandAgency(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-input border-border"
              />
            </div>

            <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              <Search className="mr-2 h-4 w-4" />
              검색
            </Button>
          </div>
        </div>
      </header>

      <Dialog open={showErrorModal} onOpenChange={setShowErrorModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive">날짜 선택 오류</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              개찰일자(시작)는 개찰일자(종료)보다 늦을 수 없습니다.
              <br />
              올바른 날짜 범위를 선택해 주세요.
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowErrorModal(false)} className="w-full">
              확인
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
