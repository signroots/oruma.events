import Countdown from '@/components/elements/Countdown'
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"

const programme = {
	title: "Personal Excellence | Meaningful Living",
	period: "23rd April 2027",
	image: "/assets/img/all-images/programms/personal-excellence.jpg",
	intro: "Personal transformation, purposeful living and continuous growth can help us lead more meaningful lives.",
	about: "Personal transformation, purposeful living and continuous growth can help us lead more meaningful lives.",
	heading: "The concept in brief",
	list: [
		"Life is not merely about achieving success or accumulating wealth. It is also about developing our character, living with purpose and creating a positive and meaningful impact on the world around us.",
		"In today's rapidly changing world, every individual needs to continually develop their abilities, strengthen their mindset, acquire essential life skills and equip themselves to face emerging challenges.",
		"Our true character is reflected in how we think, live, work, build relationships and fulfil our responsibilities.",
	],
	note: "",
	// fill these in when confirmed
	date: "",
	time: "",
	platform: "Online",
	speaker: {
		name: "Dr. Alif Shukoor",
		role: "Education Strategist · Curriculum Specialist · Arabic–English Translation & Communication Expert · Trainer",
		bio: "An educator, academic leader, and bilingual communication specialist based in Doha, Qatar. Currently a Teacher Instructor at Shantiniketan Indian School and Academic & Operations Director at Education Board – CIC Qatar, with prior experience as Press Secretary & Interpreter to the Ambassador at the Embassy of India in Kuwait, Education Specialist (R&D) at Al Najat Charity, and Head of the Department of Islamic Studies at AJAS College. His work focuses on curriculum design, teacher training, simplifying complex concepts, student-centered assessment, and strategic Arabic–English communication.",
		photo: "/assets/img/all-images/programms/dr-alif-shukoor.jpg",
	},
}

const TBA = "To be announced"

const styles = `
.prog-detail .inner-page-header .heading1 span { color: #fff !important; }

.prog-detail .detail-img img { display: block; width: 100%; height: 420px; object-fit: cover; border-radius: 8px; }
.prog-detail .detail-card { height: 100%; padding: 24px; border: 1px solid rgba(0, 0, 0, .12); border-radius: 8px; }
.prog-detail .detail-card h5 { margin-bottom: 12px; }
.prog-detail .info-label { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; margin: 0 0 4px; }
.prog-detail .info-value { font-weight: 700; margin: 0; }
.prog-detail .info-item { padding: 10px 0; }
.prog-detail .detail-list { list-style: none; padding: 0; margin: 0; }
.prog-detail .detail-list li { display: block; margin-bottom: 10px; }
.prog-detail .detail-list img { width: 20px; height: 20px; margin-right: 10px; vertical-align: middle; }
.prog-detail .pager { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }

/* speaker panel (filled) */
.prog-detail .speaker-panel {
	display: flex; gap: 24px; align-items: stretch;
	padding: 16px; background: #0f4c45; border-radius: 6px;
}
.prog-detail .speaker-panel .speaker-photo {
	flex: 0 0 150px; width: 150px; min-height: 170px;
	object-fit: cover; object-position: center top; border-radius: 2px;
}
.prog-detail .speaker-panel .speaker-info { flex: 1; min-width: 0; }
.prog-detail .speaker-panel .speaker-label {
	margin: 0 0 4px; color: #f2a93b !important;
	font-size: 14px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
}
.prog-detail .speaker-panel .speaker-name {
	margin: 0 0 6px; color: #fff !important;
	font-family: Georgia, "Times New Roman", serif; font-size: 28px; font-weight: 700; line-height: 1.25;
}
.prog-detail .speaker-panel .speaker-role { margin: 0 0 8px; color: #f2a93b !important; font-size: 15px; font-weight: 700; }
.prog-detail .speaker-panel .speaker-bio { margin: 0; color: #fff !important; font-size: 15px; line-height: 1.5; }

@media (max-width: 575px) {
	.prog-detail .speaker-panel { flex-direction: column; }
	.prog-detail .speaker-panel .speaker-photo { width: 100%; flex-basis: auto; height: 260px; }
	.prog-detail .speaker-panel .speaker-name { font-size: 22px; }
}
`

export default function PersonalExcellence() {
	const p = programme

	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="prog-detail">
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-8 m-auto">
									<div className="heading1 text-center">
										<h1>{p.title}</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> </Link>
										<Link href="/event">Events <i className="fa-solid fa-angle-right" /> </Link>
										<span>{p.title}</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="event-team-area sp1">
						<div className="container">
							<div className="row align-items-center g-4">
								<div className="col-lg-6">
									<div className="detail-img">
										<img src={p.image} alt={p.title} />
									</div>
								</div>
								<div className="col-lg-6">
									<div className="heading2">
										<h2>{p.title}</h2>
										<div className="space16" />
										<p><strong>{p.intro}</strong></p>
										<div className="space20" />
										<div className="btn-area1" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
											<Link href="/booking" className="vl-btn1"><span className="demo">Buy Our Ticket</span></Link>
											<Link href="/booking" className="vl-btn1"><span className="demo">Check Ticket Status</span></Link>
										</div>
									</div>
								</div>
							</div>

							<div className="space40" />

							<div className="detail-card">
								<div className="row">
									<div className="col-lg-3 col-md-6 info-item">
										<p className="info-label">Planned programme period</p>
										<p className="info-value">{p.period}</p>
									</div>
									<div className="col-lg-3 col-md-6 info-item">
										<p className="info-label">Confirmed date</p>
										<p className="info-value">{p.date || TBA}</p>
									</div>
									<div className="col-lg-3 col-md-6 info-item">
										<p className="info-label">Time</p>
										<p className="info-value">{p.time || TBA}</p>
									</div>
									<div className="col-lg-3 col-md-6 info-item">
										<p className="info-label">Platform</p>
										<p className="info-value">{p.platform}</p>
									</div>
								</div>
							</div>
							<p style={{ fontStyle: "italic", marginTop: 12 }}>
								The planned programme period is provided for advance information. Please check this page for the confirmed event date, time and platform.
							</p>

							<div className="space30" />

							<div className="row g-4">
								<div className="col-lg-6">
									<div className="detail-card">
										<h5>About the Programme</h5>
										<p>{p.about}</p>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="detail-card">
										<h5>{p.heading}</h5>
										<ul className="detail-list">
											{p.list.map((t) => (
												<li key={t}>
													<img src="/assets/img/icons/check2.svg" alt="" />
													{t}
												</li>
											))}
										</ul>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="detail-card">
										<h5>Who Can Attend?</h5>
										<p>
											This programme is available to eligible Oruma Events Ticket holders. Any
											programme-specific registration or entry requirements will be communicated before the event.
										</p>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="detail-card">
										<h5>Important Information</h5>
										{p.note && <p><strong>Please note:</strong> {p.note}</p>}
										<p>
											Programme arrangements may be updated where necessary. Check this page for the latest
											date, time, platform and entry arrangements.
										</p>
									</div>
								</div>
							</div>

							<div className="space30" />

							{/* speaker */}
							<div className="speaker-panel">
								{p.speaker.photo && <img className="speaker-photo" src={p.speaker.photo} alt={p.speaker.name} />}
								<div className="speaker-info">
									<p className="speaker-label">Speaker</p>
									<p className="speaker-name">{p.speaker.name}</p>
									<p className="speaker-role">{p.speaker.role}</p>
									<p className="speaker-bio">{p.speaker.bio}</p>
								</div>
							</div>

							<div className="space40" />

							<div className="pager">
								<Link href="/event/healthy-lifestyle-for-expatriates">← Healthy Lifestyle for Expatriates</Link>
								<Link href="/event/smart-investments">Smart Investments →</Link>
							</div>

							<p style={{ textAlign: "center", marginTop: 30 }}>
								<Link href="/refund-policy">Refund Policy →</Link>
							</p>
						</div>
					</div>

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