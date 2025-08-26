'use client';
import { FixedSizeList as List, ListOnItemsRenderedProps } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import LaunchCard from './LaunchCard';
import { Launch } from '@/lib/spacex';

export default function VirtualList({ items, loadMore, hasMore }:
  { items: Launch[]; loadMore: () => void; hasMore: boolean; }) {

  const Row = ({ index, style }: { index: number; style: any }) => {
    const item = items[index];
    return (
      <div style={style} className="p-2">
        {item ? <LaunchCard launch={item} /> : <div className="card p-4">Loading…</div>}
      </div>
    );
  };

  function onItemsRendered({ visibleStopIndex }: ListOnItemsRenderedProps) {
    if (hasMore && visibleStopIndex >= items.length - 5) {
      loadMore();
    }
  }

  return (
    <div className="h-[70vh]">
      <AutoSizer>
        {({ height, width }: { height: number; width: number }) => (
          <List
            height={height}
            width={width}
            itemCount={items.length}
            itemSize={170}
            onItemsRendered={onItemsRendered}
          >
            {Row as any}
          </List>
        )}
      </AutoSizer>
    </div>
  );
}
