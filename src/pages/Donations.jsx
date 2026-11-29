import React, { useEffect, useRef, useState } from 'react'
import {
  Building2, Copy, Check, Download, X, Smartphone, QrCode, Landmark, ShieldCheck,
  BadgeCheck, FileText, CircleCheck, CircleDot, Circle, MessageCircle, ArrowDown, ChevronDown,
} from 'lucide-react'
import { DONATIONS, CAMPAIGN, CONTACT } from '../data/site.js'

const upiId = '8921811355@okbizaxis'
const gpayNumber = '8921811355'
const gpayDisplay = '+91 89218 11355'
const qrImage = '/media/heera-upi-qr.png'
const qrFileName = 'heera-world-foundation-upi-qr.png'
const upiLink = 'upi://pay?pa=8921811355@okbizaxis&pn=HEERA%20WORLD%20FOUNDATION'
  + '&mc=8398&mode=04&purpose=00&tn=Donation&cu=INR'
const receiptLink = `https://wa.me/${CAMPAIGN.whatsapp}?text=${encodeURIComponent(
  `Hi Heera World Foundation, I donated to "${CAMPAIGN.name}". My UPI transaction ID (UTR) is: `,
)}`

const COPYABLE_BANK = ['A/c No.', 'Ifsc Code']

const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
const isIOS = /iPhone|iPad|iPod/i.test(ua)
  || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
// Instagram / Facebook / WhatsApp in-app browsers usually block downloads.
const isInApp = /Instagram|FBAN|FBAV|FB_IAB|Line\/|WhatsApp/i.test(ua)

const inr = (n) => '₹' + Number(n).toLocaleString('en-IN')
const fmtDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

function legacyCopy(text) {
  const t = document.createElement('textarea')
  t.value = text
  t.setAttribute('readonly', '')
  t.style.position = 'fixed'
  t.style.top = '0'
  t.style.opacity = '0'
  document.body.appendChild(t)
  t.focus()
  t.select()
  try { t.setSelectionRange(0, 99) } catch (e) { /* ignore */ }
  let ok = false
  try { ok = document.execCommand('copy') } catch (e) { ok = false }
  document.body.removeChild(t)
  return ok
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return true } catch (e) { /* fall through */ }
  }
  return legacyCopy(text)
}

function CopyButton({ value, label, buttonLabel, onCopied, compact }) {
  const [done, setDone] = useState(false)
  const handle = async () => {
    const ok = await copyText(value)
    onCopied(ok, label)
    if (ok) {
      setDone(true)
      setTimeout(() => setDone(false), 2500)
    }
  }
  return (
    <button type="button" className={'pay-btn' + (compact ? ' pay-btn-sm' : '')} onClick={handle} aria-label={`${buttonLabel}: ${value}`}>
      {done ? <Check size={15} /> : <Copy size={15} />}
      {done ? 'Copied' : buttonLabel}
    </button>
  )
}

function CopyRow({ label, value, display, buttonLabel, onCopied }) {
  return (
    <div className="pay-row">
      <div className="pay-row-text">
        <span className="pay-row-label">{label}</span>
        <span className="pay-row-value">{display || value}</span>
      </div>
      <CopyButton value={value} label={label} buttonLabel={buttonLabel} onCopied={onCopied} />
    </div>
  )
}

function PhaseIcon({ status }) {
  if (status === 'done') return <CircleCheck size={22} />
  if (status === 'current') return <CircleDot size={22} />
  return <Circle size={22} />
}

const STATUS_LABEL = { done: 'Completed', current: 'In progress', upcoming: 'Upcoming' }

function ProjectTracker() {
  const { goal, raised, donors, updated, targetDate, phases } = CAMPAIGN
  const hasGoal = typeof goal === 'number' && goal > 0
  const hasRaised = typeof raised === 'number'
  const pct = hasGoal && hasRaised ? Math.min(100, Math.round((raised / goal) * 100)) : null
  const doneCount = phases.filter((p) => p.status === 'done').length
  const current = phases.find((p) => p.status === 'current')

  const metrics = [
    hasGoal && { label: 'Project goal', value: inr(goal) },
    hasRaised && { label: 'Raised so far', value: inr(raised) },
    hasGoal && hasRaised && { label: 'Still needed', value: inr(Math.max(0, goal - raised)) },
    typeof donors === 'number' && { label: 'Donors', value: donors.toLocaleString('en-IN') },
    { label: 'Current stage', value: current ? current.name : CAMPAIGN.status },
    { label: 'Milestones done', value: `${doneCount} of ${phases.length}` },
    targetDate && { label: 'Target completion', value: targetDate },
  ].filter(Boolean)

  return (
    <section className="section-pad dn-project no-reveal" id="project" aria-labelledby="building-hope-title">
      <div className="container">
        <div className="dn-project-head">
          <div>
            <div className="eyebrow">Building Hope · Live project</div>
            <h2 id="building-hope-title">{CAMPAIGN.name}</h2>
            <p className="dn-project-summary">{CAMPAIGN.summary}</p>
            <p className="dn-receiver">Receiver: <strong>{CAMPAIGN.receiver}</strong></p>
          </div>
          <div className="dn-status">
            <span className="dn-status-pill"><span className="dn-dot" aria-hidden="true" /> {CAMPAIGN.status}</span>
            {updated && <span className="dn-updated">Updated {fmtDate(updated)}</span>}
          </div>
        </div>

        {pct !== null && (
          <div className="dn-progress" aria-label={`${pct}% of the goal raised`}>
            <div className="dn-progress-top">
              <span><strong>{inr(raised)}</strong> raised of {inr(goal)}</span>
              <span className="dn-progress-pct">{pct}%</span>
            </div>
            <div className="dn-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <div className="dn-progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <dl className="dn-metrics">
          {metrics.map((m) => (
            <div key={m.label} className="dn-metric">
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="dn-timeline-wrap">
          <h3 className="dn-subhead">Project timeline</h3>
          <ol className="dn-timeline">
            {phases.map((p, i) => (
              <li key={p.name} className={`dn-phase is-${p.status}`}>
                <span className="dn-phase-icon"><PhaseIcon status={p.status} /></span>
                <div className="dn-phase-body">
                  <span className="dn-phase-step">Step {i + 1} · {STATUS_LABEL[p.status]}</span>
                  <strong>{p.name}</strong>
                  {p.note && <span className="dn-phase-note">{p.note}</span>}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="dn-project-cta">
          <a href={upiLink} className="btn btn-green">Donate Now</a>
          <a href="#give" className="text-link">See all ways to give <ArrowDown size={15} /></a>
        </div>
      </div>
    </section>
  )
}

const FAQ = [
  { q: 'Copy button didn\'t work?', a: <>Press and hold the UPI ID <b>{upiId}</b> to select and copy it, or type it into your UPI app.</> },
  { q: 'How do I pay with the saved QR code?', a: <>Open your UPI app, tap <b>Scan</b>, then the gallery/photo icon, and pick the saved QR image. Enter the amount and pay.</> },
  { q: 'Opened from Instagram and saving doesn\'t work?', a: <>Press and hold the QR image to save it, or take a screenshot. You can also tap <b>⋮</b> / <b>•••</b> (top right) → <b>Open in browser</b> and save from there.</> },
  { q: 'Payment failed or shows a limit error?', a: <>Some apps limit payments to new payees. Try a smaller amount or a different UPI app. If money was debited but the app shows failed, banks normally reverse it automatically. Please don't pay twice; contact us first.</> },
  { q: 'How do I get a receipt?', a: <>Your UPI app shows a transaction ID (UTR). Keep a screenshot and <a href={receiptLink} target="_blank" rel="noopener">send the UTR to us on WhatsApp</a>, or call {CONTACT.phones[0]}.</> },
]

export default function Donations() {
  const [toast, setToast] = useState('')
  const [viewer, setViewer] = useState(false)
  const timer = useRef()

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2800)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopied = (ok, label) => {
    if (ok) showToast(`${label} copied. Now paste it in your app.`)
    else showToast(`Press and hold the ${label} to copy it.`)
  }

  const downloadQr = () => {
    const a = document.createElement('a')
    a.href = qrImage
    a.download = qrFileName
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    showToast('QR code saved. Check your Downloads / Gallery.')
  }

  const saveQr = async () => {
    if (isInApp) { setViewer(true); return }
    if (isIOS) {
      // iPhone: share sheet offers "Save Image", which puts it in Photos.
      try {
        const blob = await (await fetch(qrImage)).blob()
        const file = new File([blob], qrFileName, { type: 'image/png' })
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Heera World Foundation UPI QR' })
          return
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return
      }
      setViewer(true)
      return
    }
    downloadQr()
  }

  return (
    <>
      <section className="page-hero compact">
        <div className="container">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Support Our Work</div>
          <h1>Donations</h1>
          <p>Your contribution brings food to a mother's table, care to her life, and hope for her tomorrow.</p>
          <ul className="dn-trust">
            <li><ShieldCheck size={16} /> Section 8 non-profit company</li>
            <li><BadgeCheck size={16} /> Registered under NGO Darpan</li>
            <li><FileText size={16} /> CIN U88100KL2023NPL081379</li>
          </ul>
        </div>
      </section>

      <ProjectTracker />

      <section className="section-pad dn-give no-reveal" id="give" aria-labelledby="give-title">
        <div className="container">
          <div className="dn-section-head">
            <div className="eyebrow">Ways to give</div>
            <h2 id="give-title">Choose how you'd like to <em>donate</em></h2>
            <p>Every option goes directly to Heera World Foundation's account. Give any amount, even a small gift helps.</p>
          </div>

          <div className="dn-give-grid">
            <article className="dn-card">
              <div className="dn-card-head"><span className="dn-card-icon"><Smartphone size={20} /></span><div><span className="dn-card-step">Option 1</span><h3>UPI / Google Pay</h3></div></div>
              <p className="dn-card-text">Works with Google Pay, PhonePe, Paytm, BHIM or any bank app.</p>
              <a href={upiLink} className="btn btn-green dn-block">Donate Now</a>
              <div className="pay-box">
                <CopyRow label="UPI ID" value={upiId} buttonLabel="Copy UPI ID" onCopied={onCopied} />
                <CopyRow label="Google Pay number" value={gpayNumber} display={gpayDisplay} buttonLabel="Copy GPay number" onCopied={onCopied} />
              </div>
              <p className="pay-hint">Paste in your UPI app, check the name shows <strong>Heera World Foundation</strong>, enter any amount and pay.</p>
            </article>

            <article className="dn-card">
              <div className="dn-card-head"><span className="dn-card-icon"><QrCode size={20} /></span><div><span className="dn-card-step">Option 2</span><h3>Scan QR code</h3></div></div>
              <p className="dn-card-text">Scan with any UPI app. On your phone? Save it and use “Scan from gallery”.</p>
              <div className="dn-qr">
                <img src={qrImage} alt="Heera World Foundation UPI QR code" width="220" height="220" />
              </div>
              <button type="button" className="pay-btn pay-btn-lg dn-block" onClick={saveQr}>
                <Download size={18} /> Save QR code
              </button>
            </article>

            <article className="dn-card">
              <div className="dn-card-head"><span className="dn-card-icon"><Landmark size={20} /></span><div><span className="dn-card-step">Option 3</span><h3>Bank transfer</h3></div></div>
              <p className="dn-card-text">Use NEFT / IMPS / RTGS from your bank app.</p>
              <dl className="dn-bank">
                {DONATIONS.bank.map((b) => (
                  <div key={b.label} className="dn-bank-row">
                    <dt>{b.label}</dt>
                    <dd>
                      <span>{b.value}</span>
                      {COPYABLE_BANK.includes(b.label) && (
                        <CopyButton value={b.value} label={b.label === 'Ifsc Code' ? 'IFSC code' : 'Account number'} buttonLabel="Copy" onCopied={onCopied} compact />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <div className="dn-after">
            <div className="dn-after-steps">
              <div className="eyebrow">After you donate</div>
              <h3>Get your receipt in three steps</h3>
              <ol className="dn-steps">
                <li><span>1</span><div><strong>Pay</strong> using any option above.</div></li>
                <li><span>2</span><div><strong>Note the transaction ID</strong> (UTR) shown in your UPI or bank app, or take a screenshot.</div></li>
                <li><span>3</span><div><strong>Send it to us on WhatsApp</strong> and we'll send your donation receipt.</div></li>
              </ol>
              <a href={receiptLink} target="_blank" rel="noopener" className="btn btn-green"><MessageCircle size={17} /> Send UTR on WhatsApp</a>
              <p className="dn-secure"><ShieldCheck size={15} /> You pay inside your own UPI or bank app. We never see your bank details.</p>
            </div>
            <div className="bank-visual">
              <img src={DONATIONS.image} alt="Heera World Foundation Google Pay poster" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad work no-reveal">
        <div className="container company-grid">
          <div className="company-intro">
            <div className="eyebrow"><span className="eyebrow-line" /> Company Information</div>
            <h2>Registered &amp; <em>Transparent</em></h2>
            <p>{DONATIONS.companyIntro}</p>
            <p>{DONATIONS.directors}</p>
            <p>{DONATIONS.cinInfo}</p>
            <p className="status-line">{DONATIONS.status}</p>
          </div>
          <div className="company-table-wrap">
            <h3><Building2 size={18} /> Basic Information</h3>
            <table className="company-table">
              <tbody>
                {DONATIONS.table.map((r) => (
                  <tr key={r.label}>
                    <th>{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad no-reveal" aria-labelledby="faq-title">
        <div className="container"><div className="dn-faq">
          <div className="dn-section-head">
            <div className="eyebrow">Help</div>
            <h2 id="faq-title">Having trouble <em>paying?</em></h2>
          </div>
          <div className="dn-faq-list">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q} <ChevronDown size={18} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div></div>
      </section>

      {viewer && (
        <div className="qr-viewer" role="dialog" aria-modal="true" aria-label="Save QR code" onClick={(e) => { if (e.target === e.currentTarget) setViewer(false) }}>
          <div className="qr-viewer-box">
            <p><strong>Press and hold the QR image</strong>, then choose “Save image” / “Add to Photos” / “Download image”.</p>
            <p lang="ml" className="pay-hint">QR ചിത്രത്തിൽ അമർത്തിപ്പിടിച്ച് “Save image” തിരഞ്ഞെടുക്കുക.</p>
            <img src={qrImage} alt="Heera World Foundation UPI QR code" />
            <button type="button" className="pay-btn" onClick={() => setViewer(false)}><X size={16} /> Close</button>
          </div>
        </div>
      )}

      <div className={`pay-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  )
}
