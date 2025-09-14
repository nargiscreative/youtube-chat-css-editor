declare namespace JSX {
  interface IntrinsicElements {
    'yt-live-chat-item-list-renderer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'yt-live-chat-text-message-renderer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { 'author-type'?: string }, HTMLElement>;
    'yt-live-chat-author-chip': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}