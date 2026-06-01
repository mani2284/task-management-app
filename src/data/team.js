// The 12 team members. Each has an id, name, and role.
// Avatars use initials so we don't need image files.
export const TEAM = [
  { id: 'u1', name: 'Aarav Sharma', role: 'Frontend Developer' },
  { id: 'u2', name: 'Diya Patel', role: 'Backend Developer' },
  { id: 'u3', name: 'Vihaan Mehta', role: 'UI/UX Designer' },
  { id: 'u4', name: 'Ananya Iyer', role: 'QA Engineer' },
  { id: 'u5', name: 'Kabir Nair', role: 'DevOps Engineer' },
  { id: 'u6', name: 'Saanvi Reddy', role: 'Product Manager' },
  { id: 'u7', name: 'Arjun Gupta', role: 'Frontend Developer' },
  { id: 'u8', name: 'Ishaan Verma', role: 'Backend Developer' },
  { id: 'u9', name: 'Myra Joshi', role: 'Data Analyst' },
  { id: 'u10', name: 'Reyansh Rao', role: 'Mobile Developer' },
  { id: 'u11', name: 'Aadhya Singh', role: 'QA Engineer' },
  { id: 'u12', name: 'Kiara Menon', role: 'UI/UX Designer' },
]

// Helper: turn a full name into initials, e.g. "Aarav Sharma" -> "AS".
export function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// Quick lookup of a member by their id.
export function memberById(id) {
  return TEAM.find((m) => m.id === id)
}
