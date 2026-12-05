import React from 'react';

interface HtmlBlockProps {
  html: string;
}

export const HtmlBlock: React.FC<HtmlBlockProps> = ({ html }) => {
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};