import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { OpportunityDetails } from '@/features/investments/components';

export default function OpportunityDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenContainer>
      <OpportunityDetails id={id} />
    </ScreenContainer>
  );
}
