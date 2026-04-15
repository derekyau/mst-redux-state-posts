import React, { Component } from 'react';
import MSTTweetInput from './mstTweetInput';
import { MSTTweet } from './mstTweet';
import { Spinner } from './spinner';
import { inject, observer } from 'mobx-react';

class MSTTweeeter extends Component {
  _renderTweetList() {
    const tweetList = this.props.tweetStore.tweets.map((tweet) => (
      <MSTTweet key={tweet.id} tweet={tweet} />
    ));

    return <ul className="tweet-list">{tweetList}</ul>;
  }

  _renderSpinner() {
    return (
      <div className="d-flex justify-content-center py-3">
        <Spinner />
      </div>
    );
  }

  render() {
    const { isFetching } = this.props.tweetStore;

    return (
      <section className="app-panel">
        <a href="/" className="text-danger-soft">
          <h1>MST Tweeeter</h1>
        </a>
        <MSTTweetInput />
        <hr />
        {isFetching ? this._renderSpinner() : null}
        {this._renderTweetList()}
      </section>
    );
  }
}

export default inject('tweetStore')(observer(MSTTweeeter));
