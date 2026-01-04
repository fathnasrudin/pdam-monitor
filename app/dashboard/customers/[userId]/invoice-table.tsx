import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ROUTES } from "@/constants/routes";
import invoiceService from "@/features/invoice/invoice.service";
import { translatePeriodToText } from "@/features/shared/utils.shared";
import { formatRupiah } from "@/lib/utils";
import Link from "next/link";

const paymentStatus: Record<
  "unpaid" | "partial" | "paid" | "waiped",
  { text: string; badgeVariant: "default" | "secondary" | "destructive" }
> = {
  unpaid: {
    text: "Belum Dibayar",
    badgeVariant: "destructive",
  },
  partial: { text: "Dibayar sebagian", badgeVariant: "default" },
  paid: { text: "Lunas", badgeVariant: "default" },
  waiped: {
    text: "Dianggap lunas",
    badgeVariant: "secondary",
  },
};

export async function InvoiceTable({ userId }: { userId: string }) {
  const invoices = await invoiceService.getInvoicesByUserId({ userId });

  return (
    <Table>
      <TableCaption>Daftar Pengguna Air Sumur.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Periode</TableHead>
          <TableHead>Total Tagihan</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Sudah Dibayar</TableHead>
          <TableHead>Belum Dibayar</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>
              <Link
                href={ROUTES.invoices.detail.buildPath({
                  invoiceId: invoice.id,
                  userId: userId,
                })}
              >
                {translatePeriodToText(invoice.billingPeriod)}
              </Link>
            </TableCell>
            <TableCell className="">
              {formatRupiah(invoice.totalAmount)}
            </TableCell>
            {/* Status */}
            <TableCell className="">
              <Badge
                variant={paymentStatus[invoice.paymentStatus].badgeVariant}
              >
                {paymentStatus[invoice.paymentStatus].text}
              </Badge>
            </TableCell>
            <TableCell className="">
              {formatRupiah(invoice.totalPaid)}
            </TableCell>
            <TableCell className="">
              {formatRupiah(invoice.totalAmount - invoice.totalPaid)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total Tagihan</TableCell>
          <TableCell className="text-right">{invoices.length}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function InvoiceTableSkeleton() {
  return (
    <Table>
      <TableCaption>
        <Skeleton className="h-4 w-32 mx-auto" />
      </TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">
            <Skeleton className="h-4 w-10" />
          </TableHead>
          <TableHead>
            <Skeleton className="h-4 w-20" />
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {Array.from({ length: 6 }).map((_, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">
              <Skeleton className="h-4 w-10" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-24" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>

      <TableFooter>
        <TableRow>
          <TableCell>
            <Skeleton className="h-4 w-24" />
          </TableCell>
          <TableCell className="text-right">
            <Skeleton className="h-4 w-8 ml-auto" />
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
