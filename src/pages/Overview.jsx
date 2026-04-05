import ExpensesBreakdownCard from '../components/overview/ExpensesBreakdownCard'
import GoalsCard from '../components/overview/GoalsCard'
import RecentTransactionCard from '../components/overview/RecentTransactionCard'
import StatisticsCard from '../components/overview/StatisticsCard'
import TotalBalanceCard from '../components/overview/TotalBalanceCard'
import UpcomingBillCard from '../components/overview/UpcomingBillCard'

const Overview = () => {
	return (
		<section className="w-full">
			<div className="overview-grid">
				<TotalBalanceCard label="Total Balance" />
				<GoalsCard label="Goals" />
				<UpcomingBillCard label="Upcoming Bill" />
				<div className="xl:hidden">
					<RecentTransactionCard label="Recent Transaction" />
				</div>
			</div>
			<div className="mt-6 grid gap-6 xl:grid-cols-3 xl:items-start">
				<div className="hidden xl:block">
					<RecentTransactionCard label="Recent Transaction" />
				</div>

				<div className="min-w-0 space-y-6 xl:col-span-2">
					<StatisticsCard label="Statistics" />
					<ExpensesBreakdownCard label="Expenses Breakdown" />
				</div>
			</div>
		</section>
	)
}

export default Overview