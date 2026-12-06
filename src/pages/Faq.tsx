import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import { useState } from "react"

type FaqItem = { q: string; a: React.ReactNode }

const faqs: FaqItem[] = [
	{
		q: "What is the Oruma Events Annual Ticket?",
		a: "The Annual Ticket provides access to eligible Oruma Events programmes during the stated ticket-validity period.",
	},
	{
		q: "How much does the Annual Ticket cost?",
		a: "The current proposed landing page shows an Annual Ticket price of KWD 2.500.",
	},
	{
		q: "Which programmes are included?",
		a: "Healthy Lifestyle for Expatriates, Eid Ishal Evening, Onam Musical Evening and Family & Mental Wellbeing.",
	},
	{
		q: "Are the months shown confirmed event dates?",
		a: "No. The months shown are planned programme periods. Exact event dates, times and venues will be announced separately.",
	},
	{
		q: "How will I know the confirmed event date?",
		a: "Once confirmed, the date, time and venue will be published on the relevant Programme Details page and communicated through Oruma Events channels.",
	},
	{
		q: "How can I check whether my ticket is valid?",
		a: "Enter the requested information under Check Your Ticket Status and select Check Status.",
	},
	{
		q: "Can programme dates change?",
		a: "Yes. Programme arrangements may be updated where necessary. Check the relevant Programme Details page for the latest information.",
	},
	{
		q: "Who should I contact if I have a ticket problem?",
		a: (
			<>
				Use the <Link href="/contact">Contact Us</Link> page and select Annual Ticket or Ticket Status as the enquiry type.
			</>
		),
	},
]

const styles = `
.oruma-faq { --o-ink:#1d1a16; --o-muted:#5c564d; --o-gold:#FFBA00; --o-paper:#fffaf0; --o-line:#eadfc8; }
.oruma-faq .accordion-item { border: 1px solid var(--o-line); border-left: 5px solid var(--o-gold); border-radius: 6px; overflow: hidden; background: #fff; }
.oruma-faq .accordion-button { font-weight: 600; color: var(--o-ink); background: #fff; box-shadow: none; padding: 22px 24px; gap: 14px; }
.oruma-faq .accordion-button:not(.collapsed) { background: var(--o-paper); color: var(--o-ink); }
.oruma-faq .accordion-button:focus-visible { outline: 3px solid var(--o-gold); outline-offset: -3px; }
.oruma-faq .accordion-body { padding: 4px 24px 24px; background: var(--o-paper); }
.oruma-faq .accordion-body p { margin: 0; color: var(--o-muted); line-height: 1.75; }
.oruma-faq .accordion-body a { color: var(--o-ink); font-weight: 600; border-bottom: 2px solid var(--o-gold); }

.oruma-faq-help { margin-top: 70px; background: var(--o-ink); border-radius: 6px 70px 6px 6px; padding: clamp(28px, 5vw, 56px); display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between; }
.oruma-faq-help h3 { color: #fff; margin: 0 0 6px; font-size: clamp(22px, 2.6vw, 30px); }
.oruma-faq-help p { color: #e9e2d3; margin: 0; max-width: 52ch; }
`

export default function Faq() {
	const [open, setOpen] = useState<number | null>(0)
	const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i))

	const half = Math.ceil(faqs.length / 2)
	const columns = [faqs.slice(0, half), faqs.slice(half)]

	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="oruma-faq">
					{/*===== HEADER =======*/}
					<div className="inner-page-header" style={{ backgroundImage: 'url(assets/img/bg/header-bg15.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-9 m-auto">
									<div className="heading1 text-center">
										<h1>Frequently Asked Questions</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>FAQ</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/*===== FAQ AREA =======*/}
					<div className="faq-inner-section-area sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-7 m-auto">
									<div className="heading2 text-center space-margin60">
										<h5>FAQ</h5>
										<div className="space16" />
										<h2 className="text-anime-style-3">Frequently Asked Questions</h2>
									</div>
								</div>
							</div>

							<div className="row g-4">
								{columns.map((col, c) => (
									<div className="col-lg-6" key={c}>
										<div className="accordian-area">
											<div className="accordion">
												{col.map((item, j) => {
													const index = c * half + j
													const isOpen = open === index
													return (
														<div key={item.q}>
															<div className="accordion-item">
																<h2 className="accordion-header">
																	<button
																		className={isOpen ? "accordion-button" : "accordion-button collapsed"}
																		type="button"
																		aria-expanded={isOpen}
																		aria-controls={`faq-panel-${index}`}
																		onClick={() => toggle(index)}
																	>
																		{item.q}
																	</button>
																</h2>
																<div
																	id={`faq-panel-${index}`}
																	className={isOpen ? "accordion-collapse collapse show" : "accordion-collapse collapse"}
																>
																	<div className="accordion-body">
																		<p>{item.a}</p>
																	</div>
																</div>
															</div>
															{j < col.length - 1 && <div className="space20" />}
														</div>
													)
												})}
											</div>
										</div>
									</div>
								))}
							</div>

							<div className="oruma-faq-help">
								<div>
									<h3>Still need help with your ticket?</h3>
									<p>Contact us and choose Annual Ticket or Ticket Status as the enquiry type.</p>
								</div>
								<Link href="/contact" className="vl-btn1">Contact Us</Link>
							</div>
							
						</div>
					</div>
				</div>
			</Layout>
		</>
	)
}