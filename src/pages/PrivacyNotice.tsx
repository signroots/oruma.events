import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"

// TODO: fill these in before publishing
const LAST_UPDATED = "[DATE]"
const PRIVACY_EMAIL = "[privacy/contact email]"
const CONTACT_NUMBER = "[contact number]"

const sections = [
	{
		no: "1",
		icon: "fa-clipboard-list",
		title: "Information We Collect",
		text: "Name, Kuwait Civil ID, mobile number, email, ticket and registration details, payment reference and enquiries you provide.",
	},
	{
		no: "2",
		icon: "fa-bullseye",
		title: "Why We Use Your Information",
		text: "To register ticket holders, verify validity, manage registrations, respond to enquiries and prevent misuse of tickets.",
	},
	{
		no: "3",
		icon: "fa-id-card",
		title: "Civil ID Information",
		text: "Used to identify your registration and verify ticket status. Results should show it masked, e.g. ********1234.",
		highlight: true,
	},
	{
		no: "4",
		icon: "fa-shield-halved",
		title: "How We Protect Your Information",
		text: "Reasonable administrative and technical measures; access limited to authorised persons who need it.",
	},
	{
		no: "5",
		icon: "fa-handshake",
		title: "Sharing of Personal Information",
		text: "We do not sell or rent personal information. Authorised service providers receive it only where necessary.",
	},
	{
		no: "6",
		icon: "fa-hourglass-half",
		title: "How Long We Keep Information",
		text: "Only as long as reasonably necessary for ticket administration, programme management and legal or accounting needs.",
	},
	{
		no: "7",
		icon: "fa-cookie-bite",
		title: "Cookies and Website Information",
		text: "Cookies may support website functionality, security and performance; choices are given if optional cookies are added.",
	},
	{
		no: "8",
		icon: "fa-envelope",
		title: "Your Privacy Enquiries",
		contact: true,
	},
	{
		no: "9",
		icon: "fa-arrows-rotate",
		title: "Changes to This Privacy Notice",
		text: "May be updated as services or practices change; the latest version and its date are published on the website.",
	},
]

const styles = `
.privacy-page { --pv-green: #0f4c45; --pv-dark: #0b3b33; --pv-gold: #f2a93b; --pv-cream: #faf5ea; --pv-rust: #c8553d; }
.privacy-page .inner-page-header .heading1 span { color: #fff !important; }
.privacy-page .privacy-area { background: var(--pv-cream); }

/* intro + last updated */
.privacy-page .privacy-intro {
	max-width: 860px; margin: 0 auto; padding: 22px 28px; background: #fff;
	border-radius: 12px; border-left: 5px solid var(--pv-gold);
	box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
}
.privacy-page .privacy-intro p { margin: 0; }
.privacy-page .updated-pill {
	display: inline-block; margin-top: 18px; padding: 8px 18px;
	background: #f1e6d0; color: var(--pv-green);
	border-radius: 999px; font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}

/* cards */
.privacy-page .privacy-card {
	height: 100%; padding: 26px 24px 24px; background: #fff;
	border-radius: 12px; border-top: 4px solid var(--pv-gold);
	box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
	transition: transform .25s ease, box-shadow .25s ease;
}
.privacy-page .privacy-card:hover { transform: translateY(-6px); box-shadow: 0 14px 32px rgba(15, 76, 69, .16); }
.privacy-page .privacy-head { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.privacy-page .privacy-icon {
	flex: 0 0 46px; width: 46px; height: 46px; border-radius: 50%;
	display: flex; align-items: center; justify-content: center;
	background: var(--pv-cream); color: var(--pv-green); font-size: 18px;
}
.privacy-page .privacy-no {
	display: inline-block; margin-bottom: 4px; padding: 2px 10px;
	background: var(--pv-gold); color: var(--pv-dark);
	border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: .04em;
}
.privacy-page .privacy-head h5 { margin: 0; line-height: 1.3; }
.privacy-page .privacy-card p { margin: 0; }
.privacy-page .privacy-card .contact-line { margin-bottom: 6px; }
.privacy-page .privacy-card .contact-line:last-child { margin-bottom: 0; }

/* civil ID card is highlighted (rust, as in the PDF) */
.privacy-page .privacy-card.highlight { border-top-color: var(--pv-rust); }
.privacy-page .privacy-card.highlight .privacy-icon { background: var(--pv-rust); color: #fff; }
.privacy-page .privacy-card.highlight .privacy-no { background: var(--pv-rust); color: #fff; }

@media (prefers-reduced-motion: reduce) { .privacy-page .privacy-card { transition: none; } }
`

export default function PrivacyNotice() {
	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="privacy-page">
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg8.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-8 m-auto">
									<div className="heading1 text-center">
										<h1>Privacy Notice</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>Privacy Notice</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="event-team-area sp1 privacy-area">
						<div className="container">
							<div className="text-center">
								<div className="privacy-intro">
									<p>Oruma Events respects your privacy and is committed to handling personal information responsibly.</p>
								</div>
								<span className="updated-pill">Last updated: {LAST_UPDATED}</span>
							</div>

							<div className="space40" />

							<div className="row g-4">
								{sections.map((s, i) => (
									<div className="col-lg-4 col-md-6" key={s.no} data-aos="fade-up" data-aos-duration={700 + (i % 3) * 150}>
										<div className={`privacy-card${s.highlight ? " highlight" : ""}`}>
											<div className="privacy-head">
												<div className="privacy-icon"><i className={`fa-solid ${s.icon}`} /></div>
												<div>
													<span className="privacy-no">{s.no}</span>
													<h5>{s.title}</h5>
												</div>
											</div>
											{s.contact ? (
												<>
													<p className="contact-line">Questions or corrections:</p>
													<p className="contact-line">Email {PRIVACY_EMAIL}</p>
													<p className="contact-line">Telephone {CONTACT_NUMBER}</p>
												</>
											) : (
												<p>{s.text}</p>
											)}
										</div>
									</div>
								))}
							</div>

							<div className="space40" />

							<p style={{ textAlign: "center" }}>
								<Link href="/refund-policy">Subscription &amp; Refund Policy →</Link>
							</p>
						</div>
					</div>
				</div>
			</Layout>
		</>
	)
}