export type TCommand = { id: string; label: string; keyword?: string };
export type TCommandHandler = { id: string; execute: () => void };
