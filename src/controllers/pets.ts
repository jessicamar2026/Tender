import { Request, Response } from 'express';
import { Pet } from '../entities/Pet.js';
import { petIdCounter, pets } from '../models/pets.js';
import { CreatePetSchema } from '../validators/pets.js';

export function createPet(req: Request, res: Response): void {
  const result = CreatePetSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const newPet: Pet = {
    id: petIdCounter.value++,
    name: result.data.name,
    species: result.data.species,
    happiness: 50,
    hunger: 50,
    energy: 50,
    lastFedAt: new Date(),
  };

  pets.push(newPet);
  res.status(201).json(newPet);
}

export function getPets(req: Request, res: Response): void {
  let result = pets;
  const { species, minHappiness } = req.query;

  if (species) {
    result = result.filter((p) => p.species === species);
  }

  if (minHappiness) {
    const min = Number(minHappiness);
    result = result.filter((p) => p.happiness >= min);
  }

  res.status(200).json(result);
}

export function getPetId(req: Request, res: Response): void {
  const id = req.query;

  if (id) {
    res.status(200).json();
    return;
  }

  if (!id) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }
}

export function putPetName(req: Request, res: Response): void {
  const result = CreatePetSchema.safeParse(req.body);

  if (!result.success) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  if (!result.success) {
    res.status(400).json({ message: 'This pet has been cooked. Adopt a new one.' });
    return;
  }

  if (result.success) {
    res.status(200).json();
    return;
  }
}
