import Link from "@/components/common/Link"

const quickLinks = [
	{ label: "Events", href: "/event" },
	{ label: "Book Ticket", href: "https://booking.oruma.events/" },
	{ label: "About Us & Company Profile", href: "/about" },
	{ label: "Contact Us", href: "/contact" },
]

const legalLinks = [
	{ label: "Privacy Notice", href: "/privacy-notice" },
	{ label: "Ticket Terms", href: "https://booking.oruma.events/" },
	{ label: "Event Change / Cancellation Policy", href: "/refund-policy" },
	{ label: "Subscription & Refund Policy", href: "/refund-policy" },
]

// TODO: replace the "/#" links with your real social media URLs
const socialLinks = [
	{ label: "Instagram", icon: "fa-instagram", href: "/#" },
	{ label: "Facebook", icon: "fa-facebook-f", href: "/#" },
	{ label: "YouTube", icon: "fa-youtube", href: "/#" },
	{ label: "WhatsApp", icon: "fa-whatsapp", href: "/#" },
]

// TODO: fill in the official details (the PDF contact page still has placeholders)
const CONTACT = {
	email: "support@oruma.events",
	phone: "6566 3152",
	phoneHref: "tel:+96565663152",
	location: [
		"Boubyan Complex",
		"Floor 1 - Office No 25",
		"Dhajeej, Block No 1",
		"Building No 72, Kuwait.",
	],
	hours: "10AM-7PM",
}

export default function Footer1() {
	return (
		<>
			<div className="footer1-sertion-area">
				<div className="container">
					<div className="row">
						<div className="col-lg-3 col-md-6">
							<div className="footer-logo-area">
								<img src="/assets/img/logo/logo2.png" alt="Oruma Events" />
								<div className="space16" />
								<p>Events • Exhibitions • Conferences • Ticketing</p>
								<div className="space24" />
								<ul>
									{socialLinks.map((s, i) => (
										<li key={s.label}>
											<Link
												href={s.href}
												aria-label={s.label}
												title={s.label}
												className={i === socialLinks.length - 1 ? "m-0" : undefined}
											>
												<i className={`fa-brands ${s.icon}`} />
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>

						<div className="col-lg-3 col-md-6">
							<div className="link-content">
								<h3>Quick Links</h3>
								<ul>
									{quickLinks.map((l) => (
										<li key={l.label}><Link href={l.href}>{l.label}</Link></li>
									))}
								</ul>
							</div>
						</div>

						<div className="col-lg-3 col-md-6">
							<div className="link-content">
								<h3>Legal</h3>
								<ul>
									{legalLinks.map((l) => (
										<li key={l.label}><Link href={l.href}>{l.label}</Link></li>
									))}
								</ul>
							</div>
						</div>

						<div className="col-lg-3 col-md-6">
							<div className="link-content2">
								<h3>Contact Us</h3>
								<ul>
									<li>
										<a href={`mailto:${CONTACT.email}`}>
											<img src="/assets/img/icons/mail1.svg" alt="" />{CONTACT.email}
										</a>
									</li>
									<li>
										<a href={CONTACT.phoneHref}>
											<img src="/assets/img/icons/phn1.svg" alt="" />{CONTACT.phone}
										</a>
									</li>
									<li>
										<Link href="/contact">
											<img src="/assets/img/icons/location1.svg" alt="" />
											<span style={{ display: "inline-block", verticalAlign: "top" }}>
												{CONTACT.location.map((line) => (
													<span key={line} style={{ display: "block" }}>{line}</span>
												))}
											</span>
										</Link>
									</li>
									<li>
										<Link href="/contact">
											<img src="/assets/img/icons/calender1.svg" alt="" />{CONTACT.hours}
										</Link>
									</li>
								</ul>
							</div>
						</div>
					</div>

					<div className="space60" />
					<div className="row">
						<div className="col-lg-12">
							<div className="copyright">
								<p>
									Copyright © Oruma National Company (Oruma Events). All rights reserved. Powered by{" "}
									<a href="https://signroots.com/" target="_blank" rel="noopener noreferrer">signrOots</a>
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}