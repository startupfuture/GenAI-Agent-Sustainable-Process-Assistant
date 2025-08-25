
import React from 'react';
import { Source } from '../types';

interface SourceLinkProps {
  source: Source;
}

const SourceLink: React.FC<SourceLinkProps> = ({ source }) => {
  return (
    <li className="mb-1">
      <a
        href={source.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="text-emerald-600 hover:text-emerald-800 hover:underline text-sm break-all"
        title={source.title || source.uri}
      >
        {source.title || source.uri}
      </a>
    </li>
  );
};

export default SourceLink;
    