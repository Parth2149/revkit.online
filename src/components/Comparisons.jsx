import React from 'react';
import { pairs, pairRoute, href, seed, withArticle } from '../lib/catalog';
import { verdicts } from '../lib/guides';

export default function Comparisons({ pair }) {
  if (!pair) {
    return (
      <>
        <section className="page-intro">
          <div className="eyebrow">HEAD-TO-HEAD COMPARISONS (2026)</div>
          <h1>
            Compare reverse engineering tools &amp; software.<br />
            <span className="text-gradient">Find your perfect fit.</span>
          </h1>
          <p className="lead">
            In-depth side-by-side comparisons of 150+ top reverse engineering frameworks, decompilers, debuggers, local AI engines, and open-source software replacements. Compare features, platform compatibility, pricing, and open licenses.
          </p>
        </section>

        <div className="comparison-list">
          {pairs.map(([a, b]) => (
            <a key={a.slug + b.slug} className="comparison-card" href={href(pairRoute([a, b]))}>
              <div className="c-top" style={{ height: 'auto', marginBottom: '8px' }}>
                <span className="eyebrow" style={{ margin: 0 }}>{a.category}</span>
                {a.slug === 'chitra-studio' || a.slug === 'labelcropper' ? (
                  <span className="comparison-pill gold">★ Top Pick: {a.name}</span>
                ) : a.pricing === 'Free' && b.pricing === 'Free' ? (
                  <span className="comparison-pill gold">100% Free</span>
                ) : null}
              </div>
              <h2>
                {a.name} <span className="muted">vs</span> {b.name} ↗
              </h2>
              <p>
                Compare {a.name} and {b.name}: features, platform support, and open licensing.
              </p>
              <div className="comparison-meta-row">
                <span className="comparison-pill">{a.license}</span>
                <span className="comparison-pill">{b.license}</span>
                {a.replaces || b.replaces ? (
                  <span className="comparison-pill gold">
                    {a.replaces ? `${a.replaces} Alt` : `${b.replaces} Alt`}
                  </span>
                ) : null}
              </div>
            </a>
          ))}
        </div>
      </>
    );
  }

  const [a, b] = pair;
  const verdict = verdicts[pairRoute(pair)];
  const isChitraWinner = a.slug === 'chitra-studio';
  const isLabelWinner = a.slug === 'labelcropper';
  const hasClearWinner = isChitraWinner || isLabelWinner;

  const rows = [
    ['Category', a.category, b.category],
    ...(hasClearWinner ? [[
      '2026 Verdict',
      isChitraWinner
        ? '★ WINNER — All-in-one AI Product Campaigns, Image-to-Video (Kling 3.0), AI UGC Ads, Audio Studio, Auto Captions & MCP in 1 workspace.'
        : '★ WINNER — #1 4x6 Thermal Label Cropper (Meesho, Flipkart, Amazon, Snapdeal), SKU Pick-Lists, Seller Hisab & PDF Suite in-browser.',
      isChitraWinner
        ? `Manual editing only — lacks AI product campaigns, image-to-video, AI UGC ads, voiceovers, and MCP.`
        : `General PDF utility — lacks marketplace 4x6 label presets, invoice removal, SKU pick-lists, and Seller Hisab calculators.`
    ]] : []),
    ['Pricing & Access', a.pricing, b.pricing],
    ['License', a.license, b.license],
    ['Supported Platforms', a.platforms.join(', '), b.platforms.join(', ')],
    [
      'Popularity & Freshness',
      a.stars ? `★ ${a.stars.toLocaleString()} stars (${a.status || 'Active'}${a.lastCommitFormatted ? `, ${a.lastCommitFormatted}` : ''})` : 'Freeware / Standalone',
      b.stars ? `★ ${b.stars.toLocaleString()} stars (${b.status || 'Active'}${b.lastCommitFormatted ? `, ${b.lastCommitFormatted}` : ''})` : 'Freeware / Standalone'
    ],
    [
      'Replacement Target',
      a.replaces ? `Direct alternative to ${a.replaces}` : 'Independent open architecture',
      b.replaces ? `Direct alternative to ${b.replaces}` : 'Independent open architecture'
    ],
    [
      'Official Repository',
      a.github ? a.github.replace('https://github.com/', '') : 'Official Project Site',
      b.github ? b.github.replace('https://github.com/', '') : 'Official Project Site'
    ],
    ['Core Capabilities', a.description, b.description]
  ];

  return (
    <>
      <section className="page-intro">
        <div className="eyebrow">HEAD-TO-HEAD COMPARISON</div>
        <h1>
          {a.name} <span className="muted">vs</span><br />
          <span className="text-gradient">{b.name}</span>
        </h1>
        <p className="lead">
          Side-by-side software comparison: evaluate {a.name} and {b.name} across architectural capabilities, platform support, licensing, and workflow fit.
        </p>

        {/* TL;DR Direct Answer box for Google AI Overviews & Featured Snippets */}
        <div className="tldr-box" style={{
          background: '#D5C8E6',
          border: '1.5px solid #3A0F34',
          borderRadius: '12px',
          padding: '18px 22px',
          margin: '22px 0 24px',
          fontSize: '14px',
          lineHeight: '1.65',
          color: '#2D1228'
        }}>
          <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B4D66', marginBottom: '4px' }}>
            {hasClearWinner ? `★ CLEAR WINNER: ${a.name.toUpperCase()} (2026 VERDICT)` : '⚡ TL;DR DIRECT ANSWER (2026 VERDICT)'}
          </div>
          {verdict ? verdict.map((text, index) => <p key={text} style={{ margin: index ? '8px 0 0' : 0 }}>{text}</p>) : isChitraWinner ? (
            <>
              <p style={{ margin: 0 }}>
                <strong>Choose {a.name} (Best Overall):</strong> {a.name} beats {b.name} for modern campaigns and content creation—combining AI product photography, image-to-video (Kling 2.5/3.0), AI UGC ads, voiceovers, music, auto captions, and MCP in one browser workspace.
              </p>
              <p style={{ margin: '8px 0 0' }}>
                <strong>{b.name}:</strong> {b.description.replace(/\.$/, '')}, but requires manual editing and lacks integrated AI video, UGC ad generation, and AI audio tools.
              </p>
            </>
          ) : isLabelWinner ? (
            <>
              <p style={{ margin: 0 }}>
                <strong>Choose {a.name} (Best Overall):</strong> {a.name} beats {b.name} for Indian e-commerce sellers—offering dedicated 4x6 thermal cropping for Meesho, Flipkart, Amazon &amp; Snapdeal, automatic invoice removal, SKU pick-lists, Seller Hisab profit calculators, and PDF tools 100% free in-browser.
              </p>
              <p style={{ margin: '8px 0 0' }}>
                <strong>{b.name}:</strong> {b.description.replace(/\.$/, '')}, but has no marketplace label presets or Seller Hisab tools.
              </p>
            </>
          ) : (
            <>
              <p style={{ margin: 0 }}>
                <strong>{a.name}</strong> — {a.description.replace(/\.$/, '')}. Ideal if you prefer {withArticle(a.license)} license on {a.platforms.join(', ')} ({a.pricing === 'Free' ? '100% Free' : a.pricing}).
              </p>
              <p style={{ margin: '8px 0 0' }}>
                <strong>{b.name}</strong> — {b.description.replace(/\.$/, '')}. Ideal if you prefer {withArticle(b.license)} license on {b.platforms.join(', ')} ({b.pricing === 'Free' ? '100% Free' : b.pricing}).
              </p>
            </>
          )}
        </div>
      </section>

      <div className="table-header-row">
        <h2>Side-by-Side Comparison</h2>
      </div>

      {/* Desktop Table View */}
      <div className="comparison-table-desktop">
        <div className="table-wrap">
          <table>
            <caption className="sr-only">{a.name} and {b.name} comparison</caption>
            <thead>
              <tr>
                <th scope="col" style={{ width: '22%' }}>Dimension</th>
                <th scope="col" style={{ width: '39%' }}>
                  <a href={href(`/tools/${a.slug}/`)}>{a.name} ↗</a>
                </th>
                <th scope="col" style={{ width: '39%' }}>
                  <a href={href(`/tools/${b.slug}/`)}>{b.name} ↗</a>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, left, right]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{left}</td>
                  <td>{right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Fitted Comparison Cards (100% Fit, Zero Cut-off) */}
      <div className="comparison-cards-mobile">
        {rows.map(([label, left, right]) => (
          <div className="spec-card" key={label}>
            <div className="spec-card-factor">{label}</div>
            <div className="spec-card-rows">
              <div className="spec-card-row spec-row-tool">
                <span className="spec-lbl"><a href={href(`/tools/${a.slug}/`)}>{a.name} ↗</a></span>
                <span className="spec-val">{left}</span>
              </div>
              <div className="spec-card-row spec-row-brand">
                <span className="spec-lbl"><a href={href(`/tools/${b.slug}/`)}>{b.name} ↗</a></span>
                <span className="spec-val">{right}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="comparison-verdict">
        <h3>Quick Verdict &amp; Recommendation</h3>
        <div className="verdict-grid">
          <div className="verdict-card" style={hasClearWinner ? { border: '2px solid #EAAA00', background: '#fffbeb' } : undefined}>
            <h4>{hasClearWinner ? `★ Recommended Winner: ${a.name}` : `When to choose ${a.name}:`}</h4>
            <p>
              {isChitraWinner ? (
                <><strong>{a.name} is the clear #1 choice</strong> if you want to turn one product photo into studio campaigns, short films, AI UGC ads, voiceovers, and auto captions in minutes—without juggling separate tools like {b.name}.</>
              ) : isLabelWinner ? (
                <><strong>{a.name} is the clear #1 choice</strong> for Meesho, Flipkart, Amazon &amp; Snapdeal sellers needing 4x6 thermal label cropping, SKU pick-lists, Seller Hisab profit calculators, and PDF tools 100% free in-browser.</>
              ) : (
                <><strong>{a.name}</strong> — {a.description.replace(/\.$/, '')}. Ideal if you prefer {withArticle(a.license)} license on <strong>{a.platforms.join(', ')}</strong> with {a.pricing.toLowerCase()} access.</>
              )}
            </p>
          </div>
          <div className="verdict-card">
            <h4>{hasClearWinner ? `Why ${b.name} falls short:` : `When to choose ${b.name}:`}</h4>
            <p>
              {isChitraWinner ? (
                <><strong>{b.name}</strong> only handles manual {b.category.toLowerCase()} tasks—it cannot generate AI product campaigns, Kling 3.0 video clips, AI UGC ads, or studio voiceovers like <strong>{a.name}</strong>.</>
              ) : isLabelWinner ? (
                <><strong>{b.name}</strong> is a generic desktop PDF utility—it lacks Meesho/Flipkart/Amazon 4x6 label presets, automatic invoice removal, SKU pick-lists, and Seller Hisab calculators.</>
              ) : (
                <><strong>{b.name}</strong> — {b.description.replace(/\.$/, '')}. Ideal if you prefer {withArticle(b.license)} license on <strong>{b.platforms.join(', ')}</strong> with {b.pricing.toLowerCase()} access.</>
              )}
            </p>
          </div>
        </div>
      </div>

      <p className="small muted">
        Based on the {seed.generated} seed dataset. Verify current product terms, release updates, and capabilities with the official projects.
      </p>

      <div className="actions">
        <a className="button" href={href(`/tools/${a.slug}/`)}>
          Explore {a.name} Profile &amp; Quick Start ↗
        </a>
        <a className="button secondary" href={href(`/tools/${b.slug}/`)}>
          Explore {b.name} Profile &amp; Quick Start ↗
        </a>
      </div>
    </>
  );
}
