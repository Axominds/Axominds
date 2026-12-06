export default function Services() {
  return <>
    <div className="hero inner"><div className="wrap"><h1>Services &amp; Pricing</h1><p>Compare the three Axominds website packages and see what’s included.</p></div></div>
    <div className="wrap">
      <section id="catalogue">
        <div className="head"><h2>Website packages</h2><p>Compare what’s included and choose a package for your project.</p></div>
        <div className="notice package-notice">Hosting is available separately and is excluded from all website packages.</div>
        <div className="grid package-grid">
          <article className="card package-card package-card-design" id="static">
            <span className="package-tier">Starter</span><h3>Static Website</h3><p className="package-price">NPR 20,000–30,000</p><p className="package-subprice">One time · Hosting available separately</p>
            <dl className="page-rates"><div><dt>Base page rate</dt><dd>NPR 4,000 per page</dd></div><div><dt>Each page after 5</dt><dd>NPR 5,000 per page</dd></div></dl>
            <ul><li>Up to five responsive pages</li><li>One form included</li><li>Basic on-page SEO, deployment, and handover</li></ul>
            <details className="package-more"><summary>Detailed service breakdown</summary><div className="breakdown"><p>Includes up to five responsive pages, one form, basic page metadata and on-page SEO, deployment, and handover.</p><p>Each additional form costs NPR 2,000.</p></div></details>
            <a className="btn primary" href="/static-demo/index.html">View Static Website demo</a>
          </article>
          <article className="card package-card package-card-design" id="cms">
            <span className="package-tier">Business</span><h3>Dynamic / CMS Website</h3><p className="package-price">NPR 50,000–80,000</p><p className="package-subprice">One time · Hosting available separately</p>
            <dl className="page-rates"><div><dt>Base page rate</dt><dd>NPR 10,000 per page</dd></div><div><dt>Each page after 5</dt><dd>NPR 15,000 per page</dd></div></dl>
            <ul><li>Up to five responsive pages with a CMS admin portal</li><li>Manage pages and content with an admin login</li><li>One form and one email template included</li></ul>
            <details className="package-more"><summary>Detailed service breakdown</summary><div className="breakdown"><p>The five default pages are Home, About, Services, Gallery, and Contact Us. You can replace or remove pages within the package. The base price stays the same if you use fewer pages.</p><p>Basic metadata, on-page SEO, deployment, and handover are included.</p><ul><li>Additional forms with file upload support cost <strong>NPR 5,000 per form</strong>.</li><li>Additional email services cost <strong>NPR 1,000 per email</strong>.</li><li>Each additional user role costs <strong>NPR 5,000</strong>.</li></ul></div></details>
            <a className="btn primary" href="https://tachydro.com.np/" target="_blank" rel="noreferrer">View Dynamic Website demo</a>
          </article>
          <article className="card package-card package-card-design" id="custom">
            <span className="package-tier">Custom</span><h3>Custom Web Application</h3><p className="package-price package-quote">Request a quotation</p><p className="package-subprice">Pricing depends on project scope</p>
            <ul><li>Custom business workflows and logic</li><li>Secure login, roles, and permissions</li><li>Database, admin dashboard, and reporting</li><li>APIs and third-party integrations</li><li>Testing, deployment, and documentation</li></ul>
            <details className="package-more"><summary>Detailed service breakdown</summary><div className="breakdown"><p>We’ll scope the application around your workflows, users, data, integrations, and delivery requirements before preparing a quote.</p></div></details>
            <a className="btn secondary" href="mailto:info@axominds.com?subject=Custom%20application%20quote">Request a custom quote</a>
          </article>
        </div>
      </section>
      <section><div className="head"><h2>How projects are delivered</h2><p>From the initial discussion through launch and handover.</p></div><div className="steps">{[["01","Discovery","Understand goals, users, requirements, and success criteria."],["02","Proposal & design","Confirm scope, timeline, deliverables, and design direction."],["03","Development & QA","Build in milestones, share progress, and test requirements."],["04","Launch & support","Deploy, hand over access and documentation, then begin agreed support."]].map(s=><article className="step" key={s[0]}><span className="tag">{s[0]}</span><b>{s[1]}</b><p>{s[2]}</p></article>)}</div></section>
      <section><div className="cta"><div><h2>Need a project-specific estimate?</h2><p>Share your requirements so we can prepare a scope, timeline and quote.</p></div><a className="btn light" href="mailto:info@axominds.com?subject=Project%20inquiry">Request a quotation</a></div></section>
    </div>
  </>;
}
