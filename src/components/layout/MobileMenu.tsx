import Link from "@/components/common/Link"

const menuItems = [
	{ label: "Home", href: "/" },
	{ label: "About Oruma", href: "/about" },
	{ label: "Events", href: "/event" },
	{ label: "FAQ,s", href: "/faq" },
	{ label: "Booking", href: "/booking" },
	{ label: "Gallery", href: "/gallery" },
	{ label: "Contact Us", href: "/contact" },
]

export default function MobileMenu({ isMobileMenu, handleMobileMenu }: any) {
	return (
		<>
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
								<Link href={item.href} className="hash-nav" onClick={handleMobileMenu}>
									{item.label}
								</Link>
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