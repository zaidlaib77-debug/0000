import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { CastVoteBody, CountryBreakdown, ErrorResponse, HealthStatus, VoteResult, VoteStats, VoteStatus, VoteTotals } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * Returns server health status
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Returns total vote counts for both players
 * @summary Get vote totals
 */
export declare const getGetVoteTotalsUrl: () => string;
export declare const getVoteTotals: (options?: RequestInit) => Promise<VoteTotals>;
export declare const getGetVoteTotalsQueryKey: () => readonly ["/api/votes"];
export declare const getGetVoteTotalsQueryOptions: <TData = Awaited<ReturnType<typeof getVoteTotals>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteTotals>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getVoteTotals>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetVoteTotalsQueryResult = NonNullable<Awaited<ReturnType<typeof getVoteTotals>>>;
export type GetVoteTotalsQueryError = ErrorType<unknown>;
/**
 * @summary Get vote totals
 */
export declare function useGetVoteTotals<TData = Awaited<ReturnType<typeof getVoteTotals>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteTotals>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Cast a vote for either Messi or Ronaldo
 * @summary Cast a vote
 */
export declare const getCastVoteUrl: () => string;
export declare const castVote: (castVoteBody: CastVoteBody, options?: RequestInit) => Promise<VoteResult>;
export declare const getCastVoteMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof castVote>>, TError, {
        data: BodyType<CastVoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof castVote>>, TError, {
    data: BodyType<CastVoteBody>;
}, TContext>;
export type CastVoteMutationResult = NonNullable<Awaited<ReturnType<typeof castVote>>>;
export type CastVoteMutationBody = BodyType<CastVoteBody>;
export type CastVoteMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Cast a vote
 */
export declare const useCastVote: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof castVote>>, TError, {
        data: BodyType<CastVoteBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof castVote>>, TError, {
    data: BodyType<CastVoteBody>;
}, TContext>;
/**
 * Returns vote totals, percentages, and top countries for each player
 * @summary Get full voting statistics
 */
export declare const getGetVoteStatsUrl: () => string;
export declare const getVoteStats: (options?: RequestInit) => Promise<VoteStats>;
export declare const getGetVoteStatsQueryKey: () => readonly ["/api/votes/stats"];
export declare const getGetVoteStatsQueryOptions: <TData = Awaited<ReturnType<typeof getVoteStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getVoteStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetVoteStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getVoteStats>>>;
export type GetVoteStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get full voting statistics
 */
export declare function useGetVoteStats<TData = Awaited<ReturnType<typeof getVoteStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Returns vote counts grouped by country for each player
 * @summary Get country breakdown
 */
export declare const getGetCountryBreakdownUrl: () => string;
export declare const getCountryBreakdown: (options?: RequestInit) => Promise<CountryBreakdown>;
export declare const getGetCountryBreakdownQueryKey: () => readonly ["/api/votes/countries"];
export declare const getGetCountryBreakdownQueryOptions: <TData = Awaited<ReturnType<typeof getCountryBreakdown>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCountryBreakdown>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCountryBreakdown>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCountryBreakdownQueryResult = NonNullable<Awaited<ReturnType<typeof getCountryBreakdown>>>;
export type GetCountryBreakdownQueryError = ErrorType<unknown>;
/**
 * @summary Get country breakdown
 */
export declare function useGetCountryBreakdown<TData = Awaited<ReturnType<typeof getCountryBreakdown>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCountryBreakdown>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Check whether the current user (by IP/cookie) has already voted
 * @summary Check if user has already voted
 */
export declare const getGetVoteStatusUrl: () => string;
export declare const getVoteStatus: (options?: RequestInit) => Promise<VoteStatus>;
export declare const getGetVoteStatusQueryKey: () => readonly ["/api/votes/status"];
export declare const getGetVoteStatusQueryOptions: <TData = Awaited<ReturnType<typeof getVoteStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getVoteStatus>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetVoteStatusQueryResult = NonNullable<Awaited<ReturnType<typeof getVoteStatus>>>;
export type GetVoteStatusQueryError = ErrorType<unknown>;
/**
 * @summary Check if user has already voted
 */
export declare function useGetVoteStatus<TData = Awaited<ReturnType<typeof getVoteStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getVoteStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map