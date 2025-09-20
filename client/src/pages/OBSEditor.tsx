import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/AppHeader';
import SplitLayout from '@/components/SplitLayout';
import CSSEditor from '@/components/CSSEditor';
import ChatPreview from '@/components/ChatPreview';
import YouTubeSetup from '@/components/YouTubeSetup';
import { getSampleMessages, getTestMessageVariety } from '@/data/sampleChatData';
import type { ChatMessage } from '@/components/ChatPreview';

// Complete CSS from the user's uploaded file
const DEFAULT_CSS = `/*
All rights reserved.
Do not redistribute or edit without obtaining explicit permission
Last updated 23 MAY 2025
*/

@import url('https://fonts.googleapis.com/css2?family=Marcellus+SC&display=swap');

:root {
  --white: #FFFFFF;

  --black: #14122A;
  --gold: #EFD276;
  --gold-gradient: linear-gradient(to right, #E2A65E, #FBEB8B, #E2A65E);

  --purple: #9894E8;
  --purple-gradient: linear-gradient(to bottom, #AFADFF, #6E6BBA);

  --darkblue-gradient: linear-gradient(to right, #0E1C69, #3362D4);

  --blue: #B3C4F2;
  --blue-gradient: linear-gradient(to right, #8CA5D8, #B5C5EF, #8CA5D8);
  --alert-gradient: linear-gradient(to right, #7E93CE, #D7E3F7, #7E93CE);

  --emotesize: 2em;

  --alignment: column;

  --font: Marcellus SC;
  --widgetWidth: 100px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

img {
  vertical-align: middle;
  background-repeat: no-repeat;
  background-size: contain;
  object-fit: contain;
}

#contents.yt-live-chat-item-list-renderer {
  font-family: var(--font) !important;
  font-size: 24px !important;
  line-height: 1em;
  color: var(--white) !important;
  font-weight: 400;
  
  word-wrap: break-word;
  word-break: break-word;
  
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: block;
}

#items.yt-live-chat-item-list-renderer {
  height: 100%;
  padding: 20px 30px !important;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

yt-live-chat-text-message-renderer {
  margin-top: -25px;
  margin-bottom: -10px;
}



/* --- M E S S A G E S --- */

yt-live-chat-text-message-renderer #content {
  position: relative;
  padding: 25px 50px 15px 50px;
  margin: 45px 35px 20px 35px;
  contain: unset;
  border-radius: 0 0 22px 22px;
  background: var(--darkblue-gradient);
  border: 2px solid var(--blue);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  font-weight: 700 !important;
  font-size: 19px !important;
  line-height: 1em;
  width: calc(100% - 188px * 2);
  display: flex !important;
  justify-content: center;
  align-items: center;
  margin: 0 !important;
  background: var(--blue-gradient);
  margin: 0 189px !important;
  height: 22px !important;
  padding: 0 20px !important;
  clip-path: polygon(10.5px 0%, calc(100% - 10.5px) 0%, 100% 50%, calc(100% - 10.5px) 100%, 10.5px 100%, 0% 50%);
  position: absolute;
  top: -11px;
  left: 0;
}

yt-live-chat-text-message-renderer #author-name {
  color: var(--black) !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#message, .yt-spec-button-shape-next--mono.yt-spec-button-shape-next--tonal  {
  font-weight: 400 !important;
  font-size: 24px !important;
  letter-spacing: -0.03em;
  line-height: 0.6em !important;
  color: var(--white) !important;
}

#message img {
  height: var(--emotesize);
  max-width: var(--widgetWidth);
}

yt-live-chat-text-message-renderer #content::before {
  content: '';

  position: absolute;
  top: -12px;
  left: -11px;
  width: calc(100% + 11px * 2);
  z-index: 2;
  
  min-height: 52px;
  min-width: 391px;
  border-image-slice: 52 194 0 194 fill;
  border-image-width: 52px 194px 0px 194px;
  border-image-repeat: stretch stretch;
  border-image-source: url("data:image/svg+xml,%3Csvg width='391' height='52' viewBox='0 0 391 52' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cmask id='path-1-outside-1_284_302' maskUnits='userSpaceOnUse' x='2.03515' y='4.5' width='116' height='33' fill='black'%3E%3Crect fill='white' x='2.03515' y='4.5' width='116' height='33'/%3E%3Cpath d='M4.03515 6.25L6.18945 6.25L6.60937 6.25586C7.51784 6.28373 8.41591 6.43591 9.27734 7.15918L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584L10.7852 10.8398L10.7852 12L116.034 12L116.034 13.5L10.7852 13.5L10.7852 35.5L9.28516 35.5L9.28516 13.5L8.625 13.5L8.14355 13.4883C7.03483 13.4309 6.02723 13.1414 5.12207 12.1895L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422L4.03516 8.9043L4.03515 6.25ZM5.53516 8.9043L5.54004 9.27148C5.56307 10.029 5.67787 10.5403 6.10449 11.041L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912L8.625 12L9.28516 12L9.28516 10.8398L9.27637 10.4463C9.23325 9.57015 9.0241 8.97791 8.44141 8.42383L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488L6.18945 7.75L5.53516 7.75L5.53516 8.9043Z'/%3E%3C/mask%3E%3Cpath d='M4.03515 6.25L6.18945 6.25L6.60937 6.25586C7.51784 6.28373 8.41591 6.43591 9.27734 7.15918L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584L10.7852 10.8398L10.7852 12L116.034 12L116.034 13.5L10.7852 13.5L10.7852 35.5L9.28516 35.5L9.28516 13.5L8.625 13.5L8.14355 13.4883C7.03483 13.4309 6.02723 13.1414 5.12207 12.1895L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422L4.03516 8.9043L4.03515 6.25ZM5.53516 8.9043L5.54004 9.27148C5.56307 10.029 5.67787 10.5403 6.10449 11.041L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912L8.625 12L9.28516 12L9.28516 10.8398L9.27637 10.4463C9.23325 9.57015 9.0241 8.97791 8.44141 8.42383L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488L6.18945 7.75L5.53516 7.75L5.53516 8.9043Z' fill='%2313122B'/%3E%3Cpath d='M4.03515 6.25L4.03515 4.5L2.28515 4.5L2.28515 6.25L4.03515 6.25ZM6.18945 6.25L6.18945 4.5L6.18945 6.25ZM6.60937 6.25586L6.60254 4.25598L6.61621 8.25574L6.60937 6.25586ZM116.034 12L116.034 10.25H117.784V12H116.034ZM116.034 13.5H117.784V15.25H116.034V13.5ZM9.28516 35.5V37.25H10.7852V35.5H9.28516ZM5.53516 8.9043L5.53516 7.1543H3.78516V8.9043H5.53516ZM5.54004 9.27148L3.54066 9.35289L7.53942 9.18007L5.54004 9.27148ZM9.28516 12V10.25H7.53516V12H9.28516ZM9.28516 10.8398H7.53516V10.8398H9.28516ZM9.27637 10.4463L11.2758 10.5277L7.27694 10.365L9.27637 10.4463ZM5.53516 7.75H3.78516V9.5H5.53516V7.75ZM6.18945 8.5L6.18945 7.75V6L6.18945 8.5ZM6.60254 4.25598C6.09985 4.22445 5.60072 4.25 6.18945 4.5V8C6.77818 8.25 7.93583 8.28373 6.61621 8.25574L6.60254 4.25598ZM6.18945 6.25L4.03515 6.25V10.25L6.18945 10.25V6.25ZM6.24933 5.15503C6.91992 5.36856 7.58065 5.59375 9.27734 7.15918L12.2773 11.1592C13.9741 12.7246 15.1157 13.0431 16.6063 13.3157L16.6234 5.31832C15.1327 5.04568 13.2959 4.50417 11.4673 3.14111L6.24933 5.15503ZM9.47461 7.33691L9.27734 7.15918L12.2773 11.1592L9.47461 7.33691ZM10.7734 10.3584C10.716 9.2496 10.4267 8.24212 9.47461 7.33691L9.47461 7.33691C10.4267 8.24212 10.716 9.2496 10.7734 10.3584ZM10.7852 10.8398L10.7734 10.3584L10.7734 10.3584L10.7852 10.8398ZM117.784 12L10.7852 12V10.25L117.784 10.25V12ZM117.784 13.5V12H114.284V13.5H117.784ZM10.7852 15.25L117.784 15.25V11.75L10.7852 11.75V15.25ZM10.7852 13.5L10.7852 35.5H7.53516L7.53516 13.5H10.7852ZM10.7852 37.25H9.28516V33.75H10.7852V37.25ZM7.53516 13.5L7.53516 35.5H10.7852L10.7852 13.5L7.53516 13.5ZM8.625 11.75L7.53516 11.75V15.25L8.625 15.25V11.75ZM8.14355 15.4881L8.625 15.5V11.5L8.14355 11.4885L8.14355 15.4881ZM5.12207 12.1895C6.02723 13.1414 7.03483 13.4309 8.14355 13.4883L8.14355 11.4885C7.03483 11.4309 6.02723 11.1414 5.12207 12.1895ZM4.94433 11.9922L5.12207 12.1895L5.12207 12.1895L4.94433 11.9922ZM4.04101 9.32422C4.06888 10.2327 4.22114 11.1308 4.94433 11.9922L4.94433 11.9922C4.22114 11.1308 4.06888 10.2327 4.04101 9.32422ZM4.03516 8.9043L4.04101 9.32422L4.04101 9.32422L4.03516 8.9043ZM2.28515 6.25L4.03515 6.25V8L2.28515 8V6.25ZM3.78516 8.9043L3.78516 6.25H5.53516V8.9043H3.78516ZM7.53942 9.18007C7.23648 9.55869 7.18516 10.029 5.54004 9.27148L5.54004 9.27148C3.89493 8.51386 3.84361 9.50131 7.53942 9.18007ZM6.10449 11.041C5.67787 10.5403 5.56307 10.029 5.54004 9.27148L7.53942 9.18007C7.56245 9.55869 7.67725 10.5403 6.10449 11.041ZM6.20898 11.1562L6.10449 11.041L6.10449 11.041L6.20898 11.1562ZM8.23144 11.9912C7.35536 11.9481 6.76305 11.739 6.20898 11.1562L6.20898 11.1562C6.76305 11.739 7.35536 11.9481 8.23144 11.9912ZM8.625 10.25L8.23144 10.2412V13.7412L8.625 13.75L8.625 10.25ZM7.53516 12L7.53516 10.8398H10.7852V12H7.53516ZM7.53516 10.8398L7.53516 10.8398H10.7852V10.8398H7.53516ZM7.27694 10.365C7.53516 10.3698 7.73516 10.5703 9.27637 10.4463L11.2758 10.5277C12.8169 10.4037 13.0169 10.6042 7.27694 10.365ZM8.44141 8.42383C9.0241 8.97791 9.23325 9.57015 9.27637 10.4463L7.27694 10.365C7.23382 10.5703 9.0241 8.97791 8.44141 8.42383ZM8.32617 8.31934L8.44141 8.42383L8.44141 8.42383L8.32617 8.31934ZM6.55664 7.75488C7.31424 7.77791 7.82542 7.89264 8.32617 8.31934L8.32617 8.31934C7.82542 7.89264 7.31424 7.77791 6.55664 7.75488ZM6.18945 9.5L6.55664 9.50488V5.00488L6.18945 5V9.5ZM3.78516 7.75L3.78516 8.9043H7.28516V7.75H3.78516ZM3.78516 8.9043L5.53516 8.9043V5.1543L3.78516 5.1543V8.9043Z' fill='%2313122B'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M388.5 6.5V45.5H197.5V52H391V0H194V6.5H388.5Z' fill='%23B4C4F1'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M6.66 7.00002C6.24 7.00002 5.89 7.30002 5.84 7.71002C5.8 8.14002 6.08 8.52002 6.51 8.57002L6.85 8.60002H194V45.5H6.66V10.73C6.66 10.31 6.35 9.96002 5.95 9.92002C5.52 9.87002 5.16 10.16 5.11 10.59L5.11 10.73V45.5V46.5C5.11 46.97 5.44 47.34 5.89 47.42L6.1 47.44H194.76C195.19 47.44 195.54 47.15 195.59 46.73L195.62 46.5V8.10002C195.62 7.73002 195.37 7.40002 195.01 7.33002L194.76 7.31002H6.85L6.66 7.00002Z' fill='%2313122B'/%3E%3C/svg%3E");
}

yt-live-chat-text-message-renderer #content::after {
  content: '';

  position: absolute;
  bottom: -4px;
  left: -3px;
  width: calc(100% + 3px * 2);
  z-index: 2;
  
  min-height: 35px;
  min-width: 91px;
  border-image-slice: 35 45 0 45 fill;
  border-image-width: 35px 45px 0px 45px;
  border-image-repeat: stretch stretch;
  border-image-source:  url("data:image/svg+xml,%3Csvg width='91' height='35' viewBox='0 0 91 35' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cmask id='path-1-outside-1_284_387' maskUnits='userSpaceOnUse' x='2.03515' y='6.48535' width='23' height='27' fill='black'%3E%3Crect fill='white' x='2.03515' y='6.48535' width='23' height='27'/%3E%3Cpath d='M6.18945 31.5557L6.60937 31.5508C7.51785 31.5229 8.4159 31.3698 9.27734 30.6465L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473L10.7852 26.9658L10.7852 25.8057L23 25.8057L23 24.3057L10.7852 24.3057L10.7852 8.48535L9.28516 8.48535L9.28515 24.3057L8.625 24.3057L8.14355 24.3174C7.03483 24.3748 6.02625 24.6642 5.12109 25.6162L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814L4.03515 28.9014L4.03515 31.5557L6.18945 31.5557ZM5.53515 28.9014L5.54004 28.5342C5.56307 27.7766 5.67787 27.2654 6.10449 26.7646L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145L8.625 25.8057L9.28515 25.8057L9.28515 26.9658L9.27636 27.3594C9.23325 28.2356 9.02419 28.8287 8.4414 29.3828L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508L6.18945 30.0557L5.53515 30.0557L5.53515 28.9014Z'/%3E%3C/mask%3E%3Cpath d='M6.18945 31.5557L6.60937 31.5508C7.51785 31.5229 8.4159 31.3698 9.27734 30.6465L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473L10.7852 26.9658L10.7852 25.8057L23 25.8057L23 24.3057L10.7852 24.3057L10.7852 8.48535L9.28516 8.48535L9.28515 24.3057L8.625 24.3057L8.14355 24.3174C7.03483 24.3748 6.02625 24.6642 5.12109 25.6162L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814L4.03515 28.9014L4.03515 31.5557L6.18945 31.5557ZM5.53515 28.9014L5.54004 28.5342C5.56307 27.7766 5.67787 27.2654 6.10449 26.7646L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145L8.625 25.8057L9.28515 25.8057L9.28515 26.9658L9.27636 27.3594C9.23325 28.2356 9.02419 28.8287 8.4414 29.3828L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508L6.18945 30.0557L5.53515 30.0557L5.53515 28.9014Z' fill='%2313122B'/%3E%3Cpath d='M6.18945 31.5557L6.18945 33.3057L8.18945 33.3057L8.18945 31.5557L6.18945 31.5557ZM6.60937 31.5508L6.61637 29.8009L6.60238 33.5507L6.60937 31.5508ZM23 25.8057L23 24.0557L21.25 24.0557L21.25 25.8057L23 25.8057ZM23 24.3057L24.75 24.3057L24.75 22.5557L23 22.5557L23 24.3057ZM9.28516 8.48535L9.28516 6.73535L7.53516 6.73535L7.53516 8.48535L9.28516 8.48535ZM5.53515 28.9014L3.78515 28.9014L3.78515 30.6514L5.53515 30.6514L5.53515 28.9014ZM5.54004 28.5342L7.53897 28.4525L3.54112 28.6159L5.54004 28.5342ZM9.28515 25.8057L9.28515 24.0557L7.53515 24.0557L7.53515 25.8057L9.28515 25.8057ZM9.28515 26.9658L7.53515 26.9658L7.53515 26.9658L9.28515 26.9658ZM9.27636 27.3594L7.27689 27.2781L11.2758 27.4407L9.27636 27.3594ZM5.53515 30.0557L3.78515 30.0557L3.78515 31.8057L5.53515 31.8057L5.53515 30.0557ZM6.18945 30.0557L6.18945 31.8057L6.18945 30.0557ZM6.18945 29.8057L4.43945 29.8057L4.43945 33.3057L6.18945 33.3057L6.18945 29.8057ZM6.61637 29.8009C6.10967 29.8294 5.60625 29.8557 6.18945 29.8057L6.18945 33.3057C6.77265 33.2557 7.92603 33.2229 6.60238 33.5507L6.61637 29.8009ZM9.27734 30.6465C8.4159 31.3698 7.51785 31.5229 6.60937 31.5508L6.60238 33.5507C7.51785 33.5229 8.4159 31.3698 9.27734 30.6465ZM9.47461 30.4697L9.27734 30.6465L9.27734 30.6465L9.47461 30.4697ZM10.7734 27.4473C10.716 28.5561 10.4267 29.5645 9.47461 30.4697L9.47461 30.4697C10.4267 29.5645 10.716 28.5561 10.7734 27.4473ZM10.7852 26.9658L10.7734 27.4473L10.7734 27.4473L10.7852 26.9658ZM21.25 25.8057L10.7852 25.8057L10.7852 27.5557L21.25 27.5557L21.25 25.8057ZM21.25 24.3057L21.25 25.8057L24.75 25.8057L24.75 24.3057L21.25 24.3057ZM10.7852 22.5557L23 22.5557L23 26.0557L10.7852 26.0557L10.7852 22.5557ZM10.7852 24.3057L10.7852 8.48535L7.53516 8.48535L7.53516 24.3057L10.7852 24.3057ZM7.53516 8.48535L7.53516 6.73535L10.7852 6.73535L10.7852 8.48535L7.53516 8.48535ZM7.53515 24.3057L7.53515 8.48535L10.7852 8.48535L10.7852 24.3057L7.53515 24.3057ZM8.625 22.5557L7.53515 22.5557L7.53515 26.0557L8.625 26.0557L8.625 22.5557ZM8.14355 26.3172L8.625 26.3057L8.625 22.3057L8.14355 22.3176L8.14355 26.3172ZM5.12109 25.6162C6.02625 24.6642 7.03483 24.3748 8.14355 24.3174L8.14355 22.3176C7.03483 22.3748 6.02625 24.6642 5.12109 25.6162ZM4.94433 25.8135L5.12109 25.6162L5.12109 25.6162L4.94433 25.8135ZM4.04101 28.4814C4.06888 27.573 4.22114 26.6749 4.94433 25.8135L4.94433 25.8135C4.22114 26.6749 4.06888 27.573 4.04101 28.4814ZM4.03515 28.9014L4.04101 28.4814L4.04101 28.4814L4.03515 28.9014ZM4.43945 31.5557L4.43945 28.9014L7.63485 28.9014L7.63485 31.5557L4.43945 31.5557ZM3.78515 28.9014L3.78515 31.5557L7.28515 31.5557L7.28515 28.9014L3.78515 28.9014ZM3.54112 28.6159C3.84407 28.2547 3.90515 27.7766 5.54004 28.5342L5.54004 28.5342C7.17494 29.2918 7.23602 28.2547 3.54112 28.6159ZM6.10449 26.7646C5.67787 27.2654 5.56307 27.7766 5.54004 28.5342L7.53897 28.4525C7.56201 28.2547 5.67787 27.2654 6.10449 26.7646ZM6.20801 26.6494L6.10449 26.7646L6.10449 26.7646L6.20801 26.6494ZM8.23144 25.8145C7.35535 25.8576 6.76208 26.0667 6.20801 26.6494L6.20801 26.6494C6.76208 26.0667 7.35535 25.8576 8.23144 25.8145ZM8.625 27.5557L8.23144 27.5645L8.23144 23.8145L8.625 23.8057L8.625 27.5557ZM7.53515 25.8057L7.53515 26.9658L11.0352 26.9658L11.0352 25.8057L7.53515 25.8057ZM7.53515 26.9658L7.53515 26.9658L11.0352 26.9658L11.0352 26.9658L7.53515 26.9658ZM11.2758 27.4407C11.0352 27.4458 11.0352 27.4458 9.27636 27.3594L7.27689 27.2781C5.51808 27.1917 5.51808 27.1917 11.2758 27.4407ZM8.4414 29.3828C9.02419 28.8287 9.23325 28.2356 9.27636 27.3594L7.27689 27.2781C7.23378 28.2356 9.02419 28.8287 8.4414 29.3828ZM8.32617 29.4863L8.4414 29.3828L8.4414 29.3828L8.32617 29.4863ZM6.55664 30.0508C7.31423 30.0278 7.82542 29.913 8.32617 29.4863L8.32617 29.4863C7.82542 29.913 7.31423 30.0278 6.55664 30.0508ZM6.18945 28.3057L6.55664 28.3508L6.55664 31.8508L6.18945 31.8057L6.18945 28.3057ZM3.78515 30.0557L3.78515 28.9014L7.28515 28.9014L7.28515 30.0557L3.78515 30.0557ZM3.78515 30.0557L5.53515 30.0557L5.53515 28.1514L3.78515 28.1514L3.78515 30.0557Z' fill='%2313122B'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M88.5 6.49976V33.5H46V35H91V0H43V6.49976H88.5Z' fill='%23B4C4F1'/%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M6.66 7.00002C6.24 7.00002 5.89 7.30002 5.84 7.71002C5.8 8.14002 6.08 8.52002 6.51 8.57002L6.85 8.60002H43V33.5H6.66V10.73C6.66 10.31 6.35 9.96002 5.95 9.92002C5.52 9.87002 5.16 10.16 5.11 10.59L5.11 10.73V33.5V34.5C5.11 34.97 5.44 35.34 5.89 35.42L6.1 35.44H43.76C44.19 35.44 44.54 35.15 44.59 34.73L44.62 34.5V8.10002C44.62 7.73002 44.37 7.40002 44.01 7.33002L43.76 7.31002H6.85L6.66 7.00002Z' fill='%2313122B'/%3E%3C/svg%3E");
}

#message::before {
  content: '';

  position: absolute;
  bottom: -18px;
  left: 0px;
  z-index: 3;

  height: 35px;
  width: 100%;
  
  background-repeat: no-repeat;
  background-position: center;
  background-size: 35px;
  background-image: url("data:image/png;base64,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");
}



/* --- R O L E S --- */

yt-live-chat-text-message-renderer[author-type="member"] #content {
  background: var(--gold) !important;
  border-color: var(--black);
}

yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #message {
  color: var(--black) !important;
}

yt-live-chat-author-badge-renderer #image, yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-badge-renderer[type="member"] {
  display: none !important;
}

/* --- M O D E R A T O R S --- */

yt-live-chat-text-message-renderer[author-type="moderator"] #content {
  background: var(--purple-gradient) !important;
  border-color: var(--purple);
}

yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #author-name {
  color: var(--purple) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #message {
  color: var(--white) !important;
}

/* --- O W N E R S --- */

yt-live-chat-text-message-renderer[author-type="owner"] #content {
  background: var(--gold-gradient) !important;
  border-color: var(--gold);
}

yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] #message {
  color: var(--black) !important;
}

/* --- MEMBERSHIP ALERTS --- */

yt-live-chat-text-message-renderer[author-type="membership-alert"] #content {
  background: var(--alert-gradient) !important;
  border-color: var(--blue);
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] yt-live-chat-author-chip {
  background: var(--blue-gradient) !important;
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] #author-name {
  color: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="membership-alert"] #message {
  color: var(--black) !important;
}

/* --- TIP ALERTS --- */

yt-live-chat-text-message-renderer[author-type="tip-alert"] #content {
  background: var(--gold-gradient) !important;
  border-color: var(--gold);
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="tip-alert"] #message {
  color: var(--black) !important;
}`;


export default function OBSEditor() {
  const [cssContent, setCssContent] = useState(DEFAULT_CSS);
  const [messages, setMessages] = useState<ChatMessage[]>(getSampleMessages());
  const [isDark, setIsDark] = useState(true);
  const [connectedStreamId, setConnectedStreamId] = useState<string | null>(null);


  // Apply dark mode class to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    console.log('Theme toggled:', !isDark ? 'dark' : 'light');
  };

  const handleRefreshMessages = () => {
    setMessages(getSampleMessages());
    console.log('Sample messages refreshed');
  };

  const handleLoadTestMessages = () => {
    setMessages(getTestMessageVariety());
    console.log('Test message variety loaded');
  };

  const handleStreamConnect = (streamId: string) => {
    setConnectedStreamId(streamId);
    console.log('Connected to YouTube stream:', streamId);
    // In a real implementation, you would fetch live chat data here
  };

  const leftPanel = (
    <div className="h-full flex flex-col">
      <CSSEditor 
        value={cssContent} 
        onChange={setCssContent}
        className="flex-1"
      />
    </div>
  );

  const rightPanel = (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-2 border-b bg-card">
        <span className="text-sm font-medium">Live Preview</span>
        <div className="flex gap-1">
          <YouTubeSetup onStreamConnect={handleStreamConnect} />
          <Button 
            size="sm" 
            variant="outline"
            onClick={handleLoadTestMessages}
            data-testid="button-test-messages"
          >
            Test Messages
          </Button>
        </div>
      </div>
      <ChatPreview 
        cssContent={cssContent}
        messages={messages}
        onRefresh={handleRefreshMessages}
        className="flex-1 border-0"
      />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-background" data-testid="container-obs-editor">
      <AppHeader onToggleTheme={handleToggleTheme} />
      
      <div className="flex-1 min-h-0">
        <SplitLayout 
          leftPanel={leftPanel}
          rightPanel={rightPanel}
        />
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-muted-foreground border-t bg-card">
        <div className="flex items-center gap-4">
          <span data-testid="text-status">Ready</span>
          <span>{messages.length} messages loaded</span>
          <span>CSS: {cssContent.split('\n').length} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <span>OBS Browser Source CSS Editor v1.0</span>
        </div>
      </div>
    </div>
  );
}