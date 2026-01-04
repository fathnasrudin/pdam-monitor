import userService from "@/features/user/user.service";
import { InvoiceTable, InvoiceTableSkeleton } from "./invoice-table";
import { Suspense } from "react";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const userId = (await params).userId;

  const user = await userService.getUserById(userId);

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8 p-4">
      <div>Nama Pengguna: {user.username}</div>
      {/* Lihat tagihan */}

      <div>
        <h2 className="font-medium text-xl">Daftar Tagihan</h2>
        <Suspense fallback={<InvoiceTableSkeleton />}>
          <InvoiceTable userId={userId} />
        </Suspense>
      </div>
    </div>
  );
}
