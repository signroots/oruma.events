import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'

const purposes = [
	"Learn useful information for everyday life",
	"Celebrate cultural occasions together",
	"Build stronger community connections",
	"Encourage healthy living and family wellbeing",
	"Participate in meaningful and enjoyable programmes",
]

const approach = [
	{ title: "Welcoming", text: "Events where people from different backgrounds feel at home." },
	{ title: "Practical", text: "Programmes that share useful information for everyday life." },
	{ title: "Accessible", text: "Clear, straightforward formats that anyone can join comfortably." },
]

const styles = `
.oruma-about { --o-ink:#1d1a16; --o-muted:#5c564d; --o-gold:#FFBA00; --o-paper:#fffaf0; --o-line:#eadfc8; }

/* Intro */
.oruma-intro { padding: 100px 0 70px; }
.oruma-photos { position: relative; display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; }
.oruma-photos img { width: 100%; height: 100%; object-fit: cover; display: block; }
.oruma-photos .main { grid-row: span 2; min-height: 460px; border-radius: 6px 90px 6px 6px; overflow: hidden; }
.oruma-photos .sm { min-height: 222px; overflow: hidden; border-radius: 6px; }
.oruma-photos .sm:last-of-type { border-radius: 6px 6px 90px 6px; }
.oruma-badge { position: absolute; left: -18px; bottom: 28px; background: var(--o-gold); color: var(--o-ink); padding: 14px 22px; border-radius: 4px; font-weight: 700; box-shadow: 0 6px 0 var(--o-ink); }
.oruma-chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.oruma-chips span { background: var(--o-paper); border: 1px solid var(--o-line); border-radius: 999px; padding: 9px 18px; font-size: 15px; color: var(--o-ink); }

/* Purpose */
.oruma-purpose { background: var(--o-paper); padding: 90px 0; border-block: 1px solid var(--o-line); }
.oruma-purpose .intro-text { max-width: 520px; margin: 16px auto 0; }
.oruma-purpose-card { height: 100%; display: flex; gap: 18px; align-items: center; background: #fff; border: 1px solid var(--o-line); border-left: 5px solid var(--o-gold); border-radius: 6px; padding: 24px 26px; transition: transform .2s ease, box-shadow .2s ease; }
.oruma-purpose-card:hover { transform: translateY(-3px); box-shadow: 0 10px 0 -4px var(--o-gold); }
.oruma-purpose-card .icon { flex: none; width: 56px; height: 56px; border-radius: 50%; background: var(--o-gold); display: grid; place-items: center; }
.oruma-purpose-card .icon img { width: 28px; height: 28px; }
.oruma-purpose-card p { margin: 0; font-size: 18px; font-weight: 600; line-height: 1.45; color: var(--o-ink); }

/* Approach */
.oruma-approach { padding: 90px 0; }
.oruma-approach .lead-text { max-width: 54ch; }
.oruma-approach-list { display: grid; gap: 16px; }
.oruma-approach-item { display: grid; grid-template-columns: auto 1fr; column-gap: 20px; align-items: start; padding: 22px 26px; border-radius: 6px 40px 6px 6px; background: var(--o-ink); }
.oruma-approach-item:nth-child(2) { background: var(--o-gold); margin-left: 32px; }
.oruma-approach-item i { grid-row: span 2; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--o-gold); color: var(--o-ink); }
.oruma-approach-item:nth-child(2) i { background: var(--o-ink); color: var(--o-gold); }
.oruma-approach-item h4 { margin: 0 0 4px; color: #fff; font-size: 22px; }
.oruma-approach-item p { margin: 0; color: #e9e2d3; }
.oruma-approach-item:nth-child(2) h4, .oruma-approach-item:nth-child(2) p { color: var(--o-ink); }

@media (max-width: 991px) {
	.oruma-intro { padding-top: 60px; }
	.oruma-photos { margin-bottom: 56px; }
	.oruma-badge { left: 12px; }
	.oruma-approach-list { margin-top: 36px; }
	.oruma-approach-item:nth-child(2) { margin-left: 0; }
}
@media (max-width: 575px) {
	.oruma-photos .main { min-height: 320px; }
	.oruma-photos .sm { min-height: 150px; }
}
@media (prefers-reduced-motion: reduce) {
	.oruma-purpose-card { transition: none; }
}
`

export default function About() {
	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="oruma-about">
					{/*===== HEADER =======*/}
					<div className="inner-page-header" style={{ backgroundImage: 'url(assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-4 m-auto">
									<div className="heading1 text-center">
										<h1>About Us</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>About Us</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/*===== INTRO =======*/}
					<section className="oruma-intro">
						<div className="container">
							<div className="row align-items-center">
								<div className="col-lg-6">
									<div className="oruma-photos">
										<div className="main reveal image-anime">
											<img src="/assets/img/all-images/about/about-img1.png" alt="Community members at an Oruma event" />
										</div>
										<div className="sm reveal image-anime">
											<img src="/assets/img/all-images/about/about-img2.png" alt="" />
										</div>
										<div className="sm reveal image-anime">
											<img src="/assets/img/all-images/about/about-img3.png" alt="" />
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
										<p data-aos="fade-left" data-aos-duration={900}>Oruma Events is a community-focused initiative that brings expatriates and families together through programmes centred on culture, learning, healthy living and family wellbeing.</p>
										<div className="space16" />
										<p data-aos="fade-left" data-aos-duration={1000}>Throughout the year, we organise carefully selected programmes that combine useful information with enjoyable community experiences.</p>
										<div className="oruma-chips" data-aos="fade-left" data-aos-duration={1100}>
											<span>Culture</span>
											<span>Learning</span>
											<span>Healthy living</span>
											<span>Family wellbeing</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

					{/*===== OUR PURPOSE =======*/}
					<section className="oruma-purpose">
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading2 text-center space-margin60">
										<h5>Our Purpose</h5>
										<div className="space18" />
										<h2 className="text-anime-style-3">A Welcoming Platform</h2>
										<p className="intro-text">Our purpose is to create a welcoming platform where community members can:</p>
									</div>
								</div>
							</div>
							<div className="row g-4 justify-content-center">
								{purposes.map((item, i) => (
									<div className="col-lg-4 col-md-6" key={item} data-aos="fade-up" data-aos-duration={800 + i * 100}>
										<div className="oruma-purpose-card">
											<div className="icon">
												<img src="/assets/img/icons/choose-icons1.svg" alt="" />
											</div>
											<p>{item}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</section>

					{/*===== OUR APPROACH =======*/}
					<section className="oruma-approach">
						<div className="container">
							<div className="row align-items-center">
								<div className="col-lg-6">
									<div className="heading2">
										<h5 data-aos="fade-right" data-aos-duration={800}>Our Approach</h5>
										<div className="space16" />
										<h2 className="text-anime-style-3">Welcoming, Practical and Accessible</h2>
										<div className="space16" />
										<p className="lead-text" data-aos="fade-right" data-aos-duration={900}>We believe community events should be welcoming, practical and accessible. Our programmes are designed in clear, straightforward formats so participants from different backgrounds can comfortably take part.</p>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="oruma-approach-list">
										{approach.map((a, i) => (
											<div className="oruma-approach-item" key={a.title} data-aos="fade-left" data-aos-duration={800 + i * 150}>
												<i className="fa-solid fa-check" />
												<h4>{a.title}</h4>
												<p>{a.text}</p>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</section>
					{/*===== CTA AREA STARTS =======*/}
						<Section9 />
					{/*===== CTA AREA ENDS =======*/}
				</div>
			</Layout>
		</>
	)
}