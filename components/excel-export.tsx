"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import * as XLSX from "xlsx"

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

interface ExcelExportProps {
  data: BidListing[]
  filename?: string
}

export function ExcelExport({ data, filename = "입찰공고목록" }: ExcelExportProps) {
  const handleExport = () => {
    // Transform data for Excel export
    const excelData = data.map((bid, index) => ({
      순번: index + 1,
      공고번호: bid.bidNumber,
      공고명: bid.bidName,
      공고기관: bid.announcementAgency,
      수요기관: bid.demandAgency,
      개찰일시: bid.openingDateTime.replace("T", " "),
      공고일시: bid.announcementDateTime.replace("T", " "),
      투찰마감일시: bid.bidDeadline.replace("T", " "),
      예정가격: bid.estimatedPrice + "원",
      상태: bid.status,
    }))

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(excelData)

    // Set column widths
    const colWidths = [
      { wch: 8 }, // 순번
      { wch: 20 }, // 공고번호
      { wch: 50 }, // 공고명
      { wch: 15 }, // 공고기관
      { wch: 15 }, // 수요기관
      { wch: 18 }, // 개찰일시
      { wch: 18 }, // 공고일시
      { wch: 18 }, // 투찰마감일시
      { wch: 18 }, // 예정가격
      { wch: 10 }, // 상태
    ]
    ws["!cols"] = colWidths

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, "입찰공고목록")

    // Generate filename with current date
    const currentDate = new Date().toISOString().split("T")[0]
    const finalFilename = `${filename}_${currentDate}.xlsx`

    // Save file
    XLSX.writeFile(wb, finalFilename)
  }

  return (
    <Button onClick={handleExport} variant="outline" className="gap-2 bg-transparent">
      <Download className="h-4 w-4" />
      엑셀 다운로드 ({data.length}건)
    </Button>
  )
}
