import { usePortfolioStore } from '../store/usePortfolioStore'

export const CareerColumn = () => {
  const { careers, certificates } = usePortfolioStore()

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">Career</h2>
        <div className="space-y-4">
          {careers.length > 0 ? (
            careers.map((career) => (
              <div key={career.id} className="text-sm text-gray-800">
                <div className="flex gap-4 leading-relaxed">
                  <span className="text-gray-500 font-medium flex-shrink-0 w-32">
                    {career.period}
                    {career.position && ` ${career.position}`}
                  </span>
                  <span className="text-gray-700">{career.company}</span>
                </div>
                {career.description && (
                  <p className="text-gray-600 mt-1 text-xs leading-relaxed ml-36">{career.description}</p>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">경력 정보를 추가해주세요.</p>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-gray-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">Certificates</h2>
        <div className="space-y-4">
          {certificates.length > 0 ? (
            certificates.map((cert) => (
              <div key={cert.id} className="text-sm text-gray-800">
                <div className="flex gap-4 leading-relaxed">
                  <span className="text-gray-500 font-medium flex-shrink-0 w-32">{cert.date}</span>
                  <span className="text-gray-700">{cert.name}</span>
                </div>
                {cert.description && (
                  <p className="text-gray-600 mt-1 text-xs leading-relaxed ml-36">{cert.description}</p>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">자격증 정보를 추가해주세요.</p>
          )}
        </div>
      </div>
    </div>
  )
}
