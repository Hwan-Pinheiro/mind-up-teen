import { uid } from './id'

export type User = {
  id: string
  name: string
  age: number
  interests: string[]
  alias: string
  createdAt: string
}

export type Advice = {
  emotionalInterpretation: string
  tip: string
  presupposition: string
}

export type DiaryEntry = {
  id: string
  text: string
  createdAt: string
  mood: number // 1..5
  advice?: Advice
  helpful?: boolean | null
}

export type Post = {
  id: string
  text: string
  createdAt: string
  mood?: number
  alias: string
}

const KEYS = {
  user: 'MUT_USER',
  entries: 'MUT_ENTRIES',
  posts: 'MUT_POSTS',
  points: 'MUT_POINTS',
  badges: 'MUT_BADGES'
} as const

export function getUser(): User | null {
  const raw = localStorage.getItem(KEYS.user)
  return raw ? (JSON.parse(raw) as User) : null
}

export function setUser(partial: Partial<User> & { name: string; age: number; alias: string; interests: string[] }) {
  const existing = getUser()
  const merged: User = {
    id: existing?.id ?? uid('u_'),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    name: partial.name,
    age: partial.age,
    alias: partial.alias,
    interests: partial.interests
  }
  localStorage.setItem(KEYS.user, JSON.stringify(merged))
  return merged
}

export function getEntries(): DiaryEntry[] {
  const raw = localStorage.getItem(KEYS.entries)
  return raw ? (JSON.parse(raw) as DiaryEntry[]) : []
}

export function addEntry(e: Omit<DiaryEntry, 'id' | 'createdAt'>) {
  const list = getEntries()
  const entry: DiaryEntry = { id: uid('e_'), createdAt: new Date().toISOString(), ...e }
  list.unshift(entry)
  localStorage.setItem(KEYS.entries, JSON.stringify(list))
  return entry
}

export function updateEntry(entry: DiaryEntry) {
  const list = getEntries()
  const idx = list.findIndex((x) => x.id === entry.id)
  if (idx >= 0) list[idx] = entry
  localStorage.setItem(KEYS.entries, JSON.stringify(list))
}

export function getPosts(): Post[] {
  const raw = localStorage.getItem(KEYS.posts)
  return raw ? (JSON.parse(raw) as Post[]) : []
}

export function addPost(p: Omit<Post, 'id' | 'createdAt'>) {
  const list = getPosts()
  const post: Post = { id: uid('p_'), createdAt: new Date().toISOString(), ...p }
  list.unshift(post)
  localStorage.setItem(KEYS.posts, JSON.stringify(list))
  return post
}

export function getPoints(): number {
  const raw = localStorage.getItem(KEYS.points)
  return raw ? Number(raw) : 0
}

export function addPoints(n: number) {
  const v = getPoints() + n
  localStorage.setItem(KEYS.points, String(v))
  return v
}

export function getBadges(): string[] {
  const raw = localStorage.getItem(KEYS.badges)
  return raw ? (JSON.parse(raw) as string[]) : []
}

export function addBadge(name: string) {
  const badges = new Set(getBadges())
  badges.add(name)
  localStorage.setItem(KEYS.badges, JSON.stringify(Array.from(badges)))
}
