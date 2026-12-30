type GitHubRequest = {
  method?: string
}

type GitHubResponse = {
  status: (code: number) => GitHubResponse
  setHeader: (name: string, value: string) => void
  json: (body: unknown) => void
  end: () => void
}

type CachedGitHubResponse = {
  expiresAt: number
  data: unknown
}

const username = 'adarshpatil-07'
const cacheTtlMs = 15 * 60 * 1000
let cache: CachedGitHubResponse | null = null

const query = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      repositories(first: 1, privacy: PUBLIC) { totalCount }
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              color
            }
          }
        }
      }
    }
    mergedPullRequests: search(query: "is:pr is:merged author:adarshpatil-07", type: ISSUE, first: 1) {
      issueCount
    }
  }
`

export default async function handler(req: GitHubRequest, res: GitHubResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  if (cache && cache.expiresAt > Date.now()) {
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600')
    res.status(200).json(cache.data)
    return
  }

  const token = process.env.GITHUB_TOKEN
  if (!token) {
    res.status(503).json({ error: 'GitHub API is not configured on the server.' })
    return
  }

  const to = new Date()
  const from = new Date(to)
  from.setUTCFullYear(from.getUTCFullYear() - 1)

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'adarshpatil-portfolio',
      },
      body: JSON.stringify({ query, variables: { login: username, from: from.toISOString(), to: to.toISOString() } }),
    })
    const payload = await response.json() as { data?: { user?: unknown }; errors?: Array<{ message?: string }> }

    if (!response.ok || payload.errors || !payload.data?.user) {
      throw new Error(payload.errors?.[0]?.message || 'GitHub API request failed.')
    }

    const user = payload.data.user as {
      repositories: { totalCount: number }
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number
          weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number; contributionLevel: string; color: string }> }>
        }
      }
    }
    const calendar = user.contributionsCollection.contributionCalendar
    const mergedPullRequests = (payload.data as { mergedPullRequests: { issueCount: number } }).mergedPullRequests
    const data = {
      mergedPullRequests: mergedPullRequests.issueCount,
      publicRepos: user.repositories.totalCount,
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    }

    cache = { data, expiresAt: Date.now() + cacheTtlMs }
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600')
    res.status(200).json(data)
  } catch (error) {
    res.status(502).json({ error: error instanceof Error ? error.message : 'Unable to load GitHub data.' })
  }
}
