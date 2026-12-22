import json, os
P='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/'
FONT='''@font-face{font-family:"Satoshi";src:url("/_blob/a7a05ede7089ef4927f19af1bd87070c") format("woff2");font-weight:500}
@font-face{font-family:"Satoshi";src:url("/_blob/173a78441da44ff5b5d28d24afe2ff98") format("woff2");font-weight:700}
body{margin:0}'''
SERIF='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&amp;display=swap">\n'
def board(name,title,h,css,body,serif=False):
    s=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Rebus {title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{SERIF if serif else ''}<style>
{FONT}
{css}
</style>
</helmet>
<div style="position: relative; width: 1440px; height: {h}px; overflow: hidden; background: #040405; color: #f2f1f8; font-family: Satoshi, sans-serif; text-transform: uppercase;">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
    open(P+name,'w').write(s)
T=["Systems thinker","Collaborative","Occasional idiot","Future-minded","Cat dad","Impact-driven","People-focused","Nuance-led","Intentional design","Verbal processor","Pattern finder"]
COL=lambda n: round(40+n*1400/12,2)
