import CSSEditor from '../CSSEditor';
import { useState } from 'react';

export default function CSSEditorExample() {
  const [cssValue, setCssValue] = useState(`/* OBS YouTube Chat CSS Example */
:root {
  --white: #FFFFFF;
  --black: #14122A;
  --gold: #EFD276;
  --blue: #B3C4F2;
  --purple: #9894E8;
}

yt-live-chat-text-message-renderer #content {
  background: linear-gradient(to right, #0E1C69, #3362D4);
  border: 2px solid var(--blue);
  border-radius: 0 0 22px 22px;
  padding: 25px 50px 15px 50px;
  margin: 45px 35px 20px 35px;
  color: var(--white);
}

yt-live-chat-text-message-renderer[author-type="member"] #content {
  background: var(--gold);
  border-color: var(--black);
}`);

  return (
    <div className="h-96">
      <CSSEditor 
        value={cssValue} 
        onChange={setCssValue}
      />
    </div>
  );
}