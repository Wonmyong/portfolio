import { useEffect } from "react";
import { Header } from "./components/layout/Header";
import { MainPage } from "./sections/MainPage";
import { usePortfolioStore } from "./store/usePortfolioStore";
// import { calculateAge } from "./utils/age";
import type { PersonalInfo, Project, Career, Certificate } from "./types";

function App() {
  const { setPersonalInfo, setProjects, setCareers, setCertificates } =
    usePortfolioStore();

  // 초기 데이터 설정
  useEffect(() => {
    const birthDate = "1992. 10. 08";
    // const age = calculateAge(birthDate);

    const personalInfo: PersonalInfo = {
      name: "김원명",
      title: "Frontend Developer",
      subtitle: "",
      birthDate: birthDate,
      // age: `만 ${age}세`,
      email: "sea1769@naver.com",
      phone: "010-7766-1769",
      location: "South Korea",
      bio: "",
      education: [
        {
          id: "1",
          school: "한국방송통신대학교",
          major: "컴퓨터과학과",
          period: "2023.09 ~ 2025.08",
          status: "편입/졸업",
          gpa: "2/4.5",
        },
        {
          id: "2",
          school: "부산경상대학교",
          major: "컴퓨터전공",
          period: "2011.03 ~ 2016.02",
          status: "졸업",
          location: "부산",
          gpa: "3.71/4.5",
          type: "주간",
        },
        {
          id: "3",
          school: "건국고등학교",
          major: "이과계열",
          period: "2008.02 ~ 2011.02",
          status: "졸업",
        },
      ],
      skills: [
        {
          id: "1",
          name: "PHP ( Codeigniter 3,4 )",
          level: 4, // 난이도 중
        },
        {
          id: "2",
          name: "Mysql / Oracle",
          level: 4, // 난이도 중
        },
        {
          id: "3",
          name: "VUE 2,3",
          level: 5, // 난이도 상
        },
        {
          id: "4",
          name: "React & Next.js",
          level: 3, // 난이도 중
        },
      ],
      tools: [
        {
          id: "1",
          name: "VScode",
          level: 3, // 난이도 중
        },
        {
          id: "2",
          name: "Cursor AI",
          level: 4, // 난이도 중
        },
        {
          id: "3",
          name: "Figma",
          level: 2, // 난이도 하
        },
      ],
      socialLinks: [],
    };

    // 경력 정보
    const careers: Career[] = [
      {
        id: "1",
        period: "2021.09 ~",
        company: "로보틱박스",
        position: "재직 중",
      },
      {
        id: "2",
        period: "2018.08 ~ 2020.01",
        company: "에이치엠씨",
      },
      {
        id: "3",
        period: "2015.10 ~ 2018.01",
        company: "부산경상대학 전산실",
      },
    ];

    const certificates: Certificate[] = [
      {
        id: "1",
        date: "2024.12",
        name: "SQL개발자(SQLD자격)",
      },
    ];

    const projects: Project[] = [];

    setPersonalInfo(personalInfo);
    setProjects(projects);
    setCareers(careers);
    setCertificates(certificates);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <Header />
      <main>
        <MainPage />
      </main>
    </div>
  );
}

export default App;
