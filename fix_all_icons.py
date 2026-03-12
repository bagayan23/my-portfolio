def svg_inline(paths, w=16, h=16):
    """Inline SVG for icons within text/labels."""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
        f'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        f'stroke-linecap="round" stroke-linejoin="round" '
        f'style="vertical-align:middle;margin-right:0.35em">'
        f'{paths}</svg>'
    )

def svg_block(paths, w=32, h=32):
    """Standalone SVG for block/badge contexts."""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
        f'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        f'stroke-linecap="round" stroke-linejoin="round">'
        f'{paths}</svg>'
    )

P = {
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>',
    'eye':        '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    'target':     '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'briefcase':  '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'folder':     '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    'monitor':    '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    'globe':      '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    'bar-chart':  '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    'settings':   '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    'database':   '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    'trending-up':'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    'tool':       '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'award':      '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    'user':       '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'mail':       '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    'edit':       '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    'message':    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'send':       '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    'code':       '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    'map-pin':    '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
}

files_replacements = {
    'pages/about.html': [
        ('<span class="btn-icon">\U0001f4c4</span>',
         f'<span class="btn-icon">{svg_inline(P["file-text"])}</span>'),
        ('<span class="btn-icon">\U0001f441</span>',
         f'<span class="btn-icon">{svg_inline(P["eye"])}</span>'),
        ('\U0001f3af Career Goals & Interests',
         f'{svg_inline(P["target"], 18, 18)}Career Goals & Interests'),
        ('\U0001f4bc Data Management &amp; Encoding',
         f'{svg_inline(P["briefcase"])}Data Management &amp; Encoding'),
        ('\U0001f5c2\ufe0f File &amp; Records Organization',
         f'{svg_inline(P["folder"])}File &amp; Records Organization'),
        ('\U0001f4bb Software &amp; Hardware Applications',
         f'{svg_inline(P["monitor"])}Software &amp; Hardware Applications'),
        ('\U0001f310 Continuous Learning &amp; Growth',
         f'{svg_inline(P["globe"])}Continuous Learning &amp; Growth'),
    ],
    'pages/projects.html': [
        ('<span class="project-number">\U0001f4ca</span>',
         f'<span class="project-number">{svg_block(P["bar-chart"])}</span>'),
        ('<span class="project-number">\u2699\ufe0f</span>',
         f'<span class="project-number">{svg_block(P["settings"])}</span>'),
        ('<span class="project-number">\U0001f4be</span>',
         f'<span class="project-number">{svg_block(P["database"])}</span>'),
        ('<span class="project-number">\U0001f4c8</span>',
         f'<span class="project-number">{svg_block(P["trending-up"])}</span>'),
        ('<span class="project-number">\U0001f4dd</span>',
         f'<span class="project-number">{svg_block(P["file-text"])}</span>'),
        # View File: revert xlsx → pdf (opens in browser)
        ('href="../files/student-data-management.xlsx" class="project-link" target="_blank"',
         'href="../files/student-data-management.pdf" class="project-link" target="_blank"'),
        ('href="../files/attendance-tracker.xlsx" class="project-link" target="_blank"',
         'href="../files/attendance-tracker.pdf" class="project-link" target="_blank"'),
        ('href="../files/inventory-dashboard.xlsx" class="project-link" target="_blank"',
         'href="../files/inventory-dashboard.pdf" class="project-link" target="_blank"'),
        ('href="../files/grade-analysis.xlsx" class="project-link" target="_blank"',
         'href="../files/grade-analysis.pdf" class="project-link" target="_blank"'),
        ('href="../files/budget-planning.xlsx" class="project-link" target="_blank"',
         'href="../files/budget-planning.pdf" class="project-link" target="_blank"'),
    ],
    'pages/skills.html': [
        ('<h3>\U0001f4ca Data Encoding & Management</h3>',
         f'<h3>{svg_inline(P["bar-chart"], 18, 18)}Data Encoding & Management</h3>'),
        ('<h3>\U0001f4c1 File & Document Management</h3>',
         f'<h3>{svg_inline(P["folder"], 18, 18)}File & Document Management</h3>'),
        ('<h3>\U0001f4dd School Forms & Documentation</h3>',
         f'<h3>{svg_inline(P["file-text"], 18, 18)}School Forms & Documentation</h3>'),
        ('<h3>\U0001f4bb Programming & Development</h3>',
         f'<h3>{svg_inline(P["code"], 18, 18)}Programming & Development</h3>'),
        ('<h3>\U0001f527 Hardware & Technical Skills</h3>',
         f'<h3>{svg_inline(P["tool"], 18, 18)}Hardware & Technical Skills</h3>'),
        ('<div class="cert-icon">\U0001f3c6</div>',
         f'<div class="cert-icon">{svg_block(P["award"], 40, 40)}</div>'),
    ],
    'pages/contact.html': [
        ('<span class="label-icon">\U0001f464</span>',
         f'<span class="label-icon">{svg_inline(P["user"], 14, 14)}</span>'),
        ('<span class="label-icon">\u2709\ufe0f</span>',
         f'<span class="label-icon">{svg_inline(P["mail"], 14, 14)}</span>'),
        ('<span class="label-icon">\U0001f4dd</span>',
         f'<span class="label-icon">{svg_inline(P["edit"], 14, 14)}</span>'),
        ('<span class="label-icon">\U0001f4ac</span>',
         f'<span class="label-icon">{svg_inline(P["message"], 14, 14)}</span>'),
        ('<span class="btn-icon">\u2192</span>',
         f'<span class="btn-icon">{svg_inline(P["send"], 16, 16)}</span>'),
        ('\U0001f5fa\ufe0f Interactive Map Placeholder',
         f'{svg_inline(P["map-pin"], 16, 16)}Interactive Map Placeholder'),
    ],
}

for filepath, replacements in files_replacements.items():
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    count = 0
    for old, new in replacements:
        if old in content:
            content = content.replace(old, new)
            count += 1
        else:
            print(f'  WARNING: not found in {filepath}: {repr(old[:40])}')
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'  {filepath} — {count} replacements')

print('\nDone.')
