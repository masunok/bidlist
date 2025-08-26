"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import * as XLSX from "xlsx"
import { BidData } from "@/types/bid"

interface ExcelExportProps {
  data: BidData[]
}

export function ExcelExport({ data }: ExcelExportProps) {
  const exportToExcel = () => {
    // 엑셀에 맞게 데이터 변환
    const excelData = data.map((bid) => ({
      구분: bid.category,
      공고명: bid.bidName,
      추정가격: bid.estimatedPrice,
      수요기관: bid.demandAgency,
      게시일자: bid.publishDate,
      단계: bid.stage,
      세부절차: bid.detailProcedure,
      세부절차상태: bid.detailStatus,
    }))

    // 워크북 생성
    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.json_to_sheet(excelData)

    // 컬럼 너비 자동 조정
    const columnWidths = [
      { wch: 15 }, // 구분
      { wch: 50 }, // 공고명
      { wch: 20 }, // 추정가격
      { wch: 25 }, // 수요기관
      { wch: 15 }, // 게시일자
      { wch: 15 }, // 단계
      { wch: 20 }, // 세부절차
      { wch: 20 }, // 세부절차상태
    ]
    worksheet["!cols"] = columnWidths

    // 워크시트를 워크북에 추가
    XLSX.utils.book_append_sheet(workbook, worksheet, "입찰공고목록")

    // 파일명 생성 (현재 날짜 포함)
    const now = new Date()
    const dateStr = now.toISOString().split("T")[0]
    const fileName = `입찰공고목록_${dateStr}.xlsx`

    // 엑셀 파일 다운로드
    XLSX.writeFile(workbook, fileName)
  }

  return (
    <Button onClick={exportToExcel} variant="outline" size="sm">
      <Download className="mr-2 h-4 w-4" />
      엑셀 다운로드
    </Button>
  )
}
