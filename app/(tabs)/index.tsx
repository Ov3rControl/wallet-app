import { ScreenContainer, SectionHeader, BalanceSummary } from '@/shared/components';
import { OpportunityList } from '@/features/investments';

export default function HomeScreen() {
  return (
    <ScreenContainer>
      <BalanceSummary />
      <SectionHeader title="Investment Opportunities" />
      <OpportunityList />
    </ScreenContainer>
  );
}
