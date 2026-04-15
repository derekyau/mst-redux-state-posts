import {
  types,
  flow,
  getEnv,
  getRoot,
} from 'mobx-state-tree';

export const MAX_TWEET_LENGTH = 15;
export const TWEET_MODEL_DEFAULT_STATE = { id: 'draft', body: '' };

export const TweetModel = types
  .model('TweetModel', {
    id: types.identifier,
    body: types.optional(types.string, ''),
  })
  .views((self) => ({
    get isLongerThanFiveChars() {
      return self.body.length > 5;
    },
  }))
  .actions((self) => ({
    create: flow(function* create() {
      const env = getEnv(self);
      const response = yield env.api.createTweet(self.body);
      return response;
    }),
    delete() {
      const { tweetStore } = getRoot(self);
      tweetStore.removeTweet(self);
    },
  }));
