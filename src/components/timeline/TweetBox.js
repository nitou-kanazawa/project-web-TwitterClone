import React from "react";
import { Avatar, Button } from "@mui/material";
import "./TweetBox.css";

function TweetBox() {
  return (
    <div className="tweetBox">
      <form>
        <Avatar />
        <input placeholder="いまどうしてる？" type="text" />
        <input
          className="tweet-imageInput"
          placeholder="画像のURLを入力してください"
          type="text"
        />
        <Button className="tweetBox--tweetButton" type="submit">
          ツイートする
        </Button>
      </form>
    </div>
  );
}

export default TweetBox;
