import React from "react";
import { ArticleCardHeader } from "../components";

export const MappingArticleHeader = () => {
  return (
    <>
      <div className="md:flex block md:space-x-6">
        <ArticleCardHeader
          name="Basic Plan"
          price="$9.99"
          title="Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles."
        />
        <ArticleCardHeader
          name="Standard Plan"
          price="$12.99"
          title="Access to a wider selection of movies and shows, including most new releases and exclusive content"
        />
        <ArticleCardHeader
          name="Premium Plan"
          price="$14.99"
          title="Access to a widest selection of movies and shows, including all new releases and Offline Viewing"
        />
      </div>
    </>
  );
};
