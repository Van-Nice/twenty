import { IconSearch } from 'twenty-ui/display';
import { PageHeader } from '@/ui/layout/page/components/PageHeader';
import { PageBody } from '@/ui/layout/page/components/PageBody';

export const ProspectingPage = () => {
  return (
    <>
      <PageHeader title="Prospecting" Icon={IconSearch} />
      <PageBody>
        <div className="p-6">
          <div className="text-center py-12 text-gray-500">
            Prospecting features coming soon...
          </div>
        </div>
      </PageBody>
    </>
  );
};
