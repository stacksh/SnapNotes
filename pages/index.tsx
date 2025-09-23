import Head from 'next/head';
import NotesApp from '../components/NotesApp';

export default function Home() {
  return (
    <div>
      <Head>
        <title>SnapNotes</title>
        <meta name="description" content="An awesome notes app built with Next.js" />
      </Head>
      <main className="min-h-screen bg-gray-50">
        <NotesApp />
      </main>
    </div>
  );
}
