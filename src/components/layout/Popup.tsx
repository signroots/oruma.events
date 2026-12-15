import Link from "@/components/common/Link"
import { useEffect } from 'react'

export default function Popup() {
	useEffect(() => {
		const popup = document.getElementById('popup') as HTMLElement | null
		const closeBtn = document.getElementById('close-popup') as HTMLElement | null
		const noThanksBtn = document.querySelector('.no-thanks') as HTMLElement | null
		const buyBtn = document.querySelector('#popup .vl-btn2') as HTMLElement | null

		const hide = () => {
			if (popup) popup.style.display = 'none'
			// Remember the choice for this browser session so it doesn't reopen on every page
			try { sessionStorage.setItem('oruma-popup-seen', '1') } catch { /* ignore */ }
		}

		// Display the popup after a short delay (only once per visit)
		let timer: ReturnType<typeof setTimeout> | undefined
		let seen = false
		try { seen = sessionStorage.getItem('oruma-popup-seen') === '1' } catch { /* ignore */ }
		if (popup && !seen) {
			timer = setTimeout(() => {
				popup.style.display = 'flex'
			}, 100)
		}

		closeBtn?.addEventListener('click', hide)
		noThanksBtn?.addEventListener('click', hide)
		buyBtn?.addEventListener('click', hide)

		// Cleanup event listeners on component unmount
		return () => {
			if (timer) clearTimeout(timer)
			closeBtn?.removeEventListener('click', hide)
			noThanksBtn?.removeEventListener('click', hide)
			buyBtn?.removeEventListener('click', hide)
		}
	}, [])

	return (
		<>
			<div id="popup" className="popup-overlay">
				<div className="popup-content">
					<span className="close-btn" id="close-popup">×</span>
					{/*
<div className="popup-icon">
	<img src="/assets/img/logo/logo1.png" alt="Oruma Events" style={{ height: 56, width: 'auto' }} />
</div>
<div className="space32" />
*/}
					<div className="space32" />
					<div className="heading2">
						<h2>One Ticket. Five Programmes. One Year.</h2>
						<div className="space8" />
						<ul>
							<li><img src="/assets/img/icons/check3.svg" alt="" />Healthy Lifestyle for Expatriates</li>
							<li><img src="/assets/img/icons/check3.svg" alt="" />Personal Excellence | Meaningful Living</li>
							<li><img src="/assets/img/icons/check3.svg" alt="" />Smart Investments</li>
							<li><img src="/assets/img/icons/check3.svg" alt="" />Family & Mental Wellbeing</li>
							<li><img src="/assets/img/icons/check3.svg" alt="" />Art of Parenting</li>
						</ul>
					</div>
					<div className="space50" />
					<Link className="vl-btn2" href="/pricing-plan">
						<span className="demo">Buy Annual Ticket</span>
						<span className="arrow">
							<i className="fa-solid fa-arrow-right" />
						</span>
					</Link>
					<p className="no-thanks">No thanks</p>
				</div>
			</div>
		</>
	)
}