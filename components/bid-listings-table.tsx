"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { Pagination } from "./pagination"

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

interface BidListingsTableProps {
  data: BidListing[]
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
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "공고중":
        return "default"
      case "마감":
        return "secondary"
      case "개찰완료":
        return "outline"
      default:
        return "default"
    }
  }

  const formatPrice = (price: string) => {
    return `${price}원`
  }

  const formatDateTime = (dateTime: string) => {
    return dateTime.replace("T", " ").substring(0, 16)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold text-foreground">공고번호</TableHead>
              <TableHead className="font-semibold text-foreground min-w-[300px]">공고명</TableHead>
              <TableHead className="font-semibold text-foreground">공고기관</TableHead>
              <TableHead className="font-semibold text-foreground">수요기관</TableHead>
              <TableHead className="font-semibold text-foreground">개찰일시</TableHead>
              <TableHead className="font-semibold text-foreground">공고일시</TableHead>
              <TableHead className="font-semibold text-foreground">투찰마감일시</TableHead>
              <TableHead className="font-semibold text-foreground text-right">예정가격</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((bid) => (
              <TableRow key={bid.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">
                  <div className="flex items-center gap-2">
                    {bid.bidNumber}
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium text-foreground line-clamp-2">{bid.bidName}</div>
                    <Badge variant={getStatusBadgeVariant(bid.status)} className="text-xs">
                      {bid.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{bid.announcementAgency}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{bid.demandAgency}</TableCell>
                <TableCell className="font-mono text-sm">{formatDateTime(bid.openingDateTime)}</TableCell>
                <TableCell className="font-mono text-sm">{formatDateTime(bid.announcementDateTime)}</TableCell>
                <TableCell className="font-mono text-sm">{formatDateTime(bid.bidDeadline)}</TableCell>
                <TableCell className="text-right font-medium">{formatPrice(bid.estimatedPrice)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={onPageChange}
      />
    </div>
  )
}
