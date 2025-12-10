import { ProfileColumn } from './ProfileColumn'
import { CareerColumn } from './CareerColumn'
import { ProjectsColumn } from './ProjectsColumn'

export const MainPage = () => {
  return (
    <section id="home" className="py-10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 bg-white rounded-lg shadow-sm">
          {/* 왼쪽 컬럼: Profile */}
          <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-gray-300 pb-10 lg:pb-10 px-8 lg:px-12 mb-8 lg:mb-0 pt-8 lg:pt-10">
            <ProfileColumn />
          </div>

          {/* 중앙 컬럼: Career & Certificates */}
          <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-gray-300 pb-10 lg:pb-10 px-8 lg:px-12 mb-8 lg:mb-0 pt-8 lg:pt-10">
            <CareerColumn />
          </div>

          {/* 오른쪽 컬럼: Projects */}
          <div className="lg:col-span-1 pl-8 lg:pl-12 pb-10 lg:pb-10 pt-8 lg:pt-10">
            <ProjectsColumn />
          </div>
        </div>
      </div>
    </section>
  )
}
