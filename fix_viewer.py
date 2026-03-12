import re

with open('pages/projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Map pdf filenames to their View File links
files = [
    'student-data-management',
    'attendance-tracker',
    'inventory-dashboard',
    'grade-analysis',
    'budget-planning',
]

eye_svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" '
           'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
           'stroke-linecap="round" stroke-linejoin="round">'
           '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>'
           '<circle cx="12" cy="12" r="3"/></svg>')

for name in files:
    old = (f'<a href="../files/{name}.pdf" class="project-link" target="_blank">\n'
           f'                        <span class="link-icon">{eye_svg}</span> View File\n'
           f'                    </a>')
    new = (f'<a href="#" class="project-link" onclick="openFileViewer(\'../files/{name}.pdf\'); return false;">\n'
           f'                        <span class="link-icon">{eye_svg}</span> View File\n'
           f'                    </a>')
    if old in content:
        content = content.replace(old, new)
        print(f'  patched: {name}')
    else:
        print(f'  WARNING not found: {name}')

# Add the PDF viewer modal before <!-- Project Modal -->
viewer_modal = '''
<!-- PDF Viewer Modal -->
<div id="fileViewerModal" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.85);display:none;align-items:center;justify-content:center;">
    <div style="position:relative;width:90vw;max-width:1000px;height:88vh;background:#1a1a1a;border-radius:12px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.6);">
        <button onclick="closeFileViewer()" style="position:absolute;top:10px;right:14px;z-index:10;background:none;border:none;color:#fff;font-size:1.8rem;cursor:pointer;line-height:1;">&times;</button>
        <iframe id="fileViewerFrame" src="" style="width:100%;height:100%;border:none;"></iframe>
    </div>
</div>

'''

content = content.replace('<!-- Project Modal -->', viewer_modal + '<!-- Project Modal -->')

with open('pages/projects.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done.')
