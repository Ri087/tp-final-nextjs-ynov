import * as prismic from "@prismicio/client";

const repositoryName = "tp-final-ynov-nextjs";

export const createClient = () => {
  const client = prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_API_KEY,
  });

  return client;
};
