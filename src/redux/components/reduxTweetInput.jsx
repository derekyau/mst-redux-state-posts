import React, { Component } from 'react';
import { connect } from 'react-redux';
import * as actions from '../actions/creators';
import { MAX_TWEET_LENGTH } from '../reducers/tweetReducer';
import { Spinner } from './spinner';

class ReduxTweetInput extends Component {
  _handleButtonClicked = () => {
    const { newTweet: body } = this.props;
    this.props.createTweet(body);
  };

  _handleTextAreaChanged = (value) => {
    this.props.tweetDraft(value);
  };

  render() {
    const {
      newTweet,
      previewText,
      hasErrors,
      charCount,
      buttonDisabled,
      isLoading,
    } = this.props;

    return (
      <section className="content-column mb-4">
        <h3>Tweet Preview</h3>
        <div className="preview-card mb-3">{previewText}</div>

        <p className={hasErrors ? 'text-danger-soft fw-semibold' : ''}>
          Character Count (Max {MAX_TWEET_LENGTH}): {charCount}
        </p>
        <textarea
          onChange={(e) => this._handleTextAreaChanged(e.target.value)}
          value={newTweet}
          className={`form-control ${hasErrors ? 'border-danger' : ''}`}
          rows="3"
          placeholder="Type here..."
        />
        <div className="action-row mt-3">
          {isLoading ? (
            <Spinner />
          ) : (
            <button
              type="button"
              onClick={this._handleButtonClicked}
              disabled={buttonDisabled}
              className="btn btn-primary"
            >
              Tweet
            </button>
          )}
        </div>
      </section>
    );
  }
}

const mapDispatchToProps = (dispatch) => ({
  createTweet: (body) => dispatch(actions.tweetCreateRequest(body)),
  tweetDraft: (body) => dispatch(actions.tweetDraft(body)),
});

const mapStateToProps = (state) => {
  const { newTweet, charCount } = state.tweets;
  const { isLoading } = state.ui;
  const previewText = newTweet || 'Start typing below...';
  const hasErrors = state.tweets.isOverLimit;
  const buttonDisabled = hasErrors || newTweet.length === 0;

  return {
    newTweet,
    previewText,
    hasErrors,
    charCount,
    buttonDisabled,
    isLoading,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ReduxTweetInput);
