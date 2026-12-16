import Link from "@/components/common/Link"

const styles = `
.hero1-section-area { position: relative; overflow: hidden; }
.hero1-section-area .bg1 { position: absolute; inset: 0; z-index: 0; }
.hero1-section-area .bg1 .header-bg1 { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.hero1-section-area .container { position: relative; z-index: 1; }

/* Stats row */
.hero1-section-area .hero1-stats { display: flex; flex-wrap: wrap; gap: 20px 40px; margin: 0; padding: 0; list-style: none; color: #fff; }
.hero1-section-area .hero1-stats li { padding-left: 16px; border-left: 2px solid #fff; }
.hero1-section-area .hero1-stats .stat-value,
.hero1-section-area .hero1-stats .stat-label { color: #fff; }
.hero1-section-area .hero1-stats .stat-value { display: block; font-size: 40px; font-weight: 700; line-height: 1.1; }
.hero1-section-area .hero1-stats .stat-label { display: block; font-size: 15px; line-height: 1.4; margin-top: 4px; }

@media (max-width: 575px) {
	.hero1-section-area .hero1-stats { gap: 16px 28px; }
	.hero1-section-area .hero1-stats .stat-value { font-size: 32px; }
}

/* Large screens (1700px+) */
@media (min-width: 1700px) {
	.hero1-section-area { min-height: 940px; }
	.hero1-section-area .container { max-width: 1560px; }
	.hero1-section-area .hero1-header h1 { font-size: 72px !important; line-height: 1.3 !important; }
	.hero1-section-area .hero1-header p { font-size: 20px !important; line-height: 1.7 !important; }
	.hero1-section-area .vl-btn1,
	.hero1-section-area .vl-btn2 { font-size: 18px !important; padding: 18px 32px !important; }
	.hero1-section-area .images-content-area { padding: 28px 32px !important; }
	.hero1-section-area .images-content-area h3 { font-size: 36px !important; }
	.hero1-section-area .images-content-area p,
	.hero1-section-area .images-content-area a { font-size: 18px !important; }
	.hero1-section-area .images-content-area p { line-height: 1.7 !important; }
	.hero1-section-area .hero1-stats .stat-value { font-size: 48px; }
	.hero1-section-area .hero1-stats .stat-label { font-size: 17px; }
}

/* Extra large (2000px+) */
@media (min-width: 2000px) {
	.hero1-section-area { min-height: 1080px; }
	.hero1-section-area .container { max-width: 1840px; }
	.hero1-section-area .hero1-header h1 { font-size: 88px !important; line-height: 1.3 !important; }
	.hero1-section-area .hero1-header p { font-size: 24px !important; line-height: 1.7 !important; }
	.hero1-section-area .vl-btn1,
	.hero1-section-area .vl-btn2 { font-size: 21px !important; padding: 22px 40px !important; }
	.hero1-section-area .images-content-area { padding: 34px 40px !important; }
	.hero1-section-area .images-content-area h3 { font-size: 44px !important; }
	.hero1-section-area .images-content-area p,
	.hero1-section-area .images-content-area a { font-size: 22px !important; }
	.hero1-section-area .images-content-area p { line-height: 1.7 !important; }
	.hero1-section-area .hero1-stats .stat-value { font-size: 58px; }
	.hero1-section-area .hero1-stats .stat-label { font-size: 20px; }
}

/* 2560 x 1440 screens */
@media (min-width: 2500px) {
	.hero1-section-area { min-height: 90vh; display: flex; align-items: center; }
	.hero1-section-area .container { width: 100%; max-width: 2200px; }
	.hero1-section-area .hero1-header h1 { font-size: 108px !important; line-height: 1.3 !important; }
	.hero1-section-area .hero1-header p { font-size: 29px !important; line-height: 1.7 !important; }
	.hero1-section-area .vl-btn1,
	.hero1-section-area .vl-btn2 { font-size: 26px !important; padding: 26px 50px !important; }
	.hero1-section-area .images-content-area { padding: 44px 52px !important; }
	.hero1-section-area .images-content-area h3 { font-size: 54px !important; }
	.hero1-section-area .images-content-area p,
	.hero1-section-area .images-content-area a { font-size: 27px !important; }
	.hero1-section-area .images-content-area p { line-height: 1.7 !important; }
	.hero1-section-area .hero1-stats .stat-value { font-size: 72px; }
	.hero1-section-area .hero1-stats .stat-label { font-size: 24px; }
}
`

const stats = [
	{ value: "9", label: "Business activities" },
	{ value: "1", label: "Annual Ticket" },
	{ value: "5", label: "Annual programmes" },
]

export default function Section1() {
	return (
		<>
			<style>{styles}</style>

			<div className="hero1-section-area">
				<div className="bg1">
					<img src="/assets/img/bg/header-bg2.png" alt="" className="header-bg1" />
				</div>
				<div className="container">
					<div className="row">
						<div className="col-lg-6">
							<div className="hero1-header heading1">
								<h5 data-aos="fade-left" data-aos-duration={800}>EVENTS • EXHIBITIONS • CONFERENCES • TICKETING</h5>
								<div className="space16" />
								<h1 className="text-anime-style-3">
									Professional Events &<br className="d-lg-block d-none" />
									Programmes
								</h1>
								<div className="space16" />
								<p data-aos="fade-left" data-aos-duration={900}>
									Oruma National Company organises and manages events, <br className="d-lg-block d-none" />
									exhibitions, conferences and entertainment ticketing in Kuwait, <br className="d-lg-block d-none" />
									including our flagship Annual Ticket programme.
								</p>
								<div className="space32" />
								<div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
									<Link href="/booking" className="vl-btn1">Buy Ticket</Link>
									<Link href="/event" className="vl-btn2">Explore Programmes</Link>
								</div>
								<div className="space32" />
								<ul className="hero1-stats" data-aos="fade-up" data-aos-duration={1200}>
									{stats.map((s) => (
										<li key={s.label}>
											<span className="stat-value">{s.value}</span>
											<span className="stat-label">{s.label}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
						<div className="col-lg-5">
							<div className="header-images">

								<div className="images-content-area" data-aos="fade-up" data-aos-duration={900}>
									<h3>Ticket</h3>
									<div className="space20" />
									<Link href="/pricing-plan">KWD 2.500</Link>
									<div className="space18" />
									<Link href="/event">One ticket. Five programmes.</Link>
									<div className="space16" />
									<p>Healthy Lifestyle for Expatriates, Smart Investments, Family &amp; Mental Wellbeing &amp; Art of Parenting.</p>
								</div>
							</div>
						</div>

					</div>
				</div>
			</div>

		</>
	)
}