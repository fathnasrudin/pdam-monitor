import { Suspense } from "react";
import { Invoice } from "./invoice";
import { InvoiceCardSkeleton } from "@/features/invoice/components/invoice-card-2";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ invoiceId: string }>;
}) {
  const invoiceId = (await params).invoiceId;
  return (
    <div className="p-2">
      <Suspense fallback={<InvoiceCardSkeleton />}>
        <Invoice invoiceId={invoiceId} />
      </Suspense>
    </div>
  );
}
