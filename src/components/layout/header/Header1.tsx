import Link from "@/components/common/Link"

const programmeLinks = [
	{ slug: "healthy-lifestyle-for-expatriates", title: "Healthy Lifestyle for Expatriates" },
	{ slug: "personal-excellence-meaningful-living", title: "Personal Excellence | Meaningful Living" },
	{ slug: "smart-investments", title: "Smart Investments" },
	{ slug: "family-and-mental-wellbeing", title: "Family & Mental Wellbeing" },
	{ slug: "art-of-parenting", title: "Art of Parenting" },
]

const styles = `
.main-menu ul li.events-dropdown { position: relative; }

.main-menu ul li.events-dropdown > ul.events-submenu {
	position: absolute !important;
	top: 100% !important;
	left: 0 !important;
	min-width: 320px;
	margin: 0 !important;
	padding: 10px 0 !important;
	list-style: none;
	display: block !important;
	background: #fff;
	border-radius: 8px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, .15);
	opacity: 0;
	visibility: hidden;
	transform: translateY(10px);
	transition: opacity .25s ease, transform .25s ease, visibility .25s ease;
	z-index: 9999;
}

/* invisible bridge so the menu doesn't close when moving the mouse down to it */
.main-menu ul li.events-dropdown > ul.events-submenu::before {
	content: "";
	position: absolute;
	top: -20px;
	left: 0;
	right: 0;
	height: 20px;
}

.main-menu ul li.events-dropdown:hover > ul.events-submenu,
.main-menu ul li.events-dropdown:focus-within > ul.events-submenu {
	opacity: 1;
	visibility: visible;
	transform: translateY(0);
}

.main-menu ul li.events-dropdown > ul.events-submenu li {
	display: block !important;
	width: 100%;
	margin: 0 !important;
	padding: 0 !important;
}
.main-menu ul li.events-dropdown > ul.events-submenu li a {
	display: block !important;
	padding: 10px 22px !important;
	color: #222 !important;
	font-size: 15px;
	line-height: 1.4;
	white-space: nowrap;
}
.main-menu ul li.events-dropdown > ul.events-submenu li a:hover {
	background: rgba(0, 0, 0, .06);
}
`

export default function Header1({ scroll, isMobileMenu, handleMobileMenu, isSearch, handleSearch }: any) {
	return (
		<>
			<style>{styles}</style>
			<header>
				<div className={`header-area homepage1 header header-sticky d-none d-lg-block ${scroll ? 'sticky' : ''}`} id="header">
					<div className="container">
						<div className="row">
							<div className="col-lg-12">
								<div className="header-elements">
									<div className="site-logo">
										<Link href="/"><img src="/assets/img/logo/logo1.png" alt="" /></Link>
									</div>
									<div className="main-menu">
										<ul>
											<li>
												<Link href="/#">Home</Link>
											</li>
											<li>
												<Link href="/about">About Oruma</Link>
											</li>
											<li className="events-dropdown">
												<Link href="/event">Events <i className="fa-solid fa-angle-down" style={{ fontSize: 12, marginLeft: 4 }} /></Link>
												<ul className="events-submenu">
													
													{programmeLinks.map((p) => (
														<li key={p.slug}>
															<Link href={`/event/${p.slug}`}>{p.title}</Link>
														</li>
													))}
												</ul>
											</li>
											
											<li>
												<Link href="https://booking.oruma.events/">Booking</Link>
											</li>
											<li>
												<Link href="/gallery">Gallery</Link>
											</li>
											<li>
												<Link href="/sponsors">Sponsors</Link>
											</li>
											<li>
												<Link href="/contact">Contact Us</Link>
											</li>
										</ul>
									</div>
									<div className="btn-area">
										<div className="search-icon header__search header-search-btn" onClick={handleSearch}>
											<a><img src="/assets/img/icons/search1.svg" alt="" /></a>
										</div>
										<ul>
											<li>
												<Link href="/#"><i className="fa-brands fa-facebook-f" /></Link>
											</li>
											<li>
												<Link href="/#"><i className="fa-brands fa-instagram" /></Link>
											</li>
											<li>
												<Link href="/#"><i className="fa-brands fa-linkedin-in" /></Link>
											</li>
											<li>
												<Link href="/#" className="m-0"><i className="fa-brands fa-pinterest-p" /></Link>
											</li>
										</ul>
									</div>
									<div className={`header-search-form-wrapper ${isSearch ? 'open' : ''}`}>
										<div className="tx-search-close tx-close" onClick={handleSearch}><i className="fa-solid fa-xmark" /></div>
										<div className="header-search-container">
											<form role="search" className="search-form">
												<input type="search" className="search-field" placeholder="Search …" name="s" />
												<button type="submit" className="search-submit"><img src="/assets/img/icons/search1.svg" alt="" /></button>
											</form>
										</div>
									</div>
									{isSearch && <div className="body-overlay active" onClick={handleSearch} />}
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>
		</>
	)
}