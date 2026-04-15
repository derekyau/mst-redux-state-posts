import React from 'react';

export const ReduxTweet = ({ tweet, onDeleteClicked }) => {
  const handleDelete = (event) => {
    event.preventDefault();
    onDeleteClicked(tweet.id);
  };

  return (
    <li className="tweet-card">
      <div className="d-flex justify-content-between align-items-start gap-3">
        <span>{tweet.body}</span>
        <button type="button" className="delete-link" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
};
