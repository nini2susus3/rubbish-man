export type AnimalKind = 'cat' | 'dog';
export type AnimalImg = {
  id: string;
  url: string;
  width: number;
  height: number;
  animalKind: AnimalKind;
};

