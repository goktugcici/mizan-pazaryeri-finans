export const DEMO_USERS = {
  seller: {
    email: "owner@atlas.demo",
    password: "demo1234",
    label: "Satıcı demo",
    description: "Atlas E-Ticaret · satıcı paneli",
  },
  accountant: {
    email: "merve@mizan.demo",
    password: "demo1234",
    label: "Mali müşavir demo",
    description: "Merve Mali Müşavirlik · müşteri portalı",
  },
} as const;

export const MARKETPLACE_LABELS: Record<string, string> = {
  TRENDYOL: "Trendyol",
  HEPSIBURADA: "Hepsiburada",
  AMAZON: "Amazon",
  N11: "N11",
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  DELIVERED: "Teslim edildi",
  RETURNED: "İade",
  CANCELLED: "İptal",
};

export const INVOICE_STATUS_LABELS: Record<string, string> = {
  DRAFT: "Taslak",
  SENT: "Gönderildi",
  ACCEPTED: "Kabul edildi",
  REJECTED: "Reddedildi",
  CANCELLED: "İptal",
};

export const DOCUMENT_STATUS_LABELS: Record<string, string> = {
  MISSING: "Eksik",
  UPLOADED: "Onay bekliyor",
  APPROVED: "Onaylandı",
};

export const ROLE_LABELS: Record<string, string> = {
  SELLER_OWNER: "Satıcı",
  ACCOUNTANT: "Mali müşavir",
  STAFF: "Ekip",
};
