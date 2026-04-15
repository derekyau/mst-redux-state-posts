import React, { Component } from 'react';

import { inject, observer } from 'mobx-react';
import { MAX_TWEET_LENGTH } from '../models/tweetModel';
import { Spinner } from './spinner';

class MSTTweetInput extends Component {
  _handleButtonClicked = () => {
    this.props.tweetStore.publishNewTweet();
  };

  _handleTextAreaChanged = (value) => {
    this.props.tweetStore.draftNewTweet(value);
  };

  render() {
    const {
      newTweet,
      previewText,
      errorClass,
      charCount,
      buttonDisabled,
      isLoading,
    } = this.props.tweetStore;

    return (
      <section className="content-column mb-4">
        <h3>Tweet Preview</h3>
        <div className="preview-card mb-3">{previewText}</div>

        <p className={errorClass ? 'text-danger-soft fw-semibold' : ''}>
          Character Count (Max {MAX_TWEET_LENGTH}): {charCount}
        </p>
        <textarea
          onChange={(e) => this._handleTextAreaChanged(e.target.value)}
          value={newTweet.body}
          className={`form-control ${errorClass ? 'border-danger' : ''}`}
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
              className="btn btn-danger"
            >
              Tweet
            </button>
          )}
        </div>
      </section>
    );
  }
}

export default inject('tweetStore')(observer(MSTTweetInput));
