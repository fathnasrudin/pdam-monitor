import { InvoiceCard } from "@/features/invoice/components/invoice-card-2";
import { getInvoiceById } from "@/features/invoice/invoice.service";

export async function Invoice({ invoiceId }: { invoiceId: string }) {
  invoiceId = (invoiceId as string) ?? undefined;

  const invoice = await getInvoiceById(invoiceId);

  if (!invoice) return <p>Invoice not found</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-center"></h2>
      <InvoiceCard invoice={invoice} />
    </div>
  );
}
