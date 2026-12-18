import Countdown from '@/components/elements/Countdown'
import Layout from "@/components/layout/Layout"
import Link from "@/components/common/Link"
import Section9 from '@/components/sections/home1/section9'

const styles = `
.memory-inner-section-area .memory3-boxarea { margin-bottom: 30px; }
.memory-inner-section-area .memory3-boxarea .img1 {
	width: 100%;
	aspect-ratio: 4 / 3;
	overflow: hidden;
}
.memory-inner-section-area .memory3-boxarea .img1 img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
	display: block;
}
`

const memories = [
	"/assets/img/all-images/memory/_DSC0212.jpg",
	"/assets/img/all-images/memory/_DSC0285.jpg",
	"/assets/img/all-images/memory/_DSC0342.jpg",
	"/assets/img/all-images/memory/_DSC0496.jpg",
	"/assets/img/all-images/memory/_DSC0531.jpg",
	"/assets/img/all-images/memory/_DSC0554.jpg",
	"/assets/img/all-images/memory/yiconclave76.jpg",
	
	"/assets/img/all-images/memory/img3.jpg",
	"/assets/img/all-images/memory/img4.jpg",
	"/assets/img/all-images/memory/img5.jpg",
	"/assets/img/all-images/memory/img6.jpg",
	"/assets/img/all-images/memory/img7.jpg",
	"/assets/img/all-images/memory/img8.jpg",
	"/assets/img/all-images/memory/img9.jpg",
	"/assets/img/all-images/memory/img10.jpg",
	"/assets/img/all-images/memory/img11.jpg",
	"/assets/img/all-images/memory/img12.jpg",
]

export default function Gallery() {

	return (
		<>
			<style>{styles}</style>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<div className="inner-page-header" style={{ backgroundImage: 'url(assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading1 text-center">
										<h1>Recent Memories</h1>
										<div className="space20" />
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
								{memories.map((src) => (
									<div className="col-lg-4 col-md-6" key={src}>
										<div className="memory3-boxarea">
											<div className="img1">
												<img src={src} alt="" />
											</div>
										</div>
									</div>
								))}
								<div className="space30" />
							</div>
						</div>
					</div>
					{/*===== MEMORY AREA ENDS =======*/}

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