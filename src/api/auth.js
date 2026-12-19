/**
 * Auth API Client for Kesar Creation Threads Express + MongoDB Backend.
 */

import { request } from "./client.js";

export async function login(email, password) {
  const data = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  return data;
}

export async function register(userData) {
  const data = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });
  return data;
}

export async function getMe(token) {
  const data = await request("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return data;
}

export async function updateProfile(token, profileData) {
  const data = await request("/api/auth/profile", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(profileData)
  });
  return data;
}

export async function changePassword(token, { currentPassword, newPassword }) {
  const data = await request("/api/auth/password", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ currentPassword, newPassword })
  });
  return data;
}