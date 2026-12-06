import Link from "@/components/common/Link"

const styles = `
.hero1-section-area { position: relative; overflow: hidden; }
.hero1-section-area .bg1 { position: absolute; inset: 0; z-index: 0; }
.hero1-section-area .bg1 .header-bg1 {
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
	display: block;
}
.hero1-section-area .container { position: relative; z-index: 1; }

@media (min-width: 1400px) {
	.hero1-section-area { min-height: 820px; }
}
@media (min-width: 1700px) {
	.hero1-section-area { min-height: 940px; }
}
@media (min-width: 2000px) {
	.hero1-section-area { min-height: 1080px; }
}
	@media (min-width: 2000px) {
	.hero1-section-area { min-height: 1080px; }
}
@media (min-width: 2500px) {
	.hero1-section-area { min-height: 1300px; }
}
`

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
								<h5 data-aos="fade-left" data-aos-duration={800}><img src="/assets/img/icons/sub-logo1.svg" alt="" />Culture • Learning • Wellbeing • Togetherness</h5>
								<div className="space16" />
								<h1 className="text-anime-style-3">
									A Year of Culture, <br className="d-lg-block d-none" />
									Learning and Togetherness
								</h1>
								<div className="space16" />
								<p data-aos="fade-left" data-aos-duration={900}>
									Welcome to Oruma Events, a community platform created to bring <br className="d-lg-block d-none" />
									expatriate families and individuals together through meaningful <br className="d-lg-block d-none" />
									programmes throughout the year.
								</p>
								<div className="space32" />
								<div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
									<Link href="/pricing-plan" className="vl-btn1">Buy Annual Ticket</Link>
									<Link href="/event" className="vl-btn2">Explore Programmes</Link>
								</div>
							</div>
						</div>
						<div className="col-lg-5">
							<div className="header-images">
								
								<div className="images-content-area" data-aos="fade-up" data-aos-duration={900}>
									<h3>Annual Ticket</h3>
									<div className="space12" />
									<Link href="/pricing-plan">KWD 2.500</Link>
									<div className="space12" />
									<Link href="/event">One ticket. Four programmes. One year.</Link>
									<div className="space16" />
									<p>Healthy Lifestyle for Expatriates, Eid Ishal Evening, Onam Musical Evening and Family &amp; Mental Wellbeing.</p>
								</div>
							</div>
						</div>
						<div className="col-lg-1">
							{/* Static boxes replace the Countdown (no confirmed event date yet) */}
							<div className="timer">
								<div className="time-box"><span className="time-value">1</span><br />Ticket</div>
								<div className="space14" />
								<div className="time-box"><span className="time-value">4</span><br />Events</div>
								<div className="space14" />
								<div className="time-box"><span className="time-value">1</span><br />Year</div>
							</div>
						</div>
					</div>
				</div>
			</div>

		</>
	)
}