import React from 'react';
import { href, alternativeHubs } from '../lib/catalog';
import ToolCard from './ToolCard';
import SavingsCalculator from './SavingsCalculator';

export default function Alternatives({ target }) {
  if (!target) {
    // Index view of all proprietary software alternative hubs
    const list = Object.values(alternativeHubs).sort((a, b) => b.tools.length - a.tools.length);
    return (
      <>
        <section className="page-intro">
          <div className="eyebrow">ALTERNATIVES DIRECTORY (2026)</div>
          <h1>
            Free Open Source Alternatives<br />
            <span className="text-gradient">to Commercial Software.</span>
          </h1>
          <p className="lead">
            Eliminate recurring subscription fees. Browse {list.length}+ proprietary tools and compare free and open-source alternatives by license, platform, and features.
          </p>
        </section>

        <SavingsCalculator defaultSelected={['adobe', 'idapro', 'postman', 'notion', '1password']} />

        <div className="category-grid" style={{ marginBottom: '60px' }}>
          {list.map(hub => (
            <article key={hub.slug} className="category-tile">
              <span className="eyebrow">{hub.tools.length} ALTERNATIVES · {hub.category}</span>
              <h2>
                <a href={href(`/alternatives/${hub.slug}/`)}>
                  {hub.name} Alternatives ↗
                </a>
              </h2>
              <p>
                Options include {hub.tools.slice(0, 3).map(t => t.name).join(', ')}.
              </p>
              <a className="text-link" href={href(`/alternatives/${hub.slug}/`)}>
                Explore {hub.name} Alternatives →
              </a>
            </article>
          ))}
        </div>
      </>
    );
  }

  // Detail view for a specific proprietary software replacement hub
  const dispName = target.displayName || target.name;
  return (
    <>
      <section className="page-intro">
        <div className="eyebrow">FREE &amp; OPEN SOURCE ALTERNATIVES · {target.category.toUpperCase()}</div>
        <h1>
          Best Free {dispName} <br />
          <span className="text-gradient">Alternatives (2026)</span>
        </h1>
        <p className="lead">
          Looking for the best free alternative to <strong>{dispName}</strong>? Compare {target.tools.length} tools by license, platform, and features.
        </p>

      </section>

      {/* Summary Comparison Table */}
      <div className="comparison-table-desktop">
        <div className="table-header-row">
          <h2>{target.name} alternatives compared</h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col" style={{ width: '22%' }}>Tool</th>
                <th scope="col" style={{ width: '16%' }}>License</th>
                <th scope="col" style={{ width: '22%' }}>Supported Platforms</th>
                <th scope="col" style={{ width: '15%' }}>Popularity</th>
                <th scope="col" style={{ width: '25%' }}>Key Advantage</th>
              </tr>
            </thead>
            <tbody>
              {target.tools.map(tool => (
                <tr key={tool.slug}>
                  <td>
                    <strong>
                      <a href={href(`/tools/${tool.slug}/`)}>{tool.name} ↗</a>
                    </strong>
                  </td>
                  <td>
                    <span className="comparison-pill">{tool.license}</span>
                  </td>
                  <td>{tool.platforms.join(', ')}</td>
                  <td>{tool.stars ? `★ ${tool.stars.toLocaleString()} stars` : 'Freeware / Standalone'}</td>
                  <td>{tool.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tool Cards Grid */}
      <section className="tool-section">
        <h2>Explore {target.name} Alternatives</h2>
        <div className="tool-grid" style={{ marginTop: '20px' }}>
          {target.tools.map(tool => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Targeted FAQs */}
      <section className="faq-section" style={{ marginTop: '48px' }}>
        <div className="directory-bar">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions about {target.name} Alternatives</h2>
          </div>
        </div>
        <div className="faq-grid">
          {target.faqs.map(faq => (
            <article key={faq.question} className="faq-card">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
