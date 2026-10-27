import { Badge } from "@/components/ui";

type StatusKind = "reconciliation" | "invoice" | "document" | "order" | "integration";

const config: Record<StatusKind, Record<string, { label: string; tone: "green" | "amber" | "red" | "blue" | "gray" }>> = {
  reconciliation: {
    MATCHED: { label: "Eşleşti", tone: "green" },
    APPROVED: { label: "Onaylandı", tone: "blue" },
    MISSING_INVOICE: { label: "Fatura eksik", tone: "red" },
    VARIANCE: { label: "Fark var", tone: "amber" },
    PENDING: { label: "Hakediş yok", tone: "gray" },
  },
  invoice: {
    DRAFT: { label: "Taslak", tone: "gray" },
    SENT: { label: "Gönderildi", tone: "blue" },
    ACCEPTED: { label: "Kabul edildi", tone: "green" },
    REJECTED: { label: "Reddedildi", tone: "red" },
    CANCELLED: { label: "İptal", tone: "gray" },
  },
  document: {
    MISSING: { label: "Eksik", tone: "red" },
    UPLOADED: { label: "Onay bekliyor", tone: "amber" },
    APPROVED: { label: "Onaylandı", tone: "green" },
  },
  order: {
    DELIVERED: { label: "Teslim edildi", tone: "green" },
    RETURNED: { label: "İade", tone: "amber" },
    CANCELLED: { label: "İptal", tone: "gray" },
  },
  integration: {
    CONNECTED: { label: "Bağlı", tone: "green" },
    ERROR: { label: "Hata", tone: "red" },
    DISCONNECTED: { label: "Bağlı değil", tone: "gray" },
  },
};

export function StatusBadge({
  status,
  kind,
  label,
}: {
  status: string;
  kind: StatusKind;
  label?: string;
}) {
  const item = config[kind][status] ?? { label: status, tone: "gray" as const };
  return <Badge tone={item.tone}>{label ?? item.label}</Badge>;
}
