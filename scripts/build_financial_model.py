# -*- coding: utf-8 -*-
"""Builds ekler/finansal-model.xlsx for Proje Mizan.

The model is a planning tool, not a forecast. It uses simplified assumptions
and should be updated with real cohort data.
"""

import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = os.path.join("ekler", "finansal-model.xlsx")

# ---------------------------------------------------------------------------
# Styles
# ---------------------------------------------------------------------------
NAVY = "1F3864"
BLUE = "2F5597"
LIGHT_BLUE = "D9E2F3"
PALE_BLUE = "EEF3FA"
YELLOW = "FFF2CC"
GREEN = "E2EFDA"
RED = "FCE4D6"
GRAY = "F2F2F2"
WHITE = "FFFFFF"

TITLE_FONT = Font(name="Calibri", size=16, bold=True, color=WHITE)
H1_FONT = Font(name="Calibri", size=12, bold=True, color=WHITE)
H2_FONT = Font(name="Calibri", size=11, bold=True, color=NAVY)
BODY_FONT = Font(name="Calibri", size=10, color="000000")
SMALL_FONT = Font(name="Calibri", size=9, color="595959")
BOLD_FONT = Font(name="Calibri", size=10, bold=True, color="000000")

TITLE_FILL = PatternFill("solid", fgColor=NAVY)
H1_FILL = PatternFill("solid", fgColor=BLUE)
H2_FILL = PatternFill("solid", fgColor=LIGHT_BLUE)
INPUT_FILL = PatternFill("solid", fgColor=YELLOW)
OUTPUT_FILL = PatternFill("solid", fgColor=GREEN)
NOTE_FILL = PatternFill("solid", fgColor=GRAY)
WHITE_FILL = PatternFill("solid", fgColor=WHITE)

THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

CUR = '#,##0 " ₺"'
CUR_M = '#,##0.0 " mn ₺"'
PCT = '0.0%'
NUM = '#,##0'
DATE = 'mmm yy'

# ---------------------------------------------------------------------------
# Scenario inputs
# ---------------------------------------------------------------------------
base_s1 = [10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]
base_s2 = [120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230]
base_s3 = [300, 310, 320, 330, 340, 350, 360, 370, 380, 390, 400, 410]
base_s = base_s1 + base_s2 + base_s3

base_o1 = [2] * 12
base_o2 = [8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
base_o3 = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26]
base_o = base_o1 + base_o2 + base_o3

bear_s = [max(1, int(x * 0.6)) for x in base_s]
bear_o = [max(1, int(x * 0.5)) for x in base_o]
bull_s = [max(1, int(x * 1.4)) for x in base_s]
bull_o = [max(1, int(x * 1.3)) for x in base_o]

SCENARIOS = {
    "Bear": {
        "col": "B",
        "sellers": bear_s,
        "offices": bear_o,
        "churn_s": 0.028,
        "churn_o": 0.013,
        "arpu_s": 2000,
        "arpu_o": 2300,
        "arpu_growth": 0.20,
        "gm": 0.75,
        "salary_y1": 100000,
        "salary_growth": 0.20,
        "sm_y1": 0.30,
        "sm_y2": 0.25,
        "sm_y3": 0.20,
        "other_y1": 5000000,
        "other_y2": 8000000,
        "other_y3": 12000000,
        "hc_y1": 12,
        "hc_y2": 20,
        "hc_y3": 30,
        "fund1": 30000000,
        "fund2": 30000000,
        "capex": 0.02,
        "cac": 15000,
    },
    "Base": {
        "col": "C",
        "sellers": base_s,
        "offices": base_o,
        "churn_s": 0.021,
        "churn_o": 0.010,
        "arpu_s": 2200,
        "arpu_o": 2500,
        "arpu_growth": 0.20,
        "gm": 0.78,
        "salary_y1": 100000,
        "salary_growth": 0.20,
        "sm_y1": 0.35,
        "sm_y2": 0.25,
        "sm_y3": 0.18,
        "other_y1": 5000000,
        "other_y2": 8000000,
        "other_y3": 12000000,
        "hc_y1": 14,
        "hc_y2": 24,
        "hc_y3": 36,
        "fund1": 30000000,
        "fund2": 20000000,
        "capex": 0.02,
        "cac": 12000,
    },
    "Bull": {
        "col": "D",
        "sellers": bull_s,
        "offices": bull_o,
        "churn_s": 0.018,
        "churn_o": 0.008,
        "arpu_s": 2400,
        "arpu_o": 2700,
        "arpu_growth": 0.20,
        "gm": 0.80,
        "salary_y1": 100000,
        "salary_growth": 0.20,
        "sm_y1": 0.40,
        "sm_y2": 0.28,
        "sm_y3": 0.20,
        "other_y1": 5000000,
        "other_y2": 9000000,
        "other_y3": 14000000,
        "hc_y1": 16,
        "hc_y2": 28,
        "hc_y3": 42,
        "fund1": 30000000,
        "fund2": 20000000,
        "capex": 0.02,
        "cac": 10000,
    },
}

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def title(ws, text, end_col=10):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=end_col)
    c = ws.cell(row=1, column=1, value=text)
    c.font = TITLE_FONT
    c.fill = TITLE_FILL
    c.alignment = Alignment(horizontal="left", vertical="center")
    ws.row_dimensions[1].height = 30


def header_row(ws, row, headers, fill=H1_FILL, font=H1_FONT):
    for i, h in enumerate(headers, start=1):
        c = ws.cell(row=row, column=i, value=h)
        c.font = font
        c.fill = fill
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BORDER
    ws.row_dimensions[row].height = 34


def section(ws, row, text, end_col=10):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=end_col)
    c = ws.cell(row=row, column=1, value=text)
    c.font = H2_FONT
    c.fill = H2_FILL
    c.alignment = Alignment(horizontal="left", vertical="center")
    ws.row_dimensions[row].height = 22


def note(ws, row, text, end_col=10):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=end_col)
    c = ws.cell(row=row, column=1, value=text)
    c.font = SMALL_FONT
    c.fill = NOTE_FILL
    c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    ws.row_dimensions[row].height = 30


def set_widths(ws, widths):
    for col, w in widths.items():
        ws.column_dimensions[col].width = w


def fmt_cell(c, fmt=None, fill=None, font=None, align=None):
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = fill
    if font:
        c.font = font
    if align:
        c.alignment = align
    c.border = BORDER


# ---------------------------------------------------------------------------
# Workbook
# ---------------------------------------------------------------------------
wb = Workbook()

# ============================== OZET =======================================
ws = wb.active
ws.title = "Ozet"
title(ws, "Proje Mizan — Finansal Model (36 Ay)", 8)
note(ws, 2, "Bu model bir planlama aracıdır; yatırım tavsiyesi veya kesin tahmin değildir. Sarı hücreler varsayım, yeşil hücreler çıktıdır. Tüm tutarlar nominal TL'dir.", 8)
ws.row_dimensions[2].height = 32

section(ws, 4, "Senaryo özeti", 8)
header_row(ws, 5, ["Metrik", "Bear", "Base", "Bull", "Not"], fill=H1_FILL)
rows = [
    ("3. yıl satıcı", "='Senaryolar'!B30", "='Senaryolar'!C30", "='Senaryolar'!D30", "Yıl sonu ödeyen satıcı"),
    ("3. yıl ofis", "='Senaryolar'!B31", "='Senaryolar'!C31", "='Senaryolar'!D31", "Yıl sonu ödeyen ofis"),
    ("3. yıl ARR", "='Senaryolar'!B32", "='Senaryolar'!C32", "='Senaryolar'!D32", "36. ay ARR"),
    ("1. yıl gelir", "='Senaryolar'!B33", "='Senaryolar'!C33", "='Senaryolar'!D33", "Nominal TL"),
    ("2. yıl gelir", "='Senaryolar'!B34", "='Senaryolar'!C34", "='Senaryolar'!D34", "Nominal TL"),
    ("3. yıl gelir", "='Senaryolar'!B35", "='Senaryolar'!C35", "='Senaryolar'!D35", "Nominal TL"),
    ("3. yıl FAVÖK", "='Senaryolar'!B36", "='Senaryolar'!C36", "='Senaryolar'!D36", "FAVÖK"),
    ("3. yıl nakit", "='Senaryolar'!B37", "='Senaryolar'!C37", "='Senaryolar'!D37", "Fon sonrası"),
    ("Aylık FAVÖK başabaşı", "='Senaryolar'!B38", "='Senaryolar'!C38", "='Senaryolar'!D38", "İlk pozitif ay"),
    ("LTV / CAC", "='Senaryolar'!B39", "='Senaryolar'!C39", "='Senaryolar'!D39", "Brüt kâr bazlı"),
    ("CAC geri dönüş (ay)", "='Senaryolar'!B40", "='Senaryolar'!C40", "='Senaryolar'!D40", "Hedef <12 ay"),
]
for r, row in enumerate(rows, start=6):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    for ci, key in enumerate(["C", "D", "E"], start=2):
        c = ws.cell(row=r, column=ci, value=row[ci - 1])
        c.font = BODY_FONT
        c.border = BORDER
        c.alignment = Alignment(horizontal="right")
    ws.cell(row=r, column=5, value=row[4]).font = SMALL_FONT
    ws.cell(row=r, column=5).border = BORDER
    ws.cell(row=r, column=5).alignment = Alignment(wrap_text=True)

# Number formats for summary
for r in range(6, 8):
    for ci in range(2, 5):
        ws.cell(row=r, column=ci).number_format = NUM
for r in range(8, 14):
    for ci in range(2, 5):
        ws.cell(row=r, column=ci).number_format = CUR
for ci in range(2, 5):
    ws.cell(row=14, column=ci).number_format = '0'
    ws.cell(row=15, column=ci).number_format = '0.0"x"'
    ws.cell(row=16, column=ci).number_format = '0.0'

section(ws, 19, "Ana varsayımlar (Base)", 8)
assumptions = [
    ("Satıcı ARPU", "2.200 TL/ay", "Plan mix + ek modül"),
    ("Ofis ARPU", "2.500 TL/ay", "Ofis planı"),
    ("Aylık satıcı churn", "%2,1", "SMB SaaS varsayımı"),
    ("Aylık ofis churn", "%1,0", "Daha sticky"),
    ("Brüt marj", "%78", "Destek/kontör/AI dahil"),
    ("CAC (satıcı)", "12.000 TL", "Kanal tahmini"),
    ("CAC geri dönüş", "~7 ay", "Hedef <12 ay"),
    ("Başlangıç fonu", "30 mn TL", "Pre-seed"),
    ("Seed fonu", "20 mn TL", "12. ay"),
]
for r, (k, v, n) in enumerate(assumptions, start=20):
    ws.cell(row=r, column=1, value=k).font = BOLD_FONT
    ws.cell(row=r, column=2, value=v).font = BODY_FONT
    ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4)
    ws.cell(row=r, column=5, value=n).font = SMALL_FONT
    ws.merge_cells(start_row=r, start_column=5, end_row=r, end_column=8)

section(ws, 31, "Nasıl kullanılır?", 8)
steps = [
    "1) 'Senaryolar' sayfasında sarı hücreleri değiştirin (churn, ARPU, maaş, S&M, headcount, fon).",
    "2) 'Aylik_Baz', 'Aylik_Bear', 'Aylik_Bull' sayfaları yeni müşteri varsayımlarını içerir; bunları da güncelleyebilirsiniz.",
    "3) 'Birim_Ekonomi' sayfasında CAC/LTV/geri dönüş etkisini görün.",
    "4) Gerçek pilot verisi geldikçe varsayımları güncelleyin; modeli karar aracı olarak kullanın.",
]
for r, s in enumerate(steps, start=32):
    ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=8)
    c = ws.cell(row=r, column=1, value=s)
    c.font = BODY_FONT
    c.alignment = Alignment(wrap_text=True)

set_widths(ws, {"A": 28, "B": 20, "C": 20, "D": 20, "E": 30, "F": 12, "G": 12, "H": 12})
ws.freeze_panes = "A6"

# ============================ VARSAYIMLAR =================================
ws = wb.create_sheet("Varsayimlar")
title(ws, "Global Varsayımlar", 6)
note(ws, 2, "Bu sayfa tüm senaryolarda ortak olan global ayarları içerir. Senaryo bazlı varsayımlar 'Senaryolar' sayfasındadır.", 6)

section(ws, 4, "Global ayarlar", 6)
header_row(ws, 5, ["Parametre", "Değer", "Birim", "Not"], fill=H1_FILL)
global_rows = [
    ("Model başlangıç tarihi", "2026-11-01", "tarih", "1. ay = Kasım 2026"),
    ("KDV oranı", 0.20, "%", "Yazılım hizmeti"),
    ("Kurumsal vergi oranı", 0.25, "%", "Net kâr için, modelde kullanılmıyor"),
    ("USD/TRY", 50.0, "TL", "Ekim 2026 yaklaşık"),
    ("Capex / gelir", 0.02, "%", "Sunucu/lisans"),
    ("Yıllık fiyat/maaş artışı", 0.20, "%", "Enflasyon varsayımı"),
]
for r, row in enumerate(global_rows, start=6):
    for ci, val in enumerate(row, start=1):
        c = ws.cell(row=r, column=ci, value=val)
        c.font = BODY_FONT
        c.border = BORDER
        if ci == 2:
            c.fill = INPUT_FILL
            if row[0] == "Model başlangıç tarihi":
                c.number_format = "yyyy-mm-dd"
            elif isinstance(val, float) and val < 1:
                c.number_format = PCT
            elif row[0] == "USD/TRY":
                c.number_format = '0.00'
            else:
                c.number_format = NUM
    ws.cell(row=r, column=4).alignment = Alignment(wrap_text=True)

note(ws, 14, "Not: Modelde gelir/gider kalemleri nominal TL'dir. Fiyat ve maaş artışı yıllık %20 varsayılmıştır; gerçek enflasyon ve zam oranlarına göre güncellenmelidir.", 6)
set_widths(ws, {"A": 30, "B": 18, "C": 10, "D": 45})
ws.freeze_panes = "A6"

# =========================== FIYATLANDIRMA ================================
ws = wb.create_sheet("Fiyatlandirma")
title(ws, "Fiyatlandırma ve ARPU", 8)
note(ws, 2, "Satıcı planları KDV hariçtir. Ofis planları da KDV hariçtir. Ağırlıklı ARPU, plan mix ve ek modül varsayımıyla hesaplanır.", 8)

section(ws, 4, "Satıcı planları", 8)
header_row(ws, 5, ["Plan", "Aylık (TL)", "Yıllık (TL)", "Mix", "Ağırlıklı (TL)", "Kapsam"], fill=H1_FILL)
seller_rows = [
    ("Başlangıç", 990, 9900, 0.50, "500 sipariş/ay, 1 pazaryeri"),
    ("Büyüme", 2490, 24900, 0.35, "3.000 sipariş/ay, 3 pazaryeri"),
    ("Pro", 4990, 49900, 0.15, "10.000 sipariş/ay, sınırsız pazaryeri"),
]
for r, row in enumerate(seller_rows, start=6):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    ws.cell(row=r, column=2, value=row[1]).number_format = CUR
    ws.cell(row=r, column=3, value=row[2]).number_format = CUR
    ws.cell(row=r, column=4, value=row[3]).number_format = PCT
    ws.cell(row=r, column=5, value=f"=B{r}*D{r}").number_format = CUR
    ws.cell(row=r, column=6, value=row[4]).font = SMALL_FONT
    for ci in range(1, 7):
        ws.cell(row=r, column=ci).border = BORDER
        ws.cell(row=r, column=ci).font = BODY_FONT

ws.cell(row=9, column=1, value="Ağırlıklı ARPU").font = BOLD_FONT
ws.cell(row=9, column=2, value="=SUM(E6:E8)").number_format = CUR
ws.cell(row=9, column=2).fill = OUTPUT_FILL
ws.cell(row=9, column=3, value="Ek modül/kontör katkısı").font = BODY_FONT
ws.cell(row=9, column=4, value=85).number_format = CUR
ws.cell(row=9, column=4).fill = INPUT_FILL
ws.cell(row=9, column=5, value="=B9+D9").number_format = CUR
ws.cell(row=9, column=5).fill = OUTPUT_FILL
ws.cell(row=9, column=6, value="Modelde kullanılan blended ARPU").font = SMALL_FONT
for ci in range(1, 7):
    ws.cell(row=9, column=ci).border = BORDER

section(ws, 11, "Mali müşavir ofis planları", 8)
header_row(ws, 12, ["Plan", "Aylık (TL)", "Yıllık (TL)", "Mix", "Ağırlıklı (TL)", "Kapsam"], fill=H1_FILL)
office_rows = [
    ("Ofis", 1490, 14900, 0.70, "25 müşteri, 3 kullanıcı"),
    ("Ofis Pro", 3490, 34900, 0.30, "100 müşteri, 10 kullanıcı"),
]
for r, row in enumerate(office_rows, start=13):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    ws.cell(row=r, column=2, value=row[1]).number_format = CUR
    ws.cell(row=r, column=3, value=row[2]).number_format = CUR
    ws.cell(row=r, column=4, value=row[3]).number_format = PCT
    ws.cell(row=r, column=5, value=f"=B{r}*D{r}").number_format = CUR
    ws.cell(row=r, column=6, value=row[4]).font = SMALL_FONT
    for ci in range(1, 7):
        ws.cell(row=r, column=ci).border = BORDER
        ws.cell(row=r, column=ci).font = BODY_FONT

ws.cell(row=15, column=1, value="Ağırlıklı ofis ARPU").font = BOLD_FONT
ws.cell(row=15, column=2, value="=SUM(E13:E14)").number_format = CUR
ws.cell(row=15, column=2).fill = OUTPUT_FILL
ws.cell(row=15, column=3, value="Modelde ofis ARPU").font = BODY_FONT
ws.cell(row=15, column=4, value=2500).number_format = CUR
ws.cell(row=15, column=4).fill = INPUT_FILL
for ci in range(1, 5):
    ws.cell(row=15, column=ci).border = BORDER

note(ws, 17, "Not: Plan mix ilk 100 müşteriyle doğrulanmalıdır. 'Ek modül/kontör katkısı' varsayımı, gerçek kontör marjı ve ek modül satışıyla güncellenmelidir.", 8)
set_widths(ws, {"A": 24, "B": 16, "C": 16, "D": 10, "E": 18, "F": 45})

# ============================== SENARYOLAR ================================
ws = wb.create_sheet("Senaryolar")
title(ws, "Senaryo Varsayımları ve Çıktıları", 6)
note(ws, 2, "Sarı hücreler senaryo girdileridir. Yeşil hücreler aylık modelden gelen çıktılardır. Bear/Base/Bull sütunları ilgili aylık sayfalara bağlıdır.", 6)

section(ws, 4, "Girdiler", 6)
header_row(ws, 5, ["Parametre", "Bear", "Base", "Bull", "Birim / not"], fill=H1_FILL)
inputs = [
    ("Satıcı aylık churn", 0.028, 0.021, 0.018, "%"),
    ("Ofis aylık churn", 0.013, 0.010, 0.008, "%"),
    ("Satıcı ARPU", 2000, 2200, 2400, "TL/ay"),
    ("Ofis ARPU", 2300, 2500, 2700, "TL/ay"),
    ("Yıllık ARPU artışı", 0.20, 0.20, 0.20, "%"),
    ("Brüt marj", 0.75, 0.78, 0.80, "%"),
    ("Y1 ortalama maaş", 100000, 100000, 100000, "TL/ay"),
    ("Yıllık maaş artışı", 0.20, 0.20, 0.20, "%"),
    ("S&M / gelir Y1", 0.30, 0.35, 0.40, "%"),
    ("S&M / gelir Y2", 0.25, 0.25, 0.28, "%"),
    ("S&M / gelir Y3", 0.20, 0.18, 0.20, "%"),
    ("Diğer opex Y1", 5000000, 5000000, 5000000, "TL/yıl"),
    ("Diğer opex Y2", 8000000, 8000000, 9000000, "TL/yıl"),
    ("Diğer opex Y3", 12000000, 12000000, 14000000, "TL/yıl"),
    ("Headcount Y1", 12, 14, 16, "kişi"),
    ("Headcount Y2", 20, 24, 28, "kişi"),
    ("Headcount Y3", 30, 36, 42, "kişi"),
    ("Başlangıç fonu", 30000000, 30000000, 30000000, "TL"),
    ("Seed fonu (12. ay)", 30000000, 20000000, 20000000, "TL"),
    ("Capex / gelir", 0.02, 0.02, 0.02, "%"),
    ("CAC (satıcı)", 15000, 12000, 10000, "TL"),
]
for r, row in enumerate(inputs, start=6):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    for ci, val in enumerate(row[1:4], start=2):
        c = ws.cell(row=r, column=ci, value=val)
        c.fill = INPUT_FILL
        c.border = BORDER
        c.font = BODY_FONT
        if isinstance(val, float) and val < 1:
            c.number_format = PCT
        elif isinstance(val, (int, float)) and val >= 1000000:
            c.number_format = CUR
        else:
            c.number_format = NUM
    ws.cell(row=r, column=5, value=row[4]).font = SMALL_FONT
    ws.cell(row=r, column=5).border = BORDER

section(ws, 28, "Çıktılar", 6)
header_row(ws, 29, ["Metrik", "Bear", "Base", "Bull", "Not"], fill=H1_FILL)
outputs = [
    ("3. yıl satıcı", "='Aylik_Bear'!E40", "='Aylik_Baz'!E40", "='Aylik_Bull'!E40", "Yıl sonu"),
    ("3. yıl ofis", "='Aylik_Bear'!H40", "='Aylik_Baz'!H40", "='Aylik_Bull'!H40", "Yıl sonu"),
    ("3. yıl ARR", "='Aylik_Bear'!B53", "='Aylik_Baz'!B53", "='Aylik_Bull'!B53", "36. ay"),
    ("1. yıl gelir", "='Aylik_Bear'!B44", "='Aylik_Baz'!B44", "='Aylik_Bull'!B44", "Nominal"),
    ("2. yıl gelir", "='Aylik_Bear'!C44", "='Aylik_Baz'!C44", "='Aylik_Bull'!C44", "Nominal"),
    ("3. yıl gelir", "='Aylik_Bear'!D44", "='Aylik_Baz'!D44", "='Aylik_Bull'!D44", "Nominal"),
    ("3. yıl FAVÖK", "='Aylik_Bear'!D49", "='Aylik_Baz'!D49", "='Aylik_Bull'!D49", "FAVÖK"),
    ("3. yıl nakit", "='Aylik_Bear'!D50", "='Aylik_Baz'!D50", "='Aylik_Bull'!D50", "Fon sonrası"),
    ("Aylık FAVÖK başabaşı", "='Aylik_Bear'!B54", "='Aylik_Baz'!B54", "='Aylik_Bull'!B54", "İlk pozitif ay"),
    ("LTV / CAC", "='Birim_Ekonomi'!B13", "='Birim_Ekonomi'!C13", "='Birim_Ekonomi'!D13", "Brüt kâr bazlı"),
    ("CAC geri dönüş (ay)", "='Birim_Ekonomi'!B14", "='Birim_Ekonomi'!C14", "='Birim_Ekonomi'!D14", "Hedef <12"),
]
for r, row in enumerate(outputs, start=30):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    for ci, val in enumerate(row[1:4], start=2):
        c = ws.cell(row=r, column=ci, value=val)
        c.fill = OUTPUT_FILL
        c.border = BORDER
        c.font = BODY_FONT
        c.alignment = Alignment(horizontal="right")
    ws.cell(row=r, column=5, value=row[4]).font = SMALL_FONT
    ws.cell(row=r, column=5).border = BORDER

# Formats
for r in range(30, 32):
    for ci in range(2, 5):
        ws.cell(row=r, column=ci).number_format = NUM
for r in range(32, 38):
    for ci in range(2, 5):
        ws.cell(row=r, column=ci).number_format = CUR
for ci in range(2, 5):
    ws.cell(row=38, column=ci).number_format = '0'
    ws.cell(row=39, column=ci).number_format = '0.0"x"'
    ws.cell(row=40, column=ci).number_format = '0.0'

note(ws, 43, "Not: Çıktılar, aylık sayfalardaki formüllerden gelir. Aylık sayfalarda yeni müşteri dizilerini değiştirirseniz çıktılar otomatik güncellenir.", 6)
set_widths(ws, {"A": 28, "B": 20, "C": 20, "D": 20, "E": 35})

# ============================ AYLIK SHEETS ================================
MONTH_HEADERS = [
    "Ay", "Tarih", "Yeni Satıcı", "Churn Satıcı", "Satıcı (sonu)",
    "Yeni Ofis", "Churn Ofis", "Ofis (sonu)",
    "Satıcı ARPU", "Ofis ARPU", "Gelir", "COGS", "Brüt Kâr",
    "Personel", "Satış-Pazarlama", "Diğer", "FAVÖK", "Capex", "Nakit", "Headcount", "Pozitif FAVÖK Ayı"
]

def build_monthly(name, scenario):
    ws = wb.create_sheet(name)
    title(ws, f"Aylık Model — {scenario} Senaryosu", 21)
    note(ws, 2, "Sarı sütunlar yeni müşteri girdileridir; diğer sütunlar formülle hesaplanır. Tüm tutarlar nominal TL'dir.", 21)
    header_row(ws, 4, MONTH_HEADERS, fill=H1_FILL)

    # Row 3: labels / zero initial values
    ws.cell(row=3, column=1, value="Başlangıç").font = BOLD_FONT
    ws.cell(row=3, column=5, value=0).font = BODY_FONT
    ws.cell(row=3, column=8, value=0).font = BODY_FONT
    ws.cell(row=3, column=19, value=0).font = BODY_FONT

    col = scenario["col"]
    for i in range(36):
        r = 5 + i
        month = i + 1
        ws.cell(row=r, column=1, value=month).font = BODY_FONT
        ws.cell(row=r, column=1).alignment = Alignment(horizontal="center")
        ws.cell(row=r, column=2, value="=EDATE(Varsayimlar!$B$6,A5-1)").number_format = DATE
        ws.cell(row=r, column=3, value=scenario["sellers"][i]).fill = INPUT_FILL
        ws.cell(row=r, column=6, value=scenario["offices"][i]).fill = INPUT_FILL

        # churn and ending
        ws.cell(row=r, column=4, value=f"=N(E{r-1})*Senaryolar!${col}$6")
        ws.cell(row=r, column=5, value=f"=N(E{r-1})+C{r}-D{r}")
        ws.cell(row=r, column=7, value=f"=N(H{r-1})*Senaryolar!${col}$7")
        ws.cell(row=r, column=8, value=f"=N(H{r-1})+F{r}-G{r}")

        # ARPU with annual growth
        ws.cell(row=r, column=9, value=f"=Senaryolar!${col}$8*(1+Senaryolar!${col}$10)^INT((A{r}-1)/12)")
        ws.cell(row=r, column=10, value=f"=Senaryolar!${col}$9*(1+Senaryolar!${col}$10)^INT((A{r}-1)/12)")

        # revenue and costs
        ws.cell(row=r, column=11, value=f"=E{r}*I{r}+H{r}*J{r}")
        ws.cell(row=r, column=12, value=f"=K{r}*(1-Senaryolar!${col}$11)")
        ws.cell(row=r, column=13, value=f"=K{r}-L{r}")

        # headcount
        ws.cell(row=r, column=20, value=f"=IF(A{r}<=12,Senaryolar!${col}$20,IF(A{r}<=24,Senaryolar!${col}$21,Senaryolar!${col}$22))")
        ws.cell(row=r, column=14, value=f"=T{r}*Senaryolar!${col}$12*(1+Senaryolar!${col}$13)^INT((A{r}-1)/12)")

        # S&M
        ws.cell(row=r, column=15, value=f"=K{r}*IF(A{r}<=12,Senaryolar!${col}$14,IF(A{r}<=24,Senaryolar!${col}$15,Senaryolar!${col}$16))")
        # other opex
        ws.cell(row=r, column=16, value=f"=IF(A{r}<=12,Senaryolar!${col}$17,IF(A{r}<=24,Senaryolar!${col}$18,Senaryolar!${col}$19))/12")
        # EBITDA
        ws.cell(row=r, column=17, value=f"=M{r}-N{r}-O{r}-P{r}")
        # capex
        ws.cell(row=r, column=18, value=f"=K{r}*Senaryolar!${col}$25")
        # cash
        ws.cell(row=r, column=19, value=f"=N(S{r-1})+Q{r}-R{r}+IF(A{r}=1,Senaryolar!${col}$23,0)+IF(A{r}=13,Senaryolar!${col}$24,0)")
        # helper positive EBITDA month
        ws.cell(row=r, column=21, value=f'=IF(Q{r}>0,A{r},"")')

        # formats
        for ci in range(1, 22):
            c = ws.cell(row=r, column=ci)
            c.border = BORDER
            c.font = BODY_FONT
            if ci in (2,):
                c.number_format = DATE
            elif ci in (9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19):
                c.number_format = CUR
            elif ci in (4, 7):
                c.number_format = CUR
            elif ci in (3, 5, 6, 8, 20, 21, 1):
                c.number_format = NUM
        # Highlight inputs
        ws.cell(row=r, column=3).fill = INPUT_FILL
        ws.cell(row=r, column=6).fill = INPUT_FILL

    # Summary block
    section(ws, 42, "Yıllık Özet", 21)
    header_row(ws, 43, ["Kalem", "1. Yıl", "2. Yıl", "3. Yıl", "Not"], fill=H1_FILL)
    summary = [
        ("Gelir", "=SUM(K5:K16)", "=SUM(K17:K28)", "=SUM(K29:K40)", "Nominal TL"),
        ("Brüt Kâr", "=SUM(M5:M16)", "=SUM(M17:M28)", "=SUM(M29:M40)", ""),
        ("Personel", "=SUM(N5:N16)", "=SUM(N17:N28)", "=SUM(N29:N40)", ""),
        ("Satış-Pazarlama", "=SUM(O5:O16)", "=SUM(O17:O28)", "=SUM(O29:O40)", ""),
        ("Diğer", "=SUM(P5:P16)", "=SUM(P17:P28)", "=SUM(P29:P40)", ""),
        ("FAVÖK", "=SUM(Q5:Q16)", "=SUM(Q17:Q28)", "=SUM(Q29:Q40)", ""),
        ("Dönem Sonu Nakit", "=S16", "=S28", "=S40", "Fon sonrası"),
        ("Dönem Sonu Satıcı", "=E16", "=E28", "=E40", ""),
        ("Dönem Sonu Ofis", "=H16", "=H28", "=H40", ""),
    ]
    for r, row in enumerate(summary, start=44):
        ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
        for ci, val in enumerate(row[1:4], start=2):
            c = ws.cell(row=r, column=ci, value=val)
            c.number_format = CUR if r not in (50, 51) else NUM
            c.border = BORDER
            c.font = BODY_FONT
        ws.cell(row=r, column=5, value=row[4]).font = SMALL_FONT
        ws.cell(row=r, column=5).border = BORDER

    # ARR at month 36
    ws.cell(row=53, column=1, value="36. Ay ARR").font = BOLD_FONT
    ws.cell(row=53, column=2, value="=E40*I40*12+H40*J40*12").number_format = CUR
    ws.cell(row=53, column=2).fill = OUTPUT_FILL
    ws.cell(row=53, column=2).border = BORDER
    ws.cell(row=53, column=3, value="Yıllık yinelenen gelir").font = SMALL_FONT

    # First positive EBITDA month
    ws.cell(row=54, column=1, value="Aylık FAVÖK başabaşı").font = BOLD_FONT
    ws.cell(row=54, column=2, value='=IFERROR(MIN(U5:U40),"Yok")').number_format = '0'
    ws.cell(row=54, column=2).fill = OUTPUT_FILL
    ws.cell(row=54, column=2).border = BORDER
    ws.cell(row=54, column=3, value="İlk pozitif FAVÖK ayı").font = SMALL_FONT

    note(ws, 56, "Not: Bu sayfa basitleştirilmiş bir FAVÖK modelidir. Vergi, faiz, kur farkı, KDV ve işletme sermayesi değişimi dahil değildir. Gerçek nakit akışı için detaylı bütçe gerekir.", 21)
    set_widths(ws, {
        "A": 8, "B": 14, "C": 12, "D": 12, "E": 12, "F": 11, "G": 11, "H": 11,
        "I": 12, "J": 12, "K": 14, "L": 12, "M": 12, "N": 12, "O": 14, "P": 10,
        "Q": 12, "R": 10, "S": 14, "T": 10, "U": 14
    })
    ws.freeze_panes = "C5"
    return ws

build_monthly("Aylik_Bear", SCENARIOS["Bear"])
build_monthly("Aylik_Baz", SCENARIOS["Base"])
build_monthly("Aylik_Bull", SCENARIOS["Bull"])

# ============================ BIRIM EKONOMI ==============================
ws = wb.create_sheet("Birim_Ekonomi")
title(ws, "Birim Ekonomi", 6)
note(ws, 2, "LTV/CAC ve geri dönüş, senaryo varsayımlarına göre hesaplanır. CAC satıcı CAC'idir; ofis CAC'i daha düşüktür.", 6)

header_row(ws, 4, ["Parametre", "Bear", "Base", "Bull", "Formül / not"], fill=H1_FILL)
rows = [
    ("Satıcı ARPU (TL/ay)", "=Senaryolar!B8", "=Senaryolar!C8", "=Senaryolar!D8", "Senaryolar"),
    ("Brüt marj", "=Senaryolar!B11", "=Senaryolar!C11", "=Senaryolar!D11", "Senaryolar"),
    ("Aylık churn", "=Senaryolar!B6", "=Senaryolar!C6", "=Senaryolar!D6", "Senaryolar"),
    ("CAC (TL)", "=Senaryolar!B26", "=Senaryolar!C26", "=Senaryolar!D26", "Senaryolar"),
    ("Aylık brüt kâr / müşteri", "=B5*B6", "=C5*C6", "=D5*D6", "ARPU × GM"),
    ("Yaşam süresi (ay)", "=1/B7", "=1/C7", "=1/D7", "1 / churn"),
    ("LTV (gelir)", "=B5*B10", "=C5*C10", "=D5*D10", "ARPU × yaşam"),
    ("LTV (brüt kâr)", "=B11*B6", "=C11*C6", "=D11*D6", "LTV × GM"),
    ("LTV / CAC", "=B12/B8", "=C12/C8", "=D12/D8", "Brüt kâr bazlı"),
    ("CAC geri dönüş (ay)", "=B8/B9", "=C8/C9", "=D8/D9", "CAC / aylık brüt kâr"),
]
for r, row in enumerate(rows, start=5):
    ws.cell(row=r, column=1, value=row[0]).font = BOLD_FONT
    for ci, val in enumerate(row[1:4], start=2):
        c = ws.cell(row=r, column=ci, value=val)
        c.border = BORDER
        c.font = BODY_FONT
        if r in (5, 8, 11, 12):
            c.number_format = CUR
        elif r in (6, 7):
            c.number_format = PCT
        elif r == 13:
            c.number_format = '0.0"x"'
        elif r == 14:
            c.number_format = '0.0'
        else:
            c.number_format = '0.0'
    ws.cell(row=r, column=5, value=row[4]).font = SMALL_FONT
    ws.cell(row=r, column=5).border = BORDER

section(ws, 17, "LTV/CAC hassasiyeti (Base ARPU/GM)", 6)
ws.cell(row=18, column=1, value="Churn \\ CAC").font = BOLD_FONT
for ci, cac in enumerate([8000, 12000, 20000], start=2):
    c = ws.cell(row=18, column=ci, value=cac)
    c.number_format = CUR
    c.fill = H2_FILL
    c.border = BORDER
    c.font = BOLD_FONT
for r, churn in enumerate([0.015, 0.021, 0.030], start=19):
    c = ws.cell(row=r, column=1, value=churn)
    c.number_format = PCT
    c.fill = H2_FILL
    c.border = BORDER
    c.font = BOLD_FONT
    for ci in range(2, 5):
        # (ARPU * GM / churn) / CAC
        formula = f"=($C$5*$C$6/$A{r})/{get_column_letter(ci)}$18"
        c = ws.cell(row=r, column=ci, value=formula)
        c.number_format = '0.0"x"'
        c.border = BORDER
        c.font = BODY_FONT

note(ws, 23, "Not: LTV/CAC 3x'in altındaysa birim ekonomi zayıf; 5x üzeri sağlıklı kabul edilir. Ancak SMB churn ve destek maliyeti bu hesabı hızla bozabilir.", 6)
set_widths(ws, {"A": 30, "B": 16, "C": 16, "D": 16, "E": 40})

# ============================== KAYNAKLAR =================================
ws = wb.create_sheet("Kaynaklar")
title(ws, "Kaynaklar ve Notlar", 4)
note(ws, 2, "Fiyatlar ve pazar verileri Ekim 2026 itibarıyladır. Detaylı kaynakça için ekler/kaynakca.md dosyasına bakın.", 4)
header_row(ws, 4, ["Kaynak", "Seviye", "Kullanım", "URL"], fill=H1_FILL)
sources = [
    ("GİB 2025 Faaliyet Raporu (özet)", "P/S", "e-belge kullanıcı sayıları", "https://www.bdturkey.com/gelir-idaresi-baskanligi-2025-yili-faaliyet-raporu-analizi"),
    ("TÜİK KOBİ 2024", "P", "3,93 mn KOBİ", "https://veriportali.tuik.gov.tr/tr/press/54054/metadata"),
    ("Ticaret Bakanlığı e-ticaret 2024", "P", "3 trilyon TL hacim", "https://ticaret.gov.tr/duyurular/turkiyede-e-ticaretin-gorunumu-raporu-yayinlandi-06-05-2025"),
    ("Strategy&/PwC KOBİ yazılım raporu", "S", "Pazar payı/büyüme", "https://www.strategyand.pwc.com/tr/tr/pdf/kobi-is-operasyonlari-yazilimi-pazar-ve-rekabet-ortami-analizi.pdf"),
    ("Logo IR Nisan 2026", "P", "Logo ölçeği", "https://cdn.logo.com.tr/files/logocomtr/Uploads/Documents/Logo-IR-presentation_April2026.pdf"),
    ("Logo 2026 ilk yarı", "S", "3,37 mlr TL gelir", "https://fintechtime.com/2026/08/logo-yazilim-2026-ilk-yari-finansal-sonuclarini-acikladi/"),
    ("Paraşüt fiyatları", "P", "11.280 TL/yıl", "https://www.parasut.com/on-muhasebe-fiyatlari"),
    ("Logo İşbaşı fiyatları", "P", "5.550/8.850 TL/yıl", "https://isbasi.com"),
    ("KolayBi fiyatları", "P", "10.800/12.000 TL/yıl", "https://www.kolaybi.com/fiyatlar"),
    ("Bizim Hesap fiyatları", "P", "10.440 TL/yıl", "https://bizimhesap.com/fiyatlar"),
    ("Luca fiyatları", "P", "8.500 TL + 9.000 TL e-Defter", "https://www.luca.com.tr/Sayfa/fiyat/57"),
    ("Trendyol API", "P", "Mutabakat verisi", "https://developers.trendyol.com/docs/cari-hesap-ekstresi-entegrasyonu"),
    ("Hepsiburada API", "P", "Sipariş/entegrasyon", "https://developers.hepsiburada.com/"),
    ("Kobaküs", "P/S", "Açık bankacılık", "https://kobakus.com/acik-bankacilik"),
    ("Pennylane", "S", "Global benchmark", "https://multiples.vc/private-comps/pennylane"),
    ("TÜBİTAK BiGG", "P", "900k/1,35 mn TL destek", "https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1812-yatirim-tabanli-girisimcilik-destek-programi-bigg-yatirim"),
]
for r, row in enumerate(sources, start=5):
    for ci, val in enumerate(row, start=1):
        c = ws.cell(row=r, column=ci, value=val)
        c.font = BODY_FONT
        c.border = BORDER
        c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[r].height = 32
set_widths(ws, {"A": 32, "B": 8, "C": 30, "D": 80})
ws.freeze_panes = "A5"

# ---------------------------------------------------------------------------
# Save
# ---------------------------------------------------------------------------
os.makedirs("ekler", exist_ok=True)
wb.save(OUT)
print(f"Created {OUT}")
print("Base 3rd year ARR formula is in Aylik_Baz K53; see Ozet for summary.")
