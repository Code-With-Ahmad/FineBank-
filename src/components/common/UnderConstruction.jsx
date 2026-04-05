const UnderConstruction = () => {
	return (
		<section className="flex min-h-full items-center justify-center px-6 py-10">
			<div className="w-full max-w-2xl rounded-3xl border border-[#d9e7e4] bg-white p-8 text-center shadow-[0_20px_60px_rgba(25,25,25,0.08)] sm:p-12">
				<p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#299d91]">Under Development</p>
				<h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#191919] sm:text-5xl">
					This page is under construction.
				</h1>
				<p className="mt-4 text-base leading-7 text-[#5d7370] sm:text-lg">
					We are still building this section. Check back soon for the full experience.
				</p>
			</div>
		</section>
	)
}

export default UnderConstruction