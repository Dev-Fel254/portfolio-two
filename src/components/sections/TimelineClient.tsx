'use client';

import dynamic from 'next/dynamic';

const TimelineSection = dynamic(
  () => import('@/components/sections/TimelineSection'),
  { ssr: false }
);

const TimelineClient = () => {
  return <TimelineSection />;
};

export default TimelineClient;
