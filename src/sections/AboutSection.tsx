import { usePortfolioStore } from '../store/usePortfolioStore'

export const AboutSection = () => {
  const { personalInfo } = usePortfolioStore()

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          About Me
        </h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                {personalInfo?.name || '이름'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {personalInfo?.bio || '소개 내용을 입력하세요.'}
              </p>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>📍 {personalInfo?.location || '위치'}</p>
                <p>📧 {personalInfo?.email || '이메일'}</p>
              </div>
            </div>
            
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 h-64 flex items-center justify-center">
              <p className="text-gray-400">프로필 이미지</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
