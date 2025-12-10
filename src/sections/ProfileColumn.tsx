import { usePortfolioStore } from "../store/usePortfolioStore";

export const ProfileColumn = () => {
  const { personalInfo } = usePortfolioStore();

  if (!personalInfo) return null;

  return (
    <div className="space-y-8">
      <div>
        {/* 프로필 사진 */}
        <div className="mb-5">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-2 border-gray-300 shadow-inner">
            {personalInfo.avatar ? (
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-gray-400 text-3xl">👤</span>
            )}
          </div>
        </div>

        {/* 서브타이틀 */}
        {personalInfo.subtitle && (
          <h1 className="text-base font-normal text-gray-900 mb-6 leading-relaxed">
            {personalInfo.subtitle}
          </h1>
        )}

        {/* 이름 */}
        <h3 className="text-2xl font-semibold text-gray-900 mb-5 tracking-tight">
          {personalInfo.name}
        </h3>

        {/* 개인정보 */}
        <div className="space-y-1.5 text-sm text-gray-700 mb-8">
          {personalInfo.birthDate && (
            <p>
              {personalInfo.birthDate}
              {personalInfo.age && ` (${personalInfo.age})`}
            </p>
          )}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          <p>{personalInfo.email}</p>
        </div>

        {/* 학력 */}
        {personalInfo.education && personalInfo.education.length > 0 && (
          <div className="mb-8">
            <div className="space-y-4">
              {personalInfo.education.map((edu) => {
                // 년도 추출 (시작 년도만)
                const startYear =
                  edu.period.split(" ~ ")[0]?.split(".")[0] || "";
                return (
                  <div
                    key={edu.id}
                    className="text-sm text-gray-800 flex gap-4"
                  >
                    <span className="text-gray-500 font-medium flex-shrink-0 w-16">
                      {startYear}
                    </span>
                    <span className="leading-relaxed text-gray-700">
                      {edu.school}
                      {edu.major && ` ${edu.major}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 주요 사용 기술 */}
        {personalInfo.skills && personalInfo.skills.length > 0 && (
          <div className="mb-8 pt-6 border-t border-gray-300">
            <h3 className="text-xs font-medium text-gray-900 mb-3 uppercase tracking-wider">
              주요 사용 기술
            </h3>
            <div className="space-y-3">
              {personalInfo.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-gray-700">{skill.name}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`w-2 h-2 rounded-full ${
                          level <= skill.level ? "bg-gray-900" : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 주요 사용 툴 */}
        {personalInfo.tools && personalInfo.tools.length > 0 && (
          <div className="mb-8 pt-6 border-t border-gray-300">
            <h3 className="text-xs font-medium text-gray-900 mb-3 uppercase tracking-wider">
              주요 사용 툴
            </h3>
            <div className="space-y-3">
              {personalInfo.tools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-gray-700">{tool.name}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`w-2 h-2 rounded-full ${
                          level <= tool.level ? "bg-gray-900" : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FOCUS */}
      {personalInfo.focus && personalInfo.focus.length > 0 && (
        <div className="pt-6 border-t border-gray-300">
          <h3 className="text-xs font-medium text-gray-900 mb-3 uppercase tracking-wider">
            FOCUS
          </h3>
          <div className="space-y-1.5">
            {personalInfo.focus.map((item, index) => (
              <p key={index} className="text-sm text-gray-700">
                {item}
              </p>
            ))}
          </div>
        </div>
      )}

      {personalInfo.socialLinks && personalInfo.socialLinks.length > 0 && (
        <div className="pt-6 border-t border-gray-200">
          <h3 className="text-xs font-medium text-gray-900 mb-3 uppercase tracking-wider">
            ACTIVE
          </h3>
          <div className="flex gap-4">
            {personalInfo.socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
              >
                {link.icon || link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
