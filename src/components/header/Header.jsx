import { HeaderArrowIcon, HeaderBellActiveIcon, HeaderBellIcon, MenuIcon } from '../icons'
import SearchBar from '../ui/SearchBar'
import { user } from '../../constants/constantData'
import { getCurrentDate } from '../../utils/utils'

const Header = ({ onOpenSidebar }) => {
	const currentDate = getCurrentDate()

	const hasNotifications = user.notifications.length > 0

	return (
		<header className="w-full border-b border-[#DBDBDB] bg-[#E8E8E8] px-4 py-4 sm:px-6 sm:py-5">
			<div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:gap-0">
				<div className="flex w-full items-start justify-between gap-3 lg:flex-1 lg:items-center">
					<div className="flex min-w-0 items-start gap-3 text-[#191919] min-[480px]:items-center lg:items-center">
						<button
							type="button"
							onClick={onOpenSidebar}
							className="header-menu-responsive inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#191919] lg:h-11 lg:w-11"
							aria-label="Open sidebar"
						>
							<MenuIcon size="1.25rem" />
						</button>
						<div className="min-w-0 min-[480px]:flex min-[480px]:items-center min-[480px]:gap-4 lg:gap-6">
							<h1 className="truncate text-[1.125rem] font-bold leading-6 tracking-[0] sm:text-[1.25rem] sm:leading-7 lg:text-[1.5rem] lg:leading-7">
								Hello {user.firstName}
							</h1>
							<div className="mt-1 flex min-w-0 items-center gap-1.5 text-[#9a9aa3] min-[480px]:mt-0">
								<HeaderArrowIcon size="1rem" className="shrink-0 opacity-100 lg:h-6 lg:w-6" />
								<span className="block max-w-[8.5rem] truncate text-[0.75rem] font-normal leading-4 tracking-[0] min-[480px]:max-w-[9rem] sm:max-w-[11rem] sm:text-[0.875rem] sm:leading-5 lg:max-w-none">
									{currentDate}
								</span>
							</div>
						</div>
					</div>

					<button
						type="button"
						onClick={() => console.log('Notifications clicked')}
						className="relative inline-grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-[#63636b] transition hover:bg-black/5 lg:mr-6.25 lg:h-12 lg:w-12"
						aria-label="Open notifications"
					>
						{hasNotifications ? (
							<HeaderBellActiveIcon size="1.5rem" className="shrink-0 opacity-100" />
						) : (
							<HeaderBellIcon size="1.5rem" className="shrink-0 opacity-100" />
						)}
					</button>
				</div>

				<div className="w-full lg:w-auto">
					<SearchBar />
				</div>
			</div>
		</header>
	)
}

export default Header