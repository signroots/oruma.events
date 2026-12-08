import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'

const whatWeDo = [
	{ icon: "fa-microphone", text: "Conferences, meetings and scientific events" },
	{ icon: "fa-store", text: "Exhibitions, trade fairs and camps" },
	{ icon: "fa-users", text: "Festivals, parties and special events" },
	{ icon: "fa-ticket", text: "Ticket sales for theatrical, sporting and entertainment events" },
	{ icon: "fa-calendar-days", text: "Annual programmes, including the Oruma Annual Ticket" },
]

const activities = [
	{ title: "Entertainment Ticketing", text: "Ticket sales for theatrical and sporting events and all types of entertainment." },
	{ title: "Exhibitions & Conferences", text: "Organizing exhibitions, conferences and camps." },
	{ title: "Trade Fairs", text: "Organizing and managing trade fairs." },
	{ title: "Meetings & Conferences", text: "Organizing and managing meetings and conferences." },
	{ title: "Festivals & Events", text: "Organizing and managing festivals and events." },
	{ title: "Conference Management", text: "Exhibition and Conference Management and Organization." },
	{ title: "Scientific Conferences", text: "Organizing scientific and astronomical conferences and events." },
	{ title: "Parties & Special Events", text: "Organizing parties and special events." },
	{ title: "Trademark Registration", text: "Registration of trademarks." },
]

const styles = `
.oruma-about { --o-ink:#1d1a16; --o-gold:#FFBA00; --o-paper:#fffaf0; --o-line:#eadfc8; }

/* breadcrumb current page in white */
.oruma-about .inner-page-header .heading1 span { color: #fff !important; }

/* ===== About us (PDF page 11) ===== */
.oruma-intro { padding: 90px 0 70px; }

.oruma-about-panel { border-radius: 10px; overflow: hidden; background: var(--o-ink); height: 100%; }
.oruma-about-panel .panel-img img { display: block; width: 100%; height: 300px; object-fit: cover; }
.oruma-about-panel .panel-body { padding: 30px 32px 34px; }
.oruma-pill {
	display: inline-block; margin-bottom: 14px; padding: 7px 18px;
	background: var(--o-gold); color: var(--o-ink);
	border-radius: 999px; font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.oruma-about-panel h2 { margin: 0 0 16px; color: #fff !important; line-height: 1.2; }
.oruma-about-panel p { margin: 0 0 14px; color: #fff !important; line-height: 1.65; }
.oruma-about-panel p.hl { margin: 0; color: var(--o-gold) !important; font-weight: 600; }

/* What we do */
.oruma-whatwedo h2 { margin-bottom: 8px; }
.oruma-whatwedo .sub { margin-bottom: 22px; }
.oruma-do-list { display: grid; gap: 12px; margin-bottom: 24px; }
.oruma-do-item {
	display: flex; align-items: center; gap: 16px;
	padding: 12px 18px; background: #fff; border: 1px solid var(--o-line); border-radius: 8px;
	box-shadow: 0 4px 14px rgba(0, 0, 0, .05);
	transition: transform .2s ease, box-shadow .2s ease;
}
.oruma-do-item:hover { transform: translateX(6px); box-shadow: 0 8px 20px rgba(0, 0, 0, .1); }
.oruma-do-item .ico {
	flex: 0 0 46px; width: 46px; height: 46px; border-radius: 50%;
	display: flex; align-items: center; justify-content: center;
	background: var(--o-gold); color: var(--o-ink); font-size: 18px;
}
.oruma-do-item p { margin: 0; font-weight: 700; line-height: 1.4; color: var(--o-ink); }

/* Our approach box */
.oruma-approach-box { padding: 24px 28px; background: var(--o-ink); border-radius: 8px; }
.oruma-approach-box .label {
	margin: 0 0 8px; color: var(--o-gold) !important;
	font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.oruma-approach-box p.text { margin: 0; color: #fff !important; line-height: 1.65; }

/* ===== Company profile (PDF page 12) ===== */
.oruma-profile { background: var(--o-paper); padding: 90px 0; border-top: 1px solid var(--o-line); }
.oruma-profile .intro-text { max-width: 640px; margin: 16px auto 0; }

.oruma-activity {
	height: 100%; padding: 24px; background: #fff;
	border: 1px solid var(--o-line); border-top: 4px solid var(--o-gold); border-radius: 8px;
	transition: transform .2s ease, box-shadow .2s ease;
}
.oruma-activity:hover { transform: translateY(-5px); box-shadow: 0 12px 24px rgba(0, 0, 0, .1); }
.oruma-activity .head { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
.oruma-activity .num {
	flex: 0 0 40px; width: 40px; height: 40px; border-radius: 50%;
	display: flex; align-items: center; justify-content: center;
	background: var(--o-gold); color: var(--o-ink); font-weight: 700;
}
.oruma-activity h5 { margin: 0; line-height: 1.3; color: var(--o-ink); }
.oruma-activity p { margin: 0; }

@media (max-width: 991px) {
	.oruma-intro { padding-top: 60px; }
	.oruma-whatwedo { margin-top: 36px; }
}
@media (max-width: 575px) {
	.oruma-about-panel .panel-img img { height: 220px; }
	.oruma-about-panel .panel-body { padding: 24px 22px 28px; }
}
@media (prefers-reduced-motion: reduce) {
	.oruma-do-item, .oruma-activity { transition: none; }
}
`

export default function About() {
	return (
		<>
			<style>{styles}</style>
			<Layout headerStyle={1} footerStyle={1}>
				<div className="oruma-about">
					{/*===== HEADER =======*/}
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg5.png)' }}>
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

				{/*===== SECTION 1: ABOUT US =======*/}
<section className="oruma-intro">
	<div className="container">
		<div className="row align-items-center">
			<div className="col-lg-6">
				<div className="oruma-photos">
					<div className="main reveal image-anime">
						<img src="/assets/img/all-images/about/about-img1.png" alt="Conference hall at an Oruma event" />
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
					<h2 className="text-anime-style-3">A Professional Events Company</h2>
					<div className="space16" />
					<p data-aos="fade-left" data-aos-duration={900}>
						Oruma National Company, commonly known as Oruma Events, is a Kuwait-based company that
						organises and manages events, exhibitions, conferences and ticketed programmes, with
						business activities spanning event organisation, entertainment ticketing and trademark
						registration.
					</p>
					<div className="space16" />
					<p className="oruma-highlight" data-aos="fade-left" data-aos-duration={1000}>
						Our Annual Ticket is one flagship programme within a much broader portfolio of event services.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

{/*===== SECTION 2: WHAT WE DO =======*/}
<section className="oruma-whatwedo-section">
	<div className="container">
		<div className="row g-4 align-items-center">
			<div className="col-lg-5">
				<div className="heading2">
					<h5 data-aos="fade-right" data-aos-duration={800}>What We Do</h5>
					<div className="space16" />
					<h2 className="text-anime-style-3">From One Meeting to a Full Year</h2>
					<div className="space16" />
					<p data-aos="fade-right" data-aos-duration={900}>
						From a single meeting to a full-year programme, our work covers:
					</p>
					<div className="space24" />
					<div className="oruma-approach-box" data-aos="fade-up" data-aos-duration={1000}>
						<p className="label">Our Approach</p>
						<p className="text">
							We believe events should be well planned, professionally managed and accessible. Whether a
							trade fair, a conference or a year-long programme, we deliver clear formats so every
							participant can take part comfortably.
						</p>
					</div>
				</div>
			</div>
			<div className="col-lg-7">
				<div className="oruma-do-list">
					{whatWeDo.map((w, i) => (
						<div className="oruma-do-item" key={w.text} data-aos="fade-left" data-aos-duration={700 + i * 100}>
							<div className="ico"><i className={`fa-solid ${w.icon}`} /></div>
							<p>{w.text}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	</div>
</section>

					{/*===== COMPANY PROFILE =======*/}
					<section className="oruma-profile">
						<div className="container">
							<div className="row">
								<div className="col-lg-8 m-auto">
									<div className="heading2 text-center space-margin60">
										<h5>Business Activities</h5>
										<div className="space16" />
										<h2 className="text-anime-style-3">Company Profile</h2>
										<p className="intro-text">
											Oruma National Company, trading as Oruma Events, operates across the following business activities.
										</p>
									</div>
								</div>
							</div>
							<div className="row g-4">
								{activities.map((a, i) => (
									<div className="col-lg-4 col-md-6" key={a.title} data-aos="fade-up" data-aos-duration={700 + (i % 3) * 150}>
										<div className="oruma-activity">
											<div className="head">
												<span className="num">{i + 1}</span>
												<h5>{a.title}</h5>
											</div>
											<p>{a.text}</p>
										</div>
									</div>
								))}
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