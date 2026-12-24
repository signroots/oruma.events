'use client'

import { useEffect, useState } from 'react'
import Layout from "@/components/layout/Layout"

type Ad = { file: string; name: string; width: number; height: number }

// Add new sponsors here. Use the image's real pixel size.
// Wide strips (width at least 2.5x height) automatically get a full row.
const ads: Ad[] = [
	
	//{ file: "ADVERT_STRIP.webp", name: "Shifa Al Jazeera Medical Group", width: 4167, height: 833 },
	//{ file: "adv-for-oruma-member.webp", name: "Shifa Al Jazeera Medical Group", width: 473, height: 296 },
	//{ file: "adv-for-oruma-member.webp", name: "Shifa Al Jazeera Medical Group", width: 473, height: 296 },
	{ file: "Send_money_around_the_world.webp", name: "Al Ansari Exchange", width: 1000, height: 1250 },
	{ file: "MALABAR_GOLD.webp", name: "Malabar Gold & Diamonds", width: 1378, height: 1892 },
]

const BASE = "/assets/img/sponsors/"
const isStrip = (ad: Ad) => ad.width / ad.height >= 2.5

const styles = `
.sponsor-strips { display: grid; gap: 30px; margin-bottom: 30px; }
.sponsor-columns { column-count: 2; column-gap: 30px; }
.sponsor-columns .sponsor-ad { break-inside: avoid; margin-bottom: 30px; }
.sponsor-ad {
	display: block;
	width: 100%;
	padding: 0;
	border: 1px solid rgba(0, 0, 0, 0.1);
	border-radius: 8px;
	overflow: hidden;
	background: #fff;
	cursor: zoom-in;
}
.sponsor-ad img { display: block; width: 100%; height: auto; }
.sponsor-ad:focus-visible, .sponsor-close:focus-visible { outline: 3px solid #1a73e8; outline-offset: 3px; }
.sponsor-viewer {
	position: fixed;
	inset: 0;
	z-index: 99999;
	overflow: auto;
	display: flex;
	padding: 60px 16px 16px;
	background: rgba(0, 0, 0, 0.92);
}
.sponsor-viewer img { margin: auto; max-width: 100%; max-height: 100%; }
.sponsor-close {
	position: fixed;
	top: 12px;
	right: 16px;
	padding: 6px 16px;
	border: 0;
	border-radius: 6px;
	background: #fff;
	color: #000;
}
@media (max-width: 767px) {
	.sponsor-columns { column-count: 1; }
	.sponsor-strips, .sponsor-columns { gap: 16px; }
	.sponsor-strips { margin-bottom: 16px; }
	.sponsor-columns .sponsor-ad { margin-bottom: 16px; }
}
`

export default function Sponsors() {
	const [active, setActive] = useState<Ad | null>(null)

	useEffect(() => {
		if (!active) return
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
		document.addEventListener('keydown', onKey)
		document.body.style.overflow = 'hidden'
		return () => {
			document.removeEventListener('keydown', onKey)
			document.body.style.overflow = ''
		}
	}, [active])

	const renderAd = (ad: Ad) => (
		<button
			type="button"
			className="sponsor-ad"
			key={ad.file}
			onClick={() => setActive(ad)}
			aria-label={`View ${ad.name} advertisement`}
		>
			<img src={BASE + ad.file} alt={`${ad.name} advertisement`} width={ad.width} height={ad.height} loading="lazy" />
		</button>
	)

	return (
		<>
			<style>{styles}</style>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<div className="inner-page-header" style={{ backgroundImage: 'url(/assets/img/bg/header-bg5.png)' }}>
						<div className="container">
							<div className="row">
								<div className="col-lg-6 m-auto">
									<div className="heading1 text-center">
										<h1>Our Sponsors</h1>
										<div className="space20" />
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="sp1">
						<div className="container">
							<div className="row">
								<div className="col-lg-10 m-auto">
									<div className="sponsor-strips">{ads.filter(isStrip).map(renderAd)}</div>
									<div className="sponsor-columns">{ads.filter((ad) => !isStrip(ad)).map(renderAd)}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</Layout>

			{active && (
				<div className="sponsor-viewer" role="dialog" aria-modal="true" aria-label={active.name} onClick={() => setActive(null)}>
					<button type="button" className="sponsor-close" autoFocus>Close</button>
					<img src={BASE + active.file} alt={`${active.name} advertisement`} />
				</div>
			)}
		</>
	)
}
