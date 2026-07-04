import { AnimalCard } from '@/app/ui/dustboard/animal-card';
import type { AnimalImg } from '@/app/lib/definitions';
import { fetchImage } from '@/app/lib/actions';
import { Suspense } from 'react';

export default async function Page() {
  return (
    <main>
      <h1>DustBoard</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <CardWrapper />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        区画2
      </div>
    </main>
  );
}

async function CardWrapper(): Promise<React.ReactNode> {
  return (
    <>
      <Suspense key="1" fallback={<h2>ちょっと待ってね</h2>}>
        <AnimalCard animalKind='cat' />
      </Suspense>
      <Suspense key="2" fallback={<h2>ちょっと待ってね</h2>}>
        <AnimalCard animalKind='dog' />
      </Suspense>
      <Suspense key="3" fallback={<h2>ちょっと待ってね</h2>}>
        <AnimalCard animalKind='cat' />
      </Suspense>
    </>
  );
}
