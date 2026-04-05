import { user } from '../../constants/constantData'
import { formatFixedCurrency } from '../../utils/utils'
import {
	EntertainmentCategoryIcon,
	ExpenseRightArrowIcon,
	ExpenseFoodCategoryIcon,
	HousingCategoryIcon,
	LossArrowIcon,
	OthersCategoryIcon,
	ProfitArrowIcon,
	ShoppingCategoryIcon,
	TransportationCategoryIcon,
} from '../icons'

const expenseIcons = {
	housing: HousingCategoryIcon,
	food: ExpenseFoodCategoryIcon,
	transportation: TransportationCategoryIcon,
	entertainment: EntertainmentCategoryIcon,
	shopping: ShoppingCategoryIcon,
	others: OthersCategoryIcon,
}

const ExpensesBreakdownCard = ({ label }) => {
	const expenses = user.expenses ?? []
	const totalItems = expenses.length
	const lastRowItemsTwoColumn = totalItems % 2 || 2
	const lastRowStartTwoColumn = Math.max(totalItems - lastRowItemsTwoColumn, 0)
	const lastRowItemsThreeColumn = totalItems % 3 || 3
	const lastRowStartThreeColumn = Math.max(totalItems - lastRowItemsThreeColumn, 0)

	return (
		<article className="rounded-3xl">
			<div className="flex flex-col gap-1 min-[420px]:flex-row min-[420px]:items-baseline min-[420px]:justify-between">
				<h2 className="max-w-full text-[1.375rem] font-normal leading-7 tracking-[0] text-[#878787] min-[420px]:leading-8">{label}</h2>
				<p className="text-right text-[0.75rem] font-medium leading-4 tracking-[0] text-[#9F9F9F]">*Compare to last month</p>
			</div>
			<section className="mt-2 rounded-lg bg-white px-0 py-0 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)] lg:px-6 lg:py-5">
				<div className="grid grid-cols-1 min-[560px]:grid-cols-2 xl:grid-cols-3">
					{expenses.map((expense, index) => {
						const IconComponent = expenseIcons[expense.icon] || OthersCategoryIcon
						const TrendIcon = expense.profit ? ProfitArrowIcon : LossArrowIcon
						const categoryIcon = expense.icon === 'shopping'
							? <IconComponent size="40" />
							: <IconComponent width="40" height="56" />
						const baseBorderClass = index < totalItems - 1 ? 'border-b border-[#F3F3F3]' : ''
						const twoColumnBorderClass = `${index % 2 === 0 ? 'min-[560px]:border-r min-[560px]:border-[#F3F3F3]' : ''} ${index < lastRowStartTwoColumn ? 'min-[560px]:border-b min-[560px]:border-[#F3F3F3]' : 'min-[560px]:border-b-0'}`.trim()
						const threeColumnBorderClass = `${(index + 1) % 3 !== 0 ? 'xl:border-r xl:border-[#F3F3F3]' : 'xl:border-r-0'} ${index < lastRowStartThreeColumn ? 'xl:border-b xl:border-[#F3F3F3]' : 'xl:border-b-0'}`.trim()
						const cellBorderClass = `${baseBorderClass} ${twoColumnBorderClass} ${threeColumnBorderClass}`.trim()

						return (
							<div
								key={`${expense.title}-${index}`}
								className={cellBorderClass}
							>
								<div className="flex w-full items-center justify-start px-4 py-4 xl:justify-center xl:px-0">
									<div className="flex w-full items-center justify-between xl:grid xl:w-50 xl:max-w-50 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center xl:justify-normal xl:gap-5">
										<div className="flex min-w-0 items-center gap-4 xl:min-w-0">
											<div className="flex h-14 w-10 shrink-0 items-center justify-center">
												{categoryIcon}
											</div>

											<div className="min-w-0">
												<p className="truncate text-[0.75rem] font-medium leading-4 tracking-[0] text-[#878787]">{expense.title}</p>
												<p className="text-[1rem] font-bold leading-6 tracking-[0] capitalize text-[#191919]">{formatFixedCurrency(expense.price)}</p>
												<div className="flex items-center gap-2">
													<span className="text-[0.75rem] font-medium leading-4 tracking-[0] text-[#9F9F9F]">{expense.percentage}*</span>
													<TrendIcon size="16" />
												</div>
											</div>
										</div>

										<span className="shrink-0 text-[#D2D2D2]">
											<ExpenseRightArrowIcon size="24" />
										</span>
									</div>
								</div>
							</div>
						)
					})}
				</div>
			</section>
		</article>
	)
}

export default ExpensesBreakdownCard