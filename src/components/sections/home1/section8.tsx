import Link from "@/components/common/Link"

// Content comes from the FAQ in the Oruma Events draft – no news items are invented.
const updates = [
	{
		image:  "/assets/img/all-images/memory/home-b.jpg",
		icon: "calender1",
		label: "Event dates",
		title: "Are the months confirmed event dates?",
		href: "/event",
		button: "View Programmes",
	},
	{
		image: "/assets/img/all-images/memory/_DSC0496.webp",
		icon: "clock1",
		label: "Announcements",
		title: "Dates and venues announced separately",
		href: "/contact",
		button: "Contact",
	},
	{
		image: "/assets/img/all-images/memory/img4.webp",
		icon: "check2",
		label: "Your ticket",
		title: "How to check your Ticket",
		href: "https://booking.oruma.events/",
		button: "Learn More",
	},
]

export default function Section8() {
	return (
		<>
			<div className="blog1-section-area sp2">
				<div className="container">
					<div className="row">
						<div className="col-lg-6 m-auto">
							<div className="blog-header text-center heading2 space-margin60">
								<h5 data-aos="fade-left" data-aos-duration={900}>News & Updates</h5>
								<div className="space16" />
								<h2 className="text-anime-style-3">Dates, Tickets &amp; Updates</h2>
							</div>
						</div>
					</div>
					<div className="row">
						{updates.map((u, i) => (
							<div className="col-lg-4 col-md-6" key={u.title} data-aos="zoom-in" data-aos-duration={800 + i * 200}>
								<div className="blog1-auhtor-boxarea">
									<div className="img1">
										<img src={u.image} alt="" style={{ width: "100%", height: 260, objectFit: "cover" }} />
									</div>
									<div className="content-area">
										<ul>
											<li>
												<Link href={u.href}><img src={`/assets/img/icons/${u.icon}.svg`} alt="" />{u.label}</Link>
											</li>
										</ul>
										<div className="space20" />
										<Link href={u.href}>{u.title}</Link>
										<div className="space24" />
										<div className="btn-area1">
											<Link href={u.href} className="vl-btn2">{u.button}</Link>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	)
}