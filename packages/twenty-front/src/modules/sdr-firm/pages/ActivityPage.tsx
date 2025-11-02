import { IconChartLine } from 'twenty-ui/display';
import { PageHeader } from '@/ui/layout/page/components/PageHeader';
import { PageBody } from '@/ui/layout/page/components/PageBody';

export const ActivityPage = () => {
  return (
    <>
      <PageHeader title="Agent Activity" Icon={IconChartLine} />
      <PageBody>
        <div className="p-6">
          <div className="text-center py-12 text-gray-500">
            Agent activity logs coming soon...
          </div>
        </div>
      </PageBody>
    </>
  );
};
