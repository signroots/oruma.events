import Countdown from '@/components/elements/Countdown'
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'

const programmes = [
	{
		slug: "healthy-lifestyle-for-expatriates",
		title: "Healthy Lifestyle for Expatriates",
		period: "January – March",
		image: "/assets/img/all-images/programms/healthy.jpg",
		text: "Practical, easy-to-understand guidance on everyday health and wellbeing.",
	},
	{
		slug: "personal-excellence-meaningful-living",
		title: "Personal Excellence | Meaningful Living",
		period: "March – April",
		image: "/assets/img/all-images/programms/personal-excellence.jpg",
		text: "Personal transformation, purposeful living and continuous growth.",
	},
	{
		slug: "smart-investments",
		title: "Smart Investments",
		period: "August – September",
		image: "/assets/img/all-images/programms/investments.jpg",
		text: "Guidance on saving and investing in Kerala's projects, industries and start-ups.",
	},
	{
		slug: "family-and-mental-wellbeing",
		title: "Family & Mental Wellbeing",
		period: "October – December",
		image: "/assets/img/all-images/programms/family.jpg",
		focus: "50% 40%",
		text: "Guidance on family relationships, communication and emotional wellbeing.",
	},
	{
		slug: "art-of-parenting",
		title: "Art of Parenting",
		period: "Date to be announced",
		image: "/assets/img/all-images/programms/parenting.jpg",
		text: "Understanding children, guiding teenagers and strengthening family bonds.",
	},
]

const styles = `
/* equal-height cards with even inner spacing */
.programme-grid .tabs-widget-boxarea {
	height: 100%;
	margin: 0;
	display: flex;
	flex-direction: column;
	padding: 16px 16px 28px;
	overflow: hidden;
}

/* image */
.programme-grid .tabs-widget-boxarea .img1 {
	margin: 0 0 22px;
	overflow: hidden;
	border-radius: 8px;
}
.programme-grid .tabs-widget-boxarea .img1 img {
	display: block;
	transition: transform .4s ease;
}
.programme-grid .tabs-widget-boxarea:hover .img1 img { transform: scale(1.05); }

/* content: stack evenly, button pinned to the bottom */
.programme-grid .tabs-widget-boxarea .content-area {
	display: flex;
	flex-direction: column;
	flex: 1;
	padding: 0 8px;
}

/* date: shown as a pill under the image */
.programme-grid .tabs-widget-boxarea .content-area ul {
	position: static !important;
	margin: 0 0 14px !important;
	padding: 0 !important;
	list-style: none;
}
.programme-grid .tabs-widget-boxarea .content-area ul li { display: inline-block; }
.programme-grid .tabs-widget-boxarea .content-area ul li a {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 6px 14px;
	border: 1px solid currentColor;
	border-radius: 999px;
	font-size: 14px;
	line-height: 1.4;
}
.programme-grid .tabs-widget-boxarea .content-area ul li a img {
	width: 16px;
	height: 16px;
}

/* title and text */
.programme-grid .tabs-widget-boxarea .content-area .head {
	display: block;
	line-height: 1.35;
}
.programme-grid .tabs-widget-boxarea .content-area p { flex: 1; margin-bottom: 0; }
.programme-grid .tabs-widget-boxarea .content-area .btn-area1 { margin-top: auto; }
`

export default function Event() {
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
					<div className="event1-section-area sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-8 m-auto">
									<div className="event-header heading2 space-margin60 text-center">
										<h5 data-aos="fade-left" data-aos-duration={800}>Planned programme periods</h5>
										<div className="space16" />
										<h2 className="text-anime-style-3">Annual Ticket Programmes</h2>
										<div className="space16" />
										<p>
											Your Annual Ticket gives access to five programmes planned for the year, from healthy
											living and personal growth to parenting, family relationships and wellbeing.
										</p>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-lg-12">
									{/* tab-content / tab-pane wrappers are kept because the template's card styles are scoped to them */}
									<div className="tab-content">
										<div className="tab-pane fade show active">
											{/* 3 cards per row on desktop, last 2 centred; 2 per row on tablet; 1 on mobile */}
											<div className="row g-4 justify-content-center programme-grid">
												{programmes.map((p, i) => (
													<div className="col-lg-4 col-md-6" key={p.slug}>
														<div className="tabs-widget-boxarea" data-aos="fade-up" data-aos-duration={800 + i * 150}>
															<div className="img1">
																<img
																	src={p.image}
																	alt={p.title}
																	style={{ width: "100%", height: 240, objectFit: "cover", objectPosition: p.focus ?? "center" }}
																/>
															</div>
															<div className="content-area">
																<ul>
																	<li>
																		<Link href={`/event/${p.slug}`}><img src="/assets/img/icons/calender1.svg" alt="" /> {p.period}</Link>
																	</li>
																</ul>
																<Link href={`/event/${p.slug}`} className="head">{p.title}</Link>
																<div className="space16" />
																<p>{p.text}</p>
																<div className="space32" />
																<div className="btn-area1">
																	<Link href={`/event/${p.slug}`} className="vl-btn1">View Programme Details</Link>
																</div>
															</div>
														</div>
													</div>
												))}
											</div>
										</div>
									</div>
									<p style={{ textAlign: "center", fontStyle: "italic", marginTop: 30 }}>
										Programme periods are indicative. Exact event dates, times and venues will be announced separately.
									</p>
									<p style={{ textAlign: "center" }}>
										<Link href="/refund-policy">Refund Policy →</Link>
									</p>
								</div>
							</div>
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