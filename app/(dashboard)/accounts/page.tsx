import type { Metadata } from "next";
import AccountsClient from "./accounts-client";
import { getAccounts } from "./actions";

export const metadata: Metadata = {
  title: "Tài khoản liên kết – VinaFin",
  description: "Quản lý danh sách các tài khoản ngân hàng và ví điện tử liên kết.",
};

export default async function AccountsPage() {
  const { accounts } = await getAccounts();
  return <AccountsClient initialAccounts={accounts || []} />;
}
