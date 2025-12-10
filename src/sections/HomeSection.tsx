import { usePortfolioStore } from '../store/usePortfolioStore'

export const HomeSection = () => {
  const { personalInfo } = usePortfolioStore()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-20"
    >
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
          {personalInfo?.name || '안녕하세요'}
        </h1>
        <p className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-8">
          {personalInfo?.title || '포트폴리오'}
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-400 max-w-2xl mx-auto">
          {personalInfo?.bio || '제 포트폴리오에 오신 것을 환영합니다.'}
        </p>
      </div>
    </section>
  )
}
