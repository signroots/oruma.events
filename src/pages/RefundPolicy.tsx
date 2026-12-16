import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"

const REFUND_EMAIL = "support@orumaevents.com"

const highlights = [
	{ icon: "fa-id-card", value: "KD 2.500", label: "Subscription covers access to the five (5) listed community events only" },
	{ icon: "fa-ban", value: "Non-refundable", label: "Subscription fees and all event tickets are final in every case" },
	{ icon: "fa-user-lock", value: "No transfers", label: "Tickets are issued to the named purchaser only" },
]

const sections = [
	{
		no: "1.0",
		icon: "fa-id-card",
		title: "Subscription Policy",
		body: [
			"The subscription fee of KD 2.500 covers access to the five (5) listed community events only. Tickets for any event outside these five programmes are issued as event-based special tickets and are priced separately.",
		],
	},
	{
		no: "2.0",
		icon: "fa-ticket",
		title: "Ticket Sales and Non-Refundable Fees",
		bullets: [
			"The subscription fee of KD 2.500 applies to the five community-exclusive events. It is final and non-refundable.",
			"All event-based special ticket sales made through Oruma Events are also final and non-refundable, in all circumstances.",
		],
	},
	{
		no: "3.0",
		icon: "fa-calendar-xmark",
		title: "Event Cancellation",
		body: [
			"If an event is cancelled by Oruma Events, no refund will be issued. All ticket and subscription payments are final and non-refundable in every case.",
		],
	},
	{
		no: "4.0",
		icon: "fa-calendar-days",
		title: "Event Postponement or Rescheduling",
		bullets: [
			"If an event is postponed or rescheduled, tickets remain valid for the new date.",
			"If a ticket holder is unable to attend the rescheduled event, no refund will be issued.",
		],
	},
	{
		no: "5.0",
		icon: "fa-user-xmark",
		title: "No-Shows",
		body: [
			"Failure to attend an event for any reason, including personal emergencies, travel issues, or illness, will be treated as a no-show. No refund will be issued.",
		],
	},
	{
		no: "6.0",
		icon: "fa-cloud-bolt",
		title: "Force Majeure",
		body: [
			"Oruma Events shall not be held responsible for cancellations or changes caused by circumstances beyond its reasonable control, including but not limited to natural disasters, government restrictions, strikes, pandemics, or technical failures. No refund or credit will be provided in such cases.",
		],
	},
	{
		no: "7.0",
		icon: "fa-right-left",
		title: "Ticket Transfers",
		body: [
			"Ticket transfers are not permitted. Tickets are issued to the named purchaser only and may not be transferred, resold, or assigned to any other person. No refund will be provided for any ticket that has been transferred.",
		],
	},
	{
		no: "8.0",
		icon: "fa-clone",
		title: "Incorrect or Duplicate Purchases",
		body: [
			"Refunds are not provided for duplicate or incorrect purchases. Please verify all details carefully before completing any purchase. Processing fees, if any, are non-refundable.",
		],
	},
]

const styles = `
.policy-page {
	--pp-green: #0f4c45;
	--pp-gold: #f2a93b;
	--pp-cream: #faf5ea;
}
.policy-page .inner-page-header .heading1 span { color: #fff !important; }
.policy-page .policy-area { background: var(--pp-cream); }

/* intro */
.policy-page .policy-intro {
	max-width: 860px;
	margin: 0 auto;
	padding: 22px 28px;
	background: #fff;
	border-radius: 12px;
	border-left: 5px solid var(--pp-gold);
	box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
}
.policy-page .policy-intro p { margin: 0; }

/* summary strip */
.policy-page .highlight-box {
	display: flex;
	align-items: center;
	gap: 16px;
	height: 100%;
	padding: 20px 22px;
	background: var(--pp-green);
	border-radius: 12px;
}
.policy-page .highlight-box .hl-icon {
	flex: 0 0 52px;
	width: 52px;
	height: 52px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: var(--pp-gold);
	color: var(--pp-green);
	border-radius: 50%;
	font-size: 20px;
}
.policy-page .highlight-box .hl-value {
	margin: 0 0 2px;
	font-family: Georgia, "Times New Roman", serif;
	font-size: 24px;
	font-weight: 700;
	line-height: 1.2;
	color: var(--pp-gold) !important;
}
.policy-page .highlight-box .hl-label {
	margin: 0;
	font-size: 14px;
	line-height: 1.4;
	color: #fff !important;
}

/* policy cards */
.policy-page .policy-card {
	position: relative;
	height: 100%;
	padding: 26px 24px 24px;
	background: #fff;
	border-radius: 12px;
	border-top: 4px solid var(--pp-gold);
	box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
	transition: transform .25s ease, box-shadow .25s ease;
}
.policy-page .policy-card:hover {
	transform: translateY(-6px);
	box-shadow: 0 14px 32px rgba(15, 76, 69, .16);
}
.policy-page .policy-head {
	display: flex;
	align-items: center;
	gap: 14px;
	margin-bottom: 16px;
}
.policy-page .policy-icon {
	flex: 0 0 46px;
	width: 46px;
	height: 46px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: var(--pp-cream);
	color: var(--pp-green);
	border-radius: 50%;
	font-size: 18px;
}
.policy-page .policy-no {
	display: inline-block;
	margin-bottom: 4px;
	padding: 2px 10px;
	background: var(--pp-gold);
	color: var(--pp-green);
	border-radius: 999px;
	font-size: 12px;
	font-weight: 700;
	letter-spacing: .04em;
}
.policy-page .policy-head h5 { margin: 0; line-height: 1.3; }
.policy-page .policy-card p { margin: 0; }
.policy-page .policy-card ul { margin: 0; padding: 0; list-style: none; }
.policy-page .policy-card ul li {
	position: relative;
	margin-bottom: 10px;
	padding-left: 24px;
}
.policy-page .policy-card ul li:last-child { margin-bottom: 0; }
.policy-page .policy-card ul li::before {
	content: "";
	position: absolute;
	left: 0;
	top: 8px;
	width: 10px;
	height: 10px;
	background: var(--pp-gold);
	border-radius: 50%;
}

/* queries card (dark) */
.policy-page .policy-card.dark {
	background: var(--pp-green);
	border-top-color: var(--pp-gold);
}
.policy-page .policy-card.dark h5,
.policy-page .policy-card.dark p,
.policy-page .policy-card.dark li,
.policy-page .policy-card.dark strong { color: #fff !important; }
.policy-page .policy-card.dark a { color: var(--pp-gold) !important; font-weight: 700; text-decoration: underline; }
.policy-page .policy-card.dark .policy-icon { background: var(--pp-gold); color: var(--pp-green); }
.policy-page .policy-card.dark .policy-no { background: #fff; }
.policy-page .policy-card.dark .contact-line { margin-bottom: 6px; }

/* acceptance banner */
.policy-page .accept-banner {
	display: flex;
	align-items: center;
	gap: 18px;
	padding: 24px 28px;
	background: #fff;
	border-radius: 12px;
	border-left: 5px solid var(--pp-green);
	box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
}
.policy-page .accept-banner .policy-icon { flex: 0 0 52px; width: 52px; height: 52px; font-size: 20px; }
.policy-page .accept-banner h5 { margin: 0 0 4px; }
.policy-page .accept-banner p { margin: 0; }

@media (max-width: 575px) {
	.policy-page .accept-banner { flex-direction: column; align-items: flex-start; }
	.policy-page .highlight-box .hl-value { font-size: 20px; }
}
@media (prefers-reduced-motion: reduce) { .policy-page .policy-card { transition: none; } }
`

export default function RefundPolicy() {
	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="policy-page">
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-8 m-auto">
									<div className="heading1 text-center">
										<h1>Subscription &amp; Refund Policy</h1>
										<div className="space20" />
										
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="event-team-area sp1 policy-area">
						<div className="container">
							<div className="policy-intro text-center">
								<p>
									At Oruma Events, we are committed to delivering high-quality event experiences. Please read this
									policy carefully before subscribing to our platform or purchasing tickets. By doing so, you
									acknowledge and agree to the terms set out below.
								</p>
							</div>

							<div className="space40" />

							{/* key points */}
							<div className="row g-4">
								{highlights.map((h) => (
									<div className="col-lg-4 col-md-6" key={h.value}>
										<div className="highlight-box">
											<div className="hl-icon"><i className={`fa-solid ${h.icon}`} /></div>
											<div>
												<p className="hl-value">{h.value}</p>
												<p className="hl-label">{h.label}</p>
											</div>
										</div>
									</div>
								))}
							</div>

							<div className="space40" />

							{/* policy sections */}
							<div className="row g-4 justify-content-center">
								{sections.map((s) => (
									<div className="col-lg-4 col-md-6" key={s.no}>
										<div className="policy-card">
											<div className="policy-head">
												<div className="policy-icon"><i className={`fa-solid ${s.icon}`} /></div>
												<div>
													<span className="policy-no">{s.no}</span>
													<h5>{s.title}</h5>
												</div>
											</div>
											{s.body && s.body.map((t) => <p key={t}>{t}</p>)}
											{s.bullets && (
												<ul>
													{s.bullets.map((t) => <li key={t}>{t}</li>)}
												</ul>
											)}
										</div>
									</div>
								))}

								{/* 9.0 Purchase queries */}
								<div className="col-lg-4 col-md-6">
									<div className="policy-card dark">
										<div className="policy-head">
											<div className="policy-icon"><i className="fa-solid fa-envelope" /></div>
											<div>
												<span className="policy-no">9.0</span>
												<h5>Purchase Queries</h5>
											</div>
										</div>
										<p>
											Refunds are not available under any circumstances. For queries about a purchase, write to:
										</p>
										<div className="space12" />
										<p className="contact-line">
											<strong>Email:</strong> <a href={`mailto:${REFUND_EMAIL}`}>{REFUND_EMAIL}</a>
										</p>
										<p className="contact-line">
											<strong>Subject Line:</strong> Ticket Query – Event Name
										</p>
										<div className="space12" />
										<p>Please include:</p>
										<div className="space8" />
										<ul>
											<li>Full name</li>
											<li>Ticket order number</li>
											<li>Event name and date</li>
											<li>Details of your query</li>
										</ul>
									</div>
								</div>
							</div>

							<div className="space30" />

							{/* Policy acceptance */}
							<div className="accept-banner">
								<div className="policy-icon"><i className="fa-solid fa-circle-check" /></div>
								<div>
									<h5>10.0 Policy Acceptance</h5>
									<p>
										By purchasing a ticket or subscription from Oruma Events, you agree that all purchases are
										final and non-refundable.
									</p>
								</div>
							</div>

							<div className="space40" />

							<p style={{ textAlign: "center" }}>
								<Link href="/event">← Back to Programmes</Link>
							</p>
						</div>
					</div>
				</div>
			</Layout>
		</>
	)
}