import { MongoClient } from 'mongodb';

export const runtime = 'nodejs';

type SearchCount = {
  _id: string;
  provider: 'github' | 'gitlab';
  username: string;
  searches: number;
  firstSearchedAt: Date;
  lastSearchedAt: Date;
};

let client: MongoClient | undefined;

export async function POST(request: Request) {
  const uri = process.env.MONGODB_URI;
  if (!uri) return new Response(null, { status: 204 });
  if (request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 });
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return new Response(null, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  const username = typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
  const provider = body?.provider;
  if ((provider !== 'github' && provider !== 'gitlab') || !/^[a-z0-9][a-z0-9._-]{0,254}$/.test(username)) {
    return new Response(null, { status: 400 });
  }
  if (provider === 'github' && username === 'demo') return new Response(null, { status: 204 });

  try {
    client ??= new MongoClient(uri, {
      maxPoolSize: 4,
      maxIdleTimeMS: 60_000,
      serverSelectionTimeoutMS: 4000,
      waitQueueTimeoutMS: 2000,
      socketTimeoutMS: 4000,
    });
    const now = new Date();
    await client.db().collection<SearchCount>('gitstory_searches').updateOne(
      { _id: `${provider}:${username}` },
      {
        $setOnInsert: { provider, username, firstSearchedAt: now },
        $inc: { searches: 1 },
        $max: { lastSearchedAt: now },
      },
      { upsert: true },
    );
    return new Response(null, { status: 204 });
  } catch {
    console.warn('GitStory search count could not be recorded.');
    return new Response(null, { status: 503 });
  }
}
