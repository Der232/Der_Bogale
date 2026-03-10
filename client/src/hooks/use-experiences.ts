import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useExperiences() {
  return useQuery({
    queryKey: [api.experiences.list.path],
    queryFn: async () => {
      const res = await fetch(api.experiences.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch experiences");
      const data = await res.json();
      return api.experiences.list.responses[200].parse(data);
    },
  });
}
