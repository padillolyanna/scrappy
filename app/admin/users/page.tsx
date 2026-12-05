
import { connection } from 'next/server'
import { requireAdmin } from '@/lib/admin'
import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'

export default async function AdminUsersPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

  const { data: users } = await supabase
    .from('profiles')
    .select('id, username, display_name, mood, created_at')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold text-gray-900">Users</h1>
        <span className="text-xs text-gray-500 bg-gray-100 border border-gray-200 rounded px-2.5 py-1">
          {users?.length ?? 0} total
        </span>
      </div>

      <div className="bg-white rounded border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">Username</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">Display name</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">Mood</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">Joined</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users?.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-gray-900">@{u.username}</td>
                <td className="px-4 py-3 text-xs text-gray-600">{u.display_name ?? <span className="text-gray-300">—</span>}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{u.mood ?? <span className="text-gray-300">—</span>}</td>
                <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                  {new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/profile/${u.username}`}
                    target="_blank"
                    className="text-xs text-blue-600 hover:underline"
                  >
                    view ↗
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!users?.length && (
          <div className="text-center py-16 text-sm text-gray-400">No users yet.</div>
        )}
      </div>
    </div>
  )
}
