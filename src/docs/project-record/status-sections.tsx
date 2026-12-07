import { Card, CardGrid, Facts, type Status } from '../components';
import { statusItems, statusNames, statusOrder, type WorkStatus } from '../status';

/** The color each status borrows from the docs' own status tags. */
const tagFor: Record<WorkStatus, Status> = {
  'in-progress': 'now',
  'in-review': 'open',
  'waiting-on-client': 'client',
  'on-hold': 'hold',
  completed: 'done',
};

const count = (status: WorkStatus) => statusItems.filter((item) => item.status === status).length;

/** How many items sit in each status, as the page's opening numbers. */
export const StatusCounts = () => <Facts items={statusOrder.map((status) => [count(status), statusNames[status].label])} />;

/** Every item in one status, as cards that link to its stories. */
export function StatusGroup({ status }: { status: WorkStatus }) {
  const items = statusItems.filter((item) => item.status === status);
  if (items.length === 0) return <p>Nothing here right now.</p>;
  return (
    <CardGrid min={320}>
      {items.map((item) => (
        <Card key={item.title} title={item.title} status={tagFor[status]} statusLabel={statusNames[status].label} eyebrow={item.where} links={item.links} tone="soft">
          {item.detail}
        </Card>
      ))}
    </CardGrid>
  );
}
