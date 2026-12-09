import useSWR from 'swr';
import { fetcher } from '@lib/fetcher';
import type { ValidApiEndpoints } from '@lib/types/api';
import type { NowPlaying } from '@lib/types/spotify';

type NowPlayingTrack = {
  track?: NowPlaying;
  isLoading: boolean;
};

/**
 * Get the current playing track from Spotify.
 */
export function useNowPlayingTrack(): NowPlayingTrack {
  const { data: track, isLoading } = useSWR<
    NowPlaying,
    unknown,
    ValidApiEndpoints
  >('/api/spotify', fetcher, {
    // Was 5s: the footer widget re-fetched Spotify and re-rendered on
    // every page, every 5 seconds, forever. Tracks last minutes, so
    // 30s is plenty and stops the constant background churn.
    refreshInterval: 30000
  });

  return { track, isLoading };
}
