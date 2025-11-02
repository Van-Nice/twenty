import { useState } from 'react';
import { useApiGateway } from '../hooks/useApiGateway';
import { useQuery } from '@tanstack/react-query';
import { IconPlus, IconTarget } from 'twenty-ui/display';
import { PageHeader } from '@/ui/layout/page/components/PageHeader';
import { PageBody } from '@/ui/layout/page/components/PageBody';

export const IcpListPage = () => {
  const api = useApiGateway();
  const [filters, setFilters] = useState({
    isActive: undefined,
    industry: undefined,
    search: '',
  });

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['icps', filters],
    queryFn: async () => {
      const response = await api.icps.list({
        ...filters,
        limit: 50,
      });
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return (
    <>
      <PageHeader title="Ideal Customer Profiles" Icon={IconTarget}>
        <button
          onClick={() => {
            // TODO: Open create modal
            console.log('Create ICP clicked');
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <IconPlus size={16} />
          Create ICP
        </button>
      </PageHeader>

      <PageBody>
        <div className="p-6">
          {error ? (
            <div className="text-center py-12">
              <IconTarget size={48} className="mx-auto text-red-400 mb-4" />
              <p className="text-red-500 mb-2 font-semibold">
                Unable to connect to API Gateway
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Make sure the API Gateway is running on http://localhost:8080
              </p>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Retry Connection
              </button>
            </div>
          ) : isLoading ? (
            <div className="flex justify-center py-12">
              <div>Loading...</div>
            </div>
          ) : data?.icps?.length === 0 ? (
            <div className="text-center py-12">
              <IconTarget size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 mb-4">No ICPs found</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Create your first ICP
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data?.icps?.map((icp: any) => (
                <div
                  key={icp.id}
                  className="border rounded-lg p-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{icp.name}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        icp.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {icp.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  {icp.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {icp.description}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {icp.industry && (
                      <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded">
                        {icp.industry}
                      </span>
                    )}
                    {icp.companySize && (
                      <span className="text-xs px-2 py-1 bg-purple-50 text-purple-700 rounded">
                        {icp.companySize}
                      </span>
                    )}
                    {icp.revenue && (
                      <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded">
                        {icp.revenue}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </PageBody>
    </>
  );
};
