'use server';

import { AnimalImg, AnimalKind } from '@/app/lib/definitions';
import { ExaustiveError } from '@/app/lib/errors';

export async function fetchImage(animalKind: AnimalKind): Promise<AnimalImg> {
  let url: string;
  switch (animalKind) {
    case 'cat':
      url = `https://api.thecatapi.com/v1/images/search?time=${new Date().getTime()}`;
      break;
    case 'dog':
      url = `https://api.thedogapi.com/v1/images/search?time=${new Date().getTime()}`;
      break;
    default:
      throw new ExaustiveError(animalKind);
  }

  const res = await fetch(url!, { cache: 'no-store' });
  const images = await res.json();
  const image = images[0];
  image[animalKind] = animalKind;
  return image;
}

