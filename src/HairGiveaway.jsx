import { useState } from 'react';

/// ─── REPLACE THIS with your deployed Google Apps Script URL ───
const FORM_URL =
  'https://script.google.com/macros/s/AKfycbxxdV9HvBTgeFneUAS1pcZsBmsr40pEWRvaVP6OzLzBODh1XOCUUfXp6utSm3Lp8rxRIA/exec';

const QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=1C1009&bgcolor=FAF6F0&data=${encodeURIComponent(
  FORM_URL
)}`;

/*
 ┌─────────────────────────────────────────────────────────────┐
 │  PHOTO INSTRUCTIONS                                         │
 │  1. Convert your two .heic photos to .jpg or .png           │
 │  2. Drop them in your project's /public folder              │
 │  3. Replace the paths below with the actual filenames        │
 │     e.g.  "/photo1.jpg"  and  "/photo2.jpg"                 │
 │  4. Leave as null to show a dark placeholder                 │
 └─────────────────────────────────────────────────────────────┘
*/
const PHOTO_1 = null; // ← change to "/photo1.jpg"
const PHOTO_2 = null; // ← change to "/photo2.jpg"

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
    inset: 8px;
    border: 1px solid rgba(180,140,110,0.3);
    pointer-events: none;
    z-index: 10;
  }

  /* ── HEADER ── */
  .flyer-header {
    background: #1C1009;
    padding: 30px 44px 24px;
    position: relative;
    overflow: hidden;
  }
  .flyer-header::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 260px; height: 260px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,160,106,0.18) 0%, transparent 70%);
  }

  .stylist-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #C9A06A;
    margin-bottom: 2px;
    position: relative; z-index: 2;
  }
  .stylist-specialty {
    font-size: 8.5px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: rgba(201,160,106,0.4);
    margin-bottom: 12px;
    position: relative; z-index: 2;
  }
  .flyer-headline {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px;
    font-weight: 300;
    line-height: 0.95;
    color: #FAF6F0;
    font-style: italic;
    position: relative; z-index: 2;
  }
  .flyer-headline span {
    color: #C9A06A;
    font-style: normal;
    font-weight: 600;
    display: block;
  }
  .flyer-subhead {
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(250,246,240,0.35);
    margin-top: 10px;
    position: relative; z-index: 2;
  }

  /* ── PHOTO STRIP ── */
  .photo-strip {
    display: flex;
    height: 150px;
    position: relative;
    overflow: hidden;
  }
  .photo-strip::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(28,16,9,0.2) 0%,
      transparent 25%,
      transparent 75%,
      rgba(250,246,240,0.1) 100%
    );
    pointer-events: none;
    z-index: 2;
  }
  .photo-slot {
    flex: 1;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #2a1f14 0%, #1C1009 100%);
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
    gap: 6px;
  }
  .photo-placeholder-icon {
    width: 32px; height: 32px;
    border: 1.5px solid rgba(201,160,106,0.25);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: rgba(201,160,106,0.3);
    font-size: 14px;
  }
  .photo-placeholder-text {
    font-size: 8px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(201,160,106,0.25);
  }
  .photo-gold-bar {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #C9A06A, transparent);
    z-index: 3;
  }

  /* ── BODY ── */
  .flyer-body { padding: 20px 44px 14px; }

  .divider {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .divider-line {
    flex: 1; height: 1px;
    background: linear-gradient(90deg, transparent, #C9A06A, transparent);
  }
  .divider-dot { width: 4px; height: 4px; border-radius: 50%; background: #C9A06A; }

  .prize-row {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }
  .prize-card {
    flex: 1;
    background: #1C1009;
    padding: 16px 18px;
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
    top: 10px; right: 12px;
    font-size: 13px;
    color: rgba(201,160,106,0.2);
  }
  .prize-label {
    font-size: 7.5px; letter-spacing: 3px;
    text-transform: uppercase; color: #C9A06A;
    margin-bottom: 6px;
  }
  .prize-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600;
    color: #FAF6F0; line-height: 1.15;
  }
  .prize-sub {
    font-size: 9px; color: rgba(250,246,240,0.4);
    margin-top: 5px; letter-spacing: 0.4px; line-height: 1.4;
  }

  .everyone-label {
    font-size: 7.5px; letter-spacing: 3px;
    text-transform: uppercase; color: #8a7a6a; margin-bottom: 6px;
  }
  .everyone-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 600;
    color: #FAF6F0; line-height: 1.15;
  }
  .everyone-sub {
    font-size: 9px; color: rgba(250,246,240,0.4);
    margin-top: 5px; letter-spacing: 0.4px;
  }

  .how-to { margin-bottom: 14px; }
  .how-to-title {
    font-size: 7.5px; letter-spacing: 3px;
    text-transform: uppercase; color: #8a7a6a; margin-bottom: 10px;
  }
  .steps { display: flex; gap: 12px; }
  .step {
    flex: 1;
    display: flex; align-items: flex-start; gap: 8px;
    font-size: 11px; color: #3a2a1a; line-height: 1.4;
  }
  .step-num {
    width: 17px; height: 17px; border-radius: 50%;
    background: #1C1009; color: #C9A06A;
    font-size: 9px; display: flex; align-items: center;
    justify-content: center; flex-shrink: 0;
    font-family: 'Cormorant Garamond', serif; font-weight: 600;
  }

  .divider-bottom { margin-top: 14px; margin-bottom: 0; }

  /* ── DRAWING DATE ── */
  .deadline-banner {
    margin: 4px 44px 16px;
    background: #C9A06A;
    border-radius: 3px;
    overflow: hidden;
    position: relative;
  }
  .deadline-banner::before {
    content: '★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★';
    display: block;
    font-size: 6px;
    color: rgba(28,16,9,0.15);
    letter-spacing: 3px;
    padding: 3px 14px 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .deadline-banner::after {
    content: '★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★';
    display: block;
    font-size: 6px;
    color: rgba(28,16,9,0.15);
    letter-spacing: 3px;
    padding: 0 14px 3px;
    overflow: hidden;
    white-space: nowrap;
  }
  .deadline-inner {
    padding: 6px 22px 8px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .deadline-left { flex: 1; }
  .deadline-enter-by {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px; font-weight: 600;
    letter-spacing: 1.5px;
    color: #1C1009;
    margin-bottom: 1px;
  }
  .deadline-value {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-style: italic;
    font-weight: 600; color: #1C1009;
    min-height: 28px; line-height: 1.1;
  }
  .deadline-value.empty {
    border-bottom: 2px solid rgba(28,16,9,0.25);
    min-width: 160px;
  }
  .deadline-right { text-align: center; flex-shrink: 0; }
  .deadline-dont-miss {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11px; font-style: italic;
    color: #1C1009; opacity: 0.6; line-height: 1.3;
  }
  .deadline-emoji { font-size: 18px; display: block; margin-bottom: 1px; }

  /* ── FOOTER ── */
  .flyer-footer {
    background: #1C1009;
    padding: 18px 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }
  .footer-left { flex: 1; }
  .footer-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-style: italic;
    font-weight: 400; color: #FAF6F0; margin-bottom: 2px;
  }
  .footer-location {
    font-size: 9.5px; color: rgba(250,246,240,0.35);
    letter-spacing: 0.6px; line-height: 1.5; margin-bottom: 4px;
  }
  .footer-ig { font-size: 10px; letter-spacing: 1.5px; color: #C9A06A; }

  .qr-block {
    display: flex; flex-direction: column;
    align-items: center; gap: 5px; flex-shrink: 0;
  }
  .qr-frame {
    padding: 5px; background: #FAF6F0;
    border-radius: 3px; display: flex;
    align-items: center; justify-content: center;
  }
  .qr-frame img { width: 86px; height: 86px; display: block; }
  .qr-label {
    font-size: 7px; letter-spacing: 2px;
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
  }
`;

export default function HairGiveaway() {
  const [drawingDate, setDrawingDate] = useState('');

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

            {/* Photo Strip */}
            <div className="photo-strip">
              <div className="photo-slot">
                {PHOTO_1 !== null ? (
                  <img src={PHOTO_1} alt="Hair by Alyssa Moore" />
                ) : (
                  <div className="photo-placeholder">
                    <div className="photo-placeholder-icon">✦</div>
                    <div className="photo-placeholder-text">Photo 1</div>
                  </div>
                )}
              </div>
              <div className="photo-slot">
                {PHOTO_2 !== null ? (
                  <img src={PHOTO_2} alt="Hair by Alyssa Moore" />
                ) : (
                  <div className="photo-placeholder">
                    <div className="photo-placeholder-icon">✦</div>
                    <div className="photo-placeholder-text">Photo 2</div>
                  </div>
                )}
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
        </div>
      </div>
    </>
  );
}
