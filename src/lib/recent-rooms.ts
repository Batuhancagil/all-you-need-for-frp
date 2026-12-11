"use client";

import { useSyncExternalStore } from "react";

export type RecentRoom = {
  roomId: string;
  inviteCode: string;
  name: string;
};

const RECENT_KEY = "aynfrp:recentRooms";
const CHANGE_EVENT = "aynfrp:recent-rooms-change";
const EMPTY: RecentRoom[] = [];

let cachedRaw: string | null = null;
let cachedRooms: RecentRoom[] = EMPTY;

function parse(raw: string | null): RecentRoom[] {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as RecentRoom[]) : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function readRecentRooms(): RecentRoom[] {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(RECENT_KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedRooms = parse(raw);
  }
  return cachedRooms;
}

export function saveRecentRoom(room: RecentRoom) {
  const next = [room, ...readRecentRooms().filter((r) => r.roomId !== room.roomId)].slice(0, 5);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore storage failures
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return next;
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === RECENT_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Recent rooms from localStorage, hydration-safe (empty on the server). */
export function useRecentRooms() {
  return useSyncExternalStore(subscribe, readRecentRooms, () => EMPTY);
}
