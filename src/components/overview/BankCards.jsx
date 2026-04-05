import { BankCardArrowIcon } from '../icons'
import { formatBankCardPrice, maskBankCardNumber } from '../../utils/utils'
import { AmexLogo, MastercardLogo, VisaLogo } from '../icons'
const typeMap = {
	visa: {
		Logo: VisaLogo,
	},
	mastercard: {
		Logo: MastercardLogo,
	},
	amex: {
		Logo: AmexLogo,
	},
}
const BankCards = ({ type = 'mastercard', accountType = 'Credit Card', accountNumber, price }) => {
	const resolvedType = typeMap[type] ?? typeMap.mastercard
	const Logo = resolvedType.Logo

	return (
		<article
			className="w-full rounded-lg p-4 text-white"
			style={{ backgroundColor: 'var(--primary-color)' }}
		>
			<div className="flex items-start justify-between gap-4">
				<div>
					<p className="text-[0.875rem] font-medium leading-5 tracking-[0] text-[#FFFFFFB2] capitalize">Account Type</p>
					<h3 className="text-[1rem] font-bold leading-6 tracking-[0] text-white capitalize">{accountType}</h3>
				</div>
				<div className="flex h-8 w-14 items-center justify-center">
					<Logo />
				</div>
			</div>

			<div className="flex items-center justify-between gap-4">
				<p className="text-[0.875rem] font-medium leading-5 tracking-[0] text-white/80 capitalize">{maskBankCardNumber(accountNumber)}</p>
				<div className="flex items-center gap-4">
					<span className="text-right text-[1rem] font-bold leading-6 tracking-[0] text-white capitalize">{formatBankCardPrice(price)}</span>
					<button
						type="button"
						onClick={() => console.log('Bank card action clicked')}
						className="inline-grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full bg-white"
						aria-label="Open bank card details"
					>
						<BankCardArrowIcon />
					</button>
				</div>
			</div>
		</article>
	)
}

export default BankCards