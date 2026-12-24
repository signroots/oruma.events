import Link from "@/components/common/Link"

export default function Section9() {
	return (
		<>

			<div className="cta1-section-area">
				<div className="container">
					<div className="row">
						<div className="col-lg-10 m-auto">
							<div className="cta1-main-boxarea">
								<div className="timer-btn-area">
									{/* Static boxes replace the Countdown (no confirmed event date yet) */}
									<div className="timer">
										<div className="time-box"><span className="time-value">1</span><br />Ticket</div>
										<div className="space14" />
										<div className="time-box"><span className="time-value">4</span><br />Programmes</div>
										<div className="space14" />
										<div className="time-box" style={{ margin: "0 26px 0 0" }}><span className="time-value">1</span><br />Year</div>
									</div>
									<div className="btn-area1">
										<Link href="https://booking.oruma.events/" className="vl-btn1">Buy Ticket</Link>
									</div>
								</div>
								<ul>
									<li>
										<Link href="https://booking.oruma.events/"><img src="/assets/img/icons/calender1.svg" alt="" />Ticket – KWD 2.500</Link>
									</li>
									<li className="m-0">
										<Link href="/event"><img src="/assets/img/icons/clock1.svg" alt="" />Dates, times and venues announced separately</Link>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>

		</>
	)
}