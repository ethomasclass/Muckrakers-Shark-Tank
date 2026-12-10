import pathlib, sys
CSS = pathlib.Path(__file__).with_name('bundle.css').read_text()
FT = 'THE SEARCHLIGHT FUND &middot; GAME GUIDE'
N = 4
WL = 'repeating-linear-gradient(180deg,transparent 0,transparent 24px,#8a8a8a 24px,#8a8a8a 25px)'
PAGE_CSS = r"""
@page{size:letter;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact;font-family:Archivo,Arial,sans-serif;color:#111}
.sheet{width:8.5in;height:11in;padding:.45in .55in .4in;display:flex;flex-direction:column;overflow:hidden;page-break-after:always;position:relative}
.sheet:last-child{page-break-after:auto}
.grow{flex:1;display:flex;flex-direction:column;min-height:0}
.cp-hh .title{font-size:35px}
.cp-hh .sub{font-size:12.5px;letter-spacing:.24em}
.cp-eqbox p{font-size:14.5px}
.dir{background:#efefef;border-top:2px solid #111;padding:6px 11px;font-size:11.3px;line-height:1.4;margin-top:7px}
.dir b{font-weight:800}
.dir ol{margin:2px 0 0;padding-left:18px}
.ftr{display:flex;justify-content:space-between;border-top:1px solid #bdbdbd;padding-top:5px;margin-top:8px;font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#555}
.ftr b{color:#111}
.cp-tab{font-size:12.5px;padding:4px 12px 3px;margin-top:10px}
.tests{display:grid;grid-template-columns:repeat(3,1fr);border:2.5px solid #111}
.tests div{padding:6px 10px 7px;font-size:15px;font-weight:900;line-height:1.2}
.tests div+div{border-left:1.5px solid #111}
.tests i{display:inline-block;width:1.05in;border-bottom:1.5px solid #111;vertical-align:-2px}
.tests small{display:block;font-size:10px;font-weight:600;color:#444;margin-top:3px;letter-spacing:0}
.terms{display:grid;grid-template-columns:1fr 1fr;gap:1px 18px;font-size:10.3px;line-height:1.3;padding:4px 0 0}
.terms b{font-weight:800}
.card{flex:1;display:grid;grid-template-columns:.42in 1fr 1.32in;border:2.5px solid #111;margin-top:8px;min-height:0}
.card .no{background:#111;color:#fff;font-weight:900;font-size:24px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:7px;gap:3px}
.card .no small{font-size:7.5px;letter-spacing:.14em;font-weight:800}
.card .mid{display:flex;flex-direction:column;min-width:0}
.card .who{display:flex;gap:14px;padding:5px 10px 4px;border-bottom:1.5px solid #111;font-size:11px;font-weight:800}
.card .who span{flex:1;border-bottom:1.5px solid #111;padding-bottom:1px}
.card .f3{flex:1;display:grid;grid-template-columns:repeat(3,1fr)}
.card .f3>div{padding:4px 8px 2px;display:flex;flex-direction:column}
.card .f3>div+div{border-left:1px solid #111}
.card .f3 b{font-size:9.5px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
.card .f3 em{font-size:9.5px;color:#444;font-style:italic;line-height:1.2}
.card .f3 .w{flex:1;background:""" + WL + r""";margin-top:2px}
.card .side{border-left:2.5px solid #111;display:flex;flex-direction:column;padding:5px 8px 7px;gap:4px}
.card .side .h{font-size:9px;font-weight:900;letter-spacing:.14em;text-transform:uppercase}
.chk{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700}
.chk i{width:19px;height:19px;border:1.5px solid #111;border-radius:50%;flex-shrink:0}
.inv{margin-top:auto;border:2px solid #111;padding:3px 6px;font-size:9px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
.inv div{font-size:19px;font-weight:900;letter-spacing:0;margin-top:1px}
.mark{font-size:9.5px;color:#444;line-height:1.25}
table.m{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:6px}
table.m th{background:#111;color:#fff;font-size:9.8px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;padding:5px 7px;text-align:left;border:1.5px solid #111;line-height:1.2}
table.m th small{display:block;letter-spacing:0;text-transform:none;font-weight:700;font-size:9.5px}
table.m td{border:1.5px solid #111;height:.42in;padding:3px 7px;font-size:13px;font-weight:800;vertical-align:middle}
table.m td.g{background:#e6e6e6}
.cp-lq .t{font-size:12.6px}
.cp-lq{padding-top:6px}
.bank{border:1.5px dashed #111;padding:5px 10px;font-size:11px;font-weight:700;margin-top:6px;text-align:center;letter-spacing:.02em}
.bank b{font-weight:900;letter-spacing:.14em;margin-right:8px}
.cp-think{margin-top:8px}
.cp-think p{font-size:12px}
.circ{display:flex;gap:16px;align-items:center;font-size:12px;font-weight:800;margin:7px 0 2px}
.circ span{border:1.5px solid #111;border-radius:999px;padding:2px 10px;font-weight:700}
"""
TC = '''<div class="cp-tc" style="position:absolute;right:0;top:8px"><svg viewBox="0 0 100 100" role="img" aria-label="Teacher credit"><defs><path id="tcArc" d="M 14,50 A 36,36 0 0 1 86,50"/></defs><circle cx="50" cy="50" r="47.5" fill="none" stroke="#111" stroke-width="3.6"/><text font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="10" letter-spacing="1.1" fill="#555"><textPath href="#tcArc" startOffset="50%" text-anchor="middle">TEACHER CREDIT</textPath></text></svg></div>'''
def header(title, sub, credit=True):
    return f'''<div class="cp-topbar"></div><div class="cp-hh" style="padding-right:{'100px' if credit else '0'}"><div><div class="kick">Progressivism &middot; The Muckrakers</div><div class="title">{title}</div><div><span class="sub">{sub}</span></div></div>{TC if credit else ''}</div>'''
NAME = '<div class="cp-name"><span>Name</span><span style="flex:.35">Period</span></div>'
def ftr(n, turn=False):
    return f'<div class="ftr"><span><b>{FT}</b></span><span>Page {n} of {N}{" &middot; Turn over" if turn else ""}</span></div>'

def card(n):
    return f'''<div class="card"><div class="no"><small>PITCH</small>{n}</div><div class="mid">
<div class="who"><span>Writer:</span><span>Their story:</span></div>
<div class="f3"><div><b>The problem</b><em>Who is hurt, and how?</em><div class="w"></div></div>
<div><b>The evidence</b><em>What proof did they show?</em><div class="w"></div></div>
<div><b>The fix</b><em>What change do they want?</em><div class="w"></div></div></div></div>
<div class="side"><div class="h">The three tests</div><div class="mark">Mark each: &#10003; yes, &#10007; no, ~ not sure</div>
<div class="chk"><i></i>Is it true?</div><div class="chk"><i></i>Does it matter?</div><div class="chk"><i></i>Is there a fix?</div>
<div class="inv">I invest<div>$</div></div></div></div>'''

TERMS = [
 ('Muckraker','a reporter who exposes corruption and injustice. Theodore Roosevelt used the name in 1906.'),
 ('Progressive Era','about 1890 to 1920, when reformers used government to fix problems of industry and cities.'),
 ('Yellow journalism','sensational stories with big headlines and thin facts, written to sell papers.'),
 ('Trust, or monopoly','one company, or a group of companies, controlling a whole industry.'),
 ('Tenement','a crowded, unsafe city apartment building.'),
 ('Political machine','a party group that trades favors and jobs for votes, often through corruption.'),
]

page1 = f'''<div class="sheet">{header('The Searchlight Fund','GAME GUIDE')}{NAME}
<div class="cp-eqbox"><span class="tag">Essential<br>Question</span><p>How did muckrakers use evidence to push America toward reform?</p></div>
<div class="dir"><b>Directions:</b> It is 1906. You are the board of <i>The Searchlight</i>, a New York magazine, with <b>$1,000</b> to spend. Six writers will pitch the story they want you to fund.
<ol><li>Fill in the three tests during the briefing.</li><li>Fill in ONE card for each pitch while you watch.</li><li>Decide what to invest after each pitch. It is final. Spend all $1,000.</li></ol></div>
<div class="cp-tab">The Briefing &middot; The Publisher&rsquo;s Three Tests</div>
<div class="tests"><div>1. Is it <i></i>?<small>What counts as proof?</small></div><div>2. Does it <i></i>?<small>Who is hurt, and how many?</small></div><div>3. Is there a <i></i>?<small>What law or change could the story win?</small></div></div>
<div class="cp-tab">Key Terms</div>
<div class="terms">{''.join(f'<div><b>{t}:</b> {d}</div>' for t,d in TERMS)}</div>
<div class="grow">{card(1)}{card(2)}</div>
{ftr(1, True)}</div>'''

page2 = f'''<div class="sheet">{NAME}<div class="grow" style="margin-top:-4px">{card(3)}{card(4)}{card(5)}{card(6)}
<div class="circ">Check your math: &nbsp;Pitch 1 + 2 + 3 + 4 + 5 + 6 = <span>$1,000</span></div></div>
{ftr(2)}</div>'''

rows = ''.join('<tr><td></td><td>$</td><td></td><td>$</td><td></td></tr>' for _ in range(6))
page3 = f'''<div class="sheet">{header('Where Are They Now?','AFTER THE GAME', credit=False)}{NAME}<div class="grow">
<div class="dir"><b>Directions:</b> The front page for each writer shows what the story really changed, and how much it made for every $1. <b>1.</b> Copy what you invested into column B. <b>2.</b> Write what it made per $1 in column C. <b>3.</b> Multiply: <b>B &times; C = D</b>. <b>4.</b> Add up column D.</div>
<table class="m"><tr><th style="width:1.45in">A &middot; Writer</th><th style="width:1.05in">B &middot; I invested</th><th style="width:.95in">C &middot; Made per $1</th><th style="width:1.15in">D &middot; Worth now<small>B &times; C</small></th><th>One thing their story changed</th></tr>{rows}
<tr><td style="text-align:right">TOTAL</td><td>$1,000</td><td class="g"></td><td>$</td><td class="g"></td></tr></table>
<div class="circ">My Story Fund: &nbsp; Circle ONE: <span>It grew</span><span>It shrank</span></div>
<div class="cp-tab">The Reveal &middot; Questions</div>
<div class="cp-box" style="flex:1;display:flex;flex-direction:column;padding-top:0">
<div class="cp-lq"><div class="n">1</div><div class="t">One pitcher was a <b>yellow journalist</b>, not a muckraker. Who was it? Which of the three tests did his story fail, and how could you tell?<div class="cp-wl" style="--h:52px"></div></div></div>
<div class="cp-lq"><div class="n">2</div><div class="t">Which story won its reform the <b>fastest</b>? Name the law or court case and the year.<div class="cp-wl" style="--h:52px"></div></div></div>
<div class="cp-lq" style="flex:1"><div class="n">3</div><div class="t" style="display:flex;flex-direction:column"><div>Which story took the <b>longest</b> to win its reform? Why do you think it took so long?</div><div class="cp-wl" style="flex:1;min-height:52px"></div></div></div>
</div></div>{ftr(3, True)}</div>'''

page4 = f'''<div class="sheet">{NAME}<div class="grow">
<div class="cp-tab" style="margin-top:2px">Think Like a Publisher</div>
<div class="cp-think"><span class="verb">Explain</span><div><p><b>Why did the best muckrakers use photographs, numbers, and records instead of only their opinions?</b> Use ONE writer as your example.</p><p class="start">Start with: The best muckrakers used...</p><div class="cp-wl" style="--h:78px"></div></div></div>
<div class="cp-think"><span class="verb">Describe</span><div><p><b>How is a muckraker different from a yellow journalist?</b> Give ONE difference in what they write and ONE difference in why they write it.</p><p class="start">Start with: A muckraker... but a yellow journalist...</p><div class="cp-wl" style="--h:78px"></div></div></div>
<div class="cp-think"><span class="verb">Explain</span><div><p><b>Look at your investments. Did the most convincing speaker always have the best story?</b> Name ONE pitch where your vote changed, or should have changed, after the questions.</p><p class="start">Start with: I learned that...</p><div class="cp-wl" style="--h:78px"></div></div></div>
<div class="cp-tab">Today</div>
<div class="cp-think"><span class="verb">Connect</span><div><p><b>Name a problem in America today. Who is exposing it, such as a reporter, a podcast, or a website? Does their work pass all three tests?</b></p><p class="start">Start with: One problem today is...</p><div class="cp-wl" style="--h:78px"></div></div></div>
<div class="cp-tab">Answer the Essential Question</div>
<div class="cp-eqbox" style="margin-top:6px"><span class="tag">Essential<br>Question</span><p>How did muckrakers use evidence to push America toward reform?</p></div>
<div class="bank"><b>USE TWO:</b> muckraker &middot; Progressive Era &middot; reform &middot; trust &middot; tenement &middot; political machine &middot; yellow journalism</div>
<div class="cp-wl" style="flex:1;margin-top:6px;min-height:78px"></div>
</div>{ftr(4)}</div>'''

out = f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>The Searchlight Fund Game Guide</title><style>{CSS}{PAGE_CSS}</style></head><body>{page1}{page2}{page3}{page4}</body></html>'
pathlib.Path(sys.argv[1]).write_text(out)
print('ok')
