import { NavLink } from 'react-router-dom'
import {
	BalancesIcon,
	BillsIcon,
	CloseIcon,
	ExpensesIcon,
	GoalIcon,
	LogoutIcon,
	MoreDotsIcon,
	OverviewIcon,
	SettingsIcon,
	TransactionsIcon,
} from '../icons.jsx'
import Button from '../ui/Button'
import { user } from '../../constants/constantData'

const navItems = [
	{ label: 'Overview', path: '/', icon: OverviewIcon },
	{ label: 'Balances', path: '/balances', icon: BalancesIcon },
	{ label: 'Transactions', path: '/transactions', icon: TransactionsIcon },
	{ label: 'Bill', path: '/receipt', icon: BillsIcon },
	{ label: 'Expenses', path: '/expenses', icon: ExpensesIcon },
	{ label: 'Goal', path: '/goals', icon: GoalIcon },
	{ label: 'Settings', path: '/settings', icon: SettingsIcon },
]

const Sidebar = ({ isOpen, onClose }) => {
	return (
		<aside
			className={`sidebar-responsive fixed top-0 left-0 z-50 flex h-screen w-70 flex-col overflow-hidden px-7 py-11.5 transition-transform duration-300 ease-out min-[1367px]:translate-x-0 min-[1367px]:z-30 ${
				isOpen ? 'translate-x-0' : '-translate-x-full'
			}`}
			style={{ backgroundColor: 'var(--navbar-bg)' }}
		>
			<button
				type="button"
				onClick={onClose}
				className="sidebar-close-responsive absolute right-4 top-4 inline-grid h-8 w-8 place-items-center rounded-full text-white/65 transition hover:bg-white/6 hover:text-white"
				aria-label="Close sidebar"
			>
				<CloseIcon size="1rem" />
			</button>

			<h1 className="pr-16 font-poppins text-white lg:pr-0">FINE<span className="font-poppins-medium">bank.</span>IO</h1>

			<nav className="sidebar-nav-scroll mt-10">
				<ul className="space-y-4">
					{navItems.map((item) => {
						const Icon = item.icon

						return (
							<li key={item.path} className="overflow-hidden rounded-sm text-[#FFFFFFB2]">
								<NavLink
									to={item.path}
									onClick={onClose}
									className={({ isActive }) =>
										`flex items-center gap-3 pr-4 pl-4 py-3 hover:bg-(--primary-color) hover:text-white ${
											isActive ? 'bg-(--primary-color) text-white' : ''
										}`
									}
								>
									{Icon ? <Icon size="1.5rem" /> : null}
									<span className="sidebar-nav-label">{item.label}</span>
								</NavLink>
							</li>
						)
					})}
				</ul>
			</nav>

			<div className="mt-auto pt-8 text-white shrink-0">
				<Button
					type="button"
					onClick={() => {
						console.log('Logout clicked')
						onClose()
					}}
					icon={LogoutIcon}
					className="flex h-12 w-56 cursor-pointer items-center justify-start gap-3 rounded-sm bg-transparent px-4 py-3 text-left text-white opacity-75 transition hover:bg-[#FFFFFF14] active:bg-[#FFFFFF14]"
				>
					Logout
				</Button>

				<div className="mt-8 border-t border-white/8 pt-8">
				<div className="flex items-center gap-3">
					<img
						src={user.image}
						alt={`${user.firstName} ${user.lastName}`}
						className="h-10 w-10 rounded-full object-cover"
					/>

					<div className="min-w-0 flex-1">
						<p className="truncate text-[1rem] font-semibold leading-6 text-white">{`${user.firstName} ${user.lastName}`}</p>
						<p className="truncate text-[0.875rem] leading-5 text-white/60">View profile</p>
					</div>

					<button
						type="button"
						onClick={() => console.log('Profile menu clicked')}
						className="inline-grid shrink-0 cursor-pointer place-items-center text-white transition"
						aria-label="Open profile menu"
					>
						<MoreDotsIcon />
					</button>
				</div>
				</div>
			</div>
		</aside>
	)
}

export default Sidebar
