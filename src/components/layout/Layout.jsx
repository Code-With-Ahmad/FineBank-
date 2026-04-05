import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../header/Header'
import Sidebar from './Sidebar'

const Layout = () => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false)

	return (
		<div>
			{isSidebarOpen ? (
				<button
					type="button"
					className="layout-overlay-responsive fixed inset-0 z-40 bg-black/40"
					onClick={() => setIsSidebarOpen(false)}
					aria-label="Close sidebar overlay"
				/>
			) : null}

			<Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
			<main className="layout-main bg-[#E8E8E8]">
				<Header onOpenSidebar={() => setIsSidebarOpen(true)} />
				<div className="layout-body px-4 py-5 sm:px-6">
					<Outlet />
				</div>
			</main>
		</div>
	)
}

export default Layout
