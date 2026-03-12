with open('pages/projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace viewer modal (iframe -> scrollable div for SheetJS)
old_modal = '''<!-- PDF Viewer Modal -->
<div id="fileViewerModal" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.85);display:none;align-items:center;justify-content:center;">
    <div style="position:relative;width:90vw;max-width:1000px;height:88vh;background:#1a1a1a;border-radius:12px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.6);">
        <button onclick="closeFileViewer()" style="position:absolute;top:10px;right:14px;z-index:10;background:none;border:none;color:#fff;font-size:1.8rem;cursor:pointer;line-height:1;">&times;</button>
        <iframe id="fileViewerFrame" src="" style="width:100%;height:100%;border:none;"></iframe>
    </div>
</div>'''

new_modal = '''<!-- Excel Viewer Modal -->
<div id="fileViewerModal" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.88);align-items:center;justify-content:center;">
    <div style="position:relative;width:92vw;max-width:1100px;height:88vh;background:#1a1a2e;border-radius:14px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.7);display:flex;flex-direction:column;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:#ff6600;flex-shrink:0;">
            <span id="fileViewerTitle" style="color:#fff;font-weight:700;font-size:1rem;letter-spacing:0.03em;">Excel Preview</span>
            <button onclick="closeFileViewer()" style="background:none;border:none;color:#fff;font-size:1.6rem;cursor:pointer;line-height:1;padding:0 4px;">&times;</button>
        </div>
        <div id="fileViewerLoading" style="display:flex;align-items:center;justify-content:center;flex:1;color:#aaa;font-size:1rem;">Loading...</div>
        <div id="fileViewerContent" style="overflow:auto;flex:1;padding:16px;display:none;"></div>
    </div>
</div>'''

content = content.replace(old_modal, new_modal)

# 2. Switch all openFileViewer calls from .pdf to .xlsx
files = [
    'student-data-management',
    'attendance-tracker',
    'inventory-dashboard',
    'grade-analysis',
    'budget-planning',
]
for name in files:
    content = content.replace(
        f"openFileViewer('../files/{name}.pdf')",
        f"openFileViewer('../files/{name}.xlsx', '{name.replace('-', ' ').title()}')"
    )

with open('pages/projects.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done.')
