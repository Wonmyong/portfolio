import { usePortfolioStore } from '../../store/usePortfolioStore'

export const Footer = () => {
  const { personalInfo, theme, toggleTheme } = usePortfolioStore()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} {personalInfo?.name || 'Portfolio'}. All rights reserved.
          </p>
          
          {personalInfo?.socialLinks && personalInfo.socialLinks.length > 0 && (
            <div className="flex gap-4">
              {personalInfo.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}

          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-gray-800 dark:bg-gray-700 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </footer>
  )
}
