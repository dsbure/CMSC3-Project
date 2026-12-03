import ellipsize from 'ellipsize';
import { useState } from 'react';

type ShowMoreProps = {
  text: string;
  length?: number;
  minLines?: number;
};

const ShowMore: React.FC<ShowMoreProps> = ({ text, length = 250, minLines = 4 }) => {
  const [isExpanded, setExpanded] = useState<boolean>(false);
  const truncatedDirect = ellipsize(text, length);
  const truncatedLines = text.split('\n').slice(0, minLines).join('\n');
  const truncated = truncatedDirect.length < truncatedLines.length ? truncatedDirect : truncatedLines;
  const isTruncated = !(truncated === text);
  return (
    <>
      {isTruncated ? (
        <>
          {isExpanded
            ? text.split('\n').map((q, i) => {
                let final = <>{q}</>;
                if (!q.trim()) final = <>&nbsp;</>;
                return <p key={i}>{final}</p>;
              })
            : truncated.split('\n').map((q, i) => {
                let final = <>{q}</>;
                if (!q.trim() && i < minLines - 1) final = <>&nbsp;</>;
                return <p key={i}>{final}</p>;
              })}
          <strong
            className="show-more"
            onClick={() => {
              setExpanded((expanded) => !expanded);
            }}
          >
            {isExpanded ? 'Show less...' : 'Read more...'}
          </strong>
        </>
      ) : (
        text.split('\n').map((q, i) => {
          return <p key={i}>{q}</p>;
        })
      )}
    </>
  );
};

export default ShowMore;
