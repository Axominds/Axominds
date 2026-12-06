import Link from "next/link";

export default function Services() {
  return <>
    <div className="hero inner"><div className="wrap"><h1>Services &amp; Pricing</h1><p>Compare the three Axominds website packages and see what’s included.</p></div></div>
    <div className="wrap">
      <section id="catalogue">
        <div className="head"><h2>Website packages</h2><p>Compare what’s included and choose a package for your project.</p></div>
        <div className="notice">Hosting is available separately and is excluded from all website packages.</div>
        <div className="grid package-grid">
          <article className="card package-card" id="static"><h3>Static Website</h3><p className="price">NPR 20,000–30,000</p><p>Up to five responsive pages, one form, basic on-page SEO, deployment, and handover.</p><ul><li>Base page rate: NPR 4,000 per page</li><li>Each page after 5: NPR 5,000 per page</li><li>Each additional form: NPR 2,000</li></ul><a className="btn primary" href="/static-demo/index.html">Explore Static Website demo</a></article>
          <article className="card package-card" id="cms"><h3>Dynamic Website (CMS)</h3><p className="price">NPR 50,000–80,000</p><p>Manage your pages and content in the CMS admin portal.</p><ul><li>Up to five responsive pages</li><li>Base page rate: NPR 10,000 per page</li><li>Each page after 5: NPR 15,000 per page</li><li>Admin roles, multiple logins, and audit log</li><li>One form and one email template</li></ul><details><summary>View CMS inclusions and add-ons</summary><ul><li>Default pages: Home, About, Services, Gallery, and Contact Us.</li><li>Basic metadata, on-page SEO, deployment, and handover are included.</li><li>Additional forms with file uploads: NPR 5,000 each.</li><li>Additional email services: NPR 1,000 each.</li><li>Each additional user role: NPR 5,000.</li></ul></details><a className="btn primary" href="https://tachydro.com.np/" target="_blank" rel="noreferrer">View Preview</a></article>
          <article className="card package-card" id="custom"><h3>Custom Web Application</h3><p className="price">Request a quotation</p><p>Pricing depends on project scope.</p><ul><li>Custom workflows and logic</li><li>Secure login, roles, and permissions</li><li>Database, dashboard, and reporting</li><li>APIs and third-party integrations</li><li>Testing, deployment, and documentation</li></ul><a className="btn primary" href="https://myretreatnest.com/" target="_blank" rel="noreferrer">View Retreat</a></article>
        </div>
      </section>
      <section><div className="head"><h2>How projects are delivered</h2><p>From the initial discussion through launch and handover.</p></div><div className="steps">{[["01","Discovery","Understand goals, users, requirements, and success criteria."],["02","Proposal & design","Confirm scope, timeline, deliverables, and design direction."],["03","Development & QA","Build in milestones, share progress, and test requirements."],["04","Launch & support","Deploy, hand over access and documentation, then begin agreed support."]].map(s=><article className="step" key={s[0]}><span className="tag">{s[0]}</span><b>{s[1]}</b><p>{s[2]}</p></article>)}</div></section>
      <section><div className="cta"><div><h2>Need a project-specific estimate?</h2><p>Share your requirements so we can prepare a scope, timeline and quote.</p></div><a className="btn light" href="mailto:info@axominds.com?subject=Project%20inquiry">Request a quotation</a></div></section>
    </div>
  </>;
}
