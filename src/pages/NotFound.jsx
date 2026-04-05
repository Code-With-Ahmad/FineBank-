import { Link } from 'react-router-dom'

const NotFound = () => {
	return (
		<section className="relative min-h-screen overflow-hidden bg-[#f6fbfa] px-6 py-10">
			<div className="absolute left-10 top-10 h-36 w-36 rounded-full bg-[#299d91]/15 blur-3xl" />
			<div className="absolute bottom-10 right-10 h-44 w-44 rounded-full bg-[#191919]/10 blur-3xl" />

			<div className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center">
				<div className="w-full max-w-3xl rounded-[28px] border border-[#d7ece9] bg-white/90 p-8 shadow-[0_24px_80px_rgba(41,157,145,0.12)] backdrop-blur sm:p-12">
					<div className="inline-flex rounded-full bg-[#e8f6f4] px-4 py-2 text-sm font-semibold tracking-[0.2em] text-[#299d91] uppercase">
						404 Error
					</div>

					<div className="mt-6">
						<p className="text-[88px] font-black leading-none text-[#191919] sm:text-[120px]">404</p>
						<h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#191919] sm:text-5xl">
							This page took a wrong turn.
						</h2>
						<p className="mt-5 max-w-xl text-base leading-7 text-[#4f6663] sm:text-lg">
							The page you requested does not exist, may have moved, or is not available yet.
							Use the button below to return to your dashboard.
						</p>

						<div className="mt-8">
							<Link
								to="/"
								className="inline-flex items-center justify-center rounded-xl bg-[#299d91] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
							>
								Return To Overview
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default NotFound