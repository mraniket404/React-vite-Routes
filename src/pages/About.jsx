

import React from 'react';

export default function About() {
return (
<div className="container py-5">
{/* Hero */}
<div className="row align-items-center mb-5">
<div className="col-md-6">
<h1 className="display-3 fw-bold mb-3">About Us</h1>
<p className="lead">We build fast, accessible, and sustainable web apps using React + Vite.</p>
<p>
Our mission is to help users make smarter choices online by combining clean UI with
efficient code. This About page is styled fully with Bootstrap components for a modern and responsive design.
</p>
<a href="/contact" className="btn btn-primary btn-lg mt-3">Get in Touch</a>
</div>
<div className="col-md-6">
<div className="card shadow-lg border-0">
<img
src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=60"
className="card-img-top"
alt="Team working"
/>
<div className="card-body">
<h5 className="card-title">Our Team</h5>
<p className="card-text">A small, focussed team delivering real results.</p>
</div>
</div>
</div>
</div>


{/* Values / Features */}
<div className="row text-center mb-5">
<div className="col-md-4 mb-3">
<div className="card h-100 border-0 shadow-sm">
<div className="card-body">
<h4 className="card-title">Performance</h4>
<p className="card-text">Built with Vite for lightning-fast dev & production builds.</p>
</div>
</div>
</div>
<div className="col-md-4 mb-3">
<div className="card h-100 border-0 shadow-sm">
<div className="card-body">
<h4 className="card-title">Accessibility</h4>
<p className="card-text">Semantic markup and keyboard-friendly interactions.</p>
</div>
</div>
</div>
<div className="col-md-4 mb-3">
<div className="card h-100 border-0 shadow-sm">
<div className="card-body">
<h4 className="card-title">Maintainability</h4>
<p className="card-text">Clear components and props for long-term growth.</p>
</div>
</div>
</div>
</div>


{/* Team members (example) */}
<div className="row mb-5">
<div className="col-12 mb-4 text-center">
<h2 className="fw-bold">Meet the Team</h2>
</div>


{[
{ name: 'Aniket Gosavi', role: 'Frontend Lead' },
{ name: 'Pruthviraj Mali', role: 'Backend Engineer' },
{ name: 'Altaf Shaikh', role: 'Designer' },
].map((member) => (
<div key={member.name} className="col-sm-6 col-md-4 mb-4">
<div className="card h-100 border-0 shadow text-center">
<div className="card-body">
<div
className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center bg-light"
style={{ width: 100, height: 100 }}
>
<span className="fw-bold" style={{ fontSize: 32, color: '#555' }}>{member.name.charAt(0)}</span>
</div>
<h5 className="card-title mb-1">{member.name}</h5>
<p className="text-muted small mb-0">{member.role}</p>
</div>
</div>
</div>
))}
</div>


{/* CTA */}
<div className="row bg-primary text-white rounded p-5">
<div className="col-md-8">
<h3 className="fw-bold">Want to work with us?</h3>
<p>Reach out — we’re happy to collaborate on web, mobile, and sustainability-focused projects.</p>
</div>
<div className="col-md-4 d-flex align-items-center">
<a href="/contact" className="btn btn-light btn-lg w-100">Contact Us</a>
</div>
</div>
</div>
);
}