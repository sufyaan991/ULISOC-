"use client";
import { useState } from "react";

// Live text whose changed characters turn over: the old one lifts away and the new one rises
// into place. Unchanged characters stay still. Screen readers get the plain value.
export function Ticker({ value, className }: { value: string; className?: string }) {
  const [state, setState] = useState({ cur: value, prev: value, n: 0 });
  if (value !== state.cur) setState({ cur: value, prev: state.cur, n: state.n + 1 });
  const { cur, prev, n } = state;
  return (
    <span className={className ? `tk ${className}` : "tk"}>
      <span className="sr-only">{cur}</span>
      <span className="tk-row" aria-hidden="true">
        {cur.split("").map((c, i) => {
          const old = prev[i];
          const changed = n > 0 && old !== c;
          return (
            <span className="tk-c" key={i}>
              {changed && old !== undefined && (
                <span className="tk-out" key={`o${n}`}>
                  {old}
                </span>
              )}
              <span className={changed ? "tk-in" : undefined} key={changed ? `n${n}` : "s"}>
                {c}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
