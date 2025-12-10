import { usePortfolioStore } from '../../store/usePortfolioStore'

export const Header = () => {
  const { personalInfo } = usePortfolioStore()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-300 shadow-sm">
      <nav className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between py-5">
          <h2 className="text-sm font-semibold text-gray-800 tracking-wide">Profile</h2>
          <span className="text-sm font-medium text-gray-700">
            {personalInfo?.title || ''}
          </span>
        </div>
      </nav>
    </header>
  )
}
