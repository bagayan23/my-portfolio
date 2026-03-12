with open('pages/projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

files = [
    'student-data-management',
    'attendance-tracker',
    'inventory-dashboard',
    'grade-analysis',
    'budget-planning',
]
for name in files:
    content = content.replace(
        f'href="../files/{name}.pdf"',
        f'href="../files/{name}.xlsx"'
    )

with open('pages/projects.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done')
