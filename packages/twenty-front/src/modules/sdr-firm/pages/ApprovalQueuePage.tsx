import { IconCheckbox } from 'twenty-ui/display';
import { PageHeader } from '@/ui/layout/page/components/PageHeader';
import { PageBody } from '@/ui/layout/page/components/PageBody';

export const ApprovalQueuePage = () => {
  return (
    <>
      <PageHeader title="Approval Queue" Icon={IconCheckbox} />
      <PageBody>
        <div className="p-6">
          <div className="text-center py-12 text-gray-500">
            Approval queue coming soon...
          </div>
        </div>
      </PageBody>
    </>
  );
};
