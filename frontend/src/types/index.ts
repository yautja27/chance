// ── Auth ─────────────────────────────────────────────
export interface User {
  id: string
  email: string
  name: string
  avatar_url?: string
  created_at: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  fetchMe: () => Promise<void>
}

// ── Jars ─────────────────────────────────────────────
export interface Jar {
  id: string
  user_id: string
  name: string
  description: string
  emoji: string
  color: string
  created_at: string
  experience_count: number
  pending_count: number
  done_count: number
}

export interface JarCreate {
  name: string
  description: string
  emoji: string
  color: string
}

// ── Experiences ───────────────────────────────────────
export type ExpStatus = 'pending' | 'pulled' | 'done'

export interface Experience {
  id: string
  jar_id: string
  user_id: string
  text: string
  status: ExpStatus
  photo_url?: string
  memory?: string
  created_at: string
  pulled_at?: string
  done_at?: string
}

export interface ExperienceCreate {
  text: string
  jar_id: string
}

export interface ExperienceComplete {
  memory: string
  photo_url?: string
}

// ── Memories ──────────────────────────────────────────
export interface MemoryEntry {
  experience: Experience
  jar: Jar
}

// ── API ───────────────────────────────────────────────
export interface ApiError {
  detail: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
}
