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

export const gameSortProperties = [
  "title",
  "dateAdded",
  "rating",
] as const satisfies readonly (keyof Game)[];

export type GameSortProperty = (typeof gameSortProperties)[number];

export function isGameSortProperty(value: string): value is GameSortProperty {
  return gameSortProperties.includes(value as GameSortProperty);
}

export const sortDirections = ["asc", "desc"] as const;

export type SortDirection = (typeof sortDirections)[number];

export function isSortDirection(value: string): value is SortDirection {
  return sortDirections.includes(value as SortDirection);
}

export type GameSortKey = `${GameSortProperty}_${SortDirection}`;

export const gameSortKeys: readonly GameSortKey[] = gameSortProperties.flatMap(
  (property) => {
    return sortDirections.map(
      (direction) => `${property}_${direction}` as const,
    );
  },
);

export function isGameSortKey(value: string): value is GameSortKey {
  return gameSortKeys.includes(value as GameSortKey);
}
