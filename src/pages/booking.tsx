import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'

const included = [
	"Healthy Lifestyle for Expatriates",
	"Personal Excellence",
	"Smart Investments",
	"Family & Mental Wellbeing",
	"Art of Parenting",
]

const steps = [
	{ title: "Purchase the Annual Ticket", text: "Complete the ticket registration and payment process." },
	{ title: "Receive your ticket confirmation", text: "Your ticket is linked to the registration information provided during purchase." },
	{ title: "Check your ticket when required", text: "Use the Ticket Status facility to confirm whether the Annual Ticket is currently valid." },
	{ title: "Attend eligible programmes", text: "Check the relevant programme page for the confirmed date, time, venue and entry arrangements once announced." },
]

type Status = "idle" | "valid" | "expired" | "none" | "invalid"

// TODO: replace this stub with a call to your ticket API.
// It should resolve to { status: "valid" | "expired" | "none", validUntil?: string }
async function lookupTicket(_civilId: string): Promise<{ status: "valid" | "expired" | "none"; validUntil?: string }> {
	return { status: "none" }
}

const styles = `
.ticket-page { --tp-green: #0f4c45; --tp-dark: #0b3b33; --tp-gold: #f2a93b; --tp-cream: #faf5ea; --tp-rust: #c8553d; }
.ticket-page .inner-page-header .heading1 span { color: #fff !important; }
.ticket-page .tp-area { background: var(--tp-cream); }

/* ===== Annual ticket (PDF page 9) ===== */
.ticket-page .tp-lead { max-width: 560px; }
.ticket-page .price-card {
	margin-top: 28px; padding: 30px 32px; background: var(--tp-dark);
	border-radius: 12px; box-shadow: 14px 14px 0 var(--tp-gold);
}
.ticket-page .price-card .tp-label {
	margin: 0 0 6px; color: var(--tp-gold) !important;
	font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.ticket-page .price-card .tp-price {
	margin: 0 0 6px; color: var(--tp-gold) !important;
	font-family: Georgia, "Times New Roman", serif; font-size: 54px; font-weight: 700; line-height: 1.1;
}
.ticket-page .price-card .tp-includes { margin: 0 0 12px; color: var(--tp-gold) !important; font-weight: 700; }
.ticket-page .price-card ul { margin: 0 0 24px; padding: 0; list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; }
.ticket-page .price-card ul li { display: flex; align-items: center; gap: 10px; color: #fff !important; }
.ticket-page .price-card ul li i { color: var(--tp-gold); }
.ticket-page .tp-refund { display: inline-block; margin-top: 18px; color: var(--tp-rust) !important; font-weight: 700; text-decoration: underline; }

.ticket-page .how-title { margin-bottom: 22px; }
.ticket-page .step-card {
	display: flex; gap: 18px; align-items: flex-start; margin-bottom: 16px; padding: 20px 22px;
	background: #fff; border-radius: 8px; box-shadow: 0 6px 22px rgba(15, 76, 69, .08);
	transition: transform .2s ease, box-shadow .2s ease;
}
.ticket-page .step-card:hover { transform: translateX(6px); box-shadow: 0 10px 26px rgba(15, 76, 69, .14); }
.ticket-page .step-no {
	flex: 0 0 44px; width: 44px; height: 44px; border-radius: 50%;
	display: flex; align-items: center; justify-content: center;
	background: var(--tp-gold); color: var(--tp-dark); font-family: Georgia, serif; font-size: 20px; font-weight: 700;
}
.ticket-page .step-card h5 { margin: 0 0 4px; color: var(--tp-green); }
.ticket-page .step-card p { margin: 0; }

/* ===== Check ticket status (PDF page 10) ===== */
.ticket-page .status-area { padding-top: 0; }
.ticket-page .status-card { padding: 30px; background: #fff; border-radius: 12px; box-shadow: 0 6px 22px rgba(15, 76, 69, .08); }
.ticket-page .status-card h5 { margin-bottom: 14px; color: var(--tp-green); }
.ticket-page .status-card input {
	width: 100%; padding: 16px 18px; margin-bottom: 18px;
	background: var(--tp-cream); border: 2px solid #eadfc8; border-radius: 6px;
	font-size: 17px; letter-spacing: .08em; outline: none;
}
.ticket-page .status-card input:focus { border-color: var(--tp-gold); }
.ticket-page .privacy-note { display: flex; align-items: center; gap: 10px; margin: 18px 0 0; font-size: 14px; }
.ticket-page .privacy-note i { color: var(--tp-green); }
.ticket-page .privacy-note a { color: var(--tp-rust) !important; font-weight: 700; text-decoration: underline; }

.ticket-page .result-box { margin-top: 22px; padding: 18px 20px; border-radius: 8px; border-left: 5px solid; }
.ticket-page .result-box .rb-title { margin: 0 0 4px; font-weight: 700; }
.ticket-page .result-box p { margin: 0; }
.ticket-page .result-box .rb-id { margin-top: 8px; font-size: 14px; font-weight: 700; }
.ticket-page .result-box.valid { background: #e6f2ef; border-color: var(--tp-green); }
.ticket-page .result-box.expired { background: #f9e9e5; border-color: var(--tp-rust); }
.ticket-page .result-box.none { background: #eceeed; border-color: #5d6b66; }
.ticket-page .result-box.invalid { background: #e3eceb; border-color: var(--tp-dark); }

.ticket-page .badge-list .badge-row {
	display: flex; gap: 16px; align-items: center; margin-bottom: 14px; padding: 16px 18px;
	background: #fff; border-radius: 8px; box-shadow: 0 6px 22px rgba(15, 76, 69, .06);
}
.ticket-page .badge-pill {
	flex: 0 0 132px; padding: 8px 12px; text-align: center; color: #fff;
	border-radius: 999px; font-size: 13px; font-weight: 700;
}
.ticket-page .badge-pill.valid { background: var(--tp-green); }
.ticket-page .badge-pill.expired { background: var(--tp-rust); }
.ticket-page .badge-pill.none { background: #5d6b66; }
.ticket-page .badge-pill.invalid { background: var(--tp-dark); }
.ticket-page .badge-row p { margin: 0; font-size: 15px; }
.ticket-page .mask-note { margin-top: 6px; padding: 14px 18px; background: #f1e6d0; border-radius: 6px; font-size: 15px; }

@media (max-width: 767px) {
	.ticket-page .price-card ul { grid-template-columns: 1fr; }
	.ticket-page .price-card .tp-price { font-size: 42px; }
	.ticket-page .badge-row { flex-direction: column; align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) { .ticket-page .step-card { transition: none; } }
`

export default function PricingPlan() {
	const { hash } = useLocation()
	const [civilId, setCivilId] = useState("")
	const [status, setStatus] = useState<Status>("idle")
	const [validUntil, setValidUntil] = useState("")
	const [loading, setLoading] = useState(false)

	// scroll to #ticket-status when linked as /pricing-plan#ticket-status
	useEffect(() => {
		if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
	}, [hash])

	const masked = civilId.length === 12 ? `********${civilId.slice(-4)}` : ""

	const handleCheck = async () => {
		if (!/^\d{12}$/.test(civilId)) {
			setStatus("invalid")
			return
		}
		setLoading(true)
		try {
			const res = await lookupTicket(civilId)
			setValidUntil(res.validUntil ?? "")
			setStatus(res.status)
		} finally {
			setLoading(false)
		}
	}

	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="ticket-page">
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg16.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-9 m-auto">
									<div className="heading1 text-center">
										<h1>Annual Ticket</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>Booking</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/*===== ANNUAL TICKET (PDF page 9) =======*/}
					<div className="pricing-lan-section-area sp1 tp-area">
						<div className="container">
							<div className="row g-5 align-items-start">
								<div className="col-lg-6">
									<div className="heading2">
										<h2 className="text-anime-style-3">One Ticket. Five Programmes. One Year of Experiences.</h2>
										<div className="space16" />
										<p className="tp-lead">
											The Oruma Events Annual Ticket provides access to the five scheduled programmes during the
											ticket-validity period.
										</p>
									</div>

									<div className="price-card" data-aos="fade-up" data-aos-duration={800}>
										<p className="tp-label">Annual Ticket Price</p>
										<p className="tp-price">KWD 2.500</p>
										<p className="tp-includes">Your Annual Ticket includes</p>
										<ul>
											{included.map((t) => (
												<li key={t}><i className="fa-solid fa-check" />{t}</li>
											))}
										</ul>
										<div className="btn-area1">
											<Link href="/booking" className="vl-btn1">Buy Annual Ticket</Link>
										</div>
									</div>
									<Link href="/refund-policy" className="tp-refund">Refund questions? See the Subscription &amp; Refund Policy →</Link>
								</div>

								<div className="col-lg-6">
									<div className="heading2">
										<h2 className="how-title">How it works</h2>
									</div>
									{steps.map((s, i) => (
										<div className="step-card" key={s.title} data-aos="fade-left" data-aos-duration={700 + i * 120}>
											<div className="step-no">{i + 1}</div>
											<div>
												<h5>{s.title}</h5>
												<p>{s.text}</p>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>

					{/*===== CHECK TICKET STATUS (PDF page 10) =======*/}
					<div className="sp1 tp-area status-area" id="ticket-status">
						<div className="container">
							<div className="row g-5 align-items-start">
								<div className="col-lg-6">
									<div className="heading2">
										<h2 className="text-anime-style-3">Quickly Check Your Annual Ticket</h2>
										<div className="space16" />
										<p>Use the Ticket Status facility to check whether your Annual Ticket is currently active.</p>
									</div>
									<div className="space24" />
									<div className="status-card">
										<h5>Enter your Kuwait Civil ID Number</h5>
										<input
											type="text"
											inputMode="numeric"
											maxLength={12}
											placeholder="Civil ID Number (12 digits)"
											value={civilId}
											onChange={(e) => {
												setCivilId(e.target.value.replace(/\D/g, ""))
												setStatus("idle")
											}}
											onKeyDown={(e) => e.key === "Enter" && handleCheck()}
										/>
										<div className="btn-area1">
											<button type="button" className="vl-btn1" onClick={handleCheck} disabled={loading}>
												{loading ? "Checking…" : "Check Status"}
											</button>
										</div>
										<p className="privacy-note">
											<i className="fa-solid fa-lock" />
											<span>Your Civil ID is used only for ticket verification. <Link href="/privacy-notice">Privacy Notice</Link></span>
										</p>

										{status === "valid" && (
											<div className="result-box valid">
												<p className="rb-title">Valid Ticket</p>
												<p>Your Annual Ticket is active and valid until {validUntil || "[validity date]"}.</p>
												<p className="rb-id">Civil ID: {masked}</p>
											</div>
										)}
										{status === "expired" && (
											<div className="result-box expired">
												<p className="rb-title">Expired Ticket</p>
												<p>Your Annual Ticket is no longer valid. Please check your ticket details or contact Oruma Events for assistance.</p>
												<p className="rb-id">Civil ID: {masked}</p>
											</div>
										)}
										{status === "none" && (
											<div className="result-box none">
												<p className="rb-title">No Ticket Found</p>
												<p>We could not find an Annual Ticket matching the information entered. Please check the Civil ID number and try again.</p>
												<p className="rb-id">Civil ID: {masked}</p>
											</div>
										)}
										{status === "invalid" && (
											<div className="result-box invalid">
												<p className="rb-title">Invalid Entry</p>
												<p>Please enter a valid 12-digit Kuwait Civil ID number.</p>
											</div>
										)}
									</div>
								</div>

								<div className="col-lg-6">
									<div className="heading2">
										<h2 className="how-title">Status messages</h2>
									</div>
									<div className="badge-list">
										<div className="badge-row">
											<span className="badge-pill valid">Valid Ticket</span>
											<p>Your Annual Ticket is active and valid until [validity date].</p>
										</div>
										<div className="badge-row">
											<span className="badge-pill expired">Expired Ticket</span>
											<p>Your Annual Ticket is no longer valid. Please check your ticket details or contact Oruma Events for assistance.</p>
										</div>
										<div className="badge-row">
											<span className="badge-pill none">No Ticket Found</span>
											<p>We could not find an Annual Ticket matching the information entered. Please check the Civil ID number and try again.</p>
										</div>
										<div className="badge-row">
											<span className="badge-pill invalid">Invalid Entry</span>
											<p>Please enter a valid 12-digit Kuwait Civil ID number.</p>
										</div>
										<div className="mask-note">
											For privacy, results mask most digits: <strong>Civil ID: ********1234</strong>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/*===== CTA AREA STARTS =======*/}
					<Section9 />
					{/*===== CTA AREA ENDS =======*/}
				</div>
			</Layout>
		</>
	)
}