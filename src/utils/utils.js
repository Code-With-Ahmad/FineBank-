export const getCurrentDate = () => {
	return new Intl.DateTimeFormat('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
	}).format(new Date())
}

export const formatBankCardPrice = (price) => {
	if (typeof price === 'number') {
		return `$${price.toLocaleString()}`
	}

	return String(price).startsWith('$') ? String(price) : `$${price}`
}

export const getTotalCardsBalance = (cards = []) => {
	return cards.reduce((total, card) => total + (Number(card.price) || 0), 0)
}

export const maskBankCardNumber = (accountNumber = '') => {
	const digits = String(accountNumber).replace(/\s+/g, '')
	const lastFourDigits = digits.slice(-4)

	return `**** **** **** ${lastFourDigits}`
}

export const formatCompactCurrency = (price) => {
	const value = Number(price) || 0

	if (Math.abs(value) >= 1000) {
		const compactValue = new Intl.NumberFormat('en-US', {
			maximumFractionDigits: 1,
			notation: 'compact',
		}).format(value)

		return `$${compactValue.toUpperCase()}`
	}

	return `$${value}`
}

export const formatFixedCurrency = (price, fractionDigits = 2) => {
	const value = Number(price) || 0

	return `$${value.toFixed(fractionDigits)}`
}