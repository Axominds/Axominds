import Link from "next/link";

const projects = [
  { name: "TAC Hydro Consultancy", kind: "hydro", copy: "A company website for an engineering consultancy working across the hydropower project lifecycle.", href: "https://tachydro.com.np/", action: "Visit TAC Hydro" },
  { name: "My Retreat Nest", kind: "retreat", copy: "A completed client website from our portfolio.", href: "https://myretreatnest.com/", action: "Visit My Retreat Nest" },
];

export default function Home() {
  return <>
    <div className="home-hero"><div className="wrap home-hero-grid"><div className="home-hero-copy"><h1>Websites and software that <em>work for you.</em></h1><p>We design and build websites and custom software for businesses in Nepal and abroad. Explore our work or compare packages for your next project.</p><div className="actions"><Link className="btn accent" href="/projects">Explore our work</Link><Link className="btn outline" href="/services">Browse services &amp; pricing</Link></div></div><div className="home-art" aria-hidden="true" /></div></div>
    <div className="specialties"><div className="wrap specialty-links"><Link href="/services#static">Static Website</Link><Link href="/services#cms">Dynamic Website (CMS)</Link><Link href="/services#custom">Custom Web Application</Link></div></div>
    <div className="wrap"><section><div className="head"><h2>Recent client work</h2></div><div className="two">{projects.map(p=><article className="card project" key={p.name}><div className={`project-art ${p.kind}`} aria-hidden="true">{p.kind === "hydro" ? <><span>TAC<span className="art-accent">.</span></span><small>HYDRO CONSULTANCY</small></> : <span>My Retreat<br/>Nest</span>}</div><div className="project-copy"><h3>{p.name}</h3><p>{p.copy}</p><div className="actions"><a className="btn primary" href={p.href} target="_blank" rel="noreferrer">{p.action}</a></div></div></article>)}</div></section>
      <section className="home-services"><div className="head"><h2>Website packages</h2></div><div className="grid">
        <Link className="card service-summary static-package-card" href="/services#static" aria-label="Static Website package, view pricing">
          <div className="static-card-top"><span className="static-network" aria-hidden="true"><i/><i/><i/></span><span>5 pages · 1 form</span></div>
          <h3>Static Website</h3><p>Responsive essentials for a clear online presence.</p>
          <div className="static-card-bottom"><span><small>Package starts at</small><strong>NPR 20,000</strong></span><span className="btn light">View pricing</span></div>
        </Link>
        {[["Dynamic Website (CMS)","Manage your pages and content in the CMS admin portal.","https://tachydro.com.np/","View TAC Hydro"],["Custom Web Application","Get software built around your workflows and integrations.","https://myretreatnest.com/","View My Retreat Nest"]].map(([title,copy,href,action])=><article className="card service-summary" key={title}><h3>{title}</h3><p>{copy}</p><a className="package-view-link" href={href} target="_blank" rel="noreferrer">{action}</a></article>)}
      </div></section>
      <section><div className="cta"><div><h2>Need a project-specific estimate?</h2><p>Share your requirements so we can prepare a scope, timeline and quote.</p></div><a className="btn light" href="mailto:info@axominds.com?subject=Project%20inquiry">Request a quotation</a></div></section>
    </div>
  </>;
}
