import Link from "@/components/common/Link"

const styles = `
.oruma-photos { position: relative; display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; max-width: 600px; }
.oruma-photos img { width: 100%; height: 100%; object-fit: cover; display: block; }
.oruma-photos .main { grid-row: span 2; min-height: 460px; border-radius: 6px 90px 6px 6px; overflow: hidden; }
.oruma-photos .sm { min-height: 222px; overflow: hidden; border-radius: 6px; }
.oruma-photos .sm:last-of-type { border-radius: 6px 6px 90px 6px; }
.oruma-badge { position: absolute; left: -18px; bottom: 28px; background: #FFBA00; color: #1d1a16; padding: 14px 22px; border-radius: 4px; font-weight: 700; box-shadow: 0 6px 0 #1d1a16; }

@media (max-width: 991px) {
	.oruma-photos { margin: 0 auto 56px; }
	.oruma-badge { left: 12px; }
}
@media (max-width: 575px) {
	.oruma-photos .main { min-height: 320px; }
	.oruma-photos .sm { min-height: 150px; }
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
									<img src="/assets/img/all-images/about/about-img1.webp" alt="Conference hall at an Oruma event" />
								</div>
								<div className="sm">
									<img src="/assets/img/all-images/about/about-img2.webp" alt="" />
								</div>
								<div className="sm">
									<img src="/assets/img/all-images/about/about-img3.webp" alt="" />
								</div>
								<Link href="https://booking.oruma.events/" className="oruma-badge">Join an event</Link>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="about-header-area heading2">
								<h5 data-aos="fade-left" data-aos-duration={800}>About Us</h5>
								<div className="space16" />
								<h2 className="text-anime-style-3">A Professional Events Company</h2>
								<div className="space16" />
								<p data-aos="fade-left" data-aos-duration={900}>
									Oruma National Company, commonly known as Oruma Events, is a Kuwait-based company that
									organises and manages events, exhibitions, conferences and ticketed programmes, with business
									activities spanning event organisation, entertainment ticketing and trademark registration.
								</p>
								<div className="space12" />
								<p data-aos="fade-left" data-aos-duration={1000}>
									Our Ticket is one flagship programme within a much broader portfolio of event services.
								</p>
								<div className="space32" />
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