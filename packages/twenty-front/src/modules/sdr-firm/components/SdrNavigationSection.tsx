import { NavigationDrawerAnimatedCollapseWrapper } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerAnimatedCollapseWrapper';
import { NavigationDrawerItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerItem';
import { NavigationDrawerSection } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSection';
import { NavigationDrawerSectionTitle } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSectionTitle';
import { useNavigationSection } from '@/ui/navigation/navigation-drawer/hooks/useNavigationSection';
import { useRecoilValue } from 'recoil';
import { AppPath } from 'twenty-shared/types';
import {
  IconChartLine,
  IconCheckbox,
  IconSearch,
  IconTarget,
  IconTimelineEvent,
} from 'twenty-ui/display';

export const SdrNavigationSection = () => {
  const { toggleNavigationSection, isNavigationSectionOpenState } =
    useNavigationSection('SdrFirm');
  const isNavigationSectionOpen = useRecoilValue(isNavigationSectionOpenState);

  return (
    <NavigationDrawerSection>
      <NavigationDrawerAnimatedCollapseWrapper>
        <NavigationDrawerSectionTitle
          label="SDR Firm"
          onClick={() => toggleNavigationSection()}
        />
      </NavigationDrawerAnimatedCollapseWrapper>
      {isNavigationSectionOpen && (
        <>
          <NavigationDrawerItem
            label="ICPs"
            to={AppPath.SdrIcps}
            Icon={IconTarget}
          />
          <NavigationDrawerItem
            label="Prospecting"
            to={AppPath.SdrProspecting}
            Icon={IconSearch}
          />
          <NavigationDrawerItem
            label="Approval Queue"
            to={AppPath.SdrApprovals}
            Icon={IconCheckbox}
          />
          <NavigationDrawerItem
            label="Sequences"
            to={AppPath.SdrSequences}
            Icon={IconTimelineEvent}
          />
          <NavigationDrawerItem
            label="Activity"
            to={AppPath.SdrActivity}
            Icon={IconChartLine}
          />
        </>
      )}
    </NavigationDrawerSection>
  );
};
