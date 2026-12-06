import Link from "@/components/common/Link"

const highlights = [
	{ icon: "about-icon1", text: "Learn useful information for everyday life", href: "/programmes" },
	{ icon: "about-icon2", text: "Celebrate cultural occasions together", href: "/programmes" },
	{ icon: "about-icon1", text: "Build stronger community connections", href: "/about" },
]

const styles = `
.oruma-photos { position: relative; max-width: 600px; padding-bottom: 100px; }
.oruma-photos img { width: 100%; height: 100%; object-fit: cover; display: block; }
.oruma-photos .main { width: 80%; height: 440px; border-radius: 6px 80px 6px 6px; overflow: hidden; }
.oruma-photos .sm { position: absolute; right: 0; bottom: 0; width: 55%; height: 280px; border: 8px solid #fff; border-radius: 80px 6px 6px 6px; overflow: hidden; background: #fff; }
.oruma-badge { position: absolute; left: -18px; bottom: 24px; background: #FFBA00; color: #1d1a16; padding: 12px 20px; border-radius: 4px; font-weight: 700; box-shadow: 0 6px 0 #1d1a16; }

@media (max-width: 991px) {
	.oruma-photos { margin: 0 auto 56px; }
	.oruma-badge { left: 12px; }
}
@media (max-width: 575px) {
	.oruma-photos .main { height: 330px; border-top-right-radius: 56px; }
	.oruma-photos .sm { height: 210px; border-top-left-radius: 56px; }
}
`

export default function Section2() {
	return (
		<>
			<style>{styles}</style>
			<div className="about1-section-area sp1">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-6">
							<div className="oruma-photos">
								<div className="main">
									<img src="/assets/img/all-images/about/about-img3.png" alt="Community members in conversation" />
								</div>
								<div className="sm">
									<img src="/assets/img/all-images/programms/family.jpg" alt="A family sharing a happy moment" />
								</div>
								<div className="sm">
									<img src="/assets/img/all-images/programms/musical.jpg" alt="A community evening of music" />
								</div>
								<Link href="/pricing-plan" className="oruma-badge">Join an event</Link>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="about-header-area heading2">
								<h5 data-aos="fade-left" data-aos-duration={800}>About Us</h5>
								<div className="space16" />
								<h2 className="text-anime-style-3">Bringing the Community Together</h2>
								<div className="space16" />
								<p data-aos="fade-left" data-aos-duration={900}>
									Oruma Events is a community-focused initiative that brings expatriates and families together through
									programmes centred on culture, learning, healthy living and family wellbeing.
								</p>
								<div className="space12" />
								<p data-aos="fade-left" data-aos-duration={1000}>
									Throughout the year, we organise carefully selected programmes that combine useful information with
									enjoyable community experiences.
								</p>
								<div className="space32" />
								{highlights.map((h, i) => (
									<div key={h.text}>
										<div className="about-auhtor-box" data-aos="fade-left" data-aos-duration={1000 + i * 100}>
											<div className="icons">
												<img src={`/assets/img/icons/${h.icon}.svg`} alt="" />
											</div>
											<div className="text">
												<Link href={h.href}>{h.text}</Link>
											</div>
										</div>
										<div className="space20" />
									</div>
								))}
								<div className="space12" />
								<div className="btn-area1" data-aos="fade-left" data-aos-duration={1300}>
									<Link href="/about" className="vl-btn1">Learn More About Us</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}