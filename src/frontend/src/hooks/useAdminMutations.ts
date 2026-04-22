import { CertificationType, ProgramType, createActor } from "@/backend";
import type { CreateSchoolInput, School, UpdateSchoolInput } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function getActor() {
  return useActor(createActor);
}

export function useAdminSchools() {
  const { actor, isFetching } = getActor();
  return useQuery<School[]>({
    queryKey: ["admin-schools"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listSchools(
        {
          countries: undefined,
          programTypes: undefined,
          minCostUsd: undefined,
          maxCostUsd: undefined,
          minEfficiencyRating: undefined,
          financingAvailable: undefined,
          nameSearch: undefined,
        },
        BigInt(1),
        BigInt(100),
      );
      return result.schools;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = getActor();
  return useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useAddSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, CreateSchoolInput>({
    mutationFn: async (input: CreateSchoolInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addSchool(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
  });
}

export function useUpdateSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: bigint; input: UpdateSchoolInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateSchool(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
  });
}

export function useDeleteSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation<void, Error, bigint>({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSchool(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
  });
}

export function useSeedSchools() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.seedSchools();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
  });
}

export { CertificationType, ProgramType };
export type { CreateSchoolInput, UpdateSchoolInput, School };
