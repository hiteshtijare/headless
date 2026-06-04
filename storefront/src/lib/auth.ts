import { getWordPressUrl } from "./config";
import type { AuthUser } from "@/types/woocommerce";

const JWT_TOKEN_PATH = "/wp-json/jwt-auth/v1/token";
const JWT_VALIDATE_PATH = "/wp-json/jwt-auth/v1/token/validate";
const WP_USERS_ME = "/wp-json/wp/v2/users/me?context=edit";

export interface LoginResult {
  token: string;
  user: AuthUser;
}

export async function loginWithCredentials(
  username: string,
  password: string,
): Promise<LoginResult> {
  const url = `${getWordPressUrl()}${JWT_TOKEN_PATH}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    const message =
      typeof data === "object" && data && "message" in data
        ? String(data.message)
        : "Invalid credentials";
    throw new Error(message);
  }

  const token = data.token as string;
  const user = await getUserFromToken(token);

  return { token, user };
}

export async function validateToken(token: string): Promise<boolean> {
  const url = `${getWordPressUrl()}${JWT_VALIDATE_PATH}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  return res.ok;
}

export async function getUserFromToken(token: string): Promise<AuthUser> {
  const url = `${getWordPressUrl()}${WP_USERS_ME}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch user profile");
  }

  const data = await res.json();
  return {
    id: data.id,
    email: data.email ?? "",
    display_name: data.name ?? data.slug,
    first_name: data.first_name,
    last_name: data.last_name,
  };
}
