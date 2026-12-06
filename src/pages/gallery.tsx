
import Countdown from '@/components/elements/Countdown'
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'
export default function Gallery() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<div className="inner-page-header" style={{ backgroundImage: 'url(assets/img/bg/header-bg11.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading1 text-center">
										<h1>Recent Memories</h1>
										<div className="space20" />
										<Link href="/">Home <i className="fa-solid fa-angle-right" /> <span>Recent Memories</span></Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/*===== HERO AREA ENDS =======*/}
					{/*===== MEMORY AREA STARTS =======*/}
					<div className="memory-inner-section-area sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img4.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Musical Events</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img5.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Yoga special</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img6.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Meetup</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img7.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Freelancer Meetup</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img8.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Community Gatherings</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img9.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Cultural Events</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img10.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event </p>
											<div className="space12" />
											<Link href="/event">Ishal Evening</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img11.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event</p>
											<div className="space12" />
											<Link href="/event">Cultural Events</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-4 col-md-6">
									<div className="memory3-boxarea">
										<div className="img1">
											<img src="/assets/img/all-images/memory/memory-img12.png" alt="" />
										</div>
										<div className="content-area">
											<p>Event </p>
											<div className="space12" />
											<Link href="/event">Family Programmes</Link>
											<div className="plus">
												<Link href="/event"><i className="fa-solid fa-plus" /></Link>
											</div>
										</div>
									</div>
								</div>
								<div className="space30" />
								
							</div>
						</div>
					</div>
					{/*===== MEMORY AREA ENDS =======*/}
					{/*===== CTA AREA STARTS =======*/}
					<Section9 />
					{/*===== CTA AREA ENDS =======*/}
					{/*===== CTA AREA STARTS =======*/}
					<div className="cta1-section-area d-lg-none d-block">
						<div className="container">
							<div className="row">
								<div className="col-lg-10 m-auto">
									<div className="cta1-main-boxarea">
										<div className="timer-btn-area">
										<Countdown />
											<div className="btn-area1">
												<Link href="/pricing-plan" className="vl-btn1">Buy Ticket</Link>
											</div>
										</div>
										<ul>
											<li>
												<Link href="/#"><img src="/assets/img/icons/calender1.svg" alt="" />30 January 2025 - 6pm to 11:30pm</Link>
											</li>
											<li className="m-0">
												<Link href="/#"><img src="/assets/img/icons/location1.svg" alt="" />Secret Location In The UK</Link>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

			</Layout>
		</>
	)
}