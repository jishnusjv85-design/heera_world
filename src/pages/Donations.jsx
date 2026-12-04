import React, { useEffect, useRef, useState } from 'react'
import { Building2, Copy, Check, Download, X, ShieldCheck, Landmark, QrCode, Receipt, MessageCircle } from 'lucide-react'
import { DONATIONS } from '../data/site.js'

const upiId = 'pos.5395978@indus'
const qrImage = '/media/heera-indusind-qr-code.png'
// Full IndusInd card (bank name, payee, UPI ID) is what donors save to their phone.
const qrCard = '/media/heera-indusind-upi-qr.png'
const qrFileName = 'heera-world-foundation-upi-qr.png'
const receiptLink = 'https://wa.me/919961902533?text=' + encodeURIComponent('Hi Heera World Foundation, I have made a donation. My transaction ID (UTR) is: ')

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

function CopyRow({ label, value, display, buttonLabel, onCopied, compact }) {
  const [done, setDone] = useState(false)
  const handle = async () => {
    const ok = await copyText(value)
    onCopied(ok, label)
    if (ok) {
      setDone(true)
      setTimeout(() => setDone(false), 2500)
    }
  }
  const button = (
    <button type="button" className={compact ? 'dn-copy' : 'pay-btn'} onClick={handle} aria-label={`${buttonLabel}: ${value}`} title={buttonLabel}>
      {done ? <Check size={16} /> : <Copy size={16} />}
      {!compact && (done ? 'Copied' : buttonLabel)}
    </button>
  )
  if (compact) return button
  return (
    <div className="pay-row">
      <div className="pay-row-text">
        <span className="pay-row-label">{label}</span>
        <span className="pay-row-value">{display || value}</span>
      </div>
      {button}
    </div>
  )
}


// Meta Pixel: only record a PageView when the donations route is mounted.
function trackDonationPageView() {
  if (!window.fbq) {
    const fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments)
      else fbq.queue.push(arguments)
    }
    window.fbq = fbq
    if (!window._fbq) window._fbq = fbq
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
  }
  if (!window.__heeraDonationPixelInitialized) {
    window.fbq('init', '1148123114295534')
    window.__heeraDonationPixelInitialized = true
  }
  window.fbq('trackSingle', '1148123114295534', 'PageView')
}

export default function Donations() {
  const pixelTracked = useRef(false)
  useEffect(() => {
    if (pixelTracked.current) return
    pixelTracked.current = true
    trackDonationPageView()
  }, [])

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
    a.href = qrCard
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
        const blob = await (await fetch(qrCard)).blob()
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
      <section className="page-hero dn-hero">
        <div className="container dn-hero-inner">
          <h1>Donations</h1>
          <p><strong>Support Our Cause</strong><span>Every contribution counts. Donate any amount to support our work. Thank you for giving.</span></p>
        </div>
      </section>

      <section className="section-pad no-reveal dn-section" aria-labelledby="building-hope-title">
        <div className="container">
          <div className="dn-intro">
            <div>
              <div className="eyebrow">Building Hope</div>
              <h2 id="building-hope-title">A Home for <em>Pathumma</em></h2>
              <p className="dn-lede">Pathumma needs a safe, permanent home of her own. Your contribution helps Heera World Foundation build it for her.</p>
            </div>
            <div>
              <p>
                Support this housing campaign with a contribution of your choice. Donations go directly to the
                IndusInd Bank account of <strong>Heera World Foundation</strong>, a registered non-profit company.
              </p>
              <ul className="dn-trust">
                <li><ShieldCheck size={16} /> Registered Section 8 non-profit</li>
                <li><Landmark size={16} /> Paid directly to our bank account</li>
                <li><Receipt size={16} /> Receipt available on request</li>
              </ul>
            </div>
          </div>

          <div className="dn-grid">
            <article className="dn-card" aria-labelledby="upi-title">
              <header className="dn-card-head">
                <span className="dn-icon"><QrCode size={20} /></span>
                <div>
                  <h3 id="upi-title">Pay by UPI</h3>
                  <p>Google Pay, PhonePe, Paytm, BHIM or any bank app</p>
                </div>
              </header>

              <div className="dn-qr">
                <img src={qrImage} alt="Heera World Foundation UPI QR code (pos.5395978@indus)" width="240" height="240" />
                <span>Scan with any UPI app</span>
              </div>

              <CopyRow label="UPI ID" value={upiId} buttonLabel="Copy UPI ID" onCopied={onCopied} />

              <ol className="dn-steps">
                <li><span>Scan the QR code, or copy the UPI ID and paste it in your UPI app.</span></li>
                <li><span>Check that the name shows <strong>Heera World Foundation</strong>.</span></li>
                <li><span>Enter any amount and complete the payment.</span></li>
              </ol>

              <button type="button" className="dn-btn-outline" onClick={saveQr}>
                <Download size={18} /> Save QR code
              </button>
              <p className="dn-note">On your phone? Save the QR and use “Scan from gallery” in your UPI app.</p>
            </article>

            <article className="dn-card dn-card-dark" aria-labelledby="bank-title">
              <header className="dn-card-head">
                <span className="dn-icon"><Landmark size={20} /></span>
                <div>
                  <h3 id="bank-title">Bank Transfer</h3>
                  <p>NEFT, IMPS or RTGS from any bank</p>
                </div>
              </header>

              <dl className="dn-bank">
                {DONATIONS.bank.map((b) => (
                  <div key={b.label} className="dn-bank-row">
                    <dt>{b.label}</dt>
                    <dd>
                      <span>{b.value}</span>
                      {b.copy && <CopyRow compact label={b.label} value={b.value} buttonLabel={`Copy ${b.label}`} onCopied={onCopied} />}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="dn-receipt">
                <MessageCircle size={20} />
                <p>
                  After donating, <a href={receiptLink} target="_blank" rel="noopener noreferrer">send us your transaction ID (UTR) on WhatsApp</a> and
                  we will share a receipt.
                </p>
              </div>
            </article>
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
            <img src={qrCard} alt="Heera World Foundation IndusInd Bank UPI QR code" />
            <button type="button" className="pay-btn" onClick={() => setViewer(false)}><X size={16} /> Close</button>
          </div>
        </div>
      )}

      <div className={`pay-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  )
}
