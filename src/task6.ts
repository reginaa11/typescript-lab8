export type InvoiceStatus = "paid" | "free";

export interface Invoice {
  id: string;
  amount: number;
  status: InvoiceStatus;
}

export interface StatusTotals {
  paid: number;
  free: number;
}

export function sumByStatus(invoices: readonly Invoice[]): StatusTotals {
  return invoices.reduce<StatusTotals>(
    (acc, invoice) => {
      if (invoice.status === "paid") {
        return { ...acc, paid: acc.paid + invoice.amount };
      }
      return { ...acc, free: acc.free + invoice.amount };
    },
    { paid: 0, free: 0 }
  );
}

console.log("Задача 6: sumByStatus");
const sampleInvoices: readonly Invoice[] = [
  { id: "inv-1", amount: 1500, status: "paid" },
  { id: "inv-2", amount: 400, status: "free" },
  { id: "inv-3", amount: 2500.5, status: "paid" },
  { id: "inv-4", amount: 150.5, status: "free" },
];

console.log("Смешанный набор:", sumByStatus(sampleInvoices));
console.log("Исходный массив счетов не изменён:", sampleInvoices);
console.log("Пустой массив:", sumByStatus([]));