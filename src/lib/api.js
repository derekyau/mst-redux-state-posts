import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/';

const normalizeTweet = (tweet) => ({
  ...tweet,
  id: String(tweet.id),
});

export const TweeeterApi = () => {
  const client = axios.create({
    baseURL: API_BASE_URL,
  });

  const getTweets = async () => {
    const response = await client.get('tweets');
    return {
      ...response,
      data: response.data.map(normalizeTweet),
    };
  };

  const createTweet = async (body) => {
    const response = await client.post('tweets', { body });
    return {
      ...response,
      data: normalizeTweet(response.data),
    };
  };

  const deleteTweet = async (tweetId) => client.delete(`tweets/${tweetId}`);

  return {
    getTweets,
    createTweet,
    deleteTweet,
  };
};
