import { useState } from "react"
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"

// address of the contact API on Render (set VITE_API_URL in Vercel and in a local .env.local)
const API_URL = import.meta.env.VITE_API_URL as string | undefined

const enquiryTypes = [
	"Ticket",
	"Ticket Status",
	"Healthy Lifestyle for Expatriates",
	"Personal Excellence | Meaningful Living",
	"Smart Investments",
	"Family & Mental Wellbeing",
	"Art of Parenting",
	"Other Enquiry",
]

// Replace these placeholders with the official details
const EMAIL = "support@oruma.events"
const PHONE = "6566 3152"
const PHONE_HREF = "tel:+96565663152"
const LOCATION = [
	"Boubyan Complex",
	"Floor 1 - Office No 25",
	"Dhajeej, Block No 1",
	"Building No 72, Kuwait.",
]
const HOURS = "10 Am-7 Pm"

const styles = `
.contact2-bg-section .contact-boxarea .text { text-align: left; }
.contact2-bg-section .contact-boxarea .text a { display: block; text-align: left; }
`

export default function Contact() {
	// `website` is a hidden spam-trap field; real visitors never fill it
	const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    type: enquiryTypes[0],
    message: "",
    website: ""
})
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
	const [serverError, setServerError] = useState("")
	const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }))

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		const err: Record<string, string> = {}
		if (!form.name.trim()) err.name = "Please enter your name."
		if (form.mobile.replace(/\D/g, "").length < 8) err.mobile = "Please enter a valid contact number."
		if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address."
		if (!form.message.trim()) err.message = "Please tell us how we can help."
		setErrors(err)
		if (Object.keys(err).length) return

		if (!API_URL) {
			setServerError("The contact service is not set up yet.")
			setStatus("error")
			return
		}

		setStatus("sending")
		setServerError("")
		const controller = new AbortController()
		// a sleeping free Render service can take about a minute to wake up
		const timer = setTimeout(() => controller.abort(), 70000)
		try {
			const res = await fetch(`${API_URL}/api/contact`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
				signal: controller.signal,
			})
			const data = await res.json().catch(() => ({}))
			if (!res.ok) {
				setServerError(data.error || "We could not send your enquiry. Please try again.")
				setStatus("error")
				return
			}
			setStatus("sent")
		} catch {
			setServerError("We could not reach the server. Please try again in a moment.")
			setStatus("error")
		} finally {
			clearTimeout(timer)
		}
	}

	// the template adds margin-top:16px to inputs, so field labels pull up by 8px
	const label: React.CSSProperties = { display: "block", fontWeight: 700, marginTop: 16, marginBottom: -8 }
	const groupLabel: React.CSSProperties = { display: "block", fontWeight: 700, marginTop: 16, marginBottom: 12 }
	const error: React.CSSProperties = { display: "block", color: "#d93025", fontSize: 14, marginTop: 6 }

	return (
		<>
			<style>{styles}</style>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading1 text-center">
										<h1>Contact Us</h1>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/*===== HERO AREA ENDS =======*/}
					{/*===== CONTACT FORM STARTS =======*/}
					<div className="contact-inner-section sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-6">
									<div className="img1 image-anime">
										<img src="/assets/img/all-images/contact/contact-img4.png" alt="" />
									</div>
								</div>
								<div className="col-lg-6" data-aos="zoom-in" data-aos-duration={1000}>
									<div className="contact4-boxarea">
										{status === "sent" ? (
											<>
												<h3>Enquiry sent</h3>
												<div className="space8" />
												<p>Thank you, {form.name.split(" ")[0]}. The Oruma Events team will get back to you soon.</p>
											</>
										) : (
											<form onSubmit={handleSubmit} noValidate>
												{/* spam trap: hidden from people, bots tend to fill it */}
											<input
												type="text"
												name="company_website"
												value={form.website}
												onChange={(e) => set("website", e.target.value)}
												tabIndex={-1}
												autoComplete="new-password"
												aria-hidden="true"
												style={{
													position: "fixed",
													left: "-10000px",
													top: "-10000px",
													width: "1px",
													height: "1px",
													opacity: 0,
													pointerEvents: "none"
												}}
											/>
												<h3 className="text-anime-style-3">We&apos;re Here to Help</h3>
												<div className="space8" />
												<p>
													Have a question about a Ticket, programme, registration or event? Contact the Oruma
													Events team and we will be happy to assist.
												</p>
												<div className="row">
													<div className="col-lg-12">
														<div className="input-area">
															<label htmlFor="c-name" style={label}>Full Name</label>
															<input id="c-name" type="text" placeholder="Enter your name" value={form.name} onChange={(e) => set("name", e.target.value)} />
															{errors.name && <small style={error}>{errors.name}</small>}
														</div>
													</div>
													<div className="col-lg-6 col-md-6">
														<div className="input-area">
															<label htmlFor="c-mobile" style={label}>Mobile Number</label>
															<input id="c-mobile" type="tel" placeholder="Enter your contact number" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} />
															{errors.mobile && <small style={error}>{errors.mobile}</small>}
														</div>
													</div>
													<div className="col-lg-6 col-md-6">
														<div className="input-area">
															<label htmlFor="c-email" style={label}>Email Address</label>
															<input
															id="c-email"
															name="email"
															type="email"
															autoComplete="email"
															placeholder="Enter your email address"
															value={form.email}
															onChange={(e) => set("email", e.target.value)}
														/>
															{errors.email && <small style={error}>{errors.email}</small>}
														</div>
													</div>
													<div className="col-lg-12">
														<div className="input-area">
															<span style={groupLabel} id="c-type">Your Enquiry</span>
															<div role="radiogroup" aria-labelledby="c-type" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
																{enquiryTypes.map((t) => {
																	const active = form.type === t
																	return (
																		<button
																			type="button"
																			key={t}
																			role="radio"
																			aria-checked={active}
																			onClick={() => set("type", t)}
																			style={{
																				padding: "9px 18px",
																				borderRadius: 999,
																				border: "1px solid " + (active ? "#FFBA00" : "#cfcfcf"),
																				background: active ? "#FFBA00" : "#fff",
																				color: "#1A1719",
																				fontWeight: active ? 700 : 500,
																				cursor: "pointer",
																			}}
																		>
																			{t}
																		</button>
																	)
																})}
															</div>
														</div>
													</div>
													<div className="col-lg-12">
														<div className="input-area">
															<label htmlFor="c-message" style={label}>Message</label>
															<textarea id="c-message" rows={4} placeholder="Tell us how we can help." value={form.message} onChange={(e) => set("message", e.target.value)} />
															{errors.message && <small style={error}>{errors.message}</small>}
														</div>
													</div>
													<div className="col-lg-12">
														<div className="space24" />
														{status === "error" && <small style={error}>{serverError}</small>}
														<div className="input-area text-end">
															<button type="submit" className="vl-btn1" disabled={status === "sending"}>
																{status === "sending" ? "Sending…" : "Send Enquiry"}
															</button>
														</div>
													</div>
												</div>
											</form>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
					{/*===== CONTACT FORM ENDS =======*/}
					{/*===== CONTACT DETAILS STARTS =======*/}
					<div className="contact2-bg-section">
						<div className="img1">
							<img src="/assets/img/all-images/contact/contact-img1.png" alt="" className="contact-img1" />
						</div>
						<div className="container">
							<div className="row">
								<div className="col-lg-6">
									<div className="space48" />
									<div className="row">
										<div className="col-lg-6 col-md-6">
											<div className="contact-boxarea" data-aos="zoom-in" data-aos-duration={900}>
												<div className="icons">
													<img src="/assets/img/icons/mail1.svg" alt="" />
												</div>
												<div className="text">
													<h5>Email</h5>
													<div className="space14" />
													<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
												</div>
											</div>
											<div className="space18" />
											<div className="contact-boxarea" data-aos="zoom-in" data-aos-duration={1000}>
												<div className="icons">
													<img src="/assets/img/icons/location1.svg" alt="" />
												</div>
												<div className="text">
													<h5>Location</h5>
													<div className="space14" />
													<Link href="/#" style={{ display: "block", textAlign: "left" }}>
														{LOCATION.map((line) => (
															<span key={line} style={{ display: "block", textAlign: "left" }}>{line}</span>
														))}
													</Link>
												</div>
											</div>
										</div>
										<div className="col-lg-6 col-md-6">
											<div className="space20 d-md-none d-block" />
											<div className="contact-boxarea" data-aos="zoom-in" data-aos-duration={1000}>
												<div className="icons">
													<img src="/assets/img/icons/phn1.svg" alt="" />
												</div>
												<div className="text">
													<h5>Mobile/WhatsApp</h5>
													<div className="space14" />
													<a href={PHONE_HREF}>{PHONE}</a>
												</div>
											</div>
											<div className="space18" />
											<div className="contact-boxarea" data-aos="zoom-in" data-aos-duration={1200}>
												<div className="icons">
													<img src="/assets/img/icons/clock1.svg" alt="" />
												</div>
												<div className="text">
													<h5>Working Hours</h5>
													<div className="space14" />
													<Link href="/#">{HOURS}</Link>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="mapouter">
							<div className="gmap_canvas">
								<iframe src={`https://www.google.com/maps?q=${encodeURIComponent(LOCATION.join(", "))}&output=embed`} width={600} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
							</div>
						</div>
					</div>
					<div className="space100 d-lg-block d-none" />
					<div className="space50 d-lg-none d-block" />
					{/*===== CONTACT DETAILS ENDS =======*/}

				</div>
			</Layout>
		</>
	)
}