'use client'

import { CSSProperties, useEffect, useState } from 'react'
import Layout from "@/components/layout/Layout"

type Ad = { file: string; name: string; width: number; height: number; full?: boolean }

// Add new sponsors here. Use the image's real pixel size.
// `full: true` gives an ad its own row. The others are shown two per row.
const ads: Ad[] = [

	{ file: "adv-for-oruma-member.webp", name: "Shifa Al Jazeera Medical Group", width: 1087, height: 600, full: true },
	{ file: "Send_money_around_the_world.webp", name: "Al Ansari Exchange", width: 1000, height: 1250 },
	{ file: "MALABAR_GOLD.webp", name: "Malabar Gold & Diamonds", width: 1378, height: 1892 },
]

const BASE = "/assets/img/sponsors/"
const fullAds = ads.filter((ad) => ad.full)
const otherAds = ads.filter((ad) => !ad.full)
const pairs = Array.from({ length: Math.ceil(otherAds.length / 2) }, (_, i) => otherAds.slice(i * 2, i * 2 + 2))

// Column widths follow each image's aspect ratio, so both end up the same height
const columns = (row: Ad[]) => row.map((ad) => `${(ad.width / ad.height) * 100}fr`).join(' ')

const styles = `
.sponsor-list { display: grid; gap: 30px; }
.sponsor-row { display: grid; grid-template-columns: var(--cols); gap: 30px; }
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
	.sponsor-list, .sponsor-row { gap: 16px; }
	.sponsor-row { grid-template-columns: 1fr; }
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
									<div className="sponsor-list">
										{fullAds.map(renderAd)}
										{pairs.map((row) => (
											<div className="sponsor-row" key={row[0].file} style={{ '--cols': columns(row) } as CSSProperties}>
												{row.map(renderAd)}
											</div>
										))}
									</div>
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