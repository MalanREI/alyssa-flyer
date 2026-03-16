import { useState } from 'react';

/// ─── REPLACE THIS with your deployed Google Apps Script URL ───
const FORM_URL =
  'https://script.google.com/macros/s/AKfycbxxdV9HvBTgeFneUAS1pcZsBmsr40pEWRvaVP6OzLzBODh1XOCUUfXp6utSm3Lp8rxRIA/exec';

// QR code points to the entry form URL (update after deploy)
const QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=1C1009&bgcolor=FAF6F0&data=${encodeURIComponent(
  FORM_URL
)}`;

/*
 ┌─────────────────────────────────────────────────────────────┐
 │  PHOTO INSTRUCTIONS                                         │
 │  1. Convert your two .heic photos to .jpg or .png           │
 │  2. Drop them in your project's /public folder              │
 │  3. Replace the URLs below with the actual filenames         │
 │     e.g.  "/photo1.jpg"  and  "/photo2.jpg"                 │
 └─────────────────────────────────────────────────────────────┘
*/
const PHOTO_1 = '/photo1.jpg'; // ← paste path like "/photo1.jpg"
const PHOTO_2 = '/photo2.jpg'; // ← paste path like "/photo2.jpg"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #1a1a1a; }

  .app {
    min-height: 100vh;
    background: #1a1a1a;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    font-family: 'Jost', sans-serif;
  }

  .flyer {
    width: 620px;
    background: #FAF6F0;
    position: relative;
    overflow: hidden;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
  }

  .flyer-border {
    position: absolute;
    inset: 10px;
    border: 1px solid rgba(180,140,110,0.3);
    pointer-events: none;
    z-index: 10;
  }

  /* ── HEADER ── */
  .flyer-header {
    background: #1C1009;
    padding: 36px 48px 30px;
    position: relative;
    overflow: hidden;
  }
  .flyer-header::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 280px; height: 280px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,160,106,0.18) 0%, transparent 70%);
  }
  .flyer-header::after {
    content: '';
    position: absolute;
    bottom: -40px; left: -20px;
    width: 160px; height: 160px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,160,106,0.10) 0%, transparent 70%);
  }

  .header-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
  }
  .header-text { flex: 1; position: relative; z-index: 2; }
  .stylist-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 4.5px;
    text-transform: uppercase;
    color: #C9A06A;
    margin-bottom: 4px;
  }
  .stylist-specialty {
    font-size: 9px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: rgba(201,160,106,0.4);
    margin-bottom: 16px;
  }
  .flyer-headline {
    font-family: 'Cormorant Garamond', serif;
    font-size: 54px;
    font-weight: 300;
    line-height: 0.95;
    color: #FAF6F0;
    font-style: italic;
  }
  .flyer-headline span {
    color: #C9A06A;
    font-style: normal;
    font-weight: 600;
    display: block;
  }
  .flyer-subhead {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(250,246,240,0.35);
    margin-top: 14px;
  }

  /* ── PHOTO STRIP ── */
  .photo-strip {
    display: flex;
    height: 170px;
    gap: 0;
    position: relative;
    overflow: hidden;
  }
  .photo-strip::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(28,16,9,0.25) 0%,
      transparent 30%,
      transparent 70%,
      rgba(250,246,240,0.15) 100%
    );
    pointer-events: none;
    z-index: 2;
  }
  .photo-slot {
    flex: 1;
    position: relative;
    overflow: hidden;
  }
  .photo-slot + .photo-slot {
    border-left: 3px solid #C9A06A;
  }
  .photo-slot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .photo-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: linear-gradient(135deg, #2a1f14 0%, #1C1009 100%);
  }
  .photo-placeholder-icon {
    font-size: 28px;
    opacity: 0.3;
  }
  .photo-placeholder-text {
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(201,160,106,0.3);
  }
  .photo-gold-bar {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, #C9A06A, transparent);
    z-index: 3;
  }

  /* ── BODY ── */
  .flyer-body { padding: 24px 48px 16px; }

  .divider {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
  }
  .divider-line {
    flex: 1; height: 1px;
    background: linear-gradient(90deg, transparent, #C9A06A, transparent);
  }
  .divider-dot { width: 4px; height: 4px; border-radius: 50%; background: #C9A06A; }

  /* Prize cards side by side */
  .prize-row {
    display: flex;
    gap: 14px;
    margin-bottom: 18px;
  }

  .prize-card {
    flex: 1;
    background: #1C1009;
    padding: 20px 22px;
    border-radius: 2px;
    position: relative;
    overflow: hidden;
  }
  .prize-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; bottom: 0;
    width: 3px;
    background: #C9A06A;
  }
  .prize-card.grand::after {
    content: '✦';
    position: absolute;
    top: 12px; right: 14px;
    font-size: 14px;
    color: rgba(201,160,106,0.2);
  }
  .prize-label {
    font-size: 8px; letter-spacing: 3.5px;
    text-transform: uppercase; color: #C9A06A;
    margin-bottom: 8px;
  }
  .prize-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 600;
    color: #FAF6F0; line-height: 1.15;
  }
  .prize-sub {
    font-size: 10px; color: rgba(250,246,240,0.4);
    margin-top: 6px; letter-spacing: 0.5px; line-height: 1.5;
  }

  .everyone-label {
    font-size: 8px; letter-spacing: 3.5px;
    text-transform: uppercase; color: #8a7a6a; margin-bottom: 8px;
  }
  .everyone-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600;
    color: #FAF6F0; line-height: 1.15;
  }
  .everyone-sub {
    font-size: 10px; color: rgba(250,246,240,0.4);
    margin-top: 5px; letter-spacing: 0.5px;
  }

  .how-to { margin-bottom: 18px; }
  .how-to-title {
    font-size: 8px; letter-spacing: 3.5px;
    text-transform: uppercase; color: #8a7a6a; margin-bottom: 12px;
  }
  .steps { display: flex; gap: 14px; }
  .step {
    flex: 1;
    display: flex; align-items: flex-start; gap: 10px;
    font-size: 12px; color: #3a2a1a; line-height: 1.45;
  }
  .step-num {
    width: 19px; height: 19px; border-radius: 50%;
    background: #1C1009; color: #C9A06A;
    font-size: 9px; display: flex; align-items: center;
    justify-content: center; flex-shrink: 0;
    font-family: 'Cormorant Garamond', serif; font-weight: 600;
  }

  .divider-bottom {
    margin-top: 18px;
    margin-bottom: 0;
  }

  /* ── DRAWING DATE ── */
  .deadline-banner {
    margin: 4px 48px 20px;
    background: #C9A06A;
    border-radius: 3px;
    overflow: hidden;
    position: relative;
  }
  .deadline-banner::before {
    content: '★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★';
    display: block;
    font-size: 7px;
    color: rgba(28,16,9,0.15);
    letter-spacing: 3px;
    padding: 4px 14px 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .deadline-banner::after {
    content: '★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★';
    display: block;
    font-size: 7px;
    color: rgba(28,16,9,0.15);
    letter-spacing: 3px;
    padding: 0 14px 4px;
    overflow: hidden;
    white-space: nowrap;
  }
  .deadline-inner {
    padding: 8px 24px 10px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .deadline-left { flex: 1; }
  .deadline-enter-by {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600;
    letter-spacing: 1.5px;
    color: #1C1009;
    margin-bottom: 2px;
  }
  .deadline-value {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-style: italic;
    font-weight: 600; color: #1C1009;
    min-height: 32px; line-height: 1.1;
  }
  .deadline-value.empty {
    border-bottom: 2px solid rgba(28,16,9,0.25);
    min-width: 180px;
  }
  .deadline-right { text-align: center; flex-shrink: 0; }
  .deadline-dont-miss {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12px; font-style: italic;
    color: #1C1009; opacity: 0.65; line-height: 1.3;
  }
  .deadline-emoji { font-size: 22px; display: block; margin-bottom: 1px; }

  /* ── FOOTER ── */
  .flyer-footer {
    background: #1C1009;
    padding: 22px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .footer-left { flex: 1; }
  .footer-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-style: italic;
    font-weight: 400; color: #FAF6F0; margin-bottom: 3px;
  }
  .footer-location {
    font-size: 10px; color: rgba(250,246,240,0.35);
    letter-spacing: 0.8px; line-height: 1.6; margin-bottom: 5px;
  }
  .footer-ig { font-size: 11px; letter-spacing: 1.5px; color: #C9A06A; }

  .qr-block {
    display: flex; flex-direction: column;
    align-items: center; gap: 6px; flex-shrink: 0;
  }
  .qr-frame {
    padding: 6px; background: #FAF6F0;
    border-radius: 3px; display: flex;
    align-items: center; justify-content: center;
  }
  .qr-frame img { width: 96px; height: 96px; display: block; }
  .qr-label {
    font-size: 8px; letter-spacing: 2px;
    text-transform: uppercase; color: rgba(201,160,106,0.5);
    text-align: center;
  }

  /* ── PRINT ── */
  @media print {
    @page { size: letter portrait; margin: 0; }
    html, body {
      width: 8.5in;
      height: 11in;
      overflow: hidden;
    }
    body, .app {
      background: white !important;
      padding: 0 !important;
      margin: 0 !important;
      display: flex !important;
      align-items: flex-start !important;
      justify-content: center !important;
      min-height: unset !important;
    }
    .no-print { display: none !important; }
    .flyer {
      box-shadow: none !important;
      width: 100% !important;
      max-width: 8.5in !important;
      max-height: 11in !important;
      overflow: hidden !important;
    }
    .photo-placeholder-text { color: rgba(201,160,106,0.5) !important; }
  }
`;

export default function HairGiveaway() {
  const [drawingDate, setDrawingDate] = useState('');

  const renderPhoto = (src, alt) => {
    if (src) {
      return <img src={src} alt={alt} />;
    }
    return (
      <div className="photo-placeholder">
        <div className="photo-placeholder-icon">📷</div>
        <div className="photo-placeholder-text">Add photo</div>
      </div>
    );
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* Controls – hidden at print */}
          <div
            className="no-print"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <p
              style={{
                color: 'rgba(250,246,240,0.35)',
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              Fill in the drawing date, then Ctrl / Cmd + P to print
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                background: '#2a2a2a',
                padding: '14px 22px',
                borderRadius: '4px',
              }}
            >
              <span
                style={{
                  color: '#C9A06A',
                  fontSize: '10px',
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                }}
              >
                Drawing Date →
              </span>
              <input
                type="text"
                placeholder="e.g. April 15, 2026"
                value={drawingDate}
                onChange={(e) => setDrawingDate(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #C9A06A',
                  color: '#FAF6F0',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '18px',
                  fontStyle: 'italic',
                  outline: 'none',
                  width: '220px',
                  paddingBottom: '2px',
                }}
              />
            </div>
          </div>

          {/* ── FLYER ── */}
          <div className="flyer">
            <div className="flyer-border" />

            {/* Header */}
            <div className="flyer-header">
              <div className="header-top">
                <div className="header-text">
                  <div className="stylist-name">Hair by Alyssa Moore</div>
                  <div className="stylist-specialty">
                    Blonding · Bridal · Extensions
                  </div>
                  <div className="flyer-headline">
                    You could
                    <span>Win It All.</span>
                  </div>
                  <div className="flyer-subhead">
                    A complimentary appointment — on me
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Strip */}
            <div className="photo-strip">
              <div className="photo-slot">
                {renderPhoto(PHOTO_1, 'Hair by Alyssa Moore — before & after')}
              </div>
              <div className="photo-slot">
                {renderPhoto(PHOTO_2, 'Hair by Alyssa Moore — styled look')}
              </div>
              <div className="photo-gold-bar" />
            </div>

            {/* Body */}
            <div className="flyer-body">
              <div className="divider">
                <div className="divider-line" />
                <div className="divider-dot" />
                <div className="divider-line" />
              </div>

              {/* Prize cards — side by side */}
              <div className="prize-row">
                <div className="prize-card grand">
                  <div className="prize-label">Grand Prize</div>
                  <div className="prize-title">
                    Free Color
                    <br />
                    &amp; Haircut
                  </div>
                  <div className="prize-sub">
                    One lucky winner — completely on the house
                  </div>
                </div>

                <div className="prize-card">
                  <div className="everyone-label">Everyone Who Enters</div>
                  <div className="everyone-title">
                    20% Off
                    <br />
                    First Booking
                  </div>
                  <div className="everyone-sub">
                    Just for entering — no strings attached
                  </div>
                </div>
              </div>

              <div className="how-to">
                <div className="how-to-title">How to Enter</div>
                <div className="steps">
                  <div className="step">
                    <div className="step-num">1</div>
                    <span>Scan the QR code below to open the entry form</span>
                  </div>
                  <div className="step">
                    <div className="step-num">2</div>
                    <span>Leave your name, phone &amp; email — that's it</span>
                  </div>
                  <div className="step">
                    <div className="step-num">3</div>
                    <span>Alyssa draws a winner &amp; reaches out personally</span>
                  </div>
                </div>
              </div>

              <div className="divider divider-bottom">
                <div className="divider-line" />
                <div className="divider-dot" />
                <div className="divider-line" />
              </div>
            </div>

            {/* Drawing date */}
            <div className="deadline-banner">
              <div className="deadline-inner">
                <div className="deadline-left">
                  <div className="deadline-enter-by">Drawing Date</div>
                  <div
                    className={`deadline-value${drawingDate ? '' : ' empty'}`}
                  >
                    {drawingDate || '\u00a0'}
                  </div>
                </div>
                <div className="deadline-right">
                  <span className="deadline-emoji">✂️</span>
                  <div className="deadline-dont-miss">
                    Don't miss
                    <br />
                    your chance!
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flyer-footer">
              <div className="footer-left">
                <div className="footer-name">Alyssa Moore</div>
                <div className="footer-location">
                  @ Lovelee Hair Company
                  <br />
                  115 S Washington St, Newberg
                </div>
                <div className="footer-ig">@hairbyalyssamoore</div>
              </div>

              <div className="qr-block">
                <div className="qr-frame">
                  <img src={QR_URL} alt="Scan to enter giveaway" />
                </div>
                <div className="qr-label">Scan to enter</div>
              </div>
            </div>
          </div>
          {/* end .flyer */}
        </div>
      </div>
    </>
  );
}
