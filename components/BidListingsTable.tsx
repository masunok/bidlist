"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { BidData } from "@/types/bid"

interface BidListingsTableProps {
  data: BidData[]
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  onPageChange: (page: number) => void
}

export function BidListingsTable({
  data,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: BidListingsTableProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    return pages
  }

  const formatPrice = (price: string) => {
    // 추정가격을 한국어 형식으로 포맷팅
    const num = parseFloat(price.replace(/[^0-9.]/g, ""))
    if (isNaN(num)) return price
    
    if (num >= 100000000) {
      return `${(num / 100000000).toFixed(1)}억원`
    } else if (num >= 10000) {
      return `${(num / 10000).toFixed(0)}만원`
    } else {
      return `${num.toLocaleString()}원`
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "진행중":
        return <Badge variant="default" className="bg-green-100 text-green-800">진행중</Badge>
      case "완료":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">완료</Badge>
      case "대기":
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">대기</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-4">
      {/* 테이블 */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">구분</TableHead>
              <TableHead className="min-w-[300px]">공고명</TableHead>
              <TableHead className="w-[120px]">추정가격</TableHead>
              <TableHead className="w-[150px]">수요기관</TableHead>
              <TableHead className="w-[120px]">게시일자</TableHead>
              <TableHead className="w-[100px]">단계</TableHead>
              <TableHead className="w-[120px]">세부절차</TableHead>
              <TableHead className="w-[120px]">세부절차상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((bid) => (
              <TableRow key={bid.id}>
                <TableCell className="font-medium">
                  <Badge variant="outline">{bid.category}</Badge>
                </TableCell>
                <TableCell className="max-w-[300px]">
                  <div className="truncate" title={bid.bidName}>
                    {bid.bidName}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-right">
                  {formatPrice(bid.estimatedPrice)}
                </TableCell>
                <TableCell className="max-w-[150px]">
                  <div className="truncate" title={bid.demandAgency}>
                    {bid.demandAgency}
                  </div>
                </TableCell>
                <TableCell>
                  {format(new Date(bid.publishDate), "yyyy-MM-dd", { locale: ko })}
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{bid.stage}</Badge>
                </TableCell>
                <TableCell className="max-w-[120px]">
                  <div className="truncate" title={bid.detailProcedure}>
                    {bid.detailProcedure}
                  </div>
                </TableCell>
                <TableCell>
                  {getStatusBadge(bid.detailStatus)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* 페이지네이션 */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {startItem}-{endItem} / 총 {totalItems}건
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {getPageNumbers().map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => onPageChange(page)}
              className="w-8 h-8 p-0"
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
