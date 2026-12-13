import type { LawyerProfile, ProfileCompletionData } from "@/lib/types/profile.types";

export interface ProfileState {
  profile: LawyerProfile | null;
  completion: ProfileCompletionData | null;
  loading: boolean;
  error: string | null;
  updating: boolean;
}
