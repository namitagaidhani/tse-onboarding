import { get, handleAPIError } from "src/api/requests";

import type { APIResult } from "src/api/requests";
export type User = {
  _id?: string;
  name: string;
  profilePictureURL?: string;
};

export async function getUser(id: string): Promise<APIResult<User>> {
  try {
    const response = await get(`/api/user/${id}`);
    const data = (await response.json()) as User;
    return { success: true, data };
  } catch (error) {
    return handleAPIError(error);
  }
}
