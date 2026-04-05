import { user } from '../../constants/constantData'
import { ChevronRightIcon } from '../icons'
import WeeklyComparisonChart from './WeeklyComparisonChart'

const StatisticsCard = ({ label }) => {
	const { statistics } = user

	return (
		<article className="min-w-0 rounded-3xl">
			<h2 className="text-[1.375rem] font-normal leading-8 tracking-[0] text-[#878787]">{label}</h2>
			<section className="mt-2 flex h-auto w-full min-w-0 max-w-full flex-col overflow-hidden rounded-lg bg-white px-5 py-5 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)] min-[560px]:h-70 sm:px-6">
				<div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between">
					<div className="inline-flex items-center gap-3 text-[#191919]">
						<p className="text-[1rem] font-semibold leading-6 tracking-[0] text-[#191919]">{statistics.comparisonLabel}</p>
						<span className="-rotate-270 text-[#525256]">
							<ChevronRightIcon />
						</span>
					</div>

					<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#525256] min-[560px]:justify-end">
						<div className="inline-flex items-center gap-2">
							<span className="h-2.5 w-4.5 rounded-[0.1875rem] bg-(--primary-color)" />
							<span className="text-[0.75rem] font-medium leading-4 tracking-[0] text-[#525256]">This week</span>
						</div>
						<div className="inline-flex items-center gap-2">
							<span className="h-2.5 w-4.5 rounded-[0.1875rem] bg-(--secondary-color)" />
							<span className="text-[0.75rem] font-medium leading-4 tracking-[0] text-[#525256]">Last week</span>
						</div>
					</div>
				</div>

				<div className="mt-4 flex-1 min-w-0 overflow-hidden">
					<WeeklyComparisonChart
						categories={statistics.categories}
						thisWeekData={statistics.thisWeek}
						lastWeekData={statistics.lastWeek}
					/>
				</div>
			</section>
		</article>
	)
}

export default StatisticsCard