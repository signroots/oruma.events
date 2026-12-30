import Link from "@/components/common/Link"
import { Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const BASE = "/assets/img/sponsors/sponser-logo/"

// Add new sponsors here. "scale" enlarges logos that have wide empty margins.
const logos = [
	
	{ file: "shifa.png", name: "Shifa Al Jazeera ", scale: 1 },
	{ file: "al-nahil.png", name: "Al Nahil International Clinic", scale: 1 },
	{ file: "ALA_social.png", name: "Al Ansari Exchange", scale: 1.45 },
	{ file: "thakkara.webp", name: "thakkara", scale: 1 },
	{ file: "malabar-logo.jpg", name: "Malabar Gold & Diamonds", scale: 1 },
]

// The loop needs at least 6 slides, so a short list is repeated
const slides = logos.length < 6 ? [...logos, ...logos] : logos

const swiperOptions = {
	modules: [Autoplay],
	loop: true,
	spaceBetween: 30,
	autoplay: { delay: 2500, disableOnInteraction: false },
	breakpoints: {
		0: { slidesPerView: 1 },
		575: { slidesPerView: 2 },
		991: { slidesPerView: 3 },
	},
}

const styles = `
.sponsor-logo-card {
	height: 180px;
	padding: 16px;
	background: #fff;
	border: 1px solid rgba(0, 0, 0, 0.1);
	border-radius: 8px;
	overflow: hidden;
}
.sponsor-logo-card img { display: block; width: 100%; height: 100%; object-fit: contain; }
`

export default function SponsorLogos() {
	return (
		<div className="sp1">
			<style>{styles}</style>
			<div className="container">
				<div className="row">
					<div className="col-lg-6 m-auto">
						<div className="text-center heading2 space-margin60">
							<h5>Our Partners</h5>
							<div className="space16" />
							<h2>Proudly partnered with</h2>
						</div>
					</div>
				</div>

				<Swiper {...swiperOptions}>
					{slides.map((logo, i) => (
						<SwiperSlide key={`${logo.file}-${i}`}>
							<div className="sponsor-logo-card">
								<img src={BASE + logo.file} alt={logo.name} style={{ transform: `scale(${logo.scale})` }} />
							</div>
						</SwiperSlide>
					))}
				</Swiper>

				<div className="text-center" style={{ marginTop: 30 }}>
					<Link href="/sponsors" className="vl-btn1">VIEW PARTNER DIRECTORY</Link>
				</div>
			</div>
		</div>
	)
}