import Navbar from '../components/Navbar'
import SummaryCards from '../components/SummaryCards'
import SummaryCharts from '../components/SummaryCharts'

export default function Summary(){
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="p-4 md:p-8 space-y-6">
        <SummaryCards />
        <SummaryCharts />
      </main>
    </div>
  )
}
