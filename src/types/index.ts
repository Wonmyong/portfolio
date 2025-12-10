export type Theme = 'light' | 'dark'

export type Project = {
  id: string
  year: string
  title: string
  description: string
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export type Skill = {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'tools' | 'other'
  level: 'beginner' | 'intermediate' | 'advanced'
  icon?: string
}

export type Tool = {
  id: string
  name: string
  level: number // 1-5
  icon?: string
}

export type SocialLink = {
  name: string
  url: string
  icon?: string
}

export type Education = {
  id: string
  school: string
  major?: string
  period: string
  status: string
  gpa?: string
  location?: string
  type?: string
}

export type PersonalInfo = {
  name: string
  title: string
  subtitle?: string
  birthDate?: string
  age?: string
  email: string
  phone?: string
  location: string
  bio: string
  avatar?: string
  education?: Education[]
  focus?: string[]
  skills?: Tool[]
  tools?: Tool[]
  socialLinks: SocialLink[]
}

export type Career = {
  id: string
  period: string
  company: string
  position?: string
  description?: string
}

export type Award = {
  id: string
  year: string
  title: string
  organization?: string
}

export type Certificate = {
  id: string
  date: string
  name: string
  description?: string
}
