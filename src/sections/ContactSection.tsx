import { usePortfolioStore } from '../store/usePortfolioStore'

export const ContactSection = () => {
  const { personalInfo } = usePortfolioStore()

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Contact
        </h2>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-md">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  이메일
                </h3>
                <a
                  href={`mailto:${personalInfo?.email || ''}`}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {personalInfo?.email || '이메일 주소'}
                </a>
              </div>

              {personalInfo?.socialLinks && personalInfo.socialLinks.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    소셜 링크
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {personalInfo.socialLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
