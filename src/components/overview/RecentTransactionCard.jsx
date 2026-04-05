import { useState } from 'react'
import { user } from '../../constants/constantData'
import { formatFixedCurrency } from '../../utils/utils'
import { ChevronRightIcon, FoodCategoryIcon, GamesCategoryIcon, ShoppingCategoryIcon, TaxiCategoryIcon } from '../icons'

const transactionTabs = ['All', 'Revenue', 'Expenses']

const transactionIcons = {
	games: GamesCategoryIcon,
	shopping: ShoppingCategoryIcon,
	food: FoodCategoryIcon,
	taxi: TaxiCategoryIcon,
}

const RecentTransactionCard = ({ label }) => {
	const [activeTab, setActiveTab] = useState('All')
	const transactions = user.transactions ?? []
	const filteredTransactions = activeTab === 'All'
		? transactions
		: transactions.filter((transaction) => transaction.category === activeTab)

	return (
		<article className="rounded-3xl">
			<div className="flex items-center justify-between gap-4">
				<h2 className="text-[1.375rem] font-normal leading-8 tracking-[0] text-[#878787]">{label}</h2>
				<button
					type="button"
					onClick={() => console.log('View all recent transactions clicked')}
					className="inline-flex cursor-pointer items-center gap-2 text-[#878787]"
					aria-label="View all recent transactions"
				>
					<span className="text-[0.75rem] font-medium leading-4 tracking-[0] text-[#878787]">View All</span>
					<span className="text-[#878787]">
						<ChevronRightIcon />
					</span>
				</button>
			</div>
			<section className="mt-2 flex h-60 w-full flex-col rounded-lg bg-white px-5 py-5 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)] xl:h-142 xl:px-6">
				<div className="mb-3 flex items-center gap-6">
					{transactionTabs.map((tab) => {
						const isActive = tab === activeTab

						return (
							<button
								key={tab}
								type="button"
								onClick={() => setActiveTab(tab)}
								className={`cursor-pointer border-b-2 pb-3 font-bold text-[1rem] leading-6 tracking-[0] capitalize ${isActive ? 'border-(--primary-color) text-(--primary-color)' : 'border-transparent text-[#525256]'}`}
							>
								{tab}
							</button>
						)
					})}
				</div>

				<div className="recent-transactions-scroll mt-4 flex-1 overflow-y-auto pr-1">
					<div className="space-y-5">
						{filteredTransactions.map((transaction, index) => {
							const TransactionIcon = transactionIcons[transaction.icon] || ShoppingCategoryIcon

							return (
								<div key={`${transaction.title}-${transaction.date}-${index}`}>
									<div className="flex items-start justify-between gap-3">
										<div className="flex min-w-0 items-start gap-3">
											<TransactionIcon size="40" />
											<div className="min-w-0">
												<p className="truncate text-[1rem] font-semibold leading-6 tracking-[0] text-[#191919]">{transaction.title}</p>
												<p className="truncate text-[0.75rem] font-normal leading-4 tracking-[0] text-[#9F9F9F]">{transaction.description}</p>
											</div>
										</div>

										<div className="shrink-0 text-right">
											<p className="text-[1rem] font-semibold leading-6 tracking-[0] text-[#525256]">{formatFixedCurrency(transaction.price)}</p>
											<p className="text-[0.75rem] font-normal leading-4 tracking-[0] text-[#9F9F9F]">{transaction.date}</p>
										</div>
									</div>

									{index < filteredTransactions.length - 1 ? <div className="mt-5 border-t border-[#EFEFEF]" /> : null}
								</div>
							)
						})}
					</div>
				</div>
			</section>
		</article>
	)
}

export default RecentTransactionCard