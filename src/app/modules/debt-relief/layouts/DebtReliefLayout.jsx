import InsuranceLayout from "@/app/modules/insurance/layouts/InsuranceLayout";

export default function DebtReliefLayout({
  children,
  title = "Debt Relief Services USA",
}) {
  return <InsuranceLayout title={title}>{children}</InsuranceLayout>;
}
