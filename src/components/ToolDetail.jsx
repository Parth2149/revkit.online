import React from 'react';
import {
  alternatives,
  href,
  seed,
  getTargetBrand,
  catRoles,
  platStr,
  pairs,
  pairRoute,
  toolSummary,
  getInstallCommands,
  alternativeHubs,
  starterStacks,
  slug,
  getToolFaqs
} from '../lib/catalog';
import ToolCard, { Badges } from './ToolCard';

export default function ToolDetail({ tool }) {
  const brand = getTargetBrand(tool);
  const platforms = platStr(tool);
  const catRole = catRoles[tool.category] || tool.category;
  const h1Title = tool.h1_title || (brand ? `${tool.name} — Free ${brand} Alternative` : `${tool.name} — ${catRole}`);
  const toolFaqs = getToolFaqs(tool);

  const similar = alternatives(tool);
  const factors = [
    ['What it does', item => item.description],
    ['Price', item => item.pricing],
    ['License', item => item.license],
    ['Platforms', item => item.platforms.join(', ')]
  ];
  const installCmds = getInstallCommands(tool);

  const brandSlug = brand ? slug(brand) : null;
  const hub = brandSlug && alternativeHubs[brandSlug] ? alternativeHubs[brandSlug] : null;
  const matchingStacks = starterStacks.filter(s => s.tools.some(t => t.slug === tool.slug));

  // Find related comparisons for internal linking
  const relatedComparisons = pairs.filter(p => p[0].slug === tool.slug || p[1].slug === tool.slug);

  return <>
    <section className="detail">
      <div>
        <div className="tool-title-row">
          <img className="tool-hero-logo" src={href(`/assets/tools/${tool.slug}.png?v=2`)} alt={`${tool.name} logo`} width="52" height="52" />
          <div>
            <div className="eyebrow">
              {tool.category}
              {tool.stars ? ` · ★ ${tool.stars.toLocaleString()} STARS` : ''}
              {tool.stars && tool.status ? ` · ${tool.status.toUpperCase()}` : ''}
              {tool.stars && tool.lastCommitFormatted ? ` · UPDATED ${tool.lastCommitFormatted.toUpperCase()}` : ''}
            </div>
            <h1>{h1Title}</h1>
          </div>
        </div>
        {tool.replaces && <div className="card-replaces detail-replaces">{tool.replaces}</div>}
        <p className="lead">{tool.description}</p>
        <Badges tool={tool}/>
        <div className="actions">
          {tool.url && <a className="button" href={tool.url} target="_blank" rel="noopener noreferrer">Official website ↗</a>}
          {tool.github && <a className="button secondary" href={tool.github} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>}
        </div>

        <div className="alt-highlight">
          <h2>What is {tool.name}?</h2>
          <p>{toolSummary(tool)}</p>
        </div>

        {/* Section 1: Intent-Driven Download & Package Manager Heading */}
        <div className="tool-section">
          <h2>Download &amp; Install {tool.name} ({platforms})</h2>
          <p className="section-intro">
            {tool.name} is available for <strong>{platforms}</strong> under the <strong>{tool.license}</strong> license. Use the project's own links:
          </p>

          {/* Quick Install Snippet - ONLY rendered if verified install command exists */}
          {installCmds && installCmds.length > 0 && (
            <div className="install-snippet-box" style={{
              background: '#2D1228',
              color: '#E8DFF2',
              borderRadius: '10px',
              padding: '14px 20px',
              margin: '16px 0',
              fontFamily: 'monospace',
              fontSize: '13.5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 2px 10px rgba(45,18,40,0.15)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto' }}>
                <span style={{ color: '#EAAA00', userSelect: 'none' }}>$</span>
                <code>{installCmds[0].cmd}</code>
              </div>
              <span style={{ fontSize: '11px', color: '#EAAA00', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', flexShrink: 0 }}>
                {installCmds[0].manager}
              </span>
            </div>
          )}

          <div className="download-cta-box">
            <div className="download-cta-details">
              <strong>{tool.name} ({tool.pricing})</strong>
              <span>License: {tool.license} · Platforms: {platforms}</span>
            </div>
            <div className="download-cta-actions">
              {tool.url && <a className="button" href={tool.url} target="_blank" rel="noopener noreferrer">Download Official ↗</a>}
              {tool.github && <a className="button secondary" href={tool.github} target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>}
            </div>
          </div>
        </div>

        {tool.formats && (
          <div className="tool-section">
            <h2>Supported formats</h2>
            <p>{tool.formats}</p>
          </div>
        )}

        {/* Compare against tools that do the same job, using dataset fields only */}
        <div className="tool-section">
          <div className="table-header-row"><h2>{tool.name} compared with similar tools</h2></div>
          <div className="comparison-table-desktop similar-tools">
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">Tool</th>{factors.map(([label]) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
                <tbody>
                  {[tool, ...similar].map(item => (
                    <tr key={item.slug}>
                      <th scope="row">{item.slug === tool.slug ? item.name : <a className="text-link" href={href(`/tools/${item.slug}/`)}>{item.name}</a>}</th>
                      {factors.map(([label, value]) => <td key={label}>{value(item)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="comparison-cards-mobile">
            {factors.map(([label, value]) => (
              <div className="spec-card" key={label}>
                <div className="spec-card-factor">{label}</div>
                <div className="spec-card-rows">
                  {[tool, ...similar].map(item => (
                    <div className={`spec-card-row ${item.slug === tool.slug ? 'spec-row-tool' : 'spec-row-brand'}`} key={item.slug}>
                      <span className="spec-lbl">{item.name}</span>
                      <span className="spec-val">{value(item)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {hub && (
            <p style={{ marginTop: '16px' }}>
              <a className="text-link" href={href(`/alternatives/${hub.slug}/`)}>View all {hub.tools.length} alternatives to {brand} →</a>
            </p>
          )}
        </div>

        {/* Section 4: Only render CLI / MCP / Automation if tool actually supports it */}
        {(tool.has_mcp || tool.has_cli) && (
          <div className="tool-section">
            <h2>{tool.name} CLI &amp; Headless Automation</h2>
            <p className="section-intro">
              Integrate <strong>{tool.name}</strong> into automated terminal workflows, scripting environments, and continuous inspection:
            </p>
            <div className="highlights-grid">
              {tool.has_cli && (
                <div className="highlight-card">
                  <h4>Headless CLI Execution</h4>
                  <p>Execute batch operations and non-interactive scripts directly from terminal or CI/CD pipelines.</p>
                </div>
              )}
              {tool.has_mcp && (
                <div className="highlight-card">
                  <h4>Model Context Protocol (MCP)</h4>
                  <p>Connect {tool.name} with AI assistants and autonomous coding agents for automated inspection.</p>
                </div>
              )}
              <div className="highlight-card">
                <h4>Extensible APIs &amp; Scripting</h4>
                <p>Extend {tool.name} functionality with custom scripts and plugins for specialized analysis.</p>
              </div>
            </div>
          </div>
        )}

        {/* Section 5: Intent-Driven FAQs */}
        <div className="tool-section">
          <h2>Frequently Asked Questions about {tool.name}</h2>
          <div className="faq-grid">
            {toolFaqs.map((faq, idx) => (
              <article className="faq-card" key={idx}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <aside className="detail-sidebar">
        <div className="metadata">
          <span className="eyebrow">TOOL AT A GLANCE</span>
          <dl>
            <dt>License</dt><dd>{tool.license}</dd>
            <dt>Pricing</dt><dd>{tool.pricing}</dd>
            <dt>Platforms</dt><dd>{platforms}</dd>
            {tool.stars ? <>
              <dt>GitHub Stars</dt><dd style={{ color: '#EAAA00', fontWeight: 700 }}>★ {tool.stars.toLocaleString()}</dd>
              <dt>Status</dt><dd><span className="comparison-pill gold">{tool.status || 'Active'}</span></dd>
              {tool.lastCommitFormatted && <>
                <dt>Last Commit</dt><dd>{tool.lastCommitFormatted}</dd>
              </>}
            </> : null}
            <dt>Repository</dt><dd>{tool.github ? <a href={tool.github} target="_blank" rel="noopener noreferrer">{new URL(tool.github).pathname.slice(1)} ↗</a> : 'Not listed'}</dd>
            <dt>Dataset date</dt><dd>{seed.generated}</dd>
          </dl>
        </div>

        {matchingStacks.length > 0 && (
          <div className="quickstart-box" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow">FEATURED IN STARTER STACKS</span>
            <h3 className="quickstart-title">Curated Workflows</h3>
            <ul className="comparison-quicklinks">
              {matchingStacks.map(s => (
                <li key={s.slug}>
                  <a className="text-link" href={href(`/stacks/${s.slug}/`)}>
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedComparisons.length > 0 && (
          <div className="quickstart-box" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow">SIDE-BY-SIDE COMPARISONS</span>
            <h3 className="quickstart-title">Compare {tool.name}</h3>
            <ul className="comparison-quicklinks">
              {relatedComparisons.slice(0, 4).map(pair => {
                const other = pair[0].slug === tool.slug ? pair[1] : pair[0];
                return (
                  <li key={pairRoute(pair)}>
                    <a className="text-link" href={href(pairRoute(pair))}>
                      {tool.name} vs {other.name} ↗
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

      </aside>
    </section>

    {/* Section 6: Intent-Driven Alternatives Heading */}
    <section className="alternatives">
      <div className="directory-bar">
        <div>
          <span className="eyebrow">COMPARE &amp; REPLACE</span>
          <h2>{tool.name} vs Alternatives</h2>
        </div>
        <span className="muted small">Ranked by what they replace and what they do</span>
      </div>
      <div className="tool-grid">{similar.map(item => <ToolCard key={item.slug} tool={item}/>)}</div>
    </section>
  </>;
}
