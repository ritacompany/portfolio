# Builds two copies of the site, one per version, for filming only. Nothing here touches site/.
import os, re, shutil, sys
repo = '/home/user/portfolio'; S = sys.argv[1]
lock = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 31.8828 31.8828"><path fill="#65656E" d="M7.9707 29.2265C7.24006 29.2265 6.6148 28.9666 6.09493 28.4467C5.57506 27.9268 5.31469 27.3011 5.3138 26.5696V13.2851C5.3138 12.5544 5.57418 11.9292 6.09493 11.4093C6.61568 10.8895 7.24094 10.6291 7.9707 10.6282H9.29915V7.97129C9.29915 6.1336 9.947 4.56735 11.2427 3.27256C12.5384 1.97776 14.1046 1.32992 15.9414 1.32903C17.7782 1.32815 19.3449 1.97599 20.6415 3.27256C21.938 4.56913 22.5854 6.13537 22.5837 7.97129V10.6282H23.9121C24.6428 10.6282 25.2685 10.8886 25.7892 11.4093C26.31 11.9301 26.5699 12.5553 26.569 13.2851V26.5696C26.569 27.3002 26.3091 27.9259 25.7892 28.4467C25.2693 28.9674 24.6436 29.2274 23.9121 29.2265H7.9707ZM17.8185 21.8044C18.3384 21.2837 18.5983 20.658 18.5983 19.9273C18.5983 19.1967 18.3384 18.5714 17.8185 18.0516C17.2986 17.5317 16.6729 17.2713 15.9414 17.2704C15.2099 17.2696 14.5846 17.5299 14.0656 18.0516C13.5467 18.5732 13.2863 19.1985 13.2845 19.9273C13.2827 20.6562 13.5431 21.2819 14.0656 21.8044C14.5882 22.327 15.2134 22.5869 15.9414 22.5842C16.6694 22.5816 17.2951 22.3217 17.8185 21.8044ZM11.9561 10.6282H19.9268V7.97129C19.9268 6.86424 19.5393 5.92326 18.7644 5.14833C17.9894 4.3734 17.0484 3.98594 15.9414 3.98594C14.8344 3.98594 13.8934 4.3734 13.1184 5.14833C12.3435 5.92326 11.9561 6.86424 11.9561 7.97129V10.6282Z"/></svg>'
for v in (1, 2):
    d = f'{S}/site-u{v}'
    if os.path.exists(d): shutil.rmtree(d)
    shutil.copytree(f'{repo}/site', d)
    a = f'{d}/assets/collection'
    for f in ('fw', 'ops', 'ds'): shutil.copy(f'{S}/figma/{f}@2x.webp', f'{a}/{f}-v2@2x.webp')
    open(f'{a}/lock-filled.svg', 'w').write(lock)
    open(f'{a}/lock-cursor.svg', 'w').write(lock.replace('#65656E', '#000'))
    shutil.copy(f'{S}/v2/collection-v2.css', f'{d}/css/collection-v2.css')
    frame = '6486:25332' if v == 1 else '6486:25986'
    def locked(name, img, nid):
        if v == 1:
            return (f'<li><div class="cv-card" data-figma-node="{nid}"><img src="/assets/collection/{img}-v2@2x.webp" alt="" width="427" height="508">'
                    f'<span class="cv-soon"><img src="/assets/collection/lock-filled.svg" alt="">Coming soon</span></div></li>')
        return (f'<li><div class="cv-card" data-figma-node="{nid}" data-cursor="button" data-cursor-label="{name}" data-cursor-icon="lock" data-cursor-tone="locked" aria-label="{name}, coming soon">'
                f'<img src="/assets/collection/{img}-v2@2x.webp" alt="" width="427" height="508"></div></li>')
    ops = '6486:27344' if v == 1 else '6486:26653'; ds = '6486:27351' if v == 1 else '6486:26660'; fw = '6486:25357' if v == 1 else '6486:26011'
    main = f'''<main class="collection{' v2' if v == 2 else ''}" data-figma-node="{frame}">
      <div class="cv-head">
        <h1 class="work-card__name">Mondai</h1>
        <span class="work-card__slashes" aria-hidden="true">//</span>
        <span class="work-card__kind">Case study collection</span>
        <span class="work-card__desc">Tech career navigator</span>
      </div>
      <ul class="cv-cards" aria-label="Case studies">
        <li><a class="cv-card" href="/mondai/framework/" data-figma-node="{fw}" data-cursor="button" data-cursor-label="Framework case study" data-cursor-icon="arrow"><img src="/assets/collection/fw-v2@2x.webp" alt="Framework case study: Mondai's weekly Action hub in a browser window over a glitch texture" width="427" height="508"></a></li>
        {locked('Operations case study', 'ops', ops)}
        {locked('Design system case study', 'ds', ds)}
      </ul>
    </main>'''
    p = f'{d}/mondai/index.html'; s = open(p).read()
    s = re.sub(r'<main class="collection".*?</main>', main, s, flags=re.S)
    s = s.replace('<link rel="stylesheet" href="/css/collection.css">', '<link rel="stylesheet" href="/css/home.css">\n  <link rel="stylesheet" href="/css/collection-v2.css">')
    s = s.replace('data-figma-node="6331:27875"', f'data-figma-node="{frame}"', 1)
    open(p, 'w').write(s)
    # The site cursor: an icon after the label (arrow or lock) and a darker locked tone
    p = f'{d}/js/site-cursor.js'; s = open(p).read()
    s = s.replace('if (next === state) return;\n    state = next;', 'if (next === state && el === cur) return;\n    state = next; cur = el;').replace('let root, shape', 'let cur = null, root, shape')
    s = s.replace('label.textContent = inkLabel.textContent = probe.textContent = text;',
      'const icon = el.getAttribute("data-cursor-icon"); const html = text.replace(/[<&]/g, "") + (icon ? `<i class="site-cursor__icon site-cursor__icon-${icon}"></i>` : "");\n      label.innerHTML = inkLabel.innerHTML = probe.innerHTML = html; root.dataset.tone = el.getAttribute("data-cursor-tone") || "";')
    open(p, 'w').write(s)
    p = f'{d}/css/components.css'; s = open(p).read()
    s += '''
/* Versions only: the button label can end with an icon, sized to the 16 px uppercase label */
.site-cursor__label, .site-cursor__probe { display: inline-flex; align-items: center; gap: 8px; }
.site-cursor__icon { display: block; flex: none; background: currentColor; }
.site-cursor__icon-arrow { width: 14px; height: 11.5px; -webkit-mask: url(/assets/collection/arrow.svg) center / contain no-repeat; mask: url(/assets/collection/arrow.svg) center / contain no-repeat; }
.site-cursor__icon-lock { width: 15px; height: 15px; margin-block: -2px; -webkit-mask: url(/assets/collection/lock-cursor.svg) center / contain no-repeat; mask: url(/assets/collection/lock-cursor.svg) center / contain no-repeat; }
/* A solid page colour inside the outline, so the label never collides with a busy screenshot behind it */
.site-cursor[data-state="pill"] .site-cursor__shape { background: var(--neutral-900); }
/* Locked: a darker grey button, Neutral/525 on the page colour (6.3 to 1), no white press */
.site-cursor[data-tone="locked"][data-state="pill"] .site-cursor__shape { color: var(--neutral-525); box-shadow: inset 0 0 0 3px var(--neutral-525), var(--cur-drop); }
.site-cursor[data-tone="locked"] .site-cursor__ink { display: none; }
.site-cursor[data-tone="locked"][data-state="pill"].is-pressed .site-cursor__shape { transform: translate(-50%, -50%); }
'''
    open(p, 'w').write(s)
    # Home: the Mondai card header on one line, "Tech career navigator" at the card's right edge
    p = f'{d}/css/home.css'; s = open(p).read()
    s += '\n@media (min-width: 1200px) { .work-card-mondai .work-card__desc { position: static; margin-left: auto; } }\n'
    open(p, 'w').write(s)
    print('built', d)
