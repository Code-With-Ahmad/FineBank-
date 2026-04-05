import { GoalAchievedIcon, GoalEditIcon, GoalTargetIcon } from '../icons'
import GoalProgressChart from './GoalProgressChart'
import { user } from '../../constants/constantData'
import { formatBankCardPrice } from '../../utils/utils'

const GoalsCard = ({ label }) => {
	const { thisMonthTarget, targetAchieved, month } = user.goalDetails

	return (
		<article className="rounded-3xl">
			<h2 className="text-[1.375rem] font-normal leading-8 tracking-[0] text-[#878787]">{label}</h2>
			<section className="mt-2 w-full rounded-lg h-auto lg:h-60  bg-white px-6 py-5 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)]">
				<div className="flex items-center justify-between gap-3">
					<div className="flex min-w-0 items-center gap-3">
						<p className="text-[1.375rem] font-extrabold leading-8 tracking-[0] capitalize text-[#191919]">
							{formatBankCardPrice(thisMonthTarget)}
						</p>
						<button
							type="button"
							onClick={() => console.log('Edit goal clicked')}
							className="inline-grid shrink-0 cursor-pointer place-items-center text-[#525256]"
							aria-label="Edit goal"
						>
							<GoalEditIcon size="2rem" />
						</button>
					</div>

					<p className="shrink-0 text-right text-[0.875rem] font-medium leading-5 tracking-[0] capitalize text-[#525256]">{month}</p>
				</div>

				<div className="mt-4 border-t border-[#E8E8E8] pt-4">
					<div className="flex flex-col gap-6 min-[480px]:grid min-[480px]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] min-[480px]:items-start min-[480px]:gap-4">
						<div className="flex items-start justify-between gap-4 min-[480px]:block min-[480px]:space-y-6">
							<div className="flex flex-1 items-start gap-3 min-[480px]:flex-none">
								<GoalAchievedIcon size="1.5rem" />
								<div>
									<p className="text-[0.75rem] font-normal leading-4 tracking-[0] text-[#878787]">Target Achieved</p>
									<p className="mt-1 text-[1rem] font-bold leading-6 tracking-[0] capitalize text-[#191919]">
										{formatBankCardPrice(targetAchieved)}
									</p>
								</div>
							</div>

							<div className="flex flex-1 items-start gap-3 min-[480px]:flex-none">
								<GoalTargetIcon size="1.5rem" />
								<div>
									<p className="text-[0.75rem] font-normal leading-4 tracking-[0] text-[#878787]">This Month Target</p>
									<p className="mt-1 text-[1rem] font-bold leading-6 tracking-[0] capitalize text-[#191919]">
										{formatBankCardPrice(thisMonthTarget)}
									</p>
								</div>
							</div>
						</div>

						<div className="min-w-0 w-full self-start pt-1">
							<GoalProgressChart achievedAmount={targetAchieved} targetAmount={thisMonthTarget} />
						</div>
					</div>
				</div>
			</section>
		</article>
	)
}

export default GoalsCard