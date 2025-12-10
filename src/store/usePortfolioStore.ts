import { create } from 'zustand'
import type { Theme, Project, Skill, PersonalInfo, Career, Certificate } from '../types'

type PortfolioState = {
  // Theme
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void

  // Active Section
  activeSection: string
  setActiveSection: (section: string) => void

  // Portfolio Data
  personalInfo: PersonalInfo | null
  projects: Project[]
  skills: Skill[]
  careers: Career[]
  certificates: Certificate[]
  
  // Actions
  setPersonalInfo: (info: PersonalInfo) => void
  setProjects: (projects: Project[]) => void
  setSkills: (skills: Skill[]) => void
  setCareers: (careers: Career[]) => void
  setCertificates: (certificates: Certificate[]) => void
  addProject: (project: Project) => void
  addSkill: (skill: Skill) => void
  addCareer: (career: Career) => void
  addCertificate: (certificate: Certificate) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  // Theme
  theme: 'dark',
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

  // Active Section
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),

  // Portfolio Data
  personalInfo: null,
  projects: [],
  skills: [],
  careers: [],
  certificates: [],

  // Actions
  setPersonalInfo: (info) => set({ personalInfo: info }),
  setProjects: (projects) => set({ projects }),
  setSkills: (skills) => set({ skills }),
  setCareers: (careers) => set({ careers }),
  setCertificates: (certificates) => set({ certificates }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  addSkill: (skill) => set((state) => ({ skills: [...state.skills, skill] })),
  addCareer: (career) => set((state) => ({ careers: [...state.careers, career] })),
  addCertificate: (certificate) => set((state) => ({ certificates: [...state.certificates, certificate] })),
}))
