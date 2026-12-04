const platforms = ["PC", "PlayStation", "Switch", "Xbox"] as const;

export type Platform = (typeof platforms)[number];

export function isPlatform(value: string): value is Platform {
  return platforms.includes(value as Platform);
}

export const statuses = ["Planned", "Playing", "Finished", "Dropped"] as const;

export type Status = (typeof statuses)[number];

export function isStatus(value: string): value is Status {
  return statuses.includes(value as Status);
}

export type GameStatus = Pick<Game, "id" | "status">;

export type Game = {
  id: string;
  thumbnail?: string;
  title: string;
  platform: Platform;
  status: Status;
  dateAdded: Date;
  rating?: number;
  note?: string;
};

export type NewGame = Omit<Game, "id" | "dateAdded">;
