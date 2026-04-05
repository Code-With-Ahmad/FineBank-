import { ChevronRightIcon, AdobeWordmarkIcon, FigmaWordmarkIcon } from '../icons'
import { user } from '../../constants/constantData'
import { formatBankCardPrice } from '../../utils/utils'

const getBillDateParts = (date) => {
	const [month = '', day = ''] = String(date).replace(',', '').split(' ')

	return {
		month,
		day,
	}
}

const billTypeIcons = {
	figma: FigmaWordmarkIcon,
	adobe: AdobeWordmarkIcon,
}

const UpcomingBillCard = ({ label }) => {
	const { upcomingBills } = user

	return (
		<article className="rounded-3xl">
			<div className="flex items-center justify-between gap-4">
				<h2 className="text-[1.375rem] font-normal leading-8 tracking-[0] text-[#878787]">{label}</h2>
				<button
					type="button"
					onClick={() => console.log('View all upcoming bills clicked')}
					className="inline-flex cursor-pointer items-center gap-2 text-[#878787]"
					aria-label="View all upcoming bills"
				>
					<span className="text-[0.75rem] font-medium leading-4 tracking-[0]">View All</span>
					<ChevronRightIcon />
				</button>
			</div>
			<section className="mt-2 w-full rounded-lg h-60 overflow-y-auto bg-white px-5 py-4 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)] sm:px-6 sm:py-5">
				<div className="space-y-5">
					{upcomingBills.map((bill, index) => {
						const { month, day } = getBillDateParts(bill.date)
						const BillTypeIcon = billTypeIcons[bill.type] || FigmaWordmarkIcon

						return (
							<div key={`${bill.type}-${bill.date}-${bill.title}`}>
								<div className="flex items-start justify-between gap-4">
									<div className="flex min-w-0 flex-1 items-start gap-4">
										<div className="flex shrink-0 flex-col items-center justify-center rounded-lg bg-[#F8F8F8] p-2 text-[#525256]">
											<span className="text-center text-[0.75rem] font-medium leading-4 tracking-[0] text-[#666666]">{month}</span>
											<span className="text-center text-[1.375rem] font-extrabold leading-8 tracking-[0] text-[#191919]">{day}</span>
										</div>

										<div className="min-w-0 pt-1">
											<BillTypeIcon />
											<p className="mt-2 text-[1rem] font-bold leading-6 tracking-[0] text-[#525256]">{bill.title}</p>
											<p className="mt-1 text-[0.75rem] font-normal leading-4 tracking-[0] text-[#9F9F9F]">Last Charge - {bill.lastDate}</p>
										</div>
									</div>

									<div className="flex shrink-0 self-start rounded-lg border border-[#E8E8E8] px-3 py-2 text-center text-[1rem] font-bold leading-6 tracking-[0] text-[#525256]">
										{formatBankCardPrice(bill.price)}
									</div>
								</div>

								{index < upcomingBills.length - 1 ? <div className="mt-5 border-t border-[#EFEFEF]" /> : null}
							</div>
						)
					})}
				</div>
			</section>
		</article>
	)
}

export default UpcomingBillCard