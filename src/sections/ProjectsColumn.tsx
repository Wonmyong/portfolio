import { usePortfolioStore } from '../store/usePortfolioStore'

export const ProjectsColumn = () => {
  const { projects } = usePortfolioStore()

  // 연도별로 그룹화
  const projectsByYear = projects.reduce((acc, project) => {
    const year = project.year || '기타'
    if (!acc[year]) {
      acc[year] = []
    }
    acc[year].push(project)
    return acc
  }, {} as Record<string, typeof projects>)

  // 연도 내림차순 정렬
  const sortedYears = Object.keys(projectsByYear).sort((a, b) => {
    if (a.includes('-')) {
      return b.localeCompare(a) // 2024-2025 같은 경우
    }
    return b.localeCompare(a)
  })

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">Projects</h2>
      <div className="space-y-6">
        {sortedYears.length > 0 ? (
          sortedYears.map((year) => (
            <div key={year} className="space-y-6">
              {projectsByYear[year].map((project) => (
                <div key={project.id} className="text-sm">
                  <div className="flex gap-2 items-start mb-2">
                    <span className="text-gray-500 text-xs font-medium">{year}</span>
                    <span className="text-gray-400">•</span>
                    <h3 className="text-gray-800 font-semibold">{project.title}</h3>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed ml-16">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm text-xs">프로젝트 정보를 추가해주세요.</p>
        )}
      </div>
    </div>
  )
}
