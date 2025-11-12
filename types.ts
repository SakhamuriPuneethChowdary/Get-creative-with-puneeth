// FIX: Removed the circular import of 'GeneratedAudio' from './types' which conflicted with the interface declaration below.
export enum ContentType {
  Story = 'Story',
  Song = 'Lyrical Song',
  Script = 'Narrative Script',
}

export interface GeneratedAudio {
  language: string;
  url: string | null;
  isLoading: boolean;
}
