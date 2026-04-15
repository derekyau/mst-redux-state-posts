import React, { Component } from 'react';
import { connect } from 'react-redux';
import ReduxTweetInput from './reduxTweetInput';
import { ReduxTweet } from './reduxTweet';
import * as actions from '../actions/creators';
import { Spinner } from './spinner';

class ReduxTweeeter extends Component {
  componentDidMount() {
    this.props.getTweets();
  }

  _onDeleteClicked = (tweetId) => {
    this.props.deleteTweet(tweetId);
  };

  _renderTweetList() {
    const tweetList = this.props.tweets.map((tweet) => (
      <ReduxTweet
        key={tweet.id}
        tweet={tweet}
        onDeleteClicked={this._onDeleteClicked}
      />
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
    const { isFetching } = this.props;

    return (
      <section className="app-panel">
        <a href="/">
          <h1>Redux Tweeeter</h1>
        </a>
        <ReduxTweetInput />
        <hr />
        {isFetching ? this._renderSpinner() : null}
        {this._renderTweetList()}
      </section>
    );
  }
}

const mapDispatchToProps = (dispatch) => ({
  getTweets: () => dispatch(actions.tweetListRequest()),
  deleteTweet: (tweetId) => dispatch(actions.tweetDeleteRequest(tweetId)),
});

const mapStateToProps = (state) => {
  const { tweets } = state.tweets;
  const { isFetching } = state.ui;

  return {
    tweets: tweets || [],
    isFetching,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ReduxTweeeter);
