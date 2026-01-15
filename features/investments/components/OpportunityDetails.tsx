import { Suspense } from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useOpportunity } from "@/features/investments/hooks/useInvestments";
import { useInvest } from "@/features/investments/hooks/useInvest";
import { useWallet, useCanAfford } from '@/shared/state/wallet';
import { formatCurrency, calculateProjectedReturn } from '@/shared/domain/money';
import { Card } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { LoadingState } from "@/shared/components/LoadingState";
import { DetailRow } from "./DetailRow";
import { StatHighlight } from "./StatHighlight";
import { Footer } from "./Footer";
import { colors, spacing, typography } from "@/shared/theme/tokens";

interface OpportunityDetailsProps {
  readonly id: string;
}

const OpportunityContent = ({ id }: OpportunityDetailsProps) => {
  const { data: opportunity } = useOpportunity(id);
  const { data: wallet } = useWallet();
  const investMutation = useInvest();
  const canAfford = useCanAfford(opportunity.minimumInvestment);

  const projectedReturn = calculateProjectedReturn(
    opportunity.minimumInvestment,
    opportunity.expectedReturn,
    opportunity.durationMonths
  );

  const handleInvest = () => {
    if (!canAfford) return;
    investMutation.mutate({
      opportunityId: opportunity.id,
      amount: opportunity.minimumInvestment,
    });
  };

  return (
    <>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>{opportunity.name}</Text>

        <View style={styles.statsRow}>
          <StatHighlight
            value={`${opportunity.expectedReturn}%`}
            label="Annual Return"
            variant="success"
          />
          <View style={styles.statGap} />
          <StatHighlight
            value={`${opportunity.durationMonths}`}
            label="Months"
            variant="primary"
          />
        </View>

        <Card title="Investment Details" style={styles.card}>
          <DetailRow
            label="Minimum Investment"
            value={formatCurrency(opportunity.minimumInvestment)}
          />
          <DetailRow
            label="Expected Return"
            value={`${opportunity.expectedReturn}% per year`}
          />
          <DetailRow
            label="Duration"
            value={`${opportunity.durationMonths} months`}
            isLast
          />
        </Card>

        <Card title="Your Potential Return" style={styles.card}>
          <View style={styles.projectionRow}>
            <View style={styles.projectionItem}>
              <Text style={styles.projectionLabel}>Investment</Text>
              <Text style={styles.projectionValue}>
                {formatCurrency(opportunity.minimumInvestment)}
              </Text>
            </View>
            <Text style={styles.projectionArrow}>→</Text>
            <View style={styles.projectionItem}>
              <Text style={styles.projectionLabel}>Total Return</Text>
              <Text style={[styles.projectionValue, styles.returnValue]}>
                {formatCurrency(
                  opportunity.minimumInvestment + projectedReturn
                )}
              </Text>
            </View>
          </View>
          <Text style={styles.projectionNote}>
            Earn {formatCurrency(projectedReturn)} over{" "}
            {opportunity.durationMonths} months
          </Text>
        </Card>

        <Card style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Your Available Balance</Text>
          <Text
            style={[styles.balanceValue, !canAfford && styles.insufficient]}
          >
            {formatCurrency(wallet.availableBalance)}
          </Text>
        </Card>
      </ScrollView>

      <Footer
        message={!canAfford ? "Insufficient balance" : undefined}
        messageType="error"
      >
        <Button
          title={`Invest ${formatCurrency(opportunity.minimumInvestment)}`}
          onPress={handleInvest}
          loading={investMutation.isPending}
          disabled={!canAfford}
        />
      </Footer>
    </>
  );
};

export const OpportunityDetails = ({ id }: OpportunityDetailsProps) => (
  <Suspense fallback={<LoadingState />}>
    <OpportunityContent id={id} />
  </Suspense>
);

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  title: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: spacing.md,
  },
  statGap: {
    width: spacing.md,
  },
  card: {
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.md,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  projectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  projectionItem: {
    flex: 1,
    alignItems: "center",
  },
  projectionLabel: {
    fontSize: typography.xs,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  projectionValue: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  projectionArrow: {
    fontSize: typography.xl,
    color: colors.textMuted,
    paddingHorizontal: spacing.md,
  },
  returnValue: {
    color: colors.success,
  },
  projectionNote: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    textAlign: "center",
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  balanceCard: {
    alignItems: "center",
    marginTop: spacing.sm,
  },
  balanceLabel: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  balanceValue: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.success,
  },
  insufficient: {
    color: colors.error,
  },
});
