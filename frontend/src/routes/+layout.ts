import { getPublicClient } from '$lib/utils/directus';

export const load = async ({ fetch }) => {
  getPublicClient(fetch);

  let user = null;
  let token = null;

  return {
    user,
    token,
  };
};