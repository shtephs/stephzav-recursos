# Builds the application tracker (.xlsx) in Spanish and English from tools/empleo/content.js.
# Black and white, website font, one sample row, dropdowns for status and work type,
# and a follow-up date that is the application date plus seven days.
# Run from the repo root: python3 tools/empleo/tracker.py
import json, os, subprocess, sys
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from datetime import date

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
data = json.loads(subprocess.check_output(['node', '-e',
    "const c=require('./tools/empleo/content.js');const o={};for(const k in c)o[k]={dir:c[k].dir,t:c[k].tracker};console.log(JSON.stringify(o))"], cwd=ROOT))

FONT = 'Helvetica Neue'
thin = Side(style='thin', color='000000')
hair = Side(style='thin', color='BFBFBF')
ROWS = 200  # rows with formulas and dropdowns ready to fill

for lang, d in data.items():
    t = d['t']
    wb = Workbook()
    help_ws = wb.active
    help_ws.title = t['sheetHelp']
    help_ws.sheet_view.showGridLines = False
    help_ws.column_dimensions['A'].width = 100
    for i, line in enumerate(t['help'], start=1):
        c = help_ws.cell(row=i, column=1, value=line)
        if i == 1:
            c.font = Font(name=FONT, size=20)
        elif i == 2:
            c.font = Font(name=FONT, size=10, color='6B6B6B')
        elif line in (t['help'][3], t['help'][9]):
            c.font = Font(name=FONT, size=10, bold=True)
            c.border = Border(bottom=thin)
        else:
            c.font = Font(name=FONT, size=11)
        c.alignment = Alignment(wrap_text=True, vertical='top')

    ws = wb.create_sheet(t['sheet'])
    ws.sheet_view.showGridLines = False
    widths = [14, 22, 32, 12, 12, 34, 24, 16, 14, 34]
    ws.cell(row=1, column=1, value=t['title']).font = Font(name=FONT, size=22)
    ws.row_dimensions[1].height = 34
    ws.cell(row=2, column=1, value=t['help'][1]).font = Font(name=FONT, size=9, color='6B6B6B')
    H = 4  # header row
    for i, (h, w) in enumerate(zip(t['cols'], widths), start=1):
        col = ws.cell(row=H, column=i).column_letter
        ws.column_dimensions[col].width = w
        c = ws.cell(row=H, column=i, value=h)
        c.font = Font(name=FONT, size=10, bold=True)
        c.alignment = Alignment(wrap_text=True, vertical='bottom')
        c.border = Border(top=thin, bottom=thin)
    ws.row_dimensions[H].height = 32
    ws.freeze_panes = 'A5'

    ex = t['example']
    sample = [date(2026, 12, 1), t['exampleCompany'], ex[0], ex[1], ex[2], ex[3], ex[4], ex[5], None, ex[6]]
    for r in range(H + 1, H + ROWS + 1):
        for ci in range(1, 11):
            c = ws.cell(row=r, column=ci)
            if r == H + 1 and sample[ci - 1] is not None:
                c.value = sample[ci - 1]
            c.font = Font(name=FONT, size=10, color='6B6B6B' if r == H + 1 else '000000')
            c.border = Border(bottom=hair)
            c.alignment = Alignment(vertical='top', wrap_text=ci in (6, 10))
        ws.cell(row=r, column=1).number_format = 'DD/MM/YYYY' if lang == 'es' else 'MM/DD/YYYY'
        f = ws.cell(row=r, column=9, value=f'=IF(A{r}="","",A{r}+7)')
        f.number_format = 'DD/MM/YYYY' if lang == 'es' else 'MM/DD/YYYY'

    status = DataValidation(type='list', formula1='"' + ','.join(t['status']) + '"', allow_blank=True)
    modes = DataValidation(type='list', formula1='"' + ','.join(t['modes']) + '"', allow_blank=True)
    ws.add_data_validation(status)
    ws.add_data_validation(modes)
    status.add(f'H{H + 1}:H{H + ROWS}')
    modes.add(f'E{H + 1}:E{H + ROWS}')

    ws.page_setup.orientation = 'landscape'
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = f'{H}:{H}'
    help_ws.page_setup.paperSize = help_ws.PAPERSIZE_LETTER
    wb.active = 1  # open on the tracker itself
    wb.properties.creator = 'Stephanie Zavala'
    wb.properties.title = t['title']

    out = os.path.join(ROOT, 'assets', 'empleo', d['dir'], t['file'] + '.xlsx')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    wb.save(out)
    print('wrote', d['dir'] + '/' + t['file'] + '.xlsx')
