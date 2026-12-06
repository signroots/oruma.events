import Link from "@/components/common/Link"

const programmes = [
	{
		title: "Healthy Lifestyle for Expatriates",
		period: "January – March",
		image: "/assets/img/all-images/programms/healthy.jpg",
		text: "Practical, easy-to-understand guidance on everyday health and wellbeing.",
		button: "View Programme Details",
	},
	{
		title: "Eid Ishal Evening",
		period: "March – April",
		image: "/assets/img/all-images/programms/gathering.jpg",
		focus: "50% 30%",
		text: "An evening of Malayalam songs, music and community togetherness.",
		button: "View Event Details",
	},
	{
		title: "Onam Musical Evening",
		period: "August – September",
		image: "/assets/img/all-images/programms/musical.jpg",
		text: "A colourful evening of music, tradition and community spirit.",
		button: "View Event Details",
	},
	{
		title: "Family & Mental Wellbeing",
		period: "October – December",
		image: "/assets/img/all-images/programms/family.jpg",
		focus: "50% 40%",
		text: "Guidance on family relationships, communication and emotional wellbeing.",
		button: "View Programme Details",
	},
]

const styles = `
.programme-grid .tabs-widget-boxarea { height: 100%; margin: 0; }
.programme-grid .tabs-widget-boxarea .content-area { padding-top: 20px; }
`

export default function Section3() {
	return (
		<>
			<style>{styles}</style>
			<div className="event1-section-area sp1">
				<div className="container">
					<div className="row">
						<div className="col-lg-6 m-auto">
							<div className="event-header heading2 space-margin60 text-center">
								<h5 data-aos="fade-left" data-aos-duration={800}>Planned programme periods</h5>
								<div className="space16" />
								<h2 className="text-anime-style-3">Four Exclusive Programmes</h2>
								<div className="space16" />
								<p>
									Your Annual Ticket gives access to four specially planned programmes during the year.
								</p>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-lg-12">
							{/* tab-content / tab-pane wrappers are kept (without the day tabs) because the template's card styles are scoped to them */}
							<div className="tab-content">
								<div className="tab-pane fade show active">
									<div className="row g-4 programme-grid">
										{programmes.map((p, i) => (
											<div className="col-lg-6 col-md-6" key={p.title}>
												<div className="tabs-widget-boxarea" data-aos="fade-up" data-aos-duration={800 + i * 150}>
													<div className="img1">
														<img
															src={p.image}
															alt={p.title}
															style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, objectPosition: p.focus ?? "center" }}
														/>
													</div>
													<div className="content-area">
														<ul>
															<li>
																<Link href="/event"><img src="/assets/img/icons/calender1.svg" alt="" /> {p.period}</Link>
															</li>
														</ul>
														<div className="space20" />
														<Link href="/event" className="head">{p.title}</Link>
														<div className="space16" />
														<p>{p.text}</p>
														<div className="space32" />
														<div className="btn-area1">
															<Link href="/event" className="vl-btn1">{p.button}</Link>
														</div>
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
							<p style={{ textAlign: "center", fontStyle: "italic", marginTop: 30 }}>
								*Programme periods are indicative. Exact event dates, times and venues will be announced separately.
							</p>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}