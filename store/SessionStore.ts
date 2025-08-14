import { atom } from 'jotai';
import { User } from '../models';

export const sessionStore = atom<User | null>(null);
