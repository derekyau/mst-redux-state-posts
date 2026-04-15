import { all, takeLatest } from 'redux-saga/effects';
import Types from '../types';
import { getTweets, createTweet, deleteTweet } from './tweeeterSaga';

export const getRootSaga = (api) => {
  return function* root() {
    yield all([
      takeLatest(Types.TWEET_LIST_REQUEST, getTweets, api),
      takeLatest(Types.TWEET_CREATE_REQUEST, createTweet, api),
      takeLatest(Types.TWEET_DELETE_REQUEST, deleteTweet, api),
    ]);
  };
};
