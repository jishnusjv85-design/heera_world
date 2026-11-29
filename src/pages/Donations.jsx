import React, { useEffect, useRef, useState } from 'react'
import { Building2, Copy, Check, Download, X } from 'lucide-react'
import { DONATIONS } from '../data/site.js'

const upiId = 'MAB.037349037000035@AXISBANK'
const gpayNumber = '8921811355'
const gpayDisplay = '+91 89218 11355'
const qrImage = '/media/heera-upi-qr.png'
const qrFileName = 'heera-world-foundation-upi-qr.png'
const upiLink = 'upi://pay?pa=MAB.037349037000035@AXISBANK&pn=HEERA%20WORLD%20FOUNDATION'
  + '&mc=8398&mode=04&purpose=00&tn=Donation&cu=INR'
const btn = { display: 'inline-block', background: '#166534', color: '#fff', padding: '14px 24px', borderRadius: '8px', fontWeight: 700, textDecoration: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', margin: '8px 8px 8px 0' }

const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
const isIOS = /iPhone|iPad|iPod/i.test(ua)
  || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
// Instagram / Facebook / WhatsApp in-app browsers usually block downloads.
const isInApp = /Instagram|FBAN|FBAV|FB_IAB|Line\/|WhatsApp/i.test(ua)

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

function CopyRow({ label, value, display, buttonLabel, onCopied }) {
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
    <div className="pay-row">
      <div className="pay-row-text">
        <span className="pay-row-label">{label}</span>
        <span className="pay-row-value">{display || value}</span>
      </div>
      <button type="button" className="pay-btn" onClick={handle} aria-label={`${buttonLabel}: ${value}`}>
        {done ? <Check size={16} /> : <Copy size={16} />}
        {done ? 'Copied' : buttonLabel}
      </button>
    </div>
  )
}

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
    if (ok) showToast(`${label} copied. Open your UPI app and paste it.`)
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
        </div>
      </section>

      <section className="section-pad no-reveal" aria-labelledby="building-hope-title">
        <div className="container">
          <div className="bank-card">
            <div className="eyebrow"><span className="eyebrow-line" /> Building Hope</div>
            <h2 id="building-hope-title">A Home for Pathumma</h2>
            <p>Support this housing campaign with a contribution of your choice.</p>
            <p>Receiver: <strong>Heera World Foundation</strong></p>
            <a href={upiLink} style={{ ...btn, fontSize: '1.1rem', padding: '16px 32px' }}>
              Donate Now
            </a>

            <div className="pay-box">
              <CopyRow label="UPI ID" value={upiId} buttonLabel="Copy UPI ID" onCopied={onCopied} />
              <CopyRow label="Google Pay number" value={gpayNumber} display={gpayDisplay} buttonLabel="Copy GPay number" onCopied={onCopied} />
            </div>
            <p className="pay-hint">
              Copy the UPI ID or GPay number, open Google Pay, PhonePe, Paytm or any UPI app, paste it, check the name
              shows <strong>Heera World Foundation</strong>, enter any amount and pay.
            </p>

            <p style={{ marginTop: '24px' }}>Or scan this QR code with any UPI app. On your phone? Save it and use “Scan from gallery” in your UPI app.</p>
            <img src={qrImage} alt="Heera World Foundation UPI QR code" width="200" height="200" style={{ display: 'block', width: '200px', maxWidth: '100%', height: 'auto', margin: '8px 0', background: '#fff', borderRadius: '8px' }} />
            <button type="button" className="pay-btn pay-btn-lg" onClick={saveQr}>
              <Download size={18} /> Save QR code
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad no-reveal">
        <div className="container bank-grid">
          <div className="bank-card">
            <div className="eyebrow"><span className="eyebrow-line" /> Our Bank Details</div>
            <dl className="bank-list">
              {DONATIONS.bank.map((b) => (
                <div key={b.label} className="bank-row">
                  <dt>{b.label}</dt>
                  <dd>{b.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bank-visual">
            <img src={DONATIONS.image} alt="Heera World Foundation donation" loading="lazy" />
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
