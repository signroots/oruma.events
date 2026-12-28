import { useState } from "react"
import Link from "@/components/common/Link"

const programmeLinks = [
	{ slug: "healthy-lifestyle-for-expatriates", title: "Healthy Lifestyle for Expatriates" },
	{ slug: "personal-excellence-meaningful-living", title: "Personal Excellence | Meaningful Living" },
	{ slug: "smart-investments", title: "Smart Investments" },
	{ slug: "family-and-mental-wellbeing", title: "Family & Mental Wellbeing" },
	{ slug: "art-of-parenting", title: "Art of Parenting" },
]

const menuItems = [
	{ label: "Home", href: "/" },
	{ label: "About Oruma", href: "/about" },
	{ label: "Events", href: "/event", submenu: true },
	{ label: "Booking", href: "/https://booking.oruma.events/" },
	{ label: "Gallery", href: "/gallery" },
	{ label: "Sponsors", href: "/sponsors" },
	{ label: "Contact Us", href: "/contact" },
]

const styles = `
.mobile-nav .events-row { display: flex; align-items: center; justify-content: space-between; }
.mobile-nav .events-row .hash-nav { flex: 1; }
.mobile-nav .events-toggle {
	flex: 0 0 44px; height: 44px; display: flex; align-items: center; justify-content: center;
	background: transparent; border: 0; color: inherit; cursor: pointer;
}
.mobile-nav .events-toggle i { transition: transform .25s ease; }
.mobile-nav .events-toggle.open i { transform: rotate(180deg); }

.mobile-nav ul.events-sub {
	display: none; list-style: none; margin: 0; padding: 4px 0 8px 16px;
}
.mobile-nav ul.events-sub.open { display: block; }
.mobile-nav ul.events-sub li { display: block; margin: 0; padding: 0; }
.mobile-nav ul.events-sub li a {
	display: block; padding: 9px 0; font-size: 15px; line-height: 1.4; opacity: .85;
}
.mobile-nav ul.events-sub li a:hover { opacity: 1; }
`

export default function MobileMenu({ isMobileMenu, handleMobileMenu }: any) {
	const [eventsOpen, setEventsOpen] = useState(false)

	return (
		<>
			<style>{styles}</style>
			<div className="mobile-header mobile-haeder1 d-block d-lg-none">
				<div className="container-fluid">
					<div className="col-12">
						<div className="mobile-header-elements">
							<div className="mobile-logo">
								<Link href="/"><img src="/assets/img/logo/logo1.png" alt="" /></Link>
							</div>
							<div className="mobile-nav-icon dots-menu" onClick={handleMobileMenu}>
								<i className="fa-solid fa-bars-staggered" />
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className={`mobile-sidebar mobile-sidebar1 ${isMobileMenu ? 'mobile-menu-active' : ''}`}>
				<div className="logosicon-area">
					<div className="logos">
						<img src="/assets/img/logo/logo2.png" alt="" />
					</div>
					<div className="menu-close" onClick={handleMobileMenu}>
						<i className="fa-solid fa-xmark" />
					</div>
				</div>

				<div className="mobile-nav mobile-nav1">
					<ul className="mobile-nav-list nav-list1">
						{menuItems.map((item) => (
							<li className="hash-has-sub" key={item.label}>
								{item.submenu ? (
									<>
										<div className="events-row">
											<Link href={item.href} className="hash-nav" onClick={handleMobileMenu}>
												{item.label}
											</Link>
											<button
												type="button"
												className={`events-toggle${eventsOpen ? " open" : ""}`}
												aria-label="Show programmes"
												aria-expanded={eventsOpen}
												onClick={() => setEventsOpen((o) => !o)}
											>
												<i className="fa-solid fa-angle-down" />
											</button>
										</div>
										<ul className={`events-sub${eventsOpen ? " open" : ""}`}>
											{programmeLinks.map((p) => (
												<li key={p.slug}>
													<Link href={`/event/${p.slug}`} onClick={handleMobileMenu}>
														{p.title}
													</Link>
												</li>
											))}
										</ul>
									</>
								) : (
									<Link href={item.href} className="hash-nav" onClick={handleMobileMenu}>
										{item.label}
									</Link>
								)}
							</li>
						))}
					</ul>

					<div className="allmobilesection">
						<div className="single-footer">
							<div className="footer1-contact-info">
								<div className="single-footer">
									<div className="social-links-mobile-menu">
										<ul>
											<li><Link href="/#"><i className="fa-brands fa-facebook-f" /></Link></li>
											<li><Link href="/#"><i className="fa-brands fa-instagram" /></Link></li>
											<li><Link href="/#"><i className="fa-brands fa-linkedin-in" /></Link></li>
											<li><Link href="/#"><i className="fa-brands fa-youtube" /></Link></li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}