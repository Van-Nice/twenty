import { PageBody } from '@/ui/layout/page/components/PageBody';
import { PageHeader } from '@/ui/layout/page/components/PageHeader';
import { IconTimelineEvent } from 'twenty-ui/display';

export const SequenceDecisionsPage = () => {
  return (
    <>
      <PageHeader title="Sequence Decisions" Icon={IconTimelineEvent} />
      <PageBody>
        <div className="p-6">
          <div className="text-center py-12 text-gray-500">
            Sequence decisions coming soon...
          </div>
        </div>
      </PageBody>
    </>
  );
};
