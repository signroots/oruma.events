import Countdown from '@/components/elements/Countdown'
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'


const programmes = [
	{
		title: "Healthy Lifestyle for Expatriates",
		period: "January – March*",
		image: "/assets/img/all-images/programms/healthy.jpg",
		tagline: "Practical, easy-to-understand guidance on everyday health and wellbeing.",
		description:
			"Living away from home can make it challenging to maintain healthy routines. This programme provides practical, easy-to-understand guidance to help expatriates take better care of their everyday health and wellbeing.",
		heading: "What the programme covers",
		list: [
			"Healthy eating and balanced daily habits",
			"Physical activity and an active lifestyle",
			"Preventive health awareness and regular health checks",
			"Sleep, rest and stress management",
			"Understanding common lifestyle-related health risks",
			"Simple ways to improve day-to-day wellbeing",
		],
		note: "Health sessions are intended for general awareness and education and are not a substitute for individual medical advice, diagnosis or treatment.",
	},
	{
		title: "Eid Ishal Evening",
		period: "March – April*",
		image: "/assets/img/all-images/programms/gathering.jpg",
		tagline: "Celebrate the spirit of Eid through an evening of music, culture and community togetherness.",
		description:
			"Eid Ishal Evening brings the community together for an enjoyable cultural programme featuring Malayalam songs, musical performances and entertainment suitable for the occasion.",
		heading: "What to expect",
		list: [
			"Malayalam musical performances",
			"Cultural entertainment",
			"Community interaction",
			"A welcoming event for families",
			"An opportunity to celebrate Eid together",
		],
	},
	{
		title: "Onam Musical Evening",
		period: "August – September*",
		image: "/assets/img/all-images/programms/musical.jpg",
		tagline: "Celebrate Onam with a colourful evening of music, tradition and community spirit.",
		description:
			"The Onam Musical Evening brings together Malayalam music and cultural entertainment in a welcoming setting for the expatriate community.",
		heading: "Programme highlights",
		list: [
			"Musical performances",
			"Malayalam songs and entertainment",
			"Onam-themed cultural activities",
			"Opportunities for community interaction",
			"A welcoming programme for families and individuals",
		],
	},
	{
		title: "Family & Mental Wellbeing",
		period: "October – December*",
		image: "/assets/img/all-images/programms/family.jpg",
		tagline: "Strong relationships and good mental wellbeing are important parts of a healthy family life.",
		description:
			"This programme provides practical and easy-to-understand guidance on family relationships, communication and emotional wellbeing. It aims to encourage healthier communication and give families practical ideas for everyday life.",
		heading: "Topics may include",
		list: [
			"Building healthy family relationships",
			"Improving communication at home",
			"Managing everyday stress",
			"Maintaining a healthy work-life balance",
			"Supporting children and family members",
			"Recognising when additional professional support may be helpful",
		],
		note: "This programme is for general education and awareness and does not replace professional mental-health assessment, counselling or treatment.",
	},
]

export default function Event() {
	return (
		<>
			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg8.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading1 text-center">
										<h1>Events</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>Events</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/*===== HERO AREA ENDS =======*/}
					{/*===== EVENT AREA STARTS =======*/}
					<div className="event-team-area sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading2 text-center space-margin60">
										<h2>Four Exclusive Programmes</h2>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-lg-12 m-auto">
									<div className="event-widget-area">
										{programmes.map((p, i) => {
											const image = (
												<div className="img1">
													<img src={p.image} alt={p.title} style={{ width: "100%", height: 420, objectFit: "cover", borderRadius: 8 }} />
												</div>
											)
											const content = (
												<div className="content-area">
													<ul>
														<li>
															<Link href="/#"><img src="/assets/img/icons/calender1.svg" alt="" />{p.period}</Link>
														</li>
													</ul>
													<div className="space20" />
													<Link href="/event-single" className="head">{p.title}</Link>
													<div className="space16" />
													<p><strong>{p.tagline}</strong></p>
													<div className="space12" />
													<p>{p.description}</p>
													<div className="space20" />
													<h6 style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.heading}</h6>
													<div className="space12" />
													<ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
														{p.list.map((t) => (
															<li key={t} style={{ display: "block", marginBottom: 8 }}>
																<img src="/assets/img/icons/check2.svg" alt="" style={{ width: 20, height: 20, marginRight: 10, verticalAlign: "middle" }} />
																{t}
															</li>
														))}
													</ul>
													{p.note && (
														<>
															<div className="space12" />
															<p><small><strong>Please note:</strong> {p.note}</small></p>
														</>
													)}
													<div className="space24" />
													<div className="btn-area1">
														<Link href="/pricing-plan" className="vl-btn1"><span className="demo">Book Now</span></Link>
													</div>
												</div>
											)
											return (
												<div key={p.title}>
													<div className="row">
														<div className="col-lg-10 m-auto">
															<div className="event2-boxarea box1">
																<h1 className="active">{String(i + 1).padStart(2, "0")}</h1>
																<div className="row align-items-center">
																	{i % 2 === 0 ? (
																		<>
																			<div className="col-lg-5">{image}</div>
																			<div className="col-lg-1" />
																			<div className="col-lg-6">{content}</div>
																		</>
																	) : (
																		<>
																			<div className="col-lg-6" style={{ paddingRight: 40 }}>
																				{content}
																				<div className="space30 d-lg-none d-block" />
																			</div>
																			<div className="col-lg-1" />
																			<div className="col-lg-5">{image}</div>
																		</>
																	)}
																</div>
															</div>
														</div>
													</div>
													<div className="space48" />
												</div>
											)
										})}
									</div>
								</div>
							</div>
							<p style={{ textAlign: "center", fontStyle: "italic" }}>
								*Programme periods are indicative. Exact event dates, times and venues will be announced separately.
							</p>
						</div>
					</div>
					{/*===== EVENT AREA ENDS =======*/}
					{/*===== CTA AREA STARTS =======*/}
					<Section9 />
					{/*===== CTA AREA ENDS =======*/}
					{/*===== CTA AREA STARTS =======*/}
					<div className="cta1-section-area d-lg-none d-block">
						<div className="container">
							<div className="row">
								<div className="col-lg-10 m-auto">
									<div className="cta1-main-boxarea">
										<div className="timer-btn-area">
										<Countdown />
											<div className="btn-area1">
												<Link href="/pricing-plan" className="vl-btn1">Buy Ticket</Link>
											</div>
										</div>
										<ul>
											<li>
												<Link href="/#"><img src="/assets/img/icons/calender1.svg" alt="" />30 January 2025 - 6pm to 11:30pm</Link>
											</li>
											<li className="m-0">
												<Link href="/#"><img src="/assets/img/icons/location1.svg" alt="" />Secret Location In The UK</Link>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

			</Layout>
		</>
	)
}