import { useState } from 'react'
import { HeaderSearchIcon } from '../icons'

const SearchBar = () => {
	const [searchValue, setSearchValue] = useState('')

	const handleSearchClick = () => {
		console.log(searchValue)
		setSearchValue('')
	}

	return (
		<div className="flex h-11 w-full items-center gap-2.5 rounded-2xl bg-white px-4 shadow-[0_0.25rem_1.5rem_rgba(25,25,25,0.06)] sm:h-12 sm:px-5 sm:gap-3 lg:w-88 lg:flex-none">
			<input
				type="text"
				value={searchValue}
				onChange={(event) => setSearchValue(event.target.value)}
				placeholder="Search here"
				className="w-full bg-transparent text-[0.875rem] text-[#8d8d96] outline-none placeholder:text-[#b0b0b8] sm:text-[1rem] lg:text-[1.125rem]"
			/>
			<button
				type="button"
				onClick={handleSearchClick}
				className="shrink-0 cursor-pointer"
				aria-label="Search"
			>
				<HeaderSearchIcon size="1.5rem" className="shrink-0" />
			</button>
		</div>
	)
}

export default SearchBar