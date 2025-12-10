import { usePortfolioStore } from '../../store/usePortfolioStore'

export const Header = () => {
  const { personalInfo } = usePortfolioStore()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between py-4">
          <h2 className="text-sm font-normal text-gray-900">Profile</h2>
          <span className="text-sm font-normal text-gray-900">
            {personalInfo?.title || ''}
          </span>
        </div>
      </nav>
    </header>
  )
}
