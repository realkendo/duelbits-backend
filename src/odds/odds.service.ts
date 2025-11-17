import { Injectable } from '@nestjs/common';

export type MatchOdds = {
  id: string;
  sport: 'football'|'basketball'|'tennis';
  home: string;
  away: string;
  startTime: string;
  odds: { home: number; draw?: number; away: number; };
  status: 'pre'|'live'|'finished';
};

@Injectable()
export class OddsService {
  private matches: MatchOdds[] = [];

  constructor() {
    // initialize with mock data
    this.matches = this.generateMockMatches();
  }

  getAll() {
    return this.matches;
  }

  // simulate odds fluctuation
  updateOddsRandomly() {
    this.matches = this.matches.map(m => ({
      ...m,
      odds: {
        home: Number((m.odds.home * (0.95 + Math.random() * 0.1)).toFixed(2)),
        draw: m.odds.draw ? Number((m.odds.draw * (0.95 + Math.random() * 0.1)).toFixed(2)) : undefined,
        away: Number((m.odds.away * (0.95 + Math.random() * 0.1)).toFixed(2)),
      }
    }));
  }

  // create a new room/match (for demo)
  createMatch(payload: Partial<MatchOdds>) {
    const id = (Math.random()*1e9).toFixed(0);
    const match: MatchOdds = {
      id,
      sport: payload.sport || 'football',
      home: payload.home || `Team ${Math.floor(Math.random()*100)}`,
      away: payload.away || `Team ${Math.floor(Math.random()*100)}`,
      startTime: payload.startTime || new Date().toISOString(),
      odds: payload.odds || { home: 1.9, draw: 3.2, away: 2.1 },
      status: 'pre'
    };
    this.matches.unshift(match);
    return match;
  }

  private generateMockMatches(): MatchOdds[] {
    return [
      { id: 'm1', sport:'football', home:'Rangers', away:'Celtic', startTime: new Date().toISOString(), odds:{home:1.88, draw:3.40, away:4.50}, status:'pre' },
      { id: 'm2', sport:'basketball', home:'Lakers', away:'Heat', startTime: new Date().toISOString(), odds:{home:1.50, away:2.70}, status:'pre' },
      { id: 'm3', sport:'tennis', home:'Nadal', away:'Djokovic', startTime: new Date().toISOString(), odds:{home:1.90, away:1.95}, status:'pre' },
    ];
  }
}
