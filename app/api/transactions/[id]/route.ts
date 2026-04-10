import { NextResponse } from "next/server";
import { assessFraudRisk } from "@/utils/fraud";
import { getAllTransactions, getTransactionById } from "@/utils/mock-data";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: Params) {
  const all = getAllTransactions();
  const { id } = await params;
  const transaction = getTransactionById(id);

  if (!transaction) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    transaction,
    risk: assessFraudRisk(transaction, all),
  });
}
