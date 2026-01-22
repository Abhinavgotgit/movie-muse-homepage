import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Movie {
  id: string;
  title: string;
  description: string | null;
  poster_url: string | null;
  rating: number | null;
  votes: string | null;
  duration: string | null;
  release_date: string | null;
  genres: string[] | null;
  language: string | null;
  is_available: boolean | null;
  created_at: string;
  updated_at: string;
}

export const useMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: async (): Promise<Movie[]> => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });
};

export const useAvailableMovies = () => {
  return useQuery({
    queryKey: ["movies", "available"],
    queryFn: async (): Promise<Movie[]> => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("is_available", true)
        .order("rating", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });
};

export const useUpcomingMovies = () => {
  return useQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: async (): Promise<Movie[]> => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("is_available", false)
        .order("release_date", { ascending: true });

      if (error) throw error;
      return data || [];
    },
  });
};
