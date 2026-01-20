"use client";

import React, { createContext, useContext, useReducer } from "react";
import type { Currency } from "../domain";
import { addCurrency } from "../domain";
import { clampHp } from "../domain";
import { initialState } from "./initialState";

type GameAction =
  | { type: "TAKE_DAMAGE"; payload: { amount: number } }
  | { type: "HEAL"; payload: { amount: number } }
  | { type: "GAIN_XP"; payload: { amount: number } }
  | { type: "EARN_CURRENCY"; payload: Partial<Currency> };

const GameStateContext = createContext(initialState);
const GameDispatchContext = createContext<React.Dispatch<GameAction>>(() => {});

const reducer = (state: typeof initialState, action: GameAction) => {
  switch (action.type) {
    case "TAKE_DAMAGE": {
      const nextStats = clampHp({
        ...state.player.stats,
        hp: Math.max(0, state.player.stats.hp - action.payload.amount)
      });
      return { ...state, player: { ...state.player, stats: nextStats } };
    }
    case "HEAL": {
      const nextStats = clampHp({
        ...state.player.stats,
        hp: state.player.stats.hp + action.payload.amount
      });
      return { ...state, player: { ...state.player, stats: nextStats } };
    }
    case "GAIN_XP": {
      const experience = state.player.level.experience + action.payload.amount;
      const leveledUp = experience >= state.player.level.toNext;
      return {
        ...state,
        player: {
          ...state.player,
          level: {
            current: state.player.level.current + (leveledUp ? 1 : 0),
            experience: leveledUp ? experience - state.player.level.toNext : experience,
            toNext: leveledUp ? Math.round(state.player.level.toNext * 1.35) : state.player.level.toNext
          }
        }
      };
    }
    case "EARN_CURRENCY": {
      return {
        ...state,
        player: {
          ...state.player,
          currency: addCurrency(state.player.currency, action.payload)
        }
      };
    }
    default:
      return state;
  }
};

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GameStateContext.Provider value={state}>
      <GameDispatchContext.Provider value={dispatch}>
        {children}
      </GameDispatchContext.Provider>
    </GameStateContext.Provider>
  );
};

export const useGameState = () => useContext(GameStateContext);
export const useGameDispatch = () => useContext(GameDispatchContext);
