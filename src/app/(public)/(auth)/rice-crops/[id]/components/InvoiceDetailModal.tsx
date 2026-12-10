"use client"

import React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { convertCurrency, formatNumber } from "@/lib/utils"
import dayjs from "dayjs"
import { StatusBadge } from "@/components/common/status-badge"
import { ShoppingCart, FileText, Calendar, Store, CreditCard } from "lucide-react"
import type { MergedPurchase } from "@/models/rice-farming"

interface InvoiceDetailModalProps {
  isOpen: boolean
  onClose: () => void
  data: MergedPurchase | null
}

export default function InvoiceDetailModal({
  isOpen,
  onClose,
  data,
}: InvoiceDetailModalProps) {
  if (!data) return null

  const getPaymentMethodText = (method: string) => {
    const map: Record<string, string> = {
      cash: "Tiền mặt",
      debt: "Công nợ",
      transfer: "Chuyển khoản",
      card: "Thẻ",
    }
    return map[method?.toLowerCase()] || method || "Tiền mặt"
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-[700px] max-h-[96vh] p-0 flex flex-col gap-0 border shadow-2xl overflow-hidden translate-x-[-50%] translate-y-[-50%]">
        {/* Header cố định */}
        <div className="p-4 sm:p-6 pb-2 sm:pb-3 border-b bg-card w-full">
          <DialogHeader className="pr-10 w-full overflow-hidden">
            <DialogTitle className="text-left w-full">
              <div className="text-base sm:text-xl font-bold break-all leading-tight mb-2 w-full max-w-full overflow-hidden">
                Chi tiết hóa đơn {data.code}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                {data.source === 'external' ? (
                  <Badge variant="outline" className="gap-1 font-medium bg-background text-xs py-0.5">
                    <FileText className="h-3.5 w-3.5" /> Tự nhập
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1 bg-blue-50 text-blue-700 border-blue-100 font-medium text-xs py-0.5">
                    <ShoppingCart className="h-3.5 w-3.5" /> Hệ thống
                  </Badge>
                )}
              </div>
            </DialogTitle>
          </DialogHeader>
        </div>

        <div className="flex-1 min-w-0 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-6 space-y-4 sm:space-y-6">
          {/* Thông tin chung */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 bg-muted/20 p-3 sm:p-4 rounded-xl border w-full">
            <div className="space-y-3 min-w-0">
              <div className="flex items-start gap-3 text-sm">
                <Store className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <span className="block font-semibold text-muted-foreground text-[11px] sm:text-xs uppercase mb-0.5">Nhà cung cấp</span>
                  <span className="text-foreground font-semibold break-words block text-sm sm:text-base">{data.supplier}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Calendar className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <span className="block font-semibold text-muted-foreground text-[11px] sm:text-xs uppercase mb-0.5">Ngày mua</span>
                  <span className="text-foreground font-semibold block text-sm sm:text-base">{dayjs(data.date).format("DD/MM/YYYY")}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3 min-w-0">
              <div className="flex items-start gap-3 text-sm">
                <CreditCard className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <span className="block font-semibold text-muted-foreground text-[11px] sm:text-xs uppercase mb-0.5">Trạng thái & Thanh toán</span>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <StatusBadge status={data.status} />
                    <span className="text-foreground font-bold text-sm sm:text-base">{getPaymentMethodText(data.payment_method)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Danh sách sản phẩm */}
          <div className="space-y-3 w-full">
            <h3 className="font-bold text-base sm:text-lg px-1">Danh sách sản phẩm</h3>
            <div className="w-full overflow-x-auto border rounded-lg bg-card shadow-inner">
              {/* Cỡ chữ lớn, in đậm và tương phản cao để nông dân lớn tuổi dễ đọc */}
              <Table className="min-w-[480px] sm:min-w-full text-sm sm:text-base">
                <TableHeader className="bg-muted/60">
                  <TableRow>
                    <TableHead className="w-[34px] px-1 text-center text-xs sm:text-sm uppercase font-bold text-foreground">#</TableHead>
                    <TableHead className="px-2 text-xs sm:text-sm uppercase font-bold text-foreground">Sản phẩm</TableHead>
                    <TableHead className="px-1 text-center text-xs sm:text-sm uppercase font-bold text-foreground">SL</TableHead>
                    <TableHead className="px-2 text-right text-xs sm:text-sm uppercase font-bold text-foreground">Giá</TableHead>
                    <TableHead className="px-2 text-right text-xs sm:text-sm uppercase font-bold text-foreground">Tổng</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items && data.items.length > 0 ? (
                    data.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="px-1 py-3 text-center text-muted-foreground text-xs sm:text-sm">{index + 1}</TableCell>
                        <TableCell className="px-2 py-3">
                          {/* Chỉ hiển thị tên thương mại của sản phẩm, không hiển thị thêm tên phụ bên dưới */}
                          <div className="font-semibold text-sm sm:text-base leading-snug break-words max-w-[170px] sm:max-w-none">
                            {item.product_name || item.product?.trade_name || item.product?.name || 'Sản phẩm'}
                          </div>
                        </TableCell>
                        <TableCell className="px-1 py-3 text-center text-sm sm:text-base font-semibold whitespace-nowrap">
                          <div className="flex flex-col items-center">
                            <span>{formatNumber(item.quantity || 0)} {item.unit_name || item.unit || item.product?.unit_name || ''}</span>
                            {/* Hiển thị số lượng quy đổi (ví dụ: 3 Bao) */}
                            {item.other_unit_name && Number(item.other_unit_factor) > 0 && (() => {
                              const isBase = Number(item.conversion_factor || 1) === 1;
                              const otherFactor = Number(item.other_unit_factor);
                              const factor = Number(item.conversion_factor || 1);
                              const otherQty = isBase ? (item.quantity / otherFactor) : (item.base_quantity || (item.quantity * factor));

                              return (
                                <span className="mt-0.5 text-xs sm:text-sm font-medium text-muted-foreground">
                                  ({formatNumber(otherQty)} {item.other_unit_name})
                                </span>
                              );
                            })()}
                          </div>
                        </TableCell>
                        <TableCell className="px-2 py-3 text-right text-sm sm:text-base font-medium tabular-nums whitespace-nowrap">
                          <div className="flex flex-col items-end">
                            <span>{convertCurrency(Number(item.unit_price || item.price || 0))}</span>
                            {/* Hiển thị giá quy đổi (ví dụ: 360.000 đ/Bao) */}
                            {item.other_unit_name && Number(item.other_unit_factor) > 0 && (() => {
                              const isBase = Number(item.conversion_factor || 1) === 1;
                              const otherFactor = Number(item.other_unit_factor);
                              const factor = Number(item.conversion_factor || 1);
                              const otherPrice = isBase ? (Number(item.unit_price || item.price || 0) * otherFactor) : (Number(item.unit_price || item.price || 0) / factor);

                              return (
                                <span className="mt-0.5 text-xs sm:text-sm font-medium text-muted-foreground">
                                  ({convertCurrency(otherPrice)}/{item.other_unit_name})
                                </span>
                              );
                            })()}
                          </div>
                        </TableCell>
                        <TableCell className="px-2 py-3 text-right font-bold text-sm sm:text-base tabular-nums whitespace-nowrap">
                          {convertCurrency(Number(item.total_price || (item.quantity * (item.price || 0))))}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-6 text-muted-foreground font-medium">
                        Không có sản phẩm nào
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Tổng kết tài chính */}
          <div className="flex justify-end pt-2">
            <div className="w-full sm:w-2/3 md:w-1/2 space-y-2 border-t pt-3">
              <div className="flex justify-between items-baseline text-sm sm:text-base">
                <span className="text-muted-foreground">Tổng cộng:</span>
                <span className="font-semibold tabular-nums">{convertCurrency(data.total_amount)}</span>
              </div>
              <div className="flex justify-between items-baseline text-sm sm:text-base">
                <span className="text-muted-foreground">Đã thanh toán:</span>
                <span className="font-semibold text-green-600 tabular-nums">{convertCurrency(data.paid_amount)}</span>
              </div>
              <div className="flex justify-between items-baseline text-base sm:text-lg border-t mt-2 pt-2">
                <span className="font-bold">Còn nợ:</span>
                <span className="font-bold text-destructive tabular-nums">{convertCurrency(data.remaining_amount)}</span>
              </div>
            </div>
          </div>

          {data.notes && (
            <div className="space-y-1 bg-yellow-50 p-3 rounded border border-yellow-200">
              <span className="text-xs font-extrabold text-yellow-800 uppercase tracking-tight">Ghi chú:</span>
              <p className="text-sm text-yellow-800 break-words leading-relaxed">{data.notes}</p>
            </div>
          )}
        </div>

        <DialogFooter className="p-4 sm:p-6 pt-0 sm:pt-0">
          <Button type="button" onClick={onClose} className="w-full sm:w-auto shadow-sm">
            Đóng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
