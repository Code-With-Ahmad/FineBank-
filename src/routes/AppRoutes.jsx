import { Route, Routes } from 'react-router-dom'
import Balances from '../pages/Balances'
import Expenses from '../pages/Expenses'
import Goals from '../pages/Goals'
import Layout from '../components/layout/Layout'
import NotFound from '../pages/NotFound'
import Overview from '../pages/Overview'
import Receipt from '../pages/Receipt'
import Settings from '../pages/Settings'
import Transactions from '../pages/Transactions'

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="balances" element={<Balances />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="goals" element={<Goals />} />
        <Route path="settings" element={<Settings />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="receipt" element={<Receipt />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes