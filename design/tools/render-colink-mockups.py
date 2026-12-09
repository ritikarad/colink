"""Render static, script-free CoPoint mockups for identity + frame screens.

Self-contained: tokens.css, Cabin 400/600 and the logo are inlined, so a file opens anywhere.
Values in data-wp-* attributes come from design/glossary/identity.yaml and design/flows/*.yaml.
"""
import base64, html, os, re

os.makedirs('design/mockups', exist_ok=True)
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
TOKENS = re.sub(r'/\*.*?\*/', '', open('src/shared/styles/tokens.css', encoding='utf-8').read(), flags=re.S)
F400 = b64('node_modules/@fontsource/cabin/files/cabin-latin-400-normal.woff2')
F600 = b64('node_modules/@fontsource/cabin/files/cabin-latin-600-normal.woff2')
LOGO = 'data:image/png;base64,' + b64('design/brand/copoint-logo.png')
MARK = 'data:image/png;base64,' + b64('design/brand/copoint-mark.png')

def module_css(path, prefix):
    """The built auth CSS module, class names prefixed: the mockup renders the shipped styles."""
    src = re.sub(r'/\*.*?\*/', '', open(path, encoding='utf-8').read(), flags=re.S)
    return re.sub(r'\.([a-zA-Z][a-zA-Z]*)', lambda m: f'.{prefix}{m.group(1)}', src)

AUTH_CSS = (module_css('src/contexts/identity/ui/components/auth-layout.module.css', 'a-')
            + module_css('src/contexts/identity/ui/components/solar-system.module.css', 's-'))
ORBITS = [  # mirrors src/contexts/identity/ui/components/solar-config.ts
    (440, 120, -34, [('NS', 0), ('SB', 1), ('RR', 0), ('US', 1)], [45]),
    (330, 75, -52, [('KT', 1), ('DB', 0), ('AK', 1)], [300]),
    (200, 42, -9, [('SZ', 0), ('VG', 1)], []),
]
e = html.escape

CSS = TOKENS + f"""
@font-face {{ font-family: Cabin; font-weight: 400; src: url(data:font/woff2;base64,{F400}) format('woff2'); }}
@font-face {{ font-family: Cabin; font-weight: 600; src: url(data:font/woff2;base64,{F600}) format('woff2'); }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: var(--cp-font-family); font-size: var(--cp-size-md);
  color: var(--cp-color-text-body); background: var(--cp-color-surface-muted); }}
.review {{ max-width: 1180px; margin: 0 auto; padding: var(--cp-space-6); }}
.review__head {{ display: flex; justify-content: space-between; align-items: baseline; gap: var(--cp-space-4);
  margin-bottom: var(--cp-space-4); }}
.review__title {{ font-size: var(--cp-size-lg); font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); margin: 0; }}
.review__meta {{ font-size: var(--cp-size-xs); color: var(--cp-color-text-muted); }}
.screen {{ background: var(--cp-color-ground); border: 1px solid var(--cp-color-border); border-radius: var(--cp-radius-lg);
  overflow: hidden; margin-bottom: var(--cp-space-6); }}
h1 {{ font-size: var(--cp-size-xl); font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); margin: 0 0 var(--cp-space-1); }}
h2 {{ font-size: var(--cp-size-lg); font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); margin: 0; }}
p {{ margin: 0; line-height: 1.5; }}
.muted {{ color: var(--cp-color-text-muted); }}
.small {{ font-size: var(--cp-size-sm); }}
/* auth layout: the shipped CSS modules, inlined */
""" + AUTH_CSS + f"""
.a-page {{ min-height: 640px; }}
.a-card .form {{ max-width: none; }}
.a-headline {{ color: inherit; }}
.form {{ max-width: 360px; width: 100%; display: flex; flex-direction: column; gap: var(--cp-space-4); }}
.field {{ display: flex; flex-direction: column; gap: var(--cp-space-1); }}
.field label {{ font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); font-size: var(--cp-size-sm); }}
.input {{ height: 40px; border: 1px solid var(--cp-color-border-strong); border-radius: var(--cp-radius-md);
  padding: 0 var(--cp-space-3); font: inherit; color: var(--cp-color-text); background: var(--cp-color-ground); width: 100%; }}
.input--error {{ border-color: var(--cp-color-critical); }}
.hint {{ font-size: var(--cp-size-xs); color: var(--cp-color-text-muted); }}
.error {{ font-size: var(--cp-size-sm); color: var(--cp-color-critical); }}
.btn {{ height: 40px; border-radius: var(--cp-radius-md); font: inherit; font-weight: var(--cp-font-weight-strong);
  padding: 0 var(--cp-space-4); border: 1px solid transparent; cursor: pointer; }}
.btn--primary {{ background: var(--cp-color-accent); color: var(--cp-color-on-accent); width: 100%; }}
.btn--secondary {{ background: var(--cp-color-ground); color: var(--cp-color-text); border-color: var(--cp-color-border-strong); }}
.btn--danger {{ background: var(--cp-color-ground); color: var(--cp-color-critical); border-color: var(--cp-color-critical); }}
.link {{ color: var(--cp-color-accent); text-decoration: underline; font-weight: var(--cp-font-weight-strong); }}
.notice {{ background: var(--cp-color-highlight); border-radius: var(--cp-radius-md); padding: var(--cp-space-3); color: var(--cp-color-text); }}
/* app frame 2a A */
.app {{ display: grid; grid-template-columns: 240px 1fr; min-height: 620px; }}
.rail {{ border-right: 1px solid var(--cp-color-border); padding: var(--cp-space-4); display: flex; flex-direction: column; gap: var(--cp-space-4); }}
.rail__brand {{ display: flex; align-items: center; gap: var(--cp-space-2); }}
.rail__brand img {{ height: 32px; }}
.rail__brand span {{ font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); font-size: var(--cp-size-lg); }}
.nav {{ display: flex; flex-direction: column; gap: var(--cp-space-1); }}
.nav a {{ padding: var(--cp-space-2) var(--cp-space-3); border-radius: var(--cp-radius-md); color: var(--cp-color-text-body); text-decoration: none; }}
.nav a[aria-current] {{ background: var(--cp-color-highlight); color: var(--cp-color-accent); font-weight: var(--cp-font-weight-strong); }}
.nav a.later {{ color: var(--cp-color-text-muted); }}
.rail__foot {{ margin-top: auto; border-top: 1px solid var(--cp-color-border); padding-top: var(--cp-space-3); }}
.who {{ display: flex; gap: var(--cp-space-2); align-items: center; }}
.avatar {{ width: 32px; height: 32px; border-radius: 50%; background: var(--cp-color-highlight-strong); color: var(--cp-color-text);
  display: inline-flex; align-items: center; justify-content: center; font-weight: var(--cp-font-weight-strong); font-size: var(--cp-size-xs); }}
.avatar--lg {{ width: 64px; height: 64px; font-size: var(--cp-size-xl); }}
.menu {{ margin-top: var(--cp-space-2); border: 1px solid var(--cp-color-border); border-radius: var(--cp-radius-md); background: var(--cp-color-ground);
  box-shadow: var(--cp-elevation-raised); display: flex; flex-direction: column; }}
.menu a, .menu button {{ padding: var(--cp-space-2) var(--cp-space-3); text-align: left; font: inherit; color: var(--cp-color-text-body);
  background: none; border: 0; text-decoration: none; }}
.main {{ padding: var(--cp-space-6); display: flex; flex-direction: column; gap: var(--cp-space-4); }}
.row {{ display: grid; grid-template-columns: 1fr 1fr; gap: var(--cp-space-4); }}
.panel {{ border: 1px solid var(--cp-color-border); border-radius: var(--cp-radius-md); padding: var(--cp-space-4); background: var(--cp-color-ground); }}
.panel__head {{ display: flex; justify-content: space-between; align-items: baseline; margin-bottom: var(--cp-space-3); }}
.count {{ font-variant-numeric: tabular-nums; color: var(--cp-color-text-muted); font-size: var(--cp-size-sm); }}
.tag {{ font-size: var(--cp-size-xs); color: var(--cp-color-accent); background: var(--cp-color-highlight); border-radius: var(--cp-radius-sm);
  padding: 0 var(--cp-space-2); margin-left: var(--cp-space-2); font-weight: var(--cp-font-weight-strong); }}
.item {{ display: flex; justify-content: space-between; padding: var(--cp-space-2) 0; border-top: 1px solid var(--cp-color-border); }}
.item:first-of-type {{ border-top: 0; }}
.due {{ font-size: var(--cp-size-sm); color: var(--cp-color-text-muted); font-variant-numeric: tabular-nums; }}
.goal {{ background: var(--cp-color-surface-muted); }}
.goal q {{ color: var(--cp-color-text); font-size: var(--cp-size-lg); line-height: 1.5; }}
.welcome {{ border: 1px dashed var(--cp-color-border-strong); border-radius: var(--cp-radius-md); padding: var(--cp-space-8); text-align: left; }}
/* account 1b B */
.account {{ display: grid; grid-template-columns: 260px 1fr; gap: var(--cp-space-6); }}
.card {{ border: 1px solid var(--cp-color-border); border-radius: var(--cp-radius-md); padding: var(--cp-space-4);
  display: flex; flex-direction: column; gap: var(--cp-space-2); align-self: start; }}
.section {{ padding-bottom: var(--cp-space-4); border-bottom: 1px solid var(--cp-color-border); margin-bottom: var(--cp-space-4); }}
.section:last-child {{ border-bottom: 0; }}
dl {{ display: grid; grid-template-columns: 140px 1fr; gap: var(--cp-space-2) var(--cp-space-4); margin: var(--cp-space-3) 0 0; }}
dt {{ color: var(--cp-color-text-muted); }} dd {{ margin: 0; color: var(--cp-color-text); }}
.scrim {{ background: rgba(16, 42, 76, 0.32); padding: var(--cp-space-8); display: flex; justify-content: center; }}
.dialog {{ background: var(--cp-color-ground); border-radius: var(--cp-radius-lg); box-shadow: var(--cp-elevation-raised);
  padding: var(--cp-space-6); max-width: 460px; width: 100%; display: flex; flex-direction: column; gap: var(--cp-space-3); }}
.dialog__actions {{ display: flex; justify-content: flex-end; gap: var(--cp-space-2); margin-top: var(--cp-space-2); }}
.btn[disabled] {{ opacity: 0.5; cursor: not-allowed; }}
/* review notes (outside the screen) */
.notes {{ display: grid; grid-template-columns: 1fr 1fr; gap: var(--cp-space-4); margin-bottom: var(--cp-space-8); }}
.notes h3 {{ font-size: var(--cp-size-sm); font-weight: var(--cp-font-weight-strong); color: var(--cp-color-text); margin: 0 0 var(--cp-space-2); }}
.notes ul {{ margin: 0; padding-left: var(--cp-space-4); font-size: var(--cp-size-sm); line-height: 1.6; }}
.state-label {{ font-size: var(--cp-size-xs); color: var(--cp-color-text-muted); padding: var(--cp-space-2) var(--cp-space-4);
  background: var(--cp-color-surface-muted); border-bottom: 1px solid var(--cp-color-border); }}
/* annotation overlay: CSS only, reads the same data-wp-* attributes the gate reads */
.toggle {{ font-size: var(--cp-size-xs); color: var(--cp-color-text-muted); }}
#ann:checked ~ * [data-wp-cta] {{ outline: 2px dashed var(--cp-color-sky); outline-offset: 2px; }}
#ann:checked ~ * [data-wp-cta]::after {{ content: " ⟨" attr(data-wp-cta) " · " attr(data-wp-severity) " · " attr(data-wp-surface) "⟩";
  font-size: var(--cp-size-xs); font-weight: var(--cp-font-weight-regular); }}
#ann:checked ~ * [data-wp-field] {{ outline: 1px dotted var(--cp-color-sky); }}
@media (max-width: 768px) {{
  .app, .account, .row, .notes {{ grid-template-columns: 1fr; }}
  .rail {{ flex-direction: row; align-items: center; border-right: 0; border-bottom: 1px solid var(--cp-color-border); }}
  .rail .nav, .rail__foot {{ display: none; }}
}}
"""

CTA = {  # from design/glossary/identity.yaml + design/flows/identity.*.yaml
 'create':  ('account', 'cmd:identity.sign-up', 'recoverable', 'page'),
 'log-in':  ('account', 'cmd:identity.log-in', 'recoverable', 'page'),
 'log-out': ('account', 'cmd:identity.log-out', 'recoverable', 'inline'),
 'reset':   ('password', 'cmd:identity.request-password-reset', 'recoverable', 'page'),
 'save':    ('password', 'cmd:identity.reset-password', 'recoverable', 'page'),
 'resend':  ('verification link', 'cmd:identity.resend-verification', 'recoverable', 'inline'),
 'view':    ('account', 'nav:identity.account', 'recoverable', 'page'),
 'delete':  ('account', 'cmd:identity.delete-account', 'irreversible-high-value', 'dialog'),
}
def cta(verb, label, cls='btn btn--primary', tag='button', extra=''):
    obj, cmd, sev, surf = CTA[verb]
    attrs = (f'data-wp-object="{e(obj)}" data-wp-cta="{verb}" data-wp-command="{cmd}" '
             f'data-wp-severity="{sev}" data-wp-surface="{surf}"')
    if tag == 'a':
        return f'<a class="{cls}" href="#" {attrs}{extra}>{e(label)}</a>'
    return f'<button type="button" class="{cls}" {attrs}{extra}>{e(label)}</button>'

def field(label, name, rf, value='', hint='', error='', itype='text'):
    cls = 'input input--error' if error else 'input'
    out = (f'<div class="field" data-wp-field="{e(name)}" data-wp-reads-from="{rf}">'
           f'<label>{e(label)}</label><input class="{cls}" type="{itype}" value="{e(value)}" aria-invalid="{str(bool(error)).lower()}">')
    if hint: out += f'<span class="hint">{e(hint)}</span>'
    if error: out += f'<span class="error" role="alert">{e(error)}</span>'
    return out + '</div>'

def page(ctx, screen, title, body, notes):
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mockup · {ctx}.{screen} · CoLink</title>
<!-- Static mockup for approval (design constitution: no script, tokens only, synthetic fixtures).
     Built 2026-12-08 from design/screens/{ctx}.{screen}.yaml and its slices. -->
<style>{CSS}</style></head>
<body><div class="review">
<input type="checkbox" id="ann"> <label for="ann" class="toggle">Show design annotations</label>
<div class="review__head"><p class="review__title">{e(title)}</p>
<span class="review__meta">{ctx}.{screen} · proposed · synthetic data</span></div>
<div data-wp-screen="{ctx}.{screen}">
{body}
</div>
{notes}
</div></body></html>
"""

def notes_html(errors, empties, extra=''):
    li = lambda xs: ''.join(f'<li>{e(x)}</li>' for x in xs)
    return (f'<div class="notes"><div><h3>Error messages (inline, at the field)</h3><ul>{li(errors)}</ul></div>'
            f'<div><h3>Empty and edge states</h3><ul>{li(empties)}</ul>{extra}</div></div>')

def solar():
    rings = ''
    for d, t, dl, planets, moons in ORBITS:
        arms = ''.join(
            f'<div class="s-arm" style="--a:{360 / len(planets) * i}deg"><div class="s-body"><span class="s-upright">'
            f'<span class="s-planet{" s-soft" if soft else ""}">{ini}</span></span></div></div>'
            for i, (ini, soft) in enumerate(planets))
        arms += ''.join(
            f'<div class="s-arm" style="--a:{a}deg"><div class="s-body"><span class="s-upright"><span class="s-moon"></span></span></div></div>'
            for a in moons)
        rings += f'<div class="s-ring" style="--d:{d}px;--t:{t}s;--dl:{dl}s"><div class="s-trail"></div>{arms}</div>'
    return (f'<div class="s-system" aria-hidden="true">{rings}'
            f'<div class="s-sun"><img class="s-sunMark" src="{MARK}" alt=""></div></div>')

def hero():
    return ('<aside class="a-hero">' + solar()
            + '<h2 class="a-headline">Everyone in your orbit,<br>in one place.</h2>'
            '<p class="a-subline">Your notes stay yours — only you can see them.</p>'
            '<p class="a-footer">© 2026 CoPoint AI</p></aside>')

def auth(inner, state=''):
    lab = f'<div class="state-label">{e(state)}</div>' if state else ''
    card = (f'<div class="a-card"><div class="a-brandRow"><img class="a-brandMark" src="{MARK}" alt="CoPoint AI">'
            '<div><p class="a-product">CoLink</p><p class="a-company">CoPoint AI</p></div></div>'
            f'<div class="form">{inner}</div></div>')
    return f'<section class="screen">{lab}<div class="a-page">{hero()}<main class="a-main">{card}</main></div></section>'

EM = 'nisha@copointai.com'
FI = 'form-input'
# ---------- sign-up ----------
su_default = ('<div><h1>Create account</h1><p class="muted">Use your CoPoint email address.</p></div>'
  + field('Name', 'name', FI) + field('Email address', 'email address', FI)
  + field('Password', 'password', FI, hint='At least 12 characters.', itype='password')
  + cta('create', 'Create account')
  + '<p class="small">Have an account? <a class="link" href="#">Log in</a></p>')
su_error = ('<div><h1>Create account</h1><p class="muted">Use your CoPoint email address.</p></div>'
  + field('Name', 'name', FI, 'Nisha Rao') + field('Email address', 'email address', FI, 'nisha@gmail.com',
      error='This email address is not a CoPoint address. Use your CoPoint work email address.')
  + field('Password', 'password', FI, '••••••••••••', hint='At least 12 characters.', itype='password')
  + cta('create', 'Create account')
  + '<p class="small">Have an account? <a class="link" href="#">Log in</a></p>')
open('design/mockups/identity.sign-up.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'sign-up', 'Sign-up',
  auth(su_default, 'Default') + auth(su_error, 'Error: email address outside CoPoint'),
  notes_html(['This password is shorter than 12 characters. Add more characters.',
              'This password appears in a known data breach. Choose a different password.',
              'An account already uses this email address. Log in or reset your password.',
              'Too many attempts from this browser. Wait a minute, then try again.'],
             ['Logged-in visitor: "You are already logged in. View your CoLink home."',
              'Server failure: "CoLink could not create your account. Try again in a minute."',
              'Below 960 px wide the hero hides and only the card shows; below 820 px tall the solar system scales to 0.82.'])))

# ---------- verify-email ----------
ve = (f'<div><h1>Check your email</h1></div><p>We sent a verification link to <strong data-wp-field="email address" data-wp-reads-from="rm:identity.pending-verification">{EM}</strong>. Open it to finish creating your account.</p>'
  + cta('resend', 'Resend verification link', 'btn btn--secondary')
  + '<p class="small">Wrong address? <a class="link" href="#">Create account</a></p>')
ve_sent = ve.replace('<p class="small">Wrong', '<p class="notice small" role="status">Verification link sent.</p><p class="small">Wrong')
open('design/mockups/identity.verify-email.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'verify-email', 'Verify email',
  auth(ve, 'Default') + auth(ve_sent, 'After Resend verification link'),
  notes_html(['This verification link has expired. Resend the verification link.',
              'Too many verification links requested. Wait a minute, then resend.'],
             ['The only button is outlined, not navy: resending is a fallback, and the real next step is in the email.',
              'Server failure: "CoLink could not send the verification link. Try again in a minute."'])))

# ---------- log-in ----------
li_default = ('<div><h1>Log in</h1><p class="muted">Welcome back to CoLink.</p></div>'
  + field('Email address', 'email address', FI) + field('Password', 'password', FI, itype='password')
  + cta('reset', 'Forgot password?', 'link small', 'a')
  + cta('log-in', 'Log in')
  + '<p class="small">No account? <a class="link" href="#">Create account</a></p>')
li_unv = ('<div><h1>Log in</h1><p class="muted">Welcome back to CoLink.</p></div>'
  + field('Email address', 'email address', FI, EM) + field('Password', 'password', FI, '••••••••••••', itype='password')
  + '<p class="error" role="alert">This email address is not verified yet. Open the verification link or resend it.</p>'
  + cta('resend', 'Resend verification link', 'btn btn--secondary')
  + cta('log-in', 'Log in')
  + '<p class="small">No account? <a class="link" href="#">Create account</a></p>')
open('design/mockups/identity.log-in.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'log-in', 'Log in',
  auth(li_default, 'Default') + auth(li_unv, 'Error: email address not verified'),
  notes_html(['The email address or password is wrong. Check both, or reset your password.',
              'Too many attempts from this browser. Wait a minute, then try again.'],
             ['After Save password, this screen shows the toast "Password saved"; after Delete account, "Account deleted".',
              'Success goes to CoLink home, or back to the page that asked for log-in.'])))

# ---------- reset-password ----------
rp = ('<div><h1>Reset password</h1><p class="muted">We will email you a reset link.</p></div>'
  + field('Email address', 'email address', FI) + cta('reset', 'Reset password')
  + '<p class="small"><a class="link" href="#">Back to log in</a></p>')
rp_sent = ('<div><h1>Reset password</h1><p class="muted">We will email you a reset link.</p></div>'
  + f'<p class="notice" role="status">If an account uses {EM}, a reset link is on its way.</p>'
  + '<p class="small"><a class="link" href="#">Back to log in</a></p>')
open('design/mockups/identity.reset-password.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'reset-password', 'Reset password',
  auth(rp, 'Default') + auth(rp_sent, 'After Reset password (same message whether or not the account exists)'),
  notes_html(['This email address is not a CoPoint address. Use your CoPoint work email address.',
              'Too many reset links requested. Wait a minute, then try again.'],
             ['Logged-in visitors reach this from Account → Reset password; the email address is filled in.'])))

# ---------- new-password ----------
np_ = ('<div><h1>Choose a new password</h1><p class="muted">This logs you out everywhere else.</p></div>'
  + field('New password', 'password', FI, hint='At least 12 characters.', itype='password') + cta('save', 'Save password'))
np_exp = ('<div><h1>Choose a new password</h1><p class="muted">This logs you out everywhere else.</p></div>'
  + '<p class="error" role="alert">This reset link has expired. Request a new reset link.</p>'
  + '<p class="small"><a class="link" href="#">Reset password</a></p>')
open('design/mockups/identity.new-password.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'new-password', 'New password (from the reset link)',
  auth(np_, 'Default') + auth(np_exp, 'Error: reset link expired'),
  notes_html(['This password is shorter than 12 characters. Add more characters.',
              'This password appears in a known data breach. Choose a different password.'],
             ['Used link: "This reset link has already been used. Request a new reset link."',
              'Success: log-in screen with toast "Password saved".'])))

# ---------- app frame helpers ----------
def rail(phase1=False, menu=False, home=True):
    later = '' if phase1 else ''
    items = [("CoLink", home)] + ([] if phase1 else [('My Introduction', False), ('People', False), ('CoAsk', False), ('Orbit Map', False)])
    nav = ''.join(f'<a href="#"{" aria-current=\"page\"" if cur else ""}>{e(n)}</a>' for n, cur in items)
    m = ''
    if menu:
        m = ('<div class="menu" role="menu">' + cta('view', 'Account', 'menu-item', 'a')
             + cta('log-out', 'Log out', 'menu-item') + '</div>')
    return (f'<aside class="rail"><div class="rail__brand"><img src="{LOGO}" alt="CoPoint AI"><span>CoLink</span></div>'
            f'<nav class="nav" aria-label="Main">{nav}</nav>'
            f'<div class="rail__foot"><div class="who"><span class="avatar">NR</span><div>'
            f'<div style="color:var(--cp-color-text);font-weight:var(--cp-font-weight-strong)" data-wp-field="name" data-wp-reads-from="rm:identity.me">Nisha Rao</div>'
            f'<div class="small muted" data-wp-field="email address" data-wp-reads-from="rm:identity.me">{EM}</div></div></div>{m}</div></aside>')

home_target = ('<main class="main"><h1>Good morning, Nisha</h1><div class="row">'
  '<section class="panel"><div class="panel__head"><h2>Reminders</h2><span class="count">2</span></div>'
  '<div class="item"><span>Catch up with Shruti</span><span class="due">due today</span></div>'
  '<div class="item"><span>Send capstone notes to Samid</span><span class="due">due 12 Dec</span></div></section>'
  '<section class="panel"><div class="panel__head"><h2>To-dos</h2><span class="count">3</span></div>'
  '<div class="item"><span>Finish capstone spec</span><span class="due">due Fri</span></div>'
  '<div class="item"><span>Set up timesheet access</span><span class="due"></span></div>'
  '<div class="item"><span>Read the WayPoint handbook</span><span class="due"></span></div></section></div>'
  '<section class="panel"><div class="panel__head"><h2>Questions for people<span class="tag">Only you</span></h2><span class="count">4</span></div>'
  '<div class="item"><span>Arjun · How do we estimate CRs?</span></div>'
  '<div class="item"><span>Shruti · Who reviews capstone demos?</span></div></section>'
  '<section class="panel goal"><div class="panel__head"><h2>Vision for December</h2></div>'
  '<q>It\'s the end of my first month. I know who owns what on the WayPoint team, my capstone has gone through every phase, and I\'m contributing to a client project.</q></section>'
  '</main>')
home_p1 = ('<main class="main"><h1>Good morning, Nisha</h1><div class="welcome"><h2>Welcome to CoLink, Nisha</h2>'
  '<p class="muted" style="margin-top:var(--cp-space-2)">Your reminders, to-dos, questions for people and monthly vision will appear here.</p></div></main>')
open('design/mockups/frame.colink-home.html', 'w', encoding='utf-8', newline='\n').write(page('frame', 'colink-home', 'App frame + CoLink home',
  f'<section class="screen"><div class="state-label">Target (Phases 3–5 shipped) · account menu open</div><div class="app">{rail(menu=True)}{home_target}</div></section>'
  f'<section class="screen"><div class="state-label">Phase 1 (only CoLink in the rail; welcome first-use state)</div><div class="app">{rail(phase1=True)}{home_p1}</div></section>',
  notes_html(['Panel load failure: "CoLink could not load your home page. Refresh the page."'],
             ['No results: "Nothing is due today. New reminders and to-dos appear here when they are due."',
              'Selected rail item: navy text on pale sky. Rail entries appear as their phase ships.',
              'Phone (≤ 768 px): top bar with a menu button; panels stack in the same order.',
              'Phase 1 welcome has no action yet (open design debt until Edit introduction ships in Phase 2).'])))

# ---------- account ----------
acct = (f'<div class="app">{rail(home=False)}<main class="main"><h1>Account</h1><div class="account">'
  f'<div class="card"><span class="avatar avatar--lg">NR</span><h2 data-wp-field="name" data-wp-reads-from="rm:identity.me">Nisha Rao</h2>'
  f'<span class="muted small" data-wp-field="email address" data-wp-reads-from="rm:identity.me">{EM}</span></div>'
  '<div><section class="section"><h2>Details</h2><dl>'
  f'<dt>Email address</dt><dd>{EM}</dd>'
  '<dt>Joined</dt><dd data-wp-field="joined date" data-wp-reads-from="rm:identity.me" style="font-variant-numeric:tabular-nums">8 Dec 2026</dd>'
  '<dt>Password</dt><dd>' + cta('reset', 'Reset password', 'link', 'a') + '</dd></dl></section>'
  '<section class="section"><h2>Delete account</h2><p style="margin:var(--cp-space-2) 0 var(--cp-space-3)">Permanently deletes your notes, 1:1s, questions, reminders and visions. '
  'Your CoAsk posts stay, shown as "Former member".</p>' + cta('delete', 'Delete account', 'btn btn--danger') + '</section></div>'
  '</div></main></div>')
dialog = ('<div class="scrim"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t">'
  '<h2 id="dlg-t">Delete your account?</h2>'
  '<p>This permanently deletes your private notes, 1:1s, questions, reminders and visions.</p>'
  f'<p>Type <strong>{EM}</strong> to confirm.</p>'
  + field('Email address', 'email address', 'rm:identity.me', 'nisha@copoint') +
  '<div class="dialog__actions"><button type="button" class="btn btn--secondary">Cancel</button>'
  + cta('delete', 'Delete account', 'btn btn--danger', extra=' disabled') + '</div></div></div>')
open('design/mockups/identity.account.html', 'w', encoding='utf-8', newline='\n').write(page('identity', 'account', 'Account',
  f'<section class="screen"><div class="state-label">Default</div>{acct}</section>'
  f'<section class="screen"><div class="state-label">Delete account dialog (type-to-confirm; button enables when the text matches)</div>{dialog}</section>',
  notes_html(['The text does not match your email address. Type it exactly as shown.',
              'CoLink could not delete your account. Nothing was deleted; try again.'],
             ['Load failure: "CoLink could not load your account. Refresh the page."',
              'After deletion: log-in screen with toast "Account deleted".',
              'Phone (≤ 768 px): summary card stacks above the sections.'])))

# ---------- index ----------
links = [('frame.colink-home', 'App frame + CoLink home'), ('identity.sign-up', 'Sign-up'), ('identity.verify-email', 'Verify email'),
         ('identity.log-in', 'Log in'), ('identity.reset-password', 'Reset password'), ('identity.new-password', 'New password'),
         ('identity.account', 'Account')]
idx = ''.join(f'<div class="item"><a class="link" href="{k}.html">{e(t)}</a><span class="due">{k}</span></div>' for k, t in links)
open('design/mockups/index.html', 'w', encoding='utf-8', newline='\n').write(f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>CoLink mockups for approval</title><style>{CSS}</style></head>
<body><div class="review"><h1>CoLink — mockups for approval</h1>
<p class="muted" style="margin-bottom:var(--cp-space-4)">Identity screens and the app frame · proposed 2026-12-08 · synthetic data</p>
<section class="panel">{idx}</section></div></body></html>
""")
print('mockups written')
