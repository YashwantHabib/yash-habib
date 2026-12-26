"use client";

import { useState } from "react";

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const box = "";
const button = "text-base text-zinc-900 border-2 border-yellow-400 px-2 py-1 bg-yellow-400 hover:border-teal-400";
const field = "text-base text-zinc-200 font-mono  w-28 border-2 border-zinc-600 bg-transparent px-2 py-1";

function SeedInput({ seed, onChange }: { seed: number; onChange: (n: number) => void }) {
  return (
    <label>
      Seed{" "}
      <input
        type="number"
        className={field}
        value={seed}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

const roll = (next: () => number) =>
  Array.from({ length: 5 }, () => Math.floor(next() * 100));

export function SeedLab() {
  const [seed, setSeed] = useState(42);
  const [wild, setWild] = useState<number[]>([]);
  const [runs, setRuns] = useState(0);

  return (
    <div className={box}>
      <div className="flex flex-wrap items-center gap-3">
        <SeedInput seed={seed} onChange={setSeed} />
        <button
          className={button}
          onClick={() => {
            setWild(roll(Math.random));
            setRuns(runs + 1);
          }}
        >
          Run again
        </button>
      </div>
      <p className="mt-3 text-teal-300">Seeded: {roll(mulberry32(seed)).join("  ·  ")}</p>
      <p className="text-pink-400">
        Math.random: {wild.length ? wild.join("  ·  ") : "press Run again"}
      </p>
      <p className="text-zinc-400">Runs: {runs}. Which row stayed put?</p>
    </div>
  );
}

export function WorldMap() {
  const [seed, setSeed] = useState(7);
  const next = mulberry32(seed);
  const tiles = Array.from({ length: 160 }, () => {
    const n = next();
    return n < 0.25 ? "bg-sky-600" : n < 0.75 ? "bg-green-600" : n < 0.92 ? "bg-green-900" : "bg-zinc-400";
  });

  return (
    <div className={box}>
      <div className="flex flex-wrap items-center gap-3">
        <SeedInput seed={seed} onChange={setSeed} />
        <button className={button} onClick={() => setSeed(Math.floor(Math.random() * 10000))}>
          New world
        </button>
      </div>
      <div
        className="mt-3 grid max-w-sm grid-cols-[repeat(16,1fr)]"
        role="img"
        aria-label={`Tile map generated from seed ${seed}`}
      >
        {tiles.map((color, i) => (
          <div key={i} className={`aspect-square ${color}`} />
        ))}
      </div>
      <p className="mt-3 text-zinc-400">160 tiles, stored as one number: {seed}</p>
    </div>
  );
}