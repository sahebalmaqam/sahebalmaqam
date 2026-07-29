export interface AuthUser {
  id: string;
  email: string | null;
  name: string | null;
  title?: string | null;
  avatar: string | null;
  provider: string;
  phone?: string | null;
  dateOfBirth?: string | null;
  bio?: string | null;
  subscriptionTier?: string | null;
  subscriptionStatus?: string | null;
  subscriptionExpiry?: string | null;
  subscriptionStart?: string | null;
  createdAt?: string;
}
