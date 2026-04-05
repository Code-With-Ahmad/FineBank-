import { useState } from 'react'
import { user } from '../../constants/constantData'
import { ChevronLeftIcon, ChevronRightIcon } from '../icons'
import { formatBankCardPrice, getTotalCardsBalance } from '../../utils/utils'
import BankCards from './BankCards'

const TotalBalanceCard = ({ label }) => {
	const cards = user.accountDetails?.cards ?? []
	const [activeCardIndex, setActiveCardIndex] = useState(0)
	const activeCard = cards[activeCardIndex] ?? null
	const totalCardsBalance = getTotalCardsBalance(cards)
	const isPreviousDisabled = activeCardIndex === 0
	const isNextDisabled = activeCardIndex === cards.length - 1

	const handlePrevious = () => {
		if (isPreviousDisabled) {
			return
		}

		setActiveCardIndex((currentIndex) => currentIndex - 1)
	}

	const handleNext = () => {
		if (isNextDisabled) {
			return
		}

		setActiveCardIndex((currentIndex) => currentIndex + 1)
	}

	return (
		<article className="flex flex-col gap-2 rounded-3xl">
			<h2 className="text-[1.375rem] font-normal leading-8 tracking-[0] text-[#878787]">{label}</h2>
			<section className="flex h-60 w-full flex-col gap-4 rounded-lg bg-white px-6 py-5 shadow-[0_1.25rem_1.5625rem_0_rgba(76,103,100,0.1)]">
				<div className="flex items-center justify-between gap-4">
					<p className="text-[1.375rem] font-extrabold leading-8 tracking-[0] text-[#191919]">
						{formatBankCardPrice(totalCardsBalance)}
					</p>
					<p className="text-right text-[0.875rem] font-medium leading-5 tracking-[0] text-[#525256] capitalize">
						All Accounts
					</p>
				</div>

				<div className="border-t border-[#E8E8E8]" />

				{activeCard ? (
					<div className="min-h-26">
						<BankCards
							type={activeCard.cardType}
							accountType={activeCard.accountType}
							accountNumber={activeCard.accountNumber}
							price={activeCard.price}
						/>
					</div>
				) : null}

				<div className="flex items-center justify-between gap-4 text-[0.875rem] leading-5 tracking-[0]">
					<button
						type="button"
						onClick={handlePrevious}
						disabled={isPreviousDisabled}
						className={`inline-flex items-center gap-2 text-[0.875rem] font-medium leading-5 capitalize ${isPreviousDisabled ? 'cursor-not-allowed text-[#D1D1D1]' : 'cursor-pointer text-[#191919]'}`}
					>
						<ChevronLeftIcon />
						<span>Previous</span>
					</button>

					<div className="flex items-center gap-2">
						{cards.map((card, index) => (
							<button
								key={`${card.accountNumber}-${index}`}
								type="button"
								onClick={() => setActiveCardIndex(index)}
								aria-label={`Show ${card.accountType}`}
								className={`h-3 w-3 rounded-full ${index === activeCardIndex ? 'bg-(--primary-color)' : 'bg-[#D3D3D3]'}`}
							/>
						))}
					</div>

					<button
						type="button"
						onClick={handleNext}
						disabled={isNextDisabled}
						className={`inline-flex items-center gap-2 text-[0.875rem] font-medium leading-5 capitalize ${isNextDisabled ? 'cursor-not-allowed text-[#D1D1D1]' : 'cursor-pointer text-[#191919]'}`}
					>
						<span>Next</span>
						<ChevronRightIcon />
					</button>
				</div>
			</section>
		</article>
	)
}

export default TotalBalanceCard