svg_download = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"'
    ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'
    '<polyline points="7 10 12 15 17 10"/>'
    '<line x1="12" y1="15" x2="12" y2="3"/>'
    '</svg>'
)

svg_eye = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"'
    ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>'
    '<circle cx="12" cy="12" r="3"/>'
    '</svg>'
)

svg_code = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"'
    ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    '<polyline points="16 18 22 12 16 6"/>'
    '<polyline points="8 6 2 12 8 18"/>'
    '</svg>'
)

with open('pages/projects.html', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(
    '<span class="link-icon">\U0001f4e5</span>',
    f'<span class="link-icon">{svg_download}</span>'
)
content = content.replace(
    '<span class="link-icon">\U0001f441\ufe0f</span>',
    f'<span class="link-icon">{svg_eye}</span>'
)
content = content.replace(
    '<span class="link-icon"></span>',
    f'<span class="link-icon">{svg_code}</span>'
)

with open('pages/projects.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done — icons replaced.')
